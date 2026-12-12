// Cena 3D da Central de Contatos (Three.js): globo de conexões, anéis e moedas
// tridimensionais com os ícones de cada canal. A rolagem escolhe qual moeda vem para frente.
import * as THREE from 'three';

const st = window.__pfo || (window.__pfo = { focus: 'hub', p: 0, coins: [] });
const ICO = window.PFO_ICONES || {};
const cv = document.getElementById('gl');
const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches;
let R;
try {
  R = new THREE.WebGLRenderer({ canvas: cv, antialias: true, alpha: true, powerPreference: 'high-performance' });
} catch (e) { document.documentElement.classList.add('no-gl'); throw e; }
R.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
R.outputColorSpace = THREE.SRGBColorSpace;
R.toneMapping = THREE.ACESFilmicToneMapping;

const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x06111f, 9, 22);
const cam = new THREE.PerspectiveCamera(38, 1, 0.1, 60);
cam.position.set(0, 0, 10);

scene.add(new THREE.AmbientLight(0x8fa6ff, 0.55));
const key = new THREE.DirectionalLight(0xffffff, 2.2); key.position.set(4, 5, 6); scene.add(key);
const rim = new THREE.PointLight(0x22d3ee, 40, 14, 2); rim.position.set(-3, -1, 3); scene.add(rim);
const fill = new THREE.PointLight(0x4f7bff, 22, 16, 2); fill.position.set(3, 2, -3); scene.add(fill);

// ---------- globo de conexões ----------
const hub = new THREE.Group(); scene.add(hub);
const dots = new THREE.Points(new THREE.IcosahedronGeometry(1.75, 5),
  new THREE.PointsMaterial({ color: 0xffffff, size: 0.028, transparent: true, opacity: 0.75, depthWrite: false }));
hub.add(dots);
const wire = new THREE.LineSegments(new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.8, 1)),
  new THREE.LineBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0.22 }));
hub.add(wire);
const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.0, 1),
  new THREE.MeshStandardMaterial({ color: 0x1e5bd8, emissive: 0x06304a, roughness: 0.3, metalness: 0.55, flatShading: true }));
hub.add(core);
const shell = new THREE.Mesh(new THREE.IcosahedronGeometry(1.22, 2),
  new THREE.MeshPhysicalMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0, transmission: 0.6, transparent: true, opacity: 0.18, thickness: 0.5 }));
hub.add(shell);
const rings = [];
[[2.35, 0x22d3ee, 0.9], [2.75, 0xffffff, 0.35], [3.2, 0x22c55e, 0.35]].forEach(([r, c, o], i) => {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, 0.012, 8, 160), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: o }));
  m.rotation.set(1.2 + i * 0.35, 0.3 * i, i * 0.6); hub.add(m); rings.push(m);
  // um "satélite" correndo em cada anel
  const s = new THREE.Mesh(new THREE.SphereGeometry(0.055, 12, 12), new THREE.MeshBasicMaterial({ color: i ? 0xffffff : 0x67e8f9 }));
  m.add(s); m.userData.s = s; m.userData.r = r;
});

// ---------- estrelas / partículas ----------
const mob = innerWidth < 860;
const N = mob ? 260 : 600, pos = new Float32Array(N * 3);
for (let i = 0; i < N; i++) {
  const r = 6 + Math.random() * 10, t = Math.random() * Math.PI * 2, f = Math.acos(2 * Math.random() - 1);
  pos[i * 3] = r * Math.sin(f) * Math.cos(t); pos[i * 3 + 1] = r * Math.sin(f) * Math.sin(t); pos[i * 3 + 2] = r * Math.cos(f) - 4;
}
const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
const stars = new THREE.Points(sg, new THREE.PointsMaterial({ color: 0xc9d6ff, size: 0.035, transparent: true, opacity: 0.8, depthWrite: false }));
scene.add(stars);

// ---------- moedas 3D com ícones ----------
function face(k, bg, fg) {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
  const x = c.getContext('2d');
  const g = x.createRadialGradient(S * 0.35, S * 0.3, S * 0.05, S / 2, S / 2, S / 2);
  g.addColorStop(0, bg[0]); g.addColorStop(1, bg[1]);
  x.fillStyle = g; x.beginPath(); x.arc(S / 2, S / 2, S / 2, 0, 7); x.fill();
  x.strokeStyle = 'rgba(255,255,255,.4)'; x.lineWidth = 10; x.beginPath(); x.arc(S / 2, S / 2, S / 2 - 22, 0, 7); x.stroke();
  const sc = S * 0.5 / 24; x.save(); x.translate(S / 2 - 12 * sc, S / 2 - 12 * sc); x.scale(sc, sc);
  x.strokeStyle = fg; x.lineWidth = 2.1; x.lineCap = 'round'; x.lineJoin = 'round';
  (ICO[k] || ICO.info || []).forEach(d => x.stroke(new Path2D(d)));
  x.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  t.center.set(0.5, 0.5); t.rotation = window.__rot != null ? window.__rot : 0;
  return t;
}
const RED = ['#22d3ee', '#1e5bd8'], WHITE = ['#ffffff', '#c4d1de'], NAVY = ['#1e4c8a', '#0c2038'], GREEN = ['#34d399', '#15803d'];
const PAL = { ig: [RED, '#fff'], wa: [GREEN, '#fff'], grupo: [NAVY, '#fff'], mail: [WHITE, '#1e5bd8'], link: [GREEN, '#fff'], news: [WHITE, '#0c2038'],
  fb: [NAVY, '#fff'], yt: [RED, '#fff'], tt: [WHITE, '#0c2038'], mega: [RED, '#fff'], cam: [NAVY, '#fff'], pin: [WHITE, '#1e5bd8'] };
const geo = new THREE.CylinderGeometry(0.62, 0.62, 0.16, 64, 1); geo.rotateX(Math.PI / 2);
const edge = new THREE.MeshStandardMaterial({ color: 0xd9dfee, metalness: 0.9, roughness: 0.25 });
const coins = {};
(st.coins || []).forEach((k, i, all) => {
  const [bg, fg] = PAL[k] || [NAVY, '#fff'];
  const tex = face(k, bg, fg);
  const mf = new THREE.MeshStandardMaterial({ map: tex, emissive: 0xffffff, emissiveMap: tex, emissiveIntensity: 0.45, metalness: 0.2, roughness: 0.4 });
  const m = new THREE.Mesh(geo, [edge, mf, mf]);
  const g = new THREE.Group(); g.add(m);
  const halo = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.018, 8, 80), new THREE.MeshBasicMaterial({ color: 0x22d3ee, transparent: true, opacity: 0 }));
  g.add(halo);
  g.userData = { a: (i / all.length) * Math.PI * 2, m, halo, spin: 0, s: 1 };
  scene.add(g); coins[k] = g;
});

// ---------- tamanho, mouse, rolagem ----------
let W = 1, H = 1, wide = true;
function size() {
  W = innerWidth; H = innerHeight; wide = W >= 860;
  R.setSize(W, H, false); cam.aspect = W / H; cam.updateProjectionMatrix();
}
size(); addEventListener('resize', size);
const mouse = { x: 0, y: 0, tx: 0, ty: 0 };
addEventListener('pointermove', e => { mouse.tx = e.clientX / W - 0.5; mouse.ty = e.clientY / H - 0.5; }, { passive: true });
addEventListener('touchmove', e => { const t = e.touches[0]; if (t) { mouse.tx = t.clientX / W - 0.5; mouse.ty = t.clientY / H - 0.5; } }, { passive: true });
let vel = 0, giro = 0, hpS = 0; // velocidade da rolagem (dedo ou mouse) e o giro acumulado

const v = new THREE.Vector3(), clock = new THREE.Clock();
let t = 0, last = '', flip = 0, run = true;
document.addEventListener('visibilitychange', () => { run = !document.hidden; if (run) { clock.getDelta(); loop(); } });

function loop() {
  if (!run) return;
  const dt = Math.min(clock.getDelta(), 0.1); t += reduz ? 0 : dt;
  const ez = a => 1 - Math.pow(1 - a, dt * 60); // suavização igual em qualquer taxa de quadros
  mouse.x += (mouse.tx - mouse.x) * ez(0.05); mouse.y += (mouse.ty - mouse.y) * ez(0.05);
  vel += ((st.v || 0) - vel) * ez(0.12); st.v = (st.v || 0) * Math.pow(0.9, dt * 60);
  const sv = Math.max(-1, Math.min(1, vel / 2500)); giro += sv * dt * 6;
  const f = st.focus || 'hub', p = st.p || 0, hubOn = f === 'hub';
  // mergulho da abertura: só vale enquanto o globo é o foco
  const hpAlvo = hubOn ? (st.hp || 0) : 0; hpS += (hpAlvo - hpS) * ez(0.08);
  const he = hpS * hpS * (3 - 2 * hpS); // suavizado
  if (f !== last) { last = f; flip = 1; }
  flip *= Math.pow(0.94, dt * 60);

  // globo: grande na abertura, recua quando uma moeda vem para frente
  const hx = wide ? 3.4 * (1 - he) : 0, hy = wide ? 0 : (hubOn ? 3.55 - he * 2.6 : 2.3);
  const hs = hubOn ? (wide ? 1.0 : 0.5) : (wide ? 0.72 : 0.42);
  hub.position.lerp(v.set(hx + (hubOn ? 0 : 0.6), hy + (hubOn ? 0 : 0.2), hubOn ? 0 : -2.5), ez(0.05));
  hub.scale.setScalar(hub.scale.x + (hs * (1 + he * 0.55) - hub.scale.x) * ez(0.05));
  hub.rotation.y = t * 0.12 + p * Math.PI * 2.2 + mouse.x * 0.4 + giro * 0.5 + he * Math.PI * 1.5;
  hub.rotation.x = 0.25 + mouse.y * 0.3 + Math.sin(p * Math.PI) * 0.3;
  core.rotation.y = -t * 0.4 - he * 4; core.rotation.z = t * 0.2;
  core.material.emissiveIntensity = 1 + he * 2.5 + Math.sin(t * 3) * 0.2 * he;
  rings.forEach((r, i) => { r.rotation.z += dt * (0.12 + i * 0.05) * (i % 2 ? -1 : 1);
    const a = t * (0.9 - i * 0.2); r.userData.s.position.set(Math.cos(a) * r.userData.r, Math.sin(a) * r.userData.r, 0); });
  stars.rotation.y = t * 0.01 + p * 0.6; stars.rotation.x = p * 0.3; stars.rotation.z = he * 1.2;
  stars.scale.set(1, 1, 1 + he * 2.5); // efeito de dobra na velocidade

  // moedas
  const keys = Object.keys(coins), n = keys.length;
  keys.forEach((k, i) => {
    const g = coins[k], u = g.userData, on = k === f;
    let tx, ty, tz, ts;
    if (on) {
      tx = wide ? 3.35 : 0; ty = wide ? 0.1 : 2.55; tz = wide ? 2.4 : 1.2; ts = wide ? 1.7 : 1.0;
    } else {
      const a = u.a + t * 0.18 + p * 2.5 + giro + he * 3.5;
      const rx = (wide ? 2.7 : 1.45) * (hubOn ? 1 + he * 1.1 : 0.9), ry = (wide ? 1.3 : (hubOn ? 0.45 : 0.7)) * (1 + he * 1.6);
      tx = hub.position.x + Math.cos(a) * rx; ty = hub.position.y + Math.sin(a) * ry + Math.sin(t + i) * 0.08;
      tz = hub.position.z + Math.sin(a) * (wide ? 1.6 : 1) * (1 + he * 0.6) - he * 2.2; ts = (hubOn ? 0.85 : 0.55) * (wide ? 1 : 0.7) * (1 - he * 0.25);
    }
    g.position.lerp(v.set(tx, ty, tz), ez(on ? 0.07 : 0.05));
    u.s += (ts - u.s) * ez(0.07); g.scale.setScalar(u.s);
    if (on) {
      u.spin += (Math.PI * 2 * flip - u.spin) * ez(0.1);
      g.rotation.y = -0.35 + mouse.x * 0.9 + Math.sin(t * 1.2) * 0.12 + u.spin + sv * 1.4;
      g.rotation.x = mouse.y * 0.6 + Math.sin(t * 0.9) * 0.08 - sv * 0.5;
      g.position.x += mouse.x * 0.04; g.position.y -= mouse.y * 0.04;
    } else {
      g.rotation.y += dt * (0.9 + Math.abs(sv) * 8); g.rotation.x = Math.sin(t + i) * 0.25 + sv * 0.6;
    }
    u.halo.material.opacity += ((on ? 0.9 : 0) - u.halo.material.opacity) * ez(0.08);
    u.halo.rotation.z = t;
  });

  cam.position.x += (mouse.x * 0.6 - cam.position.x) * ez(0.05);
  cam.position.y += (-mouse.y * 0.4 - cam.position.y) * ez(0.05);
  cam.position.z = (wide ? 10 : 12.5) + Math.sin(p * Math.PI) * 0.8 - he * (wide ? 4.2 : 5.5);
  cam.lookAt((wide ? 1.2 : 0) * (1 - he), (wide ? 0 : 1.2) * (1 - he), 0);
  cam.rotateZ(he * 0.18 * Math.sin(t * 0.6)); // leve inclinação de câmera de cinema
  rim.position.x = -3 + Math.sin(t * 0.7) * 2;
  R.render(scene, cam);
  requestAnimationFrame(loop);
}
loop();
window.PFO3D = { ok: true, coins: Object.keys(coins), _d: () => ({ W, H, wide, hub: hub.position.toArray(), c: Object.fromEntries(Object.entries(coins).map(([k, g]) => [k, g.position.toArray().map(n => +n.toFixed(2)).concat(+g.scale.x.toFixed(2))])) }) };
