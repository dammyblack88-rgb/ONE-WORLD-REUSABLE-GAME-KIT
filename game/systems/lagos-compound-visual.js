import * as THREE from 'three';
import { inferLagosBuildingAppearance } from './lagos-building-appearance.js';

/** Build a lightweight, walkable-looking Three.js visual from a compound site plan.
 * Uses shared geometries/materials and no shadows or post-processing.
 */
export function createLagosCompoundVisual(layout, { x = -24, z = -68 } = {}) {
  if (!layout || layout.version !== 1 || !Array.isArray(layout.rooms)) throw new Error('A valid compound layout is required');
  const root = new THREE.Group();
  root.name = 'generated-lagos-compound';
  root.position.set(x, 0, z);
  const mats = {
    ground: new THREE.MeshLambertMaterial({ color: 0x9c8767 }),
    concrete: new THREE.MeshLambertMaterial({ color: 0xaaa69a }),
    wall: new THREE.MeshLambertMaterial({ color: 0xc8b18d }),
    wallAlt: new THREE.MeshLambertMaterial({ color: 0xb77f5a }),
    roof: new THREE.MeshLambertMaterial({ color: 0x704b3b }),
    roofAlt: new THREE.MeshLambertMaterial({ color: 0x44484b }),
    glass: new THREE.MeshLambertMaterial({ color: 0x426c78 }),
    door: new THREE.MeshLambertMaterial({ color: 0x503b2d }),
    metal: new THREE.MeshLambertMaterial({ color: 0x42494b }),
    water: new THREE.MeshLambertMaterial({ color: 0x397e9b }),
    green: new THREE.MeshLambertMaterial({ color: 0x486a43 }),
    stain: new THREE.MeshLambertMaterial({ color: 0x51483a }),
    rust: new THREE.MeshLambertMaterial({ color: 0x704632 }),
    dirtyWater: new THREE.MeshLambertMaterial({ color: 0x566b50 }),
    brokenDoor: new THREE.MeshLambertMaterial({ color: 0x493126 }),
    ceramic: new THREE.MeshLambertMaterial({ color: 0xb8b6a9 })
  };
  const geometries = new Map();
  const boxGeometry = (w,h,d) => {
    const key = [w,h,d].map(v => Number(v.toFixed(2))).join(':');
    if (!geometries.has(key)) geometries.set(key, new THREE.BoxGeometry(w,h,d));
    return geometries.get(key);
  };
  const add = (w,h,d,mat,px,py,pz,rotation=0) => {
    const mesh = new THREE.Mesh(boxGeometry(w,h,d), mat);
    mesh.position.set(px,py,pz); mesh.rotation.y=rotation; mesh.matrixAutoUpdate=true;
    root.add(mesh); return mesh;
  };
  const { width, depth } = layout.bounds;
  add(width,.12,depth,mats.ground,0,-.08,0);
  // Compound perimeter walls deliberately leave a gate opening at the front.
  const wallH=1.35, halfW=width/2, halfD=depth/2;
  add(width,.18,.25,mats.concrete,0,.09,-halfD);
  add(.25,wallH,depth,mats.wall,-halfW,wallH/2,0);
  add(.25,wallH,depth,mats.wall,halfW,wallH/2,0);
  const gateGap=4.8;
  add((width-gateGap)/2,wallH,.25,mats.wall,-(width+gateGap)/4,wallH/2,halfD);
  add((width-gateGap)/2,wallH,.25,mats.wall,(width+gateGap)/4,wallH/2,halfD);
  // Gate leaves, posts and a simple painted sign.
  add(.16,2.0,.18,mats.metal,-gateGap/2,1,halfD);
  add(.16,2.0,.18,mats.metal,gateGap/2,1,halfD);
  add(gateGap,.12,.12,mats.metal,0,1.95,halfD);
  add(2.8,.38,.08,mats.roof,0,2.2,halfD-.04);

  const inferredMaterials = [];
  const appearances = [];
  for (let i=0;i<layout.rooms.length;i++) {
    const room=layout.rooms[i], h=2.65, y=h/2;
    const appearance=inferLagosBuildingAppearance({
      sourceId: `compound-${layout.seed}-${room.id}`,
      tags: { building: 'residential' }, neighbourhood: 'lagos-compound', seed: layout.seed
    });
    appearances.push({ id: room.id, ...appearance });
    const wallMat=new THREE.MeshLambertMaterial({ color: appearance.facade.paint });
    const roofMat=new THREE.MeshLambertMaterial({ color: appearance.roofMaterial==='concrete' ? 0x77736b : appearance.roofMaterial==='tile' ? 0x824d3c : 0x4a4d4d });
    inferredMaterials.push(wallMat,roofMat);
    add(room.width,h,room.depth,wallMat,room.x,y,room.z,room.rotation||0);
    add(room.width+.18,.18,room.depth+.18,roofMat,room.x,h+.08,room.z,room.rotation||0);
    // Individual paint, roof, window and condition choices prevent cloned-looking rooms.
    const facing=room.rotation||0, side=facing===0?1:-1;
    add(.82,1.75,.07,mats.door,room.x,0.88,room.z+side*(room.depth/2+.045),facing);
    const windowCount=appearance.facade.windowPattern==='wide'?1:2;
    for (let w=0;w<windowCount;w++) {
      const dx=windowCount===1?0:(w===0?-room.width*.28:room.width*.28);
      add(.62,.62,.07,mats.glass,room.x+dx,1.75,room.z+side*(room.depth/2+.05),facing);
    }
    if (appearance.facade.airConditioning) add(.42,.28,.22,mats.metal,room.x+room.width*.34,1.55,room.z+side*(room.depth/2+.16));
    if (appearance.facade.satelliteDish) add(.42,.42,.12,mats.metal,room.x-room.width*.3,2.95,room.z);
    if (appearance.condition==='weathered' || appearance.condition==='neglected') {
      add(.55,.035,.025,mats.stain,room.x-room.width*.24,.38,room.z+side*(room.depth/2+.07));
    }
  }
  for (const building of layout.buildings) {
    if (building.kind==='bungalow-shell') {
      add(building.width,2.65,building.depth,mats.wall,building.x,1.32,building.z);
      add(building.width+.3,.22,building.depth+.3,mats.roofAlt,building.x,2.72,building.z);
      add(1,1.9,.08,mats.door,building.x,0.95,building.z+building.depth/2+.05);
    }
  }
  for (const item of layout.facilities) {
    const x=item.x,z=item.z;
    switch(item.kind) {
      case 'open-courtyard':
        add(item.width,.035,item.depth,mats.concrete,x,.005,z);
        break;
      case 'toilet-block': {
        // The shared toilet is deliberately neglected in this starter compound:
        // an open entrance, damaged door, stained surfaces and a small leak are visible.
        const side=.16, frontZ=z+item.depth/2-side/2, backZ=z-item.depth/2+side/2;
        add(item.width,2.1,side,mats.wallAlt,x,1.05,backZ);
        add(side,2.1,item.depth,mats.wallAlt,x-item.width/2+side/2,1.05,z);
        add(side,2.1,item.depth,mats.wallAlt,x+item.width/2-side/2,1.05,z);
        add((item.width-.9)/2,2.1,side,mats.wallAlt,x-(item.width+.9)/4,1.05,frontZ);
        add((item.width-.9)/2,2.1,side,mats.wallAlt,x+(item.width+.9)/4,1.05,frontZ);
        add(item.width+.12,.14,item.depth+.12,mats.roofAlt,x,2.14,z);
        const damagedDoor=add(.42,1.28,.07,mats.brokenDoor,x-.2,.66,z+item.depth/2+.04,.32); damagedDoor.name='broken-shared-toilet-door';
        add(.28,.18,.07,mats.rust,x+.25,.18,z+item.depth/2+.045);
        const dirtyPuddle=add(.46,.055,.34,mats.dirtyWater,x+.62,.018,z+item.depth/2+.38); dirtyPuddle.name='shared-toilet-dirty-water';
        add(.12,.8,.12,mats.rust,x+item.width/2+.16,.55,z-.45);
        add(.34,.26,.34,mats.ceramic,x+.18,.14,z-.42);
        add(.3,.48,.08,mats.ceramic,x+.18,.48,z-.66);
        add(.52,.025,.38,mats.stain,x-.72,.014,z+item.depth/2-.2);
        add(.36,.025,.28,mats.stain,x+.7,.014,z-.45);
        break;
      }
      case 'bathroom-block': case 'private-toilet-zone':
        add(item.width,2.1,item.depth,mats.wallAlt,x,1.05,z);
        add(item.width+.12,.14,item.depth+.12,mats.roofAlt,x,2.14,z);
        add(.72,1.65,.07,mats.door,x,.82,z+item.depth/2+.04);
        break;
      case 'borehole-or-tap-point':
        add(.9,.45,.9,mats.concrete,x,.22,z);
        add(.12,1.15,.12,mats.metal,x,.8,z);
        add(.36,.12,.18,mats.water,x,.58,z+.12);
        break;
      case 'ventilated-generator-pad':
        add(item.width,.16,item.depth,mats.concrete,x,.08,z);
        add(1.2,.9,.75,mats.metal,x,.62,z);
        add(.35,.14,.12,mats.roofAlt,x+.68,1.02,z);
        break;
      case 'covered-waste-collection-point':
        add(item.width,.75,item.depth,mats.green,x,.38,z);
        add(item.width+.1,.12,item.depth+.1,mats.roofAlt,x,.82,z);
        break;
      case 'small-frontage-kiosk':
        add(item.width,1.7,item.depth,mats.wallAlt,x,.85,z);
        add(item.width+.25,.12,item.depth+.25,mats.roof,x,1.74,z);
        add(1.1,.62,.08,mats.glass,x,1.1,z+item.depth/2+.05);
        break;
      default: break;
    }
  }
  // Everyday compound details: elevated water storage, laundry line, seating and planting.
  const tankX=-width*.28, tankZ=-depth*.34;
  add(1.65,1.65,1.65,mats.water,tankX,3.1,tankZ);
  add(2.0,.16,2.0,mats.metal,tankX,2.2,tankZ);
  for (const dx of [-.75,.75]) add(.12,2.15,.12,mats.metal,tankX+dx,1.15,tankZ);
  // Laundry poles and hanging fabric strips are simple low-cost geometry.
  const lineZ=depth*.12;
  for (const dx of [-4.2,4.2]) add(.12,2.5,.12,mats.door,dx,1.25,lineZ);
  add(8.5,.045,.045,mats.metal,0,2.4,lineZ);
  const clothMats=[mats.wallAlt,mats.glass,mats.green,mats.roof];
  for(let i=0;i<5;i++) add(.72,1.0,.06,clothMats[i%clothMats.length],-3.2+i*1.55,1.78,lineZ+.02);
  // A shared seating corner and plant pots give the courtyard a lived-in scale.
  for(const px of [-2.6,-1.5]) {
    add(.42,.5,.42,mats.roof,px,.25,depth*.04);
    add(.42,.08,.42,mats.concrete,px,.54,depth*.04);
  }
  for(const px of [-width*.34,width*.34]) {
    add(.65,.42,.65,mats.roof,px,.21,-depth*.38);
    add(.5,.55,.5,mats.green,px,.66,-depth*.38);
  }
  for (const item of layout.infrastructure) {
    if (item.kind==='open-drain-segment') add(item.width,.22,item.depth,mats.metal,item.x,-.015,item.z);
    if (item.kind==='utility-pole') {
      add(.16,5,.16,mats.door,item.x,2.5,item.z);
      add(1.5,.12,.12,mats.metal,item.x,4.7,item.z);
    }
  }
  root.userData.layout=layout;
  root.userData.buildingAppearances=appearances;
  root.userData.dispose=()=>{for(const geometry of geometries.values())geometry.dispose();for(const mat of Object.values(mats))mat.dispose();for(const mat of inferredMaterials)mat.dispose();};
  return root;
}
