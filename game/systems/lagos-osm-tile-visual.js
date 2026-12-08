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
  }
  root.userData.dispose = () => {
    root.traverse(node => { if (node.isMesh) node.geometry.dispose(); });
    for (const mat of materials.values()) mat.dispose();
  };
  return root;
}
