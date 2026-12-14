/* Claridad estratégica · Taller 2 de planeación con IA · Distilled Innovation */
(function () {
  const GH = 'https://github.com/DistilledInnovation/di-taller-claridad-estrategica';
  const ghUrl = p => !p ? GH : (p.includes('.') ? `${GH}/blob/main/${p}` : `${GH}/tree/main/${p}`);
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const P = window.DI_PROMPTS || {};
  const AREAS = window.DI_AREAS || [];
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
  $('#tab-grid').addEventListener('input', e => { const t = e.target; if (t.dataset.k) { tab[t.dataset.k] = t.value; store.set('tab', tab); paintDoc(); paintHitoOpts(); } });
  $('#tab-reset').onclick = () => { if (!confirm('¿Restaurar los acuerdos de la sesión 1? Se pierde lo escrito en el tablero.')) return; tab = clone(TAB_DEF); store.set('tab', tab); renderTab(); paintDoc(); toast('Acuerdos de la sesión 1 restaurados'); };
  const tabTxt = () => [0, 1].map(v => `VERTICAL ${vn(v).toUpperCase()}\n` + PIL.map(p => `- ${on(p)} · métrica: ${cell(v, p, 'm') || 'POR DEFINIR'}\n` + YEARS.map(y => `    ${y === '2030' ? 'MEGA 2030' : 'Hito ' + y}: ${(cell(v, p, y) || 'POR DEFINIR').replace(/\n/g, '; ')}`).join('\n')).join('\n')).join('\n\n');

  /* ---------- Lenguaje común ---------- */
  $('#chain').innerHTML = [['MEGA 2030', 'A dónde vamos', '#FECB28'], ['Hito anual', 'Qué debe estar logrado cada diciembre', '#469DE6'], ['Meta del año', 'El número que se cumple', '#00FFCC'], ['OKR del trimestre', 'Lo que movemos en Q1', '#BCF8FF'], ['Compromiso', 'Lo que cada persona entrega', '#ffffff']]
    .map(([t, d, c], i) => `<div class="ch" style="--c:${c}"><span>${i + 1}</span><b>${t}</b><small>${d}</small></div>`).join(`<div class="ch-arr">${I('chevron-right')}</div>`);
  $('#gloss').innerHTML = [
    ['MEGA', 'Meta grande y ambiciosa a 2030. Una por foco y por vertical.', 'Industrial: rentabilidad operacional de 12 % en 2030.'],
    ['Foco (pilar)', 'Una de las cuatro dimensiones en las que medimos la estrategia.', 'Rentabilidad, Sostenibilidad, Sistemas y procesos, Personas.'],
    ['Métrica', 'Cómo se mide algo. No dice cuánto.', 'Utilidad neta sobre ventas.'],
    ['Meta', 'El valor de la métrica que nos comprometemos a lograr, con fecha.', '10 % de utilidad neta en 2030.'],
    ['Hito', 'Un estado verificable con fecha, evidencia y dueño. No es un número.', 'Blindaje tributario funcionando al 31 de diciembre de 2027.'],
    ['OKR', 'Objetivo cualitativo + 2 a 4 resultados clave medibles para un trimestre.', 'Objetivo: liberar caja del inventario. RC: de X a Y días al 31 de marzo.'],
    ['Indicador de proceso (KPI)', 'Lo que el proceso mide siempre. Un OKR suele mover uno o dos.', 'Asertividad del pronóstico.'],
    ['Compromiso', 'Lo que una persona se obliga a entregar, con una métrica que controla.', 'El auxiliar de bodega: inventario cíclico de su zona cada semana sin diferencias.'],
    ['Renuncia', 'Lo que decidimos no hacer para concentrar recursos. Si no duele, no es renuncia.', 'Dejar de vender una línea sin margen.']
  ].map(([t, d, e]) => `<div class="gl"><b>${t}</b><p>${d}</p><small>${e}</small></div>`).join('');

  /* ---------- Claridad por vertical ---------- */
  const CLQ = [['neg', 'En qué negocios queremos estar y por qué'], ['pref', 'Por qué nos prefieren los clientes'], ['ren', 'A qué renunciamos']];
  const CLAR_DEF = {
    '0-neg': 'Crear soluciones como servicio (solutions as a service). En los modelos financieros se espera llegar a 40 % de ventas en soluciones integrales y 15 % en ventas internacionales.',
    '0-pref': 'Conocimiento técnico y del sector: atraer y retener talento muy especializado. POR AFINAR con el grupo.',
    '1-neg': 'Más presencia en hard discount e internacionalización de los mercados, apoyadas en sistemas, logística y acercamiento con las personas.',
    '1-pref': 'POR AFINAR con el grupo.'
  };
  const clar = store.get('clar', { ...CLAR_DEF });
  $('#clar-grid').innerHTML = [0, 1].map(v => `<div class="clar-v"><h4>${esc(vn(v))}</h4>${CLQ.map(([k, t]) => `<label for="cl-${v}-${k}">${t}</label><textarea id="cl-${v}-${k}" data-k="${v}-${k}" rows="3"></textarea>`).join('')}</div>`).join('');
  const paintClar = () => $$('#clar-grid textarea').forEach(t => { t.value = clar[t.dataset.k] || ''; });
  $('#clar-grid').addEventListener('input', e => { const t = e.target; if (t.dataset.k) { clar[t.dataset.k] = t.value; store.set('clar', clar); paintDoc(); } });
  const clarTxt = () => [0, 1].map(v => `${vn(v).toUpperCase()}\n` + CLQ.map(([k, t]) => `- ${t}: ${(clar[v + '-' + k] || '').trim() || 'POR DEFINIR'}`).join('\n')).join('\n\n');

  /* ---------- Mi compromiso ---------- */
  const comp = store.get('comp', { ger: '', lid: '', ent: '', pil: ['', '', '', ''], com: '', nec: '', ren: '' });
  $('#c-pil').innerHTML = PIL.map(p => `<div class="cp" style="--c:${OBJ[p].c}"><label for="c-p${p}">Cómo aporto a ${esc(on(p))}</label><textarea id="c-p${p}" data-p="${p}" rows="2" placeholder="Desde mis procesos y desde mi liderazgo corporativo"></textarea></div>`).join('');
  const CF = { 'c-ger': 'ger', 'c-lid': 'lid', 'c-ent': 'ent', 'c-com': 'com', 'c-nec': 'nec', 'c-ren': 'ren' };
  const paintComp = () => { Object.entries(CF).forEach(([id, k]) => { $('#' + id).value = comp[k] || ''; }); PIL.forEach(p => { $('#c-p' + p).value = comp.pil[p] || ''; }); };
  $('#comp').addEventListener('input', e => { const t = e.target; if (CF[t.id]) comp[CF[t.id]] = t.value; else if (t.dataset.p) comp.pil[+t.dataset.p] = t.value; else return; store.set('comp', comp); paintDoc(); });
  const compTxt = () => `Gerencia: ${comp.ger.trim() || 'POR DEFINIR'}
Liderazgo corporativo que asumo: ${comp.lid.trim() || 'POR DEFINIR'}
Lo que entendí: ${comp.ent.trim() || 'POR DEFINIR'}
Cómo aporto por foco:
${PIL.map(p => `- ${on(p)}: ${(comp.pil[p] || '').trim() || 'POR DEFINIR'}`).join('\n')}
A qué me comprometo: ${comp.com.trim() || 'POR DEFINIR'}
Lo que necesito de otras gerencias: ${comp.nec.trim() || 'POR DEFINIR'}
A qué renuncio: ${comp.ren.trim() || 'POR DEFINIR'}`;
  const compHas = () => !!(comp.ger.trim() || comp.ent.trim() || comp.com.trim());

  /* ---------- Mapa de aportes ---------- */
  const KEX = { areas: ['Líder Industrial', 'Líder Consumo Masivo', 'Recursos Financieros', 'Cadena de Abastecimiento', 'Tecnología de la Información', 'Gestión del Talento', 'Mercadeo', 'Gestión de Calidad'],
    m: { 'Líder Industrial': ['D', 'D', 'C', 'C'], 'Líder Consumo Masivo': ['D', 'D', 'C', 'C'], 'Recursos Financieros': ['C', 'C', '', ''], 'Cadena de Abastecimiento': ['C', 'C', 'C', ''], 'Tecnología de la Información': ['', '', 'D', ''], 'Gestión del Talento': ['', '', '', 'D'], 'Mercadeo': ['C', 'C', '', ''], 'Gestión de Calidad': ['C', '', 'C', ''] } };
  let casc = store.get('casc', clone(KEX));
  const cycleV = v => v === '' ? 'C' : v === 'C' ? 'D' : '';
  const paintCasc = () => {
    $('#k-tbl').innerHTML = `<tr><th>Gerencia o liderazgo</th>${PIL.map(i => `<th>${esc(on(i))}</th>`).join('')}<th></th></tr>` +
      casc.areas.map((a, r) => { const row = casc.m[a] || ['', '', '', '']; const none = row.every(x => !x); return `<tr class="${none ? 'warn' : ''}"><td><b>${esc(a)}</b>${none ? '<small>No aporta a ningún foco</small>' : ''}</td>${row.map((v, c) => `<td><button class="kc ${v}" data-r="${r}" data-c="${c}" aria-label="${esc(a)} · ${esc(on(c))}: ${v === 'D' ? 'dueño' : v === 'C' ? 'contribuye' : 'sin marcar'}">${v || '·'}</button></td>`).join('')}<td><button class="kx" data-del="${r}" aria-label="Quitar ${esc(a)}">${I('x')}</button></td></tr>`; }).join('');
    const st = PIL.map(c => { const col = casc.areas.map(a => (casc.m[a] || [])[c]); return { d: col.filter(v => v === 'D').length, cn: col.filter(v => v === 'C').length, lv: casc.areas.filter(a => /^l[ií]der/i.test(a) && (casc.m[a] || [])[c]).length }; });
    $('#k-sum').innerHTML = st.map((s, c) => { const ok = s.d >= 1 && s.cn >= 2; const msg = s.d === 0 ? 'Sin dueño' : s.cn === 0 ? 'Nadie más contribuye' : s.cn < 2 ? 'Depende de muy pocos' : 'Listo'; return `<div class="ks ${ok ? 'ok' : 'bad'}" style="--c:${OBJ[c].c}"><b>${esc(on(c))}</b><span>${s.d} dueño${s.d === 1 ? '' : 's'} · ${s.cn} contribuyen</span><em>${I(ok ? 'circle-check' : 'triangle-alert')}${msg}</em></div>`; }).join('');
    icons();
  };
  $('#k-tbl').onclick = e => {
    const b = e.target.closest('.kc'); if (b) { const a = casc.areas[+b.dataset.r]; casc.m[a] = casc.m[a] || ['', '', '', '']; casc.m[a][+b.dataset.c] = cycleV(casc.m[a][+b.dataset.c]); store.set('casc', casc); paintCasc(); paintDoc(); return; }
    const d = e.target.closest('[data-del]'); if (d) { const a = casc.areas.splice(+d.dataset.del, 1)[0]; delete casc.m[a]; store.set('casc', casc); paintCasc(); paintDoc(); }
  };
  $('#k-add').onclick = () => { const n = $('#k-name').value.trim(); if (!n) { toast('Escribe la gerencia o el liderazgo'); return; } if (casc.areas.includes(n)) { toast('Ya está en el mapa'); return; } casc.areas.push(n); casc.m[n] = ['', '', '', '']; $('#k-name').value = ''; store.set('casc', casc); paintCasc(); paintDoc(); };
  $('#k-name').onkeydown = e => { if (e.key === 'Enter') $('#k-add').click(); };
  $('#k-reset').onclick = () => { if (!confirm('¿Restaurar el ejemplo? Se pierde el mapa actual.')) return; casc = clone(KEX); store.set('casc', casc); paintCasc(); paintDoc(); toast('Ejemplo restaurado'); };
  const cascTxt = () => `Gerencia | ${PIL.map(on).join(' | ')}\n` + casc.areas.map(a => `${a} | ${(casc.m[a] || []).map(v => v || '-').join(' | ')}`).join('\n');

  /* ---------- Mi área ---------- */
  const area = store.get('area', { k: '', eq: '', ln: '', otro: '' });
  const curArea = () => AREAS.find(a => a.k === area.k);
  const paintArea = () => {
    $('#a-chips').innerHTML = AREAS.map(a => `<button data-k="${a.k}" class="${a.k === area.k ? 'on' : ''}">${I(a.ic)}${esc(a.t)}</button>`).join('') + `<button data-k="otra" class="${area.k === 'otra' ? 'on' : ''}">${I('plus')}Otra área</button>`;
    const a = curArea();
    $('#a-card').innerHTML = a ? `<div class="ac-h"><span class="pill">${esc(a.tipo)}</span><span class="pill y">Vertical: ${esc(a.v)}</span></div><h4>${esc(a.t)}</h4><p>${esc(a.prop)}</p>
      <div class="ac-cols"><div><h5>Subprocesos</h5><ul>${a.sub.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div><div><h5>Indicadores del mapa de procesos</h5><ul>${a.ind.map(s => `<li>${esc(s)}</li>`).join('')}</ul></div></div>
      <div class="ac-q"><h5>Preguntas de tu área para el primer trimestre</h5><ol>${a.foco.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
      <p class="muted" style="font-size:12.5px;margin:10px 0 0">Caracterización en revisión en el mapa de procesos: ajústenla en el prompt si cambió.</p>`
      : area.k === 'otra' ? `<label for="a-otro">Describe tu área: nombre, propósito, subprocesos e indicadores</label><textarea id="a-otro" rows="4">${esc(area.otro)}</textarea>`
      : '<p class="muted" style="margin:0">Elige tu área para cargar sus procesos, indicadores y preguntas propias.</p>';
    $('#a-eq').value = area.eq; $('#a-ln').value = area.ln;
    icons();
  };
  $('#a-chips').onclick = e => { const b = e.target.closest('button'); if (!b) return; area.k = b.dataset.k; store.set('area', area); paintArea(); paintDoc(); };
  $('#area').addEventListener('input', e => { const t = e.target; if (t.id === 'a-eq') area.eq = t.value; else if (t.id === 'a-ln') area.ln = t.value; else if (t.id === 'a-otro') area.otro = t.value; else return; store.set('area', area); paintDoc(); });
  const areaName = () => { const a = curArea(); return a ? a.t : area.k === 'otra' ? (area.otro.split('\n')[0] || 'Mi área').slice(0, 80) : (comp.ger.trim() || ''); };
  const areaTxt = () => {
    const a = curArea();
    const base = a ? `Área: ${a.t} (${a.tipo}; vertical: ${a.v})
Propósito (caracterización en revisión): ${a.prop}
Subprocesos: ${a.sub.join('; ')}
Indicadores del mapa de procesos: ${a.ind.join('; ')}
Preguntas propias del área para el primer trimestre:
${a.foco.map((q, i) => `${i + 1}. ${q}`).join('\n')}` : area.k === 'otra' && area.otro.trim() ? area.otro.trim() : '';
    if (!base) return '';
    return base + `\nLiderazgo corporativo que asumo: ${comp.lid.trim() || 'POR DEFINIR'}\nMi equipo: ${area.eq.trim() || 'POR DEFINIR'}\nLíneas base disponibles: ${area.ln.trim() || 'ninguna todavía'}`;
  };

  /* ---------- OKR Q1 ---------- */
  const okr = store.get('okr', { objs: [] });
  const saveOkr = () => { store.set('okr', okr); paintDoc(); };
  const VERTS = () => ['Ambas', vn(0), vn(1)];
  const hitoOpts = (p, vSel) => {
    const vs = vSel === vn(0) ? [0] : vSel === vn(1) ? [1] : [0, 1];
    const L = [];
    vs.forEach(v => YEARS.forEach(y => { const t = cell(v, p, y); if (t) t.split('\n').map(s => s.trim()).filter(s => s && !s.startsWith('(')).forEach(s => L.push(`${vn(v)} · ${y === '2030' ? 'MEGA 2030' : 'Hito ' + y}: ${s}`)); }));
    return `<option value="">${L.length ? 'Elige una meta o un hito' : 'Aún no hay metas o hitos de este foco en el tablero'}</option>` + L.map(t => `<option value="${esc(t)}">${esc(t.length > 95 ? t.slice(0, 93) + '…' : t)}</option>`).join('');
  };
  const paintHitoOpts = () => { const k = $('#o-hito').value; $('#o-hito').innerHTML = hitoOpts(+$('#o-pil').value, $('#o-vert').value); if (k) $('#o-hito').value = k; };
  const paintOkrForm = () => {
    const kp = $('#o-pil').value; $('#o-pil').innerHTML = PIL.map(i => `<option value="${i}">${esc(on(i))}</option>`).join(''); if (kp !== '') $('#o-pil').value = kp;
    const kv = $('#o-vert').value; $('#o-vert').innerHTML = VERTS().map(v => `<option>${esc(v)}</option>`).join(''); if (kv && VERTS().includes(kv)) $('#o-vert').value = kv;
    paintHitoOpts();
  };
  $('#o-pil').addEventListener('change', paintHitoOpts);
  $('#o-vert').addEventListener('change', paintHitoOpts);
  const KR_EMPTY = { t: '', b: '', m: '', k: 'Comprometido', w: '', f: '31 mar.' };
  const okrChecks = () => {
    const o = okr.objs, krs = o.flatMap(x => x.krs);
    return [
      ['Entre 1 y 3 objetivos', o.length >= 1 && o.length <= 3],
      ['2 a 4 resultados clave por objetivo', o.length > 0 && o.every(x => x.krs.length >= 2 && x.krs.length <= 4)],
      ['Línea base, meta y dueño en cada resultado clave', krs.length > 0 && krs.every(k => k.b.trim() && k.m.trim() && k.w.trim())],
      ['Cada objetivo aporta a una meta o hito del tablero', o.length > 0 && o.every(x => x.h)],
      ['Al menos un resultado clave comprometido', krs.some(k => k.k === 'Comprometido')]
    ];
  };
  const paintOkrChk = () => { const c = okrChecks(), n = c.filter(x => x[1]).length; $('#o-chk').innerHTML = `<div class="hscore" style="--p:${n / c.length}"><b>${n}/${c.length}</b></div>` + c.map(([t, ok]) => `<span class="${ok ? 'ok' : ''}">${I(ok ? 'circle-check' : 'circle')}${t}</span>`).join(''); icons(); };
  const paintOkr = () => {
    paintOkrForm();
    $('#o-list').innerHTML = okr.objs.length ? okr.objs.map((x, i) => `<div class="o-obj" style="--c:${OBJ[x.p].c}" data-i="${i}">
      <div class="o-obj-h"><span class="hi-o">Objetivo ${i + 1} · ${esc(on(x.p))} · ${esc(x.v || 'Ambas')}</span><b>${esc(x.t)}</b>
      <small>${x.h ? 'Aporta a: ' + esc(x.h) : 'Sin meta o hito asociado'}</small>
      <button class="o-del" data-del="${i}" aria-label="Quitar objetivo">${I('x')}</button></div>
      ${x.krs.length ? `<div class="tblwrap"><table class="tbl o-kr"><tr><th>Resultado clave</th><th>Línea base</th><th>Meta Q1</th><th>Tipo</th><th>Dueño</th><th>Fecha</th><th></th></tr>${x.krs.map((k, j) => `<tr><td>${esc(k.t)}</td><td>${esc(k.b || '—')}</td><td>${esc(k.m || '—')}</td><td>${esc(k.k)}</td><td>${esc(k.w || '—')}</td><td>${esc(k.f || '—')}</td><td><button class="o-kdel" data-kdel="${i}-${j}" aria-label="Quitar resultado clave">${I('x')}</button></td></tr>`).join('')}</table></div>` : '<p class="muted o-empty">Agrega de 2 a 4 resultados clave.</p>'}
      ${x.krs.length < 4 ? `<div class="kr-form">
        <label>Resultado clave<input type="text" data-k="t" placeholder="Ej.: Reducir los días de inventario"></label>
        <label>Línea base<input type="text" data-k="b" placeholder="Ej.: 95 días"></label>
        <label>Meta Q1<input type="text" data-k="m" placeholder="Ej.: 85 días"></label>
        <label>Tipo<select data-k="k"><option>Comprometido</option><option>Aspiracional</option></select></label>
        <label>Dueño<input type="text" data-k="w" placeholder="Un responsable"></label>
        <label>Fecha<input type="text" data-k="f" value="31 mar."></label>
        <button class="btn primary sm" data-kadd="${i}">Agregar</button></div>` : ''}
    </div>`).join('') : '<p class="muted" style="margin:12px 0 0">Aún no hay objetivos. Escribe el primero arriba.</p>';
    paintOkrChk(); paintKrOpts();
  };
  $('#o-add').onclick = () => {
    const t = $('#o-txt').value.trim(); if (!t) { toast('Escribe el objetivo'); return; }
    if (okr.objs.length >= 3) { toast('Máximo 3 objetivos por trimestre'); return; }
    okr.objs.push({ p: +$('#o-pil').value, v: $('#o-vert').value, t, h: $('#o-hito').value, krs: [] });
    $('#o-txt').value = ''; saveOkr(); paintOkr(); toast('Objetivo agregado. Ahora sus resultados clave.');
    const last = $('#o-list').querySelector(`.o-obj[data-i="${okr.objs.length - 1}"] [data-k="t"]`); if (last) last.focus();
  };
  $('#o-list').addEventListener('click', e => {
    const d = e.target.closest('[data-del]'), kd = e.target.closest('[data-kdel]'), ka = e.target.closest('[data-kadd]');
    if (d) { if (okr.objs[+d.dataset.del].krs.length && !confirm('¿Quitar este objetivo y sus resultados clave?')) return; okr.objs.splice(+d.dataset.del, 1); saveOkr(); paintOkr(); }
    else if (kd) { const [i, j] = kd.dataset.kdel.split('-').map(Number); okr.objs[i].krs.splice(j, 1); saveOkr(); paintOkr(); }
    else if (ka) {
      const i = +ka.dataset.kadd, f = ka.closest('.kr-form'), k = { ...KR_EMPTY };
      f.querySelectorAll('[data-k]').forEach(el => { k[el.dataset.k] = el.value.trim(); });
      if (!k.t) { toast('Escribe el resultado clave'); f.querySelector('[data-k="t"]').focus(); return; }
      okr.objs[i].krs.push(k); saveOkr(); paintOkr(); toast('Resultado clave agregado');
      const nf = $('#o-list').querySelector(`.o-obj[data-i="${i}"] [data-k="t"]`); if (nf) nf.focus();
    }
  });
  $('#o-list').addEventListener('keydown', e => { if (e.key === 'Enter' && e.target.closest('.kr-form') && e.target.tagName === 'INPUT') { e.preventDefault(); e.target.closest('.kr-form').querySelector('[data-kadd]').click(); } });
  $('#o-txt').addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); $('#o-add').click(); } });
  const okrTxt = () => okr.objs.length ? `OKR PRIMER TRIMESTRE · ${areaName() || 'ÁREA POR DEFINIR'}\n` + okr.objs.map((x, i) => `Objetivo ${i + 1} [${on(x.p)} · ${x.v || 'Ambas'}]: ${x.t}\n  Aporta a: ${x.h || 'POR DEFINIR'}\n` + (x.krs.length ? x.krs.map((k, j) => `  RC ${i + 1}.${j + 1} (${k.k.toLowerCase()}): ${k.t} · Línea base: ${k.b || '[LÍNEA BASE POR MEDIR]'} · Meta Q1: ${k.m || 'POR DEFINIR'} · Dueño: ${k.w || 'POR DEFINIR'} · Fecha: ${k.f || '31 mar.'}`).join('\n') : '  Resultados clave: POR DEFINIR')).join('\n') : '';
  const okrCheck = () => { if (!okr.objs.length) { toast('Agrega al menos un objetivo'); $('#o-txt').focus(); return false; } return true; };
  $('#o-copy').onclick = async () => { if (!okrCheck()) return; await copy(okrTxt()); toast('OKR copiados'); };
  $('#o-rev').onclick = async () => { if (!okrCheck()) return; await copy(fill(P['revisar-q1'].texto)); toast('OKR copiados dentro del prompt de revisión'); };

  /* ---------- Despliegue a cada rol ---------- */
  let desp = store.get('desp', [{ rol: '', comp: '', met: '', kr: '' }, { rol: '', comp: '', met: '', kr: '' }]);
  const krList = () => okr.objs.flatMap((x, i) => x.krs.map((k, j) => `RC ${i + 1}.${j + 1} · ${k.t}`));
  const paintKrOpts = () => $$('#d-grid select').forEach(s => { const v = desp[+s.dataset.i].kr; s.innerHTML = `<option value="">${krList().length ? 'Elige un resultado clave' : 'Primero arma tus OKR en el bloque 4'}</option>` + krList().map(t => `<option value="${esc(t)}">${esc(t.length > 70 ? t.slice(0, 68) + '…' : t)}</option>`).join('') + (v && !krList().includes(v) ? `<option value="${esc(v)}">${esc(v)}</option>` : ''); s.value = v; });
  const renderDesp = () => {
    $('#d-grid').innerHTML = desp.map((d, i) => `<div class="dr"><span class="dr-n">${i + 1}</span>
      <label>Rol o persona<input type="text" data-i="${i}" data-f="rol" value="${esc(d.rol)}" placeholder="${i === 0 ? 'Ej.: Jefe de bodega' : i === 1 ? 'Ej.: Portería' : 'Rol'}"></label>
      <label>Aporta al resultado clave<select data-i="${i}" data-f="kr"></select></label>
      <label class="dr-w">Compromiso del trimestre<input type="text" data-i="${i}" data-f="comp" value="${esc(d.comp)}" placeholder="${i === 1 ? 'Ej.: Registrar el 100 % de despachos a la hora' : 'Lo que esta persona entrega'}"></label>
      <label>Métrica, meta y frecuencia<input type="text" data-i="${i}" data-f="met" value="${esc(d.met)}" placeholder="Ej.: % de despachos registrados, 100 %, semanal"></label>
      <button data-x="${i}" aria-label="Quitar rol ${i + 1}">${I('x')}</button></div>`).join('');
    paintKrOpts(); icons();
  };
  $('#d-grid').addEventListener('input', e => { const t = e.target; if (t.dataset.f) { desp[+t.dataset.i][t.dataset.f] = t.value; store.set('desp', desp); paintDoc(); } });
  $('#d-grid').addEventListener('change', e => { const t = e.target; if (t.dataset.f) { desp[+t.dataset.i][t.dataset.f] = t.value; store.set('desp', desp); paintDoc(); } });
  $('#d-grid').onclick = e => { const b = e.target.closest('[data-x]'); if (b) { desp.splice(+b.dataset.x, 1); store.set('desp', desp); renderDesp(); paintDoc(); } };
  $('#d-add').onclick = () => { desp.push({ rol: '', comp: '', met: '', kr: '' }); store.set('desp', desp); renderDesp(); $$('#d-grid input[data-f="rol"]').pop().focus(); };
  const despTxt = () => { const r = desp.filter(d => d.rol.trim() || d.comp.trim()); return r.length ? r.map(d => `- ${d.rol.trim() || 'Rol por definir'}: ${d.comp.trim() || 'compromiso POR DEFINIR'} · Métrica: ${d.met.trim() || 'POR DEFINIR'} · Aporta a: ${d.kr || 'POR DEFINIR'}`).join('\n') : ''; };
  $('#d-ai').onclick = async () => { await copy(fill(P['despliegue-personas'].texto, { '[PEGA AQUÍ LOS ROLES Y CUÁNTAS PERSONAS HAY EN CADA UNO]': [area.eq.trim(), despTxt()].filter(Boolean).join('\n') || '[PEGA AQUÍ LOS ROLES Y CUÁNTAS PERSONAS HAY EN CADA UNO]' })); toast('Copiado con tus OKR, tu área y tu equipo'); };
  $('#d-op').onclick = async () => { await copy(fill(P['compromisos-operativos'].texto)); toast('Copiado con los compromisos de tu equipo'); };

  /* ---------- Compromisos y documento ---------- */
  let cm = store.get('cm', [{ a: '', r: '', f: '' }, { a: '', r: '', f: '' }, { a: '', r: '', f: '' }]);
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

3. QUIÉN MUEVE CADA FOCO (D = dueño, C = contribuye)
${cascTxt()}

4. MI COMPROMISO
${compHas() ? compTxt() : 'POR DEFINIR'}

5. HOJA DE RUTA Q1 · ${areaName() || 'ÁREA POR DEFINIR'}
${okrTxt() || 'OKR POR DEFINIR'}

6. COMPROMISOS DE MI EQUIPO
${despTxt() || 'POR DEFINIR'}

7. SEGUIMIENTO
- Semanal: revisión de 30 minutos por área (semáforo de resultados clave y compromisos).
- Mensual: informe de una página y reunión de área de 60 minutos.
- Trimestral: cierre de Q1 y OKR de Q2 conectados al mismo tablero.

8. COMPROMISOS DE LA SESIÓN
${cm.filter(c => c.a.trim()).map(c => `- ${c.a.trim()} · ${c.r.trim() || 'responsable por definir'} · ${c.f.trim() || 'fecha por definir'}`).join('\n') || '- POR DEFINIR'}`;
  const paintDoc = () => { $('#doc-out').textContent = docTxt(); };
  $('#doc-copy').onclick = async () => { await copy(docTxt()); toast('Borrador copiado'); };
  $('#doc-ai').onclick = async () => { await copy(fill(P['documento-claridad'].texto)); toast('Borrador copiado dentro del prompt'); };
  $('#doc-print').onclick = () => { const w = open('', '_blank'); if (!w) { toast('Permite ventanas emergentes para imprimir'); return; } w.document.write(`<title>Documento de claridad estratégica</title><pre style="font:14px/1.6 Montserrat,Segoe UI,sans-serif;white-space:pre-wrap;padding:40px;color:#0F3B49">${esc(docTxt())}</pre>`); w.document.close(); w.print(); };

  /* ---------- Ficha de planeación ---------- */
  const FICHA_TAG = '[PEGA AQUÍ LA FICHA DE PLANEACIÓN]';
  const FICHA_TPL = `FICHA DE PLANEACIÓN · TRONEX · TALLER 2: CLARIDAD ESTRATÉGICA
1. Empresa y verticales: TRONEX tiene dos verticales, Industrial y Consumo Masivo.
   - Industrial: soluciones de energía en tres negocios: movilidad, gestión energética (respaldo, almacenamiento, calidad y eficiencia) y generación de energía limpia.
   - Consumo Masivo: pilas y productos de consumo en canal tradicional, hard discount, moderno y autoservicios, e-commerce y exportación.
2. Focos estratégicos (desde la sesión 1 son cuatro; "Enfoque de largo plazo" salió como pilar porque el largo plazo es la MEGA):
   - Rentabilidad (incluye la caja): utilidad operacional y utilidad neta sobre ventas.
   - Sostenibilidad: dimensiones económica, social y ambiental. La sesión 1 priorizó la económica: ventas y financiación.
   - Sistemas y procesos: hitos.
   - Personas: hitos de capacidades, talento y cultura.
   Lógica de la compañía: Personas + Sistemas y procesos = Rentabilidad.
3. MEGA 2030 acordada en la sesión 1:
   - Industrial: rentabilidad operacional 12 % y neta 5 %; ventas USD 35 M y financiación USD 5 M.
   - Consumo Masivo: rentabilidad operacional 12 % y neta 10 %; ventas USD 70 M y financiación USD 10 M.
   - Sostenibilidad social y ambiental: sin meta todavía.
   Lo que se habló por vertical: Consumo Masivo, más presencia en hard discount, internacionalización de los mercados, sistemas, logística y acercamiento con las personas. Industrial, crear soluciones como servicio y atraer talento muy especializado, con conocimiento técnico y del sector; en los modelos financieros se espera 40 % en soluciones integrales y 15 % en internacional.
4. Hitos 2027 de Sistemas y procesos acordados (internacionalización; los planteó el área de costos y tributaria): mapa de conocimiento tributario en los países de expansión; proceso de acompañamiento a la internacionalización; blindaje tributario.
5. Hitos 2027 a 2029 de los demás focos: POR DEFINIR (ver el tablero de MEGA e hitos).
6. Sesión 1: la llevaron los líderes de Industrial y Consumo Masivo, que aportaron la MEGA de cada vertical (visiones realineadas y nuevas renuncias). Es la única claridad estratégica y ya es de dominio de todo el equipo corporativo. La sesión evidenció la necesidad de articularnos mejor y de tener un lenguaje común.
7. Sesión 2: la llevan los demás gerentes, con sus aportes y reflexiones desde su gerencia y desde el liderazgo corporativo que asumen.
8. Mapa de procesos: 12 procesos (estratégico, misionales, soporte) y componentes del sistema de gestión integral; caracterizaciones en revisión.
9. Objetivo de esta sesión: que cada gerencia defina cómo aporta, desde sus procesos y desde el liderazgo corporativo que asume, y lo baje a OKR del primer trimestre, hasta la última persona, con seguimiento disciplinado.
Mi gerencia: POR COMPLETAR.`;
  const ficha = () => store.get('ficha', '');
  const TAGS = () => ({
    '[TABLERO DE MEGA E HITOS]': tabTxt(),
    '[CLARIDAD POR VERTICAL]': Object.values(clar).some(x => (x || '').trim()) ? clarTxt() : '',
    '[MI COMPROMISO]': compHas() ? compTxt() : '',
    '[MI ÁREA]': areaTxt(),
    '[MIS OKR Q1]': okrTxt(),
    '[DESPLIEGUE A MI EQUIPO]': despTxt(),
    '[MAPA DE APORTES]': cascTxt(),
    '[DOCUMENTO DE CLARIDAD]': docTxt()
  });
  const TAG_LBL = { '[TABLERO DE MEGA E HITOS]': 'el tablero', '[CLARIDAD POR VERTICAL]': 'la claridad por vertical', '[MI COMPROMISO]': 'tu compromiso', '[MI ÁREA]': 'tu área', '[MIS OKR Q1]': 'tus OKR', '[DESPLIEGUE A MI EQUIPO]': 'los compromisos de tu equipo', '[MAPA DE APORTES]': 'el mapa de aportes', '[DOCUMENTO DE CLARIDAD]': 'el borrador del documento' };
  const fill = (txt, extra = {}) => {
    Object.entries(extra).forEach(([k, v]) => { txt = txt.split(k).join(v); });
    Object.entries(TAGS()).forEach(([k, v]) => { if (v) txt = txt.split(k).join(v); });
    let f = ficha().trim(); const g = areaName() || comp.ger.trim();
    if (f && g) f = f.replace(/Mi gerencia: POR COMPLETAR\.?/, 'Mi gerencia: ' + g + '.');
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
  bindCopy('#clar-copy', 'claridad-estrategica', 'Copiado con el prompt de claridad estratégica');
  bindCopy('#c-copy', 'ordenar-compromiso', 'Tus notas copiadas con el prompt', () => compHas() || (toast('Escribe primero tus notas'), false));
  bindCopy('#k-copy', 'mapa-de-aportes', 'Mapa copiado con el prompt de revisión');
  const areaGuard = () => areaTxt() || (toast('Elige primero tu área'), $('#a-chips').scrollIntoView({ block: 'center' }), false);
  bindCopy('#a-copy', 'hoja-ruta-q1', 'Hoja de ruta copiada con tu área, el tablero y tu compromiso', areaGuard);
  bindCopy('#a-imp', 'impacto-en-resultados', 'Cadena de impacto copiada con tu área', areaGuard);

  /* ---------- Agenda, niveles y ritmo ---------- */
  const AG = [['b0', 'Apertura', 15, '#00FFCC'], ['b1', 'Acuerdos sesión 1', 30, '#00FFCC'], ['b2', 'Claridad', 15, '#00FFCC'], ['b3', 'Cómo aporto (sin IA)', 45, '#469DE6'], [null, 'Descanso', 15, '#d8e3e7'], ['b4', 'Hoja de ruta Q1', 70, '#469DE6'], ['b5', 'OKR a cada persona', 30, '#FECB28'], ['b6', 'Seguimiento', 20, '#FECB28']];
  let acc = 480; const tot = AG.reduce((a, x) => a + x[2], 0);
  const hm = m => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, '0')}`;
  $('#agenda').innerHTML = `<div class="ag-bar">${AG.map(([id, t, m, c]) => { const s = acc; acc += m; return `<${id ? `a href="#${id}"` : 'div'} class="ag-seg${id ? '' : ' brk'}" style="flex:${m};--c:${c}"><small>${hm(s)}</small><b>${t}</b><span>${m} min</span></${id ? 'a' : 'div'}>`; }).join('')}</div><div class="ag-tot">8:00 a ${hm(480 + tot)} · ${hm(tot)} h</div>`;
  $('#levels').innerHTML = [
    ['git-fork', 'Vertical', 'MEGA 2030 e hitos en los cuatro focos. La aportaron los líderes de vertical en la sesión 1.', '#0F3B49'],
    ['building-2', 'Gerencia', 'Cómo aporta desde sus procesos y su liderazgo corporativo. OKR del trimestre.', '#469DE6'],
    ['workflow', 'Jefe directo y equipo', 'Los OKR del área se vuelven compromisos del equipo, con métricas y tareas.', '#00b894'],
    ['user', 'Cada persona', 'Un compromiso y una métrica que controla. Hasta los cargos operativos y de apoyo.', '#FECB28']
  ].map(([ic, t, d, c], i) => `<div class="lv4" style="--c:${c}"><span class="lv4-n">${i + 1}</span><div class="lv4-ic">${I(ic)}</div><h4>${t}</h4><p>${d}</p></div>`).join('<div class="lv4-arr">' + I('chevron-right') + '</div>');
  $('#rhythm').innerHTML = [
    ['Semanal', '30 min', 'Cada área', 'Semáforo de resultados clave y compromisos de la semana. Decisiones, no informes.'],
    ['Mensual', '1 página + 60 min', 'Cada gerencia', 'Informe de una página: esperado, real, pronóstico al cierre, riesgos y decisiones.'],
    ['Trimestral', '4 h', 'Equipo directivo', 'Cierre de Q1: calificación, aprendizajes y OKR de Q2 conectados al tablero.'],
    ['Anual', '1 día', 'Equipo directivo', 'Revisión de la escalera de hitos hacia la MEGA y asignación de recursos.']
  ].map(([t, d, w, x]) => `<div class="rh"><b>${t}</b><span class="pill y">${d}</span><small>${w}</small><p>${x}</p></div>`).join('');

  /* ---------- Sesión: exportar, importar, borrar ---------- */
  const KEYS = ['ficha', 'names', 'tab', 'clar', 'comp', 'casc', 'area', 'okr', 'desp', 'cm', 'done'];
  $('#ses-export').onclick = () => { const data = Object.fromEntries(KEYS.map(k => [k, store.get(k, null)])); const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify(data, null, 1)], { type: 'application/json' })); a.download = 'sesion-taller-claridad-tronex.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); toast('Sesión exportada'); };
  $('#ses-import').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const d = JSON.parse(await f.text()); let n = 0; KEYS.forEach(k => { if (d[k] != null) { store.set(k, d[k]); n++; } }); if (!n) throw 0; toast('Sesión importada'); setTimeout(() => location.reload(), 600); } catch { toast('El archivo no es una sesión válida'); } };
  $('#ses-clear').onclick = () => { if (!confirm('¿Borrar todo lo escrito en este navegador para el taller?')) return; KEYS.forEach(k => localStorage.removeItem(PFX + k)); location.reload(); };

  /* ---------- Kit ---------- */
  const MODS = { '00-apertura': 'Apertura', '01-donde-quedamos': 'Acuerdos', '02-claridad': 'Claridad', '03-conversacion': 'Cómo aporto', '04-hoja-de-ruta-q1': 'Hoja de ruta Q1', '05-despliegue': 'Cada persona', '06-seguimiento': 'Seguimiento' };
  let filt = 'all';
  $('#kit-filters').innerHTML = `<button class="on" data-f="all">Todos</button><button data-f="agente">Solo agentes</button>` + Object.entries(MODS).map(([k, v]) => `<button data-f="${k}">${v}</button>`).join('');
  const norm = s => s.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
  const renderKit = () => { const q = norm($('#kit-search').value); const ids = Object.keys(P).filter(id => { const p = P[id]; return (!q || norm(p.titulo + ' ' + p.texto + ' ' + id).includes(q)) && (filt === 'all' || p.modulo === filt || p.tipo === filt); }); $('#kit-list').innerHTML = ids.length ? ids.map(promptCard).join('') : '<p class="muted">Sin resultados.</p>'; icons(); };
  $('#kit-search').oninput = renderKit;
  $('#kit-filters').onclick = e => { const b = e.target.closest('button'); if (!b) return; filt = b.dataset.f; $$('#kit-filters button').forEach(x => x.classList.toggle('on', x === b)); renderKit(); };
  renderKit();
  $('#nprompts').textContent = Object.keys(P).length;
  const FILES = [
    ['printer', 'Canvas imprimibles (PDF)', 'plantillas/canvas-imprimibles.html', 'Tablero, mi compromiso, hoja de ruta Q1, compromisos del equipo e informe mensual', true],
    ['book-open-check', 'Guía del facilitador', 'plantillas/00-guia-del-facilitador.md', 'Agenda minuto a minuto, roles y preguntas'],
    ['table', 'Tablero de MEGA e hitos', 'plantillas/01-tablero-mega-e-hitos.md'],
    ['messages-square', 'Mi compromiso (conversación sin IA)', 'plantillas/02-mi-compromiso.md'],
    ['map', 'Hoja de ruta Q1 por área', 'plantillas/03-hoja-de-ruta-q1.md'],
    ['users', 'OKR hasta la última persona', 'plantillas/04-okr-hasta-la-persona.md'],
    ['calendar-check', 'Seguimiento e informe mensual', 'plantillas/05-seguimiento.md'],
    ['external-link', 'Taller 1: Metas que se cumplen', 'https://distilledinnovation.github.io/di-taller-metas-ia/', 'MEGA, hitos y riesgos estratégicos', true]
  ];
  $('#kit-files').innerHTML = FILES.map(([ic, t, p, d, local]) => `<a href="${local ? p : ghUrl(p)}" target="_blank" rel="noopener"><span class="file-ic">${I(ic)}</span><span>${t}<small>${d || 'Plantilla en Markdown · GitHub'}</small></span></a>`).join('');

  /* ---------- Fundamentos y casos ---------- */
  const CASES = window.DI_CASES || [], GROUPS = window.DI_GROUPS || [];
  const ORIG = { publico: ['Caso público · con fuentes', 'Qué hicieron'], estudio: ['Investigación · con fuentes', 'Qué encontraron'] };
  const caseCard = c => { const g = GROUPS.find(x => x.k === c.etapa); const [ol, hl] = ORIG[c.origen] || ORIG.publico; return `<article class="case ${c.origen}" id="caso-${c.id}" style="--c:${g.c}">
    <header><span class="case-orig">${ol}</span><h4>${esc(c.org)} <small>${esc(c.anio)}</small></h4><span class="case-pasos">${esc(c.pasos)}</span></header>
    <div class="case-b"><h5>${hl}</h5><p>${esc(c.hicimos)}</p><h5>Evidencia</h5><ul>${c.evidencia.map(x => `<li>${esc(x)}</li>`).join('')}</ul></div>
    <div class="case-so"><h5>Qué sustenta en el taller</h5><p>${esc(c.demuestra)}</p><div class="case-tools">${c.herramientas.map(([t, h]) => `<a href="${h}">${I('arrow-right')}${esc(t)}</a>`).join('')}</div>
    <div class="case-src">Fuentes: ${c.fuentes.map(([t, u]) => `<a href="${u}" target="_blank" rel="noopener">${esc(t)}</a>`).join(' · ')}</div></div></article>`; };
  $('#case-groups').innerHTML = GROUPS.map(g => { const cs = CASES.filter(c => c.etapa === g.k); return cs.length ? `<section class="case-group" style="--c:${g.c}"><div class="cg-head"><span class="cg-bar"></span><div><h3>${g.t}</h3><p>${g.q}</p></div></div><div class="grid g2">${cs.map(caseCard).join('')}</div></section>` : ''; }).join('');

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
  function renderAll() { renderTab(); paintClar(); paintComp(); paintCasc(); paintArea(); paintOkr(); renderDesp(); renderCm(); paintDoc(); $$('#c-pil label').forEach((l, p) => { l.textContent = 'Cómo aporto a ' + on(p); }); $$('#clar-grid h4').forEach((h, v) => { h.textContent = vn(v); }); document.dispatchEvent(new Event('di:names')); icons(); }
  renderAll();

  /* ---------- Progreso y navegación ---------- */
  const done = new Set(store.get('done', []));
  const total = $$('.mark').length;
  const paint = () => {
    $('#pfill').style.width = (done.size / total * 100) + '%';
    $('#ptext').textContent = `${done.size} de ${total} bloques completados`;
    $$('#nav a[data-mod]').forEach(a => a.classList.toggle('done', done.has(a.dataset.mod)));
    $$('.mark').forEach(b => { const d = done.has(b.dataset.mod); b.classList.toggle('done', d); b.textContent = d ? 'Bloque completado ✓' : 'Marcar bloque como completado ✓'; });
  };
  $$('.mark').forEach(b => b.onclick = () => { done.has(b.dataset.mod) ? done.delete(b.dataset.mod) : done.add(b.dataset.mod); store.set('done', [...done]); paint(); if (done.has(b.dataset.mod)) toast('¡Bien! Bloque completado'); });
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
  $$('.card, .svc').forEach(el => { el.classList.add('reveal'); rv.observe(el); });
  route();
  icons();
})();
