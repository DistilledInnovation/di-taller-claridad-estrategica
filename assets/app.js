/* Claridad estratégica · Taller 2 de planeación con IA · Distilled Innovation */
(function () {
  const GH = 'https://github.com/DistilledInnovation/di-taller-claridad-estrategica';
  const ghUrl = p => !p ? GH : (p.includes('.') ? `${GH}/blob/main/${p}` : `${GH}/tree/main/${p}`);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const P = window.DI_PROMPTS || {};
  const I = (n, c = '') => `<i data-lucide="${n}" class="li${c ? ' ' + c : ''}"></i>`;
  const icons = () => window.lucide && window.lucide.createIcons();
  window.DI_ICONS = icons;
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PFX = 'dce.';
  const store = { get: (k, d) => { try { return JSON.parse(localStorage.getItem(PFX + k)) ?? d; } catch { return d; } }, set: (k, v) => localStorage.setItem(PFX + k, JSON.stringify(v)) };
  const clone = o => JSON.parse(JSON.stringify(o));

  /* ---------- Nombres y focos ---------- */
  const DEF_OBJ = ['Rentabilidad', 'Sostenibilidad', 'Sistemas y procesos', 'Personas'];
  const names = store.get('names', { empresa: 'TRONEX', v1: 'Industrial', v2: 'Consumo Masivo', objs: DEF_OBJ.slice() });
  if (!Array.isArray(names.objs) || names.objs.length !== 4) names.objs = DEF_OBJ.slice();
  const OBJ = [
    { ic: 'trending-up', c: '#00FFCC' }, { ic: 'shield', c: '#469DE6' }, { ic: 'cpu', c: '#FECB28' }, { ic: 'users', c: '#BCF8FF' }
  ];
  const PIL = [0, 1, 2, 3];
  const on = n => names.objs[n] || DEF_OBJ[n];
  const vn = i => i === 0 ? (names.v1 || 'Industrial') : (names.v2 || 'Consumo Masivo');
  window.DI_OBJ = () => OBJ.map((o, i) => ({ ...o, t: on(i) }));
  window.DI_VN = vn;

  /* ---------- Toast y copia ---------- */
  const toast = msg => { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2400); };
  const copy = async txt => { try { await navigator.clipboard.writeText(txt); } catch { const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove(); } };

  /* ---------- Tablero de MEGA e hitos ---------- */
  const YEARS = ['2027', '2028', '2029', '2030'];
  const SIS27 = 'Mapa de conocimiento tributario en los países de expansión\nProceso de acompañamiento a la internacionalización\nBlindaje tributario\n(Hitos corporativos de internacionalización, acordados en la sesión 1)';
  const TAB_DEF = {
    '0-0-m': 'Utilidad operacional y utilidad neta sobre ventas', '0-0-2030': 'Operacional 12 % · neta 5 %',
    '1-0-m': 'Utilidad operacional y utilidad neta sobre ventas', '1-0-2030': 'Operacional 12 % · neta 10 %',
    '0-1-m': 'Sostenibilidad económica: ventas y financiación (social y ambiental, sin meta todavía)', '0-1-2030': 'Ventas USD 35 M · financiación USD 5 M',
    '1-1-m': 'Sostenibilidad económica: ventas y financiación (social y ambiental, sin meta todavía)', '1-1-2030': 'Ventas USD 70 M · financiación USD 10 M',
    '0-2-2027': SIS27, '1-2-2027': SIS27
  };
  let tab = store.get('tab', clone(TAB_DEF));
  // migra los valores de la primera versión del sitio
  Object.entries({ '1-1-2030': 'financiación ≈ USD 3 M', '0-2-2027': 'validar en qué vertical', '1-2-2027': 'validar en qué vertical', '0-1-m': 'ventas y financiación', '1-1-m': 'ventas y financiación' }).forEach(([k, old]) => { if ((tab[k] || '').includes(old) && !(tab[k] || '').includes('sin meta')) tab[k] = TAB_DEF[k]; });
  let tabV = 0;
  const cell = (v, p, k) => (tab[`${v}-${p}-${k}`] || '').trim();
  const renderTab = () => {
    $('#tab-v').innerHTML = [0, 1].map(v => `<button data-v="${v}" class="${v === tabV ? 'on' : ''}">${esc(vn(v))}</button>`).join('');
    $('#tab-grid').innerHTML = `<div></div><div class="pg-h">Métrica</div>${YEARS.map(y => `<div class="pg-h${y === '2030' ? ' mega' : ''}">${y === '2030' ? 'MEGA 2030' : 'Hito ' + y}</div>`).join('')}` +
      PIL.map(p => `<div class="pg-r" style="--c:${OBJ[p].c}">${esc(on(p))}</div>` + ['m'].concat(YEARS).map(k => `<textarea data-k="${tabV}-${p}-${k}" rows="3" class="${k === '2030' ? 'mega' : ''}" aria-label="${esc(vn(tabV))} · ${esc(on(p))} · ${k === 'm' ? 'métrica' : k}" placeholder="${k === 'm' ? 'Cómo se mide' : k === '2030' ? 'MEGA 2030' : 'Por acordar'}">${esc(tab[`${tabV}-${p}-${k}`] || '')}</textarea>`).join('')).join('');
  };
  $('#tab-v').onclick = e => { const b = e.target.closest('button'); if (!b) return; tabV = +b.dataset.v; renderTab(); };
  $('#tab-grid').addEventListener('change', () => renderDem());
  $('#tab-grid').addEventListener('input', e => { const t = e.target; if (t.dataset.k) { tab[t.dataset.k] = t.value; store.set('tab', tab); paintDoc(); } });
  $('#tab-reset').onclick = () => { if (!confirm('¿Restaurar los acuerdos de la sesión 1? Se pierde lo escrito en el tablero.')) return; tab = clone(TAB_DEF); store.set('tab', tab); renderTab(); paintDoc(); toast('Acuerdos de la sesión 1 restaurados'); };
  const tabTxt = () => [0, 1].map(v => `VERTICAL ${vn(v).toUpperCase()}\n` + PIL.map(p => `- ${on(p)} · métrica: ${cell(v, p, 'm') || 'POR DEFINIR'}\n` + YEARS.map(y => `    ${y === '2030' ? 'MEGA 2030' : 'Hito ' + y}: ${(cell(v, p, y) || 'POR DEFINIR').replace(/\n/g, '; ')}`).join('\n')).join('\n')).join('\n\n');

  /* ---------- Lenguaje común ---------- */
  $('#chain').innerHTML = [['MEGA 2030', 'A dónde vamos, por vertical y foco', '#FECB28'], ['Hito', 'Un estado verificable, con fecha, evidencia y dueño', '#469DE6'], ['Meta', 'El número que se cumple, con fecha', '#00FFCC'], ['Compromiso', 'Lo que cada persona entrega', '#BCF8FF']]
    .map(([t, d, c], i) => `<div class="ch" style="--c:${c}"><span>${i + 1}</span><b>${t}</b><small>${d}</small></div>`).join('');

  /* ---------- Claridad por vertical ---------- */
  const CLQ = [['neg', 'Hacia dónde vamos'], ['pref', 'Por qué nos prefieren los clientes'], ['ren', 'A qué renunciamos']];
  const CLAR_DEF = {
    '0-neg': 'Crear soluciones como servicio (solutions as a service). En los modelos financieros se espera llegar a 40 % de ventas en soluciones integrales y 15 % en ventas internacionales.',
    '0-pref': 'Conocimiento técnico y del sector: atraer y retener talento muy especializado.',
    '1-neg': 'Más presencia en hard discount e internacionalización de los mercados, apoyadas en sistemas, logística y acercamiento con las personas.',
    '1-pref': ''
  };
  const clar = store.get('clar', { ...CLAR_DEF });
  Object.keys(clar).forEach(k => { if ((clar[k] || '').trim() === 'POR AFINAR con el grupo.') clar[k] = ''; else clar[k] = (clar[k] || '').replace(/ POR AFINAR con el grupo\./, ''); });
  $('#clar-grid').innerHTML = [0, 1].map(v => `<div class="clar-v"><h4>${esc(vn(v))}</h4>${CLQ.map(([k, t]) => `<label for="cl-${v}-${k}">${t}</label><textarea id="cl-${v}-${k}" data-k="${v}-${k}" rows="3" placeholder="Por completar entre todos"></textarea>`).join('')}</div>`).join('');
  const paintClar = () => $$('#clar-grid textarea').forEach(t => { t.value = clar[t.dataset.k] || ''; });
  $('#clar-grid').addEventListener('input', e => { const t = e.target; if (t.dataset.k) { clar[t.dataset.k] = t.value; store.set('clar', clar); paintDoc(); } });
  const clarTxt = () => [0, 1].map(v => `${vn(v).toUpperCase()}\n` + CLQ.map(([k, t]) => `- ${t}: ${(clar[v + '-' + k] || '').trim() || 'POR DEFINIR'}`).join('\n')).join('\n\n');

  /* ---------- Metas e hitos del tablero (para elegir) ---------- */
  const metaList = vSel => {
    const vs = vSel === vn(0) ? [0] : vSel === vn(1) ? [1] : [0, 1];
    const L = [];
    vs.forEach(v => PIL.forEach(p => YEARS.forEach(y => { const t = cell(v, p, y); if (t) t.split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('(')).forEach(s => L.push(`${vn(v)} · ${on(p)} · ${y === '2030' ? 'MEGA 2030' : 'Hito ' + y}: ${s}`)); })));
    return L;
  };
  const opts = (list, val, empty) => `<option value="">${empty}</option>` + list.map(t => `<option value="${esc(t)}">${esc(t.length > 90 ? t.slice(0, 88) + '…' : t)}</option>`).join('') + (val && !list.includes(val) ? `<option value="${esc(val)}">${esc(val)}</option>` : '');
  const norm = s => (s || '').toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '').trim();

  /* ---------- Lo que piden los negocios ---------- */
  const DEM_EMPTY = () => ({ v: '', a: '', q: '', h: '', f: 'Marzo' });
  let dem = store.get('dem', [DEM_EMPTY(), DEM_EMPTY()]);
  const FECHAS_D = ['Marzo', 'Junio', 'Diciembre'];
  const renderDem = () => {
    $('#d-grid').innerHTML = dem.map((d, i) => `<div class="dr"><span class="dr-n">${i + 1}</span>
      <label>Vertical que pide<select data-i="${i}" data-f="v">${['', vn(0), vn(1), 'Ambas'].map(o => `<option value="${esc(o)}"${o === d.v ? ' selected' : ''}>${o || 'Elige la vertical'}</option>`).join('')}</select></label>
      <label>A qué área o proceso<input type="text" data-i="${i}" data-f="a" value="${esc(d.a)}" placeholder="Nombre del área"></label>
      <label class="dr-w">Qué necesita (concreto y verificable)<input type="text" data-i="${i}" data-f="q" value="${esc(d.q)}" placeholder="Un resultado, no una actividad"></label>
      <label>Para qué meta o hito<select data-i="${i}" data-f="h">${opts(metaList(d.v), d.h, 'Elige una meta o un hito')}</select></label>
      <label>Para cuándo<select data-i="${i}" data-f="f">${FECHAS_D.map(o => `<option${o === d.f ? ' selected' : ''}>${o}</option>`).join('')}</select></label>
      <button data-x="${i}" aria-label="Quitar pedido ${i + 1}">${I('x')}</button></div>`).join('');
    paintDemSum(); icons();
  };
  const demRows = () => dem.filter(d => d.a.trim() && d.q.trim());
  const paintDemSum = () => {
    const g = {};
    demRows().forEach(d => { const k = norm(d.a); (g[k] = g[k] || { n: d.a.trim(), c: 0 }).c++; });
    const L = Object.values(g).sort((a, b) => b.c - a.c);
    $('#d-sum').innerHTML = L.length ? `<b>Pedidos por área</b>` + L.map(x => `<span>${esc(x.n)} <em>${x.c}</em></span>`).join('') : '';
  };
  const onDem = e => { const t = e.target; if (!t.dataset.f) return; const d = dem[+t.dataset.i]; d[t.dataset.f] = t.value; store.set('dem', dem); if (t.dataset.f === 'v') { const s = t.closest('.dr').querySelector('[data-f="h"]'); s.innerHTML = opts(metaList(d.v), d.h, 'Elige una meta o un hito'); s.value = d.h; } paintDemSum(); paintDoc(); };
  $('#d-grid').addEventListener('input', onDem);
  $('#d-grid').addEventListener('change', onDem);
  $('#d-grid').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { dem.splice(+b.dataset.x, 1); store.set('dem', dem); renderDem(); paintDoc(); } };
  $('#d-add').onclick = () => { dem.push(DEM_EMPTY()); store.set('dem', dem); renderDem(); $$('#d-grid [data-f="v"]').pop().focus(); };
  const demLine = d => `- ${d.v || 'Vertical por definir'} pide a ${d.a.trim()}: ${d.q.trim()} · Para: ${d.h || 'POR DEFINIR'} · Para cuándo: ${d.f || 'POR DEFINIR'}`;
  const demTxt = () => demRows().map(demLine).join('\n');

  /* ---------- Mis hitos ---------- */
  const mi = store.get('mi', { area: '', eq: '', pide: '' });
  const HITO_EMPTY = () => ({ h: '', ev: '', r: '', f: '31 mar.', w: '' });
  let hitos = store.get('hitos', [HITO_EMPTY(), HITO_EMPTY(), HITO_EMPTY()]);
  const FECHAS_H = ['31 mar.', '30 jun.', '31 dic. (tentativo)'];
  const MF = { 'm-area': 'area', 'm-eq': 'eq', 'm-pide': 'pide' };
  const paintMi = () => Object.entries(MF).forEach(([id, k]) => { $('#' + id).value = mi[k] || ''; });
  $('#mi').addEventListener('input', e => { const t = e.target; if (!MF[t.id]) return; mi[MF[t.id]] = t.value; store.set('mi', mi); paintDoc(); if (t.id === 'm-area') paintHChk(); });
  const misPedidos = () => { const a = norm(mi.area); return a ? demRows().filter(d => { const b = norm(d.a); return b.includes(a) || a.includes(b); }) : []; };
  $('#m-traer').onclick = () => {
    if (!mi.area.trim()) { toast('Escribe primero el nombre de tu área'); $('#m-area').focus(); return; }
    const L = misPedidos(); if (!L.length) { toast('No hay pedidos con ese nombre de área en el momento 2'); return; }
    mi.pide = L.map(d => `- ${d.v || 'Vertical por definir'}: ${d.q.trim()} · Para: ${d.h || 'POR DEFINIR'} · Para cuándo: ${d.f}`).join('\n');
    store.set('mi', mi); paintMi(); paintDoc(); toast(`${L.length} pedido${L.length === 1 ? '' : 's'} traído${L.length === 1 ? '' : 's'}`);
  };
  const renderHitos = () => {
    $('#h-grid').innerHTML = hitos.map((x, i) => `<div class="dr"><span class="dr-n">${i + 1}</span>
      <label class="dr-w">Hito (un estado verificable, no una actividad)<input type="text" data-i="${i}" data-f="h" value="${esc(x.h)}" placeholder="Ej.: Proceso de X funcionando en Y"></label>
      <label>Evidencia de que se cumplió<input type="text" data-i="${i}" data-f="ev" value="${esc(x.ev)}" placeholder="Qué se puede ver o medir"></label>
      <label>Responde al pedido o meta<input type="text" data-i="${i}" data-f="r" value="${esc(x.r)}" placeholder="Qué pedido o meta mueve"></label>
      <label>Fecha<select data-i="${i}" data-f="f">${FECHAS_H.map(o => `<option${o === x.f ? ' selected' : ''}>${o}</option>`).join('')}</select></label>
      <label>Dueño (cargo)<input type="text" data-i="${i}" data-f="w" value="${esc(x.w)}" placeholder="Un responsable"></label>
      <button data-x="${i}" aria-label="Quitar hito ${i + 1}">${I('x')}</button></div>`).join('');
    paintHChk(); icons();
  };
  const hRows = () => hitos.filter(x => x.h.trim());
  const hChecks = () => { const r = hRows(); return [
    ['Mi área escrita', !!mi.area.trim()],
    ['Al menos un hito a marzo', r.some(x => x.f === '31 mar.')],
    ['Evidencia y dueño en cada hito', r.length > 0 && r.every(x => x.ev.trim() && x.w.trim())],
    ['Cada hito responde a un pedido o meta', r.length > 0 && r.every(x => x.r.trim())]
  ]; };
  const paintHChk = () => { const c = hChecks(), n = c.filter(x => x[1]).length; $('#h-chk').innerHTML = `<div class="hscore" style="--p:${n / c.length}"><b>${n}/${c.length}</b></div>` + c.map(([t, ok]) => `<span class="${ok ? 'ok' : ''}">${I(ok ? 'circle-check' : 'circle')}${t}</span>`).join(''); icons(); };
  const onH = e => { const t = e.target; if (!t.dataset.f) return; hitos[+t.dataset.i][t.dataset.f] = t.value; store.set('hitos', hitos); paintHChk(); paintDoc(); };
  $('#h-grid').addEventListener('input', onH);
  $('#h-grid').addEventListener('change', onH);
  $('#h-grid').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { hitos.splice(+b.dataset.x, 1); store.set('hitos', hitos); renderHitos(); paintDoc(); } };
  $('#h-add').onclick = () => { hitos.push(HITO_EMPTY()); store.set('hitos', hitos); renderHitos(); $$('#h-grid [data-f="h"]').pop().focus(); };
  const areaTxt = () => mi.area.trim() ? `Área o lo que lidero: ${mi.area.trim()}\nMi equipo: ${mi.eq.trim() || 'POR DEFINIR'}` : '';
  const hitosTxt = () => hRows().map(x => `- ${x.h.trim()} · Evidencia: ${x.ev.trim() || 'POR DEFINIR'} · Responde a: ${x.r.trim() || 'POR DEFINIR'} · Fecha: ${x.f} · Dueño: ${x.w.trim() || 'POR DEFINIR'}`).join('\n');

  /* ---------- Compromisos y documento ---------- */
  let cm = store.get('cm', [{ a: '', r: '', f: '' }, { a: '', r: '', f: '' }]);
  const renderCm = () => { $('#cm-grid').innerHTML = `<div class="cm-h">Compromiso</div><div class="cm-h">Responsable</div><div class="cm-h">Fecha</div><div></div>` + cm.map((c, i) => `<input type="text" data-i="${i}" data-f="a" value="${esc(c.a)}" aria-label="Compromiso ${i + 1}" placeholder="${i === 0 ? 'Ej.: Completar los hitos 2028 y 2029 del tablero' : 'Compromiso'}"><input type="text" data-i="${i}" data-f="r" value="${esc(c.r)}" aria-label="Responsable ${i + 1}" placeholder="Responsable"><input type="text" data-i="${i}" data-f="f" value="${esc(c.f)}" aria-label="Fecha ${i + 1}" placeholder="Fecha"><button data-x="${i}" aria-label="Quitar compromiso">${I('x')}</button>`).join(''); icons(); };
  $('#cm-grid').addEventListener('input', e => { const t = e.target; if (t.dataset.f) { cm[+t.dataset.i][t.dataset.f] = t.value; store.set('cm', cm); paintDoc(); } });
  $('#cm-grid').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { cm.splice(+b.dataset.x, 1); store.set('cm', cm); renderCm(); paintDoc(); } };
  $('#cm-add').onclick = () => { cm.push({ a: '', r: '', f: '' }); store.set('cm', cm); renderCm(); };
  const docTxt = () => `DOCUMENTO DE CLARIDAD ESTRATÉGICA · TALLER 2 · BORRADOR
${names.empresa ? 'Empresa: ' + names.empresa + '\n' : ''}Verticales: ${vn(0)} y ${vn(1)} · Focos: ${PIL.map(on).join(', ')}

1. CLARIDAD POR VERTICAL
${clarTxt()}

2. TABLERO DE MEGA E HITOS
${tabTxt()}

3. LO QUE PIDEN LOS NEGOCIOS
${demTxt() || 'POR DEFINIR'}

4. HITOS DE ${(mi.area.trim() || 'MI ÁREA').toUpperCase()}
${hitosTxt() || 'POR DEFINIR'}

5. SEGUIMIENTO
- Cada semana: 30 minutos por área para revisar los hitos.
- Cada fin de mes: informe de una página con semáforo por hito.
- 31 de marzo: cierre de los hitos del primer trimestre.
- Junio: revisión y ajuste de los hitos del segundo semestre.

6. COMPROMISOS DE LA SESIÓN
${cm.filter(c => c.a.trim()).map(c => `- ${c.a.trim()} · ${c.r.trim() || 'responsable por definir'} · ${c.f.trim() || 'fecha por definir'}`).join('\n') || '- POR DEFINIR'}`;
  const paintDoc = () => { $('#doc-out').textContent = docTxt(); };
  $('#doc-copy').onclick = async () => { await copy(docTxt()); toast('Borrador copiado'); };
  $('#doc-print').onclick = () => { const w = open('', '_blank'); if (!w) { toast('Permite ventanas emergentes para imprimir'); return; } w.document.write(`<title>Documento de claridad estratégica</title><pre style="font:14px/1.6 Montserrat,Segoe UI,sans-serif;white-space:pre-wrap;padding:40px;color:#0F3B49">${esc(docTxt())}</pre>`); w.document.close(); w.print(); };

  /* ---------- Ficha de planeación ---------- */
  const FICHA_TAG = '[PEGA AQUÍ LA FICHA DE PLANEACIÓN]';
  const FICHA_TPL = `FICHA DE PLANEACIÓN · TRONEX · TALLER 2: CLARIDAD ESTRATÉGICA
1. Empresa y verticales: TRONEX tiene dos verticales, Industrial y Consumo Masivo.
   - Industrial: soluciones de energía en tres negocios: movilidad, gestión energética (respaldo, almacenamiento, calidad y eficiencia) y generación de energía limpia.
   - Consumo Masivo: pilas y productos de consumo en canal tradicional, hard discount, moderno y autoservicios, e-commerce y exportación.
2. Focos estratégicos (cuatro; "Enfoque de largo plazo" salió porque el largo plazo es la MEGA): Rentabilidad, Sostenibilidad (económica, social y ambiental), Sistemas y procesos, Personas.
3. MEGA 2030 acordada en la sesión 1:
   - Industrial: rentabilidad operacional 12 % y neta 5 %; ventas USD 35 M y financiación USD 5 M.
   - Consumo Masivo: rentabilidad operacional 12 % y neta 10 %; ventas USD 70 M y financiación USD 10 M.
   - Sostenibilidad social y ambiental: sin meta todavía.
4. Lo que se habló por vertical: Consumo Masivo, más presencia en hard discount, internacionalización de los mercados, sistemas, logística y acercamiento con las personas. Industrial, soluciones como servicio y talento muy especializado; en los modelos financieros se espera 40 % en soluciones integrales y 15 % en internacional.
5. Hitos 2027 de Sistemas y procesos (internacionalización): mapa de conocimiento tributario en los países de expansión; proceso de acompañamiento a la internacionalización; blindaje tributario.
6. Hitos 2027 a 2029 de los demás focos: POR DEFINIR (ver el tablero).
7. Objetivo de la sesión 2: salir con claridad estratégica para comunicarla a los equipos. Los negocios dicen qué necesitan de cada proceso para cumplir sus metas; cada proceso define sus hitos a marzo (y hasta junio o diciembre si se puede ver, marcados como tentativos) y su plan de trabajo con el equipo.
Mi área: POR COMPLETAR.`;
  const ficha = () => store.get('ficha', '');
  const TAGS = () => ({
    '[TABLERO DE MEGA E HITOS]': tabTxt(),
    '[CLARIDAD POR VERTICAL]': Object.values(clar).some(x => (x || '').trim()) ? clarTxt() : '',
    '[PEDIDOS DE LOS NEGOCIOS]': demTxt(),
    '[LO QUE ME PIDEN]': mi.pide.trim(),
    '[MI ÁREA]': areaTxt(),
    '[ESCRIBE TU ÁREA O LO QUE LIDERAS]': mi.area.trim(),
    '[MIS HITOS]': hitosTxt(),
    '[DOCUMENTO DE CLARIDAD]': docTxt()
  });
  const TAG_LBL = { '[TABLERO DE MEGA E HITOS]': 'el tablero', '[CLARIDAD POR VERTICAL]': 'la claridad por vertical', '[PEDIDOS DE LOS NEGOCIOS]': 'los pedidos de los negocios', '[LO QUE ME PIDEN]': 'lo que te piden', '[MI ÁREA]': 'tu área', '[MIS HITOS]': 'tus hitos', '[DOCUMENTO DE CLARIDAD]': 'el borrador del documento' };
  const fill = (txt, extra = {}) => {
    Object.entries(extra).forEach(([k, v]) => { txt = txt.split(k).join(v); });
    Object.entries(TAGS()).forEach(([k, v]) => { if (v) txt = txt.split(k).join(v); });
    let f = ficha().trim(); const g = mi.area.trim();
    if (f && g) f = f.replace(/Mi (área|gerencia): POR COMPLETAR\.?/, 'Mi área: ' + g + '.');
    return f ? txt.split(FICHA_TAG).join(f) : txt;
  };
  const sb = $('.sidebar'), mb = $('#menu-btn');
  const closeMenu = () => { sb.classList.remove('open'); document.body.classList.remove('menu-open'); mb.setAttribute('aria-expanded', 'false'); };
  mb.onclick = () => { const o = !sb.classList.contains('open'); sb.classList.toggle('open', o); document.body.classList.toggle('menu-open', o); mb.setAttribute('aria-expanded', String(o)); };
  $('#scrim').onclick = closeMenu;
  const drawer = $('#drawer');
  addEventListener('keydown', e => { if (e.key === 'Escape') { closeMenu(); drawer.classList.remove('open'); } });
  document.addEventListener('click', e => { if (e.target.closest('.ficha-open')) { $('#ficha-txt').value = ficha(); paintNames(); drawer.classList.add('open'); closeMenu(); } });
  $('#drawer-x').onclick = () => drawer.classList.remove('open');
  $('#ficha-save').onclick = () => { store.set('ficha', $('#ficha-txt').value); toast('Ficha guardada en este navegador'); updateFicha(); };
  $('#ficha-tpl').onclick = () => { const t = $('#ficha-txt'); if (t.value.trim() && t.value.trim() !== FICHA_TPL && !confirm('¿Reemplazar lo que está escrito por la ficha TRONEX?')) return; t.value = FICHA_TPL; store.set('ficha', FICHA_TPL); updateFicha(); toast('Ficha TRONEX cargada y guardada'); };
  $('#ficha-del').onclick = () => { store.set('ficha', ''); $('#ficha-txt').value = ''; toast('Ficha borrada'); updateFicha(); };
  const updateFicha = () => { const ok = !!ficha().trim(); $('#ficha-side').classList.toggle('on', ok); $('.tb-ficha').classList.toggle('on', ok); $('#ficha-side span').textContent = ok ? 'Ficha de planeación activa' : 'Ficha de planeación'; };
  updateFicha();
  const paintNames = () => {
    $('#names').innerHTML = `<label>Empresa<input data-n="empresa" value="${esc(names.empresa)}" placeholder="Nombre de la empresa"></label>
      <label>Vertical Industrial<input data-n="v1" value="${esc(names.v1)}"></label><label>Vertical Consumo Masivo<input data-n="v2" value="${esc(names.v2)}"></label>
      ${names.objs.map((o, i) => `<label>Foco ${i + 1}<input data-o="${i}" value="${esc(o)}"></label>`).join('')}`;
  };
  $('#names').addEventListener('change', e => {
    const t = e.target; if (t.dataset.n) names[t.dataset.n] = t.value.trim(); if (t.dataset.o) names.objs[+t.dataset.o] = t.value.trim() || DEF_OBJ[+t.dataset.o];
    store.set('names', names); renderAll(); toast('Nombres actualizados');
  });

  /* ---------- Tarjetas de prompt ---------- */
  function promptCard(id) {
    const p = P[id]; if (!p) return '';
    const kind = p.tipo === 'agente' ? `${I('bot')} Agente` : `${I('message-square')} Prompt`;
    const ins = Object.keys(TAG_LBL).filter(t => p.texto.includes(t)).map(t => TAG_LBL[t]);
    if (p.texto.includes(FICHA_TAG)) ins.unshift('la ficha de planeación');
    return `<details class="prompt ${p.tipo}" data-id="${id}">
      <summary><span class="chev">${I('chevron-right')}</span><span class="t">${esc(p.titulo)}</span><span class="k">${kind}</span></summary>
      <div class="body">${p.nota || ins.length ? `<div class="note">${esc(p.nota)}${ins.length ? ` · <b>Al copiar inserta ${ins.join(', ').replace(/, ([^,]*)$/, ' y $1')}, si ya los llenaste en el sitio.</b>` : ''}</div>` : ''}
      <pre>${esc(p.texto)}</pre>
      <div class="acts"><button class="btn blue sm" data-copy="${id}">Copiar ${p.tipo === 'agente' ? 'instrucciones' : 'prompt'}</button>
      <a class="btn line sm" href="https://m365.cloud.microsoft/chat" target="_blank" rel="noopener">Abrir Copilot ↗</a>
      <a class="btn line sm" href="${ghUrl(p.archivo)}" target="_blank" rel="noopener">Ver en GitHub</a><span class="ok">¡Copiado!</span></div></div>
    </details>`;
  }
  $$('.prompts').forEach(el => { el.innerHTML = el.dataset.ids.split(',').map(s => promptCard(s.trim())).join(''); });
  document.addEventListener('click', async e => {
    const b = e.target.closest('[data-copy]'); if (!b) return;
    const p = P[b.dataset.copy]; await copy(fill(p.texto));
    const ok = b.parentElement.querySelector('.ok'); if (ok) { ok.classList.add('show'); setTimeout(() => ok.classList.remove('show'), 1600); }
    toast(ficha().trim() && p.texto.includes(FICHA_TAG) ? 'Copiado con la ficha y lo que llenaste en el sitio' : 'Copiado al portapapeles');
  });
  $$('[data-gh]').forEach(a => { a.href = ghUrl(a.dataset.gh); a.target = '_blank'; a.rel = 'noopener'; });

  // botones de herramientas que copian un prompt lleno
  const bindCopy = (sel, id, msg, guard) => { $(sel).onclick = async () => { if (guard && !guard()) return; await copy(fill(P[id].texto)); toast(msg); }; };
  bindCopy('#tab-copy', 'sintesis-sesion-1', 'Tablero copiado con el prompt de síntesis');
  bindCopy('#tab-hitos', 'hitos-por-completar', 'Tablero copiado con el prompt de hitos por completar');
  bindCopy('#d-ai', 'consolidar-demandas', 'Pedidos copiados con el prompt para consolidar', () => demRows().length || (toast('Anota primero al menos un pedido'), false));
  const areaGuard = () => mi.area.trim() || (toast('Escribe primero el nombre de tu área'), $('#m-area').focus(), false);
  bindCopy('#m-copy', 'hitos-de-mi-area', 'Copiado con tu área, lo que te piden y el tablero', areaGuard);
  const hitoGuard = () => hRows().length || (toast('Escribe primero al menos un hito'), false);
  bindCopy('#h-rev', 'revisar-hitos', 'Tus hitos copiados con el prompt de revisión', hitoGuard);
  bindCopy('#h-plan', 'plan-de-trabajo', 'Tus hitos copiados con el prompt del plan de trabajo', hitoGuard);
  bindCopy('#doc-ai', 'documento-claridad', 'Borrador copiado dentro del prompt');

  /* ---------- Agenda y seguimiento ---------- */
  const AG = [['b1', 'Punto de partida', 30, '#00FFCC'], ['b2', 'Lo que piden los negocios', 90, '#469DE6'], [null, 'Descanso', 15, '#d8e3e7'], ['b3', 'Mis hitos con IA', 60, '#469DE6'], ['b4', 'Conclusión', 25, '#FECB28']];
  const tot = AG.reduce((a, x) => a + x[2], 0);
  const hm = m => `${Math.floor(m / 60)} h ${String(m % 60).padStart(2, '0')}`;
  $('#agenda').innerHTML = `<div class="ag-bar">${AG.map(([id, t, m, c]) => `<${id ? `a href="#${id}"` : 'div'} class="ag-seg${id ? '' : ' brk'}" style="flex:${m};--c:${c}"><b>${t}</b><span>${m} min</span></${id ? 'a' : 'div'}>`).join('')}</div><div class="ag-tot" style="color:#fff">Total: ${hm(tot)} min</div>`;
  $('#rhythm').innerHTML = [
    ['Cada semana', '30 min', 'Cada área', 'Revisión de hitos con el equipo: qué avanzó, qué está en riesgo.'],
    ['Cada fin de mes', '1 página', 'Cada área', 'Semáforo por hito e informe a los negocios que hicieron el pedido.'],
    ['31 de marzo', 'Cierre Q1', 'Equipo directivo', 'Qué hitos se cumplieron, qué aprendimos y qué sigue.'],
    ['Junio', 'Ajuste', 'Equipo directivo', 'Revisamos los hitos tentativos del segundo semestre.']
  ].map(([t, d, w, x]) => `<div class="rh"><b>${t}</b><span class="pill y">${d}</span><small>${w}</small><p>${x}</p></div>`).join('');

  /* ---------- Sesión: exportar, importar, borrar ---------- */
  const KEYS = ['ficha', 'names', 'tab', 'clar', 'dem', 'mi', 'hitos', 'cm', 'done'];
  $('#ses-export').onclick = () => { const data = Object.fromEntries(KEYS.map(k => [k, store.get(k, null)])); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' })); a.download = 'sesion-taller-claridad-tronex.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Sesión exportada'); };
  $('#ses-import').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); let n = 0; KEYS.forEach(k => { if (d[k] != null) { store.set(k, d[k]); n++; } }); if (!n) throw 0; toast('Sesión importada'); setTimeout(() => location.reload(), 600); } catch { toast('El archivo no es una sesión válida'); } };
  $('#ses-clear').onclick = () => { if (!confirm('¿Borrar todo lo escrito en este navegador para el taller?')) return; KEYS.forEach(k => localStorage.removeItem(PFX + k)); location.reload(); };

  /* ---------- Kit ---------- */
  const MODS = { '01-punto-de-partida': 'Punto de partida', '02-lo-que-piden-los-negocios': 'Lo que piden los negocios', '03-mis-hitos': 'Mis hitos', '04-conclusion': 'Conclusión' };
  let filt = 'all';
  $('#kit-filters').innerHTML = `<button class="on" data-f="all">Todos</button>` + Object.entries(MODS).map(([k, v]) => `<button data-f="${k}">${v}</button>`).join('');
  const renderKit = () => { const q = norm($('#kit-search').value); const ids = Object.keys(P).filter(id => { const p = P[id]; return (!q || norm(p.titulo + ' ' + p.texto + ' ' + id).includes(q)) && (filt === 'all' || p.modulo === filt); }); $('#kit-list').innerHTML = ids.length ? ids.map(promptCard).join('') : '<p class="muted">Sin resultados.</p>'; icons(); };
  $('#kit-search').oninput = renderKit;
  $('#kit-filters').onclick = e => { const b = e.target.closest('button'); if (!b) return; filt = b.dataset.f; $$('#kit-filters button').forEach(x => x.classList.toggle('on', x === b)); renderKit(); };
  renderKit();
  $('#nprompts').textContent = Object.keys(P).length;
  const FILES = [
    ['printer', 'Canvas imprimibles (PDF)', 'plantillas/canvas-imprimibles.html', 'Tablero, lo que piden los negocios y mis hitos', true],
    ['book-open-check', 'Guía del facilitador', 'plantillas/00-guia-del-facilitador.md', 'Los cuatro momentos, tiempos y preguntas'],
    ['external-link', 'Taller 1: Metas que se cumplen', 'https://distilledinnovation.github.io/di-taller-metas-ia/', 'MEGA, hitos y riesgos estratégicos', true],
    ['github', 'Repositorio en GitHub', '', 'Todos los prompts en Markdown']
  ];
  $('#kit-files').innerHTML = FILES.map(([ic, t, p, d, local]) => `<a href="${local ? p : ghUrl(p)}" target="_blank" rel="noopener"><span class="file-ic">${I(ic)}</span><span>${t}<small>${d}</small></span></a>`).join('');
  /* ---------- Temporizador ---------- */
  let tmr = null;
  document.addEventListener('click', e => {
    const b = e.target.closest('[data-timer]'); if (!b) return;
    const mins = +b.dataset.timer || 10; clearInterval(tmr); let left = mins * 60; $('#timer').hidden = false; $('#timer').classList.remove('end');
    const paintT = () => { $('#timer-t').textContent = `${String(Math.floor(left / 60)).padStart(2, '0')}:${String(left % 60).padStart(2, '0')}`; };
    paintT(); tmr = setInterval(() => { left--; paintT(); if (left <= 0) { clearInterval(tmr); $('#timer').classList.add('end'); $('#timer-t').textContent = '¡Tiempo!'; } }, 1000);
    toast(`Temporizador de ${mins} minutos en marcha`);
  });
  $('#timer-x').onclick = () => { clearInterval(tmr); $('#timer').hidden = true; };

  /* ---------- Render inicial ---------- */
  function renderAll() { renderTab(); paintClar(); renderDem(); paintMi(); renderHitos(); renderCm(); paintDoc(); $$('#clar-grid h4').forEach((h, v) => { h.textContent = vn(v); }); document.dispatchEvent(new Event('di:names')); icons(); }
  renderAll();

  /* ---------- Progreso y navegación ---------- */
  if (store.get('ver', 0) < 2) { store.set('done', []); store.set('ver', 2); }
  const done = new Set(store.get('done', []));
  const total = $$('.mark').length;
  const paint = () => {
    $('#pfill').style.width = (done.size / total * 100) + '%';
    $('#ptext').textContent = `${done.size} de ${total} momentos completados`;
    $$('#nav a[data-mod]').forEach(a => a.classList.toggle('done', done.has(a.dataset.mod)));
    $$('.mark').forEach(b => { const d = done.has(b.dataset.mod); b.classList.toggle('done', d); b.textContent = d ? 'Completado ✓' : 'Marcar como completado ✓'; });
  };
  $$('.mark').forEach(b => b.onclick = () => { done.has(b.dataset.mod) ? done.delete(b.dataset.mod) : done.add(b.dataset.mod); store.set('done', [...done]); paint(); if (done.has(b.dataset.mod)) toast('¡Bien! Momento completado'); });
  paint();

  const pages = $$('main > section, main > header');
  const order = $$('#nav a').map(a => a.getAttribute('href').slice(1)).filter(id => document.getElementById(id));
  const label = id => { const a = $(`#nav a[href="#${id}"]`); return a ? a.lastChild.textContent.trim() : id; };
  pages.forEach(pg => {
    const i = order.indexOf(pg.id); if (i < 0 || pg.id === 'inicio') return;
    const prev = order[i - 1], next = order[i + 1];
    const nav = document.createElement('nav'); nav.className = 'pager'; nav.setAttribute('aria-label', 'Navegación entre secciones');
    nav.innerHTML = `${prev ? `<a class="pv" href="#${prev}"><small>← Anterior</small><b>${label(prev)}</b></a>` : '<span></span>'}<span class="pg-n">${i + 1} / ${order.length}</span>${next ? `<a class="nx" href="#${next}"><small>Siguiente →</small><b>${label(next)}</b></a>` : '<span></span>'}`;
    (pg.querySelector('.wrap') || pg).appendChild(nav);
  });
  let lastPage = 'inicio';
  const showPage = id => {
    const changed = lastPage !== id || !document.body.classList.contains('paged');
    document.body.classList.add('paged');
    pages.forEach(p => { p.hidden = p.id !== id; });
    lastPage = id;
    $$('#nav a').forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + id));
    $$(`#${id} .reveal`).forEach(r => r.classList.add('in'));
    document.title = (id === 'inicio' ? '' : label(id) + ' · ') + 'Claridad estratégica · Distilled Innovation';
    $('#tb-title').textContent = id === 'inicio' ? 'Claridad estratégica' : label(id);
    if (changed) { scrollTo({ top: 0, behavior: 'instant' }); dispatchEvent(new Event('resize')); }
  };
  const route = () => {
    const id = decodeURIComponent(location.hash.slice(1)) || 'inicio';
    const el = document.getElementById(id) || document.getElementById('inicio');
    const pg = el.closest('main > section, main > header') || pages[0];
    showPage(pg.id);
    if (el !== pg) setTimeout(() => el.scrollIntoView({ block: 'start' }), 30);
  };
  addEventListener('hashchange', route);
  $$('#nav a').forEach(a => a.addEventListener('click', closeMenu));
  addEventListener('keydown', e => {
    if (e.target.closest('input, textarea, select, [contenteditable], dialog') || e.metaKey || e.ctrlKey || e.altKey) return;
    const i = order.indexOf(lastPage);
    if (e.key === 'ArrowRight' && order[i + 1]) location.hash = order[i + 1];
    if (e.key === 'ArrowLeft' && order[i - 1]) location.hash = order[i - 1];
  });
  const rv = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); rv.unobserve(e.target); } }), { threshold: .12 });
  $$('.card').forEach(el => { el.classList.add('reveal'); rv.observe(el); });
  route();
  icons();
})();
