// The 3D camera. Built from geometry, no model file. `state` is tweened by GSAP from main.js.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

const FONT = '"Hanken Grotesk", sans-serif';
const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
};
// Rounded-end footprint of the body, seen from above
const footprint = (w, d, r) => {
  const s = new THREE.Shape(), x = w / 2, y = d / 2;
  s.moveTo(-x + r, -y); s.lineTo(x - r, -y); s.absarc(x - r, 0, y, -Math.PI / 2, Math.PI / 2);
  s.lineTo(-x + r, y); s.absarc(-x + r, 0, y, Math.PI / 2, Math.PI * 1.5);
  return s;
};
const slab = (shape, h, bevel = .04) => {
  const g = new THREE.ExtrudeGeometry(shape, { depth: h - bevel * 2, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 4, bevelOffset: -bevel, curveSegments: 40 });
  g.translate(0, 0, bevel); g.rotateX(-Math.PI / 2); return g;
};
// Hollow ring along +z with small chamfers
const ring = (ri, ro, h, b = .025) => {
  const p = [[ri, b], [ri + b, 0], [ro - b, 0], [ro, b], [ro, b + .002], [ro, h - b - .002], [ro, h - b], [ro - b, h], [ri + b, h], [ri, h - b], [ri, h - b - .002], [ri, b]];
  const g = new THREE.LatheGeometry(p.map(a => new THREE.Vector2(a[0], a[1])), 96); g.rotateX(Math.PI / 2); g.scale(1, 1, -1);
  const i = g.index.array; for (let k = 0; k < i.length; k += 3) { const t = i[k]; i[k] = i[k + 2]; i[k + 2] = t; }
  g.translate(0, 0, h * 0); g.computeVertexNormals();
  g.computeBoundingBox(); g.translate(0, 0, -g.boundingBox.min.z); return g;
};
const gear = (ri, ro, h, teeth, tooth) => {
  const s = new THREE.Shape();
  for (let k = 0; k <= teeth * 4; k++) {
    const a = k / (teeth * 4) * Math.PI * 2, r = (k % 4 < 2) ? ro : ro - tooth;
    s[k ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r);
  }
  if (ri) { const o = new THREE.Path(); o.absarc(0, 0, ri, 0, Math.PI * 2, true); s.holes.push(o); }
  return new THREE.ExtrudeGeometry(s, { depth: h, bevelEnabled: true, bevelSize: .008, bevelThickness: .012, bevelSegments: 1, curveSegments: 48 });
};

export function createCamera(canvas) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), view = new THREE.PerspectiveCamera(30, 1, .04, 60);
  const pm = new THREE.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = .75;
  const key = new THREE.DirectionalLight('#fff3e2', 2.6); key.position.set(-5, 7, 8); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0004; key.shadow.normalBias = .02; key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 });
  const rim = new THREE.DirectionalLight('#bcd8ee', 1.6); rim.position.set(6, 2, -4);
  scene.add(key, rim);

  const chrome = new THREE.MeshStandardMaterial({ color: '#d6d4cf', metalness: 1, roughness: .27 });
  const satin = new THREE.MeshStandardMaterial({ color: '#b9b8b4', metalness: 1, roughness: .42 });
  const black = new THREE.MeshStandardMaterial({ color: '#17191c', metalness: .65, roughness: .42 });
  const matte = new THREE.MeshStandardMaterial({ color: '#0c0e10', metalness: .2, roughness: .8 });
  const brass = new THREE.MeshStandardMaterial({ color: '#c79a4d', metalness: 1, roughness: .3 });
  const ink = new THREE.MeshBasicMaterial({ color: '#0b1014' });
  const grain = canvasTex(512, 512, (x, w) => {
    x.fillStyle = '#555'; x.fillRect(0, 0, w, w);
    for (let k = 0; k < 5200; k++) {
      const a = Math.random() * w, b = Math.random() * w, r = 3 + Math.random() * 5, g = x.createRadialGradient(a, b, 0, a, b, r);
      const v = 120 + Math.random() * 110 | 0; g.addColorStop(0, `rgba(${v},${v},${v},.85)`); g.addColorStop(1, 'rgba(20,20,20,.25)');
      x.fillStyle = g; x.beginPath(); x.arc(a, b, r, 0, 7); x.fill();
    }
  });
  grain.colorSpace = THREE.NoColorSpace; grain.wrapS = grain.wrapT = THREE.RepeatWrapping; grain.repeat.set(.9, .9);
  const leather = new THREE.MeshStandardMaterial({ color: '#5c0716', roughness: .66, metalness: 0, bumpMap: grain, bumpScale: 2.2 });
  const glass = (c, o) => new THREE.MeshPhysicalMaterial({ color: c, transparent: true, opacity: o, roughness: .02, metalness: 0, clearcoat: 1, iridescence: 1, iridescenceIOR: 1.7, iridescenceThicknessRange: [180, 420], envMapIntensity: 2.6, depthWrite: false, side: THREE.DoubleSide });

  const model = new THREE.Group(); scene.add(model);
  const mesh = (g, m, p, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; p.add(o); return o; };

  /* Body */
  const shellShape = footprint(4.5, 1.16, .58), inner = footprint(4.26, .94, .47);
  shellShape.holes.push(new THREE.Path(inner.getPoints(40).reverse()));
  mesh(slab(shellShape, 1.62, .015), leather, model, 0, -.98);
  mesh(slab(footprint(4.56, 1.2, .6), .2), chrome, model, 0, -1.17);
  mesh(slab(footprint(4.52, 1.17, .585), .03, .008), chrome, model, 0, .6);

  const top = new THREE.Group(); model.add(top);
  mesh(slab(footprint(4.56, 1.2, .6), .46, .07), chrome, top, 0, .63);
  const hump = new THREE.Shape(); hump.moveTo(-.78, 0); hump.lineTo(.78, 0); hump.quadraticCurveTo(.7, .26, .52, .34); hump.lineTo(-.52, .34); hump.quadraticCurveTo(-.7, .26, -.78, 0);
  const hg = new THREE.ExtrudeGeometry(hump, { depth: .9, bevelSize: .04, bevelThickness: .05, bevelSegments: 4 }); hg.translate(0, 0, -.45);
  mesh(hg, chrome, top, 0, 1.05);
  const name = canvasTex(1024, 220, (x, w, h) => { x.clearRect(0, 0, w, h); x.fillStyle = '#1b1c1e'; x.textAlign = 'center'; x.textBaseline = 'middle'; x.font = `600 118px ${FONT}`; x.letterSpacing = '14px'; x.fillText('Shashiclicks', w / 2, h / 2); });
  const np = mesh(new THREE.PlaneGeometry(1.18, .254), new THREE.MeshStandardMaterial({ map: name, transparent: true, roughness: .6 }), top, 0, 1.22, .504); np.castShadow = false;
  const shoe = mesh(new THREE.BoxGeometry(.5, .05, .5), black, top, 0, 1.45); shoe.castShadow = true;
  mesh(new THREE.BoxGeometry(.06, .1, .5), satin, top, -.24, 1.48); mesh(new THREE.BoxGeometry(.06, .1, .5), satin, top, .24, 1.48);
  const up = (g) => (g.rotateX(-Math.PI / 2), g);
  mesh(up(gear(0, .33, .2, 46, .02)), satin, top, 1.2, 1.09); mesh(new THREE.CylinderGeometry(.27, .27, .03, 48), black, top, 1.2, 1.31);
  mesh(up(gear(0, .36, .24, 40, .025)), chrome, top, -1.62, 1.09); mesh(new THREE.CylinderGeometry(.2, .24, .07, 40), satin, top, -1.62, 1.37);
  mesh(new THREE.CylinderGeometry(.24, .27, .1, 48), chrome, top, 1.82, 1.13);
  const button = mesh(new THREE.CylinderGeometry(.12, .13, .16, 40), brass, top, 1.82, 1.23);
  const lever = new THREE.Shape(); lever.moveTo(0, .09); lever.quadraticCurveTo(.4, .16, .72, -.08); lever.lineTo(.68, -.17); lever.quadraticCurveTo(.36, 0, 0, -.09);
  const lg = up(new THREE.ExtrudeGeometry(lever, { depth: .07, bevelSize: .015, bevelThickness: .015 })); mesh(lg, chrome, top, 1.86, 1.1, -.2).rotation.y = -2.5;
  // finder windows
  const win = (x, w, h) => { mesh(new THREE.BoxGeometry(w + .1, h + .1, .04), black, top, x, .87, .6); const g = mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshPhysicalMaterial({ color: '#16262f', roughness: .03, metalness: .4, clearcoat: 1, iridescence: .8, envMapIntensity: 2 }), top, x, .87, .625); g.castShadow = false; };
  win(1.55, .5, .24); win(-1.2, .18, .16);
  mesh(new THREE.CylinderGeometry(.09, .09, .05, 32).rotateX(Math.PI / 2), brass, top, -.72 - .95, .87, .6);
  // strap lugs
  [-1, 1].forEach(s => { const t = mesh(new THREE.TorusGeometry(.12, .028, 12, 32), chrome, model, s * 2.34, .34, 0); t.rotation.y = Math.PI / 2; });
  // self-timer
  const st = new THREE.Group(); st.position.set(-1.52, .22, .6); model.add(st);
  mesh(new THREE.CylinderGeometry(.14, .14, .07, 32).rotateX(Math.PI / 2), chrome, st); mesh(new THREE.BoxGeometry(.11, .56, .05), chrome, st, 0, -.28, .03); st.rotation.z = -.16;

  /* Inside: film */
  const guts = new THREE.Group(); model.add(guts);
  const film = mesh(new THREE.CylinderGeometry(.38, .38, 1.3, 48), new THREE.MeshStandardMaterial({ color: '#f0ad1e', roughness: .4, metalness: .25 }), guts, -1.6, -.2);
  const lbl = canvasTex(512, 256, (x, w, h) => { x.fillStyle = '#f0ad1e'; x.fillRect(0, 0, w, h); x.fillStyle = '#7d0f22'; x.fillRect(0, h * .72, w, h * .28); x.fillStyle = '#17191c'; x.font = `800 96px ${FONT}`; x.fillText('36', 30, 120); x.fillText('36', 286, 120); });
  film.material.map = lbl; film.material.color.set('#fff');
  mesh(new THREE.CylinderGeometry(.39, .39, .07, 48), black, guts, -1.6, .48); mesh(new THREE.CylinderGeometry(.13, .13, .26, 24), black, guts, -1.6, .58);
  mesh(new THREE.CylinderGeometry(.3, .3, 1.25, 24), matte, guts, 1.6, -.2); mesh(up(gear(0, .36, .08, 26, .05)), brass, guts, 1.6, .46);
  mesh(new THREE.BoxGeometry(2.2, 1.35, .8), matte, guts, 0, -.2); mesh(up(gear(0, .26, .07, 22, .05)), brass, guts, .72, .5); mesh(up(gear(0, .16, .07, 14, .04)), satin, guts, .34, .5);
  mesh(new THREE.BoxGeometry(.5, .16, .5), glass('#a9c3d4', .5), guts, -.4, .56);

  /* Lens */
  const lens = new THREE.Group(); lens.position.set(0, -.16, .56); model.add(lens);
  const parts = [];
  const part = (z, ex) => { const g = new THREE.Group(); g.userData = { z, ex }; lens.add(g); parts.push(g); return g; };
  const mount = part(0, 0); mesh(ring(.6, 1.14, .1), chrome, mount);
  mesh(ring(.6, 1.02, .16), black, mount, 0, 0, .04);
  const hole = mesh(new THREE.CircleGeometry(.66, 64), ink, mount, 0, 0, .09); hole.castShadow = false;

  const ap = part(.2, .5);
  mesh(ring(.58, 1.0, .05), black, ap, 0, 0, -.03); mesh(ring(.58, .99, .03, .008), brass, ap, 0, 0, .05);
  const bs = new THREE.Shape(); bs.moveTo(-.31, 0); bs.lineTo(.31, 0); bs.lineTo(.21, .56); bs.lineTo(-.21, .56);
  const bg = new THREE.ShapeGeometry(bs), blades = [];
  for (let k = 0; k < 9; k++) {
    const piv = new THREE.Group(); piv.rotation.z = k / 9 * Math.PI * 2; ap.add(piv);
    const b = mesh(bg, new THREE.MeshStandardMaterial({ color: k % 2 ? '#31363b' : '#3d434a', metalness: .8, roughness: .4, side: THREE.DoubleSide }), piv); b.position.z = .034; b.rotation.y = .035; blades.push({ piv, b, a: piv.rotation.z });
  }
  const cap = (r, R) => { const g = new THREE.SphereGeometry(R, 64, 24, 0, Math.PI * 2, 0, Math.asin(r / R)); g.translate(0, -R * Math.cos(Math.asin(r / R)), 0); g.rotateX(Math.PI / 2); return g; };
  const g1 = part(.3, 1.0); mesh(cap(.62, 1.1), glass('#6d5a94', .22), g1).castShadow = false; mesh(ring(.6, .72, .09), satin, g1, 0, 0, -.04);
  const focus = part(.2, 1.5); mesh(gear(.74, 1.0, .34, 70, .035), black, focus); mesh(ring(.72, .96, .4), black, focus, 0, 0, 0);
  const scale = part(.6, 2.1); mesh(ring(.72, .92, .26), satin, scale);
  const nums = canvasTex(2048, 128, (x, w, h) => { x.fillStyle = '#cfcdc8'; x.fillRect(0, 0, w, h); x.fillStyle = '#1b1c1e'; x.font = `700 58px ${FONT}`; x.textBaseline = 'middle'; '1.4  2  2.8  4  5.6  8  11  16'.split('  ').forEach((n, k) => [0, 1].forEach(q => { const X = (k + .5 + q * 8) * w / 16; x.textAlign = 'center'; x.fillStyle = n === '8' ? '#a5122b' : '#1b1c1e'; x.fillText(n, X, 52); x.fillRect(X - 3, 98, 6, 30); })); });
  const ng = new THREE.CylinderGeometry(.925, .925, .2, 96, 1, true); ng.rotateX(Math.PI / 2);
  mesh(ng, new THREE.MeshStandardMaterial({ map: nums, metalness: .5, roughness: .45 }), scale, 0, 0, .13);
  const g2 = part(.86, 2.7); mesh(cap(.64, 1.2), glass('#4a6f96', .2), g2).castShadow = false; mesh(ring(.62, .74, .08), brass, g2, 0, 0, -.06);
  const bez = part(.86, 3.3); mesh(ring(.66, .9, .24), black, bez); mesh(ring(.9, .93, .05, .01), chrome, bez, 0, 0, .12);
  const txt = canvasTex(1024, 1024, (x, w) => {
    x.translate(w / 2, w / 2); x.fillStyle = '#eceae4'; x.font = `600 58px ${FONT}`; x.textAlign = 'center'; x.textBaseline = 'middle';
    const s = 'SHASHICLICKS HYDERABAD  ·  SINCE 2014  ·  '; [...s].forEach((c, k) => { x.save(); x.rotate(k / s.length * Math.PI * 2 - 1.75); x.fillStyle = c === '·' ? '#e0a94a' : '#eceae4'; x.fillText(c, 0, -w * .435); x.restore(); });
  });
  const tr = mesh(new THREE.RingGeometry(.68, .89, 96), new THREE.MeshStandardMaterial({ map: txt, transparent: true, roughness: .6 }), bez, 0, 0, .246); tr.castShadow = false;

  /* Soft floor shadow */
  const sh = canvasTex(256, 256, (x, w) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(22,34,44,.55)'); g.addColorStop(.5, 'rgba(22,34,44,.2)'); g.addColorStop(1, 'rgba(22,34,44,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); });
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 2.6), new THREE.MeshBasicMaterial({ map: sh, transparent: true, depthWrite: false })); floor.rotation.x = -Math.PI / 2; floor.position.y = -1.2; model.add(floor);

  const state = { rx: .16, ry: -.5, rz: 0, x: 0, y: -.62, zoom: 1, fly: 0, explode: 0, lift: 0, iris: .55, press: 0, kick: 0, look: 1, floor: 1 };
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let fit = 12;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false);
    view.aspect = w / h; fit = 12 * Math.max(1, .86 / view.aspect); view.updateProjectionMatrix();
  };
  const ray = new THREE.Raycaster();
  size();
  return {
    state, size,
    point(x, y) { mouse.tx = x; mouse.ty = y; },
    hit(x, y) { ray.setFromCamera(new THREE.Vector2(x, y), view); return ray.intersectObject(model, true).some(i => i.object !== floor); },
    render(t) {
      const s = state; mouse.x += (mouse.tx - mouse.x) * .07; mouse.y += (mouse.ty - mouse.y) * .07;
      model.rotation.set(s.rx + mouse.y * .12 * s.look - s.kick * .06, s.ry + mouse.x * .28 * s.look, s.rz + Math.sin(t * .8) * .012 * s.look);
      model.position.set(s.x, s.y + Math.sin(t * 1.1) * .035 * s.look, -s.kick * .16);
      parts.forEach(p => p.position.z = p.userData.z + p.userData.ex * s.explode);
      scale.rotation.z = focus.rotation.z = s.explode * 1.6 + s.iris * .9;
      top.position.y = s.lift * .95; guts.position.y = s.lift * .42; film.rotation.y = s.lift * 2.4;
      const d = .03 + s.iris * .5;
      blades.forEach(b => { b.b.position.y = d; b.piv.rotation.z = b.a + (1 - s.iris) * .7; });
      button.position.y = 1.23 - s.press * .07; floor.material.opacity = s.floor;
      const far = fit * s.zoom; view.position.set(0, 0, far * Math.pow(1.02 / far, s.fly));
      renderer.render(scene, view);
    }
  };
}
