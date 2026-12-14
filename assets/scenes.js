/* Escenas 3D del curso · Three.js */
import * as THREE from 'three';

const C = { teal: 0x0F3B49, blue: 0x469DE6, cyan: 0xBCF8FF, mint: 0x00FFCC, yellow: 0xFECB28, white: 0xffffff };
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;

function glOK() { try { const c = document.createElement('canvas'); return !!(c.getContext('webgl2') || c.getContext('webgl')); } catch { return false; } }

/* Round, soft sprite for points */
const dotTex = (() => { const c = document.createElement('canvas'); c.width = c.height = 64; const x = c.getContext('2d'); const g = x.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(.35, 'rgba(255,255,255,.6)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); return t; })();

/* Generic scene factory: resizes to its container, renders only when visible */
function stage(canvasId, { fov = 45, pos = [0, 4, 10], look = [0, 0, 0] } = {}) {
  const canvas = document.getElementById(canvasId); if (!canvas) return null;
  const host = canvas.parentElement;
  if (!glOK()) { host.insertAdjacentHTML('beforeend', '<div class="nogl">Tu navegador no tiene WebGL activo: la visualización 3D no está disponible, pero todo el contenido sigue aquí.</div>'); return null; }
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(fov, 1, .1, 200);
  camera.position.set(...pos); camera.lookAt(...look);
  scene.add(new THREE.AmbientLight(0xffffff, .55));
  const dl = new THREE.DirectionalLight(0xffffff, 1.1); dl.position.set(5, 10, 7); scene.add(dl);
  const pl = new THREE.PointLight(C.mint, 18, 30); pl.position.set(-4, 3, 2); scene.add(pl);
  const labels = [];
  const S = { scene, camera, renderer, host, labels, visible: false, update: null, mouse: { x: 0, y: 0 } };
  const base = new THREE.Vector3(...pos), tgt = new THREE.Vector3(...look);
  const resize = () => { const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return; renderer.setSize(w, h, false); camera.aspect = w / h;
    const k = camera.aspect < 1.25 ? Math.pow(1.25 / camera.aspect, .8) : 1; camera.position.copy(tgt).add(base.clone().sub(tgt).multiplyScalar(k)); camera.lookAt(tgt); camera.updateProjectionMatrix(); };
  new ResizeObserver(resize).observe(host); resize();
  new IntersectionObserver(([e]) => { S.visible = e.isIntersecting; }, { threshold: .02 }).observe(host);
  host.addEventListener('pointermove', e => { const r = host.getBoundingClientRect(); S.mouse.x = (e.clientX - r.left) / r.width * 2 - 1; S.mouse.y = -((e.clientY - r.top) / r.height * 2 - 1); });
  S.label = (text, obj, cls = 'lbl tag') => { const el = document.createElement('div'); el.className = cls; el.innerHTML = text; host.appendChild(el); const L = { el, obj, v: new THREE.Vector3() }; labels.push(L); return L; };
  const clock = new THREE.Clock(); let t = 0;
  const loop = () => {
    requestAnimationFrame(loop);
    if (!S.visible) { clock.getDelta(); return; }
    const dt = Math.min(clock.getDelta(), .05); t += reduce ? dt * .25 : dt;
    S.update && S.update(t, dt);
    renderer.render(scene, camera);
    const w = host.clientWidth, h = host.clientHeight;
    labels.forEach(L => { (L.obj.isVector3 ? L.v.copy(L.obj) : L.obj.getWorldPosition(L.v)); L.v.project(camera); L.el.style.left = ((L.v.x + 1) / 2 * w) + 'px'; L.el.style.top = ((1 - L.v.y) / 2 * h) + 'px'; L.el.style.opacity = L.v.z < 1 ? (L.hide ? 0 : 1) : 0; });
  };
  loop();
  return S;
}
const lerp = (a, b, k) => a + (b - a) * k;
const ICO_PLAY = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 3 20 12 6 21 6 3"/></svg>';
const ICO_PAUSE = '<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="14" y="4" width="4" height="16" rx="1"/><rect x="6" y="4" width="4" height="16" rx="1"/></svg>';

/* ============ HERO · partículas que se destilan ============ */
(() => {
  const S = stage('scene-hero', { fov: 50, pos: [0, 0, 14] }); if (!S) return;
  const N = innerWidth < 700 ? 2600 : 5200;
  const shapes = [new Float32Array(N * 3), new Float32Array(N * 3), new Float32Array(N * 3)];
  for (let i = 0; i < N; i++) {
    // 0 · caos: nube dispersa
    const r = 4 + Math.random() * 6, th = Math.random() * Math.PI * 2, ph = Math.acos(2 * Math.random() - 1);
    shapes[0].set([r * Math.sin(ph) * Math.cos(th) * 1.5, r * Math.cos(ph) * .8, r * Math.sin(ph) * Math.sin(th)], i * 3);
    // 1 · destilación: embudo en espiral
    const u = i / N, a = u * Math.PI * 26, rad = .25 + (1 - u) * 4.6;
    shapes[1].set([Math.cos(a) * rad + (Math.random() - .5) * .25, 5 - u * 10, Math.sin(a) * rad + (Math.random() - .5) * .25], i * 3);
    // 2 · loop: toro (sistema)
    const p = Math.random() * Math.PI * 2, q = Math.random() * Math.PI * 2, R = 4.2, rr = .55 + Math.random() * .35;
    shapes[2].set([(R + rr * Math.cos(q)) * Math.cos(p), rr * Math.sin(q), (R + rr * Math.cos(q)) * Math.sin(p)], i * 3);
  }
  const pos = new Float32Array(shapes[0]); const col = new Float32Array(N * 3);
  const ca = new THREE.Color(C.blue), cb = new THREE.Color(C.mint), cc = new THREE.Color(C.cyan);
  for (let i = 0; i < N; i++) { const k = Math.random(); const c = k < .5 ? ca.clone().lerp(cc, k * 2) : cc.clone().lerp(cb, (k - .5) * 2); col.set([c.r, c.g, c.b], i * 3); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const m = new THREE.PointsMaterial({ size: innerWidth < 700 ? .12 : .16, map: dotTex, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: .95 });
  const pts = new THREE.Points(g, m); S.scene.add(pts);
  // gota central
  const drop = new THREE.Mesh(new THREE.SphereGeometry(.35, 32, 32), new THREE.MeshStandardMaterial({ color: C.yellow, emissive: C.yellow, emissiveIntensity: .8 }));
  S.scene.add(drop);
  const group = new THREE.Group(); group.add(pts); group.add(drop); S.scene.add(group);
  group.position.x = innerWidth > 980 ? 3.2 : 0;
  let target = 0, last = 0;
  S.update = (t) => {
    const cyc = t % 18, phase = cyc < 4 ? 0 : cyc < 11 ? 1 : 2; if (phase !== last) { target = phase; last = phase; }
    const A = shapes[target]; const k = .025;
    for (let i = 0; i < N * 3; i++) pos[i] += (A[i] - pos[i]) * k;
    g.attributes.position.needsUpdate = true;
    group.rotation.y = t * .08 + S.mouse.x * .35; group.rotation.x = .25 + S.mouse.y * .15;
    drop.position.y = target === 1 ? -5.4 + Math.sin(t * 2) * .1 : Math.sin(t) * .3;
    drop.scale.setScalar(target === 1 ? 1 : .6);
  };
  addEventListener('resize', () => { group.position.x = innerWidth > 980 ? 3.2 : 0; });
})();

const objs = () => (window.DI_OBJ ? window.DI_OBJ() : []);
const vname = i => (window.DI_VN ? window.DI_VN(i) : (i ? 'Consumo Masivo' : 'Industrial'));
const ctrlButtons = (el, items, onPick) => { el.innerHTML = items.map((t, i) => `<button data-i="${i}">${t}</button>`).join(''); el.onclick = e => { const b = e.target.closest('button'); if (b) onPick(+b.dataset.i, true); }; return i => [...el.children].forEach((b, j) => b.classList.toggle('on', j === i)); };

/* ============ B1 · dos verticales, una meta ============ */
(() => {
  const S = stage('scene-suma', { fov: 42, pos: [0, 3.6, 14.5], look: [0, 2.3, 0] }); if (!S) return;
  const O = objs(); const cols = O.map(o => new THREE.Color(o.c));
  const HA = [1.0, .7, .5, .6, .4], HB = [.8, .9, .6, .5, .5];
  const grp = new THREE.Group(); S.scene.add(grp);
  const floor = new THREE.Mesh(new THREE.CircleGeometry(8, 64), new THREE.MeshBasicMaterial({ color: C.cyan, transparent: true, opacity: .06 })); floor.rotation.x = -Math.PI / 2; grp.add(floor);
  const mat = c => new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .22, metalness: .15, roughness: .4, transparent: true, opacity: 1 });
  const stack = (x, H, w) => { let y = 0; return H.map((h, j) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 1, w), mat(cols[j])); m.position.set(x, y + h / 2, 0); m.scale.y = h; m.userData = { y0: y + h / 2, h }; y += h + .06; grp.add(m); return m; }); };
  const A = stack(-4.2, HA, 1.5), B = stack(4.2, HB, 1.5);
  const HC = HA.map((h, j) => (h + HB[j]) * .66); const Cst = stack(0, HC, 2.1);
  const topA = new THREE.Object3D(), topB = new THREE.Object3D(), topC = new THREE.Object3D();
  topA.position.set(-4.2, HA.reduce((a, b) => a + b + .06, 0) + .5, 0); topB.position.set(4.2, HB.reduce((a, b) => a + b + .06, 0) + .5, 0); topC.position.set(0, HC.reduce((a, b) => a + b + .06, 0) + .55, 0);
  [topA, topB, topC].forEach(o => grp.add(o));
  const la = S.label(vname(0), topA), lb = S.label(vname(1), topB), lc = S.label('<b>MEGA 2030</b>', topC, 'lbl big-lbl');
  document.addEventListener('di:names', () => { la.el.innerHTML = vname(0); lb.el.innerHTML = vname(1); });
  // partículas que fluyen de las verticales al centro
  const N = 220, pos = new Float32Array(N * 3), ph = Array.from({ length: N }, () => Math.random()), side = Array.from({ length: N }, (_, i) => i % 2), lvl = Array.from({ length: N }, () => Math.floor(Math.random() * 5));
  const pts = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)), new THREE.PointsMaterial({ size: .14, map: dotTex, color: C.mint, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0 }));
  grp.add(pts);
  const panel = document.getElementById('suma-panel');
  const TXT = [
    ['Por vertical', 'Cada vertical aporta a los cinco objetivos con su propio tamaño, margen y ritmo. Son dos verticales distintas, cada una con varios negocios: sumarlas exige reglas explícitas.'],
    ['Consolidado', 'La meta corporativa es la consolidación: promedio ponderado por ventas en rentabilidad, incluida la caja (menos lo que no se asigna a ninguna vertical), e hitos comunes o sumados en sostenibilidad, sistemas, personas y largo plazo.']
  ];
  let st = 0, auto = !reduce, t0 = 0, k = 0;
  const setBtn = ctrlButtons(document.getElementById('suma-ctrls'), TXT.map(x => x[0]), (i, user) => { show(i); if (user) auto = false; });
  const show = i => { st = i; setBtn(i); const O2 = objs(); panel.innerHTML = `<h4>${TXT[i][0]}</h4>${TXT[i][1]}<div class="legend">${O2.map(o => `<span style="--c:${o.c}">${o.t}</span>`).join('')}</div>`; };
  show(0);
  document.addEventListener('di:names', () => show(st));
  S.update = t => {
    if (auto && t - t0 > 5) { t0 = t; show(st ? 0 : 1); }
    k = lerp(k, st, .05);
    Cst.forEach(m => { m.scale.y = Math.max(.01, m.userData.h * k); m.position.y = m.userData.y0 * k + (1 - k) * .01; m.material.opacity = .25 + .75 * k; });
    [...A, ...B].forEach(m => { m.material.opacity = 1 - .45 * k; });
    lc.el.style.opacity = k > .6 ? 1 : 0; lc.hide = k < .6;
    pts.material.opacity = .9 * k;
    for (let i = 0; i < N; i++) {
      ph[i] += .004 + (i % 7) * .0006; if (ph[i] > 1) { ph[i] = 0; lvl[i] = Math.floor(Math.random() * 5); }
      const src = side[i] ? B : A, from = src[lvl[i]].position, to = Cst[lvl[i]].position, u = ph[i];
      pos[i * 3] = lerp(from.x, to.x, u) + Math.sin(i) * .3; pos[i * 3 + 1] = lerp(from.y, to.y * Math.max(k, .2), u) + Math.sin(u * Math.PI) * .9; pos[i * 3 + 2] = Math.cos(i) * .5;
    }
    pts.geometry.attributes.position.needsUpdate = true;
    grp.rotation.y = Math.sin(t * .22) * .28 + S.mouse.x * .15;
    grp.scale.setScalar(S.camera.aspect < .9 ? .74 : 1);
  };
})();

/* ============ B3 · cinco formas de llegar a la misma meta ============ */
(() => {
  const S = stage('scene-ruta', { fov: 42, pos: [0, 2.4, 13.5], look: [0, .2, 0] }); if (!S) return;
  const SH = window.DI_SHAPES || [];
  const cols = [C.cyan, C.blue, C.mint, C.yellow, 0xff8fa3];
  const grp = new THREE.Group(); S.scene.add(grp);
  const X0 = -5, X1 = 5, Y0 = 0, Y1 = 3.4, n = 4;
  // ejes y marcas de año
  const axMat = new THREE.LineBasicMaterial({ color: C.cyan, transparent: true, opacity: .35 });
  grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(X0 - .4, -.6, 2.6), new THREE.Vector3(X1 + .4, -.6, 2.6)]), axMat));
  for (let k = 0; k <= n; k++) { const o = new THREE.Object3D(); o.position.set(X0 + (X1 - X0) * k / n, -1.0, 2.6); grp.add(o); S.label(String(2026 + k), o, 'lbl yr'); }
  const pStart = new THREE.Vector3(X0, Y0, 0), pEnd = new THREE.Vector3(X1, Y1, 0);
  const sA = new THREE.Object3D(); sA.position.set(X0 - .2, Y0 + .7, 0); grp.add(sA); S.label('Hoy · 2026', sA);
  const sB = new THREE.Object3D(); sB.position.set(X1, Y1 + .75, 0); grp.add(sB); S.label('MEGA 2030', sB);
  const curves = SH.map(([k, t, f], i) => {
    const z = (i - 2) * .9;
    const pts = []; for (let s = 0; s <= 60; s++) { const u = s / 60; pts.push(new THREE.Vector3(X0 + (X1 - X0) * u, Y0 + (Y1 - Y0) * f(u), z * Math.sin(Math.PI * u))); }
    const cv = new THREE.CatmullRomCurve3(pts);
    const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 120, .07, 10, false), new THREE.MeshStandardMaterial({ color: cols[i], emissive: cols[i], emissiveIntensity: .35, transparent: true, opacity: .35 }));
    grp.add(m);
    const dots = []; for (let y = 1; y < n; y++) { const u = y / n; const d = new THREE.Mesh(new THREE.SphereGeometry(.12, 16, 16), new THREE.MeshStandardMaterial({ color: cols[i], emissive: cols[i], emissiveIntensity: .5, transparent: true, opacity: .4 })); d.position.copy(cv.getPoint(u)); grp.add(d); dots.push(d); }
    return { cv, m, dots };
  });
  [pStart, pEnd].forEach(p => { const s = new THREE.Mesh(new THREE.SphereGeometry(.26, 24, 24), new THREE.MeshStandardMaterial({ color: C.yellow, emissive: C.yellow, emissiveIntensity: .7 })); s.position.copy(p); grp.add(s); });
  const ball = new THREE.Mesh(new THREE.SphereGeometry(.2, 24, 24), new THREE.MeshStandardMaterial({ color: C.white, emissive: C.mint, emissiveIntensity: .9 })); grp.add(ball);
  const panel = document.getElementById('ruta-panel');
  let act = 1, auto = !reduce, t0 = 0, run = 0;
  const setBtn = ctrlButtons(document.getElementById('ruta-ctrls'), SH.map(s => s[1]), (i, user) => { show(i); if (user) auto = false; });
  const show = i => { act = i; run = 0; setBtn(i); panel.innerHTML = `<span class="pnl-stg" style="--c:#${new THREE.Color(cols[i]).getHexString()}">Forma ${i + 1} de ${SH.length}</span><h4>${SH[i][1]}</h4>${SH[i][3]}`; };
  if (SH.length) show(1);
  S.update = t => {
    if (auto && t - t0 > 5.5) { t0 = t; show((act + 1) % SH.length); }
    run = Math.min(1, run + .006);
    curves.forEach((c, i) => { const on = i === act; c.m.material.opacity = lerp(c.m.material.opacity, on ? 1 : .18, .1); c.dots.forEach(d => { d.material.opacity = on ? 1 : .15; d.scale.setScalar(on ? 1.3 : 1); }); });
    if (curves[act]) ball.position.copy(curves[act].cv.getPoint(run));
    grp.rotation.y = Math.sin(t * .2) * .16 + S.mouse.x * .12;
    grp.scale.setScalar(S.camera.aspect < .9 ? .74 : 1);
  };
})();

/* ============ B4 · cascada: las metas bajan, los resultados suben ============ */
(() => {
  const S = stage('scene-cascada', { fov: 44, pos: [0, .8, 14.5], look: [0, -.4, 0] }); if (!S) return;
  const grp = new THREE.Group(); S.scene.add(grp);
  const node = (x, y, r, c) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 28, 28), new THREE.MeshStandardMaterial({ color: c, emissive: c, emissiveIntensity: .35, metalness: .2, roughness: .35 })); m.position.set(x, y, 0); grp.add(m); return m; };
  const root = node(0, 3.4, .55, C.yellow);
  const verts = [node(-3, 1.6, .4, C.mint), node(3, 1.6, .4, C.blue)];
  const areas = [-5, -3, -1, 1, 3, 5].map((x, i) => node(x, -.2, .26, i < 3 ? C.mint : C.blue));
  const teams = []; areas.forEach((a, i) => [-.45, .45].forEach(d => teams.push(node(a.position.x + d, -1.9, .15, C.cyan))));
  const lineMat = new THREE.LineBasicMaterial({ color: C.cyan, transparent: true, opacity: .35 });
  const link = (a, b) => grp.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints([a.position, b.position]), lineMat));
  verts.forEach(v => link(root, v)); areas.forEach((a, i) => link(verts[i < 3 ? 0 : 1], a)); teams.forEach((tm, i) => link(areas[Math.floor(i / 2)], tm));
  const at = (x, y) => { const o = new THREE.Object3D(); o.position.set(x, y, 0); grp.add(o); return o; };
  S.label('<b>MEGA 2030</b>', at(0, 4.6), 'lbl big-lbl');
  const lv = [S.label(vname(0), at(-3, 2.35)), S.label(vname(1), at(3, 2.35))];
  document.addEventListener('di:names', () => { lv[0].el.innerHTML = vname(0); lv[1].el.innerHTML = vname(1); });
  S.label('Gerencias · OKR Q1', at(0, -.85), 'lbl yr');
  S.label('Cada persona', at(0, -2.6), 'lbl yr');
  // rutas: raíz → vertical → área → equipo
  const paths = teams.map((tm, i) => { const a = Math.floor(i / 2); return [root.position, verts[a < 3 ? 0 : 1].position, areas[a].position, tm.position]; });
  const N = 300, pos = new Float32Array(N * 3), ph = Array.from({ length: N }, () => Math.random()), pi = Array.from({ length: N }, () => Math.floor(Math.random() * paths.length));
  const pm = new THREE.PointsMaterial({ size: .13, map: dotTex, color: C.mint, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  grp.add(new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(pos, 3)), pm));
  const geo = [...grp.children].find(o => o.isPoints).geometry;
  const panel = document.getElementById('cascada-panel');
  const TXT = [
    ['Los compromisos bajan', 'La MEGA de cada vertical se vuelve hitos; cada gerencia define cómo aporta y sus OKR del trimestre; cada persona, un compromiso y una métrica que controla.', C.mint],
    ['Los resultados suben', 'Si cada persona cumple, cada gerencia cumple su trimestre, la vertical avanza en su escalera de hitos y la MEGA se acerca. El seguimiento semanal lo hace visible.', C.yellow]
  ];
  let mode = 0, auto = !reduce, t0 = 0;
  const setBtn = ctrlButtons(document.getElementById('cascada-ctrls'), TXT.map(x => x[0]), (i, user) => { show(i); if (user) auto = false; });
  const show = i => { mode = i; setBtn(i); pm.color.set(TXT[i][2]); panel.innerHTML = `<h4>${TXT[i][0]}</h4>${TXT[i][1]}`; };
  show(0);
  const tmp = new THREE.Vector3();
  S.update = t => {
    if (auto && t - t0 > 5) { t0 = t; show(mode ? 0 : 1); }
    for (let i = 0; i < N; i++) {
      ph[i] += .0035 + (i % 5) * .0005; if (ph[i] > 1) { ph[i] = 0; pi[i] = Math.floor(Math.random() * paths.length); }
      const u = mode ? 1 - ph[i] : ph[i], seg = Math.min(2, Math.floor(u * 3)), f = u * 3 - seg, p = paths[pi[i]];
      tmp.copy(p[seg]).lerp(p[seg + 1], f); pos.set([tmp.x, tmp.y, tmp.z + Math.sin(i * 1.7) * .12], i * 3);
    }
    geo.attributes.position.needsUpdate = true;
    root.rotation.y = t * .5; root.scale.setScalar(1 + Math.sin(t * 2) * .04);
    grp.rotation.y = Math.sin(t * .2) * .2 + S.mouse.x * .12;
    grp.scale.setScalar(S.camera.aspect < .9 ? .9 : 1);
  };
})();
