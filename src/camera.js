// The Canon AT-1 (model by AleixoAlonso, CC BY 4.0), cut into parts at load so it can open up.
// `state` is tweened by GSAP from main.js. Photos leave through the lens: see eject().
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';

const K = 28;          // metres -> scene units
const AXIS_Y = .032;   // height of the lens axis in the file
const FRONT = 2.2;     // z of the front glass, scene units

const canvasTex = (w, h, draw) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t;
};

// Splits a geometry into its loose pieces: [{ tris: [triangle indices], box }]
function loosePieces(g) {
  const p = g.attributes.position, ix = g.index.array, seen = new Map(), id = new Int32Array(p.count), par = new Int32Array(p.count);
  for (let i = 0; i < p.count; i++) { const k = `${p.getX(i).toFixed(4)},${p.getY(i).toFixed(4)},${p.getZ(i).toFixed(4)}`; if (!seen.has(k)) seen.set(k, i); id[i] = seen.get(k); par[i] = i; }
  const find = a => { while (par[a] !== a) a = par[a] = par[par[a]]; return a; };
  for (let i = 0; i < ix.length; i += 3) { const a = find(id[ix[i]]); par[find(id[ix[i + 1]])] = a; par[find(id[ix[i + 2]])] = a; }
  const out = new Map(), v = new THREE.Vector3();
  for (let i = 0; i < ix.length; i += 3) {
    const r = find(id[ix[i]]); if (!out.has(r)) out.set(r, { tris: [], box: new THREE.Box3() });
    const c = out.get(r); c.tris.push(i); for (let j = 0; j < 3; j++) c.box.expandByPoint(v.fromBufferAttribute(p, ix[i + j]));
  }
  return [...out.values()];
}
const subset = (g, tris) => { const s = g.clone(), ix = []; tris.forEach(i => ix.push(g.index.array[i], g.index.array[i + 1], g.index.array[i + 2])); s.setIndex(ix); return s; };

export function createCamera(canvas, { onReady, frame } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
  renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  const scene = new THREE.Scene(), view = new THREE.PerspectiveCamera(30, 1, .04, 60);
  scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), .03).texture; scene.environmentIntensity = .8;
  const key = new THREE.DirectionalLight('#fff3e2', 2.4); key.position.set(-5, 8, 8); key.castShadow = true;
  key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -.0005; key.shadow.normalBias = .02; key.shadow.radius = 5;
  Object.assign(key.shadow.camera, { left: -5, right: 5, top: 5, bottom: -5, near: 1, far: 25 });
  const rim = new THREE.DirectionalLight('#cfe4f5', 1.8); rim.position.set(6, 3, -4); scene.add(key, rim);

  const model = new THREE.Group(); model.visible = false; scene.add(model);
  const matte = new THREE.MeshStandardMaterial({ color: '#0c0e10', metalness: .2, roughness: .8, side: THREE.DoubleSide });
  const ink = new THREE.MeshBasicMaterial({ color: '#0b1014' });
  const brass = new THREE.MeshStandardMaterial({ color: '#c79a4d', metalness: 1, roughness: .3 });
  const add = (g, m, p, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); p.add(o); return o; };

  // Every moving part: { o, home, by } where `by` is the offset when open
  const parts = [], lensParts = [];
  const move = (o, x, y, z, list = parts) => { list.push({ o, home: o.position.clone(), by: new THREE.Vector3(x, y, z) }); return o; };

  /* Inside the lens: iris, glass, dark chamber */
  const hole = add(new THREE.CircleGeometry(.76, 64), ink, model, 0, 0, .8);
  const ap = new THREE.Group(); ap.position.z = .95; model.add(ap); move(ap, 0, 0, .35, lensParts);
  add(new THREE.RingGeometry(.58, .84, 64), matte, ap, 0, 0, .02); add(new THREE.RingGeometry(.58, .61, 64), brass, ap, 0, 0, .03);
  const bs = new THREE.Shape(); bs.moveTo(-.31, 0); bs.lineTo(.31, 0); bs.lineTo(.15, .5); bs.lineTo(-.15, .5);
  const bladeG = new THREE.ShapeGeometry(bs), blades = [];
  for (let k = 0; k < 9; k++) {
    const piv = new THREE.Group(); piv.rotation.z = k / 9 * Math.PI * 2; ap.add(piv);
    const b = add(bladeG, new THREE.MeshStandardMaterial({ color: k % 2 ? '#31363b' : '#42484f', metalness: .8, roughness: .4, side: THREE.DoubleSide }), piv); b.position.z = .004; b.rotation.y = .03; blades.push({ piv, b, a: piv.rotation.z });
  }
  // The light you see in the lens as a photo leaves it
  const glowMat = new THREE.MeshBasicMaterial({ map: canvasTex(128, 128, (x, w) => { const g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, '#fff'); g.addColorStop(.35, '#ffe9bdcc'); g.addColorStop(1, '#ffd28a00'); x.fillStyle = g; x.fillRect(0, 0, w, w); }), transparent: true, opacity: 0, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending });
  const glow = add(new THREE.CircleGeometry(.95, 48), glowMat, model, 0, 0, FRONT + .2); glow.renderOrder = 2;

  const floor = new THREE.Mesh(new THREE.PlaneGeometry(6, 5), new THREE.MeshBasicMaterial({ transparent: true, depthWrite: false, map: canvasTex(256, 256, (x, w) => { const g = x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(22,34,44,.6)'); g.addColorStop(.45, 'rgba(22,34,44,.25)'); g.addColorStop(1, 'rgba(22,34,44,0)'); x.fillStyle = g; x.fillRect(0, 0, w, w); }) }));
  floor.rotation.x = -Math.PI / 2; floor.position.set(0, -.92, .6); model.add(floor);

  // Bare brown patches in the texture show once parts lift off; make them dark metal
  function darken(tex) {
    const im = tex.image, c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const D = x.getImageData(0, 0, c.width, c.height), q = D.data;
    for (let i = 0; i < q.length; i += 4) { const r = q[i], g = q[i + 1], b = q[i + 2], sat = r ? (r - Math.min(g, b)) / r : 0; if (r > 60 && r < 215 && r > g && g >= b - 8 && g - b < (r - g) * .9 && sat > .18 && sat < .62) { const v = r * .2; q[i] = v; q[i + 1] = v; q[i + 2] = v * 1.05; } }
    x.putImageData(D, 0, 0); tex.image = c; tex.needsUpdate = true;
  }

  let frontGlass = null, spin = [], button = null;
  new GLTFLoader().load('model/canon-at1.glb?v=2', gltf => {
    gltf.scene.updateMatrixWorld(true);
    const to = new THREE.Matrix4().makeScale(K, K, K).multiply(new THREE.Matrix4().makeTranslation(0, -AXIS_Y, 0));
    let mat = null;
    const solid = g => { const o = new THREE.Mesh(g, mat); o.castShadow = o.receiveShadow = true; model.add(o); return o; };
    gltf.scene.traverse(m => {
      if (!m.isMesh) return;
      if (!mat) { mat = m.material; darken(mat.map); mat.transparent = false; mat.depthWrite = true; mat.alphaTest = 0; mat.envMapIntensity = 1.1; ['map', 'normalMap', 'roughnessMap', 'metalnessMap'].forEach(k => { if (mat[k]) mat[k].anisotropy = renderer.capabilities.getMaxAnisotropy(); }); }
      const g = m.geometry.clone().applyMatrix4(m.matrixWorld).applyMatrix4(to), n = m.name;
      if (!n.includes('Body')) { // dials, lever, shutter button
        const o = move(solid(g), 0, n.includes('Shutter_Speed') ? 1.15 : n.includes('Spool') ? 1.2 : n.includes('Advance') ? .8 : n.includes('Battery') ? .7 : 1.55, 0);
        if (n.includes('Shutter_#') || n.includes('Shutter_C') || /Shutter(?!_Speed)/.test(n)) button = button || parts[parts.length - 1];
        return;
      }
      loosePieces(g).forEach(c => {
        const { min, max } = c.box, n = c.tris.length;
        if (n > 1800 && max.z > 2) { // the lens: slice it into rings
          const p = g.attributes.position, ix = g.index.array, bins = { mount: [], ring: [], focus: [], bezel: [], glass: [] };
          c.tris.forEach(i => {
            let z = 0, r = 0; for (let j = 0; j < 3; j++) { const q = ix[i + j]; z += p.getZ(q) / 3; r = Math.max(r, Math.hypot(p.getX(q), p.getY(q))); }
            bins[r < .7 ? 'glass' : z < 1.08 ? 'mount' : z < 1.5 ? 'ring' : z < 2.0 ? 'focus' : 'bezel'].push(i);
          });
          solid(subset(g, bins.mount));
          const shell = (k, z0, z1, by) => { const G = new THREE.Group(); model.add(G); const o = solid(subset(g, bins[k])); G.add(o); add(new THREE.CylinderGeometry(.74, .74, z1 - z0, 64, 1, true).rotateX(Math.PI / 2), matte, G, 0, 0, (z0 + z1) / 2); [z0, z1].forEach(z => add(new THREE.RingGeometry(.73, .82, 64), matte, G, 0, 0, z)); move(G, 0, 0, by, lensParts); spin.push(G); return G; };
          shell('ring', 1.1, 1.46, .75); shell('focus', 1.52, 1.96, 1.5); shell('bezel', 2.0, 2.2, 2.3);
          const gm = mat.clone(); gm.transparent = true; gm.roughness = .08; frontGlass = new THREE.Mesh(subset(g, bins.glass), gm); frontGlass.renderOrder = -1; model.add(frontGlass); move(frontGlass, 0, 0, 1.9, lensParts);
          return;
        }
        const o = solid(subset(g, c.tris));
        if (min.y > 1.0 && max.y > 1.5) move(o, 0, 1.0, 0);            // prism cover
        else if (min.y > 1.0) move(o, 0, .55, 0);                      // top plate, dials
        else if (max.z < -.4 && n > 1000) move(o, 0, .15, -.9);        // eyepiece
        else if (min.z > .35 && max.z < .65 && max.x < -.7) move(o, -.25, 0, .7); // grip
        else if (min.z > .35 && max.z < .6 && min.x > .7) move(o, .2, 0, .6);
      });
    });
    model.visible = true; onReady?.(true);
  }, undefined, e => { console.warn('Camera model did not load', e); onReady?.(false); });

  /* Photos */
  const PW = 1.06, PH = 1.34, loader = new THREE.ImageLoader(), prints = [];
  const paper = new THREE.PlaneGeometry(PW * 1.2, PH * 1.2, 16, 1); { const p = paper.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, -(p.getX(i) ** 2) * .09); }
  // Photos travel along numbered stops. 0 is hidden behind the body, 1 is halfway up from behind it, the last one fades away.
  // Stops 2+ are [x, y, z, scale, roll] in scene units.
  let count = 0, wide = true;
  const WIDE = [[-2.5, .98, .4, .78, .3], [-1.42, 1.72, 0, 1, .16], [0, 1.98, -.2, 1.08, -.02], [1.42, 1.72, 0, 1.04, -.15], [2.6, 1.02, .2, .94, -.26], [3.6, 2.6, .4, .6, -.5]];
  const TALL = [[-1.5, 1.75, 0, 1, .16], [0, 2.2, -.2, 1.1, -.02], [1.5, 1.75, 0, 1, -.16], [3.2, 3.2, .4, .6, -.4]];
  const stops = () => wide ? WIDE : TALL, last = () => stops().length + 1;
  const cache = {};
  const texture = src => cache[src] ??= new Promise(res => loader.load(src, img => res(canvasTex(480, 607, (x, w, h) => {
    const mx = w / 12, my = h / 12, iw = w - mx * 2, ih = h - my * 2; x.shadowColor = 'rgba(16,28,38,.5)'; x.shadowBlur = 26; x.shadowOffsetY = 10; x.fillStyle = '#fdfcf9'; x.fillRect(mx, my, iw, ih); x.shadowColor = 'transparent';
    const b = 14, tw = iw - b * 2, th = ih - b - 46, s = Math.max(tw / img.width, th / img.height), sw = tw / s, sh = th / s; x.drawImage(img, (img.width - sw) / 2, (img.height - sh) * .35, sw, sh, mx + b, my + b, tw, th);
  }))));
  const V = () => new THREE.Vector3(), qm = new THREE.Quaternion(), qs = new THREE.Quaternion(), eu = new THREE.Euler();

  const state = { rx: .13, ry: -.4, rz: 0, x: 0, y: -1.3, zoom: 1, fly: 0, explode: 0, lift: 0, iris: .55, press: 0, kick: 0, look: 1, floor: 1, suck: 0, glow: .16, hero: 1 };
  const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
  let fit = 12, heroFit = 12, heroShift = 0;
  const size = () => {
    const w = canvas.clientWidth, h = canvas.clientHeight; if (!w || !h) return;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2)); renderer.setSize(w, h, false);
    view.aspect = w / h; const f = frame(); wide = !f.stacked; fit = 12 * Math.max(1, (wide ? .86 : .84) / view.aspect); 
    // Opening view: the biggest camera and photos that clear the text. u is pixels per scene unit
    const k = h / (2 * Math.tan(Math.PI / 12)); let u;
    if (wide) { u = Math.min(k / fit, w * (h <= 560 ? .067 : .1), (h - f.top - 8) / 5.56); heroShift = Math.max(0, f.top - (h / 2 - 2.67 * u)); }
    else { u = Math.min(w / 4.6, (f.bottom - f.top) / 5.2); heroShift = (f.top + f.bottom) / 2 - h / 2 + .4 * u; }
    heroFit = k / u; view.updateProjectionMatrix();
  };
  const ray = new THREE.Raycaster();
  size();

  const pts = [], curve = new THREE.CatmullRomCurve3(pts, false, 'centripetal');
  const lerp = (a, b, k) => a + (b - a) * k;
  function drawPrints(t) {
    const L = stops(), N = L.length + 2; model.updateMatrixWorld();
    while (pts.length < N) pts.push(V()); pts.length = N;
    model.localToWorld(pts[0].set(-.5, -.1, -1.2)); model.localToWorld(pts[1].set(wide ? -1.0 : -.8, wide ? 1.68 : 1.48, -1.2));
    L.forEach((q, i) => pts[i + 2].set(q[0], q[1], q[2]));
    prints.forEach(p => {
      const o = p.mesh, q = Math.min(N - 1, p.q) * (1 - gsap.utils.clamp(0, 1, state.suck * 1.25 - (p.q / N) * .25));
      o.visible = q > .02 && q < N - 1.01 && state.fly < .1 && model.visible; if (!o.visible) return;
      curve.getPoint(q / (N - 1), o.position);
      const i = Math.floor(q), f = q - i, sc = k => k < 1 ? .6 : k < 2 ? .76 : L[k - 2][3], rl = k => k < 2 ? .14 : L[k - 2][4];
      if (q > 2) o.position.y += Math.sin(t * .9 + p.seq * 1.7) * .03 * state.look;
      o.scale.setScalar(lerp(sc(i), sc(Math.min(N - 1, i + 1)), f));
      // Rises upright behind the body, then turns to face you
      qm.copy(model.quaternion).multiply(qs.setFromEuler(eu.set(0, 0, .14)));
      qs.setFromEuler(eu.set(Math.sin(t * .7 + p.seq) * .04, mouse.x * .12 + Math.sin(t * .6 + p.seq * 2) * .05, lerp(rl(i), rl(Math.min(N - 1, i + 1)), f)));
      o.quaternion.copy(qm).slerp(qs, gsap.utils.clamp(0, 1, q - 1));
      o.material.opacity = gsap.utils.clamp(0, 1, N - 1 - q); o.renderOrder = 30 + Math.round(q * 2);
    });
  }

  return {
    state, size,
    point(x, y) { mouse.tx = x; mouse.ty = y; },
    hit(x, y) { ray.setFromCamera(new THREE.Vector2(x, y), view); return ray.intersectObject(model, true).some(i => i.object !== floor && i.object !== glow); },
    preload(list) { list.forEach(texture); },
    async eject(src, instant) {
      const map = await texture(src);
      const mesh = new THREE.Mesh(paper, new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide })); mesh.visible = false; scene.add(mesh);
      prints.push({ mesh, seq: count++, q: 0, to: 0 });
      prints.forEach(p => {
        p.to = Math.min(last(), p.to + 1);
        gsap.to(p, { q: p.to, duration: instant ? 0 : 1.15, ease: 'power2.out', overwrite: true, onComplete: () => { if (p.to >= last()) { scene.remove(p.mesh); p.mesh.material.dispose(); const i = prints.indexOf(p); if (i >= 0) prints.splice(i, 1); } } });
      });
    },
    render(t) {
      const s = state; mouse.x += (mouse.tx - mouse.x) * .07; mouse.y += (mouse.ty - mouse.y) * .07;
      model.rotation.set(s.rx + mouse.y * .08 * s.look - s.kick * .05, s.ry + mouse.x * .24 * s.look, s.rz);
      model.position.set(s.x, s.y + Math.sin(t * 1.1) * .03 * s.look, -s.kick * .14);
      parts.forEach(p => p.o.position.copy(p.home).addScaledVector(p.by, s.lift));
      if (button) button.o.position.y -= s.press * .05;
      lensParts.forEach(p => p.o.position.copy(p.home).addScaledVector(p.by, s.explode));
      spin.forEach((g, i) => { g.rotation.z = s.explode * (i % 2 ? -.9 : .9); });
      if (frontGlass) { const o = 1 - Math.min(1, s.explode * 1.6); frontGlass.material.opacity = o; frontGlass.visible = o > .02; }
      const open = .03 + s.iris * .48; blades.forEach(q => { q.b.position.y = open; q.piv.rotation.z = q.a + (1 - s.iris) * .7; });
      glowMat.opacity = s.glow * (1 - s.explode); floor.material.opacity = s.floor;
      const far = (fit + (heroFit - fit) * s.hero) * s.zoom, cw = canvas.clientWidth, ch = canvas.clientHeight;
      if (Math.abs(heroShift * s.hero) > .1) view.setViewOffset(cw, ch, 0, -heroShift * s.hero, cw, ch); else if (view.view?.enabled) view.clearViewOffset(); view.position.set(0, 0, far * Math.pow(1.02 / far, s.fly));
      drawPrints(t); renderer.render(scene, view);
    }
  };
}
