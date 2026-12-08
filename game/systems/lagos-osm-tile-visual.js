import * as THREE from 'three';

/**
 * Render one validated OSM tile manifest as lightweight Three.js geometry.
 * Coordinates are local metres: X east, Z south. No textures, shadows or post FX.
 */
export function createLagosOsmTileVisual(tile, { y = 0, roadY = 0.025, includeRoads = true, includeBuildings = true } = {}) {
  if (!tile || !Array.isArray(tile.buildings) || !Array.isArray(tile.roads)) throw new Error('A valid OSM tile is required');
  const root = new THREE.Group();
  root.name = `lagos-osm-tile-${tile.id || 'unnamed'}`;
  const materials = new Map();
  const material = (key, color, side = THREE.FrontSide) => {
    if (!materials.has(key)) materials.set(key, new THREE.MeshLambertMaterial({ color, side }));
    return materials.get(key);
  };
  const colorFor = value => {
    try { return new THREE.Color(value || '#c9b99f'); } catch { return new THREE.Color('#c9b99f'); }
  };

// Build a flat quad strip alongside a road segment. Pavements remain separate
// geometry so the road centreline and mapped width are never modified.
function createPavementGeometry(points, roadHalfWidth, pavementWidth, side, y) {
  const positions = [], indices = [];
  for (let i = 0; i < points.length - 1; i++) {
    const a = points[i], b = points[i + 1];
    const dx = b.x - a.x, dz = b.z - a.z, length = Math.hypot(dx, dz);
    if (!Number.isFinite(length) || length < 0.05) continue;
    const nx = -dz / length * side, nz = dx / length * side;
    const innerA = [a.x + nx * roadHalfWidth, y, a.z + nz * roadHalfWidth];
    const outerA = [a.x + nx * (roadHalfWidth + pavementWidth), y, a.z + nz * (roadHalfWidth + pavementWidth)];
    const innerB = [b.x + nx * roadHalfWidth, y, b.z + nz * roadHalfWidth];
    const outerB = [b.x + nx * (roadHalfWidth + pavementWidth), y, b.z + nz * (roadHalfWidth + pavementWidth)];
    const base = positions.length / 3;
    positions.push(...innerA, ...outerA, ...innerB, ...outerB);
    indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
  }
  if (!indices.length) return null;
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

function segmentIntersection(a, b, c, d) {
  const rx = b.x - a.x, rz = b.z - a.z, sx = d.x - c.x, sz = d.z - c.z;
  const denominator = rx * sz - rz * sx;
  if (Math.abs(denominator) < 1e-8) return null;
  const qx = c.x - a.x, qz = c.z - a.z;
  const t = (qx * sz - qz * sx) / denominator;
  const u = (qx * rz - qz * rx) / denominator;
  if (t < -1e-6 || t > 1 + 1e-6 || u < -1e-6 || u > 1 + 1e-6) return null;
  return { x: a.x + t * rx, z: a.z + t * rz };
}

function createJunctionGeometry(x, z, radius, y, sides = 12) {
  const positions = [x, y, z], indices = [];
  for (let i = 0; i < sides; i++) {
    const angle = (i / sides) * Math.PI * 2;
    positions.push(x + Math.cos(angle) * radius, y, z + Math.sin(angle) * radius);
    indices.push(0, i + 1, ((i + 1) % sides) + 1);
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setIndex(indices);
  geometry.computeVertexNormals();
  return geometry;
}

  if (includeBuildings) for (const building of tile.buildings) {
    const ring = building.footprint?.[0];
    const height = Number(building.appearance?.heightMetres);
    if (!Array.isArray(ring) || ring.length < 3 || !Number.isFinite(height) || height <= 0) continue;
    const shape = new THREE.Shape();
    shape.moveTo(ring[0].x, -ring[0].z);
    for (let i = 1; i < ring.length; i++) shape.lineTo(ring[i].x, -ring[i].z);
    shape.closePath();
    for (const hole of (building.footprint.slice(1))) {
      if (!Array.isArray(hole) || hole.length < 3) continue;
      const path = new THREE.Path();
      path.moveTo(hole[0].x, -hole[0].z);
      for (let i = 1; i < hole.length; i++) path.lineTo(hole[i].x, -hole[i].z);
      path.closePath();
      shape.holes.push(path);
    }
    const geometry = new THREE.ExtrudeGeometry(shape, { depth: height, bevelEnabled: false, curveSegments: 1 });
    geometry.rotateX(-Math.PI / 2);
    const facade = building.appearance?.facade || {};
    const wall = material('wall:' + (facade.paint || 'default'), colorFor(facade.paint), THREE.DoubleSide);
    const roofColor = building.appearance?.roofMaterial === 'concrete' ? '#77736b' : building.appearance?.roofMaterial === 'tile' ? '#824d3c' : '#4b4e4f';
    const roof = material('roof:' + roofColor, roofColor, THREE.DoubleSide);
    const mesh = new THREE.Mesh(geometry, [wall, roof]);
    mesh.position.y = y;
    mesh.name = 'osm-building:' + building.id;
    mesh.userData = { sourceId: building.id, source: building.source, appearance: building.appearance, inferred: true };
    root.add(mesh);
  }
  if (includeRoads) for (const road of tile.roads) {
    const pts = road.points;
    const half = Math.max(1.25, Number(road.width) / 2);
    if (!Array.isArray(pts) || pts.length < 2 || !Number.isFinite(half)) continue;
    // Validate each coordinate before de-duplicating; a malformed previous point
    // must not cause the next valid point to be lost.
    const clean = [];
    for (const point of pts) {
      if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.z)) continue;
      const previous = clean[clean.length - 1];
      if (!previous || Math.hypot(point.x - previous.x, point.z - previous.z) >= 0.05) clean.push(point);
    }
    if (clean.length < 2) continue;
    const segments = [];
    for (let i = 0; i < clean.length - 1; i++) {
      const dx = clean[i + 1].x - clean[i].x, dz = clean[i + 1].z - clean[i].z;
      const len = Math.hypot(dx, dz);
      if (!Number.isFinite(len) || len < 0.05) continue;
      segments.push({ x: -dz / len, z: dx / len });
    }
    if (segments.length !== clean.length - 1) continue;
    const positions = [], indices = [];
    for (let i = 0; i < clean.length; i++) {
      let nx, nz;
      if (i === 0) ({ x: nx, z: nz } = segments[0]);
      else if (i === clean.length - 1) ({ x: nx, z: nz } = segments[segments.length - 1]);
      else {
        const before = segments[i - 1], after = segments[i];
        let mx = before.x + after.x, mz = before.z + after.z;
        const ml = Math.hypot(mx, mz);
        if (ml < 1e-5) { mx = after.x; mz = after.z; }
        else { mx /= ml; mz /= ml; }
        const denom = Math.max(0.35, Math.abs(mx * after.x + mz * after.z));
        const scale = Math.min(half / denom, half * 2.5);
        nx = mx * scale / half; nz = mz * scale / half;
        positions.push(clean[i].x + nx * half, roadY, clean[i].z + nz * half,
          clean[i].x - nx * half, roadY, clean[i].z - nz * half);
        continue;
      }
      positions.push(clean[i].x + nx * half, roadY, clean[i].z + nz * half,
        clean[i].x - nx * half, roadY, clean[i].z - nz * half);
    }
    for (let i = 0; i < clean.length - 1; i++) {
      const base = i * 2;
      indices.push(base, base + 2, base + 1, base + 1, base + 2, base + 3);
    }
    if (!indices.length) continue;
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    const surface = road.surface === 'gravel' || road.surface === 'unpaved' ? '#8d806c' : '#454747';
    const mesh = new THREE.Mesh(geometry, material('road:' + surface, surface, THREE.DoubleSide));
    mesh.name = 'osm-road:' + road.id;
    mesh.userData = { sourceId: road.sourceId, name: road.name, highway: road.highway, width: road.width, widthProvenance: road.widthProvenance, joinedCorners: true };
    root.add(mesh);
    // A modest raised-edge pavement strip on both sides; deliberately simple
    // quads keep geometry inexpensive and can be replaced by junction-aware
    // kerbs after the pilot road graph is available.
    const pavementWidth = Math.max(0.8, Math.min(1.8, half * 0.45));
    for (const side of [-1, 1]) {
      const pavement = createPavementGeometry(clean, half, pavementWidth, side, roadY + 0.012);
      if (!pavement) continue;
      const sidewalk = new THREE.Mesh(pavement, material('pavement', '#aaa69c', THREE.DoubleSide));
      sidewalk.name = 'osm-pavement:' + road.id + ':' + side;
      sidewalk.userData = { sourceId: road.sourceId, generatedFrom: 'road-width-estimate', width: pavementWidth };
      root.add(sidewalk);
    }
  }

  // Add small road-surface patches where mapped centre-lines cross. Grade-
  // separated roads are excluded when OSM bridge/tunnel/layer tags say so.
  if (includeRoads) {
    const candidates = [];
    for (const road of tile.roads) {
      if (road.bridge === true || road.bridge === 'yes' || road.tunnel === true || road.tunnel === 'yes' || Number(road.layer || 0) !== 0) continue;
      const pts = (road.points || []).filter(p => p && Number.isFinite(p.x) && Number.isFinite(p.z));
      if (pts.length < 2) continue;
      const width = Number(road.width);
      const half = Number.isFinite(width) && width > 0 ? Math.max(1.25, width / 2) : 2;
      for (let i = 0; i < pts.length - 1; i++) candidates.push({ a: pts[i], b: pts[i + 1], half, roadId: road.id });
    }
    const junctions = [];
    for (let i = 0; i < candidates.length; i++) for (let j = i + 1; j < candidates.length; j++) {
      if (candidates[i].roadId === candidates[j].roadId) continue;
      const point = segmentIntersection(candidates[i].a, candidates[i].b, candidates[j].a, candidates[j].b);
      if (!point || junctions.some(existing => Math.hypot(existing.x - point.x, existing.z - point.z) < 0.75)) continue;
      junctions.push({ ...point, radius: Math.max(candidates[i].half, candidates[j].half) * 1.15 });
    }
    for (const junction of junctions) {
      const patch = new THREE.Mesh(
        createJunctionGeometry(junction.x, junction.z, junction.radius, roadY + 0.003),
        material('junction', '#454747', THREE.DoubleSide)
      );
      patch.name = 'osm-road-junction';
      patch.userData = { generatedFrom: 'mapped-centreline-intersection' };
      root.add(patch);
    }
  }

  root.userData.dispose = () => {
    root.traverse(node => { if (node.isMesh) node.geometry.dispose(); });
    for (const mat of materials.values()) mat.dispose();
  };
  return root;
}
