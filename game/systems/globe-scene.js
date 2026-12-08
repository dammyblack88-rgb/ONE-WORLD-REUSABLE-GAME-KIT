import * as THREE from 'three';

function makeEarthTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024; canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const ocean = ctx.createLinearGradient(0, 0, 0, 512);
  ocean.addColorStop(0, '#164d70'); ocean.addColorStop(.5, '#0c3554'); ocean.addColorStop(1, '#071e38');
  ctx.fillStyle = ocean; ctx.fillRect(0, 0, 1024, 512);
  ctx.strokeStyle = 'rgba(160,220,245,.18)'; ctx.lineWidth = 1;
  for (let x = 0; x <= 1024; x += 64) { ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,512); ctx.stroke(); }
  for (let y = 0; y <= 512; y += 32) { ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(1024,y); ctx.stroke(); }
  const land = '#789d70', edge = '#b5d29a';
  const continents = [
    [[80,95],[145,55],[205,70],[238,112],[210,150],[228,190],[190,220],[176,270],[135,300],[110,250],[78,218],[65,160]],
    [[205,280],[255,300],[278,350],[260,420],[230,470],[200,420],[190,350]],
    [[390,85],[440,60],[490,78],[510,110],[475,135],[450,125],[425,155],[390,135]],
    [[440,175],[495,165],[530,205],[520,270],[490,340],[450,385],[420,335],[410,260]],
    [[520,80],[620,55],[720,70],[780,115],[860,125],[900,180],[850,215],[800,195],[750,230],[690,205],[650,170],[600,180],[560,140]],
    [[735,285],[790,265],[835,300],[850,355],[820,415],[775,435],[745,390],[720,335]],
    [[900,70],[945,80],[965,120],[940,155],[910,130]]
  ];
  ctx.fillStyle = land; ctx.strokeStyle = edge; ctx.lineWidth = 2;
  for (const points of continents) { ctx.beginPath(); points.forEach(([x,y],i)=>i?ctx.lineTo(x,y):ctx.moveTo(x,y)); ctx.closePath(); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = 'rgba(238,199,112,.9)';
  for (const [x,y] of [[514,244],[510,250],[505,245],[518,239]]) { ctx.beginPath(); ctx.arc(x,y,3,0,Math.PI*2); ctx.fill(); }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 2;
  return texture;
}

export function createGlobeScene() {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x050d1b);
  const camera = new THREE.PerspectiveCamera(38, 1, .1, 50);
  camera.position.set(0, 0, 5.1);
  scene.add(new THREE.AmbientLight(0x8aa9c9, 1.15));
  const key = new THREE.DirectionalLight(0xffe2b2, 2.3); key.position.set(-3, 2, 4); scene.add(key);
  const fill = new THREE.DirectionalLight(0x4d91d0, .8); fill.position.set(3, -1, -3); scene.add(fill);
  const earth = new THREE.Group(); scene.add(earth);
  const sphere = new THREE.Mesh(new THREE.SphereGeometry(1.55, 56, 40), new THREE.MeshStandardMaterial({ map: makeEarthTexture(), roughness: .94, metalness: .02 }));
  earth.add(sphere);
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.61, 48, 32), new THREE.MeshBasicMaterial({ color: 0x55b9e8, transparent: true, opacity: .12, side: THREE.BackSide }));
  earth.add(atmosphere);
  const starPositions = [];
  let seed = 9137;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  for (let i = 0; i < 650; i++) { const radius=7+random()*10, theta=random()*Math.PI*2, phi=Math.acos(2*random()-1); starPositions.push(radius*Math.sin(phi)*Math.cos(theta),radius*Math.cos(phi),radius*Math.sin(phi)*Math.sin(theta)); }
  const starGeometry = new THREE.BufferGeometry(); starGeometry.setAttribute('position',new THREE.Float32BufferAttribute(starPositions,3));
  scene.add(new THREE.Points(starGeometry,new THREE.PointsMaterial({color:0xd7e9ff,size:.035,sizeAttenuation:true,transparent:true,opacity:.8})));
  let targetMarker = null;
  function focusOn(latitude, longitude, zoom = 1.12) {
    const lat = THREE.MathUtils.clamp(Number(latitude) || 0, -89, 89) * Math.PI / 180;
    const lon = THREE.MathUtils.clamp(Number(longitude) || 0, -180, 180) * Math.PI / 180;
    earth.rotation.set(lat, -lon, 0);
    earth.scale.setScalar(THREE.MathUtils.clamp(zoom, 1, 1.28));
    velocity = 0;
    if (targetMarker) { earth.remove(targetMarker); targetMarker.traverse(node => { node.geometry?.dispose(); node.material?.dispose(); }); }
    const marker = new THREE.Group();
    const position = new THREE.Vector3(1.565 * Math.cos(lat) * Math.sin(lon), 1.565 * Math.sin(lat), 1.565 * Math.cos(lat) * Math.cos(lon));
    const dot = new THREE.Mesh(new THREE.SphereGeometry(.035, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
    dot.position.copy(position); marker.add(dot);
    const ring = new THREE.Mesh(new THREE.TorusGeometry(.075, .009, 5, 24), new THREE.MeshBasicMaterial({ color: 0xffd27a }));
    ring.position.copy(position.clone().multiplyScalar(1.012)); ring.quaternion.setFromUnitVectors(new THREE.Vector3(0,0,1), position.clone().normalize()); marker.add(ring);
    earth.add(marker); targetMarker = marker;
  }
  let velocity = 0, dragging = false, lastX = 0;
  function pointerDown(event) { dragging=true; lastX=event.clientX; elementPointerCapture(event); }
  let activeElement = null;
  function elementPointerCapture(event) { activeElement = event.currentTarget; try { activeElement.setPointerCapture(event.pointerId); } catch {} }
  function pointerMove(event) { if(!dragging)return; const dx=event.clientX-lastX; lastX=event.clientX; earth.rotation.y += dx*.008; velocity=dx*.0009; }
  function pointerUp(event) { dragging=false; try { if(activeElement?.hasPointerCapture(event.pointerId))activeElement.releasePointerCapture(event.pointerId); } catch {} }
  return {
    scene, camera, earth, focusOn,
    resize(width,height) { camera.aspect=Math.max(.1,width/Math.max(1,height)); camera.updateProjectionMatrix(); },
    update(delta) { if(!dragging){earth.rotation.y+=velocity*delta*60;velocity*=Math.pow(.94,delta*60);} earth.rotation.x=THREE.MathUtils.lerp(earth.rotation.x,-.12,.015); },
    attach(element) { element.addEventListener('pointerdown',pointerDown);element.addEventListener('pointermove',pointerMove);element.addEventListener('pointerup',pointerUp);element.addEventListener('pointercancel',pointerUp);return ()=>{element.removeEventListener('pointerdown',pointerDown);element.removeEventListener('pointermove',pointerMove);element.removeEventListener('pointerup',pointerUp);element.removeEventListener('pointercancel',pointerUp);}; }
  };
}
