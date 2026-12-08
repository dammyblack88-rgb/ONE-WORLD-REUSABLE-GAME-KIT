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
    if (!Array.isArray(pts) || pts.length < 2) continue;
    const positions = [], indices = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1];
      const dx = b.x - a.x, dz = b.z - a.z, len = Math.hypot(dx, dz);
      if (len < 0.05) continue;
      const nx = -dz / len * half, nz = dx / len * half;
      const base = positions.length / 3;
      positions.push(a.x + nx, roadY, a.z + nz, a.x - nx, roadY, a.z - nz, b.x + nx, roadY, b.z + nz, b.x - nx, roadY, b.z - nz);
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
    mesh.userData = { sourceId: road.sourceId, name: road.name, highway: road.highway, width: road.width, widthProvenance: road.widthProvenance };
    root.add(mesh);
  }
  root.userData.dispose = () => {
    root.traverse(node => { if (node.isMesh) node.geometry.dispose(); });
    for (const mat of materials.values()) mat.dispose();
  };
  return root;
}
