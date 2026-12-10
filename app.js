/* Generado por herramientas/construir_web.py desde 07 MOTOR FCST/portal. No editar aquí. */
window.iniciarPortal = function (DATOS) {
/* app_1_base.js · BASE (dueño: agente de base; especificación §1 barra superior, §4 sistema visual, ayuda y guardado).
   Datos y formatos, estado, valores efectivos, alertas, diálogo "¿De dónde sale?", precisión, ayuda, gráfico SVG común,
   barra superior (pintarEncabezado, pintarCiclo = ciclo · cierre · avance, selector único de distribuidor) y ayudantes comunes: categorías
   (nombreCat, ordenCategorias), lista(). Va PRIMERO dentro de iniciarPortal (ver archivos_portal.json).
   Rediseño 8-dic (contrato en 09 ANALISIS Y AUDITORIAS/REDISENO UX 2026-12-08/CONTRATO_UI.md): formatos únicos (fN con espacio fino, fC,
   fFecha, fMeses, fCasilla, numDe), una regla de inventario (reglaInventario, estadoInv, htmlInv), venta3m, nombreProducto, palabraClase,
   cediTxt, panel y modal (abrirPanel/cerrarPanel, abrirModal/cerrarModal), abrirDetalle y el panel de ayuda único (abrirAyuda, ayudaAgregar). */
'use strict';
/* 25-nov · módulo de órdenes de exportación (web): pide solo el núcleo 3D (app_6_escena.js › nucleo3D) sin datos de un KAM. */
if (DATOS === 'nucleo3D') return nucleo3D();
/* Portal de forecast KAM · versión 0.10.13 (9/10-dic-2026: el cálculo del pedido de un vistazo (tiene → vende → pedido → cierra con N días, una frase) y la cuenta paso a paso plegada; Capturar con casillas a la vista (campo blanco con contorno), franja de la fila debajo de la casilla activa (usar pedido sugerido o estimado en toda la fila, solo may 27, copiar a la derecha, volver a mi formulario, el aviso en palabras y los datos del globo), sin globo flotante, deshacer y rehacer, pegar un rango de Excel, Mayús+flechas y Supr, «Llenar may 27 vacíos con el pedido sugerido» con confirmación, mes nuevo «vacío», pista sin repetir, columnas de ancho fijo, barra de Guardar abajo en el celular; «Volver a mi formulario» deja vacío el mes sin formulario; 0.10.12: 9-dic-2026: el inventario se rotula en todo el portal con el día real de la foto (INTERMARCA: 7 dic 26), sin «30 nov 26 (foto real del …)»; 0.10.11: 9-dic-2026: el gráfico baja de 0 cuando hay meses negativos (devoluciones o notas de crédito), antes la línea se salía y cruzaba la página; «Inventario al …» dice el día real de la foto (p. ej. 7 dic 26), no el cierre del mes; 0.10.10: 9-dic-2026: el detalle del producto ordenado de arriba abajo, con el cálculo del pedido siempre a la vista: cifras clave, gráfico, la tarjeta «Cálculo del pedido» con los pasos en barras, piezas y cajas, y la tabla mes a mes; avisos en chips; sin el recuadro de foco al tocar el nombre; las tablas del cálculo ya no se cortan en el celular; 0.10.9: Órdenes rediseñada: una lista de órdenes por país con la orden abierta debajo de su fila, un solo estado por país y el aviso del mes en curso en palabras; barra de composición y manifiesto de carga en vez de la leyenda de cuadritos, con ocupa y tarimas en la fila; colores repetidos de tres productos resueltos; 0.10.8: Capturar con celdas limpias y, debajo de cada mes, el pedido sugerido y el estimado (tocar copia); producto de varios códigos como bloque sin suma; sin % de crecimiento en la lista; Mes a mes con los glifos del gráfico; Resumen › Por categoría se despliega ahí mismo en modo consulta; 0.10.7: tarimas en el dibujo del contenedor 2D y 3D y tope de uso del 95 % por contenedor; la capacidad de cada contenedor sale de las tarimas, no del factor de llenado de 0,85; 0.10.6: el detalle del producto en línea debajo de su fila en Capturar, sin panel lateral; una sola tabla de productos, en Capturar, con lo que tenía "Productos del mix" del Resumen; primero la categoría en Capturar y "Por categoría" en el Resumen; "Novedades" del KAM en vez de la franja de avisos, con notas de BI; 0.10.5: forecast del KAM sin redondear y acierto completo; el contenedor 2D/3D con una sola barra de controles y color por categoría o por producto, el mismo color por producto en todo el portal; 0.10.3: vista de avance para jefatura, COFACA como distribuidor propio, captura cierra el día 15; un solo símbolo de abrir/cerrar y "Productos del mix" plegado; sin modo de compra por lote, todos los países de exportación compran cada mes; 0.10.0 del 8/9-dic: rediseño de la interfaz, sin publicar; la 0.3.0 se publicó el 23/11/2026).
   Funciona con datos.json actual (v1) y con el v2 de REV\10_CONTRATO_DATOS_v2.md: todo campo nuevo es opcional y tiene respaldo.
   Regla del horizonte (informe 01): mes en curso = solo lectura con el valor oficial; se capturan los 5 meses siguientes. */
/* ---------- datos y formatos ---------- */
/* 9-dic · vista de avance (jefatura y BI, web/portal.js): iniciarPortal({ modoCalculo: 'avance', datos, lineas }) no pinta nada; devuelve los
   totales del Resumen de ese KAM con las mismas funciones (ver "modo cálculo" antes de los oyentes de documento, al final de este archivo). */
const CALCULO = DATOS && DATOS.modoCalculo === 'avance' ? DATOS : null;
const D = CALCULO ? CALCULO.datos : DATOS;
const P = D.productos;
const MH = D.mesesHist, MF = D.mesesFc;
const MES = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];      // rediseño 8-dic (§3.3): tres letras ("sep 26")
const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
const ml = m => m ? MES[+m.slice(5, 7) - 1] + ' ' + m.slice(2, 4) : '—';
const mll = m => m ? MESL[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4) : '—';
const addM = (m, k) => { const t = +m.slice(0, 4) * 12 + (+m.slice(5, 7) - 1) + k; return Math.floor(t / 12) + '-' + String(t % 12 + 1).padStart(2, '0'); };
/* rediseño 8-dic (§3.3): los miles con espacio fino que no se parte (U+202F) en todo el portal ("3 500"); es-CR trae U+00A0. Para comparar cifras
   como texto, normaliza \s, U+00A0 y U+202F. numDe() lee de vuelta lo que escribe el KAM. */
const FINO = '\u202f';
const finoNF = f => ({ format: v => f.format(v).replace(/\u00a0/g, FINO), formatToParts: v => f.formatToParts(v), resolvedOptions: () => f.resolvedOptions() });
const nf = finoNF(new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }));
const nf1 = finoNF(new Intl.NumberFormat('es-CR', { maximumFractionDigits: 1 }));
const nf2 = finoNF(new Intl.NumberFormat('es-CR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
const ok = v => v != null && isFinite(v);
/* UX-1130: "|| 0" quita el "−0" que salía al redondear un negativo chico (p. ej. "= Queda al cierre −0" en el cálculo del pedido sugerido) */
const fN = v => ok(v) ? nf.format(Math.round(v) || 0) : '—';
const fN1 = v => ok(v) ? (Math.abs(v) < 20 && Math.round(v) !== v ? (Math.abs(v) < 0.05 ? '0' : nf1.format(v)) : nf.format(Math.round(v) || 0)) : '—';
/* 092-USD (26-nov, pedido del usuario: "en exportación ver los montos de venta en dólares"). datos.usd {tc, clases, porDefecto, tcMes, sellInUsd}
   del generador: el precio ₡ de las clases de exportación es el precio USD de Softland (nivel EXP) × usd.tc, así que USD = ₡ ÷ usd.tc cuadra
   exacto. MON.usd lo cambia el selector "₡ / US$" (#f-mon); todos los montos pasan por fC / fC2 / fEje. Sin datos.usd, todo en ₡ como antes. */
const MON = { usd: false, tc: (D.usd && +D.usd.tc > 0) ? +D.usd.tc : null, sim: '₡' };
const LS_MON = 'portal-mon-' + (D.kam || 'kam').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '');
function monSet(m) { MON.usd = !!MON.tc && m === 'USD'; MON.sim = MON.usd ? 'US$' : '₡'; }
try { const g = localStorage.getItem(LS_MON); monSet(g === 'USD' || g === 'CRC' ? g : (MON.tc && D.usd.porDefecto === 'USD' && D.clases.every(c => (D.usd.clases || []).includes(c)) ? 'USD' : 'CRC')); } catch (e) { monSet(MON.tc && D.usd && D.usd.porDefecto === 'USD' ? 'USD' : 'CRC'); }
const enMon = v => MON.usd ? v / MON.tc : v;
const monTxt = () => MON.usd ? 'dólares' : 'colones';
const fC = v => { if (!ok(v)) return '—'; v = enMon(v); const s = MON.sim, a = Math.abs(v); if (a >= 1e6) return s + nf1.format(v / 1e6) + ' M'; if (a >= 1e4) return s + nf.format(v / 1e3) + ' mil'; return s + nf.format(v); };
const fC2 = v => ok(v) ? MON.sim + nf2.format(enMon(v)) : '—';
const fCx = v => { const a = Math.abs(v); if (a >= 1e6) return nf1.format(v / 1e6) + ' M'; if (a >= 1e3) return nf.format(v / 1e3) + ' mil'; return nf.format(v); };
const fEje = v => v === 0 ? MON.sim + '0' : MON.sim + fCx(enMon(v));      // 092-USD: eje de los gráficos en dinero
const fP = v => { if (!ok(v)) return '—'; const r = Math.round(v * 100); return (r > 0 ? '+' : r < 0 ? '−' : '') + nf.format(Math.abs(r)) + ' %'; };
const flecha = v => { if (!ok(v)) return ''; const r = Math.round(v * 100); return r > 0 ? '▲ ' : r < 0 ? '▼ ' : ''; };
/* 092-FLECHAS: color de la variación de venta con el mismo redondeo que flecha/fP: verde si crece, rojo si baja, gris si 0 % o sin dato.
   La flecha y el signo se quedan (no solo color); el title lo dice en palabras. */
const cls3 = v => { if (!ok(v)) return 'flat'; const r = Math.round(v * 100); return r > 0 ? 'up' : r < 0 ? 'down' : 'flat'; };
const tit3 = v => { const c = cls3(v); return c === 'up' ? 'creció' : c === 'down' ? 'bajó' : ok(v) ? 'sin cambio' : 'sin dato para comparar'; };
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const sum = (o, ms) => ms.reduce((a, m) => a + ((o && o[m]) || 0), 0);
const hora = () => new Date().toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' });
const rango = ms => ms.length ? (ms.length === 1 ? ml(ms[0]) : ml(ms[0]) + ' – ' + ml(ms[ms.length - 1])) : '—';
/* ---------- rediseño 8-dic (BASE, §3.3): formatos únicos de la vista del KAM (ver CONTRATO_UI.md) ----------
   fFecha('2026-12-02') = "2 dic 26" (también acepta Date, ISO con hora y 'AAAA-MM' → "dic 26"); fMeses(['2026-09','2026-10','2026-11']) = "sep–nov 26"
   (meses seguidos con raya; sueltos, en lista: "ago, sep y nov 26"; {anio:false} sin el año); fCasilla(v) = número entero para una casilla
   ("3 500", vacío si no hay dato) y numDe(texto) lo lee de vuelta (quita espacios normales, finos y duros). INTEGRACION 8-dic: fechaCorta (dd/mm/aaaa) se fue; todo el portal usa fFecha. */
function fFecha(f) {
  if (!f) return '—';
  if (f instanceof Date) return isNaN(f) ? '—' : f.getDate() + ' ' + MES[f.getMonth()] + ' ' + String(f.getFullYear()).slice(2);
  const t = String(f);
  if (/^\d{4}-\d{2}$/.test(t)) return ml(t);
  if (/^\d{4}-\d{2}-\d{2}T/.test(t)) { const d = new Date(t); if (!isNaN(d)) return fFecha(d); }      // 0.10.6: con hora (p. ej. ...Z de notas y cierres) → fecha local de Costa Rica, no la del UTC (después de las 6 p. m. salía el día siguiente)
  if (/^\d{4}-\d{2}-\d{2}/.test(t)) return +t.slice(8, 10) + ' ' + MES[+t.slice(5, 7) - 1] + ' ' + t.slice(2, 4);
  const d = new Date(t); return isNaN(d) ? t : fFecha(d);
}
function fMeses(ms, o) {
  const xs = [...new Set((ms || []).filter(Boolean))].sort(), an = !o || o.anio !== false; if (!xs.length) return '—';
  const m3 = m => MES[+m.slice(5, 7) - 1], yy = m => m.slice(2, 4);
  if (xs.length === 1) return an ? ml(xs[0]) : m3(xs[0]);
  const seguidos = xs.every((m, i) => !i || addM(xs[i - 1], 1) === m), a = xs[0], z = xs[xs.length - 1];
  if (!seguidos) return an ? mesesCortos(xs) : yLista(xs.map(m3));
  if (!an) return m3(a) + '–' + m3(z);
  return yy(a) === yy(z) ? m3(a) + '–' + m3(z) + ' ' + yy(z) : ml(a) + '–' + ml(z);
}
const fCasilla = v => ok(v) && v !== '' ? nf.format(Math.round(+v) || 0) : '';
const numDe = t => { const x = String(t == null ? '' : t).replace(/[\s   ]/g, '').replace(',', '.'); return x === '' || isNaN(+x) ? null : +x; };
const sid = s => String(s).replace(/[^A-Za-z0-9_-]/g, '_');                       // id seguro para atributos (las clases tienen espacios y puntos)
const sinTilde = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '');
const KAMN = sinTilde(D.kam).toUpperCase();
const CID = (D.kam || 'kam').toLowerCase().normalize('NFD').replace(/[^a-z0-9]/g, '') + '-' + D.ciclo;
const ICO = { lock: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  graf: '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 19h16"/><path d="M5 15l4-5 4 3 6-7"/></svg>' };      // 090-CAPFILTRO (094: la grilla ya no lo usa)

/* ---------- calendario del ciclo (D.calendario del generador; si no viene, la misma regla: mes del ciclo en curso + 5 meses de captura) ---------- */
const CAL = D.calendario || null;
const hoyMes = () => { const h = new Date(); return h.getFullYear() + '-' + String(h.getMonth() + 1).padStart(2, '0'); };
const MC = (CAL && CAL.mesEnCurso) || D.mesEnCurso || D.ciclo || hoyMes();          // mes en curso: se ve con su valor oficial, no se edita
const NCAP = (CAL && (CAL.horizonte || (CAL.captura || []).length)) || 5;
const MK = (CAL && Array.isArray(CAL.captura) && CAL.captura.length) ? CAL.captura.slice() : Array.from({ length: NCAP }, (_, i) => addM(MC, i + 1));   // meses que se capturan
const MV = [MC].concat(MK);
const CAP_HASTA = (CAL && CAL.capturaHasta) || null;                                 // fecha límite (solo si la manda BI)
const VENCIDO = !!CAP_HASTA && new Date() > new Date(CAP_HASTA + 'T23:59:59-06:00');
const editable = m => !VENCIDO && MK.includes(m);
const OFICIAL_CURSO = !!(CAL || D.mesEnCurso);                                         // v2: el valor del mes en curso es el oficial (BHIST)
function estadoMes(m) { if (m <= D.corte) return 'real'; if (m < MC) return 'pend'; if (m === MC) return 'curso'; return MK.includes(m) ? 'abierto' : 'ref'; }
const EST = { real: 'Cerrado · venta real', pend: 'Cerrado · real pendiente', curso: 'En curso · no se captura', abierto: 'Abierto para captura', ref: 'Referencia · fuera de la captura (pronóstico estimado)' };
const EST_C = { real: 'real', pend: 'pendiente', curso: 'en curso', abierto: 'captura', ref: 'referencia' };
const ULT_MF = MF[MF.length - 1];
const INCOMP = D.mesesIncompletos || {};
const FKX = D.forecastKamExcluido || {};                                         // 24/11: meses del forecast del KAM fuera de la medición (formulario en 0)
const exclKamDe = cls => [...new Set(cls.flatMap(c => Object.keys(FKX[c] || {})))].sort();
const incompletosDe = cls => [...new Set(cls.flatMap(c => INCOMP[c] || []))];
/* QA M1: etiqueta corta para el KAM (sin "mediana"); el detalle completo va en el title */
function incCorto(cl, m) { const x = ((D.mesesIncompletosDetalle || {})[cl] || {})[m]; if (!x) return 'incompleto'; return x.motivo === 'dias' && x.dias != null ? `incompleto: ${x.dias} días con factura` : x.razon != null ? `incompleto: ${nf.format(x.razon * 100)} % de lo normal` : 'incompleto'; }
function incTxt(cl, m) {      // detalle del mes incompleto (v2: mesesIncompletosDetalle)
  const x = ((D.mesesIncompletosDetalle || {})[cl] || {})[m]; if (!x) return 'mes incompleto';
  if (x.revisado) return 'sin reporte (revisado): ' + (x.nota || 'el reporte no va a llegar');
  return (x.estado || 'incompleto') + (x.motivo === 'dias' && x.dias != null ? `: ${x.dias} días con factura (lo normal son ${x.diasMediana})` : x.razon != null ? `: ${nf.format(x.razon * 100)} % de lo normal (${fN(x.pz)} pz contra una mediana de ${fN(x.mediana12)})` : '');
}
/* 2026-11-24: meses que BI revisó (REVISION_MESES.xlsx). Venta baja real = no es dato faltante: etiqueta gris y sí cuenta en los cálculos. */
const REV = D.mesesRevisados || {}, ECL = D.estadoClases || {};
const incRevisado = (cl, m) => !!(((D.mesesIncompletosDetalle || {})[cl] || {})[m] || {}).revisado;
const revTxt = (cl, m) => 'venta baja real (revisado)';
const revNota = (cl, m) => ((REV[cl] || {})[m] || {}).nota || '';
/* 0.9.18 (7-dic): aviso de meses incompletos que dice qué le falta a cada distribuidor. Antes mezclaba todos los meses con todos los
   distribuidores ("sept 26, oct 26, nov 26 incompleto en A, B, C, D") y parecía que a los cuatro les faltaban los tres meses.
   Los que tienen los mismos meses van juntos; si no reporta desde hace varios meses (hasta el último), "sin venta desde <mes>", con la
   nota de BI corta si la hay. Ej.: "falta venta de nov 26 en A, B y C; D sin venta desde sept 26 (contrato con X terminado)".
   Todo sale de mesesIncompletos y mesesIncompletosDetalle (estado, pz, nota). Devuelve { corto, largo } (largo = detalle para el title)
   o null si en esos meses no falta nada. Con un solo distribuidor en la selección no repite su nombre. */
const yLista = xs => xs.length <= 1 ? xs.join('') : xs.slice(0, -1).join(', ') + (/^h?i(?![aeiouáéíóú])/i.test(xs[xs.length - 1]) ? ' e ' : ' y ') + xs[xs.length - 1];
const mlNb = m => ml(m).replace(' ', '\u00a0');      // "sept 26" sin partirse en dos renglones
const mesesCortos = ms => new Set(ms.map(m => m.slice(0, 4))).size === 1 ? yLista(ms.map(m => MES[+m.slice(5, 7) - 1])) + '\u00a0' + ms[0].slice(2, 4) : yLista(ms.map(mlNb));      // "sept, oct y nov 26"
const mesesLargos = ms => new Set(ms.map(m => m.slice(0, 4))).size === 1 ? yLista(ms.map(m => MESL[+m.slice(5, 7) - 1])) + ' ' + ms[0].slice(0, 4) : yLista(ms.map(mll));
const notaCorta = s => { let t = String(s || '').split(/\s*[(;]/)[0].trim().replace(/\.$/, ''); if (t.length > 60) t = t.slice(0, 58).replace(/\s+\S*$/, '') + '…'; return /^[A-ZÁÉÍÓÚÑ][a-záéíóúñ]/.test(t) ? t[0].toLowerCase() + t.slice(1) : t; };
const notaMedia = s => String(s || '').split(/\s*;/)[0].trim().replace(/\.$/, '');
const sustCls = cs => cs.some(ocExpo) ? 'países' : cs.every(esTiendas) ? 'cadenas' : 'distribuidores';
function avisoMesesInc(cls, meses) {
  const DET = D.mesesIncompletosDetalle || {}, fin = meses[meses.length - 1], ucls = [...new Set(cls)];
  const sinRep = (c, m) => { const x = (DET[c] || {})[m] || {}; return x.estado === 'sin reporte' || x.pz === 0; };
  const porCl = ucls.map(c => {
    const inc = INCOMP[c] || [], ms = meses.filter(m => inc.includes(m)); if (!ms.length) return null;
    const falta = ms.every(m => sinRep(c, m)), seguido = ms.every((m, i) => !i || addM(ms[i - 1], 1) === m);
    let desde = null;      // sin reporte seguido hasta el último mes: desde cuándo (puede empezar antes de estos meses)
    if (falta && seguido && ms.length >= 2 && ms[ms.length - 1] === fin) { desde = ms[0]; while (inc.includes(addM(desde, -1)) && sinRep(c, addM(desde, -1))) desde = addM(desde, -1); }
    const notas = [...new Set(ms.map(m => ((DET[c] || {})[m] || {}).nota).filter(Boolean))];
    return { c, ms, falta, desde, corta: [...new Set(notas.map(notaCorta).filter(Boolean))].join('; '), media: [...new Set(notas.map(notaMedia).filter(Boolean))].join('; ') };
  }).filter(Boolean);
  if (!porCl.length) return null;
  const G = new Map();      // mismos meses, mismo tipo y misma nota = un grupo
  porCl.forEach(x => { const k = [x.ms.join(','), x.falta, x.desde, x.corta].join('|'); if (!G.has(k)) G.set(k, Object.assign({ cs: [] }, x)); G.get(k).cs.push(x.c); });
  const gs = [...G.values()].sort((a, b) => b.cs.length - a.cs.length || b.ms.length - a.ms.length || (a.desde || a.ms[0]).localeCompare(b.desde || b.ms[0]));      // más distribuidores primero; luego más meses
  gs.forEach(g => g.cs.sort((a, b) => a.localeCompare(b, 'es')));
  const uno = ucls.length === 1, todos = !uno && gs.length === 1 && gs[0].cs.length === ucls.length;
  const quien = g => uno ? '' : g.cs.length <= 4 ? yLista(g.cs) : todos ? 'todos' : g.cs.length + ' ' + sustCls(g.cs);      // muchos nombres: "todos" o "6 países" (los nombres van en el title)
  const frase = g => { const q = quien(g), n = g.corta ? ` (${g.corta})` : '';
    return g.desde ? (q ? q + ' sin venta' : 'sin venta') + ' desde ' + mlNb(g.desde) + n : (g.falta ? 'falta venta de ' : 'venta incompleta de ') + mesesCortos(g.ms) + (q ? ' en ' + q : '') + n; };
  const vis = gs.length > 3 ? gs.slice(0, 2) : gs, resto = gs.slice(vis.length).flatMap(g => g.cs).sort((a, b) => a.localeCompare(b, 'es'));      // corto también en el celular: hasta 3 grupos
  let corto = vis.map(frase).join('; ') + (resto.length ? '; ' + (resto.length <= 2 ? yLista(resto) + ' con otros meses incompletos' : resto.length + ' ' + sustCls(resto) + ' más con meses incompletos') : '');
  corto = corto[0].toUpperCase() + corto.slice(1);
  const largo = gs.map(g => `${yLista(g.cs)}: ${mesesLargos(g.ms)} ${g.falta ? 'sin reporte' : 'incompleto'}${g.desde && g.desde < g.ms[0] ? ' (sin reporte desde ' + mll(g.desde) + ')' : ''}.${g.media ? ' ' + g.media + '.' : ''}`).join(' ');
  return { corto, largo, soloFalta: gs.every(g => g.falta), nMeses: new Set(gs.flatMap(g => g.ms)).size };
}
function pillsMeses(cl) {      // etiquetas de meses de una clase: amarillo = falta revisar · gris = revisado
  const inc = INCOMP[cl] || [], rev = Object.keys(REV[cl] || {}).sort();
  let h = '';
  if (ECL[cl]) h += ' ' + `<span class="pill" title="${esc(ECL[cl].nota || '')}">${esc(ECL[cl].estado === 'en transicion' ? 'Distribuidor en transición' : ECL[cl].estado)}</span>`;
  h += inc.map(m => ` <span class="pill ${incRevisado(cl, m) ? '' : 'warn'}" title="${esc(incTxt(cl, m))}">${esc(ml(m) + ' ' + (incRevisado(cl, m) ? 'sin reporte (revisado)' : incCorto(cl, m)))}</span>`).join('');
  const grupos = [];                                 // meses seguidos con el mismo motivo van en una sola etiqueta (p. ej. jul 25 – jun 26)
  rev.forEach(m => {
    const g = grupos[grupos.length - 1], ant = g && g.hasta, nota = revNota(cl, m);
    const sig = ant && (() => { const [a, b] = ant.split('-').map(Number); return b === 12 ? `${a + 1}-01` : `${a}-${String(b + 1).padStart(2, '0')}`; })();
    if (g && sig === m && g.nota === nota) g.hasta = m; else grupos.push({ desde: m, hasta: m, nota });
  });
  h += grupos.map(g => ` <span class="pill" title="${esc(g.nota)}">${esc((g.desde === g.hasta ? ml(g.desde) : ml(g.desde) + ' – ' + ml(g.hasta)) + ' ' + revTxt(cl, g.desde))}</span>`).join('');
  return h;
}

/* 0.5.0 · inventario con procedencia: inv.pzDistribuidor (último corte del distribuidor) + inv.pzTransito (órdenes en tránsito que cuentan,
   según la regla de datos.json) = inv.pzTotal. Sin esos campos todo es inventario del distribuidor, como antes. Funciones con nombre para usarlas al cargar. */
function invPartes(p) {
  const i = p && p.inv; if (!i) return null;
  const tr = +i.pzTransito || 0;
  const dist = i.pzDistribuidor != null ? (+i.pzDistribuidor || 0) : (i.pzTotal != null ? (+i.pzTotal || 0) - tr : (+i.pz || 0));
  const tot = i.pzTotal != null ? (+i.pzTotal || 0) : dist + tr;
  return { dist, tr, tot, fecha: i.fecha, ordenes: (p.transito && Array.isArray(p.transito.ordenes)) ? p.transito.ordenes : [] };
}
/* 25-nov · órdenes de exportación en vivo (web: portal.js › portalOrdenes lee ordenes.json y app_4_ordenes.js › indicadores las convierte).
   ordenes.json es la única fuente de verdad: si se puede leer, REEMPLAZA el tránsito y los pedidos programados que trajo el generador
   para las clases del KAM. Tránsito = estado con CUENTA_COMO_INVENTARIO = SI que llega después del corte de inventario del producto
   (la misma regla del generador: si llegó antes o el día del corte ya está en el inventario del distribuidor). Programado = lo pedido,
   aparte, no suma días. Los días por clase y el total (diasInventarioPz) se recalculan con la misma venta diaria. */
function aplicarOrdenesVivo(x) {
  if (!x || !Array.isArray(x.lineas)) return false;
  /* 092: con el tránsito validado por Melissa (datos.transitoValidado, facturas y pedidos de Softland) no se reemplaza nada con ordenes.json:
     sus OC ya están en Softland como pedidos abiertos y se contarían dos veces. Queda anotado para BI. */
  if (D.transitoValidado) { D.ordenesVivo = { actualizado: x.actualizado, por: x.actualizadoPor, lineas: x.lineas.length, sinProducto: [], ignorado: 'tránsito validado' }; return false; }
  const clases = new Set(D.clases.map(c => String(c).toUpperCase())), porProd = new Map(), sinProd = [];
  x.lineas.forEach(l => {
    const cl = String(l.clase || '').toUpperCase(); if (!clases.has(cl)) return;
    const p = P.find(q => q.clase.toUpperCase() === cl && q.codigos.some(c => c.cod === l.cod));
    if (!p) { sinProd.push(l); return; }
    if (!porProd.has(p)) porProd.set(p, []); porProd.get(p).push(l);
  });
  const suma = (xs, k) => xs.reduce((a, l) => a + (+l[k] || 0), 0);
  P.forEach(p => {
    if (!clases.has(p.clase.toUpperCase())) return;
    const ls = porProd.get(p) || [], corte = p.inv && p.inv.fecha;
    const tr = ls.filter(l => l.cuentaInventario && l.pz > 0 && !(corte && l.fechaLlegada && l.fechaLlegada <= corte));
    const pg = ls.filter(l => l.programado);
    p.transito = tr.length ? { pz: suma(tr, 'pz'), cajas: suma(tr, 'cajas'), ordenes: tr.map(l => Object.assign({}, l, { motivo: `en tránsito: llega después del corte del ${fFecha(corte)} (${l.fechaLlegadaFuente} ${fFecha(l.fechaLlegada)})` })) } : null;
    p.pedidosProgramados = pg.length ? { pz: suma(pg, 'pzPedidas'), cajas: suma(pg, 'cajasPedidas'), ordenes: pg.map(l => Object.assign({}, l, { cajas: l.cajasPedidas, pz: l.pzPedidas })) } : null;
    if (p.inv) { const ip = invPartes(p), t = p.transito ? p.transito.pz : 0; Object.assign(p.inv, { pzDistribuidor: ip.dist, pzTransito: t, pzTotal: ip.dist + t, pz: ip.dist + t }); }
  });
  const dip = D.diasInventarioPz;
  const upd = (o, ps) => {
    if (!o) return;
    const t = ps.reduce((a, p) => a + (p.inv ? +p.inv.pzTransito || 0 : 0), 0), d = o.invPzDistribuidor ?? o.pzDistribuidor ?? ((+o.invPz || 0) - (+o.pzTransito || 0));
    Object.assign(o, { invPzDistribuidor: d, pzDistribuidor: d, invPzTransito: t, pzTransito: t, invPz: d + t });
    if (o.ventaDiariaPz > 0) Object.assign(o, { dias: Math.round((d + t) / o.ventaDiariaPz), diasTransito: Math.round(t / o.ventaDiariaPz) });
  };
  if (dip) { Object.entries(dip.porClase || {}).forEach(([cl, o]) => upd(o, P.filter(p => p.clase === cl))); upd(dip.total, P); }
  D.ordenesVivo = { actualizado: x.actualizado, por: x.actualizadoPor, lineas: x.lineas.length, sinProducto: sinProd };
  return true;
}
function invTot(p) { const x = invPartes(p); return x ? x.tot : 0; }
function conTransito(p) { const x = invPartes(p); return !!x && x.tr > 0; }
/* 0.5.0 · pedidos programados (productos[].pedidosProgramados; regla en pedidosProgramados.regla / reglasInventario.pedidosProgramados):
   se muestran aparte y NO suman al inventario ni a los días mientras su estado no cuente como inventario */
function progDe(p) { const x = p && p.pedidosProgramados; return x ? { pz: +x.pz || 0, cajas: +x.cajas || 0, ordenes: Array.isArray(x.ordenes) ? x.ordenes : [] } : null; }
/* 0.6.0 · venta en la moneda local del distribuidor: ventaLocal por clase {moneda, meses, total12, total3, total3ly, var3}
   (también se acepta ventaLocal.porClase[clase] o distribuidores[clase].ventaLocal). Sin el campo no se muestra nada. */
function ventaLocalDe(cl) { const v = D.ventaLocal, x = v ? (v.porClase ? v.porClase[cl] : v[cl]) : null, y = x || (D.distribuidores[cl] || {}).ventaLocal; return y && y.moneda && !/^(MIXTA|SIN MONEDA)$/.test(y.moneda) && ok(y.total3) ? y : null; }      // MIXTA / SIN MONEDA no traen totales
const SIMB_MON = { CRC: '₡', USD: 'US$' };      // INTEGRACION 8-dic (§3.3): "₡", nunca "CRC"
const fMon = (v, mon) => ok(v) ? (SIMB_MON[mon] ? SIMB_MON[mon] + fCx(v) : mon + ' ' + fCx(v)) : '—';
/* variación de 3 meses en moneda local: si alguno de los 3 meses no tiene reporte (mesesSinDato), no se muestra el % (sería engañoso) */
function var3Local(vl) {
  const sin = (vl.mesesSinDato || []).filter(m => MH.slice(-3).includes(m)).sort();
  if (sin.length) return 'sin reporte en ' + (sin.length > 1 ? ml(sin[0]).split(' ')[0] + '–' + ml(sin[sin.length - 1]) : ml(sin[0]));
  return ok(vl.var3) ? flecha(vl.var3) + fP(vl.var3) : '';
}
function diasTxt(n) { return fN(n) + (Math.round(n) === 1 ? ' día' : ' días'); }      // singular y plural
const PROG_KAM = 'Pedidos programados: todavía no salieron; no se suman a tus días de inventario hasta que se embarquen.';      // frase para el KAM; la regla completa, solo BI
function reglaProgramados() { const x = D.pedidosProgramados || {}, ri = D.reglasInventario || {}; return x.regla || ri.pedidosProgramados || ''; }
function reglaTransito() { const t = D.transito || {}, e = D.exportacion || {}, ri = D.reglasInventario || {}; return ri.transito || t.regla || t.reglaTransito || e.reglaTransito || D.reglaTransito || ''; }
/* una orden en tránsito con los nombres del contrato (T_ORDENES_TRANSITO de CONTRATO_EXPORTACION.md) o en camelCase */
const normOrden = o => ({ orden: o.orden || o.ORDEN || o.numero || o.id || '', cod: String(o.cod || o.codigo || o['COD. PRODUCTO'] || o.codProducto || '').trim(), clase: o.clase || o.CLASE || '',
  mes: String(o.mes || o.mesEmbarque || o.MES_EMBARQUE || '').slice(0, 7), eta: o.fechaLlegada || o.eta || o.ETA || o.fechaEta || '', cajas: +(o.cajas ?? o.CAJAS) || 0, piezas: +(o.piezas ?? o.pz ?? o.PIEZAS) || 0,
  unidades: +o.unidades || 0, estado: o.estado || o.ESTADO || '', m3: +(o.m3 ?? o.M3) || 0, cuenta: o.cuentaInventario, motivo: o.motivo || '' });
const ordPz = (o, p) => { const n = normOrden(o); return n.piezas || (n.unidades || n.cajas) * (((p.codigos.find(c => c.cod === n.cod) || p.princ || {}).pzPorU) || 1); };
const ordEta = o => { const n = normOrden(o); return n.eta || n.mes || ''; };
const fmtEta = v => { const t = String(v || ''); return !t ? '—' : t.length > 7 ? fFecha(t) : ml(t); };      // rediseño 8-dic (INTEGRACION): fechas "2 dic 26"
const ordId = o => normOrden(o).orden;
function tablaOrdenes(p, prog) {
  const os = prog ? (progDe(p) || {}).ordenes || [] : (invPartes(p) || {}).ordenes || []; if (!os.length) return '';
  const tit = prog ? 'Pedidos programados (no suman al inventario)' : 'Órdenes en tránsito';
  return `<div class="tw" role="region" tabindex="0" aria-label="${tit}"><table class="tbl"><caption style="padding:8px 10px">${tit}</caption><thead><tr><th class="l">Orden</th><th class="l">Código</th><th class="l">Llegada estimada</th><th>Piezas</th><th class="l">Estado</th></tr></thead><tbody>${os.map(o => `<tr><td class="l">${esc(ordId(o) || '—')}</td><td class="l">${esc(normOrden(o).cod || p.principal)}</td><td class="l">${esc(fmtEta(ordEta(o)))}</td><td>${fN(ordPz(o, p))}</td><td class="l" style="white-space:normal">${esc(normOrden(o).estado || 'en tránsito')}${normOrden(o).motivo ? `<small class="muted" style="display:block">${esc(normOrden(o).motivo)}</small>` : ''}</td></tr>`).join('')}</tbody></table></div>`;
}

const LINES = {}, PID = {};
P.forEach(p => {
  PID[p.id] = p;
  p.codigos.forEach(c => { c.id = p.clase + '__' + c.cod; LINES[c.id] = { p, c }; });
  p.cap = p.codigos.filter(c => c.captura);
  p.princ = p.codigos.find(c => c.cod === p.principal) || p.codigos[0];
  if (p.inv && !(invTot(p) > 0) && !p.inv.fecha && !(+p.inv.pzTransito > 0)) p.inv = null;      // QA B1: inventario en 0 sin fecha de corte = sin reporte de inventario (no es riesgo de quiebre)
  p.txt = (p.nombre + ' ' + p.grupo + ' ' + p.cat + ' ' + p.codigos.map(c => c.cod + ' ' + c.desc + ' ' + (c.descBrinova || '')).join(' ') + (p.caja ? ' ' + p.caja.cod + ' ' + (p.caja.desc || '') : '')).toLowerCase();      // 090-CAJAS: también la descripción del sell in y la caja
});
/* ---------- 0.9.18 (7-dic-2026, revisión de Francisco: "cuando falta el reporte de un mes, la web lo toma como 0") ----------
   La venta de 3 meses de cada producto (lista, detalle, flechas, filtro "Venta cayendo", orden, categorías y filas agrupadas) compara solo meses
   completos de SU clase, con el mismo criterio que los días de inventario (k83): sin los meses de mesesIncompletos o mesesIncompletosDetalle, ni
   los posteriores a distribuidores[cl].ultimoMes, y sin los meses cuyo mismo mes del año anterior esté incompleto. En "Todos" cada producto usa
   los de su clase. Sin meses incompletos, p.d3 y p.d3ly quedan como los manda el generador. La tarjeta "Venta real" sigue con los 3 meses del
   calendario y su aviso (p.d3Cal, p.d3lyCal en resumen()). El aviso "hace N meses que no vende" no cuenta los meses sin reporte (avisosCaptura). */
function mesInc(cl, m) { const d = D.distribuidores[cl] || {}; return (INCOMP[cl] || []).includes(m) || !!(((D.mesesIncompletosDetalle || {})[cl] || {})[m]) || (!!d.ultimoMes && m > d.ultimoMes); }
const mesComp = (cl, m) => !mesInc(cl, m) && !mesInc(cl, addM(m, -12));
const _M3C = {};
function meses3c(cl) { return _M3C[cl] || (_M3C[cl] = MH.filter(m => mesComp(cl, m)).slice(-3)); }
const falta3 = cl => MH.slice(-3).filter(m => !mesComp(cl, m));      // de los 3 últimos meses, los que la clase no tiene completos (este año o el anterior)
const faltaTxt = cl => falta3(cl).filter(m => mesInc(cl, m)).map(ml).join(', ') || falta3(cl).map(m => ml(addM(m, -12))).join(', ');
function d3Nota(p) { return falta3(p.clase).length ? `${rango(meses3c(p.clase))}: falta el reporte de ${faltaTxt(p.clase)}` : ''; }
P.forEach(p => {
  p.d3Cal = p.d3; p.d3lyCal = p.d3ly;
  if (!falta3(p.clase).length) return;
  const ms = meses3c(p.clase), r = p.real || {};
  p.d3 = ms.reduce((a, m) => a + (+r[m] || 0), 0); p.d3ly = ms.reduce((a, m) => a + (+r[addM(m, -12)] || 0), 0);
});

/* ---------- 0.4.0: texto técnico (maestros, joins, archivos, campos) solo para BI ----------
   .solo-bi se ve solo con body.admin (lo pone portal.js a quien ve varias carpetas) y sin body.como-kam (botón "Ver como KAM" o ?comoKam). */
const BI = h => h ? `<span class="solo-bi">${h}</span>` : '';
const BI_DET = (h, t = 'Ver detalle técnico') => h ? `<details class="solo-bi tecbox"><summary>${t} <span class="pill">BI</span></summary><div>${h}</div></details>` : '';
try { if (new URLSearchParams(location.search).has('comoKam')) document.body.classList.add('como-kam'); } catch (e) { }

/* ---------- 100-LANZ (30-nov, ESPEC_UI_INNOVACION.md): productos nuevos y de innovación ----------
   Campos opcionales de datos.json: productos[].esNuevo, esInnovacion, mesesHistoria, primerMesVenta, primerMesSellIn, fuenteEstimado
   ('algoritmo' | 'analogo' | 'kam' | 'sin_dato'), porQueEstimado, estimadoAlgoritmo, lanzamiento {vigente, tipo, mes, analogo, volumenMesPz,
   ventaDiariaPz, ...}; raíz: lanzamientos. Regla: un producto nuevo no es un producto con problemas (sin Exceso, Compra sin vender, Dato a
   revisar ni Compra pocas veces mientras esNuevo). Sin los campos, fuenteEst = 'algoritmo' y esNuevo = false: todo como antes. */
const LZ = D.lanzamientos || null;
const fuenteEst = p => (p && p.fuenteEstimado) || 'algoritmo';
const lzVig = p => !!(p && p.lanzamiento && p.lanzamiento.vigente);
const lzVol = p => !!(p && p.lanzamiento && +p.lanzamiento.volumenMesPz > 0);
const sinEst = p => fuenteEst(p) === 'sin_dato';
const kamSinVol = p => fuenteEst(p) === 'kam' && !lzVol(p);
const estLanz = p => fuenteEst(p) === 'analogo' || (fuenteEst(p) === 'kam' && lzVol(p));      // estimado propio de lanzamiento
const puedeCopiarEst = p => !sinEst(p) && !kamSinVol(p);      // sin estimado (o el estimado es tu forecast): copiarlo borraría tu número
const lzVd = p => p && p.esNuevo && p.lanzamiento && +p.lanzamiento.ventaDiariaPz > 0 ? +p.lanzamiento.ventaDiariaPz : null;
const pillNuevo = p => p && p.esNuevo ? `<span class="pill acc ux-nuevo" title="${esc(p.porQueEstimado || 'Producto nuevo: todavía no tiene historia suficiente')}">${lzVig(p) ? 'Nuevo · lanzamiento' : 'Nuevo'}</span>` : '';
const pillInnov = p => p && p.esInnovacion ? '<span class="pill" title="Marcado como innovación en el catálogo de Brinova">Innovación</span>' : '';
function lzNombreEst(p) {      // nombre de la serie "pronóstico estimado" de UN producto
  const f = fuenteEst(p), a = p.lanzamiento && p.lanzamiento.analogo;
  if (f === 'analogo') return 'Estimado de lanzamiento (análogo' + (a && a.nombre ? ' ' + a.nombre : '') + ')';
  if (f === 'kam') return lzVol(p) ? 'Estimado de lanzamiento (volumen)' : 'Estimado de lanzamiento (tu forecast)';
  if (f === 'sin_dato') return 'Sin estimado: producto nuevo';
  return 'Pronóstico estimado (algoritmo)';
}
/* días de inventario de un producto nuevo: con la venta diaria del lanzamiento si la hay; si no, no se calculan (el promedio incluiría meses
   antes del lanzamiento) y nunca se marca quiebre, sobrestock ni exceso */
const estInvP = p => p && p.esNuevo ? (dias(p) == null ? null : ['', 'con la venta estimada de lanzamiento']) : estInv(dias(p), p.clase);
const lanzPreg = p => p && p.esNuevo ? `Producto nuevo en ${p.clase}: ¿es un lanzamiento? Pídele a BI que lo registre como lanzamiento, con un producto análogo, para tener estimado.` : '';

/* ---------- origen de la demanda por cliente ---------- */
const TIPO = {
  'sell through': { c: 'Sell through', d: 'venta del distribuidor a sus clientes (su reporte)' },
  'sell out': { c: 'Sell out', d: 'venta de las tiendas al consumidor (escáner de la cadena)' },
  'sell in directo': { c: 'Sell in directo', d: 'facturación directa de Brinova al cliente' },
  'mixto': { c: 'Mixto', d: 'más de una fuente' },
};
const tipoDe = c => (D.distribuidores[c] || {}).tipo || 'sell in directo';
/* mezcla de fuentes de un cliente: v2 trae distribuidores[c].origen [{tipo, pz12, pct}] y .mixto; PANAMA = sell through FEDURO + sell in directo XTRA */
function mezclaDe(c) {
  const d = D.distribuidores[c] || {};
  if (d.mixto && Array.isArray(d.origen) && d.origen.length > 1) { const o = {}; d.origen.forEach(x => { o[x.tipo] = x.pct; }); return o; }
  return null;
}
function fuenteTxt(c) {
  const mz = mezclaDe(c);
  if (mz) return Object.entries(mz).sort((a, b) => b[1] - a[1]).map(([t, v]) => (TIPO[t] ? TIPO[t].c : t) + (ok(v) ? ' ' + nf.format(v * 100) + ' %' : '')).join(' + ');
  if (c === 'PANAMA') return TIPO[tipoDe(c)].c + ' + sell in directo (XTRA)';
  return (TIPO[tipoDe(c)] || TIPO['sell in directo']).c;
}
/* 0.7.1 · fuente de la demanda de UN producto: productos[].origenPz {tipo: piezas 12 meses} (p. ej. LIKE de PANAMA = solo sell in directo);
   sin origenPz se usa la del distribuidor. Devuelve {tipo: participación 0–1}. */
function origenProd(p) {
  const og = p && p.origenPz, tot = og ? Object.values(og).reduce((a, b) => a + (b > 0 ? b : 0), 0) : 0;
  if (tot > 0) { const o = {}; Object.entries(og).forEach(([t, v]) => { if (v > 0) o[t] = v / tot; }); return o; }
  return mezclaDe(p.clase) || { [tipoDe(p.clase)]: 1 };
}
function fuenteProd(p) {
  const ts = Object.entries(origenProd(p)).filter(([, v]) => v >= 0.005).sort((a, b) => b[1] - a[1]), nom = t => (TIPO[t] || { c: t }).c;
  if (ts.length <= 1) return nom(ts.length ? ts[0][0] : tipoDe(p.clase));
  return ts.map(([t, v]) => nom(t) + ' ' + nf.format(Math.round(v * 100)) + ' %').join(' + ');
}
/* producto que en un distribuidor de sell through se vende solo por facturación directa (LIKE de Xtra en PANAMA) */
const soloDirecto = p => { const o = origenProd(p), k = Object.keys(o); return k.length === 1 && k[0] === 'sell in directo' && tipoDe(p.clase) !== 'sell in directo'; };
function fuenteLargaProd(p) {
  if (!soloDirecto(p)) return fuenteLarga(p.clase);
  return `Facturación directa de Brinova${p.clase === 'PANAMA' ? ' a Supermercados Xtra (marca LIKE)' : ''} (sell in directo): este producto no viene en el reporte de ventas del distribuidor, así que su demanda es lo que Brinova facturó`;
}
function fuenteLarga(c) {
  const d = D.distribuidores[c] || {}, t = tipoDe(c), fu = (d.fuente || []).filter(x => x && x !== c);
  let s = t === 'sell through' ? `Reporte de ventas de ${esc(fu.length ? fu.join('/') + ' (' + c + ')' : c)} a sus clientes (sell through), convertido a piezas Brinova${BI(' (MAESTRO_PRODUCTOS · UNIDAD ESTANDAR; T_UNIDAD_REPORTE si reporta cajas)')}`
    : t === 'sell out' ? `Escáner de las tiendas de ${esc(c)} (sell out), convertido a piezas Brinova`
    : `Facturación directa de Brinova a ${esc(c)} (sell in directo): aquí la demanda es lo que Brinova facturó, así que la razón contra el sell in siempre da 1`;
  if (mezclaDe(c) || (c === 'PANAMA' && !d.origen)) s += '. Además se suma lo que Brinova le factura directo a Supermercados Xtra (marca LIKE), que no pasa por FEDURO' + (mezclaDe(c) ? ' (' + esc(fuenteTxt(c)) + ' de las piezas de 12 meses)' : '');
  if (d.linaje) {      // 0.4.0: linaje (archivos, maestros, factores) solo en la vista de BI
    const lj = d.linaje; let x = '';
    if (lj.reporta && lj.reporta.length) x += '. Reporta: ' + esc(lj.reporta.join(' · '));
    if (lj.conversion && lj.conversion.length) x += '. Conversión a piezas: ' + esc(lj.conversion.join(' · '));
    if (lj.unidadReporte && lj.unidadReporte.length) x += '. Unidad del reporte: ' + esc(lj.unidadReporte.join(' · '));
    s += BI(x);
  }
  return s;
}

/* ---------- estado ---------- */
const S = { dist: 'TODOS', vista: 'tendencia', unidad: 'form', q: '', cat: '', orden: 'valor', chip: 'todos', lim: 60, q2: '', chip2: 'todos', capLim: 25, capVista: 'abiertos', abierto: null, desde: '2025-01', foco: null, catAbierta: {}, limCat: {}, catClave: null };
let remote = {}, local = {}, uid = null, db = null, userCap = null, envio = null;
const LS = 'portal-' + CID;
try { const g = JSON.parse(localStorage.getItem(LS) || 'null'); if (g && g.unidad) S.unidad = g.unidad; } catch (e) { }
/* 070-GRAFICO · filtro del gráfico "Tendencia del mix" (estado global: lo pueden leer las tarjetas y cualquier vista)
   S.prod     = grupo del producto elegido (productos[].grupo; se muestra productos[].nombre, el nombre Brinova) o null = todo el mix
   S.prodDist = 'TODOS' o una clase: alcance del producto cuando el filtro de distribuidor de arriba está en "Todos"
   selGraf()  = productos que suma el gráfico y las tarjetas superiores: el mix del distribuidor o el producto elegido (uno o todos sus distribuidores)
   S.ocultas  = series apagadas en los gráficos de tendencia (claves de seriesDe: si, real, kp, alg, kam); se recuerda en localStorage
   S.agrupar  = (sin uso desde la 0.10.6: "Productos del mix" se retiró; la suma por producto está en el detalle › Ver más y Capturar › Mostrar › Juntar)
   S.capProd  = id del producto que se está capturando (gráfico compacto de la pestaña Capturar) */
Object.assign(S, { prod: null, prodDist: 'TODOS', ocultas: [], agrupar: false, gpAbierto: {}, capProd: null, cgOculto: false });
const LS_GRAF = 'portal-graf';
try { const g = JSON.parse(localStorage.getItem(LS_GRAF) || 'null'); if (g) { if (Array.isArray(g.ocultas)) S.ocultas = g.ocultas.filter(k => typeof k === 'string'); S.agrupar = !!g.agrupar; S.cgOculto = !!g.cgOculto; } if (!g || typeof g.cgOculto !== 'boolean') S.cgOculto = matchMedia('(max-width:760px)').matches; } catch (e) { }      // 094: sin preferencia, el gráfico de Capturar arranca plegado en el celular
function guardarGraf() { try { localStorage.setItem(LS_GRAF, JSON.stringify({ ocultas: S.ocultas, agrupar: S.agrupar, cgOculto: S.cgOculto })); } catch (e) { } }
const prodAlcance = () => S.dist !== 'TODOS' ? S.dist : (S.prodDist || 'TODOS');

/* ---------- valores efectivos ---------- */
const vig = (c, m) => (c.kam && c.kam[m] != null) ? c.kam[m] : null;          // forecast vigente: tu formulario (mes en curso = oficial en v2)
function kamU(c, m) {
  if (MK.includes(m)) {                                                         // solo los meses de captura toman lo editado; el resto es el vigente
    const l = local[c.id]; if (l && l.meses && l.meses[m] != null) return l.meses[m];
    if (l && l.quitar && l.quitar[m]) return vig(c, m) || 0;                  // 0.10.13: «Volver a mi formulario» quitó tu número guardado (se borra al Guardar)
    const r = remote[c.id]; if (r && r.meses && r.meses[m] != null) return r.meses[m];
  }
  return vig(c, m) || 0;
}
const editado = (c, m) => MK.includes(m) && kamU(c, m) !== (vig(c, m) || 0);
const precioU = (p, c) => c.precio != null ? c.precio : (p.precioPz != null && c.pzPorU ? p.precioPz * c.pzPorU : null);
const kamPz = (p, m) => p.codigos.reduce((a, c) => a + kamU(c, m) * (c.pzPorU || 0), 0);
const kamVal = (p, m) => p.codigos.reduce((a, c) => { const pr = precioU(p, c); return a + (pr ? kamU(c, m) * pr : 0); }, 0);
const kamPzM = (p, ms) => ms.reduce((a, m) => a + kamPz(p, m), 0);
const kamValM = (p, ms) => ms.reduce((a, m) => a + kamVal(p, m), 0);
const pv = (p, pz) => p.precioPz != null ? (pz || 0) * p.precioPz : 0;
const algPz = (p, ms) => sum(p.alg, ms);
const algPz6 = p => algPz(p, MK);                                                // nombre histórico: ahora suma la ventana real (MK)
const kamPz6 = p => kamPzM(p, MK);
/* 0.9.16 (agente K, 3-dic-2026): un mes de captura sin formulario (calendario.mesesSinFormulario, hoy may-27) todavía no tiene tu forecast: su 0
   no es un número tuyo. Mientras no captures nada en ese mes, el producto queda "sin forecast todavía" ahí: sin punto en 0 en el gráfico y fuera de
   las comparaciones contra el pronóstico estimado y del estado del pedido sugerido. Si capturas algo en ese mes (aunque sea 0), cuenta. */
const MSF = ((CAL && CAL.mesesSinFormulario) || []).filter(m => MK.includes(m));
function capExpl(c, m) { const l = local[c.id], r = remote[c.id]; return !!((l && l.meses && l.meses[m] != null) || (!(l && l.quitar && l.quitar[m]) && r && r.meses && r.meses[m] != null)); }      // 0.10.13: local.quitar[m] = sin número tuyo aunque esté guardado
function sinFcst(p, m) { return MSF.includes(m) && !!p && !p.codigos.some(c => capExpl(c, m) || (vig(c, m) || 0) > 0); }
function mkCon(p) { return MSF.length ? MK.filter(m => !sinFcst(p, m)) : MK; }      // meses de captura con tu forecast
const algCmp = p => algPz(p, mkCon(p));      // pronóstico estimado de los mismos meses (para comparar contra tu forecast)
function msSinFcst(sel) { return MSF.filter(m => sel.length > 0 && sel.every(p => sinFcst(p, m))); }      // meses sin forecast en toda la selección
const tend = p => p.d3ly > 0 ? p.d3 / p.d3ly - 1 : null;
/* 083-DIAS (25-nov, decisiones del usuario; misma regla que generar_portal_kam.py › base_doh). Ventana de venta de los días, POR PRODUCTO:
   - venta = la que corresponde al inventario reportado: productos[].inv.ventaPz (sell through del distribuidor) si viene; si no, .real;
   - meses = los 3 últimos meses completos de la clase (sin mesesIncompletos) que terminan en el último mes cerrado o, si el corte de
     inventario es anterior (dato viejo), en el mes del corte; si alguno de esos 3 meses tiene venta 0, los 6 últimos completos;
   - sin venta en esos 6 meses: no hay días ("sin venta en 6 meses"). La página recalcula con esto; inv.doh del generador es referencia. */
function k83Fin(cl) { const f = fechaInv(cl), fin = MH[MH.length - 1], fm = f ? String(f).slice(0, 7) : null; return fm && fm < fin ? fm : fin; }
function k83Meses(cl, n) { const inc = INCOMP[cl] || [], fin = k83Fin(cl); return MH.filter(m => m <= fin && !inc.includes(m)).slice(-n); }
const _MDOH = {};
function mesesDoh(cl) { return _MDOH[cl] || (_MDOH[cl] = k83Meses(cl, 3)); }      // ventana base de la clase (3 meses)
function baseDoh(p) {
  if (p._k83) return p._k83;
  const s = (p.inv && p.inv.ventaPz) || p.real || {}, m3 = mesesDoh(p.clase);
  if (m3.length === 3 && m3.every(m => (+s[m] || 0) > 0)) return (p._k83 = { meses: m3, n: 3, venta: sum(s, m3) });
  const m6 = k83Meses(p.clase, 6), v6 = sum(s, m6);
  return (p._k83 = { meses: m6, n: 6, venta: v6 > 0 ? v6 : 0, sinVenta: !(v6 > 0), motivo: 'mes sin venta' });
}
const ventaDoh = p => baseDoh(p).venta;
const diasDoh = p => baseDoh(p).meses.length * 30.4;
const dias = p => { if (!p.inv || invTot(p) < 0) return null; if (p.esNuevo) { const vd = lzVd(p); return vd ? Math.round(invTot(p) / vd) : null; }      // 100-LANZ
  const v = ventaDoh(p); return v > 0 ? Math.round(invTot(p) / (v / diasDoh(p))) : null; };      // 0.5.0: incluye el tránsito que cuenta
/* 083-DIAS: la ventana en una línea, y el texto cuando no hay días */
function k83Ventana(p) {
  const b = baseDoh(p), r = rango(b.meses), viejo = invViejo(p.clase) ? ', que terminan en el mes del corte de inventario' : '';
  if (b.sinVenta) return `Sin venta en ${b.meses.length} meses (${r}${viejo}): no se pueden calcular días.`;
  return `Venta usada: ${r} (${b.meses.length} meses${b.n === 6 ? ', porque en los últimos 3 hubo un mes sin venta' : ''}${viejo}).`;
}
const k83SinDias = p => p.esNuevo && invTot(p) >= 0 ? 'llenado del canal: sin venta suficiente para calcular días' : invTot(p) < 0 ? 'inventario negativo en el reporte' : baseDoh(p).sinVenta ? 'sin venta en 6 meses' : 'sin venta reciente';
/* 0.8.3: el reporte trae existencia negativa (INDAVIGO): no se calculan días ni se marca riesgo de quiebre */
const k83NegTxt = p => invTot(p) < 0 ? `El reporte de ${esc(p.clase)} trae inventario negativo (${fN(invTot(p))} pz): no se pueden calcular días; conviene confirmarlo con el distribuidor.` : null;
/* 083-DIAS: producto que se vende directo (productos[].sinInventario, p. ej. LIKE de Xtra en PANAMA): no tiene inventario del distribuidor */
const k83SinInvTxt = p => p.sinInventario ? 'Este producto se vende directo (sell in de Brinova), no por el distribuidor: no tiene inventario del distribuidor ni días.' : null;
/* 083-DIAS: cantidades de inventario en la unidad del producto: "≈119,6" si la división no es exacta (antes "120") */
const k83Cant = v => !ok(v) ? '—' : Math.abs(v - Math.round(v)) < 1e-6 ? fN(v) : '≈' + nf1.format(v);
/* 083-DIAS: "El reporte de CODISA dice 23 días (DOH Unidades 3 Meses)". Solo si el generador lo marcó como días del propio distribuidor
   (inv.dohFuenteDe, de MAESTROS_DISTRIBUIDORES.xlsx › T_INVENTARIO_DIAS_FUENTE) y el valor es positivo. Datos viejos sin ese campo: no se muestra. */
function k83Reporte(i) {
  const x = i && i.dohFuenteDe; if (!x || !ok(i.dohFuente) || !(i.dohFuente > 0)) return '';
  const meses = /MES/i.test(x.unidad || '');
  return `El reporte de ${esc(x.distribuidor)} dice ${diasTxt(i.dohFuente)}${x.columna ? ' (' + esc(x.columna) + (meses ? ', en meses × 30' : '') + ')' : ''}.`;
}
/* 083-DIAS: ventana de una selección en una línea (diálogo de los días de la clase) */
function k83VentanaSel(st) {
  const n6 = st.filter(p => baseDoh(p).n === 6 && !baseDoh(p).sinVenta).length, n0 = st.filter(p => baseDoh(p).sinVenta).length, n3 = st.length - n6 - n0;
  const cls = [...new Set(st.map(p => p.clase))], r3 = cls.length === 1 ? ' (' + rango(mesesDoh(cls[0])) + ')' : '';
  return `Ventana: últimos 3 meses completos${r3} en ${n3} ${n3 === 1 ? 'producto' : 'productos'}` + (n6 ? `; 6 meses en ${n6} con un mes sin venta` : '') + (n0 ? `; ${n0} sin venta en 6 meses (cuentan su inventario, no su venta)` : '') + '.';
}
/* foto vieja: el último corte es anterior al mes de datos → se muestra "corte dd/mm/aaaa · dato viejo", sin marca de riesgo ni sobrestock */
/* QA 0.4.0: un corte anterior al primer día del mes de datos (calendario.corte) ya es viejo; no es un umbral de días */
const MES_DATOS = (CAL && CAL.corte) || D.corte;
const fechaVieja = f => !!f && String(f).slice(0, 10) < MES_DATOS + '-01';
const fechaInv = cl => cl && (D.distribuidores[cl] || {}).invFecha;
/* 0.9.19 (7-dic-2026): el día real de la foto del inventario (cluster › FECHA_FOTO) va aparte del cierre del mes. invFecha sigue siendo el mes
   de la serie (días, gráficos, comparaciones, dato viejo); el pedido sugerido usa la foto. distribuidores[cl].invFechaFoto y productos[].inv
   .fechaFoto; sin el campo, nada cambia. El mismo texto en las 4 webs: " (foto real del 07/12/2026)", solo si la foto no es del día del cierre.
   Las cadenas no lo traen: su inventario ya tiene su día real (foto semanal). */
const fotoInv = cl => (cl && (D.distribuidores[cl] || {}).invFechaFoto) || null;
/* 0.10.12 (9-dic, pedido de la usuaria): el inventario se rotula con el día REAL de la foto (p. ej. INTERMARCA 7 dic 26), no con el cierre del
   mes de la serie (30 nov 26) seguido de "(foto real del …)". fInv(cl, f) = esa fecha ya formateada; las cuentas siguen con invFecha. */
function fInv(cl, f) { const fo = fotoInv(cl), c = f || fechaInv(cl); return fFecha(fo && c && String(fo).slice(0, 10) !== String(c).slice(0, 10) ? fo : c); }
function fotoTxt(cl, f) { const fo = fotoInv(cl), c = f || fechaInv(cl); return fo && c && String(fo).slice(0, 10) !== String(c).slice(0, 10) ? ` (foto real del ${fFecha(fo)})` : ''; }
function invViejo(cl) { return fechaVieja(fechaInv(cl)); }
const viejoTxt = f => 'corte ' + fFecha(f) + ' · dato viejo';
/* 099-MODERNO: cadenas (sell out) con inventario de sus tiendas (foto semanal del escáner). inv.tiendas, inv.tiendasEnCero, inv.pzCedi.
   0.9.18 (7-dic-2026, decisión del usuario): el CEDI puede sumar al inventario. Lo dice el dato, no la página: distribuidores[cl].linaje.inventario
   .incluyeCedi (REGLAS_INVENTARIO_MODERNO › INCLUIR_CEDI_EN_TOTAL). Con SI, inv.pz ya es tiendas + CEDI (días, barrita y pedido sugerido incluidos)
   y el desglose va en inv.pzTiendas e inv.pzCedi. Sin el campo o con NO, el CEDI va aparte, como antes. */
const esTiendas = cl => tipoDe(cl) === 'sell out' && !!fechaInv(cl);
const cediSuma = cl => esTiendas(cl) && !!((((D.distribuidores[cl] || {}).linaje || {}).inventario || {}).incluyeCedi);
const hayCedi = cl => P.some(p => p.clase === cl && p.inv && p.inv.pzCedi > 0);
const invTiendasPz = p => { const i = p.inv || {}; return i.pzTiendas != null ? +i.pzTiendas : (+i.pz || 0) - (cediSuma(p.clase) ? (+i.pzCedi || 0) : 0); };
const invTit = cls => cls.length && cls.every(esTiendas) ? (cls.every(cediSuma) ? 'Inventario de la cadena' : 'Inventario en tiendas') : 'Inventario del distribuidor';
const sinInvSellOut = cl => esTiendas(cl) ? 'La cadena no reporta inventario de este producto en sus tiendas.' : 'La cadena no envía inventario a BI.';
/* una línea: qué es el inventario de las cadenas de la selección ('' sin cadenas con tiendas) */
function invCadTxt(cls) {
  const cs = cls.filter(esTiendas); if (!cs.length) return '';
  if (!cs.every(cediSuma)) return 'En las cadenas el inventario es el de sus tiendas (foto semanal); lo que está en el CEDI de la cadena no suma.';
  const sin = cs.filter(c => !hayCedi(c));
  return `Inventario de la cadena = sus tiendas (foto semanal) + su CEDI${sin.length ? `; ${sin.join(', ')} no ${sin.length === 1 ? 'reporta' : 'reportan'} CEDI` : ''}.`;
}
function tiendasTxt(p) {
  const i = p.inv; if (!i || i.tiendas == null) return '';
  const f = fac(p), c = !i.pzCedi ? '' : cediSuma(p.clase) ? ` · de ese inventario, ${k83Cant(invTiendasPz(p) / f)} ${uNom(p)} están en las tiendas y ${k83Cant(i.pzCedi / f)} en el CEDI de ${p.clase}`
    : ` · en el CEDI de ${p.clase} hay ${k83Cant(i.pzCedi / f)} ${uNom(p)} más (aparte: no suma a los días)`;
  return (i.tiendasEnCero ? `${fN(i.tiendasEnCero)} de ${fN(i.tiendas)} tiendas en cero` : `con stock en las ${fN(i.tiendas)} tiendas que lo manejan`) + c;
}
function dif(p) { const a = algCmp(p), k = kamPz6(p); if (a <= 0) return null; return k / a - 1; }      // 0.9.16: sin los meses sin forecast todavía
const fac = p => S.unidad === 'pz' ? 1 : (p.uPz || 1);
function plural(pres) { const pr = String(pres || 'caja').toLowerCase(); return ({ caja: 'cajas', unidad: 'unidades', pack: 'packs', 'pack oferta': 'packs', bulto: 'bultos', 'bulto/caja': 'cajas', display: 'displays', kg: 'kg' })[pr] || pr; }
/* 0.4.0: presentación en palabras simples. BULTO/CAJA → caja; UNIDAD que trae varias piezas y T_SKU dice "Pack oferta" → pack; si no, TIPO del formulario o T_SKU */
function presDe(c) {
  if (!c) return '';
  const t = String(c.tipo || '').toLowerCase(), pr = String(c.pres || '').toLowerCase();
  if (t === 'bulto/caja') return 'caja';
  if (t === 'unidad' && c.pzPorU > 1 && pr.startsWith('pack')) return 'pack';
  if (String(c.tipo || c.pres || '').toLowerCase() === 'unidad' && c.pzPorU > 1) return 'caja';      // rediseño 8-dic (§3.3, INTEGRACION): "cajas de N pz", nunca "unidades de N pz"
  return c.tipo || c.pres || '';
}
const presTxt = c => { const t = String(presDe(c) || 'unidad').toLowerCase(); return t.charAt(0).toUpperCase() + t.slice(1); };   // presentación: la del formulario (TIPO) o la de T_SKU
function uNom(p) {
  if (S.unidad === 'pz') return 'piezas';
  if (!p.uPz || p.uPz === 1) return 'piezas';
  return plural(presDe(p.princ)) + ' de ' + fN(p.uPz) + ' pz';
}
/* etiqueta de unidad del producto: "cajas de 12 pz" (empaque, con fondo) contra "piezas" (borde): que no se confundan */
const esEmpaque = p => S.unidad !== 'pz' && p.uPz > 1;
const cNom = c => presTxt(c) + (c.pzPorU > 1 ? ' de ' + fN(c.pzPorU) + ' pz' : (c.pzPorU === 1 ? ' (1 pz)' : ' (sin factor de piezas)'));
/* 0.4.1 (pedido del usuario): primero el nombre de Brinova y debajo cómo lo llama el distribuidor (o la cadena).
   codigos[].descBrinova (T_SKU; si no, BFCST) y codigos[].descDistribuidor [{cod, nombre}]; sin ellos, la descripción de antes. */
const descB = c => c.descBrinova || c.desc || c.cod;
function quienLlama(cl) {
  if (tipoDe(cl) === 'sell out') return cl;
  const fu = ((D.distribuidores[cl] || {}).fuente || []).filter(x => x && x !== cl);
  return fu.length ? fu.join('/') : cl;
}
function nombreDist(p, c, corto) {
  const xs = c.descDistribuidor || []; if (!xs.length) return '';
  const so = tipoDe(p.clase) === 'sell out', et = x => esc(x.nombre) + (x.cod ? ' (' + (so ? 'código de barras ' : 'cód. ') + esc(x.cod) + ')' : '');
  const mas = xs.length - 1, tt = xs.slice(1).map(x => x.nombre + (x.cod ? ' (' + x.cod + ')' : '')).join(' · ');
  return `<span class="dnom${corto ? ' corto' : ''}">En ${esc(quienLlama(p.clase))}: ${et(xs[0])}${mas ? ` <span class="mas" title="${esc(tt)}">+${mas}</span>` : ''}</span>`;
}
const uCod = c => c.pzPorU > 1 ? plural(presDe(c)) + ' de ' + fN(c.pzPorU) + ' pz' : 'piezas (1 pz)';
/* 090-CAJAS (26-nov, pedido del usuario: "tener cajas en la lista al entrar por categoría a los productos de la web principal; ver con su
   descripción desde el sell in y no desde el distribuidor"). La lista de productos y el gráfico principal (vista Tendencia) muestran cada
   producto en su CAJA de Brinova: productos[].caja {cod, pz, desc} del generador = T_SKU › UNIDAD DE EMPAQUE y DESCRIPCIÓN (maestro del sell in).
   Datos sin ese campo: la caja entre los códigos del producto (TIPO BULTO/CAJA o CAJA, o presentación Caja, con más de 1 pz; primero el principal,
   luego el más facturado); si no hay caja, la unidad del formulario, como antes. Con "Piezas" arriba, todo en piezas.
   La captura y el detalle siguen en la unidad del formulario: es la que el KAM escribe. */
function cajaDe(p) {
  if (p._caja !== undefined) return p._caja;
  let k = p.caja && +p.caja.pz > 1 ? { cod: p.caja.cod, pz: +p.caja.pz, desc: p.caja.desc || p.caja.cod } : null;
  if (!k) {
    const es = c => c.pzPorU > 1 && (/caja/i.test(c.tipo || '') || /caja/i.test(c.pres || ''));
    const c = p.codigos.filter(es).sort((a, b) => (b.cod === p.principal) - (a.cod === p.principal) || (b.u12 || 0) * b.pzPorU - (a.u12 || 0) * a.pzPorU)[0];
    if (c) k = { cod: c.cod, pz: c.pzPorU, desc: c.descBrinova || c.desc || c.cod };
  }
  return (p._caja = k);
}
const pzLista = p => S.unidad === 'pz' ? 1 : cajaDe(p) ? cajaDe(p).pz : fac(p);      // piezas por unidad mostrada en la lista
const uNomLista = p => S.unidad === 'pz' ? 'piezas' : cajaDe(p) ? 'cajas de ' + fN(cajaDe(p).pz) + ' pz' : uNom(p);
const uPillLista = p => { const f = pzLista(p); return `<span class="upill ${f > 1 ? 'emp' : 'pz'}" title="${esc(f > 1 ? 'Cantidades en ' + uNomLista(p) + ': 1 = ' + fN(f) + ' piezas' + (cajaDe(p) && S.unidad !== 'pz' ? ' (caja ' + cajaDe(p).cod + ' del maestro de Brinova)' : '') : 'Cantidades en piezas sueltas')}">${esc(uNomLista(p))}</span>`; };
const codSI = p => cajaDe(p) ? cajaDe(p).cod : p.principal;      // código del sell in que se muestra en la lista
const descSI = p => cajaDe(p) ? cajaDe(p).desc : descB(p.princ);      // descripción del sell in (T_SKU) de ese código, no la del distribuidor
/* precio de lista de la unidad de la lista: el del código caja si el KAM lo tiene; si no, precio por pieza × piezas de la caja */
function precioLista(p) {
  const k = cajaDe(p);
  if (!k || S.unidad === 'pz') return { v: precioU(p, p.princ), por: esEmpaque(p) || p.uPz > 1 ? String(presDe(p.princ) || 'unidad').toLowerCase() : 'pieza' };
  const c = p.codigos.find(x => x.cod === k.cod);
  return { v: c ? precioU(p, c) : p.precioPz != null ? p.precioPz * k.pz : null, por: 'caja' };
}
/* sell in del código en su unidad: v2 trae codigos[].sellInU (el UNI REAL del formulario); si no, el del producto en el código principal */
function siU(p, c, m) { if (c.sellInU && c.sellInU[m] != null) return c.sellInU[m]; if (c.cod === p.principal && c.pzPorU && p.sellIn[m] != null) return p.sellIn[m] / c.pzPorU; return null; }

/* ---------- inventario: UNA sola regla de días (rediseño 8-dic, especificación §3.4) ----------
   La regla es la de restricción del distribuidor (parametrosRestriccion.porClase[clase]: dohMin, dohObj, dohMax; la misma del pedido sugerido y de
   la barrita), también en exportación. "Exceso" = el valor propio de la clase si algún día viene (dohExceso/exceso) o, si no, el máximo × 2.
   Una clase sin regla (aplica NO o sin mínimo/máximo: "SIN DATO", p. ej. PANAMA) muestra sus días SIN color y con la nota "sin regla todavía".
   T_DOH_OBJETIVO (MAESTROS) se retiró el 9-dic-2026: la única regla de días es la de PARAMETROS_RESTRICCION_FCST › DOH.
   reglaInventario(clase) = { clase, sinRegla, min, obj, max, exceso, excesoPropio, dato, tipo, mixto, parcial }; con 'TODOS' (o null) es la de la
   selección completa: si todas las clases tienen la misma, esa; si no, el promedio ponderado por la venta diaria en piezas de las que tienen regla
   (mixto: true; parcial: true si alguna no tiene). umbral()/umbralClase()/estInv() siguen con sus nombres (riesgo = min, sobrestock = max) para el
   código que ya los usa; una clase sin regla trae sinRegla: true y los números viejos solo para que nada se rompa (no los uses para colorear). */
const UMB_K = ['riesgo', 'sobrestock', 'exceso'];
const PRC = cl => ((((D.parametrosRestriccion || {}).porClase) || {})[cl]) || {};
const _RI = {};
function reglaInventario(cl) {
  if (Array.isArray(cl)) return reglaSel(cl);
  if (!cl || cl === 'TODOS') return reglaSel(D.clases);
  if (_RI[cl]) return _RI[cl];
  const pc = PRC(cl), n = v => v != null && v !== '' && isFinite(v) ? +v : null;
  const min = n(pc.dohMin), max = n(pc.dohMax), obj = n(pc.dohObj) ?? n(pc.objetivoDias), propio = n(pc.dohExceso) ?? n(pc.exceso);
  const r = !pc.aplica || min == null || max == null
    ? { clase: cl, sinRegla: true, min: null, obj: null, max: null, exceso: null, excesoPropio: false, dato: pc.dato || 'SIN DATO', tipo: pc.tipo || '' }
    : { clase: cl, sinRegla: false, min, obj, max, exceso: propio ?? max * 2, excesoPropio: propio != null, dato: pc.dato || '', tipo: pc.tipo || '' };
  return (_RI[cl] = r);
}
function reglaSel(cls) {
  const cs = (cls && cls.length ? cls : D.clases).filter(Boolean), rs = cs.map(reglaInventario), con = rs.filter(r => !r.sinRegla);
  if (!con.length) return { clase: 'TODOS', sinRegla: true, min: null, obj: null, max: null, exceso: null, mixto: cs.length > 1, parcial: false, dato: 'SIN DATO' };
  const K = ['min', 'obj', 'max', 'exceso'], igual = con.every(r => K.every(k => r[k] === con[0][k]));
  if (igual) return Object.assign({}, con[0], { clase: cs.length === 1 ? cs[0] : 'TODOS', parcial: con.length < cs.length });
  const w = {}; P.forEach(p => { if (cs.includes(p.clase) && p.inv && ventaDoh(p) > 0) w[p.clase] = (w[p.clase] || 0) + ventaDoh(p) / diasDoh(p); });
  let tw = con.reduce((a, r) => a + (w[r.clase] || 0), 0); const peso = r => tw > 0 ? (w[r.clase] || 0) : 1; if (!(tw > 0)) tw = con.length;
  const u = { clase: 'TODOS', sinRegla: false, mixto: true, parcial: con.length < cs.length, dato: '' };
  K.forEach(k => { const xs = con.filter(r => r[k] != null); const t = xs.reduce((a, r) => a + peso(r), 0); u[k] = xs.length && t > 0 ? Math.round(xs.reduce((a, r) => a + peso(r) * r[k], 0) / t) : null; });
  return u;
}
/* compatibilidad: el código de antes pregunta por riesgo / sobrestock / exceso */
function umbralDe(r) {
  if (r.sinRegla) return { riesgo: 15, sobrestock: 90, exceso: 180, sinRegla: true, mixto: !!r.mixto };      // solo para que nada se rompa
  return { riesgo: r.min, sobrestock: r.max, exceso: r.exceso, objetivo: r.obj, restr: true, mixto: !!r.mixto, parcial: !!r.parcial };
}
const umbralClase = cl => umbralDe(reglaInventario(cl));
const umbralIgual = (a, b) => UMB_K.every(k => a[k] === b[k]);
const umbral = cl => umbralDe(reglaInventario(cl && cl !== 'TODOS' ? cl : null));
const riesgo = cl => umbral(cl).riesgo;
/* estado de los días contra la regla: { cls: 'bajo' | 'ok' | 'sobre' | 'exceso' | 'neu', txt } ('neu' = sin regla o inventario viejo, sin color) */
function estadoInv(d, r, viejo) {
  r = r || { sinRegla: true };
  if (d == null) return { cls: 'neu', txt: 'sin días' };
  if (viejo) return { cls: 'neu', txt: 'inventario viejo' };
  if (r.sinRegla) return { cls: 'neu', txt: 'sin regla todavía' };
  if (d < r.min) return { cls: 'bajo', txt: 'bajo el mínimo: riesgo de quiebre' };
  if (d > r.exceso) return { cls: 'exceso', txt: 'exceso' };
  if (d > r.max) return { cls: 'sobre', txt: 'sobre el máximo: sobrestock' };
  return { cls: 'ok', txt: 'entre el mínimo y el máximo' };
}
const reglaTxt = r => !r || r.sinRegla ? 'sin regla todavía' : [r.min != null ? 'mínimo ' + fN(r.min) : '', r.obj != null ? 'objetivo ' + fN(r.obj) : '', r.max != null ? 'máximo ' + fN(r.max) : '', r.exceso != null ? 'exceso ' + fN(r.exceso) : ''].filter(Boolean).join(' · ') + ' días' + (r.mixto ? ' (promedio de tus ' + palabraClase({ plural: true, min: true }) + ')' : '');
/* la barrita única (.ui-inv): mínimo · objetivo · máximo con los días al lado. o = { viejo, nota, corto, sinDias, titulo }.
   Sin regla: días sin color y la nota "sin regla todavía". Sin días: solo el texto (o.sinDias o "—"). */
function htmlInv(d, r, o) {
  o = o || {}; r = r || { sinRegla: true };
  if (d == null) return `<span class="ui-inv neu sin"><span class="ui-inv-d">${esc(o.sinDias || '—')}</span></span>`;
  const e = estadoInv(d, r, o.viejo), dTxt = o.corto ? fN(d) + ' d' : diasTxt(d);
  const tit = [`${diasTxt(d)} de inventario`, r.sinRegla ? 'sin regla de días todavía' : reglaTxt(r) + ': ' + e.txt, o.viejo ? 'inventario viejo: el color no aplica' : '', o.titulo || ''].filter(Boolean).join('\n');
  let barra = '';
  if (!r.sinRegla) {
    const tope = Math.max((r.max || r.obj || 30) * 1.5, (r.obj || 0) * 1.6, 30), pc = v => Math.max(0, Math.min(100, v * 100 / tope)).toFixed(1);
    const mk = (v, c) => v == null ? '' : `<i class="ui-inv-m${c}" style="left:${pc(v)}%"></i>`;
    barra = `<span class="ui-inv-b" aria-hidden="true"><i class="ui-inv-f" style="width:${pc(Math.max(0, d))}%"></i>${mk(r.min, '')}${mk(r.obj, ' ob')}${mk(r.max, '')}</span>`;
  } else barra = `<span class="ui-inv-b" aria-hidden="true"><i class="ui-inv-f" style="width:${Math.max(0, Math.min(100, d * 100 / Math.max(60, d * 1.2))).toFixed(1)}%"></i></span>`;
  const nota = r.sinRegla && o.nota !== false ? '<small class="ui-inv-n">sin regla todavía</small>' : o.nota ? `<small class="ui-inv-n">${esc(o.nota)}</small>` : '';
  return `<span class="ui-inv ${e.cls}" title="${esc(tit)}">${barra}<b class="ui-inv-d">${esc(dTxt)}</b>${nota}<span class="vh">: ${esc(e.txt)}</span></span>`;
}
function estInv(d, cl) {
  if (d == null) return null; if (invViejo(cl)) return ['', viejoTxt(fechaInv(cl))];
  const u = umbral(cl); if (u.sinRegla) return ['', 'Sin regla todavía'];
  if (d < u.riesgo) return ['bad', 'Riesgo de quiebre']; if (d > u.exceso) return ['warn', 'Exceso']; if (d > u.sobrestock) return ['warn', 'Sobrestock']; return ['good', 'Sano'];
}
/* de dónde salen (una línea; el archivo solo en BI) */
const umbralFuente = () => 'Mínimo, objetivo y máximo de días de cada ' + palabraClase({ min: true }) + ' (los mismos del pedido sugerido); exceso = máximo × 2' + (D.clases.some(c => reglaInventario(c).sinRegla) ? '; sin regla todavía: ' + esc(D.clases.filter(c => reglaInventario(c).sinRegla).join(', ')) : '') + BI(' (parametrosRestriccion.porClase; T_DOH_OBJETIVO ya no se usa en la vista del KAM)');
const pill = (cls, t) => `<span class="pill ${cls || ''}">${esc(t)}</span>`;

/* ---------- alertas del producto y avisos de la captura ---------- */
const inter = k => k && (k.inter != null ? !!k.inter : k.mv12 <= ((D.algoritmo || {}).intermitenteMeses || 4));   // intermitente: compró en N meses o menos del año (v1: 4, v2: 8)
function alertas(p) {
  const a = [];
  if (p.cierre !== 'OK') a.push(p.esNuevo ? ['', 'Llenado del canal'] : ['bad', p.cierre === 'REVISAR' ? 'Dato a revisar' : p.cierre.charAt(0) + p.cierre.slice(1).toLowerCase()]);      // 100-LANZ
  const e = estInvP(p); if (e && e[0] && e[0] !== 'good') a.push([e[0] === 'bad' ? 'bad' : 'warn', e[1]]);
  const df = dif(p);
  if (df != null && Math.abs(df) > 0.5 && pv(p, algPz6(p) + kamPz6(p)) > 300000 && !(p.esNuevo && ['algoritmo', 'sin_dato'].includes(fuenteEst(p)))) a.push(['warn', 'Tu forecast muy ' + (df > 0 ? 'arriba' : 'abajo') + ' del pronóstico estimado']);
  if (p.precioPz == null) a.push(['bad', 'Sin precio']);
  return a;
}
/* informe 03 §G y contrato v2 (reglasAvisos). Se recalcula en vivo mientras escribes. Devuelve [nivel, texto, texto corto]. Niveles (0.3.1):
   · 'bad'  aviso FUERTE: en un mes de captura tu número en piezas pasa de X3 × el algoritmo del código Y de X3M × su mejor mes de venta;
            o el código lleva 6+ meses sin venta (algoritmo en 0) y tiene forecast.
   · 'warn' el código lleva 1 a 5 meses sin venta.
   · 'nota' aviso SUAVE (gris, sin alarma): pasa de X3 × el algoritmo pero no de X3M × su mejor mes de venta. */
const RA = D.reglasAvisos || {}, X3 = (RA.x3alg && RA.x3alg.factor) || 3, X3M = (RA.x3alg && RA.x3alg.factorMaxHist) || X3, SV = Object.assign({ min: 1, max: 5 }, RA.sinVenta || {});
/* mejor mes de venta del código en piezas: codigos[].maxHistPz (datos 0.3.1), el que trae el aviso del generador, o el mejor mes del producto */
function maxHist(p, c) {
  if (c.maxHistPz != null) return { pz: c.maxHistPz, de: 'su mejor mes de venta' };
  const a = (c.avisos || []).find(x => x.tipo === 'x3alg' && x.maxHistPz != null);
  if (a) return { pz: a.maxHistPz, de: 'su mejor mes de venta' };
  return { pz: Math.max(0, ...MH.map(m => p.real[m] || 0)), de: 'el mejor mes de venta del producto' };
}
function avisosCaptura(p) {
  const out = [], veces = nf.format(X3), vecesM = nf.format(X3M);
  if (p.esNuevo) {      // 100-LANZ: sin historia no hay "x3 del algoritmo" ni "meses sin venta"; con estimado de lanzamiento, nota contra ese estimado
    if (estLanz(p)) { const ms = MK.filter(m => (p.alg[m] || 0) > 0 && kamPz(p, m) > X3 * p.alg[m]);
      if (ms.length) out.push(['nota', `En ${ms.map(ml).join(', ')} tu forecast es más de ${veces} veces el estimado de lanzamiento (${ml(ms[0])}: ${fN(kamPz(p, ms[0]))} pz contra ${fN(p.alg[ms[0]])}). Es solo una nota`, `más de ${veces}× el estimado de lanzamiento`, 'Nota']); }
  } else p.codigos.forEach(c => {
    const k = c.calc; if (!k) return;
    const fz = c.pzPorU || 0, mh = maxHist(p, c), alg = m => (k.fc && k.fc[m]) || 0;
    const sobre = MK.filter(m => fz && alg(m) > 0 && kamU(c, m) * fz > X3 * alg(m));          // más de X3 × el algoritmo
    const fuertes = sobre.filter(m => kamU(c, m) * fz > X3M * mh.pz), suaves = sobre.filter(m => !fuertes.includes(m));
    const peor = ms => ms.reduce((a, m) => kamU(c, m) * fz / alg(m) > kamU(c, a) * fz / alg(a) ? m : a, ms[0]);
    if (fuertes.length) { const m = peor(fuertes);
      out.push(['bad', `${c.cod}: en ${fuertes.map(ml).join(', ')} tu forecast es más de ${veces} veces el pronóstico estimado y más de ${vecesM} veces ${mh.de} (${fN(mh.pz)} pz). En ${ml(m)} el forecast registrado es ${fN(kamU(c, m) * fz)} pz y el pronóstico estimado indica ${fN(alg(m))}.${suaves.length ? ` También pasan de ${veces} veces el pronóstico estimado, sin llegar a ese máximo: ${suaves.map(ml).join(', ')}.` : ''} Registre el motivo en el comentario`, `${c.cod}: ${fuertes.map(ml).join(', ')} más de ${veces}× el pronóstico estimado y de ${vecesM}× su mejor mes`]); }
    else if (suaves.length) { const m = peor(suaves);        // la nota gris sale sola: si el código ya tiene aviso fuerte, sus otros meses van dentro de ese aviso
      out.push(['nota', `${c.cod}: en ${suaves.map(ml).join(', ')} tu forecast es más de ${veces} veces el pronóstico estimado (${ml(m)}: ${fN(kamU(c, m) * fz)} pz contra ${fN(alg(m))}), pero no pasa de ${vecesM} veces ${mh.de} (${fN(mh.pz)} pz). Es solo una nota`, `${c.cod}: ${suaves.map(ml).join(', ')} más de ${veces}× el pronóstico estimado`]); }
    const tiene = MK.some(m => kamU(c, m) > 0);
    /* 0.9.18: los meses sin reporte de la clase (después de la última venta) no cuentan como "no vende" */
    const sinRep = k.ultimo && k.sinVenta > 0 ? MH.filter(m => m > k.ultimo && m <= D.corte && mesInc(p.clase, m)) : [], nsv = (k.sinVenta || 0) - sinRep.length;
    if (nsv >= SV.min && nsv <= SV.max && tiene) out.push(['warn', `${c.cod}: hace ${fN(nsv)} ${nsv === 1 ? 'mes' : 'meses'} que no vende (última venta ${k.ultimo ? mll(k.ultimo) : 'sin registro'}${sinRep.length ? '; sin contar ' + sinRep.map(ml).join(', ') + ': falta el reporte' : ''}). ¿Sigue activo?`]);
    if (k.estado !== 'ACTIVO' && tiene) out.push(['bad', `${c.cod}: lleva ${fN(k.sinVenta)} meses sin venta y el pronóstico estimado lo deja en 0, pero tu forecast tiene unidades. Revisa si sigue vigente`]);
  });
  uxAvisosProd(p).forEach(a => out.push(a));      // UX-1130: avisos del producto (formulario anterior, forecast 0, precio 0, distribuidor en transición)
  const orden = { bad: 0, warn: 1, nota: 2 };
  return out.sort((a, b) => orden[a[0]] - orden[b[0]]);                  // lo fuerte primero; las notas al final
}
/* UX-1130 (hallazgos de fechas y cantidades del 30-nov, sección B): avisos del producto entero, con los campos que ya trae datos.json.
   Cada aviso = [nivel, texto, texto corto, etiqueta de la grilla]. No cambian ningún número: solo avisan.
   1. Formulario anterior: tu forecast no cambió en este portal, es el mismo número todos los meses de captura y ese número ya estaba en tu
      forecast registrado los meses anteriores (kamPasadoPz). Si además pasa de 3 veces lo facturado (refUnid), sube a 'warn'.
   2. Vende todos los meses (últimos 12) y tu forecast es 0 en todos los meses de captura.
   3. Forecast sin precio de lista (o precio 0): no suma en ₡ ni en tus totales.
   4. Distribuidor en transición o con el contrato terminado (estadoClases). */
const ESTC = D.estadoClases || {};
const claseInactiva = cl => { const x = ESTC[cl]; return !!x && !!x.estado && !/^activ/i.test(x.estado); };
const claseEstTxt = cl => { const x = ESTC[cl] || {}; return String(x.estado || '').replace(/transicion/i, 'transición'); };
function uxAvisosProd(p) {
  const out = []; if (!p.cap || !p.cap.length) return out;
  const kms = MK.map(m => kamPz(p, m)), tot = kms.reduce((a, b) => a + b, 0), ref = refUnid(p);
  const tocado = p.cap.some(c => MK.some(m => editado(c, m)));
  if (tot > 0 && !tocado && kms.every(v => Math.abs(v - kms[0]) < 0.5)) {
    const v = kms[0], kp = p.kamPasadoPz || {}; let desde = null;
    for (let m = addM(MC, -1); kp[m] != null && Math.abs(kp[m] - v) < 0.5; m = addM(m, -1)) desde = m;
    if (desde && desde <= addM(MC, -3)) {
      const veces = ref.pz > 0 ? v / ref.pz : null, mucho = veces != null && veces >= 3;
      out.push([mucho ? 'warn' : 'nota', `Es tu forecast anterior: ${fN(v)} pz todos los meses, igual desde ${ml(desde)}${veces != null ? ` y ${nf1.format(veces)} ${nf1.format(veces) === '1' ? 'vez' : 'veces'} lo que ${ref.base === 'sell in' ? 'te compra' : 'vende'} al mes (${fN(ref.pz)} pz)` : ''}. Revísalo contra la venta real antes de cerrarlo`, `forecast anterior sin cambios desde ${ml(desde)}`, 'Forecast anterior']);
    }
  }
  const L12 = MH.slice(-12);
  if (tot === 0 && L12.length === 12 && L12.every(m => (p.real[m] || 0) > 0)) out.push(['warn', `Vende todos los meses (unas ${fN(p.d12 / 12)} pz al mes) y tu forecast es 0 en ${rango(MK)}. ¿Lo dejaste de vender o falta tu número?`, 'vende todos los meses y tu forecast es 0', 'Forecast en 0']);
  if (tot > 0 && p.precioPz != null && !(kamValM(p, MK) > 0)) out.push(['warn', `Sin precio de lista: tu forecast (${fN(tot)} pz) no suma ${MON.usd ? 'dólares' : 'colones'} en tus totales. Avisa a BI para que carguen el precio`, 'sin precio de lista: no suma ₡', 'Sin precio']);
  if (claseInactiva(p.clase)) { const x = ESTC[p.clase]; out.push(['warn', `${p.clase} está ${claseEstTxt(p.clase)}${x.desde ? ' desde el ' + fFecha(x.desde) : ''}${x.nota ? ': ' + String(x.nota).replace(/\.+$/, '') : ''}. Confirma si este forecast sigue`, `${p.clase} ${claseEstTxt(p.clase)}`, 'Distribuidor ' + claseEstTxt(p.clase)]); }
  return out;
}
const avisosFuertes = p => avisosCaptura(p).filter(a => a[0] !== 'nota');   // lo que pide atención (filtros "Con aviso")
const avisosHtml = av => av.map(([c, x]) => `<p class="aviso${c === 'bad' ? ' bad' : c === 'nota' ? ' nota' : ''}" style="margin-bottom:6px">${c === 'nota' ? '<span class="vh">Nota: </span>' : ''}${esc(x)}</p>`).join('');
/* ---------- 090-UNIDADES (26-nov, pedido del usuario: "agregar un aviso por fila, 'posible error de unidades: el forecast es 16 veces lo
   facturado', que pida confirmar o corregir al capturar. Así no se repite en los ciclos siguientes"). Caso emblema: MARTHA · BOURNE · Prensas
   Clásicas 36 Uds, 100 cajas/mes = 43.200 pz contra ≈6 cajas/mes facturadas (09/MEJORAS FORECAST LIVE 2026-11-26/CASO_BOURNE_PRENSAS.md).
   Regla (parámetros en datos.json › reglasAvisos.unidades; sin el campo, estos mismos valores):
     referencia = promedio mensual de los últimos `meses` meses cerrados de lo facturado a ese distribuidor (productos[].sellIn, piezas); si la
       clase no tiene sell in propio en esos meses, la venta real (productos[].real). Con `desdePrimeraVenta`, el promedio empieza en el primer
       mes con venta de la ventana (un lanzamiento de abril se divide entre 7 meses, no entre 12).
     veces = forecast del KAM del mes (piezas, todos los códigos del producto) ÷ referencia. Aviso si veces ≥ `umbral` (5) y forecast ≥ `minPz`.
     Referencia 0 con forecast > 0: aviso aparte, "sin compras en 12 meses: ¿es un lanzamiento?".
   Confirmar: "Es correcto" (motivo opcional) guarda en la línea del código con más piezas ese mes, campo opcional confirmaUnidades
     {mes: {cod, valor, pz, veces, refPz, base, motivo, en, por}}; va en el borrador y se guarda con Guardar (082). Si las piezas del mes
     cambian, el aviso vuelve. Ciclo anterior: D.unidadesConfirmadas (el generador lo lee de captura_<ciclo>.json anteriores); mismo producto,
     distribuidor y piezas = aviso atenuado "confirmado en nov 26", no pide nada. */
const RU = Object.assign({ umbral: 5, meses: 12, desdePrimeraVenta: true, minPz: 0 }, RA.unidades || {});
const UCONF_ANT = Array.isArray(D.unidadesConfirmadas) ? D.unidadesConfirmadas : [];
let SI_CLASE = null;
function refUnid(p) {
  if (p._ru) return p._ru;
  const ms = MH.slice(-RU.meses);
  if (!SI_CLASE) { SI_CLASE = {}; P.forEach(x => { SI_CLASE[x.clase] = (SI_CLASE[x.clase] || 0) + ms.reduce((a, m) => a + (x.sellIn[m] || 0), 0); }); }
  const base = SI_CLASE[p.clase] > 0 ? 'sell in' : 'venta real', ser = base === 'sell in' ? p.sellIn : p.real;
  const i0 = RU.desdePrimeraVenta ? ms.findIndex(m => (ser[m] || 0) > 0) : 0, usa = i0 < 0 ? ms : ms.slice(i0), tot = usa.reduce((a, m) => a + (ser[m] || 0), 0);
  return (p._ru = { pz: i0 < 0 ? 0 : tot / usa.length, n: usa.length, desde: usa[0], base });
}
/* código que lleva el número del mes (el de más piezas): ahí se guarda la confirmación y de ahí sale la unidad del texto */
const codUnid = (p, m) => p.codigos.reduce((a, c) => kamU(c, m) * (c.pzPorU || 0) > kamU(a, m) * (a.pzPorU || 0) ? c : a, p.codigos[0]);
function confUnid(p, m, kpz) {
  for (const c of p.codigos) for (const o of [local[c.id], remote[c.id]]) { const x = o && o.confirmaUnidades && o.confirmaUnidades[m]; if (x && Math.round(x.pz) === Math.round(kpz)) return x; }
  return null;
}
const confUnidAnt = (p, kpz) => UCONF_ANT.filter(x => x.clase === p.clase && (x.producto === p.grupo || p.codigos.some(c => c.cod === x.cod)) && Math.round(x.pz) === Math.round(kpz)).sort((a, b) => String(b.ciclo).localeCompare(String(a.ciclo)))[0] || null;
function avisosUnid(p) {
  if (!p.cap.length) return [];
  const r = refUnid(p), out = [];
  MK.forEach(m => {
    const kpz = kamPz(p, m); if (!(kpz > 0) || kpz < RU.minPz) return;
    const veces = r.pz > 0 ? kpz / r.pz : null; if (veces != null && veces < RU.umbral) return;
    if (veces == null && lzVig(p)) return;      // 100-LANZ: ya está registrado como lanzamiento en T_LANZAMIENTOS
    const conf = confUnid(p, m, kpz);
    out.push({ m, kpz, veces, tipo: veces == null ? 'sin' : 'veces', r, c: codUnid(p, m), conf, ant: conf ? null : confUnidAnt(p, kpz) });
  });
  return out;
}
const unidPend = p => avisosUnid(p).filter(a => !a.conf && !a.ant);
const fVeces = v => v >= 10 ? nf.format(Math.round(v)) : nf1.format(Math.round(v * 10) / 10);
const unNom = (c, v) => (c.pzPorU || 1) > 1 ? (v === 1 ? String(presDe(c) || 'unidad').toLowerCase() : plural(presDe(c))) : (v === 1 ? 'pieza' : 'piezas');      // v = 1: singular
/* "¿Eran bolsas de 36?": solo si el producto tiene otro código con menos piezas por unidad con el que el número sí cuadra con lo facturado */
function unidMenor(p, c, v, refPz) {
  if (!(refPz > 0)) return '';
  const xs = p.codigos.filter(x => x.pzPorU > 0 && x.pzPorU < (c.pzPorU || 1)).map(x => ({ x, q: Math.abs(Math.log(v * x.pzPorU / refPz)) })).filter(o => o.q <= Math.log(3)).sort((a, b) => a.q - b.q);
  if (!xs.length) return '';
  const x = xs[0].x; return x.pzPorU === 1 ? 'piezas sueltas' : plural(presDe(x)) + ' de ' + fN(x.pzPorU) + ' pz';
}
/* texto de un grupo de meses con el mismo número (lo normal: el KAM copia el mismo valor) */
function textoUnid(p, as) {
  const a = as[0], c = a.c, v = kamU(c, a.m), u = c.pzPorU || 1, un = unNom(c, v), ms = as.map(x => ml(x.m)).join(', ');
  const qui = a.r.base === 'sell in' ? 'Brinova le facturó' : p.clase + ' vendió', lo = a.r.base === 'sell in' ? 'lo facturado' : 'lo vendido';
  if (a.tipo === 'sin' && p.esNuevo) return `${lanzPreg(p)} En ${ms} tu forecast es ${fN(v)} ${un} = ${fN(a.kpz)} pz.`;      // 100-LANZ
  if (a.tipo === 'sin') return `Sin compras en ${RU.meses} meses: ¿es un lanzamiento? En ${ms} tu forecast es ${fN(v)} ${un} = ${fN(a.kpz)} pz y ${a.r.base === 'sell in' ? 'Brinova no le facturó este producto a ' + p.clase : p.clase + ' no vendió este producto'} en ${RU.meses} meses.`;
  const ref = a.r.pz / u, menor = unidMenor(p, c, v, a.r.pz);
  return `Posible error de unidades: ${fN(v)} ${un} = ${fN(a.kpz)} pz, ${fVeces(a.veces)}× ${lo} (≈${fN1(ref)} ${unNom(c)}/mes; ${qui} ${fN(a.r.pz)} pz/mes${a.r.n < RU.meses ? ' desde ' + ml(a.r.desde) : ''}). Meses: ${ms}.${menor ? ` ¿Eran ${menor}?` : ''}`;
}
/* agrupa los meses que avisan por piezas iguales: un aviso por número distinto */
function gruposUnid(as) { const g = new Map(); as.forEach(a => { const k = a.tipo + '|' + Math.round(a.kpz); if (!g.has(k)) g.set(k, []); g.get(k).push(a); }); return [...g.values()]; }
const quienCorto = x => x && x.por ? ' · ' + String(x.por).split('@')[0] : '';
/* 096-UNIDADES (28-nov, pendiente de la 0.9.5: "si un producto tiene avisos de unidades en meses distintos, el recuadro aparece repetido").
   Un solo recuadro por producto. Con un número, el texto de siempre (textoUnid). Con varios: la referencia una vez y una línea por número.
   La referencia (r) es del producto, así que todos los grupos son del mismo tipo ('sin' o 'veces'). */
const vecesRango = vs => { const a = Math.min(...vs), b = Math.max(...vs); return fVeces(a) === fVeces(b) ? fVeces(a) + '×' : fVeces(a) + '× a ' + fVeces(b) + '×'; };
function unidAvisoHtml(p, gs) {
  // el título del recuadro ya dice qué es; el texto empieza en el dato (sin "Sin compras: Sin compras en 12 meses…")
  const a = gs[0][0], sin = a.tipo === 'sin', cab = `<b>${sin ? (p.esNuevo ? 'Producto nuevo' : `Sin compras en ${RU.meses} meses`) : 'Posible error de unidades'}:</b> `;      // 100-LANZ
  const sinPrefijo = t => { const s = t.replace(/^(Sin compras en \d+ meses|Posible error de unidades): /, ''); return s.charAt(0) === '¿' ? '¿' + s.charAt(1).toUpperCase() + s.slice(2) : s; };
  if (gs.length === 1) return `<div class="unid-av ${sin ? 'sin' : ''}" role="alert"><span class="unid-tx">${cab}${esc(sinPrefijo(textoUnid(p, gs[0])))}</span></div>`;
  const u = a.c.pzPorU || 1, nMes = gs.reduce((n, g) => n + g.length, 0);
  const lin = gs.map(g => { const x = g[0], v = kamU(x.c, x.m); return `<li>${esc(g.map(y => ml(y.m)).join(', '))}: <b>${fN(v)} ${esc(unNom(x.c, v))}</b> = ${fN(x.kpz)} pz${sin ? '' : ' (' + fVeces(x.veces) + '×)'}</li>`; }).join('');
  let tx;
  if (sin && p.esNuevo) tx = lanzPreg(p).replace(/^Producto nuevo en [^:]+: /, '') + ' Tu forecast tiene unidades en ' + nMes + ' meses:';
  else if (sin) tx = `¿Es un lanzamiento? ${a.r.base === 'sell in' ? 'Brinova no le facturó este producto a ' + p.clase : p.clase + ' no vendió este producto'} en ${RU.meses} meses y tu forecast tiene unidades en ${nMes} meses:`;
  else {
    const qui = a.r.base === 'sell in' ? 'Brinova le facturó' : p.clase + ' vendió', lo = a.r.base === 'sell in' ? 'lo facturado' : 'lo vendido';
    tx = `en ${nMes} meses tu forecast es ${vecesRango(gs.map(g => g[0].veces))} ${lo} (≈${fN1(a.r.pz / u)} ${unNom(a.c)}/mes; ${qui} ${fN(a.r.pz)} pz/mes${a.r.n < RU.meses ? ' desde ' + ml(a.r.desde) : ''}).`;
    tx = tx.charAt(0).toUpperCase() + tx.slice(1);
  }
  const menor = sin ? '' : gs.map(g => unidMenor(p, g[0].c, kamU(g[0].c, g[0].m), a.r.pz)).find(Boolean);
  return `<div class="unid-av ${sin ? 'sin' : ''}" role="alert"><span class="unid-tx">${cab}${esc(tx)}</span><ul class="unid-ms">${lin}</ul>${menor ? `<span class="unid-tx">¿Eran ${esc(menor)}?</span>` : ''}</div>`;
}
/* 096: confirmados en una línea por confirmación (mismo momento, persona y motivo, o mismo ciclo anterior), no una por número */
function unidConfHtml(ok) {
  const g = new Map();
  ok.forEach(a => { const x = a.conf || a.ant, k = a.conf ? 'c|' + String(x.en || '').slice(0, 16) + '|' + (x.por || '') + '|' + (x.motivo || '') : 'a|' + x.ciclo + '|' + (x.motivo || ''); if (!g.has(k)) g.set(k, []); g.get(k).push(a); });
  return [...g.values()].map(as => {
    const a = as[0], x = a.conf || a.ant, ms = [...new Set(as.map(y => y.m))].sort().map(ml).join(', ');
    const que = a.tipo === 'sin' ? 'Sin compras' : vecesRango(as.map(y => y.veces)) + ' ' + (a.r.base === 'sell in' ? 'lo facturado' : 'lo vendido');
    return `<span>✓ ${que} en ${esc(ms)}: ${a.conf ? 'confirmado' + (x.en ? ' el ' + esc(fFecha(x.en)) : '') + esc(quienCorto(x)) : 'confirmado en ' + esc(ml(x.ciclo))}${x.motivo ? ' · “' + esc(x.motivo) + '”' : ''}</span>`;
  }).join('');
}
/* bloque del aviso: grilla (ctx 'g') y detalle (ctx 'd'). Pendiente = rojo con "Es correcto" / "Corregir"; confirmado = gris con el motivo */
function unidHtml(p, ctx) {
  const as = avisosUnid(p); if (!as.length) return '';
  const pend = as.filter(a => !a.conf && !a.ant), puede = !VENCIDO && !k72SoloLectura() && !k72Cerrado(p), abierto = UFORM === p.id + '|' + ctx;
  let h = pend.length ? unidAvisoHtml(p, gruposUnid(pend)) : '';      // 096: un solo recuadro
  if (pend.length && puede) h += abierto
    ? `<div class="unid-form"><label class="unid-l">Motivo (opcional)<input type="text" class="unid-mot" id="unid-mot-${sid(p.id)}-${ctx}" maxlength="140" placeholder="p. ej. promoción de enero, cliente nuevo" autocomplete="off"></label><span class="unid-bb"><button type="button" class="btn pri" data-unid-si="${esc(p.id)}">Confirmar</button><button type="button" class="btn" data-unid-no="${esc(p.id)}">Cancelar</button></span></div>`
    : `<div class="unid-bb"><button type="button" class="btn unid-ok" data-unid-ok="${esc(p.id)}" data-ctx="${ctx}">Es correcto</button><button type="button" class="btn unid-fix" data-unid-fix="${esc(p.id)}" data-ctx="${ctx}">Corregir</button></div>`;
  const ok = as.filter(a => a.conf || a.ant);
  if (ok.length) h += `<div class="unid-conf">${unidConfHtml(ok)}</div>`;      // 096: una línea por confirmación
  return h;
}
let UFORM = '';      // formulario de motivo abierto: "<id de producto>|g" o "|d"
/* 090-UNIDADES: casillas del mes que avisa (pendiente) llevan borde rojo */
const unidCelda = (p, c, m) => { const a = avisosUnid(p).find(x => x.m === m); return a && !a.conf && !a.ant && kamU(c, m) > 0 ? ' unid-on' : ''; };
/* tu forecast pasado contra la venta: el del generador (precisionKam, en piezas) si viene; si no, se calcula aquí a precio de lista */
function precKam(dist) {
  const pk = D.precisionKam; if (!pk) return null;
  const x = dist === 'TODOS' ? pk.total : (pk.porClase || {})[dist];
  return x ? Object.assign({ desde: pk.desde, hasta: pk.hasta, regla: pk.regla }, x) : null;
}
function sesgoProducto(p) {
  let k = 0, r = 0; MH.slice(-12).forEach(m => { const f = p.kamPasadoPz && p.kamPasadoPz[m]; if (f) { k += f; r += p.real[m] || 0; } });
  return r > 0 ? k / r - 1 : null;
}

/* ---------- totales de una selección (todo a precio de lista para poder sumar productos distintos) ---------- */
function resumen(sel) {
  const L12 = MH.slice(-12);
  const r = { alg: 0, algC: 0, kam: 0, pzk: 0, pza: 0, d3: 0, d3ly: 0, inv: 0, d3st: 0, vdst: 0, invPz: 0, invDistPz: 0, invTrPz: 0, progPz: 0, progCajas: 0, progOrd: new Set(), ventaPz: 0, vdPz: 0, conInv: 0, kp: 0, rl: 0, si: 0, err: 0, curso: 0, avance: 0, conAvance: 0, sinPrecio: 0, L12 };
  sel.forEach(p => {
    r.alg += pv(p, algPz6(p)); r.algC += pv(p, algCmp(p)); r.kam += kamValM(p, MK); r.pzk += kamPz6(p); r.pza += algPz6(p);      // 0.9.16: algC = estimado de los meses con tu forecast
    r.d3 += pv(p, p.d3Cal ?? p.d3); r.d3ly += pv(p, p.d3lyCal ?? p.d3ly);      // 0.9.18: la tarjeta "Venta real" sigue con los 3 meses del calendario (y su aviso)
    { const pg = progDe(p); if (pg) { r.progPz += pg.pz; r.progCajas += pg.cajas; pg.ordenes.forEach(o => r.progOrd.add(normOrden(o).orden)); } }
    if (p.inv) { const ip = invPartes(p); r.inv += pv(p, ip.tot); r.d3st += pv(p, ventaDoh(p)); r.vdst += pv(p, ventaDoh(p)) / diasDoh(p); r.invPz += ip.tot; r.invDistPz += ip.dist; r.invTrPz += ip.tr; r.ventaPz += ventaDoh(p); r.vdPz += ventaDoh(p) / diasDoh(p); r.conInv++; }
    L12.forEach(m => { const k = p.kamPasadoPz && p.kamPasadoPz[m]; if (k) { const re = p.real[m] || 0; r.kp += pv(p, k); r.rl += pv(p, re); r.si += pv(p, p.sellIn[m] || 0); r.err += pv(p, Math.abs(re - k)); } });
    r.curso += kamVal(p, MC);
    const av = p.avanceSellInPz && p.avanceSellInPz[MC]; if (av != null) { r.avance += pv(p, av); r.conAvance++; }
    if (p.precioPz == null) r.sinPrecio++;
  });
  /* 0.4.0: días de inventario en piezas (Σ inventario pz ÷ Σ venta diaria pz), no a precio de lista; la clase y el total vienen de diasInventarioPz */
  r.doh = r.vdPz > 0 ? r.invPz / r.vdPz : null;
  r.sesgo = r.rl > 0 ? r.kp / r.rl - 1 : null;
  r.sesgoSI = r.si > 0 ? r.kp / r.si - 1 : null;
  r.prec = r.kp > 0 ? Math.max(0, 1 - r.err / r.kp) : null;
  const dist = sel.length && sel.every(p => p.clase === sel[0].clase) && D.clases.length > 1 ? sel[0].clase : 'TODOS';
  const pk = sel.length === P.filter(p => dist === 'TODOS' || p.clase === dist).length ? precKam(dist) : null;
  if (pk) { r.pk = pk; r.sesgo = pkSes(pk); r.sesgoReal = pk.sesgoReal; r.sesgoSI = pk.sesgoSellIn; r.prec = pk.accReal == null ? null : Math.max(0, pk.accReal); r.L12 = [pk.desde, pk.hasta]; }
  const completa = sel.length && sel.length === P.filter(p => dist === 'TODOS' || p.clase === dist).length, dip = D.diasInventarioPz;
  const dipMala = dip && Object.values(dip.porClase || {}).some(c => !(c.invPz > 0) && !c.fecha);      // QA B1: una clase sin inventario no debe entrar al total
  if (completa && dip) { const x = dist === 'TODOS' ? (dipMala ? null : dip.total) : (dip.porClase || {})[dist]; if (x && ok(x.dias) && (x.invPz > 0 || x.fecha) && (!(r.invTrPz > 0) || x.pzTransito != null || x.invTransitoPz != null || x.transitoPz != null)) { r.doh = x.dias; r.dip = x; } }      // con tránsito y sin ese dato en diasInventarioPz, calcula la página
  r.difK = r.algC > 0 ? r.kam / r.algC - 1 : null;      // 0.9.16: contra el estimado de los mismos meses (sin los meses sin forecast todavía)
  r.sinFcst = msSinFcst(sel);
  return r;
}

/* ---------- "¿De dónde sale este número?" (un solo <dialog>, contenido por clave) ---------- */
const nb = (key, txt, extra = '') => `<button type="button" class="n" data-exp="${key}" aria-haspopup="dialog" title="¿De dónde sale este número?" ${extra}>${txt}</button>`;      // UX-1130: el subrayado punteado dice qué hace
function abrirExp(o) {
  if (!o) return;
  const eb = $('#dx .eyebrow'); if (eb) eb.textContent = '¿De dónde sale este número?';      // UX-1130: el mismo diálogo muestra "Ayuda y fuentes"
  $('#dx-t').textContent = o.t;
  let h = `<p class="dx-v">${esc(o.v)}<span>${esc(o.u || '')}</span></p>`;
  if (o.que) h += `<section><h3>Qué es</h3><p>${o.que}</p></section>`;
  if (o.formula || o.filas) {
    h += '<section><h3>Cómo se calcula</h3>';
    if (o.formula) h += `<div class="formula">${o.formula}</div>`;
    if (o.filas && o.filas.length) h += '<table class="dx-tab"><tbody>' + o.filas.map(f => `<tr${f[2] ? ' class="tot"' : ''}><td>${f[0]}</td><td>${f[1]}</td></tr>`).join('') + '</tbody></table>';
    h += '</section>';
  }
  /* 0.4.0: el KAM ve la fuente en palabras simples; archivos, maestros y campos van en "Ver detalle técnico" (solo BI)
     UX-1130 (30-nov, revisión de la interfaz): "De dónde vienen los datos" vuelve a verse para el KAM (desde la 0.6.0 estaba solo en el detalle de BI),
     cada fuente con su fecha de corte (CORTO › uxFecha). Al final, el enlace a "Ayuda y fuentes" (todas las fuentes y el glosario). */
  const fuentesKam = o.fuentes ? '<ul class="ux-fu">' + [...new Set(o.fuentes.map(f => CORTO.get(f) || f))].map(f => `<li>${f}</li>`).join('') + '</ul>' : '';
  if (o.nota) h += `<p class="aviso info">${o.nota}</p>`;
  if (fuentesKam) h += `<section><h3>De dónde vienen los datos</h3>${fuentesKam}<p class="small muted" style="margin-top:6px"><button type="button" class="lnk" data-ayuda="fuentes">Ver todas las fuentes y el glosario</button></p></section>`;
  const tecs = [], largas = (o.fuentes || []).filter(f => CORTO.has(f));
  if (largas.length) tecs.push('<ul>' + largas.map(f => `<li>${f}</li>`).join('') + '</ul>');
  if (o.bi) tecs.push(...[].concat(o.bi).filter(Boolean));
  if (o.tec) tecs.push(`<p class="tec">Campo técnico: ${o.tec}</p>`);
  h += BI_DET(tecs.join(''));
  $('#dx-b').innerHTML = h;
  const d = $('#dx'); if (!d.open) d.showModal();
}
const FUENTE_UNID = 'Tu formulario vigente (02 FORMULARIOS FCST CARGA MENSUAL, columnas de unidades por mes) más lo que cambies en este portal (captura_&lt;ciclo&gt;.json en tu carpeta)';
const FUENTE_ALG = 'Pronóstico estimado: algoritmo del motor (07 MOTOR FCST, notebook 02 → FCST_ALGORITMO.xlsx, columna FCST_PIEZAS)';
const FUENTE_PRECIO = 'Precio de lista por distribuidor (MAESTROS.xlsx, hoja PRECIOS; respaldo FCST_ALGORITMO). Precio por pieza = precio del código principal ÷ sus piezas';
const FUENTE_BHIST = 'Forecast histórico: BHIST (la carpeta de cada mes guarda tu número para ese mes)';
const FUENTE_REAL = 'Venta real: demanda de cada distribuidor (sell through / sell out / sell in directo)';
const FUENTE_SI = 'Sell in: facturación de Brinova (DATA SELL IN)';
const FUENTE_SI_PZ = 'Facturación de Brinova (DATA SELL IN): piezas = unidades facturadas × piezas del código';
/* versión corta que ve el KAM; la larga queda en el detalle técnico de BI.
   UX-1130: cada fuente dice de dónde sale y a qué fecha (versionDatos.archivos[].modificado, corte, avanceHasta). Sin esos campos, sin fecha. */
function uxFecha(clave) {      // fecha ("2 dic 26", INTEGRACION 8-dic) del archivo de la corrida; '' si datos.json no la trae
  const a = ((D.versionDatos || {}).archivos || []).find(x => x && (x.clave === clave || String(x.clave || '').startsWith(clave)));
  return a && a.modificado ? fFecha(String(a.modificado).slice(0, 10)) : '';
}
const uxAl = f => f ? ' (al ' + f + ')' : '';
const CORTO = new Map([
  [FUENTE_UNID, 'Tu forecast: tu formulario vigente del ciclo más lo que guardes en este portal'],
  [FUENTE_ALG, `Pronóstico estimado: el algoritmo de Brinova (promedio de 3, 6 y 12 meses de venta real × temporada), con venta hasta ${mll(D.corte)}${uxFecha('FCST_ALGORITMO') ? ', calculado el ' + uxFecha('FCST_ALGORITMO') : ''}`],
  [FUENTE_PRECIO, 'Precio de lista de cada distribuidor (lista de precios de Brinova)' + uxAl(uxFecha('MAESTROS'))],
  [FUENTE_BHIST, 'Forecast registrado: el número oficial que quedó en tu formulario de cada mes'],
  [FUENTE_REAL, `Venta real: el reporte de ventas de cada distribuidor, el escáner de las cadenas o la facturación directa, con meses completos hasta ${mll(D.corte)}`],
  [FUENTE_SI, 'Sell in: lo que Brinova facturó en Softland' + (D.avanceHasta ? ' (al ' + fFecha(D.avanceHasta) + ')' : uxAl(uxFecha('DATA_SELL_IN')))],
  [FUENTE_SI_PZ, 'Sell in: lo que Brinova facturó en Softland, en piezas' + (D.avanceHasta ? ' (al ' + fFecha(D.avanceHasta) + ')' : uxAl(uxFecha('DATA_SELL_IN')))],
]);
const distTxt = () => S.dist === 'TODOS' ? 'todos tus distribuidores' : S.dist;
/* versionDatos: v2 = {sello, generado, archivos:[{clave, archivo, modificado}]}; se acepta también {archivo: fecha} */
function filasVersion() {
  const v = D.versionDatos; if (!v) return [];
  if (Array.isArray(v.archivos)) return v.archivos.map(a => [esc(a.clave) + `<br><span class="small muted">${esc(String(a.archivo || '').split('/').slice(-2).join('/'))}</span>`, esc(String(a.modificado || '—').slice(0, 16))]);
  return Object.entries(v).filter(([, f]) => typeof f !== 'object').map(([k, f]) => [esc(k), esc(String(f).replace('T', ' ').slice(0, 16))]);
}
const selDist = () => P.filter(enDist);
/* 0.4.0: "tu forecast pasado" en una frase para el KAM */
const pctN = v => ok(v) ? nf.format(Math.max(0, Math.round(v * 100))) + ' %' : '—';
/* UX-1130: el sesgo en palabras del KAM (antes "sesgo +39 % contra compras"); el número con signo queda en el title y en el diálogo */
const sesgoTxt = v => { if (!ok(v)) return ''; const r = Math.round(v * 100); return r === 0 ? 'tu forecast quedó igual a lo comprado' : `tu forecast quedó ${nf.format(Math.abs(r))} % ${r > 0 ? 'arriba' : 'abajo'} de lo comprado`; };
/* medida principal (precisionKam.principal, 24/11): número grande = acierto trimestral contra el sell in, al lado su sesgo.
   Sin "principal" (datos viejos) queda lo de antes: acierto trimestral y sesgo contra la venta real. */
const PKP = (D.precisionKam || {}).principal || null;
const BASE_SI = !!PKP && /sell ?in/i.test(PKP.base || PKP.sesgo || '');
const pkMed = pk => pk ? pk[(PKP && PKP.medida) || 'accTrimSellIn'] : null;
const pkSes = pk => pk ? pk[(PKP && PKP.sesgo) || 'sesgoReal'] : null;
const BASE_TXT = BASE_SI ? 'las compras del distribuidor' : 'la venta real';
/* acierto = 1 − Σ|sell in − forecast| ÷ Σ sell in: si el error pasa de lo comprado da 0 (piso), y sin compras no hay base. Nunca un 0 % a secas. */
function aciertoEst(v, base) { if (!ok(v) || !(base > 0)) return 'sinbase'; return v <= 0.005 ? 'piso' : 'ok'; }
function aciertoTxt(v, base, corto) { const e = aciertoEst(v, base); return e === 'sinbase' ? 'sin base' : e === 'piso' ? (corto ? 'error mayor que las compras' : 'sin acierto: el error superó las compras del distribuidor') : pctN(v); }
function tendTxt(s) { if (!ok(s)) return 'sin datos suficientes para medir el sesgo'; const r = Math.round(Math.abs(s) * 100); return r < 5 ? 'forecast alineado con ' + BASE_TXT : `forecast ${nf.format(r)} % ${s > 0 ? 'por encima' : 'por debajo'} de ${BASE_TXT}`; }
function frasePasado(pk) {
  const v = pkMed(pk), e = aciertoEst(v, pk && pk.sellInPz), t = tendTxt(pkSes(pk));
  const a = e === 'ok' ? `Acierto trimestral de ${pctN(v)} contra las compras del distribuidor` : e === 'piso' ? 'Sin acierto trimestral: el error superó las compras del distribuidor' : '';
  return a ? a + '; ' + t : t.charAt(0).toUpperCase() + t.slice(1);
}
/* meses fuera de la medición, con su motivo (mesesExcluidosDetalle, 24/11). Datos viejos: solo la lista, que entonces era "reporte" */
const ORIGEN_EXCL = { forecastKam: 'formulario del KAM en 0', reporte: 'sin reporte o incompleto' };
function exclusiones(pk) {
  const det = (pk && pk.mesesExcluidosDetalle) || [];
  if (!det.length) return (pk && pk.mesesExcluidos || []).length ? [{ origen: 'reporte', meses: pk.mesesExcluidos.slice().sort(), xs: [] }] : [];
  const g = new Map();      // QA M4: se agrupa por motivo y por distribuidores, para decir a quién aplica cada mes
  det.forEach(x => { const cl = (x.clases || []).slice().sort(), k = (x.origen || 'reporte') + '|' + cl.join(','); if (!g.has(k)) g.set(k, { origen: x.origen || 'reporte', clases: cl, meses: [], xs: [] });
    const o = g.get(k); if (!o.meses.includes(x.mes)) o.meses.push(x.mes); o.xs.push(x); });
  return [...g.values()].map(o => { o.meses.sort(); return o; });
}
function quienTxt(cls) {
  if (!cls || !cls.length || cls.length >= D.clases.length) return '';
  const resto = D.clases.filter(c => !cls.includes(c));
  return cls.length > D.clases.length / 2 && resto.length <= 3 ? 'todos menos ' + lista(resto) : 'solo ' + lista(cls);
}
const exclTxt = pk => { const ex = exclusiones(pk); return ex.length ? 'no cuentan ' + ex.map(e => { const q = quienTxt(e.clases); return lista(e.meses.map(ml)) + ' (' + (ORIGEN_EXCL[e.origen] || e.origen) + (q ? '; ' + q : '') + ')'; }).join(' ni ') : ''; };
const exclBI = pk => exclusiones(pk).flatMap(e => e.xs.map(x => `<li><b>${esc(ml(x.mes))}</b> · ${esc(x.origen || '')}${x.clases ? ' · ' + esc(x.clases.join(', ')) : ''}: ${esc(x.motivo || x.nota || '')}${x.por ? ' (' + esc(x.por) + (x.fecha ? ', ' + esc(x.fecha) : '') + ')' : ''}</li>`)).join('');
/* tabla de los bloques de 3 meses (solo BI) */
function tablaTrim(pk) {
  const bl = (D.precisionKam || {}).trimestres, fs = pk && pk.trimestres; if (!Array.isArray(bl) || !Array.isArray(fs) || !fs.length) return '';
  return '<table class="dx-tab"><tbody><tr><td><b>Trimestre</b></td><td><b>Forecast · sell in · error (pz) · acierto · sesgo</b></td></tr>' + fs.map((x, i) => `<tr><td>${esc(rango(bl[i] || []))}</td><td>${fN(x.fcstPz)} · ${fN(x.sellInPz)} · ${fN(x.errPz)} · ${aciertoTxt(x.acierto, x.sellInPz, true)} · ${ok(x.sesgo) ? fP(x.sesgo) : '—'}</td></tr>`).join('') + '</tbody></table>';
}
/* ---------- 070-PRECISION · precisión del forecast = FCST ACC PM del reporte Forecast y PRM (datos.json › accPm) ----------
   ACC PM = 1 − Σ por producto base (Cod. Entrada) de |Σ meses sell in − Σ meses forecast| ÷ Σ forecast, piso 0; vacío sin forecast ni compras.
   El KAM elige desde–hasta entre los meses cerrados (máximo accPm.maxMeses = 12); se rehace aquí con el filtro de la página:
   distribuidor (S.dist), producto del gráfico (S.prod + prodAlcance) o categoría (S.cat). Con "Todos" suma todas las clases del KAM
   (como el reporte, también las que no están en la página) y los errores de un distribuidor compensan los de otro dentro del mismo producto.
   Se quitan de los dos lados los meses de accPm.excluir (formulario del KAM en 0 por error); el reporte de Power BI no los quita.
   Sin accPm (datos viejos) la tarjeta queda como antes (precisionKam). */
const AP = D.accPm && Array.isArray(D.accPm.meses) && D.accPm.meses.length && Array.isArray(D.accPm.filas) ? D.accPm : null;
const ACCR = { desde: null, hasta: null, aviso: '' };
const LS_ACC = 'portal-accpm-' + CID;
const nfP1 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const pct1 = v => ok(v) ? nfP1.format(Math.max(0, Math.round(v * 1000) / 10)) + ' %' : '—';      // como el reporte: 0,0 %
function accSetRango(desde, hasta, cambio) {
  const ms = AP.meses, N = AP.maxMeses || 12, def = AP.defecto || [ms[Math.max(0, ms.length - N)], ms[ms.length - 1]];
  if (!ms.includes(desde)) desde = def[0];
  if (!ms.includes(hasta)) hasta = def[1];
  if (desde > hasta) { if (cambio === 'hasta') desde = hasta; else hasta = desde; }
  let i0 = ms.indexOf(desde), i1 = ms.indexOf(hasta);
  ACCR.aviso = '';
  if (i1 - i0 + 1 > N) {
    if (cambio === 'desde') i1 = i0 + N - 1; else i0 = i1 - N + 1;
    ACCR.aviso = `Se pueden medir hasta ${N} meses: el rango quedó en ${ml(ms[i0])} – ${ml(ms[i1])}.`;
  }
  ACCR.desde = ms[i0]; ACCR.hasta = ms[i1];
  try { localStorage.setItem(LS_ACC, JSON.stringify({ desde: ACCR.desde, hasta: ACCR.hasta })); } catch (e) { }
}
if (AP) { let g = null; try { g = JSON.parse(localStorage.getItem(LS_ACC) || 'null'); } catch (e) { } accSetRango(g && g.desde, g && g.hasta, 'hasta'); ACCR.aviso = ''; }
const accMeses = () => AP.meses.slice(AP.meses.indexOf(ACCR.desde), AP.meses.indexOf(ACCR.hasta) + 1);
/* alcance de la tarjeta: el mismo que las otras tarjetas (selGraf) más la categoría de la lista cuando no hay producto elegido */
function accAlcance() {
  if (S.prod) { const a = prodAlcance(); return { clases: a === 'TODOS' ? null : [a], grupo: S.prod, cat: '' }; }
  return { clases: S.dist === 'TODOS' ? null : [S.dist], grupo: null, cat: S.cat || '' };
}
function accAlcanceTxt(al) {
  const dst = al.clases ? al.clases.join(', ') : 'todos tus distribuidores';
  if (al.grupo) { const p = P.find(x => x.grupo === al.grupo); return (p ? p.nombre : al.grupo) + ' · ' + dst; }
  return dst + (al.cat ? ' · categoría ' + al.cat : '');
}
function accPmCalc(al, excluir = true, desde = ACCR.desde, hasta = ACCR.hasta) {
  const ms = AP.meses, i0 = ms.indexOf(desde), i1 = ms.indexOf(hasta);
  const fuera = new Set(excluir ? (AP.excluir || []).map(x => x.clase + '|' + x.mes) : []);
  const e = new Map();
  for (const [ci, ei, pid, cat, f, r] of AP.filas) {
    const cl = AP.clases[ci];
    if (al.clases && !al.clases.includes(cl)) continue;
    if (al.grupo && !(pid && PID[pid] && PID[pid].grupo === al.grupo)) continue;
    if (al.cat && cat !== al.cat) continue;
    let sf = 0, sr = 0;
    for (let i = i0; i <= i1; i++) { if (fuera.has(cl + '|' + ms[i])) continue; sf += f[i] || 0; sr += r[i] || 0; }
    const t = e.get(ei) || [0, 0]; t[0] += sf; t[1] += sr; e.set(ei, t);
  }
  let F = 0, R = 0, desv = 0;
  e.forEach(t => { F += t[0]; R += t[1]; desv += Math.abs(t[1] - t[0]); });
  const acc = !F && !R ? null : F ? Math.max(0, 1 - desv / F) : 0;
  const top = [...e.entries()].map(([ei, t]) => ({ ei, f: t[0], r: t[1], d: Math.abs(t[1] - t[0]) })).filter(x => x.d > 0).sort((a, b) => b.d - a.d).slice(0, 5);
  return { acc, F, R, desv, sesgo: R > 0 ? F / R - 1 : null, top };
}
/* meses quitados que tocan el alcance y el rango, agrupados por mes: [{mes, clases, motivo}] */
function accExcl(al) {
  const g = new Map();
  (AP.excluir || []).forEach(x => { if (x.mes < ACCR.desde || x.mes > ACCR.hasta || (al.clases && !al.clases.includes(x.clase))) return;
    if (!g.has(x.mes)) g.set(x.mes, { mes: x.mes, clases: [], motivo: x.motivo || '' }); g.get(x.mes).clases.push(x.clase); });
  return [...g.values()].sort((a, b) => a.mes < b.mes ? -1 : 1);
}
const accExclTxt = ex => ex.length ? 'Sin contar ' + lista(ex.map(x => ml(x.mes))) + ': el formulario del KAM quedó en 0 por error' + (quienTxt(ex[0].clases) ? ' (' + quienTxt(ex[0].clases) + ')' : '') + ', así que ese mes no se compara.' : '';
const accEntrada = ei => { const x = (AP.entradas || [])[ei] || []; return String(x[1] || x[0] || '—').replace(/^MASTER\s+/i, ''); };
function accSelector() {
  const op = sel => AP.meses.map(m => `<option value="${m}"${m === sel ? ' selected' : ''}>${esc(mll(m))}</option>`).join('');
  return `<fieldset class="acc-rango"><legend>Meses a medir <span class="muted">(meses cerrados, máximo ${AP.maxMeses || 12})</span></legend>`
    + `<div class="acc-f"><label for="acc-desde">Desde</label><select id="acc-desde" name="acc-desde">${op(ACCR.desde)}</select></div>`
    + `<div class="acc-f"><label for="acc-hasta">Hasta</label><select id="acc-hasta" name="acc-hasta">${op(ACCR.hasta)}</select></div>`
    + `<button type="button" class="chip" data-accdef>Últimos ${AP.maxMeses || 12} meses</button></fieldset>`
    + `<p class="acc-aviso" role="status" aria-live="polite">${esc(ACCR.aviso)}</p>`;
}
function expAccPm() {
  const al = accAlcance(), x = accPmCalc(al), ex = accExcl(al), sinEx = ex.length ? accPmCalc(al, false) : null, ms = accMeses();
  const pk = precKam(al.clases && al.clases.length === 1 ? al.clases[0] : 'TODOS');
  const fueraP = (AP.clasesFueraDelPortal || []).filter(c => !al.clases || al.clases.includes(c));
  return { t: 'Precisión del forecast', v: x.acc == null ? 'Sin datos' : pct1(x.acc), u: x.acc == null ? 'no hubo forecast ni compras en esos meses' : 'de acierto · ' + rango(ms),
    que: accSelector() + `<p>Compara el forecast registrado para cada mes con lo que Brinova facturó al distribuidor (sell in), producto por producto, sumando los ${ms.length} meses elegidos en <b>${esc(accAlcanceTxt(al))}</b>. Es la misma asertividad del reporte Forecast y PRM.</p>`
      + (ex.length ? `<p class="small muted">${esc(accExclTxt(ex))}</p>` : ''),
    filas: [['Forecast registrado', fN(x.F) + ' u'], ['Compras del distribuidor (sell in)', fN(x.R) + ' u'], ['Desvío sumado producto por producto', fN(x.desv) + ' u'],
      ['Precisión del forecast', pct1(x.acc), 1], ['Sesgo (forecast contra compras)', ok(x.sesgo) ? flecha(x.sesgo) + fP(x.sesgo) : '—']]
      .concat(sinEx ? [['Contando ' + lista(ex.map(e => ml(e.mes))) + ' (como el reporte de Power BI)', pct1(sinEx.acc)]] : [])
      .concat(x.top.length ? [['<b>Dónde está el mayor desvío</b>', '<b>forecast · compras</b>']].concat(x.top.map(t => [esc(accEntrada(t.ei)), fN(t.f) + ' · ' + fN(t.r) + ' u'])) : []),
    fuentes: [FUENTE_BHIST, FUENTE_SI],
    bi: `<div class="formula">ACC PM = 1 − Σ<sub>Cod. Entrada</sub> |Σ<sub>meses</sub> sell in − Σ<sub>meses</sub> forecast| ÷ Σ forecast (piso 0; vacío sin forecast ni sell in) · sesgo = Σ forecast ÷ Σ sell in − 1</div>`
      + `<p>${esc(AP.regla || '')}</p><p>Unidad: ${esc(AP.unidad || '')}. Rango ${esc(ACCR.desde)}..${esc(ACCR.hasta)} (${ms.length} meses; disponibles ${esc(AP.meses[0])}..${esc(AP.meses[AP.meses.length - 1])}). Desvío ${fN(x.desv)} ÷ forecast ${fN(x.F)}.</p>`
      + (ex.length ? '<p>Excluidos de los dos lados:</p><ul>' + ex.map(e => `<li><b>${esc(ml(e.mes))}</b> · ${esc(e.clases.join(', '))}: ${esc(e.motivo)}</li>`).join('') + '</ul>' : '')
      + (fueraP.length ? `<p>Incluye clases del KAM que no están en la página (hoja X de MAESTROS): ${esc(fueraP.join(', '))}.</p>` : '')
      + (pk ? `<p>Medida anterior de la página (12 meses fijos, en piezas): acierto trimestral contra el sell in ${ok(pk.accTrimSellIn) ? pct1(pk.accTrimSellIn) : '—'}, sesgo ${fP(pk.sesgoSellIn)}; precisión contra la demanda ${ok(pk.accReal) ? pct1(Math.max(0, pk.accReal)) : '—'}.</p>` : ''),
    tec: 'datos.json → accPm.filas [clase, entrada, producto, categoría, forecast[24], sell in[24]] · accPm.excluir · Power BI: [FCST ACC PM] sobre \'Desviaciones PM\'',
    nota: 'Para mejorar la precisión, revisa primero los productos con mayor desvío: un mes alto se compensa con otro bajo del mismo producto, pero un producto no compensa a otro.' };
}
/* precisión de una clase con el rango elegido (tabla de distribuidores) */
const accPmClase = cl => AP ? accPmCalc({ clases: [cl], grupo: null, cat: '' }) : null;
/* ---------- 9-dic · modo cálculo (vista de avance de jefatura y BI, web/portal.js › avance) ----------
   Con la captura guardada (lineas = captura_<ciclo>.json › lineas) como "remote" y nada sin guardar, devuelve lo mismo que muestran las tarjetas del
   Resumen con todos los distribuidores: "Tu forecast" (resumen().kam), "vs estimado" (difK contra algC) y el avance de productos listos (k72Cuenta,
   app_9). Sale aquí, antes de cualquier oyente de documento o pintura: no toca la página. Montos en ₡ (precio de lista); los textos con fC en ₡ y,
   si el KAM tiene tipo de cambio (exportación), también en US$ como los ve él. */
if (CALCULO) {
  remote = CALCULO.lineas && typeof CALCULO.lineas === 'object' ? CALCULO.lineas : {};
  const r = resumen(P), n = k72Cuenta(k72Prods('TODOS')), mon0 = MON.usd ? 'USD' : 'CRC';
  const usdDef = !!MON.tc && !!D.usd && D.usd.porDefecto === 'USD' && D.clases.every(c => (D.usd.clases || []).includes(c));
  const textos = m => { monSet(m); return { kam: fC(r.kam), est: fC(r.algC), estTodo: fC(r.alg) }; };
  const crc = textos('CRC'), usd = MON.tc ? textos('USD') : null; monSet(mon0);
  return { kam: D.kam, ciclo: D.ciclo, generado: D.generado || null, meses: MK.slice(), mesesTxt: fMeses(MK), capturaHasta: CAP_HASTA, vencido: VENCIDO,
    forecast: r.kam, estimado: r.algC, estimadoTodo: r.alg, dif: r.difK, difTxt: r.difK == null ? '—' : flecha(r.difK) + fP(r.difK), pz: r.pzk,
    sinFcst: r.sinFcst.slice(), sinFcstTxt: r.sinFcst.length ? fMeses(r.sinFcst) : '', tc: MON.tc, usdPorDefecto: usdDef, crc, usd,
    listos: n.cerrado, progreso: n.progreso, pendientes: n.pendiente, productos: n.total };
}
document.addEventListener('change', ev => {
  const id = ev.target && ev.target.id;
  if (AP && id === 'f-cat') { setTimeout(() => { if (S.vista === 'tendencia') pintarKpis(); }, 0); return; }      // la tarjeta sigue la categoría (S.cat lo pone app_3 › change)
  if (!AP || (id !== 'acc-desde' && id !== 'acc-hasta')) return;
  accSetRango($('#acc-desde').value, $('#acc-hasta').value, id === 'acc-desde' ? 'desde' : 'hasta');
  accRefrescar(id);
});
document.addEventListener('click', ev => {
  const t = ev.target.closest && ev.target.closest('[data-accdef]'); if (!t || !AP) return;
  accSetRango(AP.defecto[0], AP.defecto[1], 'hasta'); accRefrescar('acc-hasta');
});
function accRefrescar(foco) {
  if (S.vista === 'tendencia') pintarKpis();
  if (S.vista === 'distribuidores') pintarDistribuidores();
  const d = $('#dx'); if (d && d.open) { abrirExp(EXP.k_sesgo()); const el = $('#' + foco); if (el) el.focus(); }
}
const EXP = {
  k_kam() {
    const sel = selDist(), r = resumen(sel), top = sel.map(p => [p, kamValM(p, MK)]).filter(x => x[1] > 0).sort((a, b) => b[1] - a[1]).slice(0, 5);
    return { t: 'Tu forecast · meses de captura', v: fC(r.kam), u: 'colones a precio de lista',
      que: `Lo que esperas vender en <b>${rango(MK)}</b> en ${esc(distTxt())}: tu formulario vigente más lo que cambies aquí. No incluye ${mll(MC)} (mes en curso, solo lectura).`,
      formula: 'Suma de todos los códigos y meses: unidades del código × su precio de lista',
      filas: [['En piezas (unidad estándar)', fN(r.pzk) + ' pz'], ['Pronóstico estimado, mismos meses' + (r.sinFcst.length ? ' (sin ' + esc(r.sinFcst.map(ml).join(', ')) + ')' : ''), fC(r.algC)], ['Diferencia contra el pronóstico estimado', flecha(r.difK) + fP(r.difK)]]
        .concat(top.map(([p, v]) => ['· ' + esc(p.nombre) + ' (' + esc(p.clase) + ')', fC(v)])),
      fuentes: [FUENTE_UNID, FUENTE_PRECIO], tec: 'productos[].codigos[].kam (unidades del formulario) × .precio',
      nota: [r.sinPrecio ? `${r.sinPrecio} productos no tienen precio de lista: no suman colones.` : '', r.sinFcst.length ? `${esc(r.sinFcst.map(mll).join(', '))}: todavía no hay formulario ni capturaste ese mes, así que no tiene forecast tuyo. Queda fuera de la comparación hasta que captures algo.` : ''].filter(Boolean).join(' ') };      // 0.9.16
  },
  k_alg() {
    const sel = selDist(), r = resumen(sel);
    return { t: 'Pronóstico estimado · meses de captura', v: fC(r.alg), u: 'colones a precio de lista',
      que: `Lo que propone el motor para <b>${rango(MK)}</b> en ${esc(distTxt())}, a partir de la demanda real. Es tu punto de partida, no tu número.`,
      formula: 'Suma de todos los productos y meses: piezas del pronóstico estimado × precio de lista por pieza',
      filas: [['En piezas (unidad estándar)', fN(r.pza) + ' pz'], ['Productos', fN(sel.length)], ['Cálculo por producto', 'base × temporada, con reglas (ver “Cómo se calcula”)']],
      fuentes: [FUENTE_ALG, FUENTE_PRECIO], tec: 'productos[].alg (piezas por mes) × productos[].precioPz' };
  },
  k_venta3() {
    const sel = selDist(), r = resumen(sel), tri = MH.slice(-3), ly = tri.map(m => addM(m, -12)), t = r.d3ly ? r.d3 / r.d3ly - 1 : null;
    return { t: 'Venta real de los últimos 3 meses', v: fC(r.d3), u: 'colones a precio de lista',
      que: `La demanda real de ${rango(tri)} en ${esc(distTxt())}, comparada con los mismos meses del año anterior.`,
      formula: 'Suma de todos los productos: piezas vendidas en los 3 meses × precio de lista por pieza',
      filas: [[rango(tri), fC(r.d3)], [rango(ly), fC(r.d3ly)], ['Variación', flecha(t) + fP(t), 1]],
      fuentes: [...new Set(sel.map(p => p.clase))].slice(0, 8).map(fuenteLarga),
      tec: 'productos[].d3 y .d3ly (piezas) × .precioPz', nota: 'Se valora a precio de lista para poder sumar productos distintos; las piezas de cada producto están en su detalle.' };
  },
  k_doh() {
    const sel = selDist(), r = resumen(sel), st = sel.filter(p => p.inv);
    const cl = [...new Set(st.map(p => p.clase))];
    const uk = umbral(S.dist);      // 0.5.1: umbrales de la clase o, con todos los distribuidores, de la selección completa
    const enT = cl.length && cl.every(esTiendas);      // 099-MODERNO: solo cadenas con inventario de tiendas
    const enC = enT && cl.every(c => cediSuma(c) && hayCedi(c));      // rediseño 8-dic (§3.5): sin CEDI reportado no dice "+ CEDI"      // 0.9.18: el CEDI suma (dato del generador)
    return { t: enC ? 'Días de inventario de la cadena' : enT ? 'Días de inventario en las tiendas' : 'Días de inventario en el distribuidor', v: r.doh == null ? 'No aplica' : diasTxt(r.doh) + '', u: r.doh == null ? '' : 'días de venta que cubre el inventario',
      que: r.doh == null ? 'Venta directa o cadenas sin inventario: no hay inventario que medir.' : enT ? `Días que alcanza el inventario ${enC ? 'de la cadena (sus tiendas en la foto semanal + su CEDI)' : 'de las tiendas (foto semanal)'} al ritmo de venta de sus tiendas (${st.length} productos con inventario). ${esc(invCadTxt(cl))} ${esc(k83VentanaSel(st))}` : `Días que alcanza el inventario al ritmo de venta del distribuidor (${st.length} productos con inventario). ${esc(k83VentanaSel(st))}`,
      formula: 'piezas en inventario del último corte ÷ (piezas vendidas en los meses completos ÷ (meses × 30,4 días))',
      filas: r.doh == null ? [] : (() => { const x = r.dip || { invPz: r.invPz, ventaPz: r.ventaPz, ventaDiariaPz: r.vdPz };      // 0.4.0: en piezas (diasInventarioPz), no a precio de lista
        const prog = r.progPz > 0 ? [['Pedidos programados (' + r.progOrd.size + ' ' + (r.progOrd.size === 1 ? 'orden' : 'órdenes') + '; no suman días)', fN(r.progPz) + ' pz · ' + fN(r.progCajas) + ' cajas']] : [];
        const comp = r.invTrPz > 0 ? [['En el distribuidor (último corte)', fN(r.invDistPz) + ' pz'], ['En tránsito (órdenes que cuentan)', fN(r.invTrPz) + ' pz'], ['Inventario total', fN(r.invPz) + ' pz']] : [['Inventario', fN(x.invPz) + ' pz']];
        return comp.concat([['Venta de los meses completos de esos productos', fN(x.ventaPz) + ' pz'], ['Meses usados', cl.map(c => esc(c) + ': ' + mesesDoh(c).map(ml).join(', ') + (invViejo(c) ? ' (terminan en el mes del corte)' : '')).join('<br>') + (st.some(p => baseDoh(p).n === 6) ? '<br>6 meses en los productos con un mes sin venta' : '')], ['Venta diaria', fN1(x.ventaDiariaPz) + ' pz'], ['Días de inventario', fN(r.doh), 1], ['Valor del inventario a precio de lista', fC(r.inv)]]).concat(prog); })(),
      bi: r.dip ? `<p>Días de la ${S.dist === 'TODOS' ? 'selección completa' : 'clase'} tomados de diasInventarioPz (${fN(r.dip.productos)} productos${r.dip.fecha ? ', corte ' + fFecha(r.dip.fecha) : ''}). ${esc((D.diasInventarioPz || {}).regla || '')}</p>` : '<p>Calculado en la página: Σ inventario pz ÷ Σ (venta pz de los meses completos ÷ días), sin precio de lista.</p>',
      fuentes: ['Reporte de inventario de cada distribuidor (inventario unificado), convertido a piezas con la misma regla de unidades que la venta', 'Cortes: ' + (cl.length ? cl.map(c => esc(c) + ' ' + esc(fInv(c, D.distribuidores[c].invFecha)) + ' (' + D.distribuidores[c].invCortes + ' cortes)').join(' · ') : '—')],      // 0.9.19: + foto real
      nota: `${r.invTrPz > 0 && reglaTransito() ? 'Tránsito que cuenta: ' + esc(reglaTransito()) + '. ' : ''}${r.progPz > 0 ? PROG_KAM + BI(' Regla completa: ' + esc(reglaProgramados())) + ' ' : ''}${umbralFuente()}. ${uk.sinRegla ? 'Sin regla de días todavía: los días se muestran sin color.' : `Regla${uk.mixto ? ' (promedio ponderado por la venta diaria de cada ' + palabraClase({ min: true }) + ')' : ''}: ${reglaTxt(reglaInventario(S.dist))}; menos del mínimo = riesgo de quiebre; más del máximo = sobrestock; más del exceso = exceso.`}` };      // rediseño 8-dic (§3.4)
  },
  k_sesgo() {
    if (AP) return expAccPm();      // 070-PRECISION: ACC PM con selector de meses; sin accPm (datos viejos), lo de antes
    const sel = selDist(), r = resumen(sel), pk = r.pk;
    if (pk) {      // 0.4.0: el KAM ve la medida principal (acierto trimestral contra el sell in) con su sesgo al lado; métricas, fórmulas, trimestres y regla quedan para BI
      const tab = fs => '<table class="dx-tab"><tbody>' + fs.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('') + '</tbody></table>';
      const v = pkMed(pk), ex = exclTxt(pk);
      return { t: 'Forecast anterior (KAM)', v: aciertoTxt(v, pk.sellInPz), u: aciertoEst(v, pk.sellInPz) === 'ok' ? 'acierto trimestral contra las compras del distribuidor' : '',
        que: `${ml(pk.desde)} – ${ml(pk.hasta)} en ${esc(distTxt())}. ${esc(frasePasado(pk))}.${ex ? ' ' + esc(ex.charAt(0).toUpperCase() + ex.slice(1)) + '.' : ''}`,
        filas: [['Forecast registrado', fN(pk.fcstPz) + ' pz'], ['Compras del distribuidor (sell in)', fN(pk.sellInPz) + ' pz'], ['Venta real (demanda)', fN(pk.realPz) + ' pz'],
          ['Acierto por trimestre', aciertoTxt(v, pk.sellInPz, true), 1], ['Sesgo contra ' + BASE_TXT, ok(pkSes(pk)) ? flecha(pkSes(pk)) + fP(pkSes(pk)) : '—']],
        fuentes: [FUENTE_BHIST, FUENTE_REAL, FUENTE_SI],
        bi: `<p>Ventana ${ml(pk.desde)} – ${ml(pk.hasta)}: ${pk.meses} meses${pk.mesesConForecast != null ? ', ' + pk.mesesConForecast + ' con forecast' : ''}. Medida principal: ${esc((PKP && PKP.texto) || 'acierto trimestral (datos sin precisionKam.principal)')}.</p>`
          + (exclBI(pk) ? '<p>Meses excluidos de los dos lados:</p><ul>' + exclBI(pk) + '</ul>' : '')
          + '<div class="formula">sesgo = Σ forecast ÷ Σ base − 1 · error (WAPE) = Σ |base − forecast| ÷ Σ base · precisión = 1 − Σ |venta real − forecast| ÷ Σ forecast (FCST ACC de Power BI) · acierto trimestral = 1 − Σ |sell in − forecast| ÷ Σ sell in, por producto en bloques fijos de 3 meses (piso 0)</div>'
          + tab([['Sesgo contra la venta', flecha(pk.sesgoReal) + fP(pk.sesgoReal)], ['Error típico (WAPE) contra la venta', ok(pk.wapeReal) ? nf.format(pk.wapeReal * 100) + ' %' : '—'], ['Precisión contra la venta (FCST ACC)', ok(pk.accReal) ? nf.format(pk.accReal * 100) + ' %' : '—'],
            ['Sesgo contra el sell in', flecha(pk.sesgoSellIn) + fP(pk.sesgoSellIn)], ['WAPE contra el sell in', ok(pk.wapeSellIn) ? nf.format(pk.wapeSellIn * 100) + ' %' : '—'], ['Precisión contra el sell in', ok(pk.accSellIn) ? nf.format(pk.accSellIn * 100) + ' %' : '—'], ['Acierto trimestral contra el sell in (valor crudo)', ok(pk.accTrimSellIn) ? nf2.format(pk.accTrimSellIn) : '—']])
          + tablaTrim(pk)
          + ((D.precisionKam || {}).regla ? `<p>${esc(D.precisionKam.regla)}</p>` : ''),
        tec: 'datos.json → precisionKam' + (S.dist === 'TODOS' ? '.total' : '.porClase[' + esc(S.dist) + ']') + ' (en piezas) · principal · trimestres · mesesExcluidosDetalle', nota: 'Referencia de calibración: si el sesgo es positivo de forma recurrente, conviene revisar primero los productos de mayor volumen.' };
    }
    return { t: 'Forecast anterior (KAM) contra la venta', v: fP(r.sesgo), u: 'sesgo, últimos 12 meses cerrados',
      que: `Compara el forecast registrado en el formulario para cada mes (el oficial de ese mes, BHIST) contra la demanda real, de ${rango(r.L12)}. Positivo = forecast por encima de la venta. Solo cuenta meses y productos donde diste forecast.`,
      formula: 'sesgo = Σ forecast ÷ Σ venta real − 1 · precisión = 1 − Σ |venta real − forecast| ÷ Σ forecast (como FCST ACC de Power BI)',
      filas: [['Tu forecast de esos meses', fC(r.kp)], ['Venta real (demanda) de esos meses', fC(r.rl)], ['Sesgo contra la venta', flecha(r.sesgo) + fP(r.sesgo), 1], ['Precisión contra la venta', r.prec == null ? '—' : nf.format(r.prec * 100) + ' %'], ['Referencia: sell in (facturado) de esos meses', fC(r.si)], ['Sesgo contra el sell in', flecha(r.sesgoSI) + fP(r.sesgoSI)]],
      fuentes: [FUENTE_BHIST, FUENTE_REAL, FUENTE_SI],
      tec: 'productos[].kamPasadoPz, .real y .sellIn (piezas) × .precioPz, producto por producto y mes por mes',
      nota: 'Referencia de calibración: si el sesgo es positivo de forma recurrente, conviene revisar primero los productos de mayor volumen. El error se suma producto por producto: un producto por encima no compensa a otro por debajo.' };
  },
  k_curso() {
    const sel = selDist(), r = resumen(sel);
    const fo = (D.formularios || {})[MC];
    return { t: 'Mes en curso: ' + mll(MC), v: fC(r.curso), u: OFICIAL_CURSO ? 'forecast oficial a precio de lista' : 'forecast vigente a precio de lista',
      que: `${esc(mll(MC).replace(/^./, c => c.toUpperCase()))} ya está en curso: su forecast no cambia en esta captura (${rango(MK)}).`,
      filas: r.conAvance ? [['Facturado en ' + ml(MC) + ' hasta el ' + fFecha(D.avanceHasta), fC(r.avance)], ['Avance contra el forecast del mes', r.curso ? nf.format(r.avance / r.curso * 100) + ' %' : '—', 1]] : [],
      fuentes: ['Tu formulario oficial de ' + ml(MC)].concat(r.conAvance ? ['Avance: lo que Brinova lleva facturado en el mes'] : []),
      bi: '<ul>' + [fo && fo.archivos && fo.archivos.length ? 'Formularios de la carpeta ' + esc(fo.carpeta) + ': ' + fo.archivos.map(esc).join(', ') : FUENTE_UNID].concat(r.conAvance ? ['Avance: DATA SELL IN (facturación de Brinova) del mes en curso, en piezas × precio de lista'] : []).map(x => `<li>${x}</li>`).join('') + '</ul>',
      tec: 'productos[].codigos[].kam[mes en curso]' + (r.conAvance ? ' · productos[].avanceSellInPz' : ''),
      nota: `Regla del horizonte: el mes en curso queda cerrado para captura; se abren los ${MK.length} meses siguientes. Todo el año sigue cargado y visible como referencia.` };
  },
  p_venta3(ds) {
    const p = PID[ds.p], f = fac(p), fa = falta3(p.clase), tri = fa.length ? meses3c(p.clase) : MH.slice(-3), t = tend(p);      // 0.9.18: meses completos de la clase
    return { t: 'Venta 3 meses · ' + p.nombre, v: fN1(p.d3 / f), u: uNom(p),
      que: `Demanda real de ${rango(tri)} en ${esc(p.clase)} (${esc(fuenteProd(p))}).${fa.length ? ` Falta el reporte de ${esc(faltaTxt(p.clase))}: no se cuenta como venta 0, se comparan los 3 meses completos más recientes.` : ''}`,
      formula: 'Suma de la venta real de los 3 meses completos más recientes',
      filas: tri.map(m => [ml(m), fN1((p.real[m] || 0) / f)]).concat(fa.length ? [[ml(fa[fa.length - 1]), 'falta el reporte: no cuenta']] : []).concat([['Total', fN1(p.d3 / f), 1], ['Mismos meses del año anterior', fN1(p.d3ly / f)], ['Variación', flecha(t) + fP(t)]]),
      fuentes: [fuenteLargaProd(p)], tec: `productos[].real (piezas) ÷ ${fN(f)} pz por ${S.unidad === 'pz' ? 'pieza' : String(presDe(p.princ) || 'unidad').toLowerCase()}` };
  },
  p_inv(ds) {
    const p = PID[ds.p], f = fac(p), i = p.inv;
    if (!i) return { t: 'Inventario · ' + p.nombre, v: p.sinInventario ? 'Sin inventario' : 'No aplica', u: '', que: tipoDe(p.clase) === 'sell in directo' ? 'Venta directa de Brinova: no hay inventario de distribuidor.' : tipoDe(p.clase) === 'sell out' ? sinInvSellOut(p.clase) : k83SinInvTxt(p) || 'El distribuidor no ha enviado inventario de este producto.' };
    const vd = dias(p) == null ? 0 : ventaDoh(p) / diasDoh(p), e = estInvP(p), up = umbral(p.clase);
    const ip = invPartes(p), ti = i.tiendas != null, ce = ti && cediSuma(p.clase) && hayCedi(p.clase);      // rediseño 8-dic (§3.5)      // 099-MODERNO: inventario de tiendas de la cadena · 0.9.18: + CEDI si suma
    return { t: 'Inventario y días · ' + p.nombre, v: k83Cant(ip.tot / f) + ' ' + uNom(p), u: ip.tr ? 'distribuidor al ' + fInv(p.clase, i.fecha) + ' + en tránsito' : ce ? 'tiendas + CEDI al ' + fFecha(i.fecha) : ti ? 'en tiendas al ' + fFecha(i.fecha) : 'al ' + fInv(p.clase, i.fecha),
      que: ip.tr ? `Inventario de ${esc(p.clase)} en su último corte más lo que viene en camino (órdenes en tránsito que cuentan), y cuántos días le alcanza.` : ce ? `Inventario de ${esc(p.clase)} (sus tiendas en la última foto semanal + su CEDI) y cuántos días le alcanza al ritmo de venta de sus tiendas (sell out).` : ti ? `Inventario en las tiendas de ${esc(p.clase)} en su última foto semanal y cuántos días le alcanza al ritmo de venta de sus tiendas (sell out).` : `Inventario de ${esc(p.clase)} en su último corte y cuántos días le alcanza.`,
      formula: 'días = inventario ÷ (venta de los meses completos ÷ (meses × 30,4 días))',
      filas: (ip.tr ? [['En el distribuidor (corte ' + fInv(p.clase, i.fecha) + ')', fN(ip.dist) + ' pz'], ['En tránsito (' + ip.ordenes.length + ' ' + (ip.ordenes.length === 1 ? 'orden' : 'órdenes') + ')', fN(ip.tr) + ' pz'], ['Inventario total', fN(ip.tot) + ' pz', 1]] : ce && i.pzCedi ? [['En las tiendas', fN(invTiendasPz(p)) + ' pz'], ['En el CEDI de la cadena', fN(i.pzCedi) + ' pz'], ['Inventario total', fN(ip.tot) + ' pz', 1]] : [['Inventario (piezas)', fN(ip.tot) + ' pz']]).concat([['Venta de ' + baseDoh(p).meses.map(ml).join(', ') + ' (piezas)', fN(ventaDoh(p)) + ' pz'], ['Ventana', esc(k83Ventana(p))], ['Venta diaria', nf1.format(vd) + ' pz por día'], ['Días de inventario', dias(p) == null ? k83SinDias(p) : fN(dias(p)), 1]]).concat(k83Reporte(i) ? [['Días según el reporte de ' + esc(i.dohFuenteDe.distribuidor), fN(i.dohFuente) + (i.dohFuenteDe.columna ? ' (' + esc(i.dohFuenteDe.columna) + ')' : '')]] : []).concat(progDe(p) ? [['Pedidos programados (no suman días)', fN(progDe(p).pz) + ' pz · ' + fN(progDe(p).cajas) + ' cajas']] : [])
        .concat(ti ? [['Tiendas que manejan el producto', fN(i.tiendas)], ['Tiendas en cero', fN(i.tiendasEnCero)]].concat(i.pzCedi && !ce ? [['En el CEDI de la cadena (aparte, no suma)', fN(i.pzCedi) + ' pz']] : []) : []),      // 0.9.18: si suma, va arriba en el desglose
      bi: tablaOrdenes(p) + (reglaTransito() ? `<p>Regla del tránsito: ${esc(reglaTransito())}</p>` : '') + (progDe(p) && reglaProgramados() ? `<p>Regla de pedidos programados: ${esc(reglaProgramados())}</p>` : ''),
      fuentes: [ti ? `Inventario de las tiendas${ce ? ' y del CEDI' : ''} de ${esc(p.clase)} (escáner, foto semanal; ${(D.distribuidores[p.clase] || {}).invCortes || 0} fotos; última ${fFecha(i.fecha)}), en piezas con el maestro de equivalencias del canal moderno`
        : `Reporte de inventario de ${esc(p.clase)} (${(D.distribuidores[p.clase] || {}).invCortes || 0} cortes; último ${fFecha(i.fecha)}), convertido a piezas con la regla de unidades del cluster`],
      tec: 'productos[].inv.pz / pzDistribuidor / pzTransito / pzTotal, .inv.hist, productos[].transito', nota: `${ip.tr && reglaTransito() ? 'Tránsito que cuenta: ' + esc(reglaTransito()) + ' ' : ''}Estado: ${e ? e[1] : 'sin dato'}. ${up.sinRegla ? esc(p.clase) + ' no tiene regla de días todavía: los días se muestran sin color.' : 'Regla de ' + esc(p.clase) + ' (la misma del pedido sugerido): ' + reglaTxt(reglaInventario(p.clase)) + '.'}` };      // rediseño 8-dic (§3.4)
  },
  p_alg(ds) {
    const p = PID[ds.p], f = fac(p);
    return { t: 'Pronóstico estimado · ' + p.nombre, v: fN1(algPz6(p) / f), u: uNom(p) + ' en ' + rango(MK),
      que: 'Suma de lo que propone el pronóstico estimado para los meses de captura (todas las presentaciones del producto).',
      formula: 'Suma de los meses de captura: base mensual × índice de temporada (con las reglas de compra esporádica y de 6 meses sin venta)',
      filas: MK.map(m => [ml(m), fN1((p.alg[m] || 0) / f)]).concat([['Total', fN1(algPz6(p) / f), 1], ['Valor a precio de lista', fC(pv(p, algPz6(p)))]]),
      fuentes: [FUENTE_ALG], tec: 'productos[].alg (piezas) · por código en productos[].codigos[].calc' };
  },
  p_kam(ds) {
    const p = PID[ds.p], f = fac(p), d = dif(p);
    return { t: 'Tu forecast · ' + p.nombre, v: fN1(kamPz6(p) / f), u: uNom(p) + ' en ' + rango(MK),
      que: 'Suma de tus unidades en los meses de captura, de todos los códigos del producto, convertidas a una sola unidad.',
      formula: 'Suma de códigos y meses: unidades del código × piezas por unidad, ÷ piezas de la unidad que se muestra',
      filas: p.codigos.filter(c => MK.some(m => kamU(c, m))).map(c => { const u = MK.reduce((a, m) => a + kamU(c, m), 0); return [esc(c.cod) + ' · ' + esc(cNom(c)), fN(u) + ' ' + esc(plural(presDe(c))) + ' × ' + fN(c.pzPorU) + ' = ' + fN(u * (c.pzPorU || 0)) + ' pz']; })
        .concat([['Total', fN(kamPz6(p)) + ' pz = ' + fN1(kamPz6(p) / f) + ' ' + uNom(p), 1], ['Contra el pronóstico estimado' + (MK.some(m => sinFcst(p, m)) ? ' (sin ' + esc(MK.filter(m => sinFcst(p, m)).map(ml).join(', ')) + ')' : ''), flecha(d) + fP(d)], ['Valor a precio de lista', fC(kamValM(p, MK))]])
        .concat(MK.filter(m => sinFcst(p, m)).map(m => [ml(m), 'sin forecast todavía: no hay formulario y no capturaste ese mes'])),      // 0.9.16
      fuentes: [FUENTE_UNID, FUENTE_PRECIO], tec: 'productos[].codigos[].kam + captura; piezas por código = codigos[].pzPorU (T_SKU · UNIDAD DE EMPAQUE)' };
  },
  p_cierre(ds) {
    const p = PID[ds.p], f = fac(p), r = p.s12 ? p.d12 / p.s12 : null;
    return { t: 'Cierre de 12 meses · ' + p.nombre, v: p.cierre === 'OK' ? 'Cuadra' : p.cierre.toLowerCase(), u: '',
      que: tipoDe(p.clase) === 'sell in directo' ? 'Aquí la demanda es lo que Brinova facturó: la razón contra el sell in siempre da 1.' : 'En 12 meses, lo que el cliente vendió debería parecerse a lo que Brinova le facturó. Si no, puede haber un problema de unidades o de código.',
      formula: 'razón = demanda 12 meses ÷ sell in 12 meses · fuera de 0,6–1,6 (con 600 pz o más) = revisar',
      filas: [['Demanda 12 meses', fN(p.d12) + ' pz = ' + fN1(p.d12 / f) + ' ' + uNom(p)], ['Sell in 12 meses (facturado)', fN(p.s12) + ' pz = ' + fN1(p.s12 / f) + ' ' + uNom(p)], ['Razón', r == null ? '—' : nf2.format(r), 1]],
      fuentes: [fuenteLargaProd(p), FUENTE_SI_PZ], tec: 'productos[].d12, .s12, .cierre' };
  },
  p_unidad(ds) {
    const p = PID[ds.p];
    return { t: 'Unidades de ' + p.nombre, v: '1 ' + String(presDe(p.princ) || 'unidad').toLowerCase() + ' = ' + fN(p.uPz) + ' pz', u: 'código principal ' + p.principal,
      que: 'Un producto puede tener varios códigos (unidad, caja, pack). Brinova factura uno y el distribuidor puede reportar otro; por eso todo se suma en <b>piezas</b> (la unidad estándar: 1 alambrina, 1 esponja) y se muestra en la presentación de tu formulario.',
      filas: p.codigos.map(c => ['<b>' + esc(descB(c)) + '</b>' + nombreDist(p, c) + '<br><span class="small muted">' + esc(c.cod) + '</span>', esc(cNom(c)) + (c.cod === p.principal ? ' · principal' : '') + (c.captura ? ' · se captura' : '') + (c.pzBfcst != null && c.pzPorU && c.pzBfcst !== c.pzPorU ? ' · ⚠ Power BI usa ' + fN(c.pzBfcst) + ' pz' : '')]),
      fuentes: ['Piezas por caja o pack de cada código: el maestro de productos de Brinova', 'Presentación: la de tu formulario', 'Código principal = el que más usas en tu formulario o en compras'],
      bi: '<ul><li>Piezas por unidad de venta de cada código: T_SKU (UNIDAD DE EMPAQUE)</li><li>Presentación: la de tu formulario (TIPO de BFCST) o T_SKU (NIVEL_PRESENTACION)</li></ul>'
        + (p.codigos.some(c => c.pzBfcst != null && c.pzPorU && c.pzBfcst !== c.pzPorU) ? '<p class="aviso info">Hay un código con un factor distinto en Power BI (BFCST.UESTANDAR) que en este portal (T_SKU). BI lo está revisando; mientras tanto el portal usa T_SKU.</p>' : ''),
      tec: 'productos[].codigos[].pzPorU, .pres, .tipo, .pzBfcst · productos[].uPz',
      nota: p.codigos.some(c => c.pzBfcst != null && c.pzPorU && c.pzBfcst !== c.pzPorU) ? 'Un código tiene un factor de piezas en revisión por BI.' : '' };
  },
  cel(ds) {
    const { p, c } = LINES[ds.c], m = ds.m, e = estadoMes(m), u = c.pzPorU || 1, aa = addM(m, -12), pc = c.cod === p.principal, un = esc(plural(presDe(c)));
    const fo = (D.formularios || {})[m], sinForm = CAL && (CAL.mesesSinFormulario || []).includes(m);
    const filas = [['Estado del mes', EST[e]], ['Forecast vigente (' + (e === 'curso' && OFICIAL_CURSO ? 'oficial' : 'formulario') + ')', sinForm ? 'sin formulario anterior: sin forecast todavía' : vig(c, m) == null ? 'no viene en el formulario' : fN(vig(c, m)) + ' ' + un + (fo ? BI(' · carpeta ' + esc(fo.carpeta)) : '')]];
    if (e === 'abierto') filas.push(['Tu valor ahora', fN(kamU(c, m)) + ' ' + un + (editado(c, m) ? ' (cambiado)' : ''), 1]);
    filas.push(['Pronóstico estimado del producto, en esta unidad', pc && c.pzPorU ? fN1((p.alg[m] || 0) / u) + ' ' + un : 'se muestra en el código principal ' + esc(p.principal)]);
    if (c.calc && c.calc.fc && c.calc.fc[m] != null && !pc) filas.push(['Pronóstico estimado de este código', fN1(c.calc.fc[m] / u) + ' ' + un]);
    filas.push(['Venta real ' + ml(aa) + ' (todo el producto)', fN1((p.real[aa] || 0) / u) + ' ' + un]);
    const s = siU(p, c, aa); filas.push(['Sell in ' + ml(aa), s == null ? '—' : fN1(s) + ' ' + un]);
    if (c.kamPasado && c.kamPasado[aa] != null) filas.push(['Forecast registrado para ' + ml(aa), fN(c.kamPasado[aa]) + ' ' + un]);
    const pr = precioU(p, c), q = e === 'abierto' ? kamU(c, m) : (vig(c, m) || 0);
    filas.push(['Precio de lista', fC2(pr)], ['Valor', fC(q * (pr || 0))]);
    return { t: c.cod + ' · ' + mll(m), v: fN(q) + ' ' + plural(presDe(c)), u: cNom(c) + ' = ' + fN(q * u) + ' pz',
      que: esc(c.desc) + ' · ' + esc(p.clase), filas, fuentes: [FUENTE_UNID, FUENTE_ALG, fuenteLargaProd(p)],
      tec: 'codigos[].kam, productos[].alg, productos[].real, codigos[].kamPasado, codigos[].precio' };
  },
  version() {
    const filas = filasVersion();
    return { t: 'Fecha de los datos', v: D.generado || '—', u: D.versionDatos && D.versionDatos.sello ? 'corrida ' + D.versionDatos.sello : 'generado',
      que: `Datos reales hasta <b>${mll(D.corte)}</b>. Ciclo ${mll(D.ciclo)}.`,
      bi: filas.length ? '<p>Fecha de modificación de cada archivo que usó la corrida (versionDatos):</p><table class="dx-tab"><tbody>' + filas.map(f => `<tr><td>${f[0]}</td><td>${f[1]}</td></tr>`).join('') + '</tbody></table>'
        : '<p>Esta versión de datos.json no trae la fecha de cada fuente; llega con la próxima carga.</p>',
      tec: 'datos.json → generado, corte, versionDatos' };
  },
};

/* ---------- UX-1130 (30-nov, revisión de la interfaz: "el KAM necesita saber sus datos, de dónde vienen y por qué son como son") ----------
   "Ayuda y fuentes": un solo panel (en el mismo <dialog> #dx) con 1) qué hacer en el ciclo, 2) de dónde sale cada dato y a qué fecha,
   3) glosario. Todo sale de campos que datos.json ya trae (corte, avanceHasta, versionDatos, distribuidores[].invFecha, parametrosRestriccion,
   transitoValidado, algoritmo, generado); si un campo no viene, la fila dice "sin fecha" en vez de inventarla. Se abre con [data-ayuda]. */
function uxCortesInv() {      // "DIFARR 31 oct 26 · INTERMARCA sin reporte · SALVADOR RAMIREZ venta directa"
  return D.clases.map(c => { const d = D.distribuidores[c] || {}, t = tipoDe(c);
    return `${esc(c)} ${d.invFecha ? fInv(c, d.invFecha) + (invViejo(c) ? ' (dato viejo)' : '') : t === 'sell in directo' ? '· venta directa, sin inventario' : '· sin reporte'}`; }).join(' · ');
}
function uxFuentes() {
  const pr = D.parametrosRestriccion, tv = D.transitoValidado, alg = D.algoritmo || {}, fForm = uxFecha('FORMULARIOS ' + MK[0]) || uxFecha('FORMULARIOS');
  const tipos = [...new Set(D.clases.map(tipoDe))].map(t => (TIPO[t] || { c: t }).c.toLowerCase());
  const f = [
    ['Venta real (demanda)', `Lo que se vendió de verdad: el reporte de ventas de cada distribuidor (sell through), el escáner de las tiendas (sell out) o lo que Brinova facturó directo (sell in directo), según el cliente. En tus distribuidores: ${esc(tipos.join(', '))}.`, `meses completos hasta ${esc(mll(D.corte))}`],
    ['Sell in (facturado por Brinova)', 'Lo que Brinova le facturó a cada distribuidor en Softland. Sirve para comprobar que la venta real cuadra y para medir la precisión de tu forecast.', D.avanceHasta ? 'al ' + fFecha(D.avanceHasta) : (uxFecha('DATA_SELL_IN') ? 'archivo del ' + uxFecha('DATA_SELL_IN') : 'sin fecha')],
    ['Inventario del distribuidor', `El último reporte de inventario que envió cada distribuidor; en las cadenas, la foto semanal de sus tiendas${D.clases.some(c => cediSuma(c) && hayCedi(c)) ? ' más su CEDI' : ''}. Se pasa a piezas con la misma regla de unidades que la venta.`, uxCortesInv()],
  ];
  if (tv) f.push(['Tránsito y pedidos', 'Facturas de exportación que todavía no habían llegado cuando el distribuidor tomó la foto de su inventario (suman al inventario) y pedidos sin factura (no suman días).', tv.modificado ? 'revisado el ' + fFecha(String(tv.modificado).slice(0, 10)) : 'sin fecha']);
  f.push(['Pronóstico estimado', `La propuesta del algoritmo de Brinova: promedio de la venta real de 3, 6 y 12 meses × índice de temporada; queda en 0 si el producto lleva 6 meses sin venta. Es tu punto de partida, no tu número.${alg.version ? ' Modelo ' + esc(alg.version) + '.' : ''}`, (uxFecha('FCST_ALGORITMO') ? 'calculado el ' + uxFecha('FCST_ALGORITMO') + ', ' : '') + 'con venta hasta ' + esc(ml(D.corte))],
    ['Tu forecast', `Tu formulario vigente del ciclo más lo que cambies y guardes en este portal. Los meses de captura son ${esc(rango(MK))}; ${esc(ml(MC))} ya está en curso y no se cambia.`, (fForm ? 'formulario del ' + fForm : 'formulario vigente') + (CAP_HASTA ? ' · captura hasta el ' + fFecha(CAP_HASTA) : '')],
    ['Forecast registrado (meses pasados)', 'El número oficial que quedó en tu formulario de cada mes. Se compara con lo que compraron para medir tu precisión.', uxFecha('BHIST') ? 'actualizado el ' + uxFecha('BHIST') : 'sin fecha'],
    ['Precio de lista', 'Precio de lista de cada distribuidor, antes de descuentos. Se usa para sumar productos distintos en ' + (MON.tc ? 'colones o dólares' : 'colones') + '.', uxFecha('MAESTROS') ? 'lista del ' + uxFecha('MAESTROS') : 'sin fecha']);
  if (LZ) f.push(['Productos nuevos y lanzamientos', esc(LZ.regla || 'Un producto con menos de ' + (LZ.mesesMinHistoria || 3) + ' meses de venta es nuevo: no se marcan avisos que solo existen por no tener historia.') + (LZ.productosNuevos ? ` Hoy tienes ${fN(LZ.productosNuevos)} productos nuevos.` : ''), LZ.archivo ? 'tabla de lanzamientos' + (LZ.modificado ? ' del ' + fFecha(String(LZ.modificado).slice(0, 10)) : '') : 'sin tabla de lanzamientos: todo del algoritmo']);      // 100-LANZ
  if (pr) f.push(['Pedido sugerido', 'Cuánto conviene que pida el distribuidor cada mes para quedar en sus días objetivo de inventario: inventario + lo que llega − venta proyectada (pronóstico estimado), redondeado a cajas. Es una sugerencia: no bloquea tu captura.' + (pr.ficticio ? ' <b>Hoy usa parámetros de prueba</b>: tómalo como referencia.' : ''), pr.ficticio ? 'parámetros de prueba' : 'parámetros vigentes']);
  return f;
}
const UX_GLOSARIO = () => [
  ['Sell in', 'Lo que Brinova le factura al distribuidor: sus compras.'],
  ['Sell through', 'Lo que el distribuidor le vende a sus clientes (su reporte de ventas).'],
  ['Sell out', 'Lo que las tiendas de una cadena le venden al consumidor (escáner).'],
  ['Venta real o demanda', 'La venta que usa el portal en cada cliente: sell through, sell out o sell in directo.'],
  ['Pronóstico estimado', 'Lo que propone el algoritmo para cada mes. Es tu punto de partida; tú decides el número.'],
  ['Tu forecast', 'Lo que esperas que compre cada distribuidor cada mes, en la unidad de tu formulario.'],
  ['Pedido sugerido', 'Lo que conviene pedir para quedar en los días objetivo de inventario. Si tu forecast queda muy arriba o muy abajo, el portal te lo avisa, pero no te bloquea.'],
  ['Días de inventario', 'Cuántos días de venta cubre el inventario: inventario ÷ venta diaria de los últimos meses completos.'],
  ['Quiebre, sano, sobrestock, exceso', `Los días se comparan con la regla de cada ${palabraClase({ min: true })} (la misma del pedido sugerido): bajo el mínimo = riesgo de quiebre; entre el mínimo y el máximo = sano; sobre el máximo = sobrestock; más del doble del máximo = exceso. Sin regla todavía: los días se ven sin color.`],
  ['Venta últimos 3 meses', `Los 3 últimos meses completos de cada ${palabraClase({ min: true })}: un mes sin reporte no cuenta como 0, se salta. A precio de lista.`],
  ['Tránsito', 'Mercadería ya facturada que va en camino al distribuidor.'],
  ['Lead time', 'Días desde que se crea el pedido hasta que llega al distribuidor.'],
  ['Unidad del formulario y piezas', 'Tu formulario usa la presentación de cada código (caja, pack o unidad). Para sumar productos distintos el portal usa piezas: 1 alambrina, 1 esponja.'],
  ['Precisión del forecast', 'Qué tanto se pareció tu forecast oficial a lo que compró el distribuidor, producto por producto. 100 % = igual.'],
  ['Sesgo', 'Si en total tu forecast quedó arriba (+) o abajo (−) de lo que compraron.'],
  ['Mes en curso', `${mll(MC).replace(/^./, c => c.toUpperCase())}: ya no se captura; se ve su forecast oficial y lo facturado hasta hoy.`],
  ['Meses de referencia', `Después de ${ml(MK[MK.length - 1])} el pronóstico sigue hasta ${ml(ULT_MF)} como referencia; no se capturan en este ciclo.`],
  ['Producto listo', 'Lo marcas con la casilla de su fila cuando lo revisaste. Sus casillas quedan bloqueadas hasta que lo reabras.'],
  ['Producto nuevo', 'Todavía no tiene historia suficiente. Su estimado puede venir de un producto parecido (análogo), de un volumen de lanzamiento o de tu forecast; si no hay nada, dice "sin estimado".'],
];
/* ---------- rediseño 8-dic (BASE, §1): UN panel de ayuda (botón ? de la barra superior) ----------
   Reúne lo que antes estaba en la guía de 4 pasos, "¿Cómo funciona?" (Capturar) y "Ayuda y fuentes", en 3 secciones: Cómo capturar · Qué significa
   cada número · Fuentes. abrirAyuda(sec) con sec = 'capturar' | 'numeros' | 'fuentes' | 'todo' (también los nombres viejos 'pasos', 'glos').
   Cada área puede sumar su texto sin crear otra ayuda: ayudaAgregar(sec, titulo, html | () => html) (p. ej. CAPTURAR: los íconos de aviso). */
const UX_PASOS = () => [
  ['resumen', 'Revisa cómo vas', `En Resumen: tu venta de los últimos 3 meses completos, tu forecast contra el estimado, el pedido sugerido y la tabla por ${palabraClase({ min: true })}.`],
  ['capturar', 'Captura tu forecast', `En Capturar: escribe ${rango(MK)} producto por producto en la unidad de cada código. Lo escrito queda en un borrador hasta que tocas Guardar.`],
  ['capturar', 'Marca cada producto listo', 'Con la casilla de su fila (o en su detalle). Sus casillas quedan bloqueadas hasta que lo reabras.'],
].concat(conExpoKam() ? [['ordenes', 'Revisa tus órdenes', 'En Órdenes: la próxima orden de cada país, cuándo crear la OC, el contenedor y cómo va cargado.']] : []).concat([
  ['listo', 'Marca el forecast como listo', `Con "Marcar forecast como listo" en Capturar${CAP_HASTA ? ', antes del ' + fFecha(CAP_HASTA) : ''}. BI recoge tu captura sin que tengas que enviar archivos.`],
]);
const conExpoKam = () => typeof conExportacion === 'function' ? conExportacion() : D.clases.some(esPais);
const AYUDA_EXTRA = { capturar: [], numeros: [], fuentes: [] };
function ayudaAgregar(sec, titulo, html) { const k = { pasos: 'capturar', glos: 'numeros' }[sec] || sec; if (!AYUDA_EXTRA[k]) return; AYUDA_EXTRA[k] = AYUDA_EXTRA[k].filter(x => x[0] !== titulo); AYUDA_EXTRA[k].push([titulo, html]); }
const ayudaExtra = k => AYUDA_EXTRA[k].map(([t, h]) => `<h4>${esc(t)}</h4>${typeof h === 'function' ? h() : h}`).join('');
function ayudaReglas() {      // la regla de días de cada clase (§3.4), en una tabla
  const fila = c => { const r = reglaInventario(c); return `<tr><th scope="row">${esc(c)}</th>${r.sinRegla ? '<td colspan="4" class="muted">sin regla todavía</td>' : `<td class="n">${fN(r.min)}</td><td class="n">${r.obj != null ? fN(r.obj) : '—'}</td><td class="n">${fN(r.max)}</td><td class="n">${fN(r.exceso)}</td>`}</tr>`; };
  return `<div class="ui-tabla-w"><table class="ui-tabla"><colgroup><col><col class="w-80"><col class="w-80"><col class="w-80"><col class="w-80"></colgroup><thead><tr><th scope="col">${esc(palabraClase())}</th><th scope="col" class="n">Mínimo</th><th scope="col" class="n">Objetivo</th><th scope="col" class="n">Máximo</th><th scope="col" class="n">Exceso</th></tr></thead><tbody>${D.clases.map(fila).join('')}</tbody></table></div>`;
}
function ayudaHtml() {
  const fu = uxFuentes(), gl = UX_GLOSARIO(), fv = filasVersion(), ej = D.clases.map(reglaInventario).find(r => !r.sinRegla);
  const muestra = ej ? `<p class="ayuda-inv">${htmlInv(Math.round(ej.min * 0.6), ej, { nota: false })} ${htmlInv(ej.obj != null ? ej.obj : Math.round((ej.min + ej.max) / 2), ej, { nota: false })} ${htmlInv(Math.round(ej.max * 1.3), ej, { nota: false })}</p><p class="small muted">La barrita marca el mínimo, el objetivo (la raya más alta) y el máximo de días; el color dice dónde quedan tus días.</p>` : '';
  return `<nav class="ayuda-ir" aria-label="Secciones de la ayuda"><button type="button" class="ui-btn txt" data-ux-ir="ayuda-capturar">Cómo capturar</button><button type="button" class="ui-btn txt" data-ux-ir="ayuda-numeros">Qué significa cada número</button><button type="button" class="ui-btn txt" data-ux-ir="ayuda-fuentes">Fuentes</button></nav>
    <section id="ayuda-capturar" class="ayuda-s"><h3>Cómo capturar</h3>
      <ol class="ayuda-pasos">${UX_PASOS().map(([v, t, x]) => `<li><b>${esc(t)}.</b> ${esc(x)}</li>`).join('')}</ol>
      <ul class="ayuda-l">
        <li>El selector de arriba (${esc(todosTxt().toLowerCase())} o uno solo) filtra todo el portal. En la misma barra ves cuántos productos tienes listos y cuándo cierra la captura.</li>
        <li><b>Toca un producto</b> en Capturar (en cualquier parte de su fila, salvo las casillas) y su detalle se abre <b>justo debajo de la fila</b>: venta, inventario, tu forecast contra el estimado, la tabla mes a mes, el gráfico, por qué se sugiere ese pedido y «Ver más». Tu forecast se escribe en las casillas de la fila. Toca otra vez la fila, ✕ o Esc para cerrarlo.</li>
        <li>Los productos van <b>por categoría</b>: cada categoría tiene su fila con los subtotales (venta, días, estimado, tu forecast por mes, pedido sugerido y cuántos están listos); la flecha la abre o la cierra.</li>
        <li>El <b>estimado</b> es la propuesta del algoritmo para cada mes: tu punto de partida, no tu número. "Usar estimado" lo copia en tus casillas.</li>
        <li><b>Enter</b> baja a la casilla de abajo, como en Excel. <b>Mostrar ▾</b> filtra (pendientes, con aviso, lejos del estimado, riesgo de quiebre…), elige una categoría, el orden y el mes del pedido sugerido, y <b>Siguiente pendiente</b> te lleva al próximo producto sin marcar.</li>
        <li><b>Cantidades ▾</b> cambia entre la unidad de tu formulario (cajas de N pz) y piezas.${MON.tc ? ' <b>₡ / US$</b> cambia la moneda de todo el portal.' : ''}</li>
      </ul>${ayudaExtra('capturar')}</section>
    <section id="ayuda-numeros" class="ayuda-s"><h3>Qué significa cada número</h3>
      <dl class="ux-glos">${gl.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>
      <h4>Días de inventario: la regla de cada ${esc(palabraClase({ min: true }))}</h4>${muestra}${ayudaReglas()}${ayudaExtra('numeros')}</section>
    <section id="ayuda-fuentes" class="ayuda-s"><h3>Fuentes</h3><p class="small muted">Datos del portal actualizados por BI el <b>${esc(fFecha(String(D.generado || '').slice(0, 10)))}</b>.</p>
      <div class="ui-tabla-w"><table class="ui-tabla ayuda-fu"><colgroup><col class="w-160"><col><col class="w-160"></colgroup><thead><tr><th scope="col">Dato</th><th scope="col">De dónde sale</th><th scope="col">Fecha de corte</th></tr></thead><tbody>${fu.map(([a, b, c]) => `<tr><th scope="row">${esc(a)}</th><td>${b}</td><td>${c}</td></tr>`).join('')}</tbody></table></div>${ayudaExtra('fuentes')}
      ${LZ ? BI_DET(`<p>T_LANZAMIENTOS: ${esc(LZ.archivo || 'sin tabla')}${LZ.modificado ? ' (' + esc(LZ.modificado) + ')' : ''} · filas ${fN(LZ.filas || 0)} · aplicadas ${fN(LZ.aplicadas || 0)} · productos nuevos ${fN(LZ.productosNuevos || 0)}</p>${(LZ.avisos || []).length ? '<ul>' + LZ.avisos.map(a => `<li>${esc(a)}</li>`).join('') + '</ul>' : ''}`, 'Tabla de lanzamientos') : ''}
      ${BI_DET(fv.length ? '<p>Archivos de la corrida (versionDatos):</p><table class="dx-tab"><tbody>' + fv.map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td></tr>`).join('') + '</tbody></table>' : '', 'Archivos de la corrida')}</section>`;
}
function abrirAyuda(sec) {
  const dx = $('#dx'); if (dx && dx.open) dx.close();
  const k = { pasos: 'capturar', glos: 'numeros', glosario: 'numeros', todo: '' }[sec] ?? sec;
  abrirPanel('ayuda', { titulo: 'Ayuda', html: ayudaHtml() });
  const s = k ? document.getElementById('ayuda-' + k) : null;
  if (s) requestAnimationFrame(() => s.scrollIntoView({ block: 'start' }));
}
/* la guía de 4 pasos y la píldora "Paso N de 4" se fueron (rediseño 8-dic); INTEGRACION 8-dic quitó también uxGuiaOculta y uxGuiaPoner. */

/* ---------- gráfico mensual (SVG propio, un solo eje, crucero + teclado + tabla) ---------- */
const COL = { real: '#149CDC', alg: '#6250D6', kam: '#D9661A', si: '#C2CCD4', inv: '#8FA1B0', sug: '#0E9F78' };   // validado (dataviz validate_palette, modo claro; sell in = contexto gris con tabla; 097: sug = pedido sugerido, all-pairs CVD ΔE 11,6)
let gid = 0;
const ro = new ResizeObserver(es => es.forEach(e => { const el = e.target; if (el._o && Math.abs((el._w || 0) - e.contentRect.width) > 2) dibujar(el); }));
/* 7-dic (QA): un mes incompleto sin venta reportada (0, el distribuidor o la cadena no mandó el mes) no se dibuja en 0: la línea de venta real
   se corta ahí y el tooltip y la tabla dicen "sin reporte (mes incompleto)". Antes la línea caía a 0 en nov 26 y parecía que la venta se desplomó. */
function sinCeroIncompleto(o) {
  const inc = o.incompletos || []; if (!inc.length) return;
  o.series.forEach(s => { if (s.tipo !== 'line' || !s.data) return; const m0 = inc.filter(m => m in s.data && !(s.data[m] > 0)); if (!m0.length) return;
    s.data = Object.assign({}, s.data); s.vacio = Object.assign({}, s.vacio || {}); m0.forEach(m => { delete s.data[m]; s.vacio[m] = 'sin reporte (mes incompleto)'; }); });
}
function grafico(el, o) { if (!el) return; sinCeroIncompleto(o); el._o = o; if (!el._obs) { ro.observe(el); el._obs = true; el.tabIndex = 0; } dibujar(el); }
function pasoEje(max, n = 4) { if (max <= 0) return 1; const raw = max / n, e = Math.pow(10, Math.floor(Math.log10(raw))); for (const f of [1, 2, 5, 10]) if (f * e >= raw) return f * e; return 10 * e; }
const valS = (s, m) => { const v = s.data[m]; return ok(v) ? v : null; };
/* eje X mensual (0.4.0): una marca por mes; texto "ene" si cabe, si no la inicial (E F M …); con muy poco espacio, solo abr, jul, oct y dic (enero lo marca la fila del año).
   Debajo, el año al inicio de cada año y una línea separadora entre diciembre y enero. */
const INI = ['E', 'F', 'M', 'A', 'M', 'J', 'J', 'A', 'S', 'O', 'N', 'D'];
const anchoTxt = (s, px = 11.5) => String(s).length * px * 0.55;
function ejeMeses(ms, { x, L, bw, T, H, B }) {
  const y0 = H - B, modo = bw >= 30 ? 3 : bw >= 9 ? 1 : 0;
  let g = '';
  ms.forEach((m, i) => {
    const mo = +m.slice(5, 7) - 1, xx = x(i).toFixed(1);
    g += `<line x1="${xx}" x2="${xx}" y1="${y0}" y2="${y0 + 4}" stroke="#C9D1D8"/>`;
    const lab = modo === 3 ? MES[mo] : (modo === 1 || [3, 6, 9, 11].includes(mo)) ? INI[mo] : '';
    if (lab) g += `<text x="${xx}" y="${y0 + 16}" text-anchor="middle"${mo === 11 ? ' class="dic"' : ''}>${lab}</text>`;
    if (mo === 0 || i === 0) {
      const xs = L + bw * i, cabe = mo === 0 || (12 - mo) * bw >= anchoTxt('2026') + 6;
      if (i > 0) g += `<line x1="${xs.toFixed(1)}" x2="${xs.toFixed(1)}" y1="${T - 16}" y2="${y0 + 34}" stroke="#AEB9C2" stroke-width="1"/>`;
      if (cabe) g += `<text x="${(xs + 3).toFixed(1)}" y="${y0 + 33}" style="font-weight:600;fill:var(--ink-2)">${m.slice(0, 4)}</text>`;
    }
  });
  return g;
}
/* marcas del horizonte: fin de la venta real (después de D.corte) y fin del forecast (último de mesesFc) */
function marcasHorizonte(ms, { L, bw, T, H, B, W, R }) {
  const ic = ms.indexOf(D.corte), iu = ms.indexOf(ULT_MF), y1 = 4, y2 = H - B;
  let g = '', finIzq = -1;
  if (ic >= 0) {
    const xb = L + bw * (ic + 1), t = (W < 600 ? 'venta real: ' : 'última venta real: ') + ml(D.corte), w = anchoTxt(t);      // 0.7.0: texto corto en celular
    g += `<line x1="${xb.toFixed(1)}" x2="${xb.toFixed(1)}" y1="${y1}" y2="${y2}" stroke="#46535C" stroke-width="1.5"/>`;
    const ancla = xb - 5 - w >= L ? 'end' : 'start', tx = ancla === 'end' ? xb - 5 : xb + 5;
    g += `<text x="${tx.toFixed(1)}" y="13" text-anchor="${ancla}" class="mk">${esc(t)}</text>`;
    finIzq = ancla === 'end' ? xb : xb + 5 + w;
  }
  if (iu >= 0) {
    const xe = Math.min(L + bw * (iu + 1), W - R), largo = (W < 600 ? 'pronóstico: ' : 'último mes pronosticado: ') + ml(ULT_MF), corto = (W < 600 ? 'fcst: ' : 'último pronóstico: ') + ml(ULT_MF);
    const t = xe - 5 - anchoTxt(largo) > finIzq + 8 ? largo : corto, fila = xe - 5 - anchoTxt(t) > finIzq + 8 ? 13 : 26;
    g += `<line x1="${xe.toFixed(1)}" x2="${xe.toFixed(1)}" y1="${y1}" y2="${y2}" stroke="#46535C" stroke-width="1.5" stroke-dasharray="4 3"/>`;
    g += `<text x="${(xe - 5).toFixed(1)}" y="${fila}" text-anchor="end" class="mk">${esc(t)}</text>`;
  }
  return g;
}
function dibujar(el) {
  const o = el._o; if (!o || !el.isConnected) return;
  const W = Math.max(280, Math.round(el.clientWidth || 640)); el._w = W;
  /* 0.4.0: eje con TODOS los meses (marca por mes; texto de 3 letras o de 1 letra si no cabe), fila de años con separador,
     y marcas "última venta real" y "último mes pronosticado" (solo en gráficos con estados) */
  const marcas = !!o.estados && !o.dias;
  const H = o.h || (marcas ? 300 : 260), L = o.izq || 56, R = 10, T = marcas ? (o.compacto ? 30 : 40) : 22,      /* 094: o.compacto = gráfico bajo de Capturar (menos margen arriba y 2 marcas en el eje) */ B = o.dias ? 26 : 44, ms = o.meses, n = ms.length, bw = (W - L - R) / n, id = 'g' + (++gid);
  /* 0.10.10b (9-dic): con meses negativos (devoluciones o notas de crédito) el eje baja de 0; antes el eje empezaba siempre en 0 y la línea
     de venta se salía del gráfico y cruzaba la página (Martha, INTERMARCA). */
  let mx = 0, mn = 0; o.series.forEach(s => ms.forEach(m => { const v = valS(s, m); if (v != null && v > mx) mx = v; if (v != null && v < mn) mn = v; }));
  const st = pasoEje((mx - mn) * 1.05, o.compacto ? 2 : 4), top = Math.max(st, Math.ceil((mx * 1.05) / st) * st), bot = mn < 0 ? -Math.ceil((-mn * 1.05) / st) * st : 0;
  const y = v => T + (H - T - B) * (top - v) / (top - bot), x = i => L + bw * (i + 0.5);
  let g = `<defs><pattern id="${id}h" width="6" height="6" patternTransform="rotate(45)" patternUnits="userSpaceOnUse"><rect width="6" height="6" fill="#F3F5F7"/><line x1="0" y1="0" x2="0" y2="6" stroke="#E1E6EA" stroke-width="2"/></pattern></defs>`;
  if (o.estados) {      // bandas: mes en curso (rayado) y meses de captura (tinte)
    let i = 0;
    while (i < n) {
      const e = estadoMes(ms[i]); let j = i; while (j + 1 < n && estadoMes(ms[j + 1]) === e) j++;
      if (e === 'curso' || e === 'abierto') {
        const x0 = L + bw * i, w = bw * (j - i + 1);
        g += `<rect x="${x0.toFixed(1)}" y="${T - 16}" width="${w.toFixed(1)}" height="${H - B - T + 16}" fill="${e === 'curso' ? `url(#${id}h)` : '#E8F5FC'}"/>`;
        if (w >= 54 && W >= 600) g += `<text x="${(x0 + 4).toFixed(1)}" y="${T - 5}" class="mk">${e === 'curso' ? 'en curso' : 'captura'}</text>`;      // 0.7.0: en celular la leyenda ya nombra la banda; el rótulo se encimaba con las marcas
      }
      i = j + 1;
    }
  }
  /* 0.10.10 · o.marca = un mes resaltado con una banda (el mes del cálculo en el gráfico del detalle del producto) */
  if (o.marca) { const i = ms.indexOf(o.marca); if (i >= 0) g += `<rect class="g-marca" x="${(L + bw * i + 1).toFixed(1)}" y="${T - 16}" width="${Math.max(2, bw - 2).toFixed(1)}" height="${H - B - T + 16}" rx="3"/>`; }
  for (let k = Math.round(bot / st); k <= Math.round(top / st); k++) {
    const v = k * st, yy = y(v).toFixed(1);
    g += `<line x1="${L}" x2="${W - R}" y1="${yy}" y2="${yy}" stroke="${v ? '#E3E8EC' : '#C9D1D8'}" stroke-width="1"/><text x="${L - 6}" y="${(+yy + 4).toFixed(1)}" text-anchor="end">${esc(o.eje(v))}</text>`;
  }
  if (o.dias) { const k = [1, 2, 5, 7, 10].find(s => s * bw >= 26) || 10; ms.forEach((m, i) => { if (i % k === 0) g += `<text x="${x(i).toFixed(1)}" y="${H - 8}" text-anchor="middle">${+m.slice(8, 10)}</text>`; }); }
  else g += ejeMeses(ms, { x, L, bw, T, H, B });
  if (marcas) g += marcasHorizonte(ms, { L, bw, T, H, B, W, R });
  (o.incompletos || []).forEach(m => { const i = ms.indexOf(m); if (i >= 0) g += `<path d="M${(x(i) - 5).toFixed(1)} ${H - B + 9} L${(x(i) + 5).toFixed(1)} ${H - B + 9} L${x(i).toFixed(1)} ${H - B + 1}Z" fill="#D99A22"><title>Mes incompleto</title></path>`; });
  o.series.filter(s => s.tipo === 'col').forEach(s => {
    const w = Math.max(2, Math.min(bw * 0.6, 16)), r = Math.min(3, w / 2);
    ms.forEach((m, i) => { const v = valS(s, m); if (!v || v <= 0) return; const x0 = x(i) - w / 2, y0 = y(v), yb = y(0), rr = Math.min(r, yb - y0);
      g += `<path d="M${x0.toFixed(1)} ${yb.toFixed(1)}V${(y0 + rr).toFixed(1)}Q${x0.toFixed(1)} ${y0.toFixed(1)} ${(x0 + rr).toFixed(1)} ${y0.toFixed(1)}H${(x0 + w - rr).toFixed(1)}Q${(x0 + w).toFixed(1)} ${y0.toFixed(1)} ${(x0 + w).toFixed(1)} ${(y0 + rr).toFixed(1)}V${yb.toFixed(1)}Z" fill="${s.color}"/>`; });
  });
  /* 097: pedido sugerido de la restricción (barra llena) y meses en espera (barra hueca punteada con la necesidad que pasa al próximo pedido + ⏸) */
  o.series.filter(s => s.tipo === 'sug' || s.tipo === 'esp').forEach(s => {
    const w = Math.max(3, Math.min(bw * 0.6, 16)), r = Math.min(3, w / 2);
    ms.forEach((m, i) => { const v = valS(s, m); if (!v || v <= 0) return; const x0 = x(i) - w / 2, y0 = y(v), yb = y(0), rr = Math.min(r, yb - y0);
      const d = `M${x0.toFixed(1)} ${yb.toFixed(1)}V${(y0 + rr).toFixed(1)}Q${x0.toFixed(1)} ${y0.toFixed(1)} ${(x0 + rr).toFixed(1)} ${y0.toFixed(1)}H${(x0 + w - rr).toFixed(1)}Q${(x0 + w).toFixed(1)} ${y0.toFixed(1)} ${(x0 + w).toFixed(1)} ${(y0 + rr).toFixed(1)}V${yb.toFixed(1)}Z`;
      g += s.tipo === 'sug' ? `<path class="g-sug" data-m="${m}" data-k="sug" d="${d}" fill="${s.color}"/>`      // 0.10.8: data-k = la serie (resaltarla desde la tabla del detalle)
        : `<path class="g-esp" data-m="${m}" data-k="esp" d="${d}" fill="#fff" fill-opacity=".6" stroke="${s.color}" stroke-width="1.5" stroke-dasharray="3 2"/><text x="${x(i).toFixed(1)}" y="${(y0 - 4).toFixed(1)}" text-anchor="middle" class="g-esp-t" style="fill:${s.color};font-weight:600">⏸</text>`; });
  });
  /* 098: orden del país (propuesta 097) en el gráfico principal: barra verde; la próxima, llena y con etiqueta; las siguientes, más suaves; espera = ⏸ */
  o.series.filter(s => s.tipo === 'ord').forEach(s => {
    const w = Math.max(4, Math.min(bw * 0.6, 16)), r = Math.min(3, w / 2);
    ms.forEach((m, i) => { const v = valS(s, m); if (!v || v <= 0) return; const x0 = x(i) - w / 2, y0 = y(v), yb = y(0), rr = Math.min(r, yb - y0), prox = m === s.prox;
      g += `<path class="g-ord${prox ? ' prox' : ''}" data-m="${m}" d="M${x0.toFixed(1)} ${yb.toFixed(1)}V${(y0 + rr).toFixed(1)}Q${x0.toFixed(1)} ${y0.toFixed(1)} ${(x0 + rr).toFixed(1)} ${y0.toFixed(1)}H${(x0 + w - rr).toFixed(1)}Q${(x0 + w).toFixed(1)} ${y0.toFixed(1)} ${(x0 + w).toFixed(1)} ${(y0 + rr).toFixed(1)}V${yb.toFixed(1)}Z" fill="${s.color}" fill-opacity="${prox ? 1 : 0.45}"/>`;
      if (prox) { const lab = '▼ Próxima orden', tw = anchoTxt(lab, 11), xm = x(i), an = xm + tw / 2 > W - R ? 'end' : xm - tw / 2 < L ? 'start' : 'middle', xt = an === 'end' ? xm + w / 2 : an === 'start' ? xm - w / 2 : xm;
        g += `<text x="${xt.toFixed(1)}" y="${Math.max(T - 2, y0 - 6).toFixed(1)}" text-anchor="${an}" class="g-ord-t">${lab}</text>`; } });
    (s.esperas || []).forEach(m => { const i = ms.indexOf(m); if (i >= 0) g += `<text x="${x(i).toFixed(1)}" y="${(y(0) - 5).toFixed(1)}" text-anchor="middle" class="g-esp-t g-ord-esp" style="fill:${s.color};font-weight:600">⏸</text>`; });
  });
  o.series.filter(s => s.tipo === 'line' || s.tipo === 'dash' || s.tipo === 'lm').forEach(s => {
    let d = '', prev = false;
    ms.forEach((m, i) => { const v = valS(s, m); if (v == null) { prev = false; return; } d += (prev ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); prev = true; });
    g += `<path${s.key ? ` data-k="${esc(s.key)}"` : ''} d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"${s.tipo === 'dash' ? ' stroke-dasharray="6 4"' : ''}/>`;
    if (s.tipo === 'lm') ms.forEach((m, i) => { const v = valS(s, m); if (v != null) g += `<circle${s.key ? ` data-k="${esc(s.key)}"` : ''} cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="${s.color}" stroke="#fff" stroke-width="2"/>`; });
  });
  o.series.filter(s => s.tipo === 'ring').forEach(s => ms.forEach((m, i) => { const v = valS(s, m); if (v != null && v > 0) g += `<circle${s.key ? ` data-k="${esc(s.key)}"` : ''} cx="${x(i).toFixed(1)}" cy="${y(v).toFixed(1)}" r="4" fill="#fff" stroke="${s.color}" stroke-width="2"/>`; }));
  g += `<line class="cruz" x1="0" x2="0" y1="${T - 16}" y2="${H - B}" stroke="#14232C" stroke-width="1" visibility="hidden"/>`;
  el.innerHTML = `<svg viewBox="0 0 ${W} ${H}" height="${H}" role="img" aria-label="${esc((o.titulo || 'Gráfico mensual') + '. Usa las flechas para recorrer los meses; el botón Ver tabla muestra los mismos datos.')}">${g}</svg><div class="tip" hidden></div>`;
  const svg = el.firstChild, tip = el.lastChild, cruz = svg.querySelector('.cruz');
  const mostrar = i => {
    i = Math.max(0, Math.min(n - 1, i)); el._i = i; const m = ms[i];
    cruz.setAttribute('x1', x(i)); cruz.setAttribute('x2', x(i)); cruz.setAttribute('visibility', 'visible');
    tip.textContent = '';
    const t = document.createElement('div'); t.className = 't'; t.textContent = o.dias ? fFecha(m) : mll(m); tip.appendChild(t);
    let hay = 0;
    o.series.forEach(s => { const v = valS(s, m);
      if (v == null && s.vacio && s.vacio[m]) { hay++; const r = document.createElement('div'); r.className = 'r'; const a = document.createElement('span'); a.textContent = s.nombre; const b = document.createElement('b'); b.textContent = s.vacio[m]; r.append(document.createElement('i'), a, b); tip.appendChild(r); return; }      // 0.9.16: "sin forecast todavía"
      if (v == null || ((s.tipo === 'col' || s.tipo === 'sug' || s.tipo === 'esp' || s.tipo === 'ord') && !v)) return; hay++;
      const r = document.createElement('div'); r.className = 'r';
      const k = document.createElement('i'); k.className = 'sw ' + (s.tipo === 'dash' ? 'dash' : (s.tipo === 'col' || s.tipo === 'sug' || s.tipo === 'ord') ? 'col' : s.tipo === 'esp' ? 'col esp' : s.tipo === 'ring' ? 'dot' : '');
      if (s.tipo === 'esp') k.style.borderColor = s.color; else k.style[(s.tipo === 'col' || s.tipo === 'sug' || s.tipo === 'ord') ? 'background' : s.tipo === 'ring' ? 'borderColor' : 'borderTopColor'] = s.color;
      const a = document.createElement('span'); a.textContent = s.nombre; const b = document.createElement('b'); b.textContent = s.tipFmt ? s.tipFmt(v, m) : o.tip(v); r.append(k, a, b); tip.appendChild(r); });
    if (!hay) { const r = document.createElement('div'); r.className = 'r'; r.textContent = 'Sin datos'; tip.appendChild(r); }
    if (o.tipExtra) (o.tipExtra(m) || []).forEach(t => { const e = document.createElement('div'); e.className = 'st sug'; e.textContent = t; tip.appendChild(e); });      // 097: pedido sugerido, estado, por qué espera y fechas estimadas
    if (o.estados && m > D.corte) { const e = document.createElement('div'); e.className = 'st'; e.textContent = EST[estadoMes(m)]; tip.appendChild(e); }
    if ((o.incompletos || []).includes(m)) { const e = document.createElement('div'); e.className = 'st'; e.textContent = 'Mes incompleto: el cliente no reportó el mes completo; tómalo con cuidado'; tip.appendChild(e); }
    if ((o.exclKam || []).includes(m)) { const e = document.createElement('div'); e.className = 'st'; e.textContent = 'El forecast de este mes se excluye de la medición del forecast anterior: el formulario venía en 0'; tip.appendChild(e); }
    tip.hidden = false;
    const rw = svg.getBoundingClientRect().width || W, px = x(i) * rw / W, tw = tip.offsetWidth || 200;
    tip.style.left = Math.max(0, px + 14 + tw > rw ? px - tw - 14 : px + 14) + 'px'; tip.style.top = '4px';
  };
  const ocultar = () => { tip.hidden = true; cruz.setAttribute('visibility', 'hidden'); };
  const porX = ev => { const r = svg.getBoundingClientRect(); mostrar(Math.floor(((ev.clientX - r.left) * W / r.width - L) / bw)); };
  svg.addEventListener('pointermove', porX); svg.addEventListener('pointerdown', porX);
  svg.addEventListener('pointerleave', ocultar);
  /* 0.9.10: o.alClic(mes) — tocar el mes (o Enter con el teclado) abre el detalle de ese mes (la orden del país producto por producto) */
  if (o.alClic) svg.addEventListener('click', ev => { const r = svg.getBoundingClientRect(), i = Math.floor(((ev.clientX - r.left) * W / r.width - L) / bw); if (i >= 0 && i < n) o.alClic(ms[i]); });
  el.onkeydown = ev => { if (ev.key === 'ArrowRight' || ev.key === 'ArrowLeft') { ev.preventDefault(); mostrar((el._i ?? n - 1) + (ev.key === 'ArrowRight' ? 1 : -1)); } if (ev.key === 'Escape') ocultar();
    if (ev.key === 'Enter' && o.alClic && el._i != null) o.alClic(ms[el._i]); };
  el.onfocus = () => mostrar(el._i ?? Math.max(0, ms.indexOf(D.corte)));
  el.onblur = ocultar;
}
/* 0.10.8 · glifo de una serie (SVG en línea, aria-hidden) con el mismo color (s.color, de COL) y el mismo trazo con que dibujar() pinta la serie
   (s.tipo). Lo usan la leyenda del detalle (leyenda(series, bandas, true)), la tabla «Mes a mes» y la pista de debajo de cada casilla de Capturar (mini). */
function glifoSerie(s, mini) {
  const c = s.color, t = s.tipo, svg = (w, x) => `<svg class="gl gl-${esc(t)}${mini ? ' mini' : ''}" viewBox="0 0 ${w} 10" width="${w}" height="10" aria-hidden="true" focusable="false">${x}</svg>`;
  if (t === 'sug' || t === 'col' || t === 'ord') return mini ? svg(4, `<rect width="4" height="10" rx="1" fill="${c}"/>`) : svg(10, `<rect width="10" height="10" rx="2" fill="${c}"/>`);
  if (t === 'esp') return svg(10, `<rect x=".75" y=".75" width="8.5" height="8.5" rx="2" fill="#fff" stroke="${c}" stroke-width="1.5" stroke-dasharray="3 2"/>`);
  if (t === 'ring') return svg(10, `<circle cx="5" cy="5" r="3.5" fill="#fff" stroke="${c}" stroke-width="2"/>`);
  const w = mini ? 11 : 18, dash = t === 'dash' ? ` stroke-dasharray="${mini ? '3 2.5' : '6 4'}"` : '';
  return svg(w, `<line x1="1" y1="5" x2="${w - 1}" y2="5" stroke="${c}" stroke-width="2" stroke-linecap="${mini ? 'butt' : 'round'}"${dash}/>${t === 'lm' ? `<circle cx="${w / 2}" cy="5" r="3.5" fill="${c}" stroke="#fff" stroke-width="1.5"/>` : ''}`);
}
function leyenda(series, conBandas, svg) {      // 0.10.8: svg = los glifos de glifoSerie (los mismos de la tabla «Mes a mes» del detalle)
  if (svg) return leyenda(series.map(s => Object.assign({}, s, { _gl: true })), conBandas);
  return series.map(s => `<span${s.desc ? ` title="${esc(s.desc)}"` : ''}${s.key ? ` data-k="${esc(s.key)}"` : ''}>${s._gl ? glifoSerie(s) : `<i class="sw ${s.tipo === 'dash' ? 'dash' : (s.tipo === 'col' || s.tipo === 'sug') ? 'col' : s.tipo === 'esp' ? 'col esp' : s.tipo === 'ring' ? 'dot' : s.tipo === 'lm' ? 'lm' : ''}" style="${(s.tipo === 'col' || s.tipo === 'sug') ? 'background' : (s.tipo === 'ring' || s.tipo === 'esp') ? 'border-color' : 'border-top-color'}:${s.color};color:${s.color}"></i>`}${esc(s.nombre)}</span>`).join('')
    + (conBandas ? `<span><i class="sw band" style="background:repeating-linear-gradient(135deg,#F1F3F5 0 3px,#E2E7EB 3px 5px)"></i>${esc(ml(MC))} en curso</span><span><i class="sw band" style="background:#E8F5FC;border-color:#149CDC"></i>captura ${esc(rango(MK))}</span>` : '');      // 0.6.0: "última venta real" y "último mes pronosticado" ya están rotulados dentro del gráfico
}
function tablaSeries(o) {
  const ms = o.meses.filter(m => o.series.some(s => ok(s.data[m]) && s.data[m] !== 0));
  return `<div class="tw" role="region" tabindex="0" aria-label="Tabla del gráfico" style="max-height:340px;margin-top:10px"><table class="tbl"><thead><tr><th class="l">Mes</th>${o.series.map(s => `<th>${esc(s.nombre)}</th>`).join('')}<th class="l">Estado</th></tr></thead><tbody>` +
    ms.map(m => `<tr><td class="l">${ml(m)}${(o.incompletos || []).includes(m) ? ' ▲ incompleto' : ''}${(o.exclKam || []).includes(m) ? ' · forecast excluido de la medición' : ''}</td>${o.series.map(s => `<td>${ok(s.data[m]) ? esc(o.tip(s.data[m])) : s.vacio && s.vacio[m] ? esc(s.vacio[m]) : '—'}</td>`).join('')}<td class="l">${EST_C[estadoMes(m)]}</td></tr>`).join('') + '</tbody></table></div>';      // 0.9.16: "sin forecast todavía"
}
/* 0.7.1 · la serie "Venta real" dice de qué fuente sale: sell through, sell out o sell in directo. Con varias fuentes,
   el % de cada una en las piezas de venta real de los últimos 12 meses de lo seleccionado (los clientes mixtos se reparten según su origen). */
function realNombre(sel) {
  const ms = MH.slice(-12), w = {};
  sel.forEach(pp => {
    const pz = ms.reduce((a, m) => a + (pp.real[m] || 0), 0); if (!(pz > 0)) return;
    const mz = origenProd(pp);      // fuente del producto (origenPz); si no viene, la del distribuidor
    Object.entries(mz).forEach(([t, v]) => { if (ok(v)) w[t] = (w[t] || 0) + pz * v; });
  });
  const tot = Object.values(w).reduce((a, b) => a + b, 0), ts = Object.entries(w).filter(([, v]) => v / tot >= 0.005).sort((a, b) => b[1] - a[1]);
  const nom = t => (TIPO[t] || { c: t }).c;
  if (!ts.length) { const t = sel.length ? tipoDe(sel[0].clase) : null; return 'Venta real' + (t ? ' · ' + nom(t) : ''); }
  if (ts.length === 1) return 'Venta real · ' + nom(ts[0][0]);
  return 'Venta real · ' + ts.map(([t, v]) => nom(t) + ' ' + nf.format(Math.round(v / tot * 100)) + ' %').join(' + ');
}
/* series estándar: selección en colones, o un producto en su unidad */
function seriesDe(sel, p) {
  const f = p ? fac(p) : 1, conv = (q, pp) => p ? (q || 0) / f : pv(pp, q);
  const agg = (fn, ms) => { const o = {}; ms.forEach(m => { o[m] = sel.reduce((a, pp) => a + fn(pp, m), 0); }); return o; };
  const conSI = sel.some(pp => tipoDe(pp.clase) !== 'sell in directo');
  const pas = MH.filter(m => m >= '2025-01'), kamMs = MV.filter(m => MF.includes(m) || m === MC);
  const s = [];
  if (conSI) s.push({ nombre: 'Sell in', desc: 'Lo que Brinova le facturó al distribuidor (Softland)', tipo: 'col', color: COL.si, data: agg((pp, m) => conv(pp.sellIn[m], pp), MH) });
  s.push({ nombre: 'Venta real', desc: realNombre(sel) + ': lo que vendió el distribuidor o las tiendas', tipo: 'line', color: COL.real, data: agg((pp, m) => conv(pp.real[m], pp), MH) });
  const kp = agg((pp, m) => conv(pp.kamPasadoPz && pp.kamPasadoPz[m], pp), pas); Object.keys(kp).forEach(k => { if (!kp[k]) delete kp[k]; });
  s.push({ nombre: 'Forecast pasado', desc: 'El número que quedó en tu formulario oficial de cada mes (ciclos anteriores)', tipo: 'ring', color: COL.kam, data: kp });
  s.push({ nombre: p && fuenteEst(p) !== 'algoritmo' ? lzNombreEst(p) : 'Pronóstico estimado', desc: 'Propuesta del algoritmo de Brinova: promedio de la venta real de 3, 6 y 12 meses × temporada', tipo: 'dash', color: COL.alg, data: p && sinEst(p) ? {} : agg((pp, m) => conv(pp.alg[m], pp), MF) });      // 100-LANZ      // UX-1130: sin la sigla FCST
  s.push({ nombre: 'Tu forecast', desc: 'Tu formulario vigente más los cambios que guardes en este portal', tipo: 'lm', color: COL.kam, data: agg((pp, m) => p ? kamPz(pp, m) / f : kamVal(pp, m), kamMs) });      // UX-1130: antes "Forecast KAM vigente (con ajustes)"
  { const sf = msSinFcst(sel), kd = s[s.length - 1]; sf.forEach(m => { delete kd.data[m]; }); if (sf.length) kd.vacio = Object.fromEntries(sf.map(m => [m, 'sin forecast todavía'])); }      // 0.9.16: sin punto en 0 en un mes sin formulario
  s.forEach(x => { if (!x.key) x.key = SER_KEY[x.tipo] || x.nombre; });      // 070-GRAFICO: clave estable para prender/apagar la serie
  return s;
}
const SER_KEY = { col: 'si', line: 'real', ring: 'kp', dash: 'alg', lm: 'kam', sug: 'sug', esp: 'esp', ord: 'ord' };
/* 070-GRAFICO · unidad para sumar productos (varios distribuidores): la presentación común si todos traen la misma; si cambian (caja de 24 y de 48), piezas. Nunca cajas de tamaños distintos. */
function unidadGraf(ps) {      // 090-CAJAS: en la caja de Brinova (cajaDe) si la hay; si no, la unidad del formulario
  const us = [...new Set(ps.map(p => cajaDe(p) ? cajaDe(p).pz : (p.uPz || 1)))], mixto = us.length > 1;
  if (S.unidad !== 'pz' && !mixto && us[0] > 1) return { f: us[0], nom: uNomLista(ps[0]), mixto: false };
  return { f: 1, nom: 'piezas', mixto };
}
const mesesGraf = () => MH.concat(MF.filter(m => !MH.includes(m))).filter(m => m >= S.desde);
function spark(p) {
  const hm = MH.slice(-12), a = hm.map(m => p.real[m] || 0), b = MF.map(m => p.alg[m] || 0), all = a.concat(b);   // 0.4.0: todo el horizonte del algoritmo
  const mx = Math.max(...all, 1), W = 120, H = 30, n = all.length, x = i => 2 + i * (W - 4) / (n - 1), y = v => H - 3 - (H - 6) * v / mx;
  /* 0.9.18: un mes sin reporte de la clase (p.clase, o p.inc en las filas agrupadas) no se dibuja en 0: la línea se corta ahí */
  const inc = p.clase ? hm.filter(m => mesInc(p.clase, m)) : (p.inc || []), salta = i => inc.includes(hm[i]) && !(a[i] > 0);
  let pen = false; const pa = a.map((v, i) => { if (salta(i)) { pen = false; return ''; } const s = (pen ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(v).toFixed(1); pen = true; return s; }).join('');
  let ult = a.length - 1; while (ult > 0 && salta(ult)) ult--;
  const pb = [ult].concat(b.map((_, j) => a.length + j)).map((i, k) => (k ? 'L' : 'M') + x(i).toFixed(1) + ' ' + y(all[i]).toFixed(1)).join('');
  return `<svg viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" aria-hidden="true"><line x1="2" x2="${W - 2}" y1="${H - 3}" y2="${H - 3}" stroke="#E3E8EC"/><path d="${pa}" fill="none" stroke="${COL.real}" stroke-width="1.6"/><path d="${pb}" fill="none" stroke="${COL.alg}" stroke-width="1.6" stroke-dasharray="3 3"/></svg>`;
}

/* ---------- encabezado y filtros ---------- */
/* 094 (26-nov): la línea de BI decía "datos del 2026-11-24 12:30" con los datos regenerados el 26-nov 19:2x. Esa fecha es datos.json › generado
   (cuándo corrió el generador), no la de la captura: la web lee datos.json de OneDrive, y la copia de OneDrive todavía era la del 24-nov
   (la misma de backups/actualizacion_20261124_1225), o sea que OneDrive no había subido la corrida nueva. Ahora dice "datos generados el …",
   cuándo llegó ese datos.json a OneDrive (portal.js › window.portalDatosEn) y, aparte, cuándo se guardó la captura por última vez. */
const k94Fecha = f => { if (!f) return '—'; const t = String(f); if (/^\d{4}-\d{2}-\d{2} \d{2}:\d{2}/.test(t)) return fFecha(t) + ' ' + t.slice(11, 16); const d = new Date(t); return isNaN(d) ? t : d.toLocaleDateString('es-CR', { day: '2-digit', month: '2-digit', year: 'numeric' }) + ' ' + d.toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit', hour12: false }); };
/* rediseño 8-dic (BASE, §1): la barra superior es la única que dice el ciclo, el cierre y el avance: "Ciclo dic 26 · cierra 31 dic · 12/292 listos".
   El avance es el de la selección del selector (todos o un distribuidor). El title lleva el avance por distribuidor y la fecha de los datos; el
   detalle de BI (OneDrive, captura guardada, ciclo fijado, órdenes en vivo) va en el menú "BI ▾" (#ux-bi-info). */
function avanceSel() {      // { cerrado, progreso, pendiente, total } de la selección; null antes de que arranque el cierre (app_9)
  try { return typeof k72Cuenta === 'function' ? k72Cuenta(k72Prods(S.dist)) : null; } catch (e) { return null; }
}
function pintarCiclo() {
  const capEn = Object.values(remote || {}).map(r => r && r.en).filter(Boolean).sort().pop(), sub = window.portalDatosEn;
  const tc = $('#t-ciclo'), n = avanceSel();
  let listo = false; try { listo = !!(envio && envio.estado === 'listo'); } catch (e) { }
  const porCl = (() => { try { return D.clases.filter(c => k72Prods(c).length).map(c => { const x = k72Cuenta(k72Prods(c)); return c + ': ' + x.cerrado + '/' + x.total + ' listos'; }).join('\n'); } catch (e) { return ''; } })();
  if (tc) {
    tc.innerHTML = `<span class="ciclo-c">Ciclo <b>${esc(ml(D.ciclo || MC))}</b></span>`
      + (VENCIDO ? '<span class="ciclo-x"><b>captura cerrada</b></span>' : CAP_HASTA ? `<span class="ciclo-x">cierra <b>${esc(fFecha(CAP_HASTA).replace(/ \d{2}$/, ''))}</b></span>` : '')
      + (n && n.total ? `<span class="ciclo-x ciclo-a"><b>${fN(n.cerrado)}/${fN(n.total)}</b> listos${S.dist !== 'TODOS' ? '<span class="vh"> en ' + esc(S.dist) + '</span>' : ''}</span>` : '')
      + (listo ? '<span class="ciclo-x ciclo-ok">forecast listo</span>' : '');
    tc.title = `Captura ${rango(MK)}${CAP_HASTA ? ' hasta el ' + fFecha(CAP_HASTA) : ''}${porCl ? '\n' + porCl : ''}\nDatos actualizados el ${fFecha(String(D.generado || '').slice(0, 10))}${capEn ? ' · tu captura se guardó el ' + k94Fecha(capEn) : ''}`;
  }
  const bi = $('#ux-bi-info'); if (bi) bi.innerHTML = (`${nb('version', 'datos generados el ' + esc(k94Fecha(D.generado)))}${sub ? ' (en OneDrive desde el ' + esc(k94Fecha(sub)) + ')' : ''} · ${capEn ? 'captura guardada el ' + esc(k94Fecha(capEn)) : 'sin captura guardada'}${CAL && CAL.forzado ? ' · ciclo fijado por BI' : ''}${D.ordenesVivo ? ' · órdenes de exportación en vivo (ordenes.json' + (D.ordenesVivo.actualizado ? ', ' + esc(fFecha(D.ordenesVivo.actualizado)) + (D.ordenesVivo.por ? ' · ' + esc(D.ordenesVivo.por) : '') : '') + (D.ordenesVivo.sinProducto.length ? ' · ' + D.ordenesVivo.sinProducto.length + ' líneas sin producto en el portal' : '') + ')' : ''}`).replace(/^ · /, '');
}
const pintarBarra = () => pintarCiclo();
/* el selector de distribuidor es UN componente (#ui-dist): segmentado (#f-dist) si cabe en la barra; si no (Mónica con 9 países, o el celular), la
   lista (#ux-dist-sel). Los dos usan los mismos botones [data-d] de #f-dist (la lista hace click en el botón). */
function uiDistAjustar() {
  const box = $('#ui-dist'), seg = $('#f-dist'); if (!box || !seg) return;
  const movil = window.matchMedia && matchMedia('(max-width: 760px)').matches;
  const lista = movil || seg.scrollWidth > box.clientWidth + 1;
  if (box.classList.contains('modo-lista') !== lista) box.classList.toggle('modo-lista', lista);
}
{ const box = document.getElementById('ui-dist'); let raf = 0; if (box && typeof ResizeObserver !== 'undefined') new ResizeObserver(() => { cancelAnimationFrame(raf); raf = requestAnimationFrame(uiDistAjustar); }).observe(box); }
function pintarEncabezado() {
  $('#t-kam').textContent = D.kam;
  pintarCiclo();
  const n = c => P.filter(p => c === 'TODOS' || p.clase === c).length;
  $('#f-dist').innerHTML = ['TODOS'].concat(D.clases).map(c =>
    `<button type="button" data-d="${esc(c)}" aria-pressed="${S.dist === c}"${claseInactiva(c) ? ` title="${esc(c + ' ' + claseEstTxt(c) + ((ESTC[c] || {}).nota ? ': ' + ESTC[c].nota : ''))}"` : ''}>${c === 'TODOS' ? (tipoClases() === 'cadena' ? 'Todas' : 'Todos') : esc(c)}<span class="c">${n(c)}</span>${claseInactiva(c) ? `<span class="ux-tr">${esc(claseEstTxt(c))}</span>` : ''}</button>`).join('');      // UX-1130: distribuidor en transición rotulado
  { const s = $('#ux-dist-sel'); if (s) { s.innerHTML = ['TODOS'].concat(D.clases).map(c => `<option value="${esc(c)}"${S.dist === c ? ' selected' : ''}>${c === 'TODOS' ? esc(todosTxt()) : esc(c)} (${n(c)})${claseInactiva(c) ? ' · ' + esc(claseEstTxt(c)) : ''}</option>`).join(''); s.setAttribute('aria-label', palabraClase()); } }
  { const g = $('#f-dist'); if (g) g.setAttribute('aria-label', palabraClase()); }
  /* 0.10.6: un solo menú de filtros de productos (Capturar › Mostrar): los de Capturar y los que tenía la lista del Resumen ("Productos del mix") */
  const ch2 = [['todos', 'Todos', ''], ['editados', 'Que cambiaste', 'Productos en los que cambiaste algún número en este portal'], ['dif', 'Lejos del estimado', 'Tu forecast queda más de 50 % arriba o abajo del pronóstico estimado'], ['aviso', 'Con aviso', 'Productos con un aviso que pide revisión (⚠, ! o ?)'],
    ['alerta', 'Con alerta', 'Alerta de inventario, precio o dato a revisar'], ['invbajo', 'Riesgo de quiebre', 'Días de inventario bajo el mínimo del ' + palabraClase({ min: true })], ['invalto', 'Sobrestock o exceso', 'Días de inventario sobre el máximo del ' + palabraClase({ min: true })], ['cae', 'Venta cayendo', 'Venta de los 3 últimos meses 10 % o más abajo que el año anterior']]
    .concat(P.some(p => p.esNuevo) ? [['nuevos', 'Nuevos', 'Productos nuevos o de lanzamiento']] : []);      // 094: textos cortos para que los filtros quepan en una fila
  { const c2 = $('#chips2'); if (c2) c2.innerHTML = ch2.map(([k, t, ti]) => `<button type="button" class="chip" data-chip2="${k}" aria-pressed="${S.chip2 === k}"${ti ? ` title="${ti}"` : ''}>${t}<span class="c" data-c2="${k}"></span></button>`).join(''); }      // UX-1201: conteo dentro del menú "Mostrar"
  document.querySelectorAll('#f-unidad button').forEach(b => b.setAttribute('aria-pressed', b.dataset.u === S.unidad));
  const fm = $('#f-mon'); if (fm) { fm.hidden = !MON.tc; fm.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.mon === 'USD') === MON.usd)); }      // 092-USD: solo si datos.usd (exportación)
  { const vt = $('#ux-ver-t'); if (vt) { vt.textContent = S.unidad === 'pz' ? 'piezas' : 'del formulario'; vt.parentNode.title = 'Cantidades en ' + (S.unidad === 'pz' ? 'piezas (unidad estándar)' : 'la unidad de tu formulario'); } }
  const t3 = $('#tab-c3'); if (t3) t3.hidden = !conExportacion();      // Órdenes: solo exportación
  const bk = $('#b-comokam'); if (bk) { const on = document.body.classList.contains('como-kam'); bk.setAttribute('aria-pressed', on); }
  requestAnimationFrame(uiDistAjustar);
}
const enDist = p => S.dist === 'TODOS' || p.clase === S.dist;
function pasaChip(p, k) {
  if (k === 'alerta') return alertas(p).length > 0;
  if (k === 'invbajo') { const e = estInvP(p); return !!e && e[0] === 'bad'; }
  if (k === 'invalto') { const u = umbral(p.clase); return !p.esNuevo && !u.sinRegla && dias(p) != null && dias(p) > u.sobrestock; }      // rediseño 8-dic (§3.4): una clase sin regla no cuenta
  if (k === 'nuevos') return !!p.esNuevo;      // 100-LANZ      // 0.5.1: sobrestock de la clase
  if (k === 'dif') { const d = dif(p); return d != null && Math.abs(d) > 0.5; }
  if (k === 'cae') { const t = tend(p); return t != null && t <= -0.1; }
  if (k === 'editados') return p.codigos.some(c => MK.some(m => editado(c, m)));
  if (k === 'aviso') return avisosFuertes(p).length > 0 || unidPend(p).length > 0;      // las notas grises (solo más de 3 × el algoritmo) no cuentan como aviso · 090-UNIDADES: sí los avisos de unidades sin confirmar
  return true;
}
const filtrados = () => { const q = S.q.trim().toLowerCase(), om = ocFilActivo() ? ocMes() : null; return P.filter(p => enDist(p) && (!S.cat || p.cat === S.cat) && (!q || p.txt.includes(q)) && pasaChip(p, S.chip) && (!om || pasaOc(p, om))); };      // 0.9.16: filtro "Solo los que van / no van"


/* ---------- rediseño 8-dic: la guía de 4 pasos se fue (§1). El avance y el cierre viven en la barra superior (#t-ciclo, pintarCiclo) y la
   explicación en el panel de ayuda. pintarGuia() queda como alias de pintarBarra() porque la llaman el guardado, el cierre y vista(). */
function pintarGuia() { pintarBarra(); }


/* 0.4.0 · categorías (24/11): productos[].cat sale de T_SKU › CATEGORÍA PORTAL (o BFCST); productos[].catFuente dice de dónde.
   datos.categorias = {fuente, porFuente}. Si algún día trae el orden (orden/lista: [nombres]) o nombres para mostrar (nombres: {CAT: "Nombre"}), se usan. */
function ordenCategorias() { const c = D.categorias; if (Array.isArray(c)) return c.map(x => typeof x === 'string' ? x : x && (x.cat || x.nombre)).filter(Boolean); if (c && Array.isArray(c.orden || c.lista)) return (c.orden || c.lista).map(x => typeof x === 'string' ? x : x && (x.cat || x.nombre)).filter(Boolean); return null; }
const SIGLAS = new Set(['POP', 'PT', 'SKU', 'BI']);
function nombreCat(k) { const n = D.categorias && !Array.isArray(D.categorias) && D.categorias.nombres && D.categorias.nombres[k]; if (n) return n; if (k === 'Sin categoría') return k;
  const t = k.toLowerCase().replace(/\p{L}+/gu, w => SIGLAS.has(w.toUpperCase()) ? w.toUpperCase() : w); return t.charAt(0).toUpperCase() + t.slice(1); }
/* categorias.descripcion (24/11): "qué incluye" cada categoría; va de subtítulo discreto y tooltip del grupo */
const descCat = k => (D.categorias && !Array.isArray(D.categorias) && D.categorias.descripcion && D.categorias.descripcion[k]) || '';
const CATF = { tsku: 'T_SKU (código)', 'tsku-producto': 'T_SKU (producto)', bfcst: 'BFCST', sin: 'sin categoría' };
const cuentaFuentes = ps => { const g = {}; ps.forEach(p => { const k = p.catFuente || '¿?'; g[k] = (g[k] || 0) + 1; }); return 'categoría de: ' + Object.entries(g).map(([k, n]) => (CATF[k] || k) + ' ' + n).join(', '); };
function catFuenteTxt() { const c = D.categorias; if (!c || Array.isArray(c)) return 'Categoría: BFCST (datos sin campo categorias).'; return 'Categoría desde ' + (c.fuente || '—') + (c.porFuente ? ' · ' + Object.entries(c.porFuente).map(([k, n]) => (CATF[k] || k) + ' ' + n).join(', ') : '') + '.'; }
const lista = xs => xs.length <= 1 ? xs.join('') : xs.slice(0, -1).join(', ') + ' y ' + xs[xs.length - 1];
const K95_CASA = /^(EL CONTRASTE|EL CONTRSTE|CONTRASTE)\s+(?=\S)/i, K95_MARCA = /^(ALABRILL|LIKE|ULTRALIM|ULTALIM)\s+(?=\S)/i;
/* ---------- rediseño 8-dic (BASE, §3.1): un solo nombre por producto ----------
   nombreProducto(p) = la descripción de la lista (la del sell in de su caja, T_SKU; descSI), en TODO el portal: grilla, detalle, orden, diálogos.
   nombreCodigo(c) = la descripción de un código (solo en la subfila del código). nomCap y nomVis quedan como alias para el código de antes. */
const nombreProducto = p => p ? String(descSI(p) || p.nombre || p.principal || '') : '';
const nombreCodigo = c => c ? String(descB(c)) : '';
const nomVis = p => nombreProducto(p);

/* ---------- rediseño 8-dic (BASE, §3.2): venta de los últimos 3 meses = los 3 últimos meses COMPLETOS de cada clase (regla 0.9.18) ----------
   venta3m(ps) con un producto o una lista: { pz, valor, pzAnt, valorAnt, var, meses, etiqueta, mixto, faltan, nota }. valor y valorAnt a precio de
   lista en colones (pásalos por fC para la moneda elegida); pz en piezas; var = valor ÷ valorAnt − 1 (null sin base). etiqueta = "sep–nov 26";
   si las clases de la selección no tienen los mismos meses, mixto = true y etiqueta = "sep–nov 26 (otros meses en 2 países)" (los meses de cada
   clase en nota). La misma cifra en tarjetas, tablas, lista y detalle. (resumen().d3 sigue siendo la de los 3 meses del calendario.) */
function venta3m(ps) {
  ps = (Array.isArray(ps) ? ps : [ps]).filter(Boolean);
  const r = { pz: 0, valor: 0, pzAnt: 0, valorAnt: 0 }, cls = [...new Set(ps.map(p => p.clase))];
  ps.forEach(p => { r.pz += +p.d3 || 0; r.pzAnt += +p.d3ly || 0; r.valor += pv(p, +p.d3 || 0); r.valorAnt += pv(p, +p.d3ly || 0); });
  const mss = cls.map(meses3c), igual = mss.every(m => m.join() === (mss[0] || []).join());
  r.meses = igual ? (mss[0] || []).slice() : [...new Set(mss.flat())].sort();
  r.mixto = !igual;
  const firma = {}; mss.forEach(m => { const k = m.join(); firma[k] = (firma[k] || 0) + 1; });
  const comun = Object.keys(firma).sort((a, b) => firma[b] - firma[a])[0] || '', otros = mss.filter(m => m.join() !== comun).length;
  r.etiqueta = !cls.length ? '—' : igual ? fMeses(r.meses) : `${fMeses(comun.split(',').filter(Boolean))} (otros meses en ${otros} ${palabraClase({ plural: otros !== 1, min: true })})`;
  r.var = r.valorAnt > 0 ? r.valor / r.valorAnt - 1 : null;
  r.faltan = cls.filter(c => falta3(c).length);
  r.nota = igual ? (r.faltan.length ? 'Sin ' + faltaTxt(r.faltan[0]) + ': se usan los 3 últimos meses completos' : '') : cls.map((c, i) => c + ': ' + fMeses(mss[i])).join(' · ');
  return r;
}

/* ---------- rediseño 8-dic (BASE, §3.6): cómo se llama la clase ----------
   palabraClase({ plural, min, cls }) = "Cadena"/"Cadenas" (Francisco: todas sus clases son cadenas), "País"/"Países" (exportación) o
   "Distribuidor"/"Distribuidores". min: en minúscula. cls: las clases a mirar (por defecto, todas las del KAM). todosTxt() = "Todas las cadenas"… */
const esCadena = cl => PRC(cl).tipo === 'CADENA' || tipoDe(cl) === 'sell out';
const esPais = cl => PRC(cl).tipo === 'EXPORTACION' || !!(D.distribuidores[cl] || {}).exportacion || (!PRC(cl).tipo && KAMN === 'MONICA');
function tipoClases(cls) { cls = (cls || D.clases).filter(Boolean); return cls.length && cls.every(esCadena) ? 'cadena' : cls.length && cls.every(esPais) ? 'pais' : 'distribuidor'; }
function palabraClase(o) {
  o = o || {}; const t = tipoClases(o.cls), W = { cadena: ['Cadena', 'Cadenas'], pais: ['País', 'Países'], distribuidor: ['Distribuidor', 'Distribuidores'] }[t];
  const w = W[o.plural ? 1 : 0]; return o.min ? w.toLowerCase() : w;
}
const todosTxt = () => ({ cadena: 'Todas las cadenas', pais: 'Todos los países', distribuidor: 'Todos los distribuidores' })[tipoClases()];
/* §3.5: "tiendas + CEDI" solo si la clase es cadena con tiendas, su CEDI suma y de verdad reporta CEDI; si no, "tiendas"; '' para distribuidores */
const cediTxt = cl => esTiendas(cl) ? (cediSuma(cl) && hayCedi(cl) ? 'tiendas + CEDI' : 'tiendas') : '';

/* ---------- rediseño 8-dic (BASE, §4.2): los dos contenedores flotantes ----------
   abrirPanel(id, o) = panel lateral (.ui-panel, 720 px; pantalla completa en el celular): detalle, ayuda, orden en el celular.
   abrirModal(id, o) = modal (.ui-modal, 480 px): confirmaciones. Los dos son <dialog> con la misma cabecera (título 16/600 y ✕ a la derecha),
   se cierran con ✕, Esc o tocando fuera, y devuelven el foco a quien los abrió. Si el <dialog id> no existe, se crea.
   o = { titulo, html, pie (html de botones, opcional), ancho ('angosto' = 480 px en el panel), alCerrar(), mantenerScroll }. Devuelve el <dialog>.
   cerrarPanel(id) / cerrarModal(id): sin id, el último abierto. uiCuerpo(id) = el cuerpo (.ui-pb) para repintar sin cerrar. */
const ICO_X = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
function uiCierreFuera(dlg) {      // donde el navegador no tiene closedby (Safari): tocar fuera cierra
  if (dlg._fuera || typeof HTMLDialogElement === 'undefined' || 'closedBy' in HTMLDialogElement.prototype) return; dlg._fuera = true;
  let fuera = false; const out = e => { const r = dlg.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
  dlg.addEventListener('pointerdown', e => { fuera = out(e); }); dlg.addEventListener('pointerup', e => { if (fuera && out(e)) dlg.close(); });
}
function uiDialogo(id, tipo) {
  let d = document.getElementById(id);
  if (!d) {
    d = document.createElement('dialog'); d.id = id; d.className = tipo; d.setAttribute('closedby', 'any'); d.setAttribute('aria-labelledby', id + '-t');
    d.innerHTML = `<header class="ui-ph"><h2 class="ui-pt" id="${esc(id)}-t" tabindex="-1"></h2><button type="button" class="ui-cerrar" data-ui-cerrar aria-label="Cerrar">${ICO_X}</button></header><div class="ui-pb" id="${esc(id)}-b"></div><footer class="ui-pf" hidden></footer>`;
    document.body.appendChild(d);
  }
  if (!d.classList.contains(tipo)) d.classList.add(tipo);
  if (!d._ui) { d._ui = true; uiCierreFuera(d); d.addEventListener('close', () => { const f = d._alCerrar; d._alCerrar = null; if (typeof f === 'function') f(); }); }
  return d;
}
function uiAbrir(id, tipo, o) {
  o = o || {}; const d = uiDialogo(id, tipo), t = d.querySelector('.ui-pt'), b = d.querySelector('.ui-pb'), f = d.querySelector('.ui-pf');
  if (o.titulo != null && t) t.textContent = o.titulo;
  if (o.html != null && b) b.innerHTML = o.html;
  if (f && o.pie != null) { f.innerHTML = o.pie; f.hidden = !o.pie; }
  d.classList.toggle('angosto', o.ancho === 'angosto');
  d._alCerrar = o.alCerrar || null;
  if (!d.open) { d.showModal(); if (t) { if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1'); t.focus({ preventScroll: true }); } }      // el foco va al título (lo lee el lector de pantalla), no al ✕
  if (b && !o.mantenerScroll) b.scrollTop = 0;
  return d;
}
const abrirPanel = (id, o) => uiAbrir(id, 'ui-panel', o);
const abrirModal = (id, o) => uiAbrir(id, 'ui-modal', o);
function uiCerrar(sel, id) { const d = id ? document.getElementById(id) : $$(sel).filter(x => x.open).pop(); if (d && d.open) d.close(); }
const cerrarPanel = id => uiCerrar('dialog.ui-panel', id);
const cerrarModal = id => uiCerrar('dialog.ui-modal', id);
const uiCuerpo = id => { const d = document.getElementById(id); return d ? d.querySelector('.ui-pb') : null; };
/* aviso de datos de una clase, UNA vez (§2.1): un ícono con el texto al pasar el cursor (y para el lector de pantalla) */
const htmlAvisoIco = (txt, cls) => txt ? `<span class="ui-aviso-i ${cls || 'warn'}" tabindex="0" role="img" aria-label="${esc(txt)}" title="${esc(txt)}">!</span>` : '';

/* ---------- rediseño 8-dic (BASE, §1): un solo camino al detalle del producto ----------
   abrirDetalle(id) abre el detalle del producto (0.10.6: en línea, debajo de su fila en Capturar: div#det; lo pinta DETALLE con abrir/pintarDetalle
   de app_3). Úsala desde cualquier vista: lleva a Capturar con esa fila abierta. */
function abrirDetalle(id) { if (typeof abrir === 'function') return abrir(id); }

/* app_2a_resumen.js · RESUMEN (dueño: agente RESUMEN; especificación §2.1, §3 y §4).
   Rediseño 8-dic: Resumen y Distribuidores en UNA vista, con el mismo esqueleto para los 4 KAM: 4 tarjetas (.ui-card), un gráfico mes a mes
   (venta real, tu forecast, estimado) y una tabla por distribuidor/país/cadena (.ui-tabla). La vista de BI conserva además la tabla vieja
   (fuente de la demanda, venta en moneda local, sesgo), el tránsito por distribuidor (r92Dist) y las notas.
   0.10.6 (9-dic, pedido de la usuaria: "una sola tabla de productos, en Capturar"): se retira "Productos del mix" (BI) con su buscador, filtros, orden,
   agrupar por producto y la barra "Pedido sugerido de: <mes>"; todo pasó a Capturar (menú Mostrar, la grilla y el detalle en línea; ver CHANGELOG 0.10.6).
   Debajo de la tabla por clase, un bloque "Por categoría" (pintarCategorias): una fila por categoría con sus subtotales; 0.10.8: tocarla la despliega
   ahí mismo con sus productos en modo consulta (resFilaProd) y el detalle de solo lectura debajo de la fila (antes llevaba a Capturar).
   Siguen aquí, porque otras áreas las usan: el pedido sugerido por producto (oc*: ocEst, ocMes, OC_K, ocExpo…; CAPTURAR y el detalle los leen) y pintarMetodo. */

/* ---------- rediseño 8-dic (RESUMEN, §2.1): la vista. #r92-dist nace .solo-bi en la plantilla (INTEGRACION 8-dic) ---------- */
const resBI = () => document.body.classList.contains('admin') && !document.body.classList.contains('como-kam');
function pintarResumen() {
  S.prod = null; S.prodDist = 'TODOS';      // el Resumen muestra siempre la selección de la barra superior (sin filtro de producto)
  pintarHorizonte(); pintarKpis(); pintarTotal(); pintarDistribuidores();
  r92Dist();      // solo BI (la sección queda oculta para el KAM)
}
/* "Ver como KAM" cambia las series del gráfico (el KAM ve 3; BI además sell in y forecast pasado) */
document.addEventListener('click', ev => { if (ev.target.closest && ev.target.closest('#b-comokam')) setTimeout(() => { if (S.vista === 'tendencia') { pintarTotal(); pintarNovedades(); } }, 0); });

/* ---------- mes en curso: una línea (rediseño 8-dic: sin la tira de meses; el gráfico ya marca el mes en curso y la captura) ----------
   0.10.6: los avisos de datos ya no van como franjas de color arriba de las tarjetas: pasan a "Novedades" (pintarNovedades, abajo). */
function pintarHorizonte() {
  const sel = P.filter(enDist), r = resumen(sel);
  const av = r.conAvance ? ` · facturado al ${esc(fFecha(D.avanceHasta))}: <b>${fC(r.avance)}</b>${r.curso ? ` (${nf.format(r.avance / r.curso * 100)} %)` : ''}` : '';
  $('#hz').innerHTML = `<p class="hz-linea">${ICO.lock}<span><b>${esc(ml(MC))}</b> en curso: ${nb('k_curso', fC(r.curso))}${av}</span></p><div class="nov" id="nov"></div>`;
  pintarNovedades();
}

/* ---------- 0.10.6 · Novedades (pedido de la usuaria, 9-dic: "esa sección naranja quiero que sea un espacio para actualizaciones y/o notas que quiera
   dejar a cada KAM… así tampoco la vemos tan atravesada") ----------
   Una fila fina arriba del Resumen (no un aviso de color): "Novedades", un punto azul si hay algo sin leer, la última en una línea (fecha · tipo ·
   texto) y "Ver todas (n)" plegable con la flecha estándar. Dos tipos en la misma lista, con una etiqueta discreta:
   - "Nota de BI": las que escribe BI en el portal (window.portalNotas de web/portal.js → <KAM>/notas.json, contrato notas-v1). Solo BI (no jefatura,
     no "Ver como KAM") ve "Escribir nota", "Editar" y "Borrar"; destino: este KAM o todos los KAM; opción "Fijar arriba".
   - "Actualización": los avisos de datos de calendario.avisos (antes, franjas en el Resumen) y el cierre de la captura, reescritos en palabras del
     KAM; el texto técnico original queda en "Detalle técnico" (solo BI). Los de alcance de BI (captura hasta, ciclo forzado) solo los ve BI.
   Lo leído se recuerda en este navegador (localStorage portal-nov-<KAM>), nunca en OneDrive: al abrir "Ver todas" el punto se apaga. */
const NOV = { notas: [], cargadas: false, error: '' };
const LS_NOV = 'portal-nov-' + String(D.kam || '').toUpperCase();
const novLeidas = () => { try { const x = JSON.parse(localStorage.getItem(LS_NOV) || '[]'); return new Set(Array.isArray(x) ? x : []); } catch (e) { return new Set(); } };
const novMarcar = ids => { const s = novLeidas(); ids.forEach(i => s.add(i)); try { localStorage.setItem(LS_NOV, JSON.stringify([...s].slice(-300))); } catch (e) { } };
const novHash = t => { let h = 0; for (const ch of String(t)) h = (Math.imul(h, 31) + ch.codePointAt(0)) | 0; return 'sis-' + (h >>> 0).toString(36); };
const NOV_PAIS = { 'REP. DOM': 'República Dominicana', 'TRINIDAD Y TOBAGO': 'Trinidad y Tobago' };
const novSinCod = t => String(t || '').replace(/\s*\(CL\d+\)/g, '').trim();
const novMes = m => { if (!m) return ''; const n = MESL[+m.slice(5, 7) - 1]; return m.slice(0, 4) === String(MC).slice(0, 4) ? n : n + ' de ' + m.slice(0, 4); };
/* un aviso de datos en palabras del KAM (sin nombres de tablas ni de archivos) */
function novTexto(a) {
  if (/^Traspaso de clase/i.test(a)) {
    const e = Object.entries(D.distribuidores || {}).find(([cl, d]) => d && d.vigente && a.includes(d.vigente.claseDestino || cl));
    const v = e && e[1].vigente;
    if (v) {
      const dest = v.claseDestino || e[0], ori = NOV_PAIS[v.claseOrigen] || v.claseOrigen || 'el país', ant = novSinCod(v.anterior || v.distribuidorAnterior);
      return `Desde ${novMes(v.desde)}, ${ori} se lleva como ${dest}${ant ? ' (antes ' + ant + ')' : ''}. Su venta, tu forecast, el sell in y las órdenes pasaron a ${dest}; el inventario viejo de ${ant || 'antes'} no cuenta, así que ${dest} queda sin días de inventario hasta su primer reporte.${v.dato === 'PROPUESTO' ? ' Es una regla provisional.' : ''}`;
    }
  }
  return ocMayus(String(a).replace(/\s*\([^()]*(?:\.xlsx|›|\bT_[A-Z_]{3,}|CL\d{4,})[^()]*\)/g, '').replace(/\bT_[A-Z_]{3,}\b/g, 'la regla de BI')
    .replace(/(\d{4})-(\d{2})-(\d{2})/g, x => fFecha(x)).replace(/\b(20\d{2})-(0[1-9]|1[0-2])\b/g, (x, y, mm) => novMes(y + '-' + mm)).replace(/\s{2,}/g, ' ').trim());
}
function novSistema() {
  const xs = [], gen = String(D.generado || '').slice(0, 10) || null;
  if (VENCIDO) xs.push({ id: 'sis-cierre-' + D.ciclo, tipo: 'sistema', fijada: true, en: CAP_HASTA, texto: `La captura del ciclo ${mll(D.ciclo)} cerró el ${fFecha(CAP_HASTA)}. Todo queda de solo lectura hasta el siguiente ciclo; lo capturado sigue guardado.` });
  ((CAL && CAL.avisos) || []).filter(a => !/^\d{4}-\d{2}(, \d{4}-\d{2})* sin formulario previo/i.test(a)).forEach(a => {
    const bi = (CAP_HASTA && /^Captura hasta \d{4}-\d{2}-\d{2}/.test(a)) || /^Ciclo forzado/i.test(a);
    const v = /^Traspaso de clase/i.test(a) ? Object.values(D.distribuidores || {}).map(d => d && d.vigente).find(x => x && a.includes(x.claseDestino || '')) : null;
    xs.push({ id: novHash(a), tipo: 'sistema', bi, en: (v && v.fecha) || gen, texto: novTexto(a), tec: a });
  });
  return xs;
}
function novTodas() {
  const ns = (NOV.notas || []).map(n => Object.assign({ tipo: 'nota' }, n));
  return novSistema().concat(ns).sort((a, b) => (!!b.fijada - !!a.fijada) || String(b.en || '').localeCompare(String(a.en || '')));
}
const novPuede = () => !!(window.portalNotas && window.portalNotas.puede) && resBI() && !document.body.classList.contains('jefatura');
const novQuien = n => n.tipo === 'nota' ? (n.porNombre || n.por || 'BI') : '';
const novTag = n => `<span class="nov-tag ${n.tipo === 'nota' ? 'nota' : 'sis'}">${n.tipo === 'nota' ? 'Nota de BI' : 'Actualización'}</span>`;
function novItem(n, leidas) {
  const nuevo = !leidas.has(n.id), bi = novPuede() && n.tipo === 'nota';
  return `<li class="nov-i${n.bi ? ' solo-bi' : ''}${n.fijada ? ' fijada' : ''}" data-nov="${esc(n.id)}"><p class="nov-im">${novTag(n)}<time${n.en ? ` datetime="${esc(String(n.en).slice(0, 10))}"` : ''}>${esc(n.en ? fFecha(n.en) : '—')}</time>${novQuien(n) ? `<span>${esc(novQuien(n))}</span>` : ''}${n.fijada ? '<span class="nov-fij">Fijada</span>' : ''}${n.destino === 'todos' ? '<span>para todos los KAM</span>' : ''}${n.editadaEn ? `<span>editada el ${esc(fFecha(n.editadaEn))}</span>` : ''}${nuevo ? '<span class="nov-nueva">nueva</span>' : ''}</p>`
    + `<p class="nov-tx">${esc(n.texto)}</p>${n.tec ? BI_DET(`<p class="tec">${esc(n.tec)}</p>`, 'Detalle técnico') : ''}`
    + (bi ? `<p class="nov-acc"><button type="button" class="ui-btn txt" data-nov-editar="${esc(n.id)}">Editar</button><button type="button" class="ui-btn txt" data-nov-borrar="${esc(n.id)}">Borrar</button></p>` : '') + '</li>';
}
function pintarNovedades() {
  const box = $('#nov'); if (!box) return;
  const kamVe = x => !x.bi, todas = novTodas(), vis = resBI() ? todas : todas.filter(kamVe), puede = novPuede(), leidas = novLeidas();
  if (!vis.length && !puede) { box.hidden = true; box.innerHTML = ''; return; }
  box.hidden = false;
  const nuevas = vis.filter(n => !leidas.has(n.id)).length, u = vis[0], ab = !!NOV.abierta;
  const ult = u ? `<span class="nov-ult">${novTag(u)}<time>${esc(u.en ? fFecha(u.en) : '')}</time>${novQuien(u) ? `<span class="nov-q">${esc(novQuien(u))}:</span>` : ''}<span class="nov-x">${esc(u.texto)}</span></span>` : `<span class="nov-ult nov-vacio">Sin novedades${NOV.error ? ' · ' + esc(NOV.error) : ''}</span>`;
  box.innerHTML = `<details class="ui-mas nov-d" id="nov-d"${ab ? ' open' : ''}><summary><span class="nov-t">Novedades</span>${nuevas ? `<span class="nov-punto" role="img" aria-label="${esc(nuevas === 1 ? '1 sin leer' : nuevas + ' sin leer')}"></span>` : ''}${ult}`
    + `<span class="nov-n">${vis.length ? `<span class="nov-ver">Ver todas (${fN(vis.length)})</span><span class="nov-cerrar">Ocultar</span>` : ''}</span></summary>`
    + `<div class="ui-mas-b"><ol class="nov-l">${vis.map(n => novItem(n, leidas)).join('')}</ol>${!NOV.cargadas && window.portalNotas ? '<p class="nov-mut">Leyendo las notas de BI…</p>' : ''}</div></details>`
    + (puede ? `<button type="button" class="ui-btn sec nov-esc solo-bi" data-nov-nueva>Escribir nota</button>` : '');
}
/* abrir "Ver todas" marca todo como leído en este navegador (el punto se apaga) */
document.addEventListener('toggle', ev => {
  const d = ev.target; if (!d || d.id !== 'nov-d') return;
  NOV.abierta = d.open; if (!d.open) return;
  const ids = [...d.querySelectorAll('.nov-i')].filter(li => li.offsetParent !== null).map(li => li.dataset.nov);
  const antes = novLeidas(); if (ids.every(i => antes.has(i))) return;
  novMarcar(ids); const p = d.querySelector('.nov-punto'); if (p) p.remove();
}, true);
/* notas de BI: se leen una vez al abrir la página (y después de escribir) */
function novCargar() {
  if (!window.portalNotas || typeof window.portalNotas.leer !== 'function') { NOV.cargadas = true; return; }
  window.portalNotas.leer().then(doc => { NOV.notas = (doc && doc.notas) || []; NOV.error = ''; }, e => { NOV.error = 'no se pudieron leer las notas de BI'; console.warn('Novedades:', e && e.message || e); })
    .finally(() => { NOV.cargadas = true; pintarNovedades(); });
}
/* escribir, editar y borrar (solo BI): el modal de BASE (abrirModal, 480 px) */
function novForm(n) {
  const pn = window.portalNotas, otros = pn ? pn.kams.length : 0, kam = esc(D.kam || '');
  abrirModal('nov-dlg', { titulo: n ? 'Editar nota' : 'Escribir nota para ' + (D.kam || 'el KAM'),
    html: `<form class="nov-f" id="nov-f" novalidate><label class="nov-fl" for="nov-tx">Texto <span class="nov-mut">(lo ve el KAM arriba de su Resumen)</span></label><textarea id="nov-tx" data-nota-bi rows="5" maxlength="2000" required>${esc(n ? n.texto : '')}</textarea>
      <label class="nov-ck"><input type="checkbox" id="nov-fij"${n && n.fijada ? ' checked' : ''}> Fijar arriba</label>
      ${n ? `<p class="nov-mut">Para ${n.destino === 'todos' ? 'todos los KAM: el cambio se guarda en la carpeta de cada uno' : kam}.</p>`
        : `<fieldset class="nov-dest"><legend>Para</legend><label><input type="radio" name="nov-dest" value="kam" checked> ${kam}</label>${otros > 1 ? `<label><input type="radio" name="nov-dest" value="todos"> Todos los KAM (${fN(otros)})</label>` : ''}</fieldset>`}
      <p class="nov-err" id="nov-err" role="alert" hidden></p></form>`,
    pie: `<button type="button" class="ui-btn pri" data-nov-guardar="${n ? esc(n.id) : ''}">Guardar</button><button type="button" class="ui-btn sec" data-ui-cerrar>Cancelar</button>` });
  setTimeout(() => { const t = $('#nov-tx'); if (t) t.focus(); }, 0);
}
async function novGuardar(op, btn) {
  const pn = window.portalNotas; if (!pn || !novPuede()) return;
  if (btn) btn.disabled = true;
  try {
    const r = await pn.guardar(op);
    NOV.notas = (r.doc && r.doc.notas) || []; NOV.cargadas = true; NOV.abierta = true;
    if (op.op !== 'borrar') { const n = NOV.notas.find(x => x.id === op.id) || NOV.notas[NOV.notas.length - 1]; if (n) novMarcar([n.id]); }      // lo que escribe BI no le aparece como nuevo a BI
    cerrarModal('nov-dlg'); pintarNovedades();
    toast((op.op === 'borrar' ? 'Nota borrada' : 'Nota guardada') + (op.todos ? ' para todos los KAM' : ' para ' + (D.kam || 'el KAM')) + (r.fallas.length ? '. No se pudo en: ' + r.fallas.join(', ') : ''));
  } catch (e) {
    const er = $('#nov-err'); if (er) { er.hidden = false; er.textContent = 'No se pudo guardar: ' + (e && e.message || e) + '. Revisa la conexión e intenta de nuevo.'; } else toast('No se pudo guardar la nota');
  } finally { if (btn && btn.isConnected) btn.disabled = false; }
}
document.addEventListener('click', ev => {
  const t = ev.target; if (!t.closest) return;
  if (t.closest('[data-nov-nueva]')) { novForm(null); return; }
  const ed = t.closest('[data-nov-editar]'); if (ed) { const n = NOV.notas.find(x => x.id === ed.dataset.novEditar); if (n) novForm(n); return; }
  const bo = t.closest('[data-nov-borrar]');
  if (bo) { const n = NOV.notas.find(x => x.id === bo.dataset.novBorrar); if (!n) return;
    abrirModal('nov-dlg', { titulo: 'Borrar nota', html: `<p>¿Borrar esta nota${n.destino === 'todos' ? ' de todos los KAM' : ' de ' + esc(D.kam || '')}?</p><blockquote class="nov-cita">${esc(n.texto)}</blockquote><p class="nov-err" id="nov-err" role="alert" hidden></p>`,
      pie: `<button type="button" class="ui-btn pri" data-nov-borrar-si="${esc(n.id)}">Borrar</button><button type="button" class="ui-btn sec" data-ui-cerrar>Cancelar</button>` }); return; }
  const si = t.closest('[data-nov-borrar-si]'); if (si) { const n = NOV.notas.find(x => x.id === si.dataset.novBorrarSi); if (n) novGuardar({ op: 'borrar', id: n.id, todos: n.destino === 'todos' }, si); return; }
  const g = t.closest('[data-nov-guardar]');
  if (g) {
    const tx = ($('#nov-tx') || {}).value || '', fij = !!($('#nov-fij') || {}).checked, id = g.dataset.novGuardar;
    if (!tx.trim()) { const er = $('#nov-err'); if (er) { er.hidden = false; er.textContent = 'Escribe el texto de la nota.'; } const x = $('#nov-tx'); if (x) x.focus(); return; }
    if (id) { const n = NOV.notas.find(x => x.id === id); if (n) novGuardar({ op: 'editar', id, texto: tx.trim(), fijada: fij, todos: n.destino === 'todos' }, g); }
    else { const d = document.querySelector('input[name="nov-dest"]:checked'); novGuardar({ op: 'agregar', texto: tx.trim(), fijada: fij, todos: !!d && d.value === 'todos' }, g); }
  }
});

/* ---------- tarjetas ---------- */
/* rediseño 8-dic (§2.1, §4.2): UNA tarjeta de cifra (.ui-card: etiqueta 12/500, valor 24/600, nota 12) */
function uiCard(lbl, v, nota, cls, tit) {
  return `<div class="ui-card"${tit ? ` title="${esc(tit)}"` : ''}><span class="ui-card-l">${lbl}</span><span class="ui-card-v">${v}</span><span class="ui-card-n${cls ? ' ' + cls : ''}">${nota || '&nbsp;'}</span></div>`;
}
const resExpo = cls => cls.some(ocExpo);      // exportación: la 4.ª tarjeta y la columna son la próxima orden del país
const resPC = cl => (typeof p097De === 'function' && p097De(cl)) || null;      // propuesta de compra del país (app_5)
const resProx = cl => { const pc = resPC(cl); return pc && pc.proximaOrden || null; };
/* pedido sugerido de una selección (Costa Rica): el del mes que muestra el Resumen (el de la próxima orden; ocMes) */
function resPedido(ps, m) {
  const n = ocCuenta(ps, m), cls = [...new Set(ps.map(p => p.clase))];
  const sinInv = cls.length > 0 && cls.every(ocSinInvCl), sinCalc = !n.va && ps.length > 0 && ps.every(p => ['sin', 'sininv'].includes(ocEst(p, m).k));
  return { n, sinInv, sinCalc };
}
function pintarKpis() {
  const sel = P.filter(enDist), r = resumen(sel), v3 = venta3m(sel), cls = S.dist === 'TODOS' ? D.clases.slice() : [S.dist];
  /* 1 · venta de los 3 últimos meses completos (§3.2). La etiqueta lleva los meses; si alguna clase usa otros meses, se dice en la nota */
  const [v3m, v3o] = String(v3.etiqueta).split(/ \((.*)\)$/);
  const k1 = uiCard('Venta últimos 3 meses · ' + esc(v3m), fC(v3.valor),
    (v3.var == null ? 'sin base del año anterior' : `${flecha(v3.var)}${fP(v3.var)} contra el año anterior`) + (v3o ? ` <span class="res-mut">· ${esc(v3o)}</span>` : ''), v3.var == null ? '' : cls3(v3.var) === 'flat' ? '' : cls3(v3.var),
    [v3.nota, 'Año anterior: ' + fC(v3.valorAnt)].filter(Boolean).join('\n'));
  /* 2 · tu forecast de los meses de captura */
  const sf = r.sinFcst.length ? ` · ${esc(fMeses(r.sinFcst))} sin forecast todavía` : '';
  const k2 = uiCard(`Tu forecast · próximos ${MK.length} meses`, nb('k_kam', fC(r.kam)), `${esc(fMeses(MK))} · ${fN(r.pzk)} pz${sf}`, '',
    r.sinFcst.length ? 'Todavía no hay formulario de ' + fMeses(r.sinFcst) + ': no capturaste ese mes y no se dibuja en 0.' : '');
  /* 3 · contra el estimado de los mismos meses (sin los meses sin forecast todavía) */
  const k3 = uiCard('vs estimado', r.difK == null ? '—' : `<span class="res-fl">${flecha(r.difK)}</span>${fP(r.difK)}`,
    `Estimado ${nb('k_alg', fC(r.algC))}${r.sinFcst.length ? ' sin ' + esc(fMeses(r.sinFcst)) : ''}${r.difK != null && Math.abs(r.difK) > 0.5 ? ' · <span class="res-warn">lejos del estimado</span>' : ''}`, '',
    r.sinFcst.length ? 'Estimado de todos los meses: ' + fC(r.alg) + '. Tu forecast se compara sin ' + fMeses(r.sinFcst) + ' (sin forecast todavía).' : '');
  /* 4 · pedido sugerido del mes (Costa Rica) o la próxima orden del país (exportación), como cifra */
  let k4;
  if (resExpo(cls)) {
    const xs = cls.map(c => [c, resProx(c)]).filter(x => x[1]), m0 = xs.map(x => x[1].mes).sort()[0];
    if (!m0) k4 = uiCard('Próxima orden', '—', cls.length === 1 ? 'sin orden en estos meses' : 'ningún país con orden en estos meses', '');
    else {
      const en = xs.filter(x => x[1].mes === m0), cj = en.reduce((a, x) => a + (+x[1].cajas || 0), 0), ocDe = x => x[1].ocLimite || (x[1].fechas || {}).oc;
      const pri = xs.filter(ocDe).sort((a, b) => ocDe(a).localeCompare(ocDe(b)))[0];      // la OC que hay que crear primero (puede ser de una orden de un mes después)
      const oc = cls.length === 1 ? (pri ? 'OC a más tardar el ' + fFecha(ocDe(pri)) : '') : pri ? `primera OC: ${fFecha(ocDe(pri))} (${pri[0]})` : '';
      const quien = cls.length === 1 ? '' : en.length === 1 ? en[0][0] + ' · ' : `${en.length} ${palabraClase({ plural: true, min: true })} · `;
      k4 = uiCard('Próxima orden', esc(ml(m0)), `${esc(quien)}${esc(ocCj(cj))}${oc ? ' · ' + esc(oc) : ''}`, '',
        en.map(x => `${x[0]}: ${ml(x[1].mes)} · ${ocCj(x[1].cajas || 0)} · ${fN(x[1].pz)} pz${x[1].combinacion ? ' · ' + x[1].combinacion : ''}`).concat(xs.filter(x => x[1].mes !== m0).map(x => `${x[0]}: ${ml(x[1].mes)}`)).join('\n'));
    }
  } else if (!ocHay()) k4 = uiCard('Pedido sugerido del mes', '—', 'sin cálculo de pedido sugerido', '');
  else {
    const m = ocMes(), x = resPedido(sel, m);
    k4 = x.n.va ? uiCard('Pedido sugerido · ' + esc(ml(m)), esc(ocCj(x.n.cajas)), `${fN(x.n.va)} ${x.n.va === 1 ? 'producto' : 'productos'} · ${fN(x.n.pz)} pz`, '',
      `${fN(x.n.va)} con pedido y ${fN(x.n.no)} sin pedido en ${ml(m)}${x.n.cls.size > 1 ? ' (' + [...x.n.cls].join(', ') + ')' : ''}`)
      : uiCard('Pedido sugerido · ' + esc(ml(m)), '—', x.sinInv ? (tipoDe(cls[0]) === 'sell in directo' && cls.length === 1 ? 'venta directa: sin pedido sugerido' : 'sin inventario: sin pedido sugerido') : x.sinCalc ? 'todavía sin pedido sugerido' : 'sin pedido este mes', '',
        x.sinInv && cls.length === 1 ? ocSinInvTxt(cls[0]) : '');
  }
  $('#kpis').innerHTML = k1 + k2 + k3 + k4;
  if ($('#res-prec')) pintarPrecision();      // el rango de meses de la precisión cambia desde "¿De dónde sale?" (app_1 › accRefrescar llama aquí)
  pintarUnidBI();      // 090-UNIDADES: lista de avisos de unidades para BI
}

/* ---------- gráfico mes a mes ---------- */
/* rediseño 8-dic (RESUMEN, §2.1): UN gráfico de la selección de la barra superior, con venta real, tu forecast y el estimado. Sin el buscador ni el
   selector de producto (el único buscador vive en Capturar; el gráfico de un producto, en su detalle), sin los chips de "Próxima orden por país"
   (viven en Órdenes); la barra de la orden del país volvió en la 0.10.4 (ordSerie). La vista de BI suma el sell in y el forecast pasado. Las series se prenden y apagan desde la leyenda. */
const RES_SER = ['real', 'alg', 'kam'];
/* 9-dic-2026 (0.10.4, pedido de la usuaria): vuelve la orden del país al gráfico principal (la barra verde de la 0.9.19). Con UN país elegido:
   una barra por mes con orden (monto de la orden), la próxima con "▼ Próxima orden" y los meses en espera con ⏸. Al pasar el mouse: cajas,
   contenedor, OC límite y por qué ese mes; al tocar la barra se abre esa orden en Órdenes (O11.abrir). No es otro camino a la orden: es la
   información de cuándo llega, junto a la venta y al forecast. */
function ordSerie(cls) {
  if (cls.length !== 1 || typeof p097De !== 'function') return null;
  const pc = p097De(cls[0]); if (!pc || (!(pc.ordenes || []).length && !(pc.esperas || []).length)) return null;
  const om = {}, em = {}, data = {};
  (pc.ordenes || []).forEach(x => { om[x.mes] = x; data[x.mes] = x.crc || 0; });
  (pc.esperas || []).forEach(e => { em[e.mes] = e; });
  return { serie: { nombre: 'Orden del país', desc: 'Propuesta de compra: lo que se pide para que llegue ese mes (toca la barra para ver la orden)', tipo: 'ord',
      color: COL.sug, data, key: 'ord', prox: pc.proximaOrden && pc.proximaOrden.mes, esperas: Object.keys(em) },
    tip: m => { const x = om[m], e = em[m];
      if (x) return [`Orden: ${fN(x.cajas)} cajas${x.combinacion ? ' · ' + x.combinacion : ''}${x.ocLimite ? ' · OC a más tardar el ' + fFecha(x.ocLimite) : ''}`, x.razonMes || x.motivo || ''].filter(Boolean);
      return e ? ['Sin orden este mes: ' + (e.motivo || 'junta carga para el mes siguiente')] : []; } };
}
document.addEventListener('click', ev => {      // 0.10.4: tocar la barra de la orden abre esa orden en Órdenes
  const g = ev.target.closest && ev.target.closest('#ch-total .g-ord');
  if (g && S.dist !== 'TODOS' && window.O11 && window.O11.abrir) window.O11.abrir(S.dist, g.dataset.m);
});
function pintarTotal() {
  const sel = P.filter(enDist), bi = resBI();
  const cls = S.dist === 'TODOS' ? D.clases : [S.dist], os = ordSerie(cls);
  const todas = seriesDe(sel).filter(s => bi || RES_SER.includes(s.key)).concat(os ? [os.serie] : []);
  if (!todas.some(s => !S.ocultas.includes(s.key))) S.ocultas = S.ocultas.filter(k => !todas.some(s => s.key === k));      // nunca un gráfico vacío
  const o = { meses: mesesGraf(), series: todas.filter(s => !S.ocultas.includes(s.key)), estados: true, incompletos: incompletosDe(cls), exclKam: exclKamDe(cls),
    eje: fEje, tip: fC, titulo: 'Mes a mes en ' + monTxt() + ' a precio de lista', izq: 0, tipExtra: os && !S.ocultas.includes('ord') ? os.tip : null };
  grafico($('#ch-total'), o);
  $('#lg-total').innerHTML = leyendaSeries(todas) + leyenda([], true) + (o.incompletos.length ? '<span><i class="sw" style="border:0;width:0;height:0;border-left:5px solid transparent;border-right:5px solid transparent;border-bottom:8px solid #D99A22"></i>mes incompleto</span>' : '');
  $('#tt-t').textContent = 'Mes a mes';
  $('#nota-total').textContent = (S.dist === 'TODOS' ? todosTxt() : S.dist) + ' · ' + (MON.usd ? 'dólares' : 'colones') + ' a precio de lista';
  const b = $('#b-desde'); if (b) b.setAttribute('aria-pressed', S.desde === '2024-01');
  const tb = document.querySelector('[data-tabla="ch-total"]'); if (tb && tb.getAttribute('aria-pressed') === 'true') $('#ch-total-tb').innerHTML = tablaSeries(o);
}
/* leyenda que funciona como slicer: cada serie es un botón con casilla; apagada = no se dibuja y no cuenta para el eje */
function leyendaSeries(series) {
  return `<span class="ser-l" role="group" aria-label="Series del gráfico: toca una para mostrarla u ocultarla">${series.map(s => {
    const on = !S.ocultas.includes(s.key), k = s.tipo === 'dash' ? 'dash' : (s.tipo === 'col' || s.tipo === 'ord') ? 'col' : s.tipo === 'ring' ? 'dot' : s.tipo === 'lm' ? 'lm' : '';
    return `<button type="button" class="ser" data-serie="${esc(s.key)}" aria-pressed="${on}" title="${on ? 'Ocultar' : 'Mostrar'} ${esc(s.nombre)}${s.desc ? ': ' + esc(s.desc) : ''}"><span class="ck" aria-hidden="true"></span><i class="sw ${k}" style="${(s.tipo === 'col' || s.tipo === 'ord') ? 'background' : s.tipo === 'ring' ? 'border-color' : 'border-top-color'}:${s.color};color:${s.color}"></i>${esc(s.nombre)}</button>`;
  }).join('')}</span>`;
}
/* eventos de la leyenda del gráfico (data-serie) */
document.addEventListener('click', ev => {
  const t = ev.target;
  const ser = t.closest('[data-serie]');
  if (ser) {
    const k = ser.dataset.serie, on = ser.getAttribute('aria-pressed') === 'true', grupo = ser.parentElement, ley = ser.closest('.legend');
    if (on && grupo && grupo.querySelectorAll('[data-serie][aria-pressed="true"]').length <= 1) { toast('Deja al menos una serie visible'); return; }
    S.ocultas = on ? S.ocultas.concat(k) : S.ocultas.filter(x => x !== k); guardarGraf();
    if (S.vista === 'tendencia') pintarTotal();
    const otro = ley && ley.querySelector(`[data-serie="${CSS.escape(k)}"]`); if (otro) otro.focus();      // la leyenda se repinta: el foco vuelve al mismo botón
    return;
  }
  const d = t.closest('[data-d]'); if (d) { S.prodDist = 'TODOS'; return; }      // cambio de distribuidor arriba: el alcance del producto vuelve a "todos"
});
let rafCap = 0;
document.addEventListener('fcst:captura', ev => {      // contrato común: {clase, cod, mes}
  const x = ev.detail || {}, L = LINES[x.clase + '__' + x.cod]; if (!L) return;
  cancelAnimationFrame(rafCap);
  rafCap = requestAnimationFrame(() => {
    if (S.vista === 'tendencia' && (!S.prod || S.prod === L.p.grupo)) pintarTotal();
  });
});
/* ---------- tabla por distribuidor, país o cadena (rediseño 8-dic, RESUMEN §2.1) ----------
   Una fila por clase (con un distribuidor elegido arriba, solo esa fila): venta de los 3 últimos meses completos (venta3m), días de inventario con la
   barrita única (htmlInv + reglaInventario, §3.4), tu forecast, contra el estimado, pedido sugerido del mes (Costa Rica) o próxima orden (exportación)
   y avance. La fila no navega (el filtro vive en la barra superior). Los avisos de datos de la clase van UNA vez, como un ícono en la columna de días
   (htmlAvisoIco: el texto al pasar el cursor o al tocarlo). En el celular, cada fila es una tarjeta (estilos_resumen.css). */
function resAvisos(cl) {
  const xs = [], d = D.distribuidores[cl] || {}, ai = avisoMesesInc([cl], MH.slice(-3)), f3 = falta3(cl);
  if (invViejo(cl)) xs.push(`Dato viejo: el inventario es del ${fFecha(d.invFecha)}; los días no se colorean`);
  if (ai) xs.push(ai.corto + (f3.length ? `; la venta de 3 meses usa ${fMeses(meses3c(cl))}` : ''));
  else if (f3.length) xs.push(`La venta de 3 meses usa ${fMeses(meses3c(cl))}: falta ${faltaTxt(cl)}`);
  if (!ai && d.ultimoMes && d.ultimoMes < D.corte) xs.push('Venta reportada hasta ' + ml(d.ultimoMes));
  if (!d.invFecha && tipoDe(cl) !== 'sell in directo') xs.push('Sin reporte de inventario');
  if (claseInactiva(cl)) xs.push(ocMayus(String((ESTC[cl] || {}).nota || claseEstTxt(cl))));
  return xs.length ? xs.map(x => x.replace(/[.\s]+$/, '')).join('. ') + '.' : '';
}
function resDiasTit(cl, r2) {      // lo que antes decía la tarjeta de inventario: corte, foto, tránsito, programados (en el title de la barrita)
  const d = D.distribuidores[cl] || {}, xs = [];
  const fo = fotoInv(cl), foTxt = fo && d.invFecha && String(fo).slice(0, 10) !== String(d.invFecha).slice(0, 10) ? ` (foto real del ${fFecha(fo)})` : '';
  if (d.invFecha) xs.push(`Corte del ${fInv(cl, d.invFecha)}`);
  if (r2.invTrPz > 0) xs.push(`${fN(r2.invDistPz)} pz en el ${esTiendas(cl) ? 'inventario' : palabraClase({ min: true, cls: [cl] })} + ${fN(r2.invTrPz)} pz en tránsito`);
  if (r2.progPz > 0) xs.push(`+${fN(r2.progCajas)} cajas programadas (no suman días)`);
  if (cediTxt(cl)) xs.push('Inventario de ' + cediTxt(cl));
  return xs.join('\n');
}
function resDias(cl, r2) {
  const d = D.distribuidores[cl] || {};
  if (r2.doh == null) return htmlInv(null, null, { sinDias: tipoDe(cl) === 'sell in directo' ? 'venta directa' : d.invFecha ? '—' : 'sin reporte' });
  return htmlInv(r2.doh, reglaInventario(cl), { viejo: invViejo(cl), titulo: resDiasTit(cl, r2) });
}
function resAvance(n) {
  if (!n || !n.total) return '—';
  const w = k => (n[k] * 100 / n.total).toFixed(1) + '%';
  return `<span class="res-av" title="${esc(`${n.cerrado} listos · ${n.progreso} en progreso · ${n.pendiente} ${n.pendiente === 1 ? 'pendiente' : 'pendientes'}`)}"><span class="res-av-b" aria-hidden="true"><i class="c" style="width:${w('cerrado')}"></i><i class="p" style="width:${w('progreso')}"></i></span><span>${fN(n.cerrado)} de ${fN(n.total)}</span></span>`;
}
const resCuenta = cl => { try { return k72Cuenta(k72Prods(cl)); } catch (e) { return null; } };      // app_9 (cierre por producto)
function resPedCel(cl, ps, m) {      // Costa Rica: cajas del pedido sugerido de ese mes; exportación: la próxima orden del país
  if (ocExpo(cl)) { const x = resProx(cl); return x ? `<span title="${esc(`${cl}: ${ml(x.mes)} · ${ocCj(x.cajas || 0)} · ${fN(x.pz)} pz${x.combinacion ? ' · ' + x.combinacion : ''}${x.ocLimite ? ' · OC a más tardar el ' + fFecha(x.ocLimite) : ''}`)}">${esc(ml(x.mes))} · ${esc(ocCj(x.cajas || 0))}</span>` : '<span class="res-mut">sin orden</span>'; }
  if (!ocHay()) return '<span class="res-mut">—</span>';
  const x = resPedido(ps, m);
  return x.n.va ? esc(ocCj(x.n.cajas)) : `<span class="res-mut">${x.sinInv ? '—' : x.sinCalc ? 'sin cálculo' : 'sin pedido'}</span>`;
}
function pintarDistribuidores() {
  const cls = S.dist === 'TODOS' ? D.clases.slice() : [S.dist], expo = resExpo(cls), m = ocMes(), pal = palabraClase();
  const pedTh = expo ? 'Próxima orden' : `Pedido sugerido · ${ml(m)}`;
  const fila = (nom, ps, cl, tot) => {
    const r2 = resumen(ps), v3 = venta3m(ps), av = cl ? resAvisos(cl) : '', ce = cl ? cediTxt(cl) : '';
    const dias = cl ? resDias(cl, r2) : r2.doh == null ? htmlInv(null, null, { sinDias: '—' }) : htmlInv(r2.doh, reglaInventario(cls), { titulo: 'Todos juntos: inventario en piezas ÷ venta diaria en piezas' });
    const ped = cl ? resPedCel(cl, ps, m) : expo ? (() => { const xs = cls.map(resProx).filter(Boolean), m0 = xs.map(x => x.mes).sort()[0]; return m0 ? `${esc(ml(m0))} · ${xs.filter(x => x.mes === m0).length} ${palabraClase({ plural: xs.filter(x => x.mes === m0).length !== 1, min: true })}` : '—'; })()
      : ocHay() ? (() => { const n = ocCuenta(ps, m); return n.va ? esc(ocCj(n.cajas)) : '<span class="res-mut">sin pedido</span>'; })() : '—';
    return `<tr${cl && claseInactiva(cl) ? ' class="res-inact"' : ''}><th scope="row"><span class="res-nom">${esc(nom)}</span>${ce ? `<small class="res-ce">${esc(ce)}</small>` : ''}${cl && claseInactiva(cl) ? `<small class="res-tag">${esc(claseEstTxt(cl))}</small>` : ''}${cl && (D.distribuidores[cl] || {}).vigente ? (v => `<small class="res-tag" title="${esc([v.texto, v.inventario].filter(Boolean).join(' '))}">venta heredada de ${esc(String(v.anterior || v.claseOrigen || '').split(' (')[0])}</small>`)(D.distribuidores[cl].vigente) : ''}</th>`
      + `<td class="n" data-l="Venta 3 meses"${v3.nota || v3.etiqueta ? ` title="${esc(v3.etiqueta + (v3.nota ? ' · ' + v3.nota : '') + (v3.var != null ? ' · ' + fP(v3.var) + ' contra el año anterior' : ''))}"` : ''}>${fC(v3.valor)}</td>`
      + `<td class="n res-dias" data-l="Días de inventario">${av ? htmlAvisoIco(av) : ''}${dias}</td>`
      + `<td class="n" data-l="Tu forecast">${fC(r2.kam)}</td>`
      + `<td class="n${r2.difK != null && Math.abs(r2.difK) > 0.5 ? ' res-lejos' : ''}" data-l="vs estimado"${r2.difK != null ? ` title="${esc('Estimado ' + fC(r2.algC) + (r2.sinFcst.length ? ' (sin ' + fMeses(r2.sinFcst) + ')' : ''))}"` : ''}>${r2.difK == null ? '—' : flecha(r2.difK) + fP(r2.difK)}</td>`
      + `<td class="n" data-l="${esc(pedTh)}">${ped}</td>`
      + `<td class="n" data-l="Avance">${resAvance(resCuenta(cl || S.dist))}</td></tr>`;
  };
  const filas = cls.map(cl => fila(cl, P.filter(p => p.clase === cl), cl)).join('');
  const pie = cls.length > 1 ? `<tfoot>${fila('Total', P.filter(enDist), null, true)}</tfoot>` : '';
  const tt = $('#td-t'); if (tt) tt.textContent = 'Tus ' + palabraClase({ plural: true, min: true });
  const lec = DET.lectura && S.abierto; if (lec) detAparcar();      // 0.10.8: el detalle de consulta sale antes de repintar y vuelve debajo de su fila
  $('#tab-dist').innerHTML = `<div class="ui-tabla-w res-tw"><table class="ui-tabla res-tabla" aria-labelledby="td-t">
    <colgroup><col><col class="w-128"><col class="res-w-dias"><col class="w-128"><col class="w-112"><col class="res-w-ped"><col class="w-144"></colgroup>
    <thead><tr><th scope="col">${esc(pal)}</th><th scope="col" class="n" title="Los 3 últimos meses completos de cada ${esc(palabraClase({ min: true }))}">Venta 3 meses</th><th scope="col" class="n">Días de inventario</th><th scope="col" class="n" title="${esc(fMeses(MK))}">Tu forecast</th><th scope="col" class="n">vs estimado</th><th scope="col" class="n">${esc(pedTh)}</th><th scope="col" class="n">Avance</th></tr></thead>
    <tbody>${filas}</tbody>${pie}</table></div>
    ${pintarCategorias()}
    <details class="ui-mas res-mas" id="res-mas"${S.resMas ? ' open' : ''}><summary>Ver más: precisión del forecast anterior</summary><div class="ui-mas-b" id="res-prec"></div></details>
    <div class="solo-bi res-dist-bi" id="res-dist-bi"></div>`;
  if (lec && !detPoner(S.abierto)) cerrar({ sinFoco: true });
  pintarPrecision();
  pintarDistribuidoresBI();
}
document.addEventListener('toggle', ev => { if (ev.target && ev.target.id === 'res-mas') S.resMas = ev.target.open; }, true);
/* ---------- 0.10.6 · "Por categoría" (pedido de la usuaria: "primero la categoría"): debajo de la tabla por clase, una fila por categoría de la
   selección de la barra (con Todos, sumadas todas las clases), en el orden de Capturar (k95Grupos). Las mismas cifras y reglas que la tabla por
   clase (venta3m, resumen().doh y .kam, difK, ocCuenta del mes ocMes, k72Cuenta) y que la fila de la categoría en Capturar (estimado sin los productos
   sin estimado). Tocar la fila o el nombre lleva a Capturar con esa categoría abierta (capIrCategoria, app_2b). ---------- */
/* 0.10.8 (pedido de la usuaria, 9-dic: "mejor que la vista Resumen sea eso, resumen, pero que permita ver") · la categoría ya NO lleva a Capturar:
   se despliega AHÍ MISMO con la flecha azul (S.resCatAb, mientras dure la sesión) y muestra sus productos en modo CONSULTA: una fila compacta por
   producto (las mismas celdas de Capturar: cxV3In, cxDiIn, cxEsIn y cxSug de app_2b; tu forecast del período; el aviso y su avance), sin casillas ni
   meses. Tocar el producto abre su detalle debajo de la fila, de solo lectura (app_3 › abrir(id, { lectura: true }) → resDetPoner); desde ahí,
   «Capturar este producto» lleva a Capturar. Capturar sigue siendo la única tabla donde se escribe. */
S.resCatAb = S.resCatAb || {};
const RES_K72 = { cerrado: 'listo', progreso: 'en progreso', pendiente: 'pendiente' };
function resAvisoLec(p) {      // el ícono de avisos de Capturar (UXT), sin acción: el texto va en el título y en el detalle
  const a = uxAvLista(p); if (!a.length) return '';
  const t = UXT[a[0][0]], todo = a.map(([, c, x]) => c === x ? c : c + ': ' + x).join(' · ');
  return `<span class="av ux-avt ${t[0]} res-p-av" title="${esc(t[2] + ' · ' + todo)}"><span class="ux-avi" aria-hidden="true">${t[1]}</span><b>${a.length}</b><span class="vh"> ${a.length === 1 ? 'aviso' : 'avisos'}: ${esc(todo)}</span></span>`;
}
function resFilaProd(p) {
  const u = cxU(p), nm = nombreProducto(p), ab = S.abierto === p.id && DET.lectura, c0 = p.cap[0], e = k72Estado(p);
  const [v3h, v3t] = cxV3In(p, u), [dih, dit] = cxDiIn(p), [esh, est] = cxEsIn(p, u), sg = cxSug(p, u, p.cap.length > 1 ? p.princ : c0);
  const meta = p.cap.length > 1 ? `<span class="upill ${u > 1 ? 'emp' : 'pz'}">${esc(uNom(p))}</span><span>${p.cap.length} códigos</span>` : `${k94UPill(c0)}<span>${esc(c0.cod)}</span>`;
  const tt = t => t ? ` title="${esc(t)}"` : '';
  return `<tr class="res-p${ab ? ' det-on' : ''}" data-res-p="${esc(p.id)}"><th scope="row"><span class="res-p-n"><button type="button" class="res-p-b" data-res-det="${esc(p.id)}" aria-expanded="${ab}" aria-controls="det" title="${esc(nm + ' · ' + p.clase + (ab ? '. Toca para cerrar el detalle' : '. Toca para ver el detalle debajo de la fila (solo consulta)'))}">${esc(nm)}</button>${resAvisoLec(p)}</span>`
    + `<span class="res-p-m">${meta}${S.dist === 'TODOS' && D.clases.length > 1 ? `<span>· ${esc(p.clase)}</span>` : ''}${pillNuevo(p)}</span></th>`
    + `<td class="n" data-l="Venta 3 meses"${tt(v3t)}>${v3h}</td><td class="n res-dias" data-l="Días de inventario"${tt(dit)}>${dih}</td>`
    + `<td class="n" data-l="Estimado"${tt(est)}>${esh}</td><td class="n" data-l="Tu forecast" title="${esc('Tu forecast de ' + fMeses(MK) + ', en ' + uNom(p))}"><b>${fN1(kamPz6(p) / u)}</b></td>`
    + `<td class="n res-p-vac"></td><td class="n" data-l="Pedido sugerido · ${esc(ml(ocMes()))}">${sg.h}</td>`
    + `<td class="n" data-l="Avance"><span class="res-p-k k-${e}">${RES_K72[e]}</span></td></tr>`;
}
/* el detalle de consulta (app_3) va en una fila propia, justo debajo de la fila del producto */
function resDetPoner(id) {
  const tr = document.querySelector(`#tab-dist tr[data-res-p="${CSS.escape(id)}"]`), d = detEl(); if (!tr || !d) return false;
  let dt = tr.nextElementSibling;
  if (!dt || !dt.classList.contains('res-det-tr')) { dt = document.createElement('tr'); dt.className = 'res-det-tr'; const td = document.createElement('td'); td.colSpan = tr.children.length; dt.appendChild(td); tr.after(dt); }
  if (d.parentNode !== dt.firstElementChild) dt.firstElementChild.appendChild(d);
  d.hidden = false; d.setAttribute('role', 'region'); d.setAttribute('aria-label', 'Detalle de ' + nombreProducto(PID[id]) + ', solo consulta');
  tr.classList.add('det-on');
  const b = tr.querySelector('[data-res-det]'); if (b) { b.setAttribute('aria-expanded', 'true'); b.title = nombreProducto(PID[id]) + ' · ' + PID[id].clase + '. Toca para cerrar el detalle'; }
  return true;
}
function resDetQuitar(id) {
  $$('#tab-dist tr.res-det-tr').forEach(x => x.remove());
  const tr = id && document.querySelector(`#tab-dist tr[data-res-p="${CSS.escape(id)}"]`); if (tr) tr.classList.remove('det-on');
}
/* repinta solo "Por categoría" (sin perder el detalle de consulta abierto ni el foco) */
function resCatRepintar(foco) {
  const el = $('#res-cat'); if (!el) return;
  const lec = DET.lectura && S.abierto; if (lec) detAparcar();
  el.outerHTML = pintarCategorias();
  if (lec && !detPoner(S.abierto)) cerrar({ sinFoco: true });
  if (foco) { const x = document.querySelector(foco); if (x) x.focus({ preventScroll: true }); }
}
function resCatAlternar(k) {
  const abrirla = !S.resCatAb[k];
  if (!abrirla && DET.lectura && S.abierto && catDe(PID[S.abierto] || {}) === k) cerrar({ sinFoco: true });
  if (abrirla) S.resCatAb[k] = 1; else delete S.resCatAb[k];
  resCatRepintar(`#tab-dist [data-res-cat-ab="${CSS.escape(k)}"]`);
}
function pintarCategorias() {
  const ps0 = P.filter(p => enDist(p) && p.cap.length), gs = k95Grupos(ps0); if (!gs.length) return '';
  const m = ocMes(), hay = ocHay(), pedTh = `Pedido sugerido · ${ml(m)}`;
  const fila = ([k, ps]) => {
    const r = resumen(ps), v3 = venta3m(ps), es = ps.reduce((a, p) => a + (sinEst(p) ? 0 : pv(p, algPz6(p))), 0), cl = [...new Set(ps.map(p => p.clase))];
    const di = r.conInv ? htmlInv(r.doh, reglaInventario(cl.length === 1 ? cl[0] : cl), { viejo: cl.length === 1 && invViejo(cl[0]), sinDias: 'sin venta', titulo: 'Inventario en piezas ÷ venta diaria en piezas' + (cl.length > 1 ? ' (todas las clases juntas)' : '') + (r.conInv < ps.length ? ' · ' + r.conInv + ' de ' + ps.length + ' productos con reporte' : '') }) : htmlInv(null, null, { sinDias: '—' });
    const n = hay ? ocCuenta(ps, m) : null, ped = !hay ? '<span class="res-mut">—</span>' : n.va ? `${esc(ocCj(n.cajas))}<small class="res-ce">${fN(n.va)} con pedido</small>` : '<span class="res-mut">sin pedido</span>';
    const ab = !!S.resCatAb[k], cm = cmpMeses(ps.filter(p => !sinEst(p)));
    const prods = ab ? ps.slice().sort(CAP_ORD.valor).map(resFilaProd).join('') : '';
    return `<tr data-res-cat="${esc(k)}" class="res-cat-r${ab ? ' abierta' : ''}"${descCat(k) ? ` title="${esc(descCat(k))}"` : ''}><th scope="row"><button type="button" class="res-cat-b" data-res-cat-ab="${esc(k)}" aria-expanded="${ab}" title="${esc(ab ? 'Toca para plegar sus productos' : 'Toca para ver sus productos aquí (solo consulta)')}">${esc(nombreCat(k))}</button><small class="res-ce">${fN(ps.length)} ${ps.length === 1 ? 'producto' : 'productos'}</small></th>`
      + `<td class="n" data-l="Venta 3 meses" title="${esc(v3.etiqueta + crecTit(v3))}">${fC(v3.valor)}</td>`
      + `<td class="n res-dias" data-l="Días de inventario">${di}</td>`
      + `<td class="n" data-l="Estimado" title="${esc(fMeses(MK))}">${fC(es)}</td>`
      + `<td class="n" data-l="Tu forecast" title="${esc(fMeses(MK))}">${fC(r.kam)}</td>`
      + `<td class="n${r.difK != null && Math.abs(r.difK) > 0.5 ? ' res-lejos' : ''}" data-l="vs estimado"${r.difK != null ? ` title="${esc('Tu forecast contra el estimado de ' + cm.largo + ': ' + fC(r.algC))}"` : ''}>${r.difK == null ? '—' : flecha(r.difK) + fP(r.difK)}</td>`
      + `<td class="n" data-l="${esc(pedTh)}">${ped}</td>`
      + `<td class="n" data-l="Avance">${resAvance(k72Cuenta(ps))}</td></tr>` + prods;
  };
  return `<section class="res-cat" id="res-cat" aria-labelledby="res-cat-t"><div class="res-cat-h"><h3 class="ui-h3" id="res-cat-t">Por categoría</h3><span class="res-mut">${esc(S.dist === 'TODOS' ? todosTxt() + ', sumados' : S.dist)} · toca una categoría para ver sus productos (solo consulta; se escribe en Capturar)</span></div>
    <div class="ui-tabla-w res-tw"><table class="ui-tabla res-tabla res-cat-t" aria-labelledby="res-cat-t">
    <colgroup><col><col class="w-128"><col class="res-w-dias"><col class="w-128"><col class="w-128"><col class="w-112"><col class="res-w-ped"><col class="w-144"></colgroup>
    <thead><tr><th scope="col">Categoría</th><th scope="col" class="n">Venta 3 meses</th><th scope="col" class="n">Días de inventario</th><th scope="col" class="n" title="${esc(fMeses(MK))}">Estimado</th><th scope="col" class="n" title="${esc(fMeses(MK))}">Tu forecast</th><th scope="col" class="n" title="Tu forecast contra el estimado de los mismos meses (sin los meses sin forecast todavía)">vs estimado</th><th scope="col" class="n">${esc(pedTh)}</th><th scope="col" class="n">Avance</th></tr></thead>
    <tbody>${gs.map(fila).join('')}</tbody></table></div></section>`;
}
/* 0.10.8: tocar la categoría la despliega aquí; tocar un producto abre (o cierra) su detalle de consulta debajo de su fila. Nada lleva a Capturar
   por sí solo (antes: capIrCategoria) */
document.addEventListener('click', ev => {
  const t = ev.target; if (!t.closest || t.closest('#det')) return;
  const pr = t.closest('#tab-dist tr[data-res-p]');
  if (pr) {
    const s = window.getSelection && String(window.getSelection()); if (s && s.length > 1 && !t.closest('button')) return;      // seleccionar texto no abre el detalle
    const b = pr.querySelector('[data-res-det]'); if (b && !t.closest('button')) b.focus({ preventScroll: true, focusVisible: false });      // 0.10.10: el foco va al nombre (aria-expanded) sin el recuadro azul: vino del mouse; con el teclado se sigue viendo
    detAlternar(pr.dataset.resP, { lectura: true, fila: true }); return;
  }
  const tr = t.closest('#tab-dist tr[data-res-cat]'); if (!tr || t.closest('.ui-aviso-i')) return;
  resCatAlternar(tr.dataset.resCat);
});
/* "Ver más": la precisión del forecast anterior por clase (antes, la 4.ª tarjeta y la última columna de Distribuidores) */
function pintarPrecision() {
  const el = $('#res-prec'); if (!el) return;
  const cls = S.dist === 'TODOS' ? D.clases.slice() : [S.dist];
  if (AP) {
    const al = accAlcance(), x = accPmCalc(al), ms = accMeses();
    const fila = (nom, a, tot) => `<tr${tot ? ' class="grupo"' : ''}><th scope="row">${esc(nom)}</th><td class="n">${a && a.acc != null ? pct1(a.acc) : '—'}</td><td class="n"${a && ok(a.sesgo) ? ` title="${esc(ocMayus(sesgoTxt(a.sesgo)))}"` : ''}>${a && ok(a.sesgo) ? flecha(a.sesgo) + fP(a.sesgo) : '—'}</td></tr>`;
    el.innerHTML = `<p class="res-prec-l">Tu forecast registrado contra lo que el ${esc(palabraClase({ min: true }))} compró (sell in), ${esc(fMeses(ms))}. ${nb('k_sesgo', 'Elegir meses', 'aria-label="Elegir los meses de la precisión del forecast"')}</p>
      <div class="ui-tabla-w"><table class="ui-tabla compacta res-prec-t"><colgroup><col><col class="w-96"><col class="w-144"></colgroup><thead><tr><th scope="col">${esc(palabraClase())}</th><th scope="col" class="n">Precisión</th><th scope="col" class="n" title="Positivo: tu forecast quedó arriba de lo comprado">Sesgo</th></tr></thead>
      <tbody>${cls.map(cl => fila(cl, accPmClase(cl))).join('')}${cls.length > 1 ? fila(S.dist === 'TODOS' ? 'Total' : S.dist, x, true) : ''}</tbody></table></div>`;
  } else {
    const fila = (nom, pk, sg) => `<tr><th scope="row">${esc(nom)}</th><td class="n">${pk ? esc(aciertoTxt(pkMed(pk), pk.sellInPz, true)) : '—'}</td><td class="n">${sg == null ? '—' : flecha(sg) + fP(sg)}</td></tr>`;
    el.innerHTML = `<div class="ui-tabla-w"><table class="ui-tabla compacta res-prec-t"><thead><tr><th scope="col">${esc(palabraClase())}</th><th scope="col" class="n">Acierto</th><th scope="col" class="n">Sesgo</th></tr></thead><tbody>${cls.map(cl => { const pk = precKam(cl); return fila(cl, pk, pk ? pkSes(pk) : resumen(P.filter(p => p.clase === cl)).sesgo); }).join('')}</tbody></table></div>`;
  }
}
/* BI (rediseño 8-dic): la tabla de antes, con la fuente de la demanda, la venta en moneda local y el sesgo. Solo en la vista de BI (.solo-bi). */
function pintarDistribuidoresBI() {
  const conLocal = D.clases.some(cl => ventaLocalDe(cl));      // 0.6.0: columna en moneda local solo si el dato viene
  const filas = D.clases.map(cl => {
    const vlc = ventaLocalDe(cl);
    const s2 = P.filter(p => p.clase === cl), r2 = resumen(s2), d = D.distribuidores[cl] || {}, e = r2.doh == null ? null : estInv(r2.doh, cl);
    const inc = INCOMP[cl] || [], ult = d.ultimoMes, pk = precKam(cl), sg = pk ? pkSes(pk) : r2.sesgo;
    return `<tr${claseInactiva(cl) ? ' class="ux-inact"' : ''}><td class="l" data-l="Distribuidor"><b>${esc(cl)}</b>${claseInactiva(cl) ? ` <span class="pill warn" title="${esc((ESTC[cl] || {}).nota || '')}">${esc(claseEstTxt(cl))}</span>` : ''}</td>
      <td class="l" data-l="Fuente de la demanda" style="white-space:normal">${pill('src', fuenteTxt(cl))}${pillsMeses(cl)}${ult && ult < D.corte ? ' ' + pill('warn', 'venta hasta ' + ml(ult)) : ''}</td>
      <td data-l="Productos">${s2.length}</td><td data-l="Avance del forecast" class="l">${k72CeldaDist(cl)}</td>${conLocal ? `<td data-l="Venta 3 meses (moneda local)">${vlc ? `<span title="${esc(vlc.queEs || '')}">${esc(fMon(vlc.total3, vlc.moneda))}</span>` + (var3Local(vlc) ? `<small class="${/^sin/.test(var3Local(vlc)) ? 'muted' : cls3(vlc.var3)}" style="display:block">${var3Local(vlc)}</small>` : '') + (vlc.sellIn && ok(vlc.sellIn.razonPrecio12) ? BI(`<small class="muted" style="display:block">precio local ÷ facturado: ${nf2.format(vlc.sellIn.razonPrecio12)}×</small>`) : '') : '—'}</td>` : ''}<td data-l="Días de inventario">${r2.doh == null ? (d.invFecha ? '—' : `<small class="muted">${tipoDe(cl) === 'sell in directo' ? 'no aplica: venta directa' : 'sin reporte de inventario'}</small>`) : diasTxt(r2.doh) + '' + (r2.invTrPz > 0 ? `<small class="muted" style="display:block">${fN(r2.invDistPz)} pz en el distribuidor + ${fN(r2.invTrPz)} pz en tránsito</small>` : '') + (r2.progPz > 0 ? `<small class="muted" style="display:block" title="Pedidos programados: todavía no salieron; no suman días">+${fN(r2.progCajas)} cajas prog.</small>` : '') + (e ? `<small class="${e[0] ? '' : invViejo(cl) ? 'warn' : 'muted'}" style="display:block">${esc(e[1].toLowerCase())}</small>` : '')}${d.invFecha && !invViejo(cl) ? `<small class="muted" style="display:block">corte ${esc(fInv(cl, d.invFecha))}</small>` : ''}</td><td data-l="Tu forecast vs pronóstico estimado" class="${r2.difK != null && Math.abs(r2.difK) > 0.3 ? 'warn' : ''}">${flecha(r2.difK)}${fP(r2.difK)}</td>
      ${AP ? (() => { const a = accPmClase(cl); return `<td data-l="Precisión del forecast · ${esc(rango(accMeses()))}">${a && a.acc != null ? pct1(a.acc) : '—'}${a && ok(a.sesgo) ? `<small class="${Math.abs(a.sesgo) > 0.15 ? 'warn' : 'muted'}" style="display:block" title="Sesgo ${esc(fP(a.sesgo))} contra las compras">${sesgoTxt(a.sesgo)}</small>` : ''}</td></tr>`; })() : `<td data-l="Sesgo del forecast anterior" class="${sg != null && Math.abs(sg) > 0.15 ? 'warn' : ''}">${sg == null ? '—' : flecha(sg) + fP(sg)}${pk ? `<small class="muted" style="display:block">${aciertoEst(pkMed(pk), pk.sellInPz) === 'ok' ? 'acierto trim. ' : ''}${aciertoTxt(pkMed(pk), pk.sellInPz, true)}</small>` : ''}${pk ? BI(`<small class="muted" style="display:block">vs venta ${fP(pk.sesgoReal)} · precisión ${ok(pk.accReal) ? nf.format(pk.accReal * 100) + ' %' : '—'}</small>`) : ''}</td></tr>`}`;
  }).join('');
  /* 0.4.0: encabezados en dos líneas y celdas que se parten, para que la tabla quepa a 1366-1400 px sin cortar la última columna */
  const bi = $('#res-dist-bi'); if (!bi) return;      // rediseño 8-dic: r92Dist lo llama pintarResumen
  const ab = !!(bi.querySelector('details.res-dist-wrap') || {}).open;      // 9-dic: plegada (consulta), recuerda si BI la abrió
  bi.innerHTML = `<details class="ui-mas res-dist-wrap"${ab ? ' open' : ''}><summary>Detalle por distribuidor (BI) <span class="small muted" style="font-weight:400">· consulta · fuente de la demanda, avance, venta en moneda local y sesgo</span></summary><div class="tw" role="region" tabindex="0" aria-label="Detalle por distribuidor (BI)"><table class="tbl tdist"><colgroup><col style="width:15%"><col><col style="width:8%"><col style="width:13%">${conLocal ? '<col style="width:12%">' : ''}<col style="width:13%"><col style="width:11%"><col style="width:12%"></colgroup><thead><tr><th class="l">Distribuidor</th><th class="l" title="Sell through: venta del distribuidor a sus clientes · Sell out: venta de las tiendas al consumidor · Sell in directo: lo que Brinova factura">Fuente de la demanda</th><th>Productos</th><th class="l" title="Productos listos (ya revisados), en progreso (editados sin marcar como listos) y pendientes (sin tocar)">Avance del forecast</th>${conLocal ? '<th title="Venta real de los últimos 3 meses en la moneda del distribuidor">Venta 3 meses (moneda local)</th>' : ''}<th>Días de inventario</th><th>Tu forecast vs pronóstico estimado</th>${AP ? `<th title="Asertividad del reporte Forecast y PRM (ACC PM), de ${esc(rango(accMeses()))}; los meses se eligen en «Ver más» del Resumen">Precisión del forecast<br><span class="small muted">${esc(rango(accMeses()))}</span></th>` : '<th title="Sesgo: positivo = forecast por encima de las compras del distribuidor">Sesgo del forecast anterior</th>'}</tr></thead><tbody>${filas}</tbody></table></div>${BI('<p class="small muted" style="margin-top:8px">El pronóstico estimado (algoritmo) usa la fuente de cada distribuidor; el sell in (facturado) sirve para comprobar que los datos cuadran.</p>')}</details>`;
}

/* ---------- 0.9.16 (agente K, 3-dic-2026) · ¿Va en la orden? Una etiqueta por producto (antes en "Productos del mix"; desde la 0.10.6 la etiqueta
   vive en la columna "Pedido sugerido" de Capturar y el selector de mes, el filtro y el resumen en su menú Mostrar: app_2b › capOcHtml) ----------
   Pedido del usuario: "¿Cómo veo de manera sencilla, por producto, si este se va a incluir o no en la OC del mes en curso? Tal vez crear un
   selector por mes y que eso afecte algún indicador visual que esté bien explicado y detallado de por qué no va, basado en las restricciones."
   - Selector "Orden de: <mes>" (#oc-mes): el mes en curso + los de captura. Por defecto, el de la próxima orden del país (propuesta097.proximaOrden;
     sin propuesta, como Costa Rica, el primer mes con algún pedido sugerido); en "Todos", la más próxima. Lo elegido vale hasta cambiar de distribuidor.
   - Una etiqueta por producto con el mes elegido (productos[].restriccion.meses[], el mismo cálculo que arma la orden del país: las cajas de las
     etiquetas "Va" de un país suman las cajas de su orden): Va · N cajas · No va · le alcanza · No va · pasaría el máximo · Espera · Tarde ·
     Sin cálculo (restriccion.motivo). Ícono + texto + color: nunca solo color.
   - Tocar la etiqueta abre #ocx con el cálculo del mes (inicial + llega − venta = queda; objetivo − queda − en camino = falta → cajas; días al
     final contra el mínimo, el objetivo y el máximo; el motivo del país en una frase). El detalle del producto tiene el mismo recuadro (#oc-det).
   - Filtro Todos / Solo los que van / Solo los que no van y el resumen arriba de la lista (#oc-bar).
   Solo lee datos.json: no cambia el pedido sugerido ni la orden. Sin ningún producto con cálculo (Francisco: cadenas sin restricción) no se muestra. */
/* 3-dic (usuario: "más profesional con los íconos, se ven muy IA"): íconos de trazo propios (SVG 24×24, currentColor), no emojis */
const ocSvg = d => `<svg class="oc-svg" viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${d}</svg>`;
/* 3-dic (agente L; usuario: "'va' o 'no va' no es la mejor nomenclatura"): columna "Pedido sugerido · <mes>" y etiquetas "N cajas", "Cubierto",
   "Sobrestock", "En espera", "Fuera de plazo" y "Sin datos" (antes Va · N cajas, No va · le alcanza, No va · pasaría el máximo, Espera, Tarde y
   Sin cálculo). t = nombre del estado (leyenda, resumen, filas agrupadas); lt = texto de la etiqueta en la leyenda. Mismos íconos y colores. */
const OC_K = {
  va: { i: ocSvg('<circle cx="12" cy="12" r="9"/><path d="m8.2 12.4 2.6 2.6 5-5.2"/>'), t: 'Con pedido', lt: 'N cajas', c: 'oc-va', ley: 'con pedido: le falta inventario para llegar a sus días objetivo, y el pedido sugerido de ese mes lleva esas cajas.' },
  alcanza: { i: ocSvg('<circle cx="12" cy="12" r="9"/><path d="M8 12h8"/>'), t: 'Cubierto', c: 'oc-alc', ley: 'sin pedido: con su inventario y lo que ya viene en camino cubre sus días objetivo.' },
  max: { i: ocSvg('<path d="M5 4.5h14"/><path d="M12 20V9"/><path d="m7.5 13.5 4.5-4.5 4.5 4.5"/>'), t: 'Sobrestock', c: 'oc-max', ley: 'sin pedido: sin pedir ya cierra el mes con más días de inventario que el máximo del distribuidor; pedir lo subiría más.' },
  espera: { i: ocSvg('<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3 2"/>'), t: 'En espera', c: 'oc-esp', ley: 'sin pedido ese mes: le falta, pero no llena el contenedor; se junta con el pedido del mes siguiente.' },
  tarde: { i: ocSvg('<path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/><path d="M12 9.5v4"/><path d="M12 17h.01"/>'), t: 'Fuera de plazo', c: 'oc-tar', ley: 'sin pedido ese mes: para que llegue a tiempo la OC ya tenía que estar hecha; lo que falta pasa al pedido siguiente.' },
  sin: { i: ocSvg('<circle cx="12" cy="12" r="9" stroke-dasharray="2.6 3.2"/><path d="M12 11.5v5"/><path d="M12 8h.01"/>'), t: 'Sin datos', c: 'oc-sin', ley: 'falta un dato para calcular el pedido (por ejemplo, el inventario del distribuidor): el detalle del producto dice cuál.' },
  sininv: { i: ocSvg('<circle cx="12" cy="12" r="9" stroke-dasharray="2.6 3.2"/><path d="M8 12h8"/>'), t: 'Sin inventario', c: 'oc-sin', ley: 'sin pedido: no hay inventario reportado (venta directa o sin reporte), así que no se pueden medir los días ni calcular el pedido.', nac: true },
};
/* ---------- 0.9.17 (7-dic-2026) · Costa Rica con el mismo pedido sugerido que exportación ----------
   Pedido del usuario: "mejorar la interfaz de Julio, Martha y Francisco con las mejoras en el DOH que tiene Mónica para saber qué forecastear o
   no; como son clientes nacionales su DOH ideal son 30 días; todas las interfaces excepto la de Mónica deben tener coherencia".
   - Los días (mínimo, objetivo, máximo) salen de datos.json (parametrosRestriccion / productos[].restriccion), nunca del código.
   - Nacional = clase que no es de exportación (porClase.tipo LOCAL o CADENA): entrega local, lead time 0, sin tramos, contenedor ni espera.
     Leyenda y textos sin "país" ni "contenedor"; los tres KAM ven lo mismo porque sale del mismo código.
   - Sin inventario (venta directa o sin reporte: OTROS, SALVADOR RAMIREZ, INTERMARCA): un solo mensaje, igual en las tres webs (ocSinInvTxt),
     y la etiqueta "Sin inventario" en vez de "Sin datos".
   - Cadenas: qué es su inventario se dice en una línea (ocTiendasTxt → invCadTxt de app_1): sus tiendas (foto semanal) y, desde la 0.9.18, su CEDI
     si el dato lo dice (distribuidores[cl].linaje.inventario.incluyeCedi).
   Mónica no cambia: en las clases de exportación todo sigue igual que en la 0.9.16. */
function ocPcCl(cl) { return (((D.parametrosRestriccion || {}).porClase) || {})[cl] || {}; }
function ocExpo(cl) { const pc = ocPcCl(cl); return pc.tipo ? pc.tipo === 'EXPORTACION' : KAMN === 'MONICA'; }
function ocSinInvCl(cl) { return !(D.distribuidores[cl] || {}).invFecha && !P.some(p => p.clase === cl && p.inv); }
function ocSinInvTxt(cl) { return `${cl} ${tipoDe(cl) === 'sell in directo' ? 'es venta directa de Brinova: no hay inventario del cliente' : 'no manda reporte de inventario'}. Sin inventario no se pueden medir los días ni calcular el pedido sugerido; tu forecast se captura igual`; }
function ocTiendasTxt(cls) { return invCadTxt(cls.filter(c => !ocExpo(c))); }      // 0.9.18: según el dato (antes un texto fijo: "el CEDI no suma")
/* motivo sin cálculo en palabras del KAM: en exportación, el del motor (como antes); en Costa Rica, sin inventario con el mensaje común */
function ocMotivo(p) {
  const mo = String((p.restriccion && p.restriccion.motivo) || '');
  if (ocExpo(p.clase)) return mo;
  if (ocSinInvCl(p.clase)) return ocSinInvTxt(p.clase);
  if (!p.inv && (/no reporta inventario|se vende directo/i.test(mo) || !mo)) return `${p.clase} no reporta inventario de este producto${esTiendas(p.clase) ? ' en sus tiendas' : ''}: sin inventario no se calcula su pedido sugerido`;
  return mo;
}
const ocSinInvP = p => !ocExpo(p.clase) && (ocSinInvCl(p.clase) || !p.inv);
function ocR(p) { const r = p && p.restriccion; return r && r.aplica && Array.isArray(r.meses) ? r : null; }
function ocF(p, m) { const r = ocR(p); return r ? r.meses.find(f => f.mes === m) || null : null; }
function ocHay() { return P.some(p => !!ocR(p)); }
function ocTodoSin() { if (S.dist === 'TODOS') return false; const ps = P.filter(enDist), m = ocMes(); return ps.length > 0 && ps.every(p => ['sin', 'sininv'].includes(ocEst(p, m).k)); }      // 0.9.17: + sin inventario      // 7-dic (QA)
function ocMeses() { return [MC].concat(MK.filter(m => m !== MC)); }
function ocProxDe(cl) {      // la próxima orden del país; sin propuesta del país, el primer mes con algún pedido sugerido
  const pc = typeof p097De === 'function' ? p097De(cl) : null, x = pc && pc.proximaOrden && pc.proximaOrden.mes, ms = ocMeses();
  if (x && ms.includes(x)) return x;
  return ms.find(m => P.some(p => p.clase === cl && ((ocF(p, m) || {}).sugeridoPz || 0) > 0)) || null;
}
function ocMesDef() { const xs = (S.dist === 'TODOS' ? D.clases : [S.dist]).map(ocProxDe).filter(Boolean).sort(); return xs[0] || MC; }
function ocMes() { const s = S.ocSel; return s && s.dist === S.dist && ocMeses().includes(s.mes) ? s.mes : ocMesDef(); }
function ocElegir(m) { S.ocSel = { dist: S.dist, mes: m }; }
function ocFilActivo() { return !!S.ocFil && S.ocFil !== 'todos' && ocHay(); }
function pasaOc(p, m) { const k = ocEst(p, m).k; return S.ocFil === 'van' ? k === 'va' : k !== 'va'; }
function ocCj(n) { return fN(n) + (Math.round(n) === 1 ? ' caja' : ' cajas'); }
function ocMayus(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
function ocFechas(s) { return String(s || '').replace(/\d{4}-\d{2}-\d{2}/g, x => fFecha(x)); }      // INTEGRACION 8-dic: "2 dic 26"
function ocPc(p) { return (((D.parametrosRestriccion || {}).porClase) || {})[p.clase] || {}; }
function ocPorPais(p, m) {      // por qué el país no pide ese mes: la espera de la orden del país, la decisión de la clase o la del producto
  const pc = resPC(p.clase), e = pc && (pc.esperas || []).find(x => x.mes === m && x.regla !== 'tarde'), f = ocF(p, m) || {};
  if (e && e.motivo) return ocFechas(e.motivo);
  const d = typeof r92DecTxt === 'function' ? r92DecTxt(p, m) : '';
  if (d) return d;
  const dm = String(f.decisionMotivo || '').split(/\.\s/)[0];
  return dm ? ocFechas(dm.replace(/\.$/, '')) : '';
}
/* clase de etiqueta y por qué, en palabras simples */
function ocEst(p, m) {
  const r = ocR(p);
  if (!r) { const mo = p.restriccion ? ocMotivo(p) : ''; return { k: ocSinInvP(p) ? 'sininv' : 'sin', por: mo ? ocFechas(String(mo).replace(/[.\s]+$/, '')) : 'este producto no tiene los datos para calcular el pedido sugerido' }; }      // 0.9.17: sin inventario (Costa Rica)
  const f = ocF(p, m), x = { r, f, ppc: r.pzPorCaja || 1 };
  if (!f || f.sugeridoPz == null) return Object.assign(x, { k: 'sin', f: null, por: 'no hay cálculo del pedido para ' + ml(m) });
  const cam = f.enCaminoPz > 0 ? ' (contando lo que ya viene en camino)' : '';
  if (f.sugeridoPz > 0) return Object.assign(x, { k: 'va', por: f.faltaPz > 0 ? `sin pedir cerraría ${ml(m)} con ${diasTxt(Math.max(0, f.alcanzaDias || 0))} de inventario${cam}; para llegar a su objetivo de ${diasTxt(f.objetivoDias)} le faltan ${fN(f.faltaPz)} pz` : 'no le falta, pero se suma para llenar el contenedor del país' });
  if (f.tarde && f.faltaTardePz > 0) return Object.assign(x, { k: 'tarde', por: `la OC tenía que crearse a más tardar el ${fFecha(f.ocLimite)} y ya pasó: faltan ${fN(f.faltaTardePz)} pz (${ocCj(Math.ceil(f.faltaTardePz / x.ppc - 1e-9))})` });
  if (f.faltaPz > 0) return Object.assign(x, { k: 'espera', por: `le faltan ${fN(f.faltaPz)} pz, pero ese mes ${p.clase} no pide: ${ocPorPais(p, m) || 'junta carga para llenar el contenedor'}` });
  if (f.alcanzaDias != null && r.dohMax != null && f.alcanzaDias > r.dohMax) return Object.assign(x, { k: 'max', por: `sin pedir cierra ${ml(m)} con ${diasTxt(f.alcanzaDias)} de inventario${cam}, más que el máximo de ${diasTxt(r.dohMax)}` });
  return Object.assign(x, { k: 'alcanza', por: f.alcanzaDias == null ? 'no tiene venta reciente: no hace falta pedir' : `sin pedir cierra ${ml(m)} con ${diasTxt(f.alcanzaDias)} de inventario${cam} y su objetivo es ${diasTxt(f.objetivoDias)}` });
}
function ocCuenta(ps, m) {
  const n = { va: 0, alcanza: 0, max: 0, espera: 0, tarde: 0, sin: 0, sininv: 0, cajas: 0, pz: 0, cls: new Set() };      // 0.9.17: + sin inventario
  ps.forEach(p => { const e = ocEst(p, m); n[e.k]++; if (e.k === 'va') { n.cajas += e.f.sugeridoCajas || 0; n.pz += e.f.sugeridoPz || 0; n.cls.add(p.clase); } });
  n.no = ps.length - n.va;
  return n;
}
/* rediseño 8-dic (INTEGRACION): sin #ocx, ocExplica, ocPaisTxt, ocAbrir ni ocDet. El cálculo del mes vive en el detalle del producto
   (app_3 › la tarjeta «Cálculo del pedido»: detPasos, detDatosMes), al que se llega desde la fila de Capturar. 0.10.6: sin ocTag, ocCatCel, ocGrupoCel,
   ocOpciones ni ocBarra (la lista del Resumen se retiró; su barra pasó a Capturar › Mostrar: capOcHtml). */


/* ---------- cómo se calcula: textos según las fuentes del KAM ---------- */
function textoFuentes() {
  const de = t => D.clases.filter(c => tipoDe(c) === t);
  const st = de('sell through'), so = de('sell out'), dir = de('sell in directo');
  const out = [];
  if (st.length) out.push(`<p><b>Sell through</b> (venta del distribuidor): el reporte de ventas de ${esc(lista(st.map(c => { const f = (D.distribuidores[c].fuente || []).filter(x => x !== c); return f.length ? f.join('/') + ' (' + c + ')' : c; })))} a sus clientes, convertido a piezas Brinova.</p>`);
  if (so.length) out.push(`<p><b>Sell out</b> (venta al consumidor): lo que venden las tiendas de ${esc(lista(so))} según sus escáneres, convertido a piezas Brinova. En Walmart solo cuentan las tiendas de Costa Rica.</p>`);
  if (dir.length) out.push(`<p>En <b>${esc(lista(dir))}</b> la demanda es la <b>facturación directa</b> de Brinova (sell in directo): la razón contra el sell in siempre da 1.</p>`);
  if (D.clases.includes('PANAMA')) out.push(`<p><b>PANAMA es mixto</b>: FEDURO (sell through) más lo que Brinova le factura directo a Supermercados Xtra (marca LIKE)${mezclaDe('PANAMA') ? ' (' + esc(fuenteTxt('PANAMA')) + ')' : ''}.</p>`);
  return out.join('');
}
function textoInventario() {
  const st = D.clases.filter(c => tipoDe(c) === 'sell through');
  if (!st.length) return '<p><b>Inventario</b>: las cadenas no envían inventario a BI, así que aquí no hay días de inventario.</p>';
  const mens = st.filter(c => D.distribuidores[c].invCortes >= 6), poc = st.filter(c => D.distribuidores[c].invCortes > 0 && D.distribuidores[c].invCortes < 6), nada = st.filter(c => !D.distribuidores[c].invCortes);
  return `<p><b>Inventario</b>: el último reporte de inventario de cada distribuidor.${mens.length ? ' ' + esc(lista(mens)) + (mens.length > 1 ? ' mandan' : ' manda') + ' uno casi cada mes.' : ''}${poc.length ? ' De ' + esc(lista(poc)) + ' hay pocos cortes.' : ''}${nada.length ? ' De ' + esc(lista(nada)) + ' no hay inventario.' : ''}</p>`;
}
function pintarMetodo() {
  const ej = P.filter(p => tipoDe(p.clase) !== 'sell in directo' && p.princ.calc && !inter(p.princ.calc)).sort((a, b) => pv(b, algPz6(b)) - pv(a, algPz6(a)))[0];
  const c = ej && ej.princ.calc, f = ej ? ej.uPz || 1 : 1, m0 = MK[0];
  const base = c ? (c.base != null ? c.base : (c.l3 + c.l6 + c.l12) / 3) : 0, un = ej ? (ej.uPz > 1 ? plural(presDe(ej.princ)) + ' de ' + fN(ej.uPz) + ' pz' : 'piezas') : '';
  const vd = filasVersion(), pk = precKam('TODOS');
  /* umbrales de días por distribuidor: la regla de PARAMETROS_RESTRICCION_FCST › DOH (9-dic: T_DOH_OBJETIVO retirado); si todas las clases tienen la misma, una sola frase */
  const uc = D.clases.map(umbralClase), u0 = uc[0] || umbral(null), uni = uc.every(u => umbralIgual(u, u0));
  const umbTxt = uni ? `Menos de ${fN(u0.riesgo)} días: riesgo de quiebre${u0.riesgo === 30 ? ' (exportación)' : ''}. Más de ${fN(u0.sobrestock)}: sobrestock. Más de ${fN(u0.exceso)}: exceso. ${'Son los días de inventario que se esperan de cada distribuidor' + BI(' (PARAMETROS_RESTRICCION_FCST.xlsx › DOH: la misma regla del pedido sugerido)') + '.'}`
    : `Cada distribuidor tiene sus umbrales, según los días de inventario que se esperan de él${BI(' (PARAMETROS_RESTRICCION_FCST.xlsx › DOH: la misma regla del pedido sugerido)')}: ` + D.clases.map((c, i) => `<b>${esc(c)}</b>: menos de ${fN(uc[i].riesgo)} días riesgo de quiebre, más de ${fN(uc[i].sobrestock)} sobrestock, más de ${fN(uc[i].exceso)} exceso`).join('; ') + '.';
  $('#v-metodo').innerHTML = `<div class="metodo">
  <section class="panel prosa"><h3>1. De dónde salen los datos</h3>
    ${textoFuentes()}
    <p><b>Sell in (facturado por Brinova)</b>: lo que Brinova le vendió al cliente. En un año, la venta del cliente y lo facturado deben parecerse; cuando no, el producto sale marcado como <i>dato a revisar</i>.</p>
    ${textoInventario()}
    <p>Datos reales hasta <b>${mll(D.corte)}</b>. Generado el ${esc(D.generado)}.${incompletosDe(D.clases).length ? ' Meses incompletos (marcados con ▲ en los gráficos): ' + D.clases.filter(cl => (INCOMP[cl] || []).length).map(cl => esc(cl) + ' ' + INCOMP[cl].map(ml).join(', ')).join(' · ') + '.' : ''}</p>
    ${BI_DET((D.reglaMesesIncompletos ? `<p class="small muted">Regla de mes incompleto: ${esc(D.reglaMesesIncompletos)}</p>` : '')
      + (vd.length ? `<div class="tw"><table class="tbl"><caption style="padding:8px 10px">Fecha de cada fuente${D.versionDatos.sello ? ' · corrida ' + esc(D.versionDatos.sello) : ''}</caption><tbody>${vd.map(([k, v]) => `<tr><td class="l" style="white-space:normal">${k}</td><td>${v}</td></tr>`).join('')}</tbody></table></div>` : ''), 'Ver detalle técnico: regla de mes incompleto y archivos de la corrida')}</section>
  <section class="panel prosa"><h3>2. El pronóstico estimado (algoritmo) en 3 pasos</h3>
    <p><b>Paso 1 · Base</b>: cuánto vende en un mes normal. Promedio de los últimos 3, 6 y 12 meses <b>dividido entre los meses con venta</b>; si compró en ${(D.algoritmo || {}).intermitenteMeses || 4} meses o menos del año (compra pocas veces), se divide entre 3, 6 y 12 meses de calendario. Base = promedio de esos tres.</p>
    <p><b>Paso 2 · Temporada</b>: un índice por mes sale de la venta de ese mes en 2024 y 2025 contra un mes normal. 1,00 es un mes normal; 1,20 es un mes 20 % más fuerte. Se limita entre 0,4 y 2,0. A los que compran pocas veces no se les aplica.${(D.algoritmo || {}).temporada === 'solo cadenas' ? ' <b>Solo se aplica en cadenas</b> (venta al consumidor en tienda, que sí repite su temporada cada año); en distribuidores, exportación y venta directa las compras siguen pedidos y contenedores y el índice queda en 1,00.' : ''}</p>
    <p><b>Paso 3 · Reglas</b>: base × índice, redondeado. Si un código lleva <b>6 meses o más sin venta</b>, el pronóstico estimado lo deja en 0.</p>
    <div class="formula">pronóstico estimado del mes = (prom. 3M + prom. 6M + prom. 12M) ÷ 3 × índice del mes</div>
    ${c ? `<p>Ejemplo, <b>${esc(ej.nombre)}</b> en ${esc(ej.clase)} (${esc(un)}): (${fN1(c.l3 / f)} + ${fN1(c.l6 / f)} + ${fN1(c.l12 / f)}) ÷ 3 = ${fN1(base / f)}; × ${nf2.format((c.idx && c.idx[m0]) || 1)} en ${ml(m0)} = <b>${fN1(((c.fc && c.fc[m0]) || 0) / f)}</b>.</p>` : ''}</section>
  <section class="panel prosa"><h3>3. Qué tan bien funciona</h3>
    <p>Se probó pronosticando mayo a octubre de 2026 con datos solo hasta abril, con todos los KAM. Error típico: <b>${esc(D.bt.pc)} %</b> por producto y cliente, <b>${esc(D.bt.cliente)} %</b> por cliente y <b>${esc(D.bt.kam)} %</b> por KAM; en total pronosticó ${esc(D.bt.sesgo)} % de más. El modelo que se usaba antes fallaba ${esc(D.bt.antes)} % por producto.</p>
    ${pk ? `<p><b>Forecast anterior (KAM)</b> (${ml(pk.desde)} – ${ml(pk.hasta)}): ${esc(frasePasado(pk))}.${exclTxt(pk) ? ' ' + esc(exclTxt(pk).replace(/^./, c => c.toUpperCase())) + '.' : ''}${BI(' Contra la venta real: sesgo ' + fP(pk.sesgoReal) + ', precisión ' + (ok(pk.accReal) ? nf.format(pk.accReal * 100) + ' %' : '—') + '. ' + esc(pk.regla || ''))}</p>` : ''}
    <p>Por producto el pronóstico estimado sirve como punto de partida. Tu conocimiento del cliente (promociones, listados nuevos, quiebres) es lo que lo corrige. La columna <b>Sesgo</b> de la precisión (en «Ver más» del Resumen) indica si el forecast tiende a quedar por encima o por debajo de la demanda.</p></section>
  <section class="panel prosa"><h3>4. Qué meses capturas</h3>
    <p>Estamos en el ciclo de <b>${mll(D.ciclo)}</b>. ${esc(mll(MC).replace(/^./, x => x.toUpperCase()))} ya está corriendo: su forecast queda con candado (${OFICIAL_CURSO ? 'el oficial' : 'el de tu formulario vigente'}). Se capturan los ${MK.length} meses siguientes: <b>${rango(MK)}</b>${CAP_HASTA ? ', hasta el ' + fFecha(CAP_HASTA) : ''}. Los meses después de la captura muestran el pronóstico estimado como referencia; en “Capturar forecast”, “◀ Meses anteriores” y “Meses siguientes ▶” muestran los demás meses de cada código, con candado.</p>
    <p>Tu forecast es el que usa Brinova para <b>planear producción y compras</b> y para la <b>meta de facturación</b>. El valor en colones es unidades × precio de lista de ese distribuidor. Cuando te separes mucho del pronóstico estimado (más de 50 %), deja un comentario con el motivo.</p>
    <p><b>Avisos de la captura</b>, por código y mes: el aviso <b>rojo</b> aparece solo cuando el forecast supera ${nf.format(X3)} veces el pronóstico estimado <b>y además</b> de ${nf.format(X3M)} veces el mejor mes de venta que ha tenido ese código; ahí conviene dejar el motivo. Si solo pasa de ${nf.format(X3)} veces el pronóstico estimado, verás una <b>nota gris</b>, sin alarma: es para que lo tengas presente. El aviso amarillo es para un código que lleva de ${SV.min} a ${SV.max} meses sin vender.</p></section>
  <section class="panel prosa"><h3>5. Unidades</h3>
    <p>Todo se suma en <b>piezas</b>, la unidad estándar del motor (1 alambrina, 1 esponja). Cada código tiene sus <b>piezas por unidad de venta</b>${BI(' (T_SKU · UNIDAD DE EMPAQUE)')}: una caja de 120 pz son 120 piezas.</p>
    <p>Un producto puede tener varios códigos (unidad, caja, pack). Brinova a veces factura uno y el distribuidor reporta otro, así que se juntan por producto. Con <b>Unidad del formulario</b> ves cada producto en la presentación de tu formulario; con <b>Piezas (unidad estándar)</b>, todo en piezas.</p></section>
  <section class="panel prosa"><h3>6. Inventario y lo que todavía no considera</h3>
    <p><b>Días de inventario</b> = (inventario del distribuidor${P.some(conTransito) ? ' + inventario en tránsito que cuenta' : ''}) ÷ su venta diaria de los últimos 3 meses.${P.some(conTransito) && reglaTransito() ? ' Tránsito que cuenta: ' + esc(reglaTransito()) + '.' : ''}${D.clases.some(esTiendas) ? ' En las cadenas, el inventario es lo que hay en sus tiendas (foto semanal del escáner) y la venta es la de esas tiendas; el CEDI de la cadena se muestra aparte y no suma a los días.' : ''} ${umbTxt}</p>
    <p>Todavía no considera promociones y lanzamientos (los registra el KAM)${P.some(conTransito) ? '' : ', órdenes de compra en tránsito'} ni la historia completa de inventario de los distribuidores que no lo mandan cada mes.</p>
    ${D.formFuera && D.formFuera.length ? `<p>Tu formulario también tiene ${D.formFuera.map(esc).join(', ')}, que todavía no tiene fuente de venta para el pronóstico estimado; no aparece aquí.</p>` : ''}</section>
  </div>`;
}

/* 0.9.17: el bloque de un distribuidor o una cadena de Costa Rica (entrega local, sin tránsito validado ni contenedor); el mismo texto en Julio,
   Martha y Francisco. Sin inventario, el mensaje común (ocSinInvTxt). Los días salen de parametrosRestriccion.porClase, no del código. */
function r92DistNac(cl, pc, rep, nr) {
  const d = D.distribuidores[cl] || {};
  if (ocSinInvCl(cl)) return esc(ocSinInvTxt(cl)) + '.';
  const ti = esTiendas(cl), tc = ti && cediSuma(cl), ce = tc ? P.reduce((a, p) => a + (p.clase === cl && p.inv ? +p.inv.pzCedi || 0 : 0), 0) : 0;      // 0.9.18: tiendas + CEDI (dato)
  const inv = d.invFecha ? `${tc ? 'Inventario de la cadena' : ti ? 'Inventario de las tiendas' : 'Inventario reportado'} al <b>${esc(fInv(cl, d.invFecha))}</b>: ${fN(rep)} pz${tc && ce ? ` (${fN(rep - ce)} pz en tiendas + ${fN(ce)} pz en el CEDI)` : ''}.${ti ? ' ' + esc(ocTiendasTxt([cl])) : ''} Lo que Brinova le facturó después de ${fotoTxt(cl) ? 'la foto' : 'esa fecha'} se suma como llegada en el pedido sugerido.` : '';
  const par = !pc ? '' : pc.aplica && pc.dohObj > 0
    ? ` Parámetros: ${fN(pc.dohObj)} días objetivo${pc.dohMin != null || pc.dohMax != null ? ` (mínimo ${pc.dohMin != null ? fN(pc.dohMin) : '—'} · máximo ${pc.dohMax != null ? fN(pc.dohMax) : '—'})` : ''} · entrega local, sin tránsito ni contenedor.`
    : ` Todavía sin pedido sugerido${pc.comentario ? ': ' + esc(String(pc.comentario).replace(/[.\s]+$/, '')) : ''}.`;
  return inv + par + (nr ? ` ${fN(nr)} productos con pedido sugerido.` : '') + ' ' + r92Prueba();
}
/* ---------- vista Distribuidores: inventario, tránsito y pedidos por distribuidor (órdenes completas) + venta facturada en USD ---------- */
function r92Dist() {
  const el = $('#r92-dist'); if (!el) return;
  const cls = D.clases.filter(cl => (TV92 && (TV92.ordenes || []).some(o => o.clase === cl)) || ((PR92 || {}).porClase || {})[cl]);
  if (!TV92 && !PR92 && !MON.tc) { el.hidden = true; return; }
  el.hidden = false;
  const usd = D.usd && D.usd.sellInUsd ? D.usd : null, tri = MH.slice(-3);
  const filas = cls.map(cl => {
    const ps = P.filter(p => p.clase === cl), rep = ps.reduce((a, p) => a + (p.inv ? (invPartes(p) || {}).dist || 0 : 0), 0), trz = ps.reduce((a, p) => a + (p.inv ? (invPartes(p) || {}).tr || 0 : 0), 0);
    const os = TV92 ? (TV92.ordenes || []).filter(o => o.clase === cl) : [], pc = ((PR92 || {}).porClase || {})[cl], d = D.distribuidores[cl] || {};
    const foto = os.map(o => o.fechaCorte).filter(Boolean).sort().pop(), pend = os.filter(o => o.tipo === 'PEDIDO'), fac = os.filter(o => o.tipo !== 'PEDIDO');
    const nr = ps.filter(r92).length, cm = pc && pc.contenedorMes;
    const tab = !os.length ? (pc && pc.tipo === 'EXPORTACION' && TV92 ? '<p class="small muted">Sin facturas ni pedidos de exportación en el libro de validación.</p>' : '') : `<div class="tw" role="region" tabindex="0" aria-label="Órdenes de ${esc(cl)}"><table class="tbl r92-ot"><thead><tr><th class="l">Orden</th><th class="l">Fecha</th><th>Cajas</th><th class="l">Llegada estimada</th><th class="l">Estado</th><th class="l">Respuesta</th><th>Piezas que suman</th></tr></thead><tbody>
      ${fac.concat(pend).map(o => `<tr><td class="l" title="${esc(o.orden)}">${esc(r92Num(o))}</td><td class="l">${esc(fFecha(o.tipo === 'PEDIDO' ? o.fechaPedido : o.fechaFactura))}</td><td>${fN(o.cajas)}</td><td class="l">~${esc(fFecha(o.fechaLlegada))}</td><td class="l">${o.tipo === 'PEDIDO' ? 'pedido sin factura' : esc(r92Est(o))}${o.aviso ? `<small class="warn" style="display:block">${esc(o.aviso)}</small>` : ''}</td><td class="l">${o.tipo === 'PEDIDO' ? '—' : r92Origen(o)}</td><td>${o.tipo === 'PEDIDO' ? '<small class="muted">no suman días</small>' : o.pzTransito > 0 ? '<b>' + fN(o.pzTransito) + '</b>' : '0 · ya llegó'}</td></tr>`).join('')}</tbody></table></div>`;
    const sv = usd && usd.sellInUsd[cl] ? tri.reduce((a, m) => a + (+usd.sellInUsd[cl][m] || 0), 0) : null;
    return `<details class="r92-d"${S.dist === cl || cls.length === 1 ? ' open' : ''}><summary><b>${esc(cl)}</b><span class="muted">${esc((d.fuente || []).filter(x => x !== cl).join('/') || '')}</span>
      <span>${d.invFecha ? (!ocExpo(cl) && cediSuma(cl) ? `tiendas + CEDI <b>${fN(rep)} pz</b>` : `${!ocExpo(cl) && esTiendas(cl) ? 'en tiendas' : 'reportado'} <b>${fN(rep)} pz</b>`) : `<span class="muted">${tipoDe(cl) === 'sell in directo' ? 'venta directa: sin inventario de distribuidor' : 'sin reporte de inventario'}</span>`}${trz ? ` + tránsito <b>${fN(trz)} pz</b>` : ''}${pend.length ? ` · ${pend.length} ${pend.length === 1 ? 'pedido' : 'pedidos'} sin factura` : ''}</span>${sv != null ? `<span>facturado 3M <b>US$${fCx(sv)}</b></span>` : ''}</summary>
      ${!ocExpo(cl) ? `<p class="prosa small">${r92DistNac(cl, pc, rep, nr)}</p>` : `<p class="prosa small">${d.invFecha ? `Inventario reportado al <b>${esc(fotoInv(cl) ? fInv(cl, d.invFecha) : fFecha(foto && foto !== d.invFecha ? foto : d.invFecha))}</b>: ${fN(rep)} pz. Suman además las facturas que no habían llegado a esa fecha (${fN(trz)} pz). Las que ya llegaron están dentro del inventario reportado y no se suman.` : `${esc(cl)} no envía reporte de inventario${tipoDe(cl) === 'sell in directo' ? ' (venta directa)' : ''}: no se calculan días ni pedido sugerido con su inventario.`}${pc ? ` Parámetros: ${fN(pc.dohObj)} días objetivo${pc.lt > 0 ? ' + ' + fN(pc.lt) + ' de lead time' : ''}${(pc.permitidos || []).length ? ' · contenedores permitidos: ' + pc.permitidos.map(esc).join(', ') + ' (el sistema elige)' : pc.contenedor ? ' · contenedor ' + esc(pc.contenedor) : ''}${pc.aplica ? '' : ' · <b>sin restricción</b> (' + esc(pc.comentario || 'APLICA = NO') + ')'}.` : ''}${nr ? ` ${nr} productos con pedido sugerido.` : ''} ${r92Prueba()}</p>`}
      ${tab}
      ${cm && cm.porMes ? `<p class="small muted" style="margin-top:6px">Contenedor con todos los pedidos sugeridos: ${Object.entries(cm.porMes).map(([m, c]) => `${esc(ml(m))} ${fN1(c.m3)} m³ = ${c.combinacion ? esc(c.combinacion) : c.contenedores + (cm.tipo ? ' × ' + esc(cm.tipo) : ' contenedores')}${c.contenedores && c.llenadoUltimo != null ? ' (último al ' + nf.format(c.llenadoUltimo * 100) + ' %)' : ''}`).join(' · ')}.</p>` : ''}
      ${sv != null ? `<p class="small muted">Facturado por Brinova ${esc(rango(tri))}: US$${nf.format(sv)} (colones de DATA SELL IN ÷ tipo de cambio promedio de Softland de cada mes: ${tri.map(m => ml(m) + ' ' + nf2.format(usd.tcMes[m] || 0)).join(', ')}).</p>` : ''}
    </details>`;
  }).join('');
  /* 9-dic (pedido del usuario): la sección queda plegada, de consulta, para no quitarle el foco al KAM; recuerda si BI la abrió */
  const ab = !!(el.querySelector('details.r92-wrap') || {}).open;
  const trs = TV92 ? (TV92.ordenes || []).filter(o => o.tipo !== 'PEDIDO' && (+o.pzTransito || 0) > 0) : [], trPz = trs.reduce((a, o) => a + (+o.pzTransito || 0), 0);
  el.innerHTML = `<details class="ui-mas r92-wrap"${ab ? ' open' : ''}><summary id="r92-dt">Inventario, tránsito y pedidos por distribuidor <span class="small muted" style="font-weight:400">· consulta${trs.length ? ` · ${trs.length} ${trs.length === 1 ? 'factura' : 'facturas'} en camino · ${fN(trPz)} pz` : ''}</span>${r92Prueba()}</summary><div class="ui-mas-b">${r93Resumen()}${filas || '<p class="prosa">Tus distribuidores no tienen órdenes de exportación ni parámetros de inventario.</p>'}</div></details>`;
}
/* 093-TRANSITO (26-nov, pedido del usuario: "quiero verlo en mi web"): tabla resumen arriba de los bloques por distribuidor con TODO lo que está
   en tránsito (facturas que no habían llegado a la fecha del reporte de inventario, según Melissa o, si ella no la marcó, por la llegada estimada), una fila por factura,
   con total; los pedidos sin factura van en una línea aparte (no suman como inventario). Fuente: datos.transitoValidado (libro de validación). */
function r93Resumen() {
  if (!TV92 || !(TV92.ordenes || []).length) return '';
  const tr = TV92.ordenes.filter(o => o.tipo !== 'PEDIDO' && (+o.pzTransito || 0) > 0).map(o => {
    const f = (+o.piezas || 0) > 0 ? (+o.pzTransito || 0) / (+o.piezas) : 1;
    return { o, cajas: (+o.cajas || 0) * f, pz: +o.pzTransito || 0, usd: (+o.montoUsd || 0) * f };
  }).sort((a, b) => b.usd - a.usd);
  const ped = TV92.ordenes.filter(o => o.tipo === 'PEDIDO');
  if (!tr.length && !ped.length) return '';
  const tot = tr.reduce((a, x) => ({ cajas: a.cajas + x.cajas, pz: a.pz + x.pz, usd: a.usd + x.usd }), { cajas: 0, pz: 0, usd: 0 });
  const pc = ped.reduce((a, o) => ({ cajas: a.cajas + (+o.cajas || 0), usd: a.usd + (+o.montoUsd || 0) }), { cajas: 0, usd: 0 });
  const sim = tr.some(x => (x.o.origen || '').toUpperCase() !== 'MELISSA');
  const th = 'Distribuidor|Cliente|Factura|Facturada|Llegada estimada|Corte del inventario|Cajas|Piezas|US$|Respuesta'.split('|');
  return `<div class="r93"><h3 class="ui-h3" style="margin:4px 0 6px">Producto en tránsito: ${tr.length} ${tr.length === 1 ? 'factura' : 'facturas'} · ${fN(tot.pz)} pz · US$${nf.format(Math.round(tot.usd))}</h3>
    <p class="small muted" style="margin:0 0 6px">Facturas que todavía no habían llegado cuando cada distribuidor tomó la foto de su inventario. Llegada estimada = fecha de factura + días de embarque y tránsito (lead time del libro de parámetros)${sim ? '. Todas son facturas reales de Softland; “por confirmar” = Melissa todavía no marca si llegó y la llegada sale de las fechas' : ''}.</p>
    <div class="tw" role="region" tabindex="0" aria-label="Producto en tránsito por distribuidor"><table class="tbl r93-t"><thead><tr>${th.map((h, i) => `<th${i < 3 || i === 9 ? ' class="l"' : ''}>${h}</th>`).join('')}</tr></thead><tbody>
    ${tr.map(x => `<tr><td class="l"><b>${esc(x.o.clase)}</b></td><td class="l">${esc(x.o.cliente || '')}</td><td class="l" title="${esc(x.o.orden)}">${esc(r92Corto(x.o.orden))}</td><td>${esc(fFecha(x.o.fechaFactura))}</td><td>${esc(fFecha(x.o.fechaLlegada))}</td><td>${esc(fFecha(x.o.fechaCorte))}</td><td>${fN(Math.round(x.cajas))}</td><td>${fN(x.pz)}</td><td>${nf.format(Math.round(x.usd))}</td><td class="l">${(x.o.origen || '').toUpperCase() === 'MELISSA' ? 'Melissa' : '<span class="muted">por confirmar</span>'}${x.o.recibida === 'PARCIAL' ? ' · parcial' : ''}</td></tr>`).join('')}
    <tr class="tot"><td class="l"><b>Total</b></td><td></td><td></td><td></td><td></td><td></td><td><b>${fN(Math.round(tot.cajas))}</b></td><td><b>${fN(tot.pz)}</b></td><td><b>${nf.format(Math.round(tot.usd))}</b></td><td></td></tr>
    </tbody></table></div>
    ${ped.length ? `<p class="small muted" style="margin:6px 0 10px">Además ${ped.length} ${ped.length === 1 ? 'pedido' : 'pedidos'} sin facturar (${esc([...new Set(ped.map(o => o.clase))].join(', '))}): ${fN(pc.cajas)} cajas · US$${nf.format(Math.round(pc.usd))}. No suman como inventario: van como pedidos programados.</p>` : ''}</div>`;
}

/* app_2b_capturar.js · CAPTURAR (dueño: agente de Capturar; especificación §2.2).
   Rediseño 8-dic (§2.2): una grilla de captura con UNA fila de 48 px por producto y columnas fijas que nunca desaparecen
     ☐ listo | Producto | Venta 3M | Días | Estimado | Tu forecast m1…m5 | Pedido sugerido | Aviso
   (los códigos de un producto, como subfilas con la misma retícula; categorías con su subtotal alineado; total abajo). El encabezado fijo (#cap-h,
   de BASE) queda con el buscador, UN menú "Mostrar ▾", el estado del guardado (Guardar/Descartar) y "Siguiente pendiente".
   Un solo camino al detalle: el clic en la fila (salvo casillas y la casilla de listo) → abrirDetalle(id). La casilla de la fila es la única
   acción de "listo" en Capturar ([data-k72], el mismo manejador y el mismo guardado de app_9: listo, listoEn, listoPor en cada línea).
   Se fueron de Capturar: el gráfico grande (#cap-graf), "tocar el nombre filtra el gráfico", la ⓘ, el botón "Marcar listo" de la fila, el menú
   "Próxima orden por país" (o10CapBar), la barra O11, los meses bloqueados en la grilla (siguen en el detalle), la leyenda de íconos (pasa a la
   ayuda) y la línea "Tu forecast · estimado" (queda en la fila Total de la grilla).
   Se conservan con el mismo nombre (otras áreas los usan): listaCaptura, pintarGrid, totFila, pieGrid, k94Refrescar, k94SugTxt, GEL,
   K94SUC, CAP_LIM, prodGrid, filasGrid, k95Mostrar, k95Est, pintarResumenCap, uxCapCab y uxCapConteos. Ganchos de BASE: pintarCapturar()
   y refrescarCapturar(). El contrato de casillas no cambia: .inp con data-line / data-mes.
   0.10.13 (propuesta B, elegida el 9-dic): casillas a la vista, franja de la fila, deshacer, pegar de Excel y «Llenar may 27 vacíos» (sección
   "captura por fila", al final). Se fueron el globo de la casilla (TIP, tipMostrar, tipOcultar, inspector, tipHtml: lo suyo va en la franja,
   cxInfoCelda) y el ancho variable de los meses (cxAnchoMes).
   INTEGRACION 8-dic: se fueron los meses bloqueados de k82 (K82_ANT/K82_SIG, k82Boton, k82Tira, k82MesesDet, k82Inicio, k82Det, celdaInput; el
   detalle tiene su propia copia, detK82), selCap y pintarCapGraf (sin efecto desde el rediseño). */

/* 082-MESES: forecast registrado de un mes pasado (o el vigente): lo lee cxInfoCelda (datos de la casilla en la franja) */
const k82Valor = (c, m) => m < MC ? ((c.kamPasado && c.kamPasado[m] != null) ? c.kamPasado[m] : null) : vig(c, m);

/* ---------- lista de la captura (filtros del menú Mostrar y buscador) ----------
   0.10.6 (una sola tabla de productos): Capturar recibe lo que solo vivía en "Productos del mix" del Resumen (retirada): los filtros de la lista
   (con alerta, riesgo de quiebre, sobrestock o exceso, venta cayendo, nuevos; S.chip2 con pasaChip), la categoría (S.capCat), el orden
   (S.capOrden: valor del estimado, caída de venta, días de inventario, distancia al estimado), "juntar los países de cada producto" (S.capJuntar,
   con Todos) y el pedido sugerido de un mes con Todos / Con pedido / Sin pedido (ocMes, S.ocFil, pasaOc de app_2a). */
let filasGrid = [], prodGrid = [];
Object.assign(S, { capCat: '', capOrden: 'valor', capJuntar: false, ocFil: S.ocFil || 'todos' });
const CAP_ORD = {      // los mismos órdenes que tenía la lista del Resumen
  valor: (a, b) => pv(b, algPz6(b)) - pv(a, algPz6(a)),
  tend: (a, b) => (tend(a) ?? 9) - (tend(b) ?? 9),
  dias: (a, b) => (dias(b) ?? -1) - (dias(a) ?? -1),
  dif: (a, b) => Math.abs(dif(b) ?? 0) - Math.abs(dif(a) ?? 0),
};
const capJuntar = () => !!S.capJuntar && S.dist === 'TODOS' && D.clases.length > 1;
function listaCaptura() {
  const q = S.q2.trim().toLowerCase(), om = ocFilActivo() ? ocMes() : null, ord = CAP_ORD[S.capOrden] || CAP_ORD.valor;
  const L = P.filter(p => enDist(p) && p.cap.length && (!q || p.txt.includes(q)) && pasaChip(p, S.chip2) && k72Pasa(p) && (!S.capCat || catDe(p) === S.capCat) && (!om || pasaOc(p, om)))      // 072-CIERRE: Pendientes / En progreso / Listos
    .sort((a, b) => k72Orden(a) - k72Orden(b) || ord(a, b) || CAP_ORD.valor(a, b));      // listos al final · por valor del estimado (u otro orden del menú)
  if (capJuntar()) {      // las filas del mismo producto juntas (sus países en el orden de la barra), los productos por el valor de todo el grupo
    const gv = new Map(); L.forEach(p => gv.set(p.grupo, (gv.get(p.grupo) || 0) + pv(p, algPz6(p))));
    L.sort((a, b) => gv.get(b.grupo) - gv.get(a.grupo) || String(a.grupo).localeCompare(String(b.grupo)) || D.clases.indexOf(a.clase) - D.clases.indexOf(b.clase));
  }
  return k95Grupos(L).flatMap(g => g[1]);      // en el orden de la grilla, por categoría
}
const CAP_LIM = 5000;      // lista completa (la grilla no pagina)
S.capLim = CAP_LIM;
const GEL = new Map();      // id de producto → su bloque .pr en la grilla (se arma en pintarGrid)
const K94SUC = new Set();   // productos tocados desde el último refresco ('*' = todos)
document.addEventListener('fcst:captura', ev => { const x = ev.detail || {}, L = x.clase ? LINES[x.clase + '__' + x.cod] : null; K94SUC.add(L ? L.p.id : '*'); });

/* ---------- pronóstico estimado de un código y comparaciones (095 · 100-LANZ; sin cambios de cálculo) ---------- */
const k94UPill = c => `<span class="upill ${c.pzPorU > 1 ? 'emp' : 'pz'}">${esc(uCod(c))}</span>`;
const vsTit = d => !ok(d) ? 'sin pronóstico estimado para comparar' : Math.round(d * 100) > 0 ? 'por encima del pronóstico estimado' : Math.round(d * 100) < 0 ? 'por debajo del pronóstico estimado' : 'igual al pronóstico estimado';
const difHtml = (d, p) => p && sinEst(p) ? `<span class="flat" title="${esc(p.porQueEstimado || '')}">sin estimado</span>` : `<span class="${cls3(d)}" title="${esc(vsTit(d) + (p && estLanz(p) ? ' (estimado de lanzamiento)' : ''))}">${ok(d) ? flecha(d) + fP(d) : '—'}</span>`;      // 100-LANZ
const k95ConFc = p => p._fc != null ? p._fc : (p._fc = p.codigos.some(x => x.calc && x.calc.fc && Object.keys(x.calc.fc).length > 0));
function k95Est(p, c, m) {
  const u = c.pzPorU; if (!u) return null;
  if (sinEst(p)) return null;      // 100-LANZ: sin estimado (no "est. 0")
  if (fuenteEst(p) !== 'algoritmo') return c.cod === p.principal && p.alg && p.alg[m] != null ? p.alg[m] / u : null;      // estimado de lanzamiento: el del producto en el código principal
  if (k95ConFc(p)) { const f = c.calc && c.calc.fc; return f && f[m] != null ? f[m] / u : null; }
  return c.cod === p.principal && p.alg && p.alg[m] != null ? p.alg[m] / u : null;      // datos sin calc.fc: el del producto en el código principal
}
const k95PzMes = (p, m) => p.cap.reduce((a, c) => a + kamU(c, m) * (c.pzPorU || 0), 0);
/* 0.10.8 (pedido de la usuaria, 9-dic: "la visualización del forecast y del pronóstico mes a mes no queda clara") · debajo de cada casilla, en una
   línea chica, el PEDIDO SUGERIDO y el ESTIMADO de ese mes, en la unidad de la casilla, con el glifo y el color de su serie en el gráfico
   (glifoSerie + COL de BASE: barra verde y raya morada punteada). Tocar uno lo copia a ESE mes. Las cifras son las de siempre:
   - estCas: un solo código de captura (el principal) = el estimado del producto ÷ su unidad (p.alg: el de la columna Estimado, el gráfico,
     «Mes a mes» y «Usar estimado»); varios códigos = el de cada código (k95Est, calc.fc; el de «Ver más › Por código»).
   - sugCas: el pedido sugerido del mes ÷ la unidad de la casilla, solo en el código principal (r92Cod), como el tooltip de la casilla. */
const estCas = (p, c, m) => { if (p.cap.length > 1 || c.cod !== p.principal) return k95Est(p, c, m); const u = c.pzPorU; return !u || sinEst(p) || !p.alg || p.alg[m] == null ? null : p.alg[m] / u; };
function sugCas(p, c, m) { if (typeof r92 !== 'function' || !r92(p) || !r92Cod(p, c)) return null; const f = r92Mes(p, m); return f && r92Calc(f) && f.sugeridoPz != null ? f.sugeridoPz / (c.pzPorU || 1) : null; }
const CX_GL = { sug: () => glifoSerie({ tipo: 'sug', color: COL.sug }, true), est: () => glifoSerie({ tipo: 'dash', color: COL.alg }, true) };
/* 0.10.13: cuando el pedido sugerido y el estimado del mes son iguales (redondeados) va UNA sola pista con los dos glifos (▎┄ 25), no dos cifras
   repetidas; desde 10 000 la cifra va en miles ("12 mil"; la exacta en el título). Tocarla copia ese número a ese mes (con deshacer). */
const cxAbr = v => v >= 10000 ? fN(Math.round(v / 1000)) + ' mil' : fN1(v);
function cxPista(p, c, m, id) {
  const s = sugCas(p, c, m), e = estCas(p, c, m); if (s == null && e == null) return '';
  const un = plural(presDe(c)), b = (k, cls, v, gl, nom, extra) => `<button type="button" class="cx-pb ${cls}" data-cp="${k}" data-v="${Math.round(v)}" tabindex="-1" title="${esc(nom + ' de ' + mll(m) + ': ' + fN1(v) + ' ' + un + extra + '. Toca para ponerlo en tu forecast de ' + ml(m) + (Math.round(v) !== v ? ' (' + fN(Math.round(v)) + ')' : ''))}">${gl}<span class="vh">${nom.toLowerCase()} </span><span class="cx-pv">${cxAbr(v)}</span></button>`;
  if (s != null && e != null && Math.round(s) === Math.round(e)) return `<span class="cx-pis" id="${id}">${b('sug', 'sug igual', s, CX_GL.sug() + CX_GL.est(), 'Pedido sugerido y estimado', ' (iguales)')}</span>`;
  return `<span class="cx-pis${s != null && e != null ? ' dos' : ''}" id="${id}">${s != null ? b('sug', 'sug', s, CX_GL.sug(), 'Pedido sugerido', '') : ''}${s != null && e != null ? ' ' : ''}${e != null ? b('est', 'est', e, CX_GL.est(), 'Estimado', '') : ''}</span>`;
}
/* crecimiento contra el año anterior (solo en títulos y en el detalle): con una base muy chica (el año anterior vendió menos de la décima parte)
   el porcentaje no dice nada (+10 800 %): se dice que casi no vendía. v = venta3m() o { var, pzAnt } */
const CREC_MAX = 9;      // más de ×10 = base muy chica
const crecChica = v => v && v.var != null && v.var > CREC_MAX;
const crecTit = (v, f, un) => !v || v.var == null ? '' : crecChica(v) ? ' · el año anterior casi no vendió (' + fN1((v.pzAnt || 0) / (f || 1)) + (un ? ' ' + un : ' pz') + ')' : ' · ' + flecha(v.var) + fP(v.var) + ' contra el año anterior';
/* 0.10.8 · tu forecast se compara contra el estimado de los MISMOS meses (mkCon: sin los meses sin forecast todavía). Dice cuáles: corto = "ene–abr"
   (vacío si son todos los de captura), largo = para el título o el detalle. ps: los productos que se suman (con estimado) */
function cmpMeses(ps) {
  const ms = [...new Set((ps.length ? ps : []).map(p => mkCon(p).join()))];
  if (ms.length > 1) return { corto: 'meses con forecast', largo: 'los meses con forecast de cada producto', ms: null };
  const m = ms.length ? ms[0].split(',').filter(Boolean) : MK.slice(), fuera = MK.filter(x => !m.includes(x));
  return { corto: fuera.length && m.length ? fMeses(m, { anio: false }) : '', largo: fMeses(m) + (fuera.length ? ' (' + fMeses(fuera) + ' todavía sin forecast)' : ''), ms: m };
}

/* ---------- avisos (UX-1201b): 4 tipos con nombre; en la columna Aviso, un ícono con el conteo que despliega sus explicaciones ----------
   ⚠ posible error de unidades ("Es correcto" / "Corregir", app_9 › unid*) · ! para revisar · ? producto nuevo o sin compras · i nota.
   La leyenda de los íconos va en la ayuda (ayudaAgregar), no arriba de la grilla. */
const K95_CORTO = [[/^Riesgo de quiebre/, 'Riesgo de quiebre'], [/^Sobrestock/, 'Sobrestock'], [/^Exceso/, 'Exceso de inventario'], [/muy arriba/, 'Muy arriba del est.'], [/muy abajo/, 'Muy abajo del est.'], [/^Sin precio/, 'Sin precio'], [/dato viejo/, 'Inventario viejo']];
const k95Corto = x => { for (const [r, t] of K95_CORTO) if (r.test(x)) return t; return x; };
const UXT = {
  unid: ['t-bad', '⚠', 'Posible error de unidades', 'Tu forecast es varias veces lo que el distribuidor compra: revisa si la unidad (caja, pack o pieza) es la correcta.'],
  revisar: ['t-warn', '!', 'Para revisar', 'Algo pide tu atención: inventario, fechas de la orden, precio, distribuidor o distancia contra el estimado.'],
  nuevo: ['t-nuevo', '?', 'Producto nuevo o sin compras', 'No hay compras en 12 meses o es un lanzamiento: confirma tu número.'],
  nota: ['t-nota', 'i', 'Nota', 'Solo información: no pide nada.'],
};
function uxAvLista(p) {      // [tipo, texto corto, texto completo]
  const a = [], up = unidPend(p);
  if (up.some(x => x.tipo !== 'sin')) a.push(['unid', 'Posible error de unidades', 'posible error de unidades: confírmalo o corrígelo abajo']);
  if (up.some(x => x.tipo === 'sin')) a.push(['nuevo', p.esNuevo ? 'Producto nuevo' : 'Sin compras en 12 meses', p.esNuevo ? 'producto nuevo: ¿es un lanzamiento?' : 'sin compras en 12 meses: ¿es un lanzamiento?']);
  if (typeof r92TardeTxt === 'function') { const t = r92TardeTxt(p); if (t) a.push(['revisar', 'OC tarde', t]); }
  alertas(p).forEach(([c, x]) => a.push([c === 'bad' || c === 'warn' ? 'revisar' : 'nota', k95Corto(x), x]));
  avisosCaptura(p).forEach(([c, x, , et]) => a.push([c === 'nota' ? 'nota' : /^Producto nuevo|lanzamiento/i.test(x) ? 'nuevo' : 'revisar', et || (c === 'nota' ? 'Nota' : /no vende|sin venta/i.test(x) ? 'Sin venta reciente' : 'Revisar forecast'), x]));
  const ord = { unid: 0, revisar: 1, nuevo: 2, nota: 3 };
  return a.sort((x, y) => ord[x[0]] - ord[y[0]]);
}
const uxAvIco = (k, n) => { const t = UXT[k]; return `<span class="av ux-avt ${t[0]}" title="${esc(t[2] + ': ' + t[3])}"><span class="ux-avi" aria-hidden="true">${t[1]}</span>${n != null ? '<b>' + n + '</b>' : ''}</span>`; };
const uxLeyItems = () => `<ul class="cx-ley">${Object.keys(UXT).map(k => `<li>${uxAvIco(k)}<span><b>${esc(UXT[k][2])}.</b> ${esc(UXT[k][3])}</span></li>`).join('')}</ul><p class="small muted">El número junto al ícono es cuántos avisos tiene el producto; toca el ícono para leerlos debajo de su fila. Los avisos de unidades se resuelven ahí mismo con "Es correcto" o "Corregir".</p>`;
ayudaAgregar('numeros', 'Íconos de la columna Aviso (Capturar)', uxLeyItems);
ayudaAgregar('capturar', 'La fila de cada producto', () => `<ul class="ayuda-l">
  <li>Cada producto ocupa una fila con las mismas columnas: <b>Listo</b> · <b>Producto</b> · <b>Venta 3M</b> (los 3 últimos meses completos) · <b>Días</b> de inventario · <b>Estimado</b> de ${esc(rango(MK))} · <b>Tu forecast</b> mes a mes · <b>Pedido sugerido</b> · <b>Aviso</b>. Una raya (—) quiere decir que ese dato no aplica.</li>
  <li>Las cantidades de la fila van en la unidad que dice debajo del nombre (la de tu formulario). Si el producto tiene varios códigos, su fila suma los códigos y cada código va debajo con sus casillas.</li>
  <li>Cada categoría tiene su fila de subtotal en ${esc(monTxt())} a precio de lista; la última fila es el total de lo que muestra la lista.</li>
  <li>Marca la casilla <b>Listo</b> cuando termines un producto: se guarda enseguida y sus casillas quedan bloqueadas hasta que la desmarques.</li>
  <li>Debajo de cada casilla van el pedido sugerido (barra verde) y el estimado (raya morada) de ese mes; si son iguales, una sola cifra con los dos glifos. Tócalos para ponerlos en ese mes.</li>
  <li>Al entrar a una casilla, debajo de su fila se abre una franja: usar el pedido sugerido o el estimado en toda la fila, solo el último mes, copiar el mes a la derecha y volver a tu formulario; el aviso del pedido de ese mes en palabras y los datos de la casilla (tu forecast anterior, el año pasado, el sell in de 12 meses, el valor). Alt+Enter: ¿de dónde sale?</li>
  <li>Estado de cada casilla: fondo ámbar con raya = cambiada sin guardar; raya azul = cambiada y guardada; «!» = aviso (tu forecast queda corto, en exceso o la orden va tarde; o posible error de unidades); «vacío» = mes nuevo todavía sin forecast tuyo.</li>
  <li>Teclado: Tab, Enter (Mayús+Enter sube) y flechas para moverte · Ctrl+V pega un rango copiado de Excel · Mayús+flechas elige varias casillas (Supr las pone en 0, Ctrl+C las copia) · Ctrl+R copia el mes a los meses de la derecha · Ctrl+Z deshace y Ctrl+Y rehace · Esc deja la casilla como estaba · F6 lleva a las acciones de la fila.</li></ul>`);
const cxAvAb = id => uxAvAbierto(id) || S.abierto === id;      // 0.10.6: con el detalle abierto, los avisos del producto quedan a la vista debajo de su fila
function k95Avisos(p) {
  const a = uxAvLista(p); if (!a.length) return '';
  const t = UXT[a[0][0]], todo = a.map(([, c, x]) => c === x ? c : c + ': ' + x).join(' · ');
  const ab = cxAvAb(p.id), ids = `uxau-${sid(p.id)} uxav-${sid(p.id)}`;
  return `<button type="button" class="av ux-avt ${t[0]}" data-uxav="${esc(p.id)}" aria-expanded="${ab}" aria-controls="${ids}" title="${esc(t[2] + (a.length > 1 ? ' y ' + (a.length - 1) + ' aviso' + (a.length > 2 ? 's' : '') + ' más' : '') + ' · ' + todo + '. Toca para ' + (ab ? 'cerrar' : 'ver') + ' las explicaciones.')}"><span class="ux-avi" aria-hidden="true">${t[1]}</span><b>${a.length}</b><span class="vh"> ${a.length === 1 ? 'aviso' : 'avisos'} (${esc(t[2])}): ${esc(todo)}. Toca para ${ab ? 'cerrar' : 'ver'} las explicaciones.</span></button>`;
}

/* ---------- categorías: el mismo orden que Resumen (datos.categorias o más pronóstico estimado arriba); plegadas = las que el KAM cerró ---------- */
const LS_K95 = 'portal-k95-cat';
const K95CAT = (() => { try { const g = JSON.parse(localStorage.getItem(LS_K95) || 'null'); return g && typeof g === 'object' ? g : {}; } catch (e) { return {}; } })();
const catDe = p => p.cat || 'Sin categoría';
function k95Grupos(L) {
  const g = new Map(); L.forEach(p => { const k = catDe(p); if (!g.has(k)) g.set(k, []); g.get(k).push(p); });
  const ORD = ordenCategorias(), pos = k => { const i = ORD ? ORD.indexOf(k) : -1; return i < 0 ? 1e6 : i; };
  return [...g.entries()].map(([k, ps]) => [k, ps, ps.reduce((a, p) => a + pv(p, algPz6(p)), 0)]).sort((a, b) => pos(a[0]) - pos(b[0]) || b[2] - a[2] || a[0].localeCompare(b[0]));
}
const CEL = new Map();      // categoría → su fila de subtotal
/* abre la categoría de un producto (para llevar el foco a él: Siguiente pendiente, avisos de unidades) */
function k95Mostrar(p) {
  const k = catDe(p); if (!K95CAT[k]) return;
  delete K95CAT[k]; try { localStorage.setItem(LS_K95, JSON.stringify(K95CAT)); } catch (e) { }
  const w = [...document.querySelectorAll('#grid .k95-cat')].find(e => e.dataset.cat === k); if (!w) return;
  const b = w.querySelector('[data-k95cat]'); if (b) b.setAttribute('aria-expanded', 'true');
  const c = w.querySelector('.k95-cps'); if (c) c.hidden = false;
}
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-k95cat]'); if (!b) return;
  const k = b.dataset.k95cat, abrir = b.getAttribute('aria-expanded') !== 'true';
  if (abrir) delete K95CAT[k]; else K95CAT[k] = 1;
  try { localStorage.setItem(LS_K95, JSON.stringify(K95CAT)); } catch (e) { }
  b.setAttribute('aria-expanded', String(abrir));
  const c = b.closest('.k95-cat').querySelector('.k95-cps'); if (c) c.hidden = !abrir;
});

/* ---------- rediseño 8-dic (§2.2) · la grilla ----------
   Retícula única (--cx-cols, la misma en encabezado, categorías, productos, códigos y total), filas de 48 px. Celdas:
   .c-ck listo · .c-p producto · .c-v3 venta 3M · .c-di días · .c-es estimado · .ms (5 × .c-m, subgrid) · .c-sg pedido sugerido · .c-av aviso.
   Unidad de la fila: la de sus casillas (un código: la del código; varios: la del producto, como su total). Subtotales y total en dinero a precio
   de lista (como antes). Cada bloque .pr lleva content-visibility: auto (el navegador no pinta lo que está fuera de la pantalla). */
const cxNa = '<span class="cx-na" aria-label="no aplica">—</span>';
const cxUn = (u, c) => !u || u === 1 ? 'pz' : plural(presDe(c)) ;
const cxMay = s => { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };
const cxSugMes = () => typeof ocMes === 'function' ? ocMes() : MC;
/* pedido sugerido del mes de la próxima orden (el mismo número que Resumen: ocEst): cajas de Brinova; si la fila va en otra unidad, también en esa */
function cxSug(p, u, c) {
  if (typeof ocEst !== 'function') return { cj: 0, h: cxNa };
  const m = cxSugMes(), e = ocEst(p, m), K = (typeof OC_K !== 'undefined' && OC_K[e.k]) || { t: '—' }, por = cxMay(e.por) + '.';
  if (e.k === 'va') {
    const cj = e.f.sugeridoCajas || 0, pz = e.f.sugeridoPz || 0, otra = u && Math.abs(u - (e.ppc || 1)) > 1e-9;
    return { cj, h: `<span class="cx-sg va" title="${esc(fN(cj) + (cj === 1 ? ' caja' : ' cajas') + ' de ' + fN(e.ppc) + ' pz = ' + fN(pz) + ' pz. ' + por)}"><span class="cx-sgv"><b>${fN(cj)}</b> ${cj === 1 ? 'caja' : 'cajas'}</span>${otra ? `<small>= ${fN1(pz / u)} ${esc(cxUn(u, c))}</small>` : ''}</span>` };
  }
  const faltan = e.k === 'tarde' && e.f ? Math.ceil(e.f.faltaTardePz / (e.ppc || 1) - 1e-9) : 0;
  return { cj: 0, h: `<span class="cx-sg k-${esc(e.k)}" title="${esc(por)}"><span class="cx-sgv">${esc(K.t)}</span>${faltan ? `<small>faltan ${fN(faltan)} ${faltan === 1 ? 'caja' : 'cajas'}</small>` : ''}</span>` };
}
function cxCols() {      // anchos fijos: solo el producto se estira (0.10.13: meses de 104 px siempre, con cifras grandes también; sin barra horizontal)
  return '36px minmax(240px,1fr) 80px 100px 88px repeat(' + MK.length + ',104px) 96px 48px';
}
const cxCk = (p, est) => { const on = est === 'cerrado', nm = nombreProducto(p) + ' (' + p.clase + ')';
  return `<div class="c-ck" role="cell"><button type="button" role="checkbox" class="cx-ck${est === 'progreso' ? ' prog' : ''}" data-k72="${esc(p.id)}" aria-checked="${on}" aria-label="${esc('Listo: ' + nm)}" title="${esc(on ? k72CerradoTxt(p) + '. Desmárcalo para cambiar sus números.' : 'Márcalo cuando termines: se guarda y sus casillas quedan bloqueadas hasta que lo desmarques' + (est === 'progreso' ? ' (en progreso)' : ''))}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 8.4l3 3 6-6.6"/></svg></button></div>`; };
/* 0.10.8 · la casilla: celda limpia de hoja de cálculo (se nota al pasar el mouse, al entrar y al escribir) y debajo la pista del mes (cxPista) */
/* 0.10.13: el mes sin formulario y sin forecast tuyo (sinFcst, hoy may 27) va vacío con «vacío» (antes mostraba un 0 que no era tuyo); el aviso
   de la casilla (cxAvisoCelda) va en data-av y, en palabras, en aria-description junto con su estado */
function cxCasilla(p, c, m) {
  const iid = 'g-' + sid(c.id) + '-' + m, pis = cxPista(p, c, m, iid + '-p'), vac = cxVac(p, m), av = cxAvisoCelda(p, c, m), cls = `${editado(c, m) ? ' ed' : ''}${k82SinGuardar(c, m) ? ' k82-sg' : ''}${unidCelda(p, c, m)}`;
  const des = cxDescTxt(cls, vac, av && av.t);
  return `<div class="c-m${vac ? ' cx-sinf' : ''}" role="cell" data-c="${esc(c.id)}" data-m="${m}"${av ? ` data-av="${av.n}" data-avt="${esc(av.t)}"` : ''}><span class="mlab" aria-hidden="true">${ml(m)}</span><input class="inp${cls}" id="${iid}" data-line="${esc(c.id)}" data-mes="${m}" inputmode="numeric" enterkeyhint="next" autocomplete="off"${editable(m) ? '' : ' readonly'} value="${vac ? '' : esc(fCasilla(kamU(c, m)))}"${vac ? ' placeholder="vacío"' : ''} aria-label="${esc(nombreProducto(p) + ' · ' + c.cod + ' · ' + mll(m))}"${des ? ` aria-description="${esc(des)}"` : ''}${pis ? ` aria-describedby="${iid}-p"` : ''} aria-keyshortcuts="F6">${pis}</div>`;
}
/* contenido de las celdas de un producto ([html, título]): la grilla de Capturar y la lista de consulta del Resumen (app_2a) usan las mismas.
   0.10.8: sin el % de crecimiento debajo de la venta ni el % contra el estimado debajo del estimado (quedan en el título y en el detalle) */
const cxU = p => p.cap.length > 1 ? fac(p) : ((p.cap[0] || {}).pzPorU || 1);      // unidad de la fila: la de su casilla (varios códigos: la del producto)
function cxV3In(p, u) {
  const v = venta3m(p);
  if (!(v.pz > 0) && !(v.pzAnt > 0)) return [p.esNuevo ? '<span class="cx-na">nuevo</span>' : fN1(0), 'Sin venta en ' + v.etiqueta];
  return [`<b>${fN1(v.pz / u)}</b>`, 'Venta de ' + v.etiqueta + ': ' + fN(v.pz) + ' pz' + crecTit(v) + (v.nota ? ' · ' + v.nota : '')];
}
function cxDiIn(p) {
  if (!p.inv) return [cxNa, 'Sin reporte de inventario de este producto'];
  return [htmlInv(dias(p), reglaInventario(p.clase), { corto: true, viejo: invViejo(p.clase), sinDias: 'sin venta' }), ''];
}
function cxEsIn(p, u) {
  if (sinEst(p)) return [`${cxNa}<small class="flat">sin estimado</small>`, p.porQueEstimado || 'sin pronóstico estimado'];
  return [`<b>${fN1(algPz6(p) / u)}</b>`, 'Pronóstico estimado de ' + rango(MK) + (estLanz(p) ? ' (de lanzamiento)' : '') + '. El de cada mes va debajo de su casilla; tu forecast contra el estimado, en el detalle'];
}
const cxCel = (cls, l, [h, t]) => `<div class="${cls} n" role="cell" data-l="${l}"${t ? ` title="${esc(t)}"` : ''}>${h}</div>`;
const cxV3 = (p, u) => cxCel('c-v3', 'Venta 3M', cxV3In(p, u));
const cxDi = p => cxCel('c-di', 'Días', cxDiIn(p));
const cxEs = (p, u) => cxCel('c-es', 'Estimado', cxEsIn(p, u));
/* fila del producto: un código = sus casillas. Varios códigos (0.10.8, "bloque sin suma"): la fila del producto es el encabezado del bloque (nombre,
   venta, días, estimado, pedido y aviso, en la unidad del producto) SIN números por mes: no se suman códigos de unidades distintas; cada código va
   debajo con sus casillas y su pista, en su unidad */
function cxFilaProd(p) {
  const multi = p.cap.length > 1, c0 = p.cap[0], u = cxU(p), est = k72Estado(p), nm = nombreProducto(p);
  const meta = multi ? `<span class="upill ${u > 1 ? 'emp' : 'pz'}">${esc(uNom(p))}</span><span class="cx-cd">${p.cap.length} códigos</span>` : `${k94UPill(c0)}<span class="cx-cd">${esc(c0.cod)}</span>`;
  const ms = multi ? `<div class="cx-bq" role="cell"><span>${p.cap.length} códigos en unidades distintas: cada uno con sus casillas, <b>sin sumar</b></span><span aria-hidden="true">↓</span></div>` : MK.map(m => cxCasilla(p, c0, m)).join('');      // 0.10.13: el encabezado del bloque dice por qué no lleva números
  const sg = cxSug(p, u, multi ? p.princ : c0);
  return `<div class="cr fp${multi ? ' multi' : ''}" role="row" data-gp="${esc(p.id)}">${cxCk(p, est)}`
    + `<div class="c-p" role="rowheader"><button type="button" class="cx-nm" data-cap-det="${esc(p.id)}" aria-expanded="${S.abierto === p.id}" aria-controls="det" title="${esc(nm + ' · ' + p.clase + (S.abierto === p.id ? '. Toca para cerrar el detalle' : '. Toca para ver el detalle debajo de la fila'))}">${esc(nm)}</button><span class="cx-meta">${meta}${S.dist === 'TODOS' && D.clases.length > 1 ? `<span class="cx-cl">${esc(p.clase)}</span>` : ''}${pillNuevo(p)}</span></div>`
    + cxV3(p, u) + cxDi(p) + cxEs(p, u) + `<div class="ms">${ms}</div>`
    + `<div class="c-sg n" role="cell" data-l="Pedido ${esc(ml(cxSugMes()))}">${sg.h}</div><div class="c-av" role="cell" data-ga="${esc(p.id)}">${k95Avisos(p) || cxNa}</div></div>`;
}
/* 0.10.8: la fila de un código solo trae lo suyo (código, unidad, nombre y sus casillas con su pista); las demás celdas quedan vacías, sin rayas
   de relleno. Su estimado total y su % contra el estimado están en el detalle › Ver más › Por código */
function cxFilaCod(p, c) {
  return `<div class="cr sub" role="row" data-gp="${esc(p.id)}"><div class="c-ck" role="cell"></div>`
    + `<div class="c-p" role="rowheader" title="${esc(nombreCodigo(c) + (c.cod === p.principal ? ' · código principal' : ''))}"><span class="cx-cod">${esc(c.cod)}</span>${k94UPill(c)}<span class="cx-cn">${esc(nombreCodigo(c))}</span></div>`
    + '<div class="c-v3" role="cell"></div><div class="c-di" role="cell"></div><div class="c-es" role="cell"></div>'
    + `<div class="ms">${MK.map(m => cxCasilla(p, c, m)).join('')}</div><div class="c-sg" role="cell"></div><div class="c-av" role="cell"></div></div>`;
}
function cxProd(p) {
  const u = unidHtml(p, 'g');
  p.cap.forEach(c => filasGrid.push(c.id));
  let h = `<div class="pr${k72Cerrado(p) ? ' listo' : ''}${cxAvAb(p.id) ? '' : ' ux-avc'}${p.cap.length > 1 ? ' multi' : ''}${S.abierto === p.id ? ' det-on' : ''}" data-g="${esc(p.id)}" role="rowgroup">` + cxFilaProd(p);
  if (p.cap.length > 1) p.cap.slice().sort((a, b) => (b.cod === p.principal) - (a.cod === p.principal)).forEach(c => { h += cxFilaCod(p, c); });      // el código principal primero
  h += `<div class="unid-row" role="row" id="uxau-${sid(p.id)}" data-gu-tr="${esc(p.id)}"${u ? '' : ' hidden'}><div class="unid-g" role="cell" data-gu="${esc(p.id)}">${u}</div></div>`;      // 090-UNIDADES: "Es correcto" / "Corregir"
  { const o = uxAvOtros(p); h += `<div class="ux-avo" role="row" id="uxav-${sid(p.id)}" data-gao="${esc(p.id)}"${o ? '' : ' hidden'}><div role="cell">${o}</div></div>`; }      // los demás avisos, con su texto
  return h + '</div>';
}
/* subtotal de la categoría y total: venta 3M, estimado y pedido sugerido al pintar; los meses (y tu forecast contra el estimado) en pieGrid */
/* 0.10.6 (primero la categoría): la fila de la categoría y la de Total suman también los días de inventario (resumen().doh: inventario en piezas ÷
   venta diaria en piezas, la misma regla de la tabla por clase del Resumen; con la clase completa, su diasInventarioPz), el inventario a precio de
   lista (el de la categoría en "Productos del mix") y el avance (productos listos). */
const cxAvTxt = n => `${fN(n.cerrado)} de ${fN(n.total)} ${n.total === 1 ? 'listo' : 'listos'}`;
const cxAvBar = n => { const w = k => n.total ? (n[k] * 100 / n.total).toFixed(1) + '%' : '0%'; return `<span class="res-av-b cx-avb" aria-hidden="true"><i class="c" style="width:${w('cerrado')}"></i><i class="p" style="width:${w('progreso')}"></i></span>`; };
function cxDiSuma(ps) {
  const r = resumen(ps), cls = [...new Set(ps.map(p => p.clase))], inv = ps.reduce((a, p) => a + (p.inv ? pv(p, Math.max(invTot(p), 0)) : 0), 0);
  if (!r.conInv) return `<div class="c-di n" role="cell" data-l="Días"><span class="cx-na" title="Sin reporte de inventario">—</span></div>`;
  const tit = 'Días de inventario: inventario en piezas ÷ venta diaria en piezas' + (cls.length > 1 ? ' (todas las clases juntas)' : '') + '. Inventario a precio de lista: ' + fC(inv) + (r.conInv < ps.length ? ' · ' + fN(r.conInv) + ' de ' + fN(ps.length) + ' productos con reporte' : '');
  return `<div class="c-di n" role="cell" data-l="Días" title="${esc(tit)}">${htmlInv(r.doh, reglaInventario(cls.length === 1 ? cls[0] : cls), { corto: true, nota: false, viejo: cls.length === 1 && invViejo(cls[0]), sinDias: 'sin venta', titulo: tit })}<small>${fC(inv)}</small></div>`;
}
function cxSuma(k, ps, cls, tit) {
  const v = venta3m(ps), es = ps.reduce((a, p) => a + (sinEst(p) ? 0 : pv(p, algPz6(p))), 0), cj = ps.reduce((a, p) => a + cxSug(p).cj, 0), nv = ps.filter(p => cxSug(p).cj > 0).length;
  const n = k72Cuenta(ps), av = `<span class="cx-av" title="${esc(`${n.cerrado} listos · ${n.progreso} en progreso · ${n.pendiente} ${n.pendiente === 1 ? 'pendiente' : 'pendientes'}`)}">${cxAvBar(n)}${cxAvTxt(n)}</span>`;
  const nAl = ps.filter(p => alertas(p).length).length, tc = [descCat(k), nAl ? nAl + ' con alerta' : ''].filter(Boolean).join(' · ');
  const meta = `<span class="cx-cm">${fN(ps.length)} ${ps.length === 1 ? 'producto' : 'productos'} · ${av} · tu forecast <b data-cv>—</b></span>`;
  const cab = cls === 'pie' ? `<div class="c-cat" role="rowheader"><span class="cat-t"><b class="nm">Total</b>${meta}</span></div>`
    : `<div class="c-cat" role="rowheader"><button type="button" class="cat-t" data-k95cat="${esc(k)}" aria-expanded="${!K95CAT[k]}"${tc ? ` title="${esc(tc)}"` : ''}><span class="nm">${esc(nombreCat(k))}</span>${meta}</button></div>`;
  return `<div class="cr ${cls}" role="row"${cls === 'cat-r' ? ` data-catr="${esc(k)}"` : ''} title="${esc(tit)}">${cab}`
    + `<div class="c-v3 n" role="cell" data-l="Venta 3M"><b>${fC(v.valor)}</b><small class="${cls3(v.var)}">${v.var == null ? '' : flecha(v.var) + fP(v.var)}</small></div>${cxDiSuma(ps)}`
    + `<div class="c-es n" role="cell" data-l="Estimado"><b>${fC(es)}</b><small data-cd></small></div>`
    + `<div class="ms">${MK.map(m => `<div class="c-m n" role="cell"><span class="mlab" aria-hidden="true">${ml(m)}</span><b data-cm="${m}"></b></div>`).join('')}</div>`
    + `<div class="c-sg n" role="cell" data-l="Pedido sugerido">${nv ? `<span class="cx-sg va"><span class="cx-sgv"><b>${fN(cj)}</b> ${cj === 1 ? 'caja' : 'cajas'}</span><small>${fN(nv)} con pedido</small></span>` : '<span class="cx-sg"><small>sin pedido</small></span>'}</div><div class="c-av" role="cell"></div></div>`;
}
function cxCab(L) {
  const v = venta3m(L), m = cxSugMes();
  return `<div class="cr cab" role="row"><div class="c-ck" role="columnheader" title="Marca cada producto cuando termines">Listo</div><div class="c-p" role="columnheader"><span>Producto <span class="cx-cm">· ${fN(L.length)}</span></span></div>`
    + `<div class="c-v3 n" role="columnheader" title="${esc('Venta de los 3 últimos meses completos: ' + v.etiqueta + (v.nota ? ' · ' + v.nota : ''))}">Venta 3M<small>${esc(v.mixto ? '3 meses' : fMeses(v.meses))}</small></div>`
    + `<div class="c-di n" role="columnheader" title="Días de inventario contra el mínimo, el objetivo y el máximo del ${esc(palabraClase({ min: true }))}">Días<small>de inventario</small></div>`
    + `<div class="c-es n" role="columnheader" title="${esc('Pronóstico estimado de ' + rango(MK) + '. En las categorías y el total, debajo, tu forecast contra el estimado de los mismos meses')}">Estimado<small>${esc(fMeses(MK))}</small></div>`
    + `<div class="ms"><span class="cx-mt" aria-hidden="true">Tu forecast <span class="cx-mtl">· debajo: ${CX_GL.sug()} pedido sugerido ${CX_GL.est()} estimado</span></span>${MK.map(x => `<div class="c-m n" role="columnheader" title="${esc(mll(x) + ': tu forecast; debajo de cada casilla, el pedido sugerido y el estimado de ese mes (tócalos para copiarlos)' + (MSF.includes(x) ? '. Mes nuevo: todavía no hay formulario de este mes; «vacío» = sin forecast tuyo' : ''))}"><span class="vh">Tu forecast </span>${esc(ml(x))}${MSF.includes(x) ? '<span class="cx-nuevo-t">nuevo</span>' : ''}</div>`).join('')}</div>`
    + `<div class="c-sg n" role="columnheader" title="${esc('Pedido sugerido de ' + mll(m) + ' (el mismo de Resumen), en cajas de Brinova')}">Pedido sugerido<small>${esc(ml(m))}</small></div>`
    + `<div class="c-av" role="columnheader">Aviso</div></div>`;
}
let cxPintado = 0;
function pintarGrid() {
  if (S.capCat && !P.some(p => enDist(p) && p.cap.length && catDe(p) === S.capCat)) S.capCat = '';      // la categoría elegida no existe en esta clase
  const L = listaCaptura(), lim = L.slice(0, S.capLim), g = $('#grid'); if (!g) return;
  filasGrid = []; prodGrid = lim;
  g.classList.add('cx'); g.style.setProperty('--cx-cols', cxCols()); g.style.setProperty('--cx-n', MK.length);
  S._nLista = L.length;
  let h = cxCab(L);
  if (!DET.lectura) detAparcar();      // 0.10.6: el detalle en línea sale de la grilla antes de repintarla (detReubicar lo vuelve a poner debajo de su fila) · 0.10.8: el de consulta vive en el Resumen
  k95Grupos(lim).forEach(([k, ps]) => {
    h += `<div class="k95-cat" data-cat="${esc(k)}">${cxSuma(k, ps, 'cat-r', 'Subtotal de ' + nombreCat(k) + ' en ' + monTxt() + ' a precio de lista')}<div class="k95-cps"${K95CAT[k] ? ' hidden' : ''}>`;
    ps.forEach(p => { h += cxProd(p); });
    h += '</div></div>';
  });
  if (!L.length) h += `<div class="vacio" role="row"><span role="cell">Ningún producto cumple ${S.q2.trim() ? 'la búsqueda «' + esc(S.q2.trim()) + '»' : 'estos filtros'}${S.dist !== 'TODOS' ? ' en ' + esc(S.dist) : ''}. <button type="button" class="ui-btn sec" data-limpiar="cap">Quitar filtros</button></span></div>`;
  else h += cxSuma('', lim, 'pie', 'Total de la lista en ' + monTxt() + ' a precio de lista');
  g.innerHTML = h;
  GEL.clear(); g.querySelectorAll('.pr').forEach(e => GEL.set(e.dataset.g, e)); K94SUC.clear();
  CEL.clear(); g.querySelectorAll('.cat-r').forEach(e => CEL.set(e.dataset.catr, e));
  if (!DET.lectura) detReubicar();      // 0.10.6: el detalle en línea vuelve debajo de su fila (o se cierra si la fila ya no está)
  cxTrasPintar();      // 0.10.13: la casilla activa y su franja vuelven a su fila; el aviso del mes nuevo se recuenta
  cxPintado++;
  pieGrid(); pintarResumenCap();
}
/* el total por código ya no es una columna (el total de la captura va en la fila Total y en el detalle): se deja para quien la llama */
function totFila() { }
/* subtotales por categoría y total, en dinero a precio de lista (el mismo cálculo de antes: casillas × precio de lista de cada código) */
function pieGrid() {
  const g = $('#grid'); if (!g || !g.classList.contains('cx')) return;
  const ms = MK.filter(m => { const e = estadoMes(m); return e === 'abierto' || e === 'curso'; }), cat = new Map(), tot = { _v: 0 };
  filasGrid.forEach(id => { const L = LINES[id]; if (!L) return; const { p, c } = L, pr = precioU(p, c); if (!pr) return; const k = catDe(p); if (!cat.has(k)) cat.set(k, { _v: 0 });
    const o = cat.get(k); ms.forEach(m => { const v = kamU(c, m) * pr; o[m] = (o[m] || 0) + v; tot[m] = (tot[m] || 0) + v; if (estadoMes(m) === 'abierto') { o._v += v; tot._v += v; } }); });
  const ec = new Map(), ecM = new Map(); let ecT = 0;      // estimado de los mismos meses (sin los meses sin forecast todavía), para comparar
  prodGrid.forEach(p => { if (sinEst(p)) return; const x = pv(p, algCmp(p)), k = catDe(p); ec.set(k, (ec.get(k) || 0) + x); ecT += x; if (!ecM.has(k)) ecM.set(k, []); ecM.get(k).push(p); });
  /* 0.10.8: el % dice contra qué meses compara (con un mes sin forecast todavía, p. ej. "· ene–abr"); el estimado de arriba es el de todos los meses */
  const poner = (e, o, est, ps) => {
    e.querySelectorAll('[data-cm]').forEach(x => { const m = x.dataset.cm, v = ms.includes(m) ? o[m] || 0 : null; const t = v == null ? '' : fC(v); if (x.textContent !== t) x.textContent = t; x.dataset.v = v == null ? '' : Math.round(v * 100) / 100; });
    const cv = e.querySelector('[data-cv]'); if (cv) { const t = fC(o._v); if (cv.textContent !== t) cv.textContent = t; cv.dataset.v = Math.round(o._v * 100) / 100; }
    const cd = e.querySelector('[data-cd]'); if (cd) { const c = cmpMeses(ps || []), h = est > 0 ? `<span title="${esc('Tu forecast contra el estimado de ' + c.largo + ' (' + fC(est) + ')')}">tú ${difHtml(o._v / est - 1)}${c.corto ? `<span class="cx-cmp"> · ${esc(c.corto)}</span>` : ''}</span>` : ''; if (cd.innerHTML !== h) cd.innerHTML = h; }
  };
  CEL.forEach((e, k) => poner(e, cat.get(k) || { _v: 0 }, ec.get(k) || 0, ecM.get(k)));
  const pie = g.querySelector('.cr.pie'); if (pie) poner(pie, tot, ecT, [...ecM.values()].flat());
}
/* refresco de UN producto mientras se escribe (app_9 › refrescarGrupo): solo dentro de su bloque */
function k94Refrescar(p) {
  const g = GEL.get(p.id); if (!g || !g.isConnected) return;
  const f = fac(p);
  g.querySelectorAll('[data-ga]').forEach(x => { const h = k95Avisos(p) || cxNa; if (x.innerHTML !== h) x.innerHTML = h; });
  g.querySelectorAll('[data-gao]').forEach(x => { const o = uxAvOtros(p); x.hidden = !o; x.firstElementChild.innerHTML = o; });
  if (!g.querySelector('[data-uxav]') && UXAV.ab[p.id]) { delete UXAV.ab[p.id]; uxAvGuardar(); g.classList.add('ux-avc'); }      // un aviso resuelto se cierra solo
  const ck = g.querySelector('.cx-ck'); if (ck) ck.classList.toggle('prog', k72Estado(p) === 'progreso');
  cxEstadosProd(p, false);      // 0.10.13: aviso, «vacío» y estado de cada casilla mientras escribes
  if (CX.foco && LINES[CX.foco.id] && LINES[CX.foco.id].p === p) cxAcciones();
}
/* 0.10.8 · tocar el pedido sugerido o el estimado de debajo de una casilla lo copia a ESE mes (el mismo camino que escribirlo: setKam, sin guardar
   hasta tocar Guardar). Solo mouse o toque (tabindex=-1: Tab sigue de casilla en casilla); con el teclado, el número se lee en la casilla
   (aria-describedby) y «Usar estimado» del detalle copia todos los meses */
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('#grid [data-cp]'); if (!b) return;
  const cel = b.closest('.c-m'), L = cel && LINES[cel.dataset.c]; if (!L) return;
  const { p, c } = L, m = cel.dataset.m, v = +b.dataset.v, bl = cxBloqueo(p, m);
  if (bl) { toast(bl); return; }
  const nom = b.classList.contains('igual') ? 'Pedido sugerido (= estimado)' : b.dataset.cp === 'sug' ? 'Pedido sugerido' : 'Estimado';      // 0.10.13: con deshacer
  const r = cxAplicar(`${nom} en ${ml(m)}`, [{ id: c.id, m, v }]);
  const i = cxInp(c.id, m); if (i) cxEnfocar(i);
  cxAnunciar(r.n ? `${nom} de ${ml(m)} en tu forecast: ${fN(v)} ${plural(presDe(c))} (sin guardar)` : `${ml(m)} ya tenía ese número`);
});
/* ganchos de BASE (app_9 › vista y refrescarResumen) */
function pintarCapturar() { if (S.abierto && DET.lectura) cerrar({ sinFoco: true }); cxCabecera(); pintarGrid(); if (S.abierto && detVisible()) pintarDetalle(PID[S.abierto]); }      // 0.10.8: el detalle de consulta del Resumen se cierra al venir a Capturar
function refrescarCapturar() {
  const todos = !K94SUC.size || K94SUC.has('*'), ps = todos ? prodGrid : prodGrid.filter(p => K94SUC.has(p.id)); K94SUC.clear();
  pieGrid(); ps.forEach(refrescarGrupo); pintarResumenCap();
}

/* ---------- encabezado fijo (#cap-h): buscador · Mostrar ▾ · estado del guardado · Siguiente pendiente ---------- */
const UX_K72L = { todos: '', pendiente: 'pendientes', progreso: 'en progreso', cerrado: 'listos' };
const UX_C2L = { todos: '', editados: 'que cambiaste', dif: 'lejos del estimado', aviso: 'con aviso', alerta: 'con alerta', invbajo: 'en riesgo de quiebre', invalto: 'con sobrestock o exceso', cae: 'con venta cayendo', nuevos: 'nuevos' };
function uxCapCab() {
  const t = $('#ux-mos-t'); if (!t) return;
  const oc = ocFilActivo() ? (S.ocFil === 'van' ? 'con pedido en ' : 'sin pedido en ') + ml(ocMes()) : '';
  const x = [UX_K72L[K72.filtro], UX_C2L[S.chip2], oc].filter(Boolean), cat = S.capCat ? nombreCat(S.capCat) : '', n = S._nLista != null ? ' (' + fN(S._nLista) + ')' : '';
  const largo = (x.length ? 'solo productos ' + x.join(' y ') : 'todos los productos') + (cat ? ' de ' + cat : '') + n, cel = matchMedia('(max-width:760px)').matches;
  t.textContent = cel ? (x.length || cat ? [x.join(' y '), cat].filter(Boolean).join(' · ') : 'todos') + n : largo; t.parentElement.title = 'Mostrar: ' + largo;
}
/* 0.10.6 · "Mostrar ▾" recibe lo de "Productos del mix" (Resumen): el resumen de la selección, la categoría, el orden, juntar los países de cada producto
   y el pedido sugerido de un mes (selector de mes, Todos / Con pedido / Sin pedido, su resumen y "Qué significa cada etiqueta"). Mismas cifras: ocCuenta,
   ocEst y OC_K de app_2a, alertas y precios de app_1. */
const CAP_ORD_T = [['valor', 'Más valor en el estimado'], ['tend', 'Mayor caída de venta'], ['dias', 'Más días de inventario'], ['dif', 'Más lejos del estimado']];
function capResHtml() {      // lo que decía la nota de "Productos del mix"
  const ps = P.filter(enDist), nAl = ps.filter(p => alertas(p).length).length, nSP = ps.filter(p => p.precioPz == null).length, nNu = ps.filter(p => p.esNuevo).length;
  return `${fN(ps.length)} productos · ${fN(nAl)} con alerta${nSP ? ' · ' + fN(nSP) + ' sin precio de lista' : ''}${nNu ? ' · ' + fN(nNu) + (nNu === 1 ? ' nuevo' : ' nuevos') : ''}`;
}
function capOrdHtml() {
  const cats = k95Grupos(P.filter(p => enDist(p) && p.cap.length)).map(([k, ps]) => [k, ps.length]), pal = palabraClase({ plural: true, min: true });
  return `<label class="cap-sel"><span>Categoría</span><select id="cap-cat"><option value="">Todas las categorías</option>${cats.map(([k, n]) => `<option value="${esc(k)}"${k === S.capCat ? ' selected' : ''}>${esc(nombreCat(k))} (${fN(n)})</option>`).join('')}</select></label>`
    + `<label class="cap-sel"><span>Ordenar</span><select id="cap-orden">${CAP_ORD_T.map(([k, t]) => `<option value="${k}"${k === (S.capOrden || 'valor') ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`
    + (S.dist === 'TODOS' && D.clases.length > 1 ? `<button type="button" class="chip" data-cap-juntar aria-pressed="${!!S.capJuntar}" title="${esc('Pone juntas las filas del mismo producto de todos tus ' + pal + ' (la suma está en el detalle del producto › Ver más)')}">Juntar los ${esc(pal)} de cada producto</button>` : '')
    + BI(`<span class="cap-bi">${esc(catFuenteTxt())}</span>`);
}
function capOcHtml() {      // = la barra "Pedido sugerido de: <mes>" de la lista del Resumen (ocBarra, 0.9.16-0.9.17)
  if (!ocHay()) return '';
  const m = ocMes(), ps = P.filter(enDist), n = ocCuenta(ps, m), fil = S.ocFil || 'todos', def = ocMesDef();
  const sel = `<label class="cap-sel"><span>Pedido sugerido de</span><select id="oc-mes">${ocMeses().map(x => `<option value="${esc(x)}"${x === m ? ' selected' : ''}>${esc(ml(x))}${x === MC ? ' · mes en curso' : ''}${x === def ? ' · próxima orden' : ''}</option>`).join('')}</select></label>`;
  if (ocTodoSin()) {
    const mo = ocEst(ps[0], m).por, igual = ps.every(p => ocEst(p, m).por === mo), nac = !ps.some(p => ocExpo(p.clase));
    return sel + (nac && ocSinInvCl(S.dist) ? `<p class="oc-res"><b>Sin pedido sugerido.</b> ${esc(ocSinInvTxt(S.dist))}.</p>`
      : `<p class="oc-res"><b>${esc(S.dist)} todavía no tiene pedido sugerido.</b> ${igual && mo ? esc(ocMayus(mo)) + '.' : 'Falta un dato para calcularlo: el detalle de cada producto dice cuál.'} Tu captura no cambia; el pedido se calcula solo cuando llegue ese dato.</p>`);
  }
  const sinCls = {}, invCls = {}; ps.forEach(p => { const k = ocEst(p, m).k; if (k === 'sin') sinCls[p.clase] = (sinCls[p.clase] || 0) + 1; if (k === 'sininv') invCls[p.clase] = (invCls[p.clase] || 0) + 1; });
  const porCl = o => S.dist === 'TODOS' && Object.keys(o).length > 1 ? ` (${D.clases.filter(c => o[c]).map(c => c + ' ' + fN(o[c])).join(', ')})` : '';
  const partes = [[n.alcanza, n.alcanza === 1 ? 'cubierto' : 'cubiertos'], [n.max, 'en sobrestock'], [n.espera, 'en espera'], [n.tarde, 'fuera de plazo'], [n.sin, 'sin datos' + porCl(sinCls)], [n.sininv, 'sin inventario' + (S.dist === 'TODOS' && Object.keys(invCls).length ? ` (${D.clases.filter(c => invCls[c]).map(c => Object.keys(invCls).length > 1 ? c + ' ' + fN(invCls[c]) : c).join(', ')})` : '')]].filter(x => x[0]).map(x => fN(x[0]) + ' ' + x[1]);
  const nac = !ps.some(p => ocExpo(p.clase)), clsOc = [...n.cls];
  const paises = S.dist === 'TODOS' && n.cls.size > 1 ? ` (${n.cls.size} ${!nac ? 'países' : clsOc.every(esTiendas) ? 'cadenas' : 'distribuidores'})` : '';
  const NAC_LEY = { max: 'sin pedido: sin pedir ya cierra el mes con más días de inventario que su máximo; pedir lo subiría más.', sin: 'falta un dato para calcular el pedido: el detalle del producto dice cuál.' };
  const ley = Object.entries(OC_K).filter(([k, x]) => nac ? !['espera', 'tarde'].includes(k) : !x.nac).map(([k, x]) => [x, nac && NAC_LEY[k] || x.ley]);
  const ti = nac ? ocTiendasTxt(clsOc.length ? clsOc : [...new Set(ps.map(p => p.clase))]) : '';
  return sel + `<div class="seg oc-fil" role="group" aria-label="${esc('Mostrar según el pedido sugerido de ' + ml(m))}">${[['todos', 'Todos', null], ['van', 'Con pedido', n.va], ['novan', 'Sin pedido', n.no]].map(([k, t, c]) => `<button type="button" data-ocfil="${k}" aria-pressed="${fil === k}">${t}${c != null ? `<span class="c">${fN(c)}</span>` : ''}</button>`).join('')}</div>`
    + `<p class="oc-res"><b>${n.va ? `${fN(n.va)} ${n.va === 1 ? 'producto' : 'productos'}` : 'Ningún producto'} con pedido en ${esc(ml(m))}${paises}</b>${n.va ? ` · ${esc(ocCj(n.cajas))} (${fN(n.pz)} pz)` : ''} · ${fN(n.no)} sin pedido${partes.length ? ': ' + esc(partes.join(', ')) : ''}.</p>`
    + (ti ? `<p class="small muted oc-tiendas">${esc(ti)}</p>` : '')
    + `<details class="ui-mas oc-ley"><summary>Qué significa cada etiqueta</summary><div class="ui-mas-b"><ul>${ley.map(([k, t]) => `<li><span class="oc-tag ${k.c}"><span class="oc-i" aria-hidden="true">${k.i}</span><span class="oc-t">${esc(k.lt || k.t)}</span></span> ${esc(t)}</li>`).join('')}</ul>`
    + (nac ? `<p class="small muted">Sale del cálculo del pedido sugerido con los días objetivo, mínimo y máximo de cada ${clsOc.length && clsOc.every(esTiendas) ? 'cadena' : 'cliente'}. Entrega local: cada mes se pide lo que falta, sin tránsito ni contenedor. Es una sugerencia: no bloquea tu captura.</p></div></details>`
      : `<p class="small muted">Sale del mismo cálculo del pedido sugerido y de la orden del país (días objetivo, mínimo y máximo, lead time, contenedor). Es una sugerencia: no bloquea tu captura.</p></div></details>`);
}
const capPoner = (el, h) => { if (!el || el.innerHTML === h) return; const f = document.activeElement, id = f && el.contains(f) ? f.id || null : null, ley = el.querySelector('.oc-ley'), lo = !!(ley && ley.open);
  el.innerHTML = h; const l2 = el.querySelector('.oc-ley'); if (l2 && lo) l2.open = true; if (id) { const x = document.getElementById(id); if (x) x.focus({ preventScroll: true }); } };      // repinta sin perder el foco ni lo abierto
/* dentro de "Mostrar ▾": conteos de cada filtro y, en "Avisos", abrir/cerrar todas las explicaciones e ir al primer posible error de unidades */
function uxCapConteos() {
  const q = S.q2.trim().toLowerCase(), om = ocFilActivo() ? ocMes() : null;
  const base = P.filter(p => enDist(p) && p.cap.length && (!q || p.txt.includes(q)) && k72Pasa(p) && (!S.capCat || catDe(p) === S.capCat) && (!om || pasaOc(p, om)));
  const nk = { todos: base.length }; Object.keys(UX_C2L).filter(k => k !== 'todos').forEach(k => { nk[k] = base.filter(p => pasaChip(p, k)).length; });
  Object.entries(nk).forEach(([k, n]) => { const e = document.querySelector(`[data-c2="${k}"]`); if (e) e.textContent = n; });
  const rs = $('#cap-mos-res'); if (rs) { const h = capResHtml(); if (rs.textContent !== h) rs.textContent = h; }
  capPoner($('#cap-ord'), capOrdHtml());
  { const oc = $('#cap-oc'), h = capOcHtml(); capPoner(oc, h); if (oc) { oc.hidden = !h; const l = $('#cap-oc-l'); if (l) l.hidden = !h; } }
  const elm = $('#ux-avs-m'); if (!elm) return;
  const nu = unidProdsKam().filter(p => unidPend(p).length).length;
  const h = (uxAvTodos() ? '<button type="button" class="lnk" data-uxav-todos="0" title="Deja solo el ícono en la columna Aviso">Cerrar todas las explicaciones</button>' : '<button type="button" class="lnk" data-uxav-todos="1" title="Abre, debajo de cada producto, el texto de sus avisos">Abrir todas las explicaciones</button>')
    + (nu ? `<button type="button" class="lnk" data-unid-ir-m>Ir al primer posible error de unidades (${fN(nu)})</button>` : '')
    + '<button type="button" class="lnk" data-ayuda="numeros">Qué significa cada ícono</button>';
  if (elm.innerHTML !== h) elm.innerHTML = h;
}
/* eventos del menú: categoría, orden, juntar, mes del pedido sugerido y Todos / Con pedido / Sin pedido. El mes también cambia la 4.ª tarjeta y la
   columna "Pedido sugerido" del Resumen (ocMes es uno solo, como antes) */
const capRepintar = foco => { S.capLim = CAP_LIM; pintarGrid(); uxCapCab(); if (foco) { const x = document.querySelector(foco); if (x) x.focus({ preventScroll: true }); } };
document.addEventListener('change', ev => {
  const id = ev.target.id;
  if (id === 'cap-cat') { S.capCat = ev.target.value; capRepintar('#cap-cat'); }
  if (id === 'cap-orden') { S.capOrden = ev.target.value; capRepintar('#cap-orden'); }
  if (id === 'oc-mes') { ocElegir(ev.target.value); capRepintar('#oc-mes'); }
});
document.addEventListener('click', ev => {
  const t = ev.target; if (!t.closest) return;
  if (t.closest('[data-cap-juntar]')) { S.capJuntar = !S.capJuntar; capRepintar('[data-cap-juntar]'); return; }
  const fb = t.closest('[data-ocfil]'); if (fb) { S.ocFil = fb.dataset.ocfil; capRepintar(`[data-ocfil="${fb.dataset.ocfil}"]`); }
});
/* lleva a Capturar con una categoría abierta (y a la vista). 0.10.8: el Resumen › "Por categoría" ya no la usa (despliega la categoría ahí mismo) */
function capIrCategoria(k) {
  if (S.capCat && S.capCat !== k) S.capCat = '';
  delete K95CAT[k]; try { localStorage.setItem(LS_K95, JSON.stringify(K95CAT)); } catch (e) { }
  vista('capturar');
  let w = [...document.querySelectorAll('#grid .k95-cat')].find(e => e.dataset.cat === k);
  if (!w) { S.q2 = ''; const q = $('#q2'); if (q) q.value = ''; S.chip2 = 'todos'; K72.filtro = 'todos'; S.ocFil = 'todos'; pintarEncabezado(); pintarGrid(); w = [...document.querySelectorAll('#grid .k95-cat')].find(e => e.dataset.cat === k); }
  if (!w) return;
  w.scrollIntoView({ block: 'start' });
  const b = w.querySelector('[data-k95cat]'); if (b) b.focus({ preventScroll: true });
}
/* el encabezado de antes tenía más cosas (gráfico, leyenda, enlaces de avisos, orden por país, "Tu forecast · estimado"): ya no están en la plantilla.
   "Marcar forecast como listo" (cierre del formulario completo, ciclos/<ciclo>) solo aparece cuando todos los productos están listos: así nunca
   abre el diálogo aparte de pendientes; la acción de cada producto es su casilla. */
function cxCabecera() {
  const v = $('#v-capturar'); if (v) { const n = k72Cuenta(k72Prods()), todo = n.total > 0 && n.cerrado >= n.total; v.classList.toggle('cx-todo-listo', todo); }
}
function pintarResumenCap() {
  cxCabecera();
  k72PintarAvance();      // 072-CIERRE (app_9): "Siguiente pendiente", filtros de estado, bloqueo de casillas de productos listos
  uxCapConteos();
}
/* alto del encabezado fijo: la fila de títulos de la grilla se pega justo debajo */
{ const ch = document.getElementById('cap-h'), vc = document.getElementById('v-capturar');
  if (ch && vc && typeof ResizeObserver !== 'undefined') new ResizeObserver(() => vc.style.setProperty('--cx-hh', (getComputedStyle(ch).position === 'sticky' ? ch.offsetHeight : 0) + 'px')).observe(ch); }

/* ---------- un solo camino al detalle: el clic en la fila (salvo casillas, la casilla de listo y los botones) → el detalle EN LÍNEA debajo de la
   fila (0.10.6, app_3 › detAlternar). Tocar otra vez la fila lo cierra. ---------- */
document.addEventListener('click', ev => {
  const t = ev.target; if (!t.closest || !t.closest('#grid') || t.closest('#det')) return;
  const b = t.closest('[data-cap-det]');
  if (b) { detAlternar(b.dataset.capDet, { fila: true }); return; }
  const fila = t.closest('.cr[data-gp]');
  if (!fila || t.closest('input,button,a,textarea,select,label,.c-m,.c-ck')) return;
  const s = window.getSelection && String(window.getSelection()); if (s && s.length > 1) return;      // seleccionar texto no abre el detalle
  const nb2 = fila.closest('.pr') && fila.closest('.pr').querySelector('[data-cap-det]'); if (nb2) nb2.focus({ preventScroll: true, focusVisible: false });      // el foco queda en el nombre (aria-expanded); 0.10.10: sin el recuadro azul (vino del mouse; con el teclado se sigue viendo)
  detAlternar(fila.dataset.gp, { fila: true });
});

/* ---------- datos de una casilla (los que traía el globo de la 094; 0.10.13: van en la franja de la fila, sin globo flotante) ---------- */
const R94S = { exceso: '✕', recortado: '▲', corto: '▼', coincide: '✓', sinPedido: '', espera: '⏸', tarde: '⚠' };
const r92Cod = (p, c) => c.cod === p.principal || (!p.cap.some(x => x.cod === p.principal) && c === p.cap[0]);
const k94SugTxt = (v, e) => `sug. ${fN1(v)}${e && R94S[e] ? ' ' + R94S[e] : ''}<span class="vh">${e ? ' · ' + esc(R92E[e][1]) : ''}</span>`;
/* filas [rótulo, html] con las mismas cifras de antes · ped: el pedido sugerido del mes (b: estado; tu: tu forecast contra el sugerido; por: el porqué)
   · unid: el aviso de unidades del mes */
function cxInfoCelda(id, m) {
  const { p, c } = LINES[id], u = c.pzPorU || 1, e = estadoMes(m), aa = addM(m, -12), pr = precioU(p, c), pc = c.cod === p.principal && c.pzPorU, un = plural(presDe(c)), cap = MK.includes(m);
  const v = cap ? kamU(c, m) : k82Valor(c, m), vg = vig(c, m), s = siU(p, c, aa), filas = [], fila = (k, x) => filas.push([k, x]);
  fila(cap ? 'Tu forecast' : m < MC ? 'Forecast registrado' : 'Forecast vigente', cap && cxVac(p, m) ? 'sin forecast todavía' : v == null ? '—' : fN(v) + ' ' + esc(un) + (u > 1 && v ? ' = ' + fN(v * u) + ' pz' : ''));
  const es = estCas(p, c, m); fila('Pronóstico estimado', es == null ? '—' : fN1(es));
  if (cap) fila('Forecast anterior', vg == null ? (CAL && (CAL.mesesSinFormulario || []).includes(m) ? 'sin formulario previo' : '—') : fN(vg));
  if (e === 'real') { if (pc) fila('Venta real', fN1((p.real[m] || 0) / u)); const s0 = siU(p, c, m); if (s0 != null) fila('Sell in', fN1(s0)); }
  if (e === 'curso') { const av = c.avanceU != null ? c.avanceU : (pc && p.avanceSellInPz && p.avanceSellInPz[m] != null ? p.avanceSellInPz[m] / u : null); if (av != null) fila('Facturado al ' + esc(fFecha(D.avanceHasta)), fN1(av)); }
  const ra = pc && p.real[aa] != null ? fN1(p.real[aa] / u) + ' venta' : '';
  if (ra || s != null) fila('Año pasado (' + esc(ml(aa)) + ')', [ra, s != null ? fN1(s) + ' sell in' : ''].filter(Boolean).join(' · '));
  if (c.u12 != null) fila('Sell in 12 meses', fN(c.u12) + ' ' + esc(un));
  if (pr != null && v) fila('Valor', fC(v * pr) + ` <small>(${fC2(pr)} c/u)</small>`);
  const f = r92(p) && r92Mes(p, m); let ped = null;
  if (f && r92Calc(f) && r92Cod(p, c)) {
    const es2 = r92EstadoVis(p, m), txt = r92Texto(p, m, true), i = txt.search(/T[úu] pusiste|Tu forecast oficial|Todavía no hay forecast tuyo/);
    ped = { e: es2, b: `Pedido sugerido ${fN1(f.sugeridoPz / u)}${es2 ? ' · ' + R92E[es2][1].toLowerCase() : ''}${f.enCurso ? ' · mes en curso, no se captura' : ''}.`, tu: i >= 0 ? txt.slice(i) : '', por: i >= 0 ? txt.slice(0, i).trim() : txt };
  }
  const a = cap && unidPend(p).find(x => x.m === m);
  return { filas, ped, unid: a ? textoUnid(p, [a]) : '' };
}
document.addEventListener('keydown', ev => {      // Alt+Enter en una casilla: ¿de dónde sale?
  const t = ev.target;
  if (ev.key === 'Enter' && ev.altKey && t.classList && t.classList.contains('inp') && t.closest('#grid')) { ev.preventDefault(); ev.stopImmediatePropagation(); abrirExp(EXP.cel({ c: t.dataset.line, m: t.dataset.mes })); }
});

/* ---------- 0.10.13 · captura por fila (propuesta B, elegida el 9-dic-2026) ----------
   Pedido de la usuaria sobre la 0.10.11: "La sección de dónde poner los datos se ve mal, no se notan los espacios, y me gusta la opción de poder
   reemplazar por el sugerido toda la fila o solo el último mes… busca la forma que sea más eficiente para el KAM". Eligió la B de dos propuestas.
   - Casillas: campo blanco con contorno suave (estilos_capturar.css). Estado: sin guardar (ámbar con raya), cambiada y guardada (raya azul), aviso
     «!» (cxAvisoCelda: el pedido de ese mes queda corto, en exceso o tarde, o posible error de unidades), vacío (mes sin formulario, cxVac).
   - Al entrar a una casilla, la fila se levanta y debajo se abre la FRANJA (#cx-franja, en el flujo: no tapa nada): usar el pedido sugerido o el
     estimado en toda la fila, solo el último mes, copiar el mes a la derecha, volver a mi formulario, el aviso del mes en palabras y los datos de la
     casilla (cxInfoCelda). Mientras el botón del mouse está abajo nada se mueve (si no, el clic cae en otra fila).
   - Deshacer / rehacer de todo lo que cambia en Capturar, también «Usar estimado» y «Volver a mi formulario» del detalle (cxAplicar). El botón va
     junto a Guardar (#cx-undo) y en el celular en la barra de abajo (#cx-movil: Deshacer · Siguiente pendiente · Guardar).
   - Teclado (capturando antes que app_9): Tab; Enter / Mayús+Enter; flechas (izquierda y derecha con el número elegido o en el borde); Esc deja la
     casilla como estaba; Ctrl+Z / Ctrl+Y; Ctrl+R copia a la derecha; Mayús+flechas o Mayús+clic eligen varias (Supr = 0, Ctrl+C copia, Ctrl+D copia
     hacia abajo); F6 lleva a las acciones de la franja (fuera del orden de Tab para no meter un paso por fila).
   - Pegar (Ctrl+V) un rango copiado de Excel: filas y columnas desde la casilla activa (o la esquina de lo elegido); un solo número llena lo elegido.
     Lee "1.234", "1,234", "6 000", "1.234,5" y "₡2 500"; redondea a entero como la casilla.
   - «Llenar <último mes> vacíos con el pedido sugerido…» (#cx-nuevo, arriba de la grilla): solo los productos de la lista con ese mes vacío y pedido
     sugerido > 0, en el código principal y en la unidad de su casilla; confirma en un <dialog> y se deshace de una vez.
   Todo escribe por setKam / quitarKam / kamFormulario (app_9): el mismo borrador y el mismo Guardar. */
const CX = { pila: [], rehacer: [], foco: null, ent: null, sel: null, mayus: false, ultimo: '', abajo: false, pend: false };
const cxVac = (p, m) => MSF.includes(m) && sinFcst(p, m);
const cxVacio = (p, m) => MSF.includes(m) ? sinFcst(p, m) : p.cap.every(c => kamU(c, m) === 0);
const cxUlt = () => MK[MK.length - 1];
const cxRango = ms => !ms.length ? '' : ms.length === 1 ? ml(ms[0]) : ml(ms[0]).replace(/ \d+$/, '') + '–' + ml(ms[ms.length - 1]);
const cxInp = (id, m) => document.querySelector(`#grid .inp[data-line="${CSS.escape(id)}"][data-mes="${m}"]`);
const cxEsInp = el => !!(el && el.classList && el.classList.contains('inp') && el.dataset.line && el.closest && el.closest('#grid') && !el.closest('#det'));
function cxBloqueo(p, m) {
  if (VENCIDO) return 'La captura ya cerró';
  if (k72Cerrado(p)) return 'El producto está listo: desmarca «Listo» para cambiarlo';
  if (k72SoloLectura()) return k72PorQue();
  if (!editable(m)) return 'Este mes no se captura';
  return '';
}
function cxAnunciar(t) {
  CX.ultimo = t;
  let v = document.getElementById('cx-vivo'); if (!v) { v = document.createElement('div'); v.id = 'cx-vivo'; v.className = 'vh'; v.setAttribute('role', 'status'); document.body.appendChild(v); }
  v.textContent = ''; requestAnimationFrame(() => { v.textContent = t; });
  cxUndoPintar();
}

/* ---------- escribir, deshacer, rehacer ---------- */
function cxFoto(id, m) { const L = LINES[id], l = local[id]; return { lv: l && l.meses && l.meses[m] != null ? l.meses[m] : undefined, q: !!(l && l.quitar && l.quitar[m]), v: kamU(L.c, m), vac: cxVac(L.p, m) }; }
function cxRestaurar(id, m, f) {
  const L = LINES[id]; if (!L || cxBloqueo(L.p, m)) return;
  if (f.lv !== undefined) { setKam(id, m, f.lv); return; }
  const l = local[id] = local[id] || {}; if (l.meses) delete l.meses[m];
  if (f.q) { l.quitar = l.quitar || {}; l.quitar[m] = true; } else if (l.quitar) delete l.quitar[m];
  localLimpio(id); k82Cambio();
  document.dispatchEvent(new CustomEvent('fcst:captura', { detail: { clase: L.p.clase, cod: L.c.cod, mes: m, id, valor: kamU(L.c, m) } }));
  if (kamU(L.c, m) !== f.v && !f.vac) setKam(id, m, f.v);      // se guardó en el medio: vuelve el número
}
function cxConfirmar() {      // lo escrito en la casilla activa pasa a la pila (una entrada por casilla)
  const e = CX.ent; if (!e || !LINES[e.id]) return;
  const d = cxFoto(e.id, e.m);
  if (d.v !== e.antes.v || d.vac !== e.antes.vac) { CX.pila.push({ nombre: 'Escribir en ' + ml(e.m), celdas: [{ id: e.id, m: e.m, antes: e.antes, desp: d }] }); CX.rehacer = []; }
  CX.ent = { id: e.id, m: e.m, antes: d };
}
/* cambios: [{ id, m, v }] o [{ id, m, form: true }] (vuelve a tu formulario). Devuelve { n, bloq } */
function cxAplicar(nombre, cambios) {
  cxConfirmar();
  const hechos = [], bloq = new Set();
  cambios.forEach(x => {
    const L = LINES[x.id]; if (!L) return; const b = cxBloqueo(L.p, x.m); if (b) { bloq.add(b); return; }
    const antes = cxFoto(x.id, x.m);
    if (x.form) kamFormulario(x.id, x.m);
    else { const v = Math.max(0, Math.round(+x.v || 0)); if (antes.v === v && !antes.vac) return; setKam(x.id, x.m, v); }
    const desp = cxFoto(x.id, x.m); if (desp.v === antes.v && desp.vac === antes.vac) return;
    hechos.push({ id: x.id, m: x.m, antes, desp });
  });
  if (hechos.length) { CX.pila.push({ nombre, celdas: hechos }); if (CX.pila.length > 200) CX.pila.shift(); CX.rehacer = []; }
  cxRefrescar(hechos);
  if (CX.ent && LINES[CX.ent.id]) CX.ent.antes = cxFoto(CX.ent.id, CX.ent.m);
  return { n: hechos.length, bloq: [...bloq] };
}
function cxDeshacer() {
  cxConfirmar();
  const a = CX.pila.pop(); if (!a) { cxAnunciar('No hay nada que deshacer'); return; }
  a.celdas.slice().reverse().forEach(h => cxRestaurar(h.id, h.m, h.antes));
  CX.rehacer.push(a); cxRefrescar(a.celdas); if (CX.ent && LINES[CX.ent.id]) CX.ent.antes = cxFoto(CX.ent.id, CX.ent.m);
  cxAnunciar(`Se deshizo: ${a.nombre}${a.celdas.length > 1 ? ` (${fN(a.celdas.length)} casillas)` : ''}`);
}
function cxRehacer() {
  cxConfirmar();
  const a = CX.rehacer.pop(); if (!a) { cxAnunciar('No hay nada que rehacer'); return; }
  a.celdas.forEach(h => cxRestaurar(h.id, h.m, h.desp));
  CX.pila.push(a); cxRefrescar(a.celdas); if (CX.ent && LINES[CX.ent.id]) CX.ent.antes = cxFoto(CX.ent.id, CX.ent.m);
  cxAnunciar(`Se rehízo: ${a.nombre}`);
}
function cxPilaLimpiar() { CX.pila = []; CX.rehacer = []; CX.ent = CX.foco ? { id: CX.foco.id, m: CX.foco.m, antes: cxFoto(CX.foco.id, CX.foco.m) } : null; CX.ultimo = ''; cxUndoPintar(); }

/* ---------- estado de cada casilla ---------- */
function cxAvisoCelda(p, c, m) {
  if (unidCelda(p, c, m)) return { n: 'bad', t: 'Posible error de unidades' };
  if (typeof r92 !== 'function' || !r92(p) || !r92Cod(p, c)) return null;
  const e = r92EstadoVis(p, m);
  return e === 'corto' || e === 'exceso' || e === 'tarde' ? { n: R92E[e][0] === 'bad' ? 'bad' : 'warn', t: R92E[e][1] } : null;
}
const cxDescTxt = (cls, vac, av) => [/k82-sg/.test(cls) ? 'cambiada sin guardar' : /\bed\b/.test(cls) ? 'cambiada y guardada' : '', vac ? 'mes nuevo, todavía vacío' : '', av ? 'aviso: ' + av.toLowerCase() : ''].filter(Boolean).join(' · ');
function cxDescribir(el) { const c = el.closest('.c-m'); if (!c) return; const t = cxDescTxt(el.className, c.classList.contains('cx-sinf'), c.dataset.avt); if (t) { if (el.getAttribute('aria-description') !== t) el.setAttribute('aria-description', t); } else el.removeAttribute('aria-description'); }
function cxMarcarVac(el, vac) { if (el.placeholder !== (vac ? 'vacío' : '')) el.placeholder = vac ? 'vacío' : ''; const c = el.closest('.c-m'); if (c) c.classList.toggle('cx-sinf', vac); }
function cxPintarInp(el, forzar) {
  const L = LINES[el.dataset.line]; if (!L) return;
  const m = el.dataset.mes, v = kamU(L.c, m), act = document.activeElement === el, vac = cxVac(L.p, m);
  if (!act || forzar) { const tx = vac ? '' : act ? String(Math.round(v)) : fCasilla(v); if (el.value !== tx) el.value = tx; if (act && !el.readOnly) el.select(); }
  el.classList.toggle('ed', editado(L.c, m)); el.classList.toggle('k82-sg', k82SinGuardar(L.c, m)); el.classList.toggle('unid-on', !!unidCelda(L.p, L.c, m));
  cxMarcarVac(el, vac);
}
function cxEstadosProd(p, forzar) {
  const g = GEL.get(p.id); if (!g || !g.isConnected) return;
  g.querySelectorAll('.c-m[data-c]').forEach(cel => {
    const L = LINES[cel.dataset.c]; if (!L) return;
    const el = cel.querySelector('.inp'); if (el) cxPintarInp(el, forzar);
    const a = cxAvisoCelda(p, L.c, cel.dataset.m);
    if (a) { if (cel.dataset.av !== a.n) cel.dataset.av = a.n; if (cel.dataset.avt !== a.t) cel.dataset.avt = a.t; } else if (cel.dataset.av) { delete cel.dataset.av; delete cel.dataset.avt; }
    if (el) cxDescribir(el);
  });
}
function cxRefrescar(hechos) {
  const ps = new Map(); hechos.forEach(h => { const L = LINES[h.id]; if (L) ps.set(L.p.id, L.p); });
  ps.forEach(p => { refrescarGrupo(p); cxEstadosProd(p, false); });
  hechos.forEach(h => { const el = cxInp(h.id, h.m); if (el && document.activeElement === el) cxPintarInp(el, true); });
  if (ps.size) { pieGrid(); refrescarResumen(); }
  cxAcciones();
}

/* ---------- casillas visibles en el orden de la grilla (líneas × meses) y selección de varias ---------- */
function cxLineas() {
  const orden = [], mapa = new Map();
  document.querySelectorAll('#grid .inp[data-line]').forEach(i => { if (i.closest('#det') || i.closest('[hidden]')) return; const id = i.dataset.line; if (!mapa.has(id)) { mapa.set(id, {}); orden.push(id); } mapa.get(id)[i.dataset.mes] = i; });
  return { orden, mapa };
}
function cxMover(el, dl, dm) {
  const { orden, mapa } = cxLineas(), i = orden.indexOf(el.dataset.line), mi = MK.indexOf(el.dataset.mes), ni = i + dl, nm = mi + dm;
  if (i < 0 || ni < 0 || ni >= orden.length || nm < 0 || nm >= MK.length) return null;
  return mapa.get(orden[ni])[MK[nm]] || null;
}
function cxEnfocar(x) { x.focus({ preventScroll: true }); x.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (!x.readOnly) x.select(); }
function cxSelRect() {
  const s = CX.sel; if (!s || !s.b) return null;
  const { orden, mapa } = cxLineas(), a = orden.indexOf(s.a[0]), b = orden.indexOf(s.b[0]), ma = MK.indexOf(s.a[1]), mb = MK.indexOf(s.b[1]);
  if (a < 0 || b < 0) return null;
  const r = { i0: Math.min(a, b), i1: Math.max(a, b), m0: Math.min(ma, mb), m1: Math.max(ma, mb), orden, mapa };
  r.n = (r.i1 - r.i0 + 1) * (r.m1 - r.m0 + 1); return r;
}
function cxSelPintar() {
  document.querySelectorAll('#grid .c-m.cx-sel').forEach(c => c.classList.remove('cx-sel'));
  const r = cxSelRect(); if (!r || r.n < 2) return;
  for (let i = r.i0; i <= r.i1; i++) for (let j = r.m0; j <= r.m1; j++) { const x = r.mapa.get(r.orden[i])[MK[j]]; if (x) x.closest('.c-m').classList.add('cx-sel'); }
}
const cxSelQuitar = () => { if (CX.sel) { CX.sel = null; cxSelPintar(); cxAcciones(); } };

/* ---------- la casilla activa: su fila y la franja ---------- */
function cxMarcarFoco() {
  document.querySelectorAll('#grid .cx-fila').forEach(e => e.classList.remove('cx-fila'));
  const f = CX.foco; if (!f || !f.el.isConnected) return;
  const row = f.el.closest('.cr'); if (row) row.classList.add('cx-fila');
}
document.addEventListener('focusin', ev => {
  const el = ev.target;
  if (cxEsInp(el)) {
    if (!CX.foco || CX.foco.el !== el) { cxConfirmar(); CX.foco = { id: el.dataset.line, m: el.dataset.mes, el }; CX.ent = { id: el.dataset.line, m: el.dataset.mes, antes: cxFoto(el.dataset.line, el.dataset.mes) }; }
    if (!CX.mayus) cxSelQuitar();
    cxMarcarFoco(); cxAcciones(); return;
  }
  if (el.closest && el.closest('#cx-franja, #cx-dlg, #cx-movil, #cx-undo, #cx-nuevo')) return;
  if (CX.foco) { cxConfirmar(); CX.foco = null; CX.ent = null; cxSelQuitar(); cxMarcarFoco(); cxAcciones(); }
});
document.addEventListener('input', ev => { if (CX.sel && cxEsInp(ev.target)) cxSelQuitar(); });
/* mientras el botón del mouse está abajo no se mueve nada (la franja se repinta al soltarlo); tocar la pista o un botón de la franja no le quita
   el foco a la casilla */
document.addEventListener('pointerdown', () => { CX.abajo = true; }, true);
const cxSoltar = () => { if (!CX.abajo) return; CX.abajo = false; if (CX.pend) { CX.pend = false; setTimeout(cxAcciones, 0); } };
document.addEventListener('pointerup', cxSoltar, true); document.addEventListener('pointercancel', cxSoltar, true);
document.addEventListener('click', () => { if (CX.abajo) cxSoltar(); }, true);
document.addEventListener('mousedown', ev => {
  const t = ev.target; if (!t.closest) return;
  if (t.closest('#cx-franja button, #cx-undo button, #grid [data-cp]')) { ev.preventDefault(); return; }
  const x = t.closest('#grid .c-m[data-c]'), i = x && x.querySelector('.inp');      // Mayús+clic: elige desde la casilla activa hasta esta
  if (i && ev.shiftKey && CX.foco) { ev.preventDefault(); if (!CX.sel) CX.sel = { a: [CX.foco.id, CX.foco.m], b: null }; CX.sel.b = [i.dataset.line, i.dataset.mes]; cxSelPintar(); cxAcciones(); }
  else if (x && CX.sel) cxSelQuitar();
}, true);

/* ---------- pegar desde Excel y copiar lo elegido ---------- */
function cxNumPegado(s) {
  s = String(s).replace(/[\s   ]/g, '').replace(/US\$|[₡$€]/g, '');
  if (s === '' || s === '-' || s === '—') return { vacio: true };
  if (/^-/.test(s)) return null;
  let x = s; const pc = x.lastIndexOf(','), pp = x.lastIndexOf('.');
  if (pc >= 0 && pp >= 0) { const dec = pc > pp ? ',' : '.'; x = x.split(dec === ',' ? '.' : ',').join('').replace(dec, '.'); }
  else if (pc >= 0 || pp >= 0) { const sep = pc >= 0 ? ',' : '.', pt = x.split(sep); x = pt.length > 2 || (pt.length === 2 && pt[1].length === 3) ? pt.join('') : pt.join('.'); }
  const n = Number(x); return isFinite(n) && n >= 0 ? Math.round(n) : null;
}
function cxPegar(t, txt) {
  const filas = String(txt).replace(/\r\n?/g, '\n').replace(/\n+$/, '').split('\n').map(r => r.split('\t'));
  const r = cxSelRect(), { orden } = r || cxLineas();
  let i0 = orden.indexOf(t.dataset.line), m0 = MK.indexOf(t.dataset.mes);
  if (r && r.n > 1) { i0 = r.i0; m0 = r.m0; }
  const cambios = []; let fuera = 0, malos = 0, ancho = 0;
  if (filas.length === 1 && filas[0].length === 1) {
    const n = cxNumPegado(filas[0][0]); if (n == null || n.vacio) { toast('Lo que pegaste no es un número'); cxAnunciar('Lo que pegaste no es un número'); return; }
    if (r && r.n > 1) { for (let i = r.i0; i <= r.i1; i++) for (let j = r.m0; j <= r.m1; j++) cambios.push({ id: orden[i], m: MK[j], v: n }); }
    else cambios.push({ id: t.dataset.line, m: t.dataset.mes, v: n });
    ancho = 1;
  } else filas.forEach((fila, di) => { ancho = Math.max(ancho, fila.length); fila.forEach((s, dj) => {
    const li = i0 + di, mi = m0 + dj; if (li >= orden.length || mi >= MK.length) { fuera++; return; }
    const n = cxNumPegado(s); if (n == null) { malos++; return; } if (n.vacio) return;
    cambios.push({ id: orden[li], m: MK[mi], v: n }); }); });
  const res = cxAplicar(cambios.length > 1 ? `Pegar ${filas.length} × ${ancho}` : `Pegar en ${ml(t.dataset.mes)}`, cambios);
  if (cambios.length > 1) { CX.sel = { a: [cambios[0].id, cambios[0].m], b: [cambios[cambios.length - 1].id, cambios[cambios.length - 1].m] }; cxSelPintar(); }
  const extra = [fuera ? `${fN(fuera)} quedaron fuera de la grilla` : '', malos ? `${fN(malos)} no eran números` : '', res.bloq[0] || ''].filter(Boolean).join(' · ');
  cxAnunciar(`Se ${res.n === 1 ? 'pegó 1 casilla' : 'pegaron ' + fN(res.n) + ' casillas'} (sin guardar)${extra ? ' · ' + extra : ''}`);
  if (extra) toast(extra);
}
document.addEventListener('paste', ev => {
  const t = ev.target; if (!cxEsInp(t)) return;
  ev.preventDefault(); ev.stopImmediatePropagation();
  if (t.readOnly) { const L = LINES[t.dataset.line]; toast(cxBloqueo(L.p, t.dataset.mes) || 'Esta casilla no se puede cambiar'); return; }
  cxPegar(t, (ev.clipboardData && ev.clipboardData.getData('text/plain')) || '');
}, true);
document.addEventListener('copy', ev => {
  const r = cxSelRect(); if (!r || r.n < 2 || !cxEsInp(ev.target)) return;
  const filas = [];
  for (let i = r.i0; i <= r.i1; i++) { const L = LINES[r.orden[i]], f = []; for (let j = r.m0; j <= r.m1; j++) f.push(String(Math.round(kamU(L.c, MK[j])))); filas.push(f.join('\t')); }
  ev.clipboardData.setData('text/plain', filas.join('\r\n')); ev.preventDefault();
  cxAnunciar(`Se copiaron ${fN(r.n)} casillas`);
}, true);

/* ---------- acciones de la fila (la línea de la casilla activa) ---------- */
function cxCopiarDerecha() {
  const f = CX.foco; if (!f) return;
  const r = cxSelRect(), cambios = [], desde = r && r.n > 1 ? MK[r.m0] : f.m;
  if (r && r.n > 1 && r.m1 > r.m0) { for (let i = r.i0; i <= r.i1; i++) { const id = r.orden[i], v = kamU(LINES[id].c, MK[r.m0]); for (let j = r.m0 + 1; j <= r.m1; j++) cambios.push({ id, m: MK[j], v }); } }
  else { const v = kamU(LINES[f.id].c, f.m); MK.slice(MK.indexOf(f.m) + 1).forEach(m => cambios.push({ id: f.id, m, v })); }
  if (!cambios.length) { cxAnunciar('Es el último mes: no hay meses a la derecha'); return; }
  const ms = [...new Set(cambios.map(c => c.m))], res = cxAplicar(`Copiar ${ml(desde)} a ${cxRango(ms)}`, cambios);
  cxAnunciar(res.n ? `Se copió ${ml(desde)} a ${cxRango(ms)} (sin guardar)` : (res.bloq[0] || 'Ya tenían ese número'));
}
function cxCopiarAbajo() {
  const r = cxSelRect(); if (!r || r.i1 <= r.i0) return false;
  const cambios = [];
  for (let j = r.m0; j <= r.m1; j++) { const v = kamU(LINES[r.orden[r.i0]].c, MK[j]); for (let i = r.i0 + 1; i <= r.i1; i++) cambios.push({ id: r.orden[i], m: MK[j], v }); }
  const res = cxAplicar('Copiar hacia abajo', cambios); cxAnunciar(`Se copió hacia abajo en ${fN(res.n)} casillas (sin guardar)`); return true;
}
function cxAccion(a) {
  if (a === 'deshacer') return cxDeshacer();
  if (a === 'rehacer') return cxRehacer();
  if (a === 'masiva') return cxMasivaAbrir();
  const f = CX.foco; if (!f || !LINES[f.id]) return;
  if (a === 'der') return cxCopiarDerecha();
  if (a === 'exp') { abrirExp(EXP.cel({ c: f.id, m: f.m })); return; }
  const { p, c } = LINES[f.id], ms = MK.filter(editable), ult = cxUlt(), bl = cxBloqueo(p, f.m);
  if (bl) { toast(bl); cxAnunciar(bl); return; }
  let cambios = [], nombre = '';
  const sin = [];
  if (a === 'sug' || a === 'est') {
    ms.forEach(m => { const v = a === 'sug' ? sugCas(p, c, m) : estCas(p, c, m); if (v == null) sin.push(m); else cambios.push({ id: f.id, m, v: Math.round(v) }); });
    nombre = a === 'sug' ? 'Pedido sugerido en toda la fila' : 'Estimado en toda la fila';
  } else if (a === 'ult') {
    const v = sugCas(p, c, ult); if (v == null) { cxAnunciar(`${ml(ult)} no tiene pedido sugerido en este código`); return; }
    cambios = [{ id: f.id, m: ult, v: Math.round(v) }]; nombre = `Pedido sugerido solo en ${ml(ult)}`;
  } else if (a === 'form') { cambios = ms.map(m => ({ id: f.id, m, form: true })); nombre = 'Volver a mi formulario'; }
  else return;
  const res = cxAplicar(nombre, cambios);
  cxAnunciar(res.n ? `${nombre}: ${fN(res.n)} ${res.n === 1 ? 'mes cambió' : 'meses cambiaron'} (sin guardar)${sin.length ? ' · ' + cxRango(sin) + ' sin ' + (a === 'sug' ? 'pedido sugerido' : 'estimado') + ': quedó como estaba' : ''}` : (res.bloq[0] || 'La fila ya tenía esos números'));
}
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-cx-a]'); if (!b) return;
  ev.preventDefault();
  if (b.getAttribute('aria-disabled') === 'true') { const t = b.dataset.porque || b.title || 'No se puede'; toast(t); cxAnunciar(t); return; }
  cxAccion(b.dataset.cxA);
});

/* ---------- teclado de la grilla (fase de captura: antes que app_9) ---------- */
const cxBotones = () => [...document.querySelectorAll('#cx-franja [role="toolbar"] button')];
document.addEventListener('keydown', ev => {
  const t = ev.target, key = ev.key, ctrl = ev.ctrlKey || ev.metaKey;
  if (ev.isComposing || S.vista !== 'capturar') return;
  /* F6: de la casilla a las acciones de su fila y de vuelta (Esc también vuelve) */
  const enBarra = t.closest && t.closest('#cx-franja [role="toolbar"]');
  if (key === 'F6' || (key === 'Escape' && enBarra)) {
    if (t.closest && t.closest('#cx-franja')) { ev.preventDefault(); if (CX.foco && CX.foco.el.isConnected) cxEnfocar(CX.foco.el); return; }
    const bs = cxBotones(); if (cxEsInp(t) && bs.length) { ev.preventDefault(); const b = bs.find(x => x.getAttribute('aria-disabled') !== 'true') || bs[0]; b.tabIndex = 0; b.focus(); return; }
  }
  if (enBarra && ['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(key)) {
    const bs = cxBotones(), i = bs.indexOf(t.closest('button')); if (i < 0) return; ev.preventDefault();
    const n = key === 'Home' ? 0 : key === 'End' ? bs.length - 1 : (i + (key === 'ArrowRight' ? 1 : -1) + bs.length) % bs.length;
    bs.forEach(b => { b.tabIndex = -1; }); bs[n].tabIndex = 0; bs[n].focus(); return;
  }
  const texto = t.matches && t.matches(':read-write') && !cxEsInp(t);
  if (ctrl && !ev.altKey && /^[zy]$/i.test(key) && !texto && (cxEsInp(t) || t === document.body || (t.closest && t.closest('#v-capturar')))) {
    ev.preventDefault(); ev.stopImmediatePropagation(); (/y/i.test(key) || ev.shiftKey) ? cxRehacer() : cxDeshacer(); return;
  }
  if (!cxEsInp(t)) return;
  if (ctrl && !ev.altKey && !ev.shiftKey && /^r$/i.test(key)) { ev.preventDefault(); ev.stopImmediatePropagation(); cxCopiarDerecha(); return; }
  if (ctrl && !ev.altKey && !ev.shiftKey && /^d$/i.test(key)) { if (cxCopiarAbajo()) { ev.preventDefault(); ev.stopImmediatePropagation(); } return; }
  if (key === 'Escape') {
    if (CX.sel) { ev.preventDefault(); ev.stopImmediatePropagation(); cxSelQuitar(); return; }
    const e = CX.ent; if (e && e.id === t.dataset.line && e.m === t.dataset.mes) { const d = cxFoto(e.id, e.m); if (d.v !== e.antes.v || d.vac !== e.antes.vac) { ev.preventDefault(); ev.stopImmediatePropagation(); cxRestaurar(e.id, e.m, e.antes); cxRefrescar([{ id: e.id, m: e.m }]); cxPintarInp(t, true); CX.ent.antes = cxFoto(e.id, e.m); cxAnunciar('Se dejó como estaba'); return; } }
    return;      // sin cambios: el Esc de siempre (cierra el detalle)
  }
  if (key === 'Delete' || key === 'Backspace') { const r = cxSelRect(); if (r && r.n > 1) { ev.preventDefault(); const cambios = []; for (let i = r.i0; i <= r.i1; i++) for (let j = r.m0; j <= r.m1; j++) cambios.push({ id: r.orden[i], m: MK[j], v: 0 }); const res = cxAplicar(`Poner en 0 ${fN(r.n)} casillas`, cambios); cxAnunciar(`Se pusieron en 0 ${fN(res.n)} casillas (sin guardar)`); return; } }
  if (key === 'Enter' && !ev.altKey && !ctrl) { ev.preventDefault(); ev.stopImmediatePropagation(); cxSelQuitar(); const x = cxMover(t, ev.shiftKey ? -1 : 1, 0); if (x) cxEnfocar(x); return; }
  const fl = { ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1] }[key];
  if (fl && !ev.altKey && !ctrl) {
    if (fl[1] && !ev.shiftKey) { const todo = t.selectionStart === 0 && t.selectionEnd === t.value.length, borde = fl[1] < 0 ? t.selectionStart === 0 && t.selectionEnd === 0 : t.selectionStart === t.value.length && t.selectionEnd === t.value.length; if (!todo && !borde) return; }
    const x = cxMover(t, fl[0], fl[1]); if (!x) return;      // sin vecina: el navegador hace lo suyo
    ev.preventDefault(); ev.stopImmediatePropagation();
    if (ev.shiftKey) { if (!CX.sel) CX.sel = { a: [t.dataset.line, t.dataset.mes], b: null }; CX.sel.b = [x.dataset.line, x.dataset.mes]; CX.mayus = true; cxEnfocar(x); CX.mayus = false; cxSelPintar(); cxAcciones(); return; }
    cxSelQuitar(); cxEnfocar(x);
  }
}, true);

/* ---------- «Llenar <último mes> vacíos con el pedido sugerido» (los productos de la lista) ---------- */
function cxMasivaDatos() {
  const m = cxUlt(), ps = prodGrid.slice(), llenar = [], listo = [], sinSug = [], ya = [];
  ps.forEach(p => {
    if (!cxVacio(p, m)) { ya.push(p); return; }
    if (cxBloqueo(p, m)) { listo.push(p); return; }
    const c = p.cap.find(x => sugCas(p, x, m) != null), v = c ? Math.round(sugCas(p, c, m)) : null;
    if (!(v > 0)) { sinSug.push(p); return; }
    llenar.push({ p, c, v });
  });
  return { m, ps, llenar, listo, sinSug, ya };
}
function cxMasivaAbrir() {
  cxConfirmar();
  const d = cxMasivaDatos(), dist = S.dist === 'TODOS' ? 'todos tus ' + palabraClase({ plural: true, min: true }) : S.dist;
  let dlg = document.getElementById('cx-dlg');
  if (!dlg) {
    dlg = document.createElement('dialog'); dlg.id = 'cx-dlg'; dlg.className = 'cx-dlg'; dlg.setAttribute('aria-labelledby', 'cx-dlg-t'); dlg.setAttribute('closedby', 'any'); document.body.appendChild(dlg);
    dlg.addEventListener('close', () => { const v = dlg.returnValue; dlg.returnValue = ''; if (v === 'si') cxMasivaHacer(); });
    if (!('closedBy' in HTMLDialogElement.prototype)) { let fuera = false; const out = e => { const r = dlg.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; }; dlg.addEventListener('pointerdown', e => { fuera = out(e); }); dlg.addEventListener('pointerup', e => { if (fuera && out(e)) dlg.close(); }); }
  }
  const mm = ml(d.m), ej = d.llenar.slice(0, 6), totPz = d.llenar.reduce((a, x) => a + x.v * (x.c.pzPorU || 1), 0), n = d.llenar.length;
  const no = [[d.sinSug.length, 'sin pedido sugerido en ' + mm + ' (el pedido es 0 o falta un dato): quedan vacíos'], [d.ya.length, 'ya tienen ' + mm + ': no se tocan'], [d.listo.length, 'están listos: no se tocan']].filter(x => x[0]).map(([k, t]) => `<li><b>${fN(k)}</b> ${esc(t)}</li>`).join('');
  dlg.innerHTML = !n
    ? `<h1 id="cx-dlg-t">No hay productos para llenar</h1><p>Ningún producto de la lista tiene ${esc(mm)} vacío con pedido sugerido.</p><ul class="cx-dlg-no">${no}</ul><form method="dialog" class="cx-dlg-b"><button class="btn pri" value="no" autofocus>Entendido</button></form>`
    : `<h1 id="cx-dlg-t">¿Llenar ${esc(mm)} con el pedido sugerido?</h1>
      <p class="cx-dlg-lead">Se pone el pedido sugerido de <b>${esc(mm)}</b> en <b>${fN(n)} ${n === 1 ? 'producto' : 'productos'}</b> de ${esc(dist)} que todavía no tienen tu forecast de ese mes (de ${fN(d.ps.length)} en la lista), cada uno en la unidad de su casilla. En total: ${fN(totPz)} pz.</p>
      <ul class="cx-dlg-ej">${ej.map(x => `<li><span>${esc(nombreProducto(x.p))}${S.dist === 'TODOS' ? ` <small>${esc(x.p.clase)}</small>` : ''}</span><b>${CX_GL.sug()}${fN(x.v)} ${esc(plural(presDe(x.c)))}</b></li>`).join('')}${n > ej.length ? `<li class="cx-dlg-mas">y ${fN(n - ej.length)} más</li>` : ''}</ul>
      ${no ? `<p class="cx-dlg-sub">No cambian:</p><ul class="cx-dlg-no">${no}</ul>` : ''}
      <p class="cx-dlg-nota">Queda <b>sin guardar</b>: revísalo y toca Guardar. Se deshace de una vez con «Deshacer» (Ctrl+Z).</p>
      <form method="dialog" class="cx-dlg-b"><button class="btn" value="no">Cancelar</button><button class="btn pri" value="si" autofocus>Llenar ${fN(n)} ${n === 1 ? 'producto' : 'productos'}</button></form>`;
  dlg.returnValue = ''; dlg.showModal();
}
function cxMasivaHacer() {
  const d = cxMasivaDatos(); if (!d.llenar.length) return;
  const res = cxAplicar(`Llenar ${ml(d.m)} con el pedido sugerido (${fN(d.llenar.length)} productos)`, d.llenar.map(x => ({ id: x.c.id, m: d.m, v: x.v })));
  cxAnunciar(`Se llenó ${ml(d.m)} en ${fN(res.n)} ${res.n === 1 ? 'producto' : 'productos'} con el pedido sugerido (sin guardar)`);
  if (CX.foco && CX.foco.el.isConnected) cxEnfocar(CX.foco.el);
}

/* ---------- pintar la franja, el aviso del mes nuevo, Deshacer y la barra del celular ---------- */
function cxPoner(el, h) {      // repinta sin perder el foco del teclado (F6 → botones)
  if (el._cxH === h) return;
  const a = document.activeElement, dentro = a && el.contains(a) ? a.dataset.cxA || a.dataset.cxMv : null;
  el.innerHTML = h; el._cxH = h;
  if (dentro) { const nb = el.querySelector(`[data-cx-a="${dentro}"], [data-cx-mv="${dentro}"]`); if (nb) { nb.tabIndex = 0; nb.focus(); } }
}
function cxBotonesFila(f) {
  const { p, c } = LINES[f.id], ult = cxUlt(), bl = cxBloqueo(p, f.m);
  const nS = MK.filter(x => sugCas(p, c, x) != null).length, nE = MK.filter(x => estCas(p, c, x) != null).length, sU = sugCas(p, c, ult), sig = MK.slice(MK.indexOf(f.m) + 1);
  const otro = p.cap.length > 1 && !r92Cod(p, c) ? ' (el pedido sugerido va en el código principal)' : '';
  return [
    { a: 'sug', gl: CX_GL.sug(), t: 'Pedido sugerido', largo: 'Usar el pedido sugerido en toda la fila', dis: bl || (!nS && 'Este código no tiene pedido sugerido' + otro) },
    { a: 'est', gl: CX_GL.est(), t: 'Estimado', largo: 'Usar el estimado en toda la fila', dis: bl || (!nE && 'Este código no tiene pronóstico estimado') },
    { a: 'ult', gl: CX_GL.sug(), t: `Solo ${ml(ult)}` + (sU != null ? ` · ${cxAbr(sU)}` : ''), largo: `Poner el pedido sugerido solo en ${ml(ult)}` + (sU != null ? ` (${fN(Math.round(sU))})` : ''), dis: bl || (sU == null && `${ml(ult)} no tiene pedido sugerido en este código` + otro) },
    { a: 'der', ic: '→', t: sig.length ? `Copiar ${ml(f.m).replace(/ \d+$/, '')} a ${cxRango(sig)}` : 'Copiar a la derecha', largo: sig.length ? `Copiar ${ml(f.m)} a ${cxRango(sig)} (Ctrl+R)` : 'Copiar a la derecha', kbd: 'Control+R', dis: bl || (!sig.length && 'Es el último mes: no hay meses a la derecha') },
    { a: 'form', ic: '↺', t: 'Volver a mi formulario', largo: 'Volver a los números de tu formulario en esta fila' + (MSF.length ? ' (' + fMeses(MSF) + ' sin formulario: vacío)' : ''), dis: bl },
  ];
}
const cxBtn = b => `<button type="button" class="cx-b" data-cx-a="${b.a}" tabindex="-1"${b.dis ? ` aria-disabled="true" data-porque="${esc(b.dis)}"` : ''}${b.kbd ? ` aria-keyshortcuts="${b.kbd}"` : ''} title="${esc(b.dis || b.largo)}">${b.gl ? `<span class="cx-gl">${b.gl}</span>` : `<span class="cx-ic" aria-hidden="true">${b.ic}</span>`}<span>${esc(b.t)}</span></button>`;
function cxAvisoHtml(f, inf) {
  const { p, c } = LINES[f.id], a = cxAvisoCelda(p, c, f.m), tp = inf.ped;
  const exp = `<button type="button" class="lnk cx-exp" data-cx-a="exp" tabindex="-1" aria-keyshortcuts="Alt+Enter">¿De dónde sale?<kbd>Alt+Enter</kbd></button>`;
  if (!tp && !a && !inf.unid) return `<div class="cx-fr-av cx-sin">${esc(ml(f.m))}: sin pedido sugerido calculado para este código. ${exp}</div>`;
  return `<div class="cx-fr-av${a ? ' av-' + a.n : ''}">${a ? `<span class="cx-avchip"><span aria-hidden="true">${a.n === 'bad' ? '⚠' : '!'}</span>${esc(a.t)}</span>` : ''}<span class="cx-avx">${inf.unid ? `<span class="cx-tu">${esc(inf.unid)}</span> ` : ''}${tp ? `<b>${esc(tp.b)}</b> ${tp.tu ? `<span class="cx-tu">${esc(tp.tu)}</span> ` : ''}<span class="cx-por">${esc(tp.por)}</span>` : ''}</span>${exp}</div>`;
}
function cxFranja() {
  const f = CX.foco, vieja = document.getElementById('cx-franja');
  if (!f || !LINES[f.id] || !f.el.isConnected) { if (vieja) vieja.remove(); document.querySelectorAll('#grid .pr.cx-abierta').forEach(x => x.classList.remove('cx-abierta')); return; }
  const { p, c } = LINES[f.id], row = f.el.closest('.cr'), pr = f.el.closest('.pr'), inf = cxInfoCelda(f.id, f.m);
  let fr = vieja; if (!fr) { fr = document.createElement('div'); fr.id = 'cx-franja'; fr.className = 'cx-franja'; fr.setAttribute('role', 'group'); }
  if (fr.previousElementSibling !== row) row.after(fr);
  document.querySelectorAll('#grid .pr.cx-abierta').forEach(x => { if (x !== pr) x.classList.remove('cx-abierta'); }); pr.classList.add('cx-abierta');
  fr.setAttribute('aria-label', 'Acciones y datos de ' + nombreProducto(p) + ' · ' + c.cod);
  const ps = MK.filter(m => k82SinGuardar(c, m)).length, bs = cxBotonesFila(f), r = cxSelRect();
  cxPoner(fr, `<div class="cx-fr-a" role="toolbar" aria-label="Acciones de la fila (F6)"><span class="cx-fr-t">Usar en toda la fila:</span>${cxBtn(bs[0])}${cxBtn(bs[1])}<span class="cx-sep" role="separator" aria-orientation="vertical"></span>${cxBtn(bs[2])}${cxBtn(bs[3])}${cxBtn(bs[4])}`
    + `<span class="cx-fr-est">${r && r.n > 1 ? `<span class="cx-fr-sel">${fN(r.n)} casillas elegidas · Ctrl+C copia · Ctrl+V pega · Supr pone 0 · Ctrl+R / Ctrl+D copian la primera</span>` : ps ? `<i class="cx-pt" aria-hidden="true"></i>${fN(ps)} ${ps === 1 ? 'mes sin guardar' : 'meses sin guardar'} en esta fila` : ''}<kbd>F6</kbd></span></div>`
    + cxAvisoHtml(f, inf)
    + `<div class="cx-fr-i"><b class="cx-fr-m">${esc(mll(f.m))} · ${esc(c.cod)}</b>${inf.filas.map(([n, v]) => `<span class="cx-d"><span>${esc(n)}</span> <b>${v}</b></span>`).join('')}</div>`);
}
function cxUndoPintar() {
  const cg = document.getElementById('cap-guardar'); if (!cg) return;
  let b = document.getElementById('cx-undo'); if (!b) { b = document.createElement('div'); b.id = 'cx-undo'; b.className = 'cx-undo'; cg.before(b); }
  const u = CX.pila[CX.pila.length - 1];
  b.hidden = !u && !CX.ultimo;
  cxPoner(b, `${CX.ultimo ? `<span class="cx-undo-t" title="${esc(CX.ultimo)}">${esc(CX.ultimo)}</span>` : ''}<button type="button" class="btn cx-b" data-cx-a="deshacer"${u ? '' : ' aria-disabled="true" data-porque="No hay nada que deshacer"'} aria-keyshortcuts="Control+Z" title="${esc(u ? 'Deshacer: ' + u.nombre + ' (Ctrl+Z)' : 'No hay nada que deshacer')}"><span aria-hidden="true">↶</span> Deshacer</button>`);
  cxMovil();
}
function cxMovil() {
  const v = document.getElementById('v-capturar'); if (!v) return;
  let b = document.getElementById('cx-movil'); if (!b) { b = document.createElement('div'); b.id = 'cx-movil'; b.className = 'cx-movil'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Guardar y avanzar'); v.appendChild(b); }
  const n = k82N(), u = CX.pila[CX.pila.length - 1];
  cxPoner(b, `<button type="button" class="btn cx-mv-u" data-cx-mv="deshacer"${u ? '' : ' disabled'} aria-label="Deshacer"><span aria-hidden="true">↶</span></button><button type="button" class="btn" data-cx-mv="sig">Siguiente pendiente</button><button type="button" class="btn pri" data-cx-mv="guardar"${n ? '' : ' disabled'}>${n ? `Guardar <span class="cx-mv-n">${fN(n)}</span>` : 'Guardado'}</button>`);
}
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-cx-mv]'); if (!b) return;
  const a = b.dataset.cxMv;
  if (a === 'deshacer') cxDeshacer();
  if (a === 'guardar') { cxConfirmar(); k82GuardarTodo(); }
  if (a === 'sig') { const s = document.querySelector('#k72-avance [data-k72-sig]'); if (s) s.click(); }
});
document.addEventListener('fcst:captura', () => { cancelAnimationFrame(CX.rafMv); CX.rafMv = requestAnimationFrame(cxMovil); });
function cxNuevoPintar() {
  const w = document.querySelector('#grid-box .cap-wrap'); if (!w) return;
  let x = document.getElementById('cx-nuevo'); if (!x) { x = document.createElement('div'); x.id = 'cx-nuevo'; x.className = 'cx-nuevo'; w.insertBefore(x, w.firstChild); }
  const d = cxMasivaDatos(), mm = ml(d.m), nv = d.ps.filter(p => cxVacio(p, d.m)).length, msf = MSF.includes(d.m);
  x.hidden = !d.ps.length || (!msf && !d.llenar.length);
  cxPoner(x, `<div class="cx-nv-t"><b>${msf ? 'Mes nuevo: ' : ''}${esc(mm)}</b> · ${nv ? `${fN(nv)} de ${fN(d.ps.length)} productos todavía sin forecast${msf ? ' (casillas «vacío»)' : ''}` : 'todos los productos ya tienen forecast'}${d.llenar.length ? `; ${fN(d.llenar.length)} tienen pedido sugerido` : ''}.</div>`
    + `<button type="button" class="btn cx-b" data-cx-a="masiva"${d.llenar.length ? '' : ` aria-disabled="true" data-porque="${esc('Ningún producto tiene ' + mm + ' vacío con pedido sugerido')}"`}><span class="cx-gl">${CX_GL.sug()}</span>Llenar ${esc(mm)} vacíos con el pedido sugerido…</button>`
    + `<span class="cx-eley" aria-hidden="true"><span><i class="cx-t sg"></i>sin guardar</span><span><i class="cx-t gd"></i>cambiado y guardado</span><span><i class="cx-t av"></i>aviso</span><span><span class="cx-gl">${CX_GL.sug()}${CX_GL.est()}</span>sugerido = estimado</span></span>`);
}
function cxAcciones() {
  if (CX.abajo) { CX.pend = true; return; }
  cancelAnimationFrame(CX.raf);
  CX.raf = requestAnimationFrame(() => { cxFranja(); cxUndoPintar(); cxNuevoPintar(); });
}
/* después de repintar la grilla (filtros, búsqueda, Guardar…): la casilla activa vuelve a su elemento nuevo */
function cxTrasPintar() {
  if (CX.foco && !CX.foco.el.isConnected) { const x = cxInp(CX.foco.id, CX.foco.m); if (x) CX.foco.el = x; else { CX.foco = null; CX.ent = null; } }
  CX.sel = null; cxMarcarFoco(); cxAcciones();
}

/* pruebas (solo en la demostración): conteos y cifras de la grilla para comparar contra la referencia */
try { if (/[?&]demo(&|=|$)/.test(location.search)) window.portalCapturar = { listaCaptura, venta3m, dias, algPz6, fac, kamU, MK, cxSug: p => { const e = typeof ocEst === 'function' ? ocEst(p, cxSugMes()) : null; return e && e.f ? { k: e.k, cj: e.f.sugeridoCajas, pz: e.f.sugeridoPz } : { k: e && e.k }; }, mes: cxSugMes, pintado: () => cxPintado, cx: { numPegado: cxNumPegado, masivaDatos: cxMasivaDatos, pila: () => CX.pila.length } }; } catch (e) { }

/* app_6_escena.js · ESCENA DEL CONTENEDOR 3D/2D (dueño: agente CONTENEDOR; especificación §5).
   Rediseño 8-dic: sacado de app_5_contenedor.js sin cambiar el comportamiento. nucleo3D() = empacar (plan de carga por paredes),
   escena3D (three.js), escena2D (canvas) y pintarVista (elige 3D o 2D). Es una declaración de función, sin dependencias del portal
   del KAM: app_1_base.js la llama en su línea 7 (window.iniciarPortal('nucleo3D') desde app_4_ordenes.js) y app_5_contenedor.js
   con const N3 = nucleo3D(). Va antes de app_5 en archivos_portal.json.
   0.10.4 (9-dic): una sola barra de controles (barraHtml + marcar), color por categoría o por producto (PAL_PROD, colorProducto) y una
   leyenda única en 2D y 3D que resalta las cajas de un producto (leyendaK81). Quien llama ya no pone botones de cámara ni leyenda propia. */
/* ======================================================================================================
   Núcleo 3D sin dependencias del portal del KAM (25-nov, módulo de órdenes de exportación): plan de carga por paredes y escena three.js.
   Es una declaración de función: existe antes de que se ejecute el resto del portal. El módulo de órdenes (app_4_ordenes.js, solo en la
   web) lo pide con window.iniciarPortal('nucleo3D') sin cargar los datos de un KAM; ver la primera línea de app_1_base.js.
   ops de escena3D: { btn: botón de animación, tip: caja del tooltip, tipHtml(it, cajasEnEste, contenedor) → HTML }.
   ====================================================================================================== */
function nucleo3D() {
  const MOV_REDUCIDO = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  let tres = null;
  async function cargarTres() {
    if (tres) return tres;
    const [THREE, oc] = await Promise.all([import('three'), import('three/addons/controls/OrbitControls.js')]);      // import map de la plantilla
    return (tres = { THREE, OrbitControls: oc.OrbitControls });
  }
/* 0.10.7 (9-dic-2026, pedido de la usuaria: "a la animación agrega los pallets, estima su espacio ocupado y agrega un porcentaje máximo de
   utilización del 95 %"): tarimas en el piso (una capa) y las cajas encima. La MISMA cuenta que fcst/tarimas.py (acomodo_piso, capacidad),
   en milímetros enteros: el motor y el dibujo dan las mismas tarimas por contenedor.
   acomodoPiso(L, W, a, b): carriles a lo largo (n1 con la tarima a lo largo + n2 de costado, n1·b + n2·a ≤ W) o hileras de costado
   (m1 de fondo a + m2 de fondo b ≤ L); la primera con más tarimas. pos = [{x0, z0, l, w}] (mm; x desde el fondo, z desde la pared lejana),
   en un orden de pintado válido (lo de atrás primero: si dos tarimas se solapan a lo largo, la de menor z; si se solapan a lo ancho, la de
   menor x), y entre las que se pueden, del fondo a la puerta (así también se cargan). */
function acomodoPiso(L, W, a, b) {
  L = Math.round(L); W = Math.round(W); a = Math.round(a); b = Math.round(b);
  if (!(L > 0 && W > 0 && a > 0 && b > 0)) return { n: 0, pos: [], texto: '' };
  const q = (x, y) => Math.floor(x / y);
  let f = null;
  for (let n2 = 0; n2 <= q(W, a); n2++) { const n1 = q(W - n2 * a, b), n = n1 * q(L, a) + n2 * q(L, b); if (!f || n > f.n) f = { n, fam: 'carriles', na: n1, nb: n2 }; }
  for (let m2 = 0; m2 <= q(L, b); m2++) { const m1 = q(L - m2 * b, a), n = m1 * q(W, b) + m2 * q(W, a); if (n > f.n) f = { n, fam: 'hileras', na: m1, nb: m2 }; }
  const ps = [];
  if (f.fam === 'carriles') {      // carriles a lo largo, centrados a lo ancho; cada uno desde el fondo
    let z = (W - (f.na * b + f.nb * a)) / 2;
    for (let i = 0; i < f.na; i++, z += b) for (let j = 0; j < q(L, a); j++) ps.push({ x0: j * a, z0: z, l: a, w: b });
    for (let i = 0; i < f.nb; i++, z += a) for (let j = 0; j < q(L, b); j++) ps.push({ x0: j * b, z0: z, l: b, w: a });
  } else {      // hileras de costado, desde el fondo; cada una centrada a lo ancho
    let x = 0;
    for (let i = 0; i < f.na; i++, x += a) { const k = q(W, b), z0 = (W - k * b) / 2; for (let j = 0; j < k; j++) ps.push({ x0: x, z0: z0 + j * b, l: a, w: b }); }
    for (let i = 0; i < f.nb; i++, x += b) { const k = q(W, a), z0 = (W - k * a) / 2; for (let j = 0; j < k; j++) ps.push({ x0: x, z0: z0 + j * a, l: b, w: a }); }
  }
  // orden de pintado (topológico) con preferencia del fondo a la puerta
  const n = ps.length, ant = ps.map(() => []), gr = new Int32Array(n), sol = (a0, a1, b0, b1) => a0 < b1 - 0.5 && b0 < a1 - 0.5;
  for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) {
    const A = ps[i], B = ps[j]; let d = 0;
    if (sol(A.x0, A.x0 + A.l, B.x0, B.x0 + B.l)) d = A.z0 < B.z0 ? 1 : -1;
    else if (sol(A.z0, A.z0 + A.w, B.z0, B.z0 + B.w)) d = A.x0 < B.x0 ? 1 : -1;
    if (d > 0) { ant[i].push(j); gr[j]++; } else if (d < 0) { ant[j].push(i); gr[i]++; }
  }
  const pos = [], listo = []; for (let i = 0; i < n; i++) if (!gr[i]) listo.push(i);
  while (listo.length) {
    listo.sort((i, j) => ps[i].x0 - ps[j].x0 || ps[i].z0 - ps[j].z0); const i = listo.shift(); pos.push(ps[i]);
    ant[i].forEach(j => { if (!--gr[j]) listo.push(j); });
  }
  const t = (c, k, s1, s2) => c ? `${c} ${c === 1 ? s1 : s2} de ${k}` : '';
  const texto = f.fam === 'carriles' ? [t(f.na, q(L, a), 'fila', 'filas') + (f.na ? ' a lo largo' : ''), t(f.nb, q(L, b), 'fila', 'filas') + (f.nb ? ' de costado' : '')].filter(Boolean).join(' + ')
    : [t(f.na, q(W, b), 'hilera', 'hileras') + (f.na ? ' a lo ancho' : ''), t(f.nb, q(W, a), 'hilera', 'hileras') + (f.nb ? ' giradas' : '')].filter(Boolean).join(' + ');
  return { n: f.n, pos, texto };
}
/* capacidad de cajas de un contenedor (m³), la misma cuenta del motor: mín(tarimas × largo × ancho × (alto − alto de la tarima), tope × volumen
   − tarimas). T = {largoM, anchoM, altoM, utilMax}; nTar = tarimas del libro (vacío = las que caben). Solo para datos que no traen m3Util. */
function capacidadK(k, T, nTar) {
  if (!T || !(T.utilMax > 0)) return null;
  const a = T.largoM * 1000, b = T.anchoM * 1000, h = T.altoM * 1000, aco = acomodoPiso(k.largo, k.ancho, a, b), n = nTar > 0 ? nTar : aco.n;
  const vol = k.largo * k.ancho * k.alto / 1e9, geo = n * a * b * Math.max(k.alto - h, 0) / 1e9, tope = T.utilMax * vol - n * a * b * h / 1e9;
  return { tarimas: n, tarimasQueCaben: aco.n, m3Geometria: geo, m3Tope: Math.max(tope, 0), m3Util: Math.max(Math.min(geo, tope), 0), manda: geo <= tope ? 'geometria' : 'utilizacion' };
}
/* 0.10.7: cajas sobre tarimas. cfg = { tarima: {largoM, anchoM, altoM, utilMax}, tarimas (las que se usan; vacío = las que caben), vMax (m³ de
   cajas por contenedor: los m³ útiles del motor, o los de la orden con la tolerancia, sin pasar el tope) }. Cada tarima se llena como antes se
   llenaba el contenedor (paredes → columnas → pilas, hasta el techo); se pasa a la siguiente tarima del fondo a la puerta; sin tarimas, con más
   peso que la carga máxima o con más m³ que vMax se abre otro contenedor. Cada caja lleva tar (su tarima) y pw (su pared dentro de la tarima). */
/* Cajas sin medidas reales (cubo de su m³ o tamaño estimado): sobre tarimas, el cubo casi nunca llena la tarima (cajas de 26 cm: 4 × 3 por
   capa en 1,20 × 1,00 m, 65 % de la tarima), y el dibujo dejaba fuera un tercio de una orden que por m³ sí entra. Se dibujan con el MISMO m³
   por caja y una forma que llena la tarima: largo = largo de la tarima ÷ nx, ancho = ancho ÷ nz y el alto que da el m³ (formaTarima: la menos
   alargada, con proporción hasta maxAsp, que mejor llena el alto). Es tan estimada como el cubo (it.aTarima: "su m³, acomodado a la tarima");
   las cajas con largo, ancho y alto de T_EMPAQUES no se tocan. */
function formaTarima(v, a, b, Hb, maxAsp) {      // v: mm³ de una caja; a × b: tarima (mm); Hb: alto libre sobre la tarima
  let best = null;
  for (let nx = 1; nx <= 12; nx++) for (let nz = 1; nz <= 12; nz++) {
    const l = a / nx, w = b / nz, h = v / (l * w); if (h > Hb || h < 40) continue;
    const asp = Math.max(l, w, h) / Math.min(l, w, h), resto = (Hb - Math.floor(Hb / h) * h) / Hb, sc = asp <= maxAsp ? [0, resto, asp] : [1, asp, resto];
    if (!best || sc[0] < best.sc[0] || (sc[0] === best.sc[0] && (sc[1] < best.sc[1] - 1e-9 || (Math.abs(sc[1] - best.sc[1]) < 1e-9 && sc[2] < best.sc[2])))) best = { l, w, h, sc };
  }
  return best;
}
const esEstimadaK = it => !!(it.cubo || it.estimada || it.medida === 'cubo' || it.medida === 'estimada');
/* prueba 4 acomodos (forma hasta 1,6 o 2 de proporción × ordenadas por alto o por huella) y se queda con el que usa menos contenedores y deja
   más cajas en el primero (unos milisegundos: 2.000–4.000 cajas por vez). Con cajas de medidas reales solo cambia el orden. */
/* 0.10.7b (9-dic, "que se note el espacio real disponible y los pallets disponibles"): el espacio de un contenedor, la MISMA cuenta que
   fcst/tarimas.py: todas las posiciones de tarima del tipo (las que caben o las de T_TARIMAS_CONTENEDOR) y el alto útil sobre cada una.
   El alto útil es el techo (alto − tarima), salvo que el tope de uso mande (53' DRY VAN): entonces es el alto que deja las cajas en el
   95 % del volumen con todas las tarimas = tope ÷ (tarimas × largo × ancho). Las cajas nunca pasan ese alto, así el dibujo y la cuenta coinciden. */
function espacioTarimas(k, cfg) {
  const T = cfg.tarima, a = T.largoM * 1000, b = T.anchoM * 1000, hT = T.altoM * 1000, Hb = k.alto - hT, aco = acomodoPiso(k.largo, k.ancho, a, b);
  const pos = aco.pos.slice(0, cfg.tarimas > 0 ? Math.min(cfg.tarimas, aco.pos.length) : aco.pos.length), nP = pos.length;
  const vol = k.largo * k.ancho * k.alto, tope = (T.utilMax > 0 ? T.utilMax : 1) * vol - nP * a * b * hT, geo = nP * a * b * Hb;
  const limita95 = nP > 0 && tope < geo * (1 - 1e-6), hUtil = limita95 ? Math.max(0, tope / (nP * a * b)) : Hb;
  return { a, b, hT, Hb, aco, pos, hUtil, limita95 };
}
function empacarTarimas(items, k, cfg) {
  const E = espacioTarimas(k, cfg), hay = items.some(esEstimadaK);
  let mejor = null;
  for (const mx of hay ? [1.6, 2] : [null]) for (const orden of ['alto', 'huella']) {
    const its = items.map(it => { if (mx == null || !esEstimadaK(it)) return it; const f = formaTarima(it.largo * it.ancho * it.alto, E.a, E.b, E.hUtil, mx); return f ? Object.assign({}, it, { largo: f.l, ancho: f.w, alto: f.h, aTarima: true }) : it; });
    its.sort(orden === 'alto' ? (x, y) => y.alto - x.alto || y.largo * y.ancho - x.largo * x.ancho : (x, y) => y.largo * y.ancho - x.largo * x.ancho || y.largo - x.largo || y.alto - x.alto);
    const r = empacarEnTarimas(its, k, cfg, E), sc = [r.conts.length, -(r.conts[0] ? r.conts[0].cajas.length : 0), r.noCaben.length];
    if (!mejor || sc[0] < mejor.sc[0] || (sc[0] === mejor.sc[0] && (sc[1] < mejor.sc[1] || (sc[1] === mejor.sc[1] && sc[2] < mejor.sc[2])))) mejor = { r, sc };
  }
  return mejor.r;
}
function empacarEnTarimas(items, k, cfg, E) {
  const L = k.largo, W = k.ancho, H = k.alto, Pm = k.pesoMax || Infinity, T = cfg.tarima, a = E.a, b = E.b, hT = E.hT, Hb = E.hUtil;      // 0.10.7b: hasta el alto útil
  const aco = E.aco, pos = E.pos;
  const Vmax = cfg.vMax > 0 ? cfg.vMax * 1e9 : Infinity, conts = [], noCaben = []; let pw = 0;
  const nuevo = () => ({ cajas: [], peso: 0, vol: 0, porItem: new Map(), ti: 0, est: [], usada: new Uint8Array(pos.length), tarimas: [] });
  let cur = nuevo();
  const cerrar = () => { if (cur.cajas.length) { cur.tarimas = pos.filter((p, i) => cur.usada[i]); delete cur.est; delete cur.usada; conts.push(cur); } cur = nuevo(); };
  const cabeEn = (it, p) => it.alto <= Hb && ((it.largo <= p.l && it.ancho <= p.w) || (it.ancho <= p.l && it.largo <= p.w));
  function enTarima(it, i) {
    const p = pos[i], h = it.alto, ori = [[it.largo, it.ancho], [it.ancho, it.largo]].filter(([l, w]) => l <= p.l && w <= p.w && h <= Hb);
    if (!ori.length) return false;
    const poner = (l, w, x0, z0, y0, pared) => {
      cur.cajas.push({ it, x: p.x0 + x0 + l / 2, y: hT + y0 + h / 2, z: -W / 2 + p.z0 + z0 + w / 2, l, w, h, tar: i, pw: pared });
      cur.peso += it.peso; cur.vol += l * w * h; cur.porItem.set(it, (cur.porItem.get(it) || 0) + 1); cur.usada[i] = 1;
    };
    const pa = cur.est[i];
    if (pa) {
      const col = pa.cols[pa.cols.length - 1];
      const o1 = ori.filter(([l, w]) => l <= pa.d && w <= col.w).sort((x, y) => y[1] - x[1])[0];      // 1) encima de la columna actual
      if (o1 && col.y + h <= Hb) { poner(o1[0], o1[1], pa.x0, col.z0, col.y, pa.pw); col.y += h; return true; }
      const o2 = ori.filter(([l, w]) => l <= pa.d && pa.z + w <= p.w).sort((x, y) => x[1] - y[1])[0];      // 2) columna nueva en la pared
      if (o2) { pa.cols.push({ z0: pa.z, w: o2[1], y: h }); poner(o2[0], o2[1], pa.x0, pa.z, 0, pa.pw); pa.z += o2[1]; return true; }
    }
    // 3) pared nueva en la tarima: la orientación que más llena lo que queda de la tarima con esta caja (si empatan, la pared más delgada)
    const x0 = pa ? pa.x0 + pa.d : 0, rl = p.l - x0, llena = ([l, w]) => (l <= rl ? Math.floor(rl / l) * l : 0) * Math.floor(p.w / w) * w;
    const o3 = ori.slice().sort((x, y) => llena(y) - llena(x) || x[0] - y[0])[0];
    if (x0 + o3[0] > p.l) return false;
    cur.est[i] = { x0, d: o3[0], z: o3[1], cols: [{ z0: 0, w: o3[1], y: h }], pw: ++pw };
    poner(o3[0], o3[1], x0, 0, 0, pw);
    return true;
  }
  function colocar(it) {
    if (!pos.some(p => cabeEn(it, p))) return false;
    if ((cur.peso + it.peso > Pm || cur.vol + it.largo * it.ancho * it.alto > Vmax) && cur.cajas.length) cerrar();
    for (;;) {
      while (cur.ti < pos.length && !enTarima(it, cur.ti)) cur.ti++;
      if (cur.ti < pos.length) return true;
      if (!cur.cajas.length) return false;
      cerrar();
    }
  }
  items.forEach(it => { for (let r = 0; r < it.cajas; r++) if (!colocar(it)) { noCaben.push(it); break; } });
  cerrar();
  return { conts, noCaben, vol: L * W * H, k, tarima: { l: a, w: b, h: hT, v: a * b * hT, n: pos.length, nCaben: aco.n, acomodo: aco.texto, utilMax: T.utilMax, largoM: T.largoM, anchoM: T.anchoM, altoM: T.altoM,
    pos, hUtil: E.hUtil, techo: E.Hb, limita95: E.limita95 } };      // 0.10.7b: todas las posiciones (con carga y libres) y el alto útil
}
/* uso de un contenedor del plan: tarimas usadas, % del volumen (cajas + tarimas) y el tope; null sin tarimas */
function usoCont(plan, cont) {
  const t = plan && plan.tarima; if (!t || !cont) return null;
  const nT = (cont.tarimas || []).length;
  return { tarimas: nT, de: t.n, libres: Math.max(0, t.n - nT), uso: (cont.vol + nT * t.v) / plan.vol, max: t.utilMax, m3Cajas: cont.vol / 1e9, m3Tarimas: nT * t.v / 1e9 };
}
/* plan de carga por paredes con columnas mixtas: una pared tiene la profundidad de su primera caja; dentro de la pared se arman columnas
   a lo ancho y cada columna se apila hasta la altura útil, mezclando productos si la caja cabe (más angosta y no más profunda que la pared).
   Las cajas solo giran sobre su base (nunca se acuestan). Se carga del fondo hacia la puerta; con más peso que la carga máxima se abre otro contenedor.
   0.10.7: con cfg.tarima van sobre tarimas (empacarTarimas). Sin tarimas (datos que todavía no las traen) queda como antes: cfg = fracción del
   volumen (número) o nada = todo el volumen. */
function empacar(items, k, cfg) {
  if (cfg && typeof cfg === 'object') { if (cfg.tarima && cfg.tarima.largoM > 0 && cfg.tarima.anchoM > 0 && cfg.tarima.altoM >= 0) return empacarTarimas(items, k, cfg); cfg = cfg.factor; }
  const factor = +cfg > 0 && +cfg <= 1.2 ? +cfg : null;
  const L = k.largo, W = k.ancho, H = k.alto, Pm = k.pesoMax || Infinity, conts = [], noCaben = [], Vutil = L * W * H * (factor || 1);
  const nuevo = () => ({ cajas: [], peso: 0, vol: 0, porItem: new Map(), pared: null, xFin: 0 });
  let cur = nuevo();
  const cerrar = () => { if (cur.cajas.length) conts.push(cur); cur = nuevo(); };
  const poner = (it, l, w, h, x0, z0, y0) => {
    cur.cajas.push({ it, x: x0 + l / 2, y: y0 + h / 2, z: -W / 2 + z0 + w / 2, l, w, h });
    cur.peso += it.peso; cur.vol += l * w * h; cur.porItem.set(it, (cur.porItem.get(it) || 0) + 1);
  };
  function colocar(it) {
    const h = it.alto, ori = [[it.largo, it.ancho], [it.ancho, it.largo]].filter(([l, w]) => l <= L && w <= W && h <= H);
    if (!ori.length) return false;
    if ((cur.peso + it.peso > Pm || cur.vol + it.largo * it.ancho * it.alto > Vutil) && cur.cajas.length) cerrar();
    const pa = cur.pared;
    if (pa) {
      const col = pa.cols[pa.cols.length - 1];
      // 1) encima de la columna actual
      const o1 = ori.filter(([l, w]) => l <= pa.d && w <= col.w).sort((a, b) => b[1] - a[1])[0];
      if (o1 && col.y + h <= H) { poner(it, o1[0], o1[1], h, pa.x0, col.z0, col.y); col.y += h; return true; }
      // 2) columna nueva en la misma pared
      const o2 = ori.filter(([l, w]) => l <= pa.d && pa.z + w <= W).sort((a, b) => a[1] - b[1])[0];
      if (o2) { pa.cols.push({ z0: pa.z, w: o2[1], y: h }); poner(it, o2[0], o2[1], h, pa.x0, pa.z, 0); pa.z += o2[1]; return true; }
    }
    // 3) pared nueva (la orientación más delgada en profundidad), o contenedor nuevo si no queda largo
    const x0 = pa ? pa.x0 + pa.d : 0, o3 = ori.slice().sort((a, b) => a[0] - b[0])[0];
    if (x0 + o3[0] > L) { cerrar(); return colocar(it); }
    cur.pared = { x0, d: o3[0], z: o3[1], cols: [{ z0: 0, w: o3[1], y: h }] };
    poner(it, o3[0], o3[1], h, x0, 0, 0); cur.xFin = x0 + o3[0];
    return true;
  }
  items.forEach(it => { for (let r = 0; r < it.cajas; r++) if (!colocar(it)) { noCaben.push(it); break; } });
  cerrar();
  return { conts, noCaben, vol: L * W * H, k };
}
/* rediseño 8-dic (§5, 03 DIAGNOSTICO 3D 2D/INFORME.md): escena 3D.
   · Un solo agendador de cuadros: nunca hay dos requestAnimationFrame pendientes (antes cada cuadro con la cámara en movimiento pedía
     otro dentro de cuadro() y se duplicaban: 6 fps al girar mientras se llenaba). Render a demanda.
   · Llenado pared por pared con duración fija (3,5 s): por cuadro solo se escriben y suben a la GPU las cajas en vuelo
     (instanceMatrix.addUpdateRange) y mesh.count crece; las que no empezaron no se dibujan.
   · Esfera de colisión con las posiciones finales (el hover funciona durante y después del llenado).
   · Zoom propio: deltaMode normalizado, exponencial (≈11 % por clic), Ctrl+rueda = pellizco, tope por evento, amortiguado por tiempo,
     hacia el cursor y con límites según el contenedor; la cámara nunca entra en la carga (tampoco al girar o pellizcar).
   · Cotas: líneas con flechas y texto en un SVG encima (--f-cota, halo), ocultas cuando quedan de canto. Tamaño del ResizeObserver. */
function paredesDe(cajas) {      // empacar() agrega las cajas en orden de carga: pared (x) → columna (z) → pila (y); 0.10.7: con tarimas, el grupo es la tarima
  const n = cajas.length, pared = new Int32Array(n), ini = [], conT = n > 0 && cajas[0].tar != null; let x0p = NaN;
  for (let i = 0; i < n; i++) { const b = cajas[i], x0 = conT ? b.tar : b.x - b.l / 2; if (!(Math.abs(x0 - x0p) < 0.5)) { ini.push(i); x0p = x0; } pared[i] = ini.length - 1; }
  return { pared, ini, M: ini.length, tarimas: conT };
}
const MADERA = { base: '#B98A57', tapa: '#D3AD7C', lado: '#A07246', frente: '#8E6239', borde: 'rgba(92,62,32,.55)',      // tarimas: un solo material, color madera
  libre: '#EADBC2', libreTapa: '#EFE3CF', libreLado: '#DCC8A6', libreBorde: 'rgba(150,115,70,.45)' };      // 0.10.7b: tarima libre (madera clara)
const ESPACIO_K = { linea: '#4E7489', relleno: '#8FB3C7', linea2D: 'rgba(78,116,137,.42)', relleno2D: 'rgba(143,179,199,.10)' };      // 0.10.7b: espacio útil sobre cada tarima
const LLENADO = { dur: 3500, vuelo: 420 };      // duración total fija del llenado (ms) y de cada caja en vuelo
function tiemposLlenado(n, par) {      // ms en que empieza cada caja (en orden de carga): una pared tras otra; dentro de la pared, columna y pila
  const t = new Float32Array(n), M = Math.max(1, par.M), gap = (LLENADO.dur - LLENADO.vuelo) / M;
  for (let w = 0; w < par.M; w++) { const a = par.ini[w], b = w + 1 < par.M ? par.ini[w + 1] : n, nw = b - a; for (let i = a; i < b; i++) t[i] = w * gap + (i - a) / nw * gap * 0.85; }
  return t;
}
function escena3D(T, el, plan, cont, ops) {
  const { THREE, OrbitControls } = T, k = plan.k, Lm = k.largo / 1000, Wm = k.ancho / 1000, Hm = k.alto / 1000, movil = matchMedia('(pointer: coarse)').matches;
  el.innerHTML = '';
  const renderer = new THREE.WebGLRenderer({ antialias: !movil, alpha: false, powerPreference: 'high-performance', preserveDrawingBuffer: false });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, movil ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  el.appendChild(renderer.domElement); renderer.domElement.setAttribute('aria-hidden', 'true');
  const scene = new THREE.Scene(); scene.background = new THREE.Color('#F4F7F9');
  const camera = new THREE.PerspectiveCamera(38, 1, 0.05, 200);
  scene.add(new THREE.HemisphereLight(0xffffff, 0xc9d1d8, 1.25));
  const sol = new THREE.DirectionalLight(0xffffff, 1.35); sol.position.set(Lm * 0.3, Hm * 4, Wm * 3); scene.add(sol);
  const g0 = new THREE.Group(); g0.position.set(-Lm / 2, 0, 0); scene.add(g0);       // x: 0 = fondo, Lm = puerta
  const piso = new THREE.Mesh(new THREE.BoxGeometry(Lm, 0.02, Wm), new THREE.MeshStandardMaterial({ color: '#B9C3CB', roughness: 0.9 })); piso.position.set(Lm / 2, -0.01, 0); g0.add(piso);
  const vidrio = new THREE.MeshBasicMaterial({ color: '#8FA1B0', transparent: true, opacity: 0.12, side: THREE.DoubleSide, depthWrite: false });
  [[Lm, Hm, 0.005, Lm / 2, Hm / 2, -Wm / 2], [0.005, Hm, Wm, 0, Hm / 2, 0]]      // solo la pared del fondo y la lateral lejana: lo demás deja ver la carga
    .forEach(([a, b, c, x, y, z]) => { const m = new THREE.Mesh(new THREE.BoxGeometry(a, b, c), vidrio); m.position.set(x, y, z); g0.add(m); });
  const aristas = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(Lm, Hm, Wm)), new THREE.LineBasicMaterial({ color: '#5D6A73' })); aristas.position.set(Lm / 2, Hm / 2, 0); g0.add(aristas);
  const pA = (k.puertaAncho || k.ancho) / 1000, pH = (k.puertaAlto || k.alto) / 1000;
  const marco = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(pA, pH)), new THREE.LineBasicMaterial({ color: '#0A78AE' })); marco.rotation.y = Math.PI / 2; marco.position.set(Lm + 0.005, pH / 2, 0); g0.add(marco);
  // ---- cotas: un SVG encima del canvas (3 cotas con flechas y líneas de referencia + la puerta) y 1 rótulo HTML para la caja elegida
  const NS = 'http://www.w3.org/2000/svg', f1 = v => v.toFixed(1);
  const capa = document.createElement('div'); capa.className = 'k81-rotulos'; capa.setAttribute('aria-hidden', 'true'); el.appendChild(capa);
  const svg = document.createElementNS(NS, 'svg'); svg.setAttribute('class', 'k81-cotas'); capa.appendChild(svg);
  const nodo = (tag, cls, padre) => { const e = document.createElementNS(NS, tag); if (cls) e.setAttribute('class', cls); padre.appendChild(e); return e; };
  const texto = (padre, nombre, valor, cls) => { const t = nodo('text', 'k81-ct' + (cls ? ' ' + cls : ''), padre); nodo('tspan', 'k81-cn', t).textContent = nombre.toUpperCase(); const v = nodo('tspan', 'k81-cv', t); v.setAttribute('dx', '6'); v.textContent = valor; return t; };
  const W3 = (x, y, z) => new THREE.Vector3(x - Lm / 2, y, z);
  const dC = 0.26, tp = 0.08, zC = Wm / 2 + dC, xC = Lm + dC, xA = -dC;
  const cotas = [
    { nombre: 'Largo', valor: m2K(Lm) + ' m', a: W3(0, 0, zC), b: W3(Lm, 0, zC), ext: [W3(0, 0, Wm / 2), W3(0, 0, zC + tp), W3(Lm, 0, Wm / 2), W3(Lm, 0, zC + tp)] },
    { nombre: 'Ancho', valor: m2K(Wm) + ' m', a: W3(xC, 0, Wm / 2), b: W3(xC, 0, -Wm / 2), ext: [W3(Lm, 0, Wm / 2), W3(xC + tp, 0, Wm / 2), W3(Lm, 0, -Wm / 2), W3(xC + tp, 0, -Wm / 2)] },
    { nombre: 'Alto', valor: m2K(Hm) + ' m', a: W3(xA, 0, Wm / 2), b: W3(xA, Hm, Wm / 2), ext: [W3(0, 0, Wm / 2), W3(xA - tp, 0, Wm / 2), W3(0, Hm, Wm / 2), W3(xA - tp, Hm, Wm / 2)] },
  ].map(c => { const g = nodo('g', 'k81-cota', svg);
    return Object.assign(c, { g, linea: nodo('path', 'k81-cl', g), flechas: nodo('path', 'k81-cf', g), txt: texto(g, c.nombre, c.valor), oculta: false,
      dir: c.b.clone().sub(c.a).normalize(), mid: c.a.clone().add(c.b).multiplyScalar(0.5), anchoTxt: c.nombre.length * 6.4 + 6 + c.valor.length * 7.3 }); });
  const gP = nodo('g', 'k81-cota', svg), tPuerta = texto(gP, 'Puerta', m2K(pA) + ' × ' + m2K(pH) + ' m', 'k81-ct-p'), pPuerta = W3(Lm + 0.1, Hm, -Wm / 2), wPuerta = 6 * 6.4 + 6 + (m2K(pA) + ' × ' + m2K(pH) + ' m').length * 7.3;
  const rCaja = document.createElement('span'); rCaja.className = 'k81-rot k81-rot-caja'; rCaja.hidden = true; capa.appendChild(rCaja);
  const pCaja = new THREE.Vector3(); let wCaja = 0;
  const marcoCaja = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1)), new THREE.LineBasicMaterial({ color: '#14232C' })); marcoCaja.visible = false; g0.add(marcoCaja);
  const Vp = new THREE.Vector3(), Pc = new THREE.Vector3(), Vv = new THREE.Vector3(), pa = {}, pb = {}, pe = {}, pf = {};
  let tamW = el.clientWidth || 600, tamH = el.clientHeight || 420;      // los da el ResizeObserver: rotular() no lee el layout
  const aPx = (v, o) => { Vp.copy(v).project(camera); o.x = (Vp.x + 1) / 2 * tamW; o.y = (1 - Vp.y) / 2 * tamH; o.z = Vp.z; return o; };
  function rotular() {      // proyecta ~20 puntos por cuadro (solo cuando se dibuja: render a demanda)
    for (const c of cotas) {
      Vv.subVectors(camera.position, c.mid).normalize();
      aPx(c.a, pa); aPx(c.b, pb);
      const dx = pb.x - pa.x, dy = pb.y - pa.y, len = Math.hypot(dx, dy);
      if (Math.abs(Vv.dot(c.dir)) > 0.966 || pa.z > 1 || pb.z > 1 || len < 44) { if (!c.oculta) { c.g.style.display = 'none'; c.oculta = true; } continue; }      // de canto (< 15°) o fuera
      if (c.oculta) { c.g.style.display = ''; c.oculta = false; }
      const ux = dx / len, uy = dy / len, nx = -uy * 2.6, ny = ux * 2.6, fa = 7;
      const mx = (pa.x + pb.x) / 2, my = (pa.y + pb.y) / 2, sobre = len >= c.anchoTxt + 34, h = sobre ? (c.anchoTxt + 12) / 2 : 0;
      let d = sobre ? `M${f1(pa.x)} ${f1(pa.y)}L${f1(mx - ux * h)} ${f1(my - uy * h)}M${f1(mx + ux * h)} ${f1(my + uy * h)}L${f1(pb.x)} ${f1(pb.y)}`      // la línea se corta donde va el texto
        : `M${f1(pa.x)} ${f1(pa.y)}L${f1(pb.x)} ${f1(pb.y)}`;
      for (let j = 0; j < c.ext.length; j += 2) { aPx(c.ext[j], pe); aPx(c.ext[j + 1], pf); d += `M${f1(pe.x)} ${f1(pe.y)}L${f1(pf.x)} ${f1(pf.y)}`; }
      c.linea.setAttribute('d', d);
      c.flechas.setAttribute('d', `M${f1(pa.x)} ${f1(pa.y)}l${f1(ux * fa + nx)} ${f1(uy * fa + ny)}l${f1(-2 * nx)} ${f1(-2 * ny)}ZM${f1(pb.x)} ${f1(pb.y)}l${f1(-ux * fa + nx)} ${f1(-uy * fa + ny)}l${f1(-2 * nx)} ${f1(-2 * ny)}Z`);
      if (sobre) { let ang = Math.atan2(dy, dx) * 180 / Math.PI; if (ang > 90) ang -= 180; else if (ang <= -90) ang += 180; c.txt.setAttribute('transform', `translate(${f1(mx)} ${f1(my)}) rotate(${ang.toFixed(1)})`); }
      else {      // no cabe sobre la línea: paralelo a ella, del lado de afuera
        aPx(c.ext[0], pe); aPx(c.ext[1], pf); let px = -uy, py = ux; if (px * (pf.x - pe.x) + py * (pf.y - pe.y) < 0) { px = -px; py = -py; }
        let ang = Math.atan2(dy, dx) * 180 / Math.PI; if (ang > 90) ang -= 180; else if (ang <= -90) ang += 180;
        c.txt.setAttribute('transform', `translate(${f1(mx + px * 12)} ${f1(my + py * 12)}) rotate(${ang.toFixed(1)})`);
      }
    }
    aPx(pPuerta, pa); const fueraP = pa.z > 1 || pa.x < 4 || pa.x + 8 + wPuerta > tamW - 4 || pa.y < 12 || pa.y > tamH;      // a la derecha de la puerta; si no entra completo, sin rótulo (nunca encima de la carga)
    gP.style.display = fueraP ? 'none' : ''; if (!fueraP) tPuerta.setAttribute('transform', `translate(${f1(pa.x + 8 + wPuerta / 2)} ${f1(pa.y)})`);
    if (sel >= 0) { aPx(pCaja, pa); if (!wCaja) wCaja = rCaja.offsetWidth || 120; rCaja.style.visibility = pa.z > 1 ? 'hidden' : '';
      rCaja.style.transform = `translate(${f1(Math.max(wCaja / 2 + 2, Math.min(tamW - wCaja / 2 - 2, pa.x)))}px,${f1(Math.max(11, Math.min(tamH - 11, pa.y)))}px) translate(-50%,-50%)`; }
  }
  let sel = -1, hoverEv = null;
  const perf = { cuadros: 0, msRender: 0, animCuadros: 0, animFps: null, rayos: 0, msRayo: 0, ultimo: -1, ruedas: 0 };
  // ---- cajas: una sola InstancedMesh con color por instancia; matrices escritas a mano (escala + traslación, sin rotación)
  const cajas = cont ? cont.cajas : [], n = cajas.length, hueco = 0.012, par = paredesDe(cajas), inicio = tiemposLlenado(n, par);
  const mesh = new THREE.InstancedMesh(new THREE.BoxGeometry(1, 1, 1), new THREE.MeshStandardMaterial({ roughness: 0.75, metalness: 0 }), Math.max(1, n));
  mesh.frustumCulled = false; g0.add(mesh);      // las cajas en vuelo salen de la esfera final: no se recorta la malla
  const im = mesh.instanceMatrix, A = im.array, col = new THREE.Color(), M4 = new THREE.Matrix4();
  const fx = new Float32Array(n), fy = new Float32Array(n), fz = new Float32Array(n);
  // 0.10.4: los dos juegos de colores (categoría y producto) se calculan UNA vez; cambiar de modo o resaltar solo reescribe instanceColor
  const colC = new Float32Array(n * 3), colP = new Float32Array(n * 3), kC = new Array(n), kP = new Array(n);
  const ponerCol = (dst, i, hex, v) => { col.set(hex); col.offsetHSL(0, 0, v); dst[i * 3] = col.r; dst[i * 3 + 1] = col.g; dst[i * 3 + 2] = col.b; };
  cajas.forEach((b, i) => { const o = i * 16; fx[i] = b.x / 1000; fy[i] = b.y / 1000; fz[i] = b.z / 1000;
    A.fill(0, o, o + 16); A[o] = b.l / 1000 - hueco; A[o + 5] = b.h / 1000 - hueco; A[o + 10] = b.w / 1000 - hueco; A[o + 15] = 1; A[o + 12] = fx[i]; A[o + 13] = fy[i]; A[o + 14] = fz[i];
    const v = ((i % 3) - 1) * 0.035; ponerCol(colC, i, b.it.color, v); ponerCol(colP, i, colorItem(b.it, 'prod'), v); kC[i] = claveItem(b.it, 'cat'); kP[i] = claveItem(b.it, 'prod'); });
  mesh.setColorAt(0, col);      // crea instanceColor (una sola vez); lo demás se escribe en su arreglo
  const fondoC = new THREE.Color('#F4F7F9'), ATENUA = 0.8;
  let modoC = modoColor(), hlK = null;
  function pintarColores() {      // n × 3 números en un arreglo que ya existe: sin geometrías ni materiales nuevos
    const dst = mesh.instanceColor.array, src = modoC === 'prod' ? colP : colC, ks = modoC === 'prod' ? kP : kC, fr = fondoC.r, fg = fondoC.g, fb = fondoC.b;
    if (hlK == null) dst.set(src);
    else for (let i = 0, o = 0; i < n; i++, o += 3) {
      if (ks[i] === hlK) { dst[o] = src[o]; dst[o + 1] = src[o + 1]; dst[o + 2] = src[o + 2]; }
      else { dst[o] = src[o] + (fr - src[o]) * ATENUA; dst[o + 1] = src[o + 1] + (fg - src[o + 1]) * ATENUA; dst[o + 2] = src[o + 2] + (fb - src[o + 2]) * ATENUA; }
    }
    mesh.instanceColor.needsUpdate = true;
  }
  if (n) pintarColores();
  mesh.count = n; if (n) { mesh.computeBoundingSphere(); mesh.computeBoundingBox(); }      // con las posiciones FINALES
  // ---- 0.10.7: tarimas con carga: UNA InstancedMesh con un solo material color madera, quietas desde el principio; no entran en el rayo del
  // hover (solo las cajas) y la losa queda 1 cm adentro de cada lado para que se vea dónde termina cada una.
  // 0.10.7b ("que se noten los pallets disponibles y el espacio real"): TODAS las posiciones del tipo. Libres = la misma losa en madera clara y
  // translúcida (otra InstancedMesh). Sobre cada tarima, su espacio útil (1,20 × 1,00 × alto útil: hasta el techo o hasta el tope del 95 %):
  // aristas finas en todas (UNA LineSegments con todas las aristas) y un relleno muy tenue solo en las libres (UNA InstancedMesh). El espacio es
  // transparente y se pinta después de las cajas, sin escribir profundidad: no tapa la carga; las aristas que quedan detrás de las cajas no se ven.
  const T3 = plan.tarima || null, tars = (cont && cont.tarimas) || [], nT = tars.length, hTm = ((T3 && T3.h) || 0) / 1000;
  const todas = (T3 && T3.pos) || tars, conCarga = new Set(tars), libres = todas.filter(t => !conCarga.has(t)), nL = libres.length, hU = ((T3 && T3.hUtil) || 0) / 1000;
  const cubo1 = new THREE.BoxGeometry(1, 1, 1);
  let mTar = null, mLib = null, mEsp = null, lEsp = null;
  const losas = (m, ts) => { ts.forEach((t, i) => { M4.makeScale(t.l / 1000 - 0.02, hTm - 0.004, t.w / 1000 - 0.02); M4.setPosition((t.x0 + t.l / 2) / 1000, hTm / 2, -Wm / 2 + (t.z0 + t.w / 2) / 1000); m.setMatrixAt(i, M4); }); m.instanceMatrix.needsUpdate = true; g0.add(m); };
  if (nT && hTm > 0) { mTar = new THREE.InstancedMesh(cubo1, new THREE.MeshStandardMaterial({ color: MADERA.base, roughness: 0.95, metalness: 0 }), nT); losas(mTar, tars); }
  if (nL && hTm > 0) { mLib = new THREE.InstancedMesh(cubo1, new THREE.MeshStandardMaterial({ color: MADERA.libre, roughness: 1, metalness: 0 }), nL); losas(mLib, libres); }
  if (todas.length && hU > 0) {
    const pe = new Float32Array(todas.length * 72), AR = [[0, 1], [1, 2], [2, 3], [3, 0], [4, 5], [5, 6], [6, 7], [7, 4], [0, 4], [1, 5], [2, 6], [3, 7]]; let o = 0;
    for (const t of todas) {
      const x0 = t.x0 / 1000 + 0.002, x1 = (t.x0 + t.l) / 1000 - 0.002, z0 = -Wm / 2 + t.z0 / 1000 + 0.002, z1 = -Wm / 2 + (t.z0 + t.w) / 1000 - 0.002, y0 = hTm, y1 = hTm + hU;
      const c = [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], [x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]];
      for (const [i, j] of AR) { pe.set(c[i], o); pe.set(c[j], o + 3); o += 6; }
    }
    const gE = new THREE.BufferGeometry(); gE.setAttribute('position', new THREE.BufferAttribute(pe, 3));
    lEsp = new THREE.LineSegments(gE, new THREE.LineBasicMaterial({ color: ESPACIO_K.linea, transparent: true, opacity: 0.4, depthWrite: false })); lEsp.renderOrder = 2; g0.add(lEsp);
    if (nL) {
      mEsp = new THREE.InstancedMesh(cubo1, new THREE.MeshBasicMaterial({ color: ESPACIO_K.relleno, transparent: true, opacity: 0.05, depthWrite: false }), nL);
      libres.forEach((t, i) => { M4.makeScale(t.l / 1000 - 0.004, hU, t.w / 1000 - 0.004); M4.setPosition((t.x0 + t.l / 2) / 1000, hTm + hU / 2, -Wm / 2 + (t.z0 + t.w / 2) / 1000); mEsp.setMatrixAt(i, M4); });
      mEsp.instanceMatrix.needsUpdate = true; mEsp.renderOrder = 3; g0.add(mEsp);
    }
  }
  const finalDe = i => { const o = i * 16; A[o + 12] = fx[i]; A[o + 13] = fy[i]; A[o + 14] = fz[i]; };
  // ---- cámara y controles (mouse y táctil); la rueda la maneja zoom() más abajo
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true; controls.dampingFactor = 0.12; controls.maxPolarAngle = Math.PI * 0.49;
  const vistas = { '34': [0.62, 0.5, 0.6], puerta: [1, 0.22, 0.0001], planta: [0.0001, 1, 0.0001] };
  const cajaW = new THREE.Box3(new THREE.Vector3(-Lm / 2, 0, -Wm / 2), new THREE.Vector3(Lm / 2, Hm, Wm / 2)), cajaM = cajaW.clone().expandByScalar(0.03);
  const limT = cajaW.clone().expandByScalar(1), suelo = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), Of = new THREE.Vector3(), Dd = new THREE.Vector3(), zP = new THREE.Vector3();
  const lim = { enc: 10, dMin: 2, dMax: 30 };
  let zObj = null;      // distancia objetivo del zoom (null = quieto)
  function salida(o, u) {      // t en que el rayo o + t·u sale del contenedor (slabs); -Infinity si no lo cruza
    let t0 = -Infinity, t1 = Infinity;
    for (const ax of ['x', 'y', 'z']) {
      const mn = cajaW.min[ax] - 0.03, mx = cajaW.max[ax] + 0.03;
      if (Math.abs(u[ax]) < 1e-9) { if (o[ax] < mn || o[ax] > mx) return -Infinity; continue; }
      const a = (mn - o[ax]) / u[ax], b = (mx - o[ax]) / u[ax]; t0 = Math.max(t0, Math.min(a, b)); t1 = Math.min(t1, Math.max(a, b));
    }
    return t1 >= t0 ? t1 : -Infinity;
  }
  const dMinAhora = () => { Of.subVectors(camera.position, controls.target).normalize(); const t = salida(controls.target, Of); return Math.max(lim.dMin, t > 0 ? t + 0.25 : 0); };
  const esq = []; for (const x of [-Lm / 2 - dC, Lm / 2 + dC]) for (const y of [0, Hm]) for (const z of [-Wm / 2, Wm / 2 + dC]) esq.push(new THREE.Vector3(x, y, z));
  const camF = new THREE.PerspectiveCamera(), tg0 = new THREE.Vector3(0, Hm * 0.3, 0), dirF = new THREE.Vector3();
  function encajar(v, asp) {      // distancia a la que el contenedor y sus cotas entran con margen en ESTA pantalla (bisección sobre sus esquinas proyectadas)
    dirF.set(...(vistas[v] || vistas['34'])).normalize(); camF.fov = camera.fov; camF.aspect = asp || camera.aspect; camF.near = camera.near; camF.far = camera.far; camF.updateProjectionMatrix();
    let lo = Math.max(Lm, Wm, Hm), hi = 400;
    for (let it = 0; it < 24; it++) {
      const dist = (lo + hi) / 2; camF.position.copy(tg0).addScaledVector(dirF, dist); camF.lookAt(tg0); camF.updateMatrixWorld();
      let m = 0; for (const p of esq) { Vp.copy(p).project(camF); m = Math.max(m, Math.abs(Vp.x), Math.abs(Vp.y)); }
      if (m > 0.86) lo = dist; else hi = dist;
    }
    return hi;
  }
  function limites() {      // según el contenedor y la pantalla: del encuadre 3/4 al detalle ≈ 13 clics; alejar ≈ 4
    lim.enc = encajar('34'); lim.dMin = Math.max(0.8, lim.enc * 0.25); lim.dMax = lim.enc * 1.6;
    controls.minDistance = lim.dMin; controls.maxDistance = lim.dMax;      // también para el pellizco táctil de OrbitControls
  }
  function limitar() {      // el centro de giro no se aleja de la carga y la cámara nunca queda dentro del contenedor
    const tg = controls.target; Dd.copy(tg); tg.clamp(limT.min, limT.max); Dd.sub(tg); if (Dd.lengthSq() > 0) camera.position.sub(Dd);
    if (cajaM.containsPoint(camera.position)) { Of.subVectors(camera.position, tg); const d = Of.length() || 1; Of.divideScalar(d); const t = salida(tg, Of); if (t > 0) { camera.position.copy(tg).addScaledVector(Of, t + 0.25); camera.lookAt(tg); zObj = null; } }
  }
  function zoomPaso(dt) {      // amortiguado por tiempo (independiente de los fps), escalando alrededor del punto bajo el cursor
    const tg = controls.target, d = camera.position.distanceTo(tg) || 1, nd = d + (zObj - d) * (1 - Math.exp(-dt / 90)), s = nd / d;
    camera.position.sub(zP).multiplyScalar(s).add(zP); tg.sub(zP).multiplyScalar(s).add(zP);
    if (Math.abs(zObj - nd) < 1e-3) zObj = null;
  }
  const ray = new THREE.Raycaster(), ptr = new THREE.Vector2(), tip = ops.tip || null;
  const aPtr = ev => { const r = renderer.domElement.getBoundingClientRect(); ptr.set(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1); ray.setFromCamera(ptr, camera); };
  function rueda(ev) {
    tocada = true;
    ev.preventDefault(); ev.stopPropagation();      // fase de captura en el contenedor: la rueda de OrbitControls no se usa
    let dy = ev.deltaY * (ev.deltaMode === 1 ? 33 : ev.deltaMode === 2 ? (tamH || 400) : 1);      // líneas (Firefox) y páginas → píxeles
    if (ev.ctrlKey) dy *= 2.5;      // pellizco del trackpad (Chrome/Edge lo mandan como Ctrl+rueda)
    dy = Math.max(-150, Math.min(150, dy)); if (!dy) return;
    perf.ruedas++;
    const d = camera.position.distanceTo(controls.target);
    zObj = Math.max(dMinAhora(), Math.min(lim.dMax, (zObj != null ? zObj : d) * Math.exp(dy * 0.0011)));      // 100 px = un clic ≈ 11 %
    if (dy < 0) { aPtr(ev); const r = ray.ray; if (!r.intersectBox(cajaW, zP) && !r.intersectPlane(suelo, zP)) zP.copy(controls.target); }      // acercar: hacia el cursor
    else zP.copy(controls.target);      // alejar: hacia atrás, sin mover el centro
    pedir(1);
  }
  // ---- un solo agendador: cuadro() es el único que pide cuadros y nunca hay dos pendientes
  let vivo = 0, raf = 0, enCuadro = false, tPrev = 0, anim = null;
  function cuadro(t) {
    raf = 0; enCuadro = true;
    try {
      const dt = tPrev ? Math.min(64, Math.max(1, t - tPrev)) : 16; tPrev = t;
      if (anim) { anim(t); perf.animCuadros++; }
      if (hoverEv) { const a0 = performance.now(), i = rayo(hoverEv); perf.rayos++; perf.msRayo += performance.now() - a0; perf.ultimo = i; hoverEv = null; if (i !== sel) seleccionar(i); }      // hover coalescido, un rayo por cuadro
      if (zObj != null) zoomPaso(dt);
      const mov = controls.update(); limitar();
      const a = performance.now(); renderer.render(scene, camera); rotular(); perf.msRender += performance.now() - a; perf.cuadros++;
      if (anim || mov || zObj != null || vivo > 0) { vivo = Math.max(0, vivo - 1); if (!document.hidden) raf = requestAnimationFrame(cuadro); }
      else tPrev = 0;
    } finally { enCuadro = false; }
  }
  const pedir = (frames = 2) => { vivo = Math.max(vivo, frames); if (!raf && !enCuadro && !document.hidden) raf = requestAnimationFrame(cuadro); };      // dentro de cuadro() solo marca
  const alOcultar = () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; tPrev = 0; } else pedir(2); };      // pestaña oculta = sin cuadros
  document.addEventListener('visibilitychange', alOcultar);
  function camara(v) {      // encuadra todo el contenedor según el campo de visión y el ancho de la pantalla
    const d0 = vistas[v] || vistas['34'], len = Math.hypot(...d0); limites();
    const dist = Math.min(lim.dMax, v === '34' || !vistas[v] ? lim.enc : encajar(v));
    zObj = null; vistaCam = v; tocada = false; controls.target.set(0, Hm * 0.3, 0);
    camera.position.set(d0[0] / len * dist, Hm * 0.3 + d0[1] / len * dist, d0[2] / len * dist); controls.update(); pedir();
  }
  controls.addEventListener('change', () => pedir(2));
  let vistaCam = '34', tocada = false;      // mientras nadie mueva la cámara, un cambio de tamaño vuelve a encuadrar (celular: el ancho se asienta después)
  controls.addEventListener('start', () => { tocada = true; });
  // ---- llenado: pared por pared, del fondo a la puerta; con movimiento reducido se muestra la carga final.
  // El botón lo omite mientras corre (control visible para detener el movimiento) y lo repite cuando termina.
  const btn = ops.btn || (el.closest('.c3-escena-box') || el.parentElement || el).querySelector('[data-k81rep]');      // 0.10.4: el de la barra
  function cargar(animar) {
    if (!n) { pedir(); return; }
    if (!animar || MOV_REDUCIDO()) { anim = null; for (let i = 0; i < n; i++) finalDe(i); mesh.count = n; im.clearUpdateRanges(); im.needsUpdate = true; etqRep(btn, false); pedir(); return; }
    for (let i = 0; i < n; i++) finalDe(i);
    const t0 = performance.now(), afuera = Lm + 1.2, V = LLENADO.vuelo; let iIni = 0, iFin = 0;
    mesh.count = 0; im.clearUpdateRanges(); im.needsUpdate = true;
    etqRep(btn, true);
    perf.animCuadros = 0; perf.animFps = null;
    anim = t => {
      const e = t - t0, lo = iIni;
      while (iFin < n && inicio[iFin] <= e) iFin++;
      while (iIni < iFin && inicio[iIni] + V <= e) { finalDe(iIni); iIni++; }      // terminó: queda en su lugar y no se vuelve a tocar
      for (let i = iIni; i < iFin; i++) {      // solo las cajas en vuelo: entran por la puerta y bajan un poco
        const u = (e - inicio[i]) / V, q = 1 - u, ee = 1 - q * q * q, o = i * 16;
        A[o + 12] = fx[i] + (afuera - fx[i]) * (1 - ee); A[o + 13] = fy[i] + 0.25 * (1 - ee); A[o + 14] = fz[i];
      }
      mesh.count = iFin;
      if (iFin > lo) { im.addUpdateRange(lo * 16, (iFin - lo) * 16); im.needsUpdate = true; }
      if (iIni >= n) { anim = null; perf.animFps = (perf.animCuadros + 1) / Math.max(0.001, e / 1000); etqRep(btn, false); }
    };
    pedir();
  }
  // ---- selección: tooltip con producto, presentación, cajas y piezas en este contenedor
  function rayo(ev) { aPtr(ev); const h = mesh.count ? ray.intersectObject(mesh)[0] : null; return h && h.instanceId != null ? h.instanceId : -1; }
  // la caja en hover o tocada se marca con un contorno y UN rótulo con sus medidas (L × A × H cm)
  function seleccionar(i) {
    sel = i;
    if (i < 0) { marcoCaja.visible = false; rCaja.hidden = true; return; }
    const b = cajas[i]; mesh.getMatrixAt(i, M4); Pc.setFromMatrixPosition(M4);
    marcoCaja.position.copy(Pc); marcoCaja.scale.set(b.l / 1000, b.h / 1000, b.w / 1000); marcoCaja.visible = true;
    pCaja.set(Pc.x - Lm / 2, Pc.y + b.h / 2000 + 0.06, Pc.z);
    rCaja.textContent = cmCajaK(b.it) + (tipoMedidaK(b.it) !== 'real' ? ' · ' + textoMedidaK(b.it) : '');
    rCaja.hidden = false; wCaja = 0;
  }
  function tocar(ev) {
    const i = rayo(ev); seleccionar(i); pedir(1);
    if (i < 0 || !tip) { if (tip) tip.hidden = true; return; }
    const it = cajas[i].it, nC = cont.porItem.get(it) || 0;
    tip.innerHTML = ops.tipHtml ? ops.tipHtml(it, nC, k) : ''; marcarTip(tip, colorItem(it, modoC));
    ponerTipK(tip, ev.clientX, ev.clientY);
  }
  const ac = new AbortController(), o = { signal: ac.signal };
  let abajo = null;
  el.addEventListener('wheel', rueda, { capture: true, passive: false, signal: ac.signal });
  renderer.domElement.addEventListener('pointerdown', ev => { abajo = [ev.clientX, ev.clientY]; }, o);
  renderer.domElement.addEventListener('pointerup', ev => { if (abajo && Math.hypot(ev.clientX - abajo[0], ev.clientY - abajo[1]) < 6) tocar(ev); abajo = null; }, o);
  renderer.domElement.addEventListener('pointermove', ev => { if (ev.pointerType !== 'mouse' || ev.buttons) return; hoverEv = ev; pedir(1); }, o);
  renderer.domElement.addEventListener('pointerleave', ev => { if (ev.pointerType !== 'mouse') return; hoverEv = null; if (sel >= 0) { seleccionar(-1); pedir(1); } }, o);
  /* 0.10.7b: en el celular el lienzo 3D tenía mucho vacío arriba y abajo (el contenedor es largo y el lienzo, alto). Se elige el alto con el que el
     contenedor y sus cotas, en la vista 3/4 encuadrada, ocupan la mayor parte del lienzo (entre 240 y 600 px; depende solo del ancho). */
  let altoPuesto = false;
  function altoIdeal(w) {
    let mejor = -1, hM = 0;
    for (let h = 240; h <= 600; h += 10) {
      const d = encajar('34', w / h); camF.position.copy(tg0).addScaledVector(dirF, d); camF.lookAt(tg0); camF.updateMatrixWorld();
      let x0 = 1, x1 = -1, y0 = 1, y1 = -1; for (const p of esq) { Vp.copy(p).project(camF); x0 = Math.min(x0, Vp.x); x1 = Math.max(x1, Vp.x); y0 = Math.min(y0, Vp.y); y1 = Math.max(y1, Vp.y); }
      const f = (x1 - x0) * (y1 - y0) / 4; if (f > mejor + 1e-3) { mejor = f; hM = h; }
    }
    return hM;
  }
  const ajustar = () => {
    const w0 = el.clientWidth || 600;
    if (w0 < 560) { const hi = altoIdeal(w0); if (hi && Math.abs((el.clientHeight || 0) - hi) > 4) { el.style.height = hi + 'px'; altoPuesto = true; } }
    const w = el.clientWidth || 600, h = el.clientHeight || 420; tamW = w; tamH = h; renderer.setSize(w, h, false); renderer.domElement.style.width = '100%'; renderer.domElement.style.height = '100%'; camera.aspect = w / h; camera.updateProjectionMatrix(); limites(); if (!tocada && vistaCam) camara(vistaCam); else pedir(); };
  const ro3 = new ResizeObserver(ajustar); ro3.observe(el);
  // 0.10.4: leyenda de la escena (también en 3D); al pasar por un renglón se atenúan las demás cajas (solo colores, sin recrear nada)
  const ley = leyendaK81(cont, k, key => { if (key === hlK) return; hlK = key; pintarColores(); pedir(1); }, plan.tarima); ley.pintar(modoC); el.after(ley.dom);
  ajustar(); camara('34'); cargar(true);
  return {
    camara, animando: () => !!anim, recargar: () => cargar(!anim), modo: '3d',
    color(c) { if (c !== 'cat' && c !== 'prod') return modoC; modoC = c; hlK = null; ley.pintar(c); if (n) pintarColores(); if (sel >= 0 && tip && !tip.hidden) tip.hidden = true; pedir(1); return modoC; },
    resaltar(key) { hlK = key == null ? null : key; if (n) pintarColores(); pedir(1); },
    claves: () => [...new Set(modoC === 'prod' ? kP : kC)],
    // al salir se libera todo: geometrías, materiales, buffers de instancias, el contexto WebGL, los rótulos y los oyentes
    destruir() { cancelAnimationFrame(raf); raf = 0; anim = null; document.removeEventListener('visibilitychange', alOcultar); ac.abort(); ro3.disconnect(); if (altoPuesto) el.style.height = ''; controls.dispose(); mesh.dispose(); [mTar, mLib, mEsp].forEach(m => { if (m) m.dispose(); }); scene.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) [].concat(x.material).forEach(m => m.dispose()); }); renderer.dispose(); renderer.forceContextLoss(); renderer.domElement.remove(); capa.remove(); ley.destruir(); },
    medir() { const i = renderer.info; return { cajas: n, paredes: par.M, tarimas: nT, libres: nL, altoUtil: hU, llamadas: i.render.calls, triangulos: i.render.triangles, geometrias: i.memory.geometries, texturas: i.memory.textures, cuadros: perf.cuadros, msRenderProm: perf.cuadros ? perf.msRender / perf.cuadros : null, fpsAnimacion: perf.animFps, rayos: perf.rayos, msRayoProm: perf.rayos ? perf.msRayo / perf.rayos : null, ultimoRayo: perf.ultimo,
      dist: camera.position.distanceTo(controls.target), dMin: lim.dMin, dMax: lim.dMax, encuadre: lim.enc, zoomEnCurso: zObj != null, ruedas: perf.ruedas, dibujadas: mesh.count, camDentro: cajaW.containsPoint(camera.position), colorModo: modoC, resaltado: hlK }; },
    medirGiro(ms = 3000) {      // solo para mediciones: gira la cámara alrededor de la carga y cuenta cuadros
      return new Promise(res => {
        const off0 = camera.position.clone().sub(controls.target), eje = new THREE.Vector3(0, 1, 0), t0 = performance.now(); let nC = 0, msR = 0;
        const paso = t => {
          camera.position.copy(controls.target).add(off0.clone().applyAxisAngle(eje, (t - t0) / ms * Math.PI * 2)); camera.lookAt(controls.target);
          const a = performance.now(); renderer.render(scene, camera); rotular(); msR += performance.now() - a; nC++;
          if (t - t0 < ms) requestAnimationFrame(paso); else res({ fps: nC / ((t - t0) / 1000), msRenderProm: msR / nC, cuadros: nC });
        };
        requestAnimationFrame(paso);
      });
    },
  };
}
/* ------------------------------------------------------------------------------------------------------------------------------
   081-CONT · vista 3D o 2D, medidas en pantalla y regla de medidas de la caja. Todo vive dentro del núcleo (sin funciones del portal
   del KAM): el módulo de órdenes lo usa igual. Estrategia de rendimiento (INFORME_081_CONTENEDOR.md):
   · three.js solo se descarga al elegir 3D (import() dinámico de cargarTres); en 2D no se pide nada a la red.
   · 3D: una InstancedMesh con color por instancia (1 llamada de dibujo para todas las cajas), render a demanda, sin cuadros con la
     pestaña oculta, hover con un rayo por cuadro, 5 rótulos HTML como máximo y destruir() libera geometrías, buffers y el contexto WebGL.
   · 2D: <canvas> (no SVG): un contenedor lleno trae 2.000–3.500 cajas por vista; en SVG serían miles de nodos en el DOM. Se dibuja
     UNA vez por cambio (filtro, contenedor o ancho); el resaltado del mouse va en un segundo canvas encima y no redibuja la carga.
   ------------------------------------------------------------------------------------------------------------------------------ */
const K81 = { clave: 'k81-vista-contenedor', webgl: null, sesion: null, ms2D: null };
const nfK = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }), nfK1 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nfK2 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 2, maximumFractionDigits: 2 }), nfK3 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 3, maximumFractionDigits: 3 });
const escK = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const pctK = v => nfK.format(v * 100) + ' %';
function m2K(v) { return nfK2.format(v); }
/* regla única de medidas (3D, 2D, tooltip y leyenda): largo × ancho × alto de T_EMPAQUES si vienen las tres; si no, el cubo del m³
   por caja, rotulado "medida estimada (cubo de m³)". Los dos módulos marcan el ítem: órdenes con it.medida, KAM con it.cubo/estimada. */
const tipoMedidaK = it => it.aTarima ? (it.estimada || it.medida === 'estimada' ? 'estimadaTarima' : 'tarima') : it.medida || (it.ejemplo ? 'ejemplo' : it.cubo ? 'cubo' : it.estimada ? 'estimada' : 'real');      // 0.10.7: aTarima
const TXT_MEDIDA_K = { real: '', cubo: 'medida estimada (cubo de m³)', estimada: 'sin medidas ni m³: tamaño estimado', ejemplo: 'medida de ejemplo',
  tarima: 'medida estimada: su m³, acomodado a la tarima', estimadaTarima: 'sin medidas ni m³: tamaño estimado, acomodado a la tarima' };
const textoMedidaK = it => TXT_MEDIDA_K[tipoMedidaK(it)] || '';
const cmCajaK = it => `${nfK.format(it.largo / 10)} × ${nfK.format(it.ancho / 10)} × ${nfK.format(it.alto / 10)} cm`;
function lineasCaja(it, nC) {      // líneas comunes del tooltip: medidas, m³, cajas y piezas
  const m3 = it.largo * it.ancho * it.alto / 1e9, tm = textoMedidaK(it);
  return `<span>Caja ${cmCajaK(it)}${tm ? ` · <i>${escK(tm)}</i>` : ''}</span><span>${nfK3.format(m3)} m³ por caja · ${nfK1.format(m3 * nC)} m³ en este contenedor</span>`
    + `<span>${nfK.format(nC)} cajas en este contenedor${it.pzCaja ? ' · ' + nfK.format(nC * it.pzCaja) + ' pz' : ''} · ${nfK.format(it.cajas)} cajas en total</span>`;
}
function notaLeyenda(cont) {      // la leyenda dice qué medidas son estimadas
  if (!cont) return '';
  const its = [...cont.porItem.keys()], tm = it => tipoMedidaK(it), deM3 = its.filter(it => tm(it) === 'cubo' || tm(it) === 'tarima').length, otras = its.filter(it => !['real', 'cubo', 'tarima'].includes(tm(it))).length;
  const que = its.some(it => it.aTarima) ? 'medida estimada (su m³, acomodado a la tarima)' : 'medida estimada (cubo de m³)';      // 0.10.7
  if (!deM3 && !otras) return `<span class="k81-ley-est">Medidas de caja reales (T_EMPAQUES)</span>`;
  return `<span class="k81-ley-est"><i class="k81-sw-est" aria-hidden="true"></i>${deM3 ? (deM3 === its.length ? 'Todas las cajas: ' + que : `${nfK.format(deM3)} de ${nfK.format(its.length)} productos: ${que}`) : ''}${deM3 && otras ? ' · ' : ''}${otras ? `${nfK.format(otras)} con tamaño estimado (sin medidas ni m³)` : ''}</span>`;
}
function hayWebGL() {
  if (K81.webgl != null) return K81.webgl;
  try { const c = document.createElement('canvas'), g = c.getContext('webgl2') || c.getContext('webgl'); K81.webgl = !!g; const x = g && g.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); }
  catch (e) { K81.webgl = false; }
  return K81.webgl;
}
const esCelular = () => !!(window.matchMedia && matchMedia('(max-width: 760px)').matches);
function modo(v) {      // sin argumento: el modo pedido (lo elegido antes; si nunca se eligió, 2D en celular y 3D en escritorio)
  if (v === '2d' || v === '3d') { K81.sesion = v; try { localStorage.setItem(K81.clave, v); } catch (e) { /* sin almacenamiento: vale para esta visita */ } return v; }
  if (K81.sesion) return K81.sesion;
  let g = null; try { g = localStorage.getItem(K81.clave); } catch (e) { g = null; }
  return g === '2d' || g === '3d' ? g : (esCelular() ? '2d' : '3d');
}
/* 0.10.4: UNA barra fina pegada arriba de la escena (antes: selector 3D/2D arriba, fila de botones encima de la carga abajo, fila de la vista
   2D y leyenda aparte). Grupos: [2D | 3D] · vistas (3D: 3/4, puerta, planta; 2D: costado, puerta y "Pared N de M") · repetir · [Color:
   Categoría | Producto] · llenado. Botones con ícono y texto corto; en una escena angosta (celular) queda el ícono con su nombre accesible y
   la barra se envuelve. marcar() la conecta con la escena vigente (el._k81): no hay oyentes por botón ni hay que conectarla desde afuera. */
const ICO_K = {
  cubo: '<path d="M8 1.6l5.6 3v6.8L8 14.4l-5.6-3V4.6z"/><path d="M2.4 4.6L8 7.7l5.6-3.1M8 7.7v6.7"/>',
  puerta: '<rect x="3" y="2" width="10" height="12" rx="1"/><path d="M8 2v12"/>',
  planta: '<rect x="2.5" y="2.5" width="11" height="11" rx="1"/><path d="M2.5 8h11M8 2.5v11"/>',
  costado: '<rect x="1.5" y="4.5" width="13" height="7" rx="1"/><path d="M5.8 4.5v7M10.2 4.5v7"/>',
  repetir: '<path d="M13.3 8.7A5.3 5.3 0 1 1 11.7 4.2"/><path d="M12.3 1.6v3h-3"/>',
  omitir: '<path d="M3.5 3.2l6.2 4.8-6.2 4.8z"/><path d="M12.3 3.2v9.6"/>',
};
const svgK = k => `<svg class="k81-ico" viewBox="0 0 16 16" aria-hidden="true" focusable="false">${ICO_K[k]}</svg>`;
const botonK = (atr, v, ico, tx, nombre, cls, pres) => `<button type="button" class="${cls}" ${atr}="${v}"${pres == null ? '' : ` aria-pressed="${pres}"`} aria-label="${nombre}" title="${nombre}">${svgK(ico)}<span class="k81-tx">${tx}</span></button>`;
function etqRep(btn, anim) {      // el botón de repetir dice "Omitir" mientras corre el llenado
  if (!btn) return;
  if (!btn.hasAttribute('data-k81rep')) { btn.textContent = anim ? 'Omitir animación' : 'Repetir carga'; return; }
  const n = anim ? 'Omitir la animación' : 'Repetir la carga'; btn.innerHTML = svgK(anim ? 'omitir' : 'repetir') + `<span class="k81-tx">${anim ? 'Omitir' : 'Repetir'}</span>`;
  btn.setAttribute('aria-label', n); btn.title = n;
}
const barraHtml = () => { const m = modo(), c = modoColor(); return `<div class="k81-barra" role="group" aria-label="Controles del dibujo del contenedor">`
  + `<div class="seg k81-modo" role="group" aria-label="Tipo de dibujo"><button type="button" data-k81modo="2d" aria-pressed="${m === '2d'}">2D</button><button type="button" data-k81modo="3d" aria-pressed="${m === '3d'}">3D</button></div>`
  + `<div class="seg k81-vistas" role="group" aria-label="Punto de vista">`
  + botonK('data-k81cam', '34', 'cubo', '3/4', 'Vista 3/4', 'k81-solo3d') + botonK('data-k81cam', 'puerta', 'puerta', 'Puerta', 'Desde la puerta', 'k81-solo3d') + botonK('data-k81cam', 'planta', 'planta', 'Planta', 'Vista de planta (desde arriba)', 'k81-solo3d')
  + botonK('data-k81v2d', 'costado', 'costado', 'Costado', 'Desde el costado', 'k81-solo2d', false) + botonK('data-k81v2d', 'puerta', 'puerta', 'Puerta', 'Desde la puerta', 'k81-solo2d', false) + `</div>`
  + `<label class="k81-pared k81-solo2d"><span class="k81-pared-n">Pared</span><input type="range" min="1" max="1" value="1" step="1"></label>`
  + `<div class="seg k81-rep-g">${botonK('data-k81rep', '', 'repetir', 'Repetir', 'Repetir la carga', 'k81-rep')}</div>`
  + `<div class="seg k81-color" role="group" aria-label="Color por"><span class="k81-seg-t" aria-hidden="true">Color</span><button type="button" data-k81color="cat" aria-pressed="${c === 'cat'}">Categoría</button><button type="button" data-k81color="prod" aria-pressed="${c === 'prod'}">Producto</button></div>`
  + `<span class="k81-llenado"></span></div>`
  + `<p class="aviso info k81-aviso" role="status" hidden></p>`; };
function ponerTipK(tip, cx, cy) {      // tooltip dentro de su contenedor, sin salirse de los bordes
  tip.hidden = false;
  const host = tip.offsetParent || tip.parentElement, r = host.getBoundingClientRect(), tw = tip.offsetWidth || 240, th = tip.offsetHeight || 60;
  tip.style.left = Math.max(4, Math.min(r.width - tw - 4, cx - r.left + 12)) + 'px';
  tip.style.top = Math.max(4, Math.min(r.height - th - 4, cy - r.top + 12)) + 'px';
}
function ponerColorK(box, panel, c) { panel.dataset.k81color = box.dataset.k81color = c; box.querySelectorAll('button[data-k81color]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k81color === c)); }
const usadoK = cont => (cont ? cont.cajas.reduce((m, b) => Math.max(m, b.x + b.l / 2), 0) : 0);
function marcar(el, m, plan, cont, aviso, ops) {
  const box = el.closest('.c3-escena-box') || el.parentElement, panel = el.closest('.c3') || box; if (!box) return;
  panel.dataset.k81vista = box.dataset.k81vista = m; ponerColorK(box, panel, modoColor());
  box.querySelectorAll('button[data-k81modo]').forEach(b => {
    b.setAttribute('aria-pressed', b.dataset.k81modo === m);
    if (b.dataset.k81modo === '3d') { b.disabled = !hayWebGL(); b.title = b.disabled ? 'Este equipo no puede dibujar 3D (sin WebGL)' : ''; }
  });
  const barra = box.querySelector('.k81-barra');
  if (barra) {      // 0.10.4: un solo oyente para toda la barra; actúa sobre la escena vigente de este dibujo (el._k81)
    barra.onclick = ev => {
      const b = ev.target.closest('button'); if (!b || b.disabled) return;
      if (b.dataset.k81modo) { if (b.getAttribute('aria-pressed') !== 'true' && ops.redibujar) { modo(b.dataset.k81modo); ops.redibujar(); } return; }
      const h = el._k81;
      if (b.dataset.k81color) { if (b.getAttribute('aria-pressed') === 'true') return; const c = modoColor(b.dataset.k81color); ponerColorK(box, panel, c); if (h && h.color) h.color(c); if (ops.alColor) ops.alColor(c); return; }      // 0.10.9: alColor
      if (!h) return;
      if (b.dataset.k81cam) h.camara(b.dataset.k81cam);
      else if (b.dataset.k81v2d && h.vista) h.vista(b.dataset.k81v2d);
      else if (b.hasAttribute('data-k81rep')) h.recargar();
    };
    const rg = barra.querySelector('.k81-pared input'); if (rg) rg.oninput = () => { const h = el._k81; if (h && h.pared) h.pared(+rg.value); };
  }
  const av = box.querySelector('.k81-aviso'); if (av) { av.hidden = !aviso; av.textContent = aviso || ''; }
  const ll = box.querySelector('.k81-llenado');
  const us = usoCont(plan, cont);      // 0.10.7: con tarimas, cuántas y cuánto del volumen ocupan cajas + tarimas contra el tope (95 %)
  if (ll) { const k = plan.k, u = usadoK(cont); ll.innerHTML = !cont ? 'Sin carga con estos filtros'
    : us ? (us.libres ? `<b>${nfK.format(us.de)}</b> tarimas · <b>${nfK.format(us.tarimas)}</b> con carga · <b>${nfK.format(us.libres)}</b> ${us.libres === 1 ? 'libre' : 'libres'}`      // 0.10.7b
        : `<b>${nfK.format(us.de)}</b> ${us.de === 1 ? 'tarima' : 'tarimas'} con carga`) + ` · ocupa <b>${pctK(us.uso)}</b> <span class="k81-max">(máx. ${pctK(us.max)})</span>`
    : `Llenado: <b>${pctK(cont.vol / plan.vol)}</b> del volumen · <b>${pctK(u / k.largo)}</b> del largo (${m2K(u / 1000)} de ${m2K(k.largo / 1000)} m)`;
    ll.title = us ? `${nfK.format(us.de)} lugares de tarima de ${m2K(plan.tarima.l / 1000)} × ${m2K(plan.tarima.w / 1000)} m en este contenedor, ${nfK.format(us.tarimas)} con carga: cajas ${nfK1.format(us.m3Cajas)} m³ + tarimas ${nfK1.format(us.m3Tarimas)} m³ = ${pctK(us.uso)} del volumen interior; el tope es ${pctK(us.max)}. Espacio útil sobre cada tarima: ${m2K(plan.tarima.hUtil / 1000)} m de alto${plan.tarima.limita95 ? ' (el tope del ' + pctK(us.max) + ' manda: el techo está a ' + m2K(plan.tarima.techo / 1000) + ' m)' : ', hasta el techo'}.` : ''; }
}
/* punto de entrada de los dos módulos: dibuja en 3D o 2D según la elección y devuelve la escena ({ destruir, camara, recargar, medir }).
   ops: tip, tipHtml(it, cajasEnEste, contenedor), btn (animación 3D), redibujar() (al cambiar 3D/2D), vigente() (sigue siendo la vista pedida) */
async function pintarVista(el, plan, cont, ops) {
  const turno = el._k81t = (el._k81t || 0) + 1, vale = () => el._k81t === turno && (!ops.vigente || ops.vigente());
  el._k81 = null;      // 0.10.4: mientras se arma la escena nueva, la barra no le habla a la anterior (ya destruida)
  let m = modo(), aviso = '', T = null;
  if (m === '3d' && !hayWebGL()) { m = '2d'; aviso = 'Este equipo no puede dibujar 3D (sin WebGL): se muestra la vista 2D.'; }
  if (m === '3d') {
    marcar(el, '3d', plan, cont, '', ops);
    el.innerHTML = '<p class="c3-msg">Cargando la vista 3D…</p>';
    try { T = await cargarTres(); } catch (e) { m = '2d'; aviso = 'No se pudo descargar la librería 3D: se muestra la vista 2D.'; }
    if (!vale()) return null;
  }
  if (m === '3d') {
    try { marcar(el, '3d', plan, cont, '', ops); const h = escena3D(T, el, plan, cont, ops); el._k81 = h; return h; }
    catch (e) { m = '2d'; aviso = 'Este navegador no pudo dibujar 3D: se muestra la vista 2D.'; }
  }
  marcar(el, '2d', plan, cont, aviso, ops);
  const h = escena2D(el, plan, cont, ops); el._k81 = h; return h;
}
/* rediseño 8-dic (§5): vista 2D ISOMÉTRICA en canvas. Reemplaza a la planta y el lateral con el mismo contrato que escena3D
   ({ destruir, camara, recargar, animando, medir, modo: '2d' }). Usa las MISMAS posiciones de empacar(); no reordena ni filtra cajas.
   · Proyección axonométrica fija, dos vistas: "desde el costado" (el largo en horizontal, escritorio) y "desde la puerta" (celular).
   · Orden de pintado exacto sin z-buffer: empacar() carga por paredes (x), columnas (z) y pilas (y), así que pared lejana → cercana,
     columna lejana → cercana y de abajo hacia arriba nunca tapa mal (cada par de cajas se separa en uno de los tres ejes). Por caja se
     pintan sus 3 caras visibles (tapa, costado y la cara de la puerta), con el color del producto (el mismo del 3D), no por altura.
   · Llenado animado pared por pared (3,5 s) con caché: lo ya cargado se pinta una vez en un canvas aparte; por cuadro solo las cajas en vuelo.
   · Deslizador "pared N de M" (corte: muestra hasta la pared N, con su cara a la vista), cotas en perspectiva con flechas, --f-cota y el
     DPR real (se espera document.fonts.load antes de escribir), leyenda por color y resaltado de la caja bajo el mouse con su tooltip. */
const VISTAS2D = { costado: [0.30, 0.50, 1], puerta: [1, 0.78, 0.62] };      // dirección hacia el observador (x puerta, y arriba, z costado cercano)
const FAM_COTA = '"IBM Plex Mono", ui-monospace, "Cascadia Mono", Consolas, monospace';
function ejes2D(v) {      // vectores de pantalla: X = r·p, Y = −u·p (orto)
  const [a, b, c] = VISTAS2D[v] || VISTAS2D.costado, m = Math.hypot(a, b, c), d = [a / m, b / m, c / m], rm = Math.hypot(d[2], d[0]);
  const r = [d[2] / rm, 0, -d[0] / rm], u = [d[1] * r[2] - d[2] * r[1], d[2] * r[0] - d[0] * r[2], d[0] * r[1] - d[1] * r[0]];
  return { d, r, u };
}
function mezcla(hex, t, a) {      // color de la caja mezclado con blanco (t > 0) o negro (t < 0)
  const ok = /^#[0-9a-f]{6}$/i.test(hex), x = ok ? parseInt(hex.slice(1), 16) : 0x8a949c, f = v => Math.round(t >= 0 ? v + (255 - v) * t : v * (1 + t));
  return `rgba(${f(x >> 16 & 255)},${f(x >> 8 & 255)},${f(x & 255)},${a == null ? 1 : a})`;
}
/* 0.10.4 (9-dic-2026, pedido de Mónica): color por CATEGORÍA (it.color, lo da quien llama, como antes) o por PRODUCTO, con UN estándar para
   todo el portal. Llave del producto = el grupo del portal (productos[].grupo: un producto con su código en unidades y su código caja es UN
   grupo), normalizada (sin tildes, mayúsculas, solo letras y números); sin grupo, el nombre, la descripción o el código. El color es fijo por
   llave: no depende del orden de carga, del país, del contenedor ni de la vista, así que el mismo producto tiene el mismo color en 2D, 3D, la
   leyenda, el tooltip y la tabla "Plan de carga". Sale de COLOR_FIJO (el estándar: los 97 grupos de exportación de dic-26) y, para un producto
   que no esté en la tabla, de un hash estable de la llave (FNV-1a con semilla fija + mezcla final).
   Paleta (método de la skill dataviz, validada con validate_palette.js contra el fondo de la escena #F4F7F9): los 8 matices de la paleta
   categórica de referencia en su orden fijo (azul, naranja, aguamarina, amarillo, magenta, verde, violeta, rojo) en 3 tonos de luminosidad
   OKLCH (L 0,50 oscuro · 0,615 medio · 0,725 claro; la aguamarina oscura en 0,55 para no bajar del croma mínimo). Cada tono pasa los 6
   controles entre vecinos (CVD ΔE ≥ 8,5; visión normal ΔE ≥ 16,2) y cada matiz es una rampa ordenada (ΔL ≥ 0,06). Los tonos claros quedan bajo
   3:1 contra el fondo: la leyenda con nombre, el tooltip y la tabla los nombran. Con 24 colores, dos productos de una misma carga pueden
   compartir color: por eso la leyenda resalta las cajas de un producto al pasar el mouse o tocarlo (las demás se atenúan). */
const PAL_PROD = ['#0161BD', '#A24103', '#07856B', '#855A04', '#9F3866', '#047915', '#603FD5', '#BB041F',      // oscuro
  '#2E84E8', '#D75702', '#009B7C', '#B07806', '#C65B88', '#2A9E31', '#7F66FD', '#E53F41',                         // medio
  '#63A8FF', '#FE7B3A', '#1FC19D', '#DC9703', '#EB7DAA', '#53C255', '#9F96FE', '#FE756F'];                        // claro
const normK = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '').toUpperCase().replace(/[^A-Z0-9]+/g, ' ').trim();
const SEMILLA_K = 815550;      // fija (respaldo para productos fuera de COLOR_FIJO). No cambiarla: cambiaría el color de esos productos.
/* COLOR_FIJO: llave del grupo → posición en PAL_PROD. Se armó UNA vez (9-dic-2026) con los 97 grupos de MÓNICA: partiendo del hash, un recocido
   simulado repartió los 24 colores para que los productos que viajan juntos (los 24 pedidos de exportación ene–may 27 y lo que cada país
   pide en su forecast) no compartan color ni tengan colores parecidos (ΔE OKLab < 22), con más peso a los 10 productos con más cajas de cada
   pedido. Resultado: entre los 8 productos con más cajas de cada pedido se repite 1 color en 24 pedidos (con el hash solo: 10). Con más de 24
   productos en una carga algunos comparten color: la leyenda los separa. 0.10.9 (9-dic, decisión de la usuaria: "arreglar los colores repetidos en la tabla
   de colores, sin cambiar el color de los demás"): con las órdenes de las tarimas (25 órdenes ene–may 27) tres pares de productos compartían color entre
   los 8 con más m³ de una orden (GUYANA: EC CEPILLO LOLA SANITARIO y EL CONTRASTE FIBRA DOBLE USO SINGLE, #53C255; NICARAGUA: CONTRASTE PALO PISO
   TRAPEADOR y EL CONTRASTE ALAMBRINA GALVA EXTRA FUERTE 2PK, #63A8FF; GUATEMALA may: CONTRASTE ANATOMICA EVITA VERDE NARANJA y EC ANATOM EVITA
   VERDE 2PK, #047915). Se movió UNO de cada par (el de menos m³ en el total), al color que no repite en ninguna de sus órdenes y queda más lejos
   de los otros 7 (OKLab): 21→10, 16→15 y 5→10. Los otros 94 productos no cambian. Después: 0 colores repetidos entre los 8 con más m³ de las 25
   órdenes. Un producto nuevo toma el color del hash hasta que se agregue aquí. */
const COLOR_FIJO = new Map(Object.entries({
  'ALABRILL ALAMBRINA COLOCHA': 17, 'ALABRILL ALAMBRINA MEDIANA 6 PACK': 5, 'ALABRILL CEPILLO SANITARIO': 20, 'ALABRILL DESTUPIDOR PARA BANO': 23,
  'ALABRILL ESPONJA ANATOMICA MULTIUSO 2 PACK UND': 0, 'ALABRILL ESPONJA ANATOMICA NO RAYAS 2 PACK UND': 0, 'ALABRILL ESPONJA DOBLE USO': 4,
  'ALABRILL FIBRA DOBLE USO 6 PACK': 0, 'ALABRILL FIBRA RESISTENTE': 19, 'ALABRILL FIBRA RESISTENTE 6 PACK': 21, 'ALABRILL GUANTE MULTIUSO MEDIANO': 2,
  'ALABRILL PALA': 22, 'CONTRASTE ALAMBRINA MEDIANA': 20, 'CONTRASTE ANATOMICA EVITA NARANJA 3 PACK': 17, 'CONTRASTE ANATOMICA EVITA VERDE 1 UD 1X60': 19,
  'CONTRASTE ANATOMICA EVITA VERDE NARANJA': 10, 'CONTRASTE CEPILLO DURO DE PISO CON ESCURRIDOR': 6, 'CONTRASTE CEPILLO LARGO DE COCINA': 20,
  'CONTRASTE COMBO DTT GRANDE': 18, 'CONTRASTE COMBO DTT PEQUENO': 4, 'CONTRASTE COMBO SIMPLEMENTE BRILLANTE': 17, 'CONTRASTE CUERDA MULTIUSO 10 M': 22,
  'CONTRASTE DOBLE USO ANATOMICA FLEX NARANJA 2 PACK': 14, 'CONTRASTE DOBLE USO ANATOMICA FLEX VERDE 2 PACK': 17, 'CONTRASTE EASY ROLLER QUITAPELUSAS REUTILIZABLE': 22,
  'CONTRASTE ESCOBA GRANDE CURVA CON PALO': 4, 'CONTRASTE ESPONJA BORRADORA ARTISTICA 2 PACK': 0, 'CONTRASTE ESPONJA BORRADORA ARTISTICA 6 PACK': 18,
  'CONTRASTE ESPONJA BORRADORA FLEX 6 PACK': 5, 'CONTRASTE ESPONJA DE ACERO MOTAS 6U': 4, 'CONTRASTE ESPONJA DOBLE USO 4 PACK': 2, 'CONTRASTE ESPONJA RECUBIERTA BELA': 18,
  'CONTRASTE FIBRA RESISTENTE 12 PACK': 8, 'CONTRASTE GUANTE BIODEGRADABLE MEDIANO': 18, 'CONTRASTE KIT PARRILLERO': 22, 'CONTRASTE MECHA MICROFIBRA': 2,
  'CONTRASTE PALO PISO TRAPEADOR': 15, 'CONTRASTE PANO ABSORBENTE BIODEGRADABLE 6 PACK': 22, 'CONTRASTE PANO LIMPIADOR SINTETICO 5 UDS': 5,
  'CONTRASTE PANO MICRO CON OJAL': 19, 'CONTRASTE PRENSAS CLASICAS 36 UDS': 21, 'EC ANATOM EVITA NARANJA 1U': 20, 'EC ANATOM EVITA NARANJA 2PK': 6,
  'EC ANATOM EVITA VERDE 2PK': 5, 'EC CEPILLITO LOLA': 17, 'EC CEPILLO ANATOMICO DURO': 20, 'EC CEPILLO LOLA SANITARIO': 10, 'EC CUERDA LOLA MARAVILLA': 4,
  'EC EVITA 3 PACK 2 VERDES 1 NARANJA': 7, 'EC EVITA ANATOMICA 3 PACK 2 NARANJAS 1 VERDE': 18, 'EC PANO MYCRO 2 S': 3, 'EC PRENSAS ANTIDELIZANTES 12 UND': 21,
  'EC PRENSAS CLASICAS 12 UND': 1, 'ECESPONJA BORRADORA ARTISTICA 1U': 8, 'EL CONTRASTE ALAMBRINA COLOCHA': 5, 'EL CONTRASTE ALAMBRINA COLOCHA INOX 2U': 16,
  'EL CONTRASTE ALAMBRINA ESPONJA HEAVY DUTY A': 7, 'EL CONTRASTE ALAMBRINA GALVA EXTRA FUERTE 2PK': 16, 'EL CONTRASTE ALAMBRINA GALVA FORTISIMA': 0,
  'EL CONTRASTE ANATOMICA EVITA VERDE 3 PACK': 16, 'EL CONTRASTE BRILLO CON JABON 10U': 20, 'EL CONTRASTE BRILLO CON JABON 5U': 8,
  'EL CONTRASTE ESCOBA GRANDE CURVA CON PALO TELESCOPICO': 17, 'EL CONTRASTE ESCOBA LOLA MEDIANA CON PALO': 0, 'EL CONTRASTE ESCOBA LOLA MEDIANA CON PALO 2PK': 5,
  'EL CONTRASTE ESPONJA MULTIUSO MAGIC A': 5, 'EL CONTRASTE ESPONJA RECUBIERTA SUPER POWER': 1, 'EL CONTRASTE FIBRA DOBLE USO 2 PACK': 6,
  'EL CONTRASTE FIBRA DOBLE USO CUIDA UNAS': 18, 'EL CONTRASTE FIBRA DOBLE USO PROTECTORA': 1, 'EL CONTRASTE FIBRA DOBLE USO SINGLE': 21,
  'EL CONTRASTE FIBRA RESISTENTE 1U CON FUNDA': 0, 'EL CONTRASTE FIBRA RESISTENTE 3 PACK': 20, 'EL CONTRASTE FIBRA RESISTENTE 6 PACK': 2,
  'EL CONTRASTE GUANTE MULTIUSO GRANDE': 11, 'EL CONTRASTE GUANTE MULTIUSO MEDIANO': 4, 'EL CONTRASTE GUANTE MULTIUSO PEQUENO': 7,
  'EL CONTRASTE GUANTE SENSIBLE GRANDE': 12, 'EL CONTRASTE GUANTE SENSIBLE MEDIANO': 2, 'EL CONTRASTE LOLA PALA': 2, 'EL CONTRASTE PANO ABSORBENTE 4 PACK AZUL': 21,
  'EL CONTRASTE PANO ABSORBENTE 4 PACK NARANJA': 12, 'EL CONTRASTE PANO ABSORBENTE 4 PACK ROSADO': 8, 'EL CONTRASTE PANO ABSORBENTE 4 PACK VERDE': 2,
  'EL CONTRASTE PANO ANTIBACTERIAL 3 S': 14, 'EL CONTRASTE PANO ANTIBACTERIAL1': 22, 'EL CONTRASTE PANO SUPER ABSORBENTE P PISO': 22,
  'EL CONTRASTE PANOLIMPIADOR MULTIUSO 3 S': 15, 'ESPONJA ANAT EVITA VDE EL CONTRASTE 8 PACK': 19, 'LIKE ALAMBRINA COLOCHA': 20,
  'LIKE ESPONJA MULTIUSO ANATOMICA VERDE': 2, 'LIKE ESPONJA MULTIUSO CUADRADA': 1, 'LIKE ESPONJA MULTIUSO CUIDA UNAS': 19, 'LIKE FIBRA RESISTENTE': 0,
  'LIKE LARGE MULTIPURPOSE GLOVE': 16, 'LIKE MEDIUM MULTIPURPOSE GLOVE': 22, 'LIKE SMALL MULTIPURPOSE GLOVE': 4
}));
function hashK(s) { let h = (2166136261 ^ SEMILLA_K) >>> 0; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } h ^= h >>> 15; h = Math.imul(h, 0x2c1b3c6d); h ^= h >>> 12; return h >>> 0; }
const CLAVE_K = new WeakMap();
function claveProducto(it) {      // llave del producto de un ítem de carga (app_5: it.p = producto del portal; app_4: it.desc / it.cod)
  if (!it) return ''; let k = CLAVE_K.get(it); if (k != null) return k;
  const p = it.p; k = normK(it.grupo || (p && (p.grupo || p.nombre)) || it.desc || it.cod || (it.c && it.c.cod) || ''); CLAVE_K.set(it, k); return k;
}
const colorProducto = clave => { const k = normK(clave), f = COLOR_FIJO.get(k); return PAL_PROD[f != null ? f : hashK(k) % PAL_PROD.length]; };
const nombreProd = it => (it.p && (it.p.nombre || it.p.desc)) || it.desc || it.cod || (it.c && it.c.cod) || claveProducto(it) || 'Producto';
const colorItem = (it, mc) => (mc === 'prod' ? colorProducto(claveProducto(it)) : it.color);
const claveItem = (it, mc) => (mc === 'prod' ? 'p:' + claveProducto(it) : 'c:' + it.color);
function modoColor(v) {      // 'cat' (como antes) o 'prod'; se recuerda en este navegador
  if (v === 'cat' || v === 'prod') { K81.color = v; try { localStorage.setItem('k81-color', v); } catch (e) { /* sin almacenamiento */ } return v; }
  if (K81.color) return K81.color;
  let g = null; try { g = localStorage.getItem('k81-color'); } catch (e) { g = null; }
  return (K81.color = g === 'prod' ? 'prod' : 'cat');
}
const muestraK = it => `<i class="k81-sw k81-sw-t" aria-hidden="true" style="--k81-cc:${escK(it.color)};--k81-cp:${colorProducto(claveProducto(it))}"></i>`;      // tabla: el color del modo vigente (CSS)
function marcarTip(tip, color) { const f = tip.firstElementChild; if (!f || !color) return; const i = document.createElement('i'); i.className = 'k81-sw k81-sw-tip'; i.setAttribute('aria-hidden', 'true'); i.style.background = color; f.prepend(i); }
/* leyenda única de la escena (2D y 3D): un renglón por color con su cantidad de cajas en este contenedor. Por producto: los 8 con más cajas y
   el resto plegado, con buscador. Pasar el mouse, enfocar o tocar un renglón resalta sus cajas (alResaltar(llave | null)); tocar fija. */
/* 0.10.7b: pie de la leyenda con tarimas: con carga (madera), libres (madera clara) y el espacio útil (punteado), con su alto y qué lo limita */
function leyTarimas(tar, cont) {
  const nC = (cont.tarimas || []).length, nL = Math.max(0, tar.n - nC), dim = `${m2K(tar.l / 1000)} × ${m2K(tar.w / 1000)} × ${m2K(tar.h / 1000)} m`;
  const esp = tar.hUtil > 0 ? (tar.limita95 ? `Espacio útil: hasta <b>${m2K(tar.hUtil / 1000)} m</b> sobre la tarima (el tope del ${pctK(tar.utilMax)} del volumen; el techo está a ${m2K(tar.techo / 1000)} m)`
    : `Espacio útil: <b>${m2K(tar.hUtil / 1000)} m</b> sobre la tarima, hasta el techo`) : '';
  return `<span class="k81-ley-t"><i class="k81-sw k81-sw-tar" aria-hidden="true"></i><span>Tarima con carga <b>${dim}</b></span></span>`
    + (nL ? `<span class="k81-ley-t"><i class="k81-sw k81-sw-tlib" aria-hidden="true"></i><span>Tarima libre <b>${nfK.format(nL)}</b></span></span>` : '')
    + (esp ? `<span class="k81-ley-t"><i class="k81-sw k81-sw-esp" aria-hidden="true"></i><span>${esp}</span></span>` : '');
}
/* 0.10.9: el pie de la leyenda (puerta, tarimas con carga y libres, espacio útil, qué medidas son estimadas), también para el manifiesto de Órdenes */
function pieLeyenda(cont, k, tar) {
  const pA = Math.min(k.ancho, k.puertaAncho || k.ancho) / 1000, pH = Math.min(k.alto, k.puertaAlto || k.alto) / 1000;
  return `<span class="k81-ley-p"><i class="k81-sw k81-sw-p" aria-hidden="true"></i>Puerta <b>${m2K(pA)} × ${m2K(pH)} m</b></span>${tar && cont && (cont.tarimas || []).length ? leyTarimas(tar, cont) : ''}${notaLeyenda(cont)}`;
}
function leyendaK81(cont, k, alResaltar, tar) {      // 0.10.7: tar = plan.tarima (la muestra de la tarima en el pie)
  const ley = document.createElement('div'); ley.className = 'k81-ley';
  const ac = new AbortController(), o = { signal: ac.signal }; let fijo = null, sobre = null;
  const avisar = () => alResaltar(sobre || fijo);
  const prensar = () => ley.querySelectorAll('.k81-li').forEach(b => b.setAttribute('aria-pressed', b.dataset.k81k === fijo));
  function pintar(mc) {
    fijo = null; sobre = null;
    const g = new Map(); (cont ? cont.cajas : []).forEach(b => { const key = claveItem(b.it, mc); let x = g.get(key); if (!x) g.set(key, x = { key, color: colorItem(b.it, mc), its: new Set(), n: 0 }); x.its.add(b.it); x.n++; });
    const nom = x => (mc === 'prod' ? nombreProd([...x.its][0]) : nombreGrupo([...x.its]));
    const xs = [...g.values()].map(x => Object.assign(x, { nom: nom(x) })).sort((a, b) => b.n - a.n || a.nom.localeCompare(b.nom, 'es'));
    const li = x => `<li><button type="button" class="k81-li" data-k81k="${escK(x.key)}" aria-pressed="false" title="${escK(x.nom)}: ${nfK.format(x.n)} cajas"><i class="k81-sw" aria-hidden="true" style="background:${escK(x.color)}"></i><span class="k81-li-n">${escK(x.nom)}</span><b>${nfK.format(x.n)}</b></button></li>`;
    const corte = mc === 'prod' && xs.length > 10 ? 8 : xs.length, que = mc === 'prod' ? 'producto' : 'categoría';
    let h = !xs.length ? '<p class="k81-ley-v">Sin carga con estos filtros</p>' : `<ul class="k81-ley-l" aria-label="Cajas por ${que} en este contenedor">${xs.slice(0, corte).map(li).join('')}</ul>`;
    if (corte < xs.length) h += `<details class="k81-ley-mas"><summary>Ver los otros ${nfK.format(xs.length - corte)} productos</summary><div class="k81-ley-b"><input type="search" class="k81-ley-q" placeholder="Buscar producto" aria-label="Buscar un producto de este contenedor"><ul class="k81-ley-l" aria-label="Otros productos">${xs.slice(corte).map(li).join('')}</ul></div></details>`;
    h += `<p class="k81-ley-pie">${pieLeyenda(cont, k, tar)}${xs.length > 1 ? `<span class="k81-ley-ay">Pase el mouse o toque ${mc === 'prod' ? 'un producto' : 'una categoría'} para ver dónde van sus cajas.</span>` : ''}</p>`;
    ley.innerHTML = h; ley.dataset.modo = mc;
  }
  const li = ev => ev.target.closest && ev.target.closest('.k81-li');
  ley.addEventListener('pointerover', ev => { const b = li(ev); if (!b || ev.pointerType !== 'mouse') return; sobre = b.dataset.k81k; avisar(); }, o);
  ley.addEventListener('pointerout', ev => { const b = li(ev); if (!b || ev.pointerType !== 'mouse' || b.contains(ev.relatedTarget)) return; sobre = null; avisar(); }, o);
  ley.addEventListener('focusin', ev => { const b = li(ev); if (b && b.matches(':focus-visible')) { sobre = b.dataset.k81k; avisar(); } }, o);
  ley.addEventListener('focusout', ev => { if (li(ev) && sobre) { sobre = null; avisar(); } }, o);
  ley.addEventListener('click', ev => { const b = li(ev); if (!b) return; const k2 = b.dataset.k81k; fijo = fijo === k2 ? null : k2; if (ev.pointerType && ev.pointerType !== 'mouse') sobre = null; prensar(); avisar(); }, o);
  ley.addEventListener('keydown', ev => { if (ev.key === 'Escape' && (fijo || sobre)) { fijo = null; sobre = null; prensar(); avisar(); } }, o);
  ley.addEventListener('input', ev => { if (!ev.target.matches('.k81-ley-q')) return; const q = normK(ev.target.value); ley.querySelectorAll('.k81-li').forEach(b => { b.parentElement.hidden = !!q && !normK(b.textContent).includes(q); }); }, o);
  return { dom: ley, pintar, soltar() { if (fijo || sobre) { fijo = null; sobre = null; prensar(); } }, destruir() { ac.abort(); ley.remove(); } };
}
function nombreGrupo(its) {      // leyenda: un color = una categoría o un producto (según quién llama)
  const nom = it => it.desc || (it.p && (it.p.nombre || it.p.desc)) || it.cod || (it.c && it.c.cod) || 'Producto';
  const cat = it => it.cat || (it.p && it.p.cat) || '';
  if (its.length === 1) return nom(its[0]);
  const cs = new Set(its.map(cat));
  if (cs.size === 1 && [...cs][0]) { const c = [...cs][0]; try { if (typeof nombreCat === 'function') return nombreCat(c); } catch (e) { /* núcleo sin datos del KAM */ } return c; }
  return `${nfK.format(its.length)} productos`;
}
function escena2D(el, plan, cont, ops) {
  const k = plan.k, L = k.largo / 1000, W = k.ancho / 1000, H = k.alto / 1000, cajas = cont ? cont.cajas : [], n = cajas.length, tip = ops.tip || null;
  const pA = Math.min(W, (k.puertaAncho || k.ancho) / 1000), pH = Math.min(H, (k.puertaAlto || k.alto) / 1000);
  const box = el.closest('.c3-escena-box') || el.parentElement;
  el.innerHTML = ''; el.style.touchAction = 'pan-y'; el.style.minHeight = '0';
  const cv = document.createElement('canvas'), cvE = document.createElement('canvas'), cache = document.createElement('canvas');
  cv.className = 'k81-lienzo'; cvE.className = 'k81-lienzo k81-resalte';
  [cv, cvE].forEach(c => { c.setAttribute('aria-hidden', 'true'); el.appendChild(c); });
  // ---- geometría en metros y orden de pintado (pared → columna → pila)
  const x0 = new Float32Array(n), x1 = new Float32Array(n), y0 = new Float32Array(n), y1 = new Float32Array(n), z0 = new Float32Array(n), z1 = new Float32Array(n);
  cajas.forEach((b, i) => { x0[i] = (b.x - b.l / 2) / 1000; x1[i] = (b.x + b.l / 2) / 1000; y0[i] = (b.y - b.h / 2) / 1000; y1[i] = (b.y + b.h / 2) / 1000; z0[i] = (b.z - b.w / 2) / 1000; z1[i] = (b.z + b.w / 2) / 1000; });
  const par = paredesDe(cajas), M = par.M;      // 0.10.7: con tarimas, cada grupo es una tarima (y dentro, sus paredes: pw)
  const ord = Int32Array.from(cajas.map((b, i) => i).sort((a, b) => par.pared[a] - par.pared[b] || (cajas[a].pw || 0) - (cajas[b].pw || 0) || Math.round(z0[a] * 1e4) - Math.round(z0[b] * 1e4) || y0[a] - y0[b] || a - b));
  // 0.10.7: tarimas usadas (en orden de pintado, del fondo a la puerta), losas de hTm de alto; se pintan en la base, debajo de todas las cajas
  // (una caja nunca queda detrás de una tarima: las cajas van arriba de hTm y la vista es desde arriba)
  const tars = (cont && cont.tarimas) || [], nT = tars.length, hTm = ((plan.tarima && plan.tarima.h) || 0) / 1000;
  // 0.10.7b: TODAS las posiciones de tarima (con carga y libres, en orden de pintado) y su espacio útil (alto útil sobre la tarima); se pintan en
  // la base, debajo de la carga: las libres en madera clara con su columna tenue y las de carga con el contorno de su columna (sobresale si queda espacio)
  const todasT = (plan.tarima && plan.tarima.pos) || tars, conCargaT = new Set(tars), nA = todasT.length, libreT = todasT.map(t => !conCargaT.has(t)), nL = libreT.filter(Boolean).length;
  const hU = ((plan.tarima && plan.tarima.hUtil) || 0) / 1000, QT = new Float32Array(nA * 14), QE = new Float32Array(nA * 14);
  const finPared = new Int32Array(M); { let p = 0; for (let w = 0; w < M; w++) { while (p < n && par.pared[ord[p]] <= w) p++; finPared[w] = p; } }      // posición (en ord) donde termina cada pared
  const inicio = tiemposLlenado(n, { M, ini: Array.from({ length: M }, (_, w) => (w ? finPared[w - 1] : 0)) });      // por posición en ord
  const paredX1 = new Float32Array(M); for (let i = 0; i < n; i++) { const w = par.pared[i]; if (x1[i] > paredX1[w]) paredX1[w] = x1[i]; }      // hasta dónde llega cada pared (m desde el fondo)
  // 0.10.4: color de cada caja en los dos modos (categoría y producto) y su llave para resaltar, calculados una vez
  const hexC = cajas.map(b => b.it.color), hexP = cajas.map(b => colorItem(b.it, 'prod')), kC = cajas.map(b => claveItem(b.it, 'cat')), kP = cajas.map(b => claveItem(b.it, 'prod'));
  let modoC = modoColor(); const posK = new Map();      // llave → posiciones (en orden de pintado) de sus cajas, por modo
  const posDe = key => { const id = modoC + '|' + key; let a = posK.get(id); if (!a) { const ks = modoC === 'prod' ? kP : kC, xs = []; for (let p = 0; p < n; p++) if (ks[ord[p]] === key) xs.push(p); posK.set(id, a = Int32Array.from(xs)); } return a; };
  const colores = new Map(), colDe = hex => { let c = colores.get(hex); if (!c) { c = { base: mezcla(hex, 0), claro: mezcla(hex, 0.32), oscuro: mezcla(hex, -0.2) }; colores.set(hex, c); } return c; };
  // ---- estado
  const S2 = { vista: K81.v2d || (el.clientWidth < 560 ? 'puerta' : 'costado'), N: M, w: 0, h: 0, s: 1, ox: 0, oy: 0, dpr: 1, ej: null, cacheN: 0, an: null, hl: -1, hlK: null, fuente: false };
  const Q = new Float32Array(n * 14), BB = new Float32Array(n * 4);      // 7 esquinas visibles por caja (x, y) y su rectángulo envolvente
  let fondo = '#F4F7F9', tinta = '#14232C', tinta2 = '#46535C', tinta3 = '#5D6A73', acento = '#0A78AE', fam = FAM_COTA;
  const css = getComputedStyle(box), v = (p, d) => (css.getPropertyValue(p) || '').trim() || d;
  fondo = v('--bg', fondo); tinta = v('--ink', tinta); tinta2 = v('--ink-2', tinta2); tinta3 = v('--ink-3', tinta3); acento = v('--accent', acento); fam = v('--f-cota', FAM_COTA);
  const P = (x, y, z) => { const r = S2.ej.r, u = S2.ej.u; return [S2.ox + S2.s * (r[0] * x + r[2] * z), S2.oy - S2.s * (u[0] * x + u[1] * y + u[2] * z)]; };
  function disponer() {      // escala y márgenes: el contenedor centrado, con aire para las cotas y sin pasar el alto disponible
    const w = Math.max(280, el.clientWidth || 600), ej = ejes2D(S2.vista), r = ej.r, u = ej.u, cel = w < 560;
    let mnX = Infinity, mxX = -Infinity, mnY = Infinity, mxY = -Infinity;
    for (const x of [0, L]) for (const y of [0, H]) for (const z of [-W / 2, W / 2]) { const X = r[0] * x + r[2] * z, Y = -(u[0] * x + u[1] * y + u[2] * z); mnX = Math.min(mnX, X); mxX = Math.max(mxX, X); mnY = Math.min(mnY, Y); mxY = Math.max(mxY, Y); }
    const mX = cel ? 40 : 88, mT = cel ? 44 : 52, mB = cel ? 52 : 60;
    const hMax = cel ? Math.min(640, w * 1.45) : Math.min(620, Math.max(380, (window.innerHeight || 800) * 0.64));
    const s = Math.min((w - 2 * mX) / (mxX - mnX), (hMax - mT - mB) / (mxY - mnY));
    Object.assign(S2, { w, ej, s, h: Math.ceil((mxY - mnY) * s + mT + mB), ox: (w - (mxX - mnX) * s) / 2 - mnX * s, oy: mT - mnY * s, dpr: Math.min(3, window.devicePixelRatio || 1) });
    for (let i = 0; i < nA; i++) {      // las 7 esquinas visibles de cada tarima (mismo orden que las cajas), 5 mm adentro de cada lado, y las de su espacio útil
      const t = todasT[i], xa = t.x0 / 1000 + 0.005, xb = (t.x0 + t.l) / 1000 - 0.005, za = -W / 2 + t.z0 / 1000 + 0.005, zb = -W / 2 + (t.z0 + t.w) / 1000 - 0.005;
      [[xa, 0, zb], [xb, 0, zb], [xb, 0, za], [xb, hTm, za], [xa, hTm, za], [xa, hTm, zb], [xb, hTm, zb]].forEach(([x, y, z], j) => { const [X, Y] = P(x, y, z); QT[i * 14 + j * 2] = X; QT[i * 14 + j * 2 + 1] = Y; });
      const y1 = hTm + hU; [[xa, hTm, zb], [xb, hTm, zb], [xb, hTm, za], [xb, y1, za], [xa, y1, za], [xa, y1, zb], [xb, y1, zb]].forEach(([x, y, z], j) => { const [X, Y] = P(x, y, z); QE[i * 14 + j * 2] = X; QE[i * 14 + j * 2 + 1] = Y; });
    }
    for (let i = 0; i < n; i++) {      // c0 (x0,y0,z1) c1 (x1,y0,z1) c2 (x1,y0,z0) c3 (x1,y1,z0) c4 (x0,y1,z0) c5 (x0,y1,z1) c6 (x1,y1,z1)
      const q = i * 14, pts = [[x0[i], y0[i], z1[i]], [x1[i], y0[i], z1[i]], [x1[i], y0[i], z0[i]], [x1[i], y1[i], z0[i]], [x0[i], y1[i], z0[i]], [x0[i], y1[i], z1[i]], [x1[i], y1[i], z1[i]]];
      let a = Infinity, b = Infinity, c = -Infinity, d = -Infinity;
      pts.forEach(([x, y, z], j) => { const [X, Y] = P(x, y, z); Q[q + j * 2] = X; Q[q + j * 2 + 1] = Y; a = Math.min(a, X); b = Math.min(b, Y); c = Math.max(c, X); d = Math.max(d, Y); });
      BB[i * 4] = a; BB[i * 4 + 1] = b; BB[i * 4 + 2] = c; BB[i * 4 + 3] = d;
    }
    el.style.height = S2.h + 'px';
    [cv, cvE, cache].forEach(c => { c.width = Math.round(S2.w * S2.dpr); c.height = Math.round(S2.h * S2.dpr); });
    [cv, cvE].forEach(c => { c.style.width = S2.w + 'px'; c.style.height = S2.h + 'px'; });
  }
  // la cara más de frente va con el color pleno, la otra más oscura y la tapa más clara (luz de arriba)
  const frenteZ = () => Math.abs(S2.ej.d[2]) >= Math.abs(S2.ej.d[0]);
  const ctx = (c, limpiar) => { const g = c.getContext('2d'); g.setTransform(S2.dpr, 0, 0, S2.dpr, 0, 0); if (limpiar) g.clearRect(0, 0, S2.w, S2.h); return g; };
  function cara(g, q, a, b, c, d, dx, dy, A) { A = A || Q; g.beginPath(); g.moveTo(A[q + a * 2] + dx, A[q + a * 2 + 1] + dy); g.lineTo(A[q + b * 2] + dx, A[q + b * 2 + 1] + dy); g.lineTo(A[q + c * 2] + dx, A[q + c * 2 + 1] + dy); g.lineTo(A[q + d * 2] + dx, A[q + d * 2 + 1] + dy); g.closePath(); g.fill(); }
  function aristas(g, A, q) {      // contorno de las 3 caras visibles (6 lados) y las 3 aristas que salen de la esquina cercana
    g.beginPath(); for (let j = 0; j < 6; j++) { const X = A[q + j * 2], Y = A[q + j * 2 + 1]; if (j) g.lineTo(X, Y); else g.moveTo(X, Y); } g.closePath();
    for (const j of [1, 3, 5]) { g.moveTo(A[q + 12], A[q + 13]); g.lineTo(A[q + j * 2], A[q + j * 2 + 1]); }
    g.stroke();
  }
  function pintarTarimas(g) {      // 0.10.7: losas color madera (tapa más clara, costados más oscuros), con un borde fino; 0.10.7b: las libres en madera clara
    const fz = frenteZ(), lw = Math.max(0.5, Math.min(1, S2.s / 90)); g.lineJoin = 'round';
    for (let i = 0; i < nA; i++) {
      const q = i * 14, li = libreT[i];
      g.fillStyle = li ? MADERA.libreTapa : MADERA.tapa; cara(g, q, 4, 3, 6, 5, 0, 0, QT);
      g.fillStyle = li ? MADERA.libreLado : fz ? MADERA.lado : MADERA.frente; cara(g, q, 0, 1, 6, 5, 0, 0, QT);
      g.fillStyle = li ? MADERA.libreLado : fz ? MADERA.frente : MADERA.lado; cara(g, q, 2, 3, 6, 1, 0, 0, QT);
      if (S2.s * hTm < 2.5) continue;      // muy chica: sin aristas
      g.strokeStyle = li ? MADERA.libreBorde : MADERA.borde; g.lineWidth = lw; aristas(g, QT, q);
    }
    if (!(hU > 0)) return;
    g.lineWidth = Math.max(0.5, Math.min(1, S2.s / 110)); g.setLineDash([4, 3]);      // espacio útil: tenue y punteado, debajo de la carga
    for (let i = 0; i < nA; i++) {
      const q = i * 14;
      if (libreT[i]) { g.fillStyle = ESPACIO_K.relleno2D; cara(g, q, 4, 3, 6, 5, 0, 0, QE); cara(g, q, 0, 1, 6, 5, 0, 0, QE); cara(g, q, 2, 3, 6, 1, 0, 0, QE); }
      g.strokeStyle = ESPACIO_K.linea2D; aristas(g, QE, q);
    }
    g.setLineDash([]);
  }
  function pintarCaja(g, i, dx, dy) {
    const q = i * 14, c = colDe(modoC === 'prod' ? hexP[i] : hexC[i]), fz = frenteZ();
    g.fillStyle = c.claro; cara(g, q, 4, 3, 6, 5, dx, dy);                       // tapa
    g.fillStyle = fz ? c.base : c.oscuro; cara(g, q, 0, 1, 6, 5, dx, dy);        // costado (+z)
    g.fillStyle = fz ? c.oscuro : c.base; cara(g, q, 2, 3, 6, 1, dx, dy);        // cara de la puerta (+x)
    if (BB[i * 4 + 2] - BB[i * 4] < 3.5) return;                                // muy chica: sin aristas
    g.beginPath();
    for (let j = 0; j < 6; j++) { const X = Q[q + j * 2] + dx, Y = Q[q + j * 2 + 1] + dy; if (j) g.lineTo(X, Y); else g.moveTo(X, Y); }
    g.closePath();
    for (const j of [1, 3, 5]) { g.moveTo(Q[q + 12] + dx, Q[q + 13] + dy); g.lineTo(Q[q + j * 2] + dx, Q[q + j * 2 + 1] + dy); }
    g.stroke();
  }
  const trazo = g => { g.strokeStyle = 'rgba(20,35,44,.30)'; g.lineWidth = Math.max(0.5, Math.min(1, S2.s / 90)); g.lineJoin = 'round'; };
  function poli(g, pts) { g.beginPath(); pts.forEach(([x, y, z], j) => { const [X, Y] = P(x, y, z); if (j) g.lineTo(X, Y); else g.moveTo(X, Y); }); g.closePath(); }
  function base() {      // caché vacía: fondo, piso y las dos paredes de atrás (lo que la carga tapa)
    const g = ctx(cache); g.fillStyle = fondo; g.fillRect(0, 0, S2.w, S2.h);
    const w2 = W / 2;
    g.fillStyle = '#E2E8EC'; poli(g, [[0, 0, -w2], [L, 0, -w2], [L, 0, w2], [0, 0, w2]]); g.fill();
    g.fillStyle = 'rgba(143,161,176,.16)'; poli(g, [[0, 0, -w2], [L, 0, -w2], [L, H, -w2], [0, H, -w2]]); g.fill(); poli(g, [[0, 0, -w2], [0, 0, w2], [0, H, w2], [0, H, -w2]]); g.fill();
    g.strokeStyle = '#A9B4BC'; g.lineWidth = 1; g.beginPath();
    for (const [a, b] of [[[0, 0, -w2], [L, 0, -w2]], [[0, 0, -w2], [0, H, -w2]], [[0, 0, -w2], [0, 0, w2]]]) { const A = P(...a), B = P(...b); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); }
    g.stroke(); if (nA) pintarTarimas(g); S2.cacheN = 0;
  }
  function extender(hasta) { if (hasta <= S2.cacheN) return; const g = ctx(cache); trazo(g); for (let p = S2.cacheN; p < hasta; p++) pintarCaja(g, ord[p], 0, 0); S2.cacheN = hasta; }
  function volcar() { const g = cv.getContext('2d'); g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(cache, 0, 0); return g; }
  function mostrar(N) {      // paredes 1..N ya cargadas (sin animación)
    const hasta = N > 0 ? finPared[Math.min(M, N) - 1] : 0;
    if (hasta < S2.cacheN) base();
    extender(hasta); volcar(); S2.N = N; barra();
  }
  // ---- capa de encima: aristas cercanas del contenedor, puerta, cotas en perspectiva y la caja resaltada
  function textoCota(g, nombre, valor, x, y, ang, color, alinear) {      // alinear: 'end' = termina en x (si no, centrado)
    if (alinear !== 'end') {      // que el texto (girado o no) quede dentro del lienzo
      const wT = nombre.length * 6.4 + 6 + valor.length * 7.3, c = Math.abs(Math.cos(ang || 0)), sn = Math.abs(Math.sin(ang || 0)), hx = c * wT / 2 + sn * 8, hy = sn * wT / 2 + c * 8;
      x = Math.max(hx + 2, Math.min(S2.w - hx - 2, x)); y = Math.max(hy + 2, Math.min(S2.h - hy - 2, y));
    }
    g.save(); g.translate(x, y); if (ang) g.rotate(ang);
    const fN = `600 10px ${fam}`, fV = `500 12px ${fam}`, sp = 'letterSpacing' in g;
    nombre = nombre.toUpperCase(); g.font = fN; if (sp) g.letterSpacing = '0.4px'; const wN = g.measureText(nombre).width;
    g.font = fV; if (sp) g.letterSpacing = '0px'; const wV = g.measureText(valor).width, x0t = alinear === 'end' ? -(wN + 6 + wV) : -(wN + 6 + wV) / 2;
    g.textBaseline = 'middle'; g.textAlign = 'left'; g.lineJoin = 'round'; g.lineWidth = 4; g.strokeStyle = fondo;
    g.font = fN; if (sp) g.letterSpacing = '0.4px'; g.strokeText(nombre, x0t, 0.5); g.fillStyle = color === acento ? acento : tinta3; g.fillText(nombre, x0t, 0.5);
    g.font = fV; if (sp) g.letterSpacing = '0px'; g.strokeText(valor, x0t + wN + 6, 0.5); g.fillStyle = color || tinta; g.fillText(valor, x0t + wN + 6, 0.5);
    g.restore(); return wN + 6 + wV;
  }
  function cota(g, a, b, fuera, nombre, valor) {      // a, b: extremos (m); fuera: dirección (m) hacia donde se separa la cota
    const A = P(...a), B = P(...b), F = P(a[0] + fuera[0], a[1] + fuera[1], a[2] + fuera[2]);
    let ox = F[0] - A[0], oy = F[1] - A[1]; const ol = Math.hypot(ox, oy) || 1; ox /= ol; oy /= ol;
    const sep = 20, a1 = [A[0] + ox * sep, A[1] + oy * sep], b1 = [B[0] + ox * sep, B[1] + oy * sep], dx = b1[0] - a1[0], dy = b1[1] - a1[1], len = Math.hypot(dx, dy);
    if (len < 12) return;
    const ux = dx / len, uy = dy / len, nx = -uy * 2.6, ny = ux * 2.6, fa = 7, wT = nombre.length * 6.4 + 6 + valor.length * 7.3, sobre = len >= wT + 22;
    const mx = (a1[0] + b1[0]) / 2, my = (a1[1] + b1[1]) / 2, hh = sobre ? (wT + 12) / 2 : 0;
    g.strokeStyle = tinta2; g.fillStyle = tinta2; g.lineWidth = 1; g.beginPath();
    for (const p of [A, B]) { g.moveTo(p[0] + ox * 3, p[1] + oy * 3); g.lineTo(p[0] + ox * (sep + 5), p[1] + oy * (sep + 5)); }      // líneas de referencia
    g.moveTo(a1[0], a1[1]); g.lineTo(mx - ux * hh, my - uy * hh); g.moveTo(mx + ux * hh, my + uy * hh); g.lineTo(b1[0], b1[1]); g.stroke();      // cortada donde va el texto
    g.beginPath(); g.moveTo(a1[0], a1[1]); g.lineTo(a1[0] + ux * fa + nx, a1[1] + uy * fa + ny); g.lineTo(a1[0] + ux * fa - nx, a1[1] + uy * fa - ny); g.closePath();
    g.moveTo(b1[0], b1[1]); g.lineTo(b1[0] - ux * fa + nx, b1[1] - uy * fa + ny); g.lineTo(b1[0] - ux * fa - nx, b1[1] - uy * fa - ny); g.closePath(); g.fill();
    let ang = Math.atan2(dy, dx); if (ang > Math.PI / 2) ang -= Math.PI; else if (ang <= -Math.PI / 2) ang += Math.PI;
    if (sobre) textoCota(g, nombre, valor, mx, my, ang);      // sobre la línea, que se corta
    else { let px = -uy, py = ux; if (px * ox + py * oy < 0) { px = -px; py = -py; } textoCota(g, nombre, valor, mx + px * 12, my + py * 12, ang); }      // cota corta: paralelo a la línea, del lado de afuera
  }
  function encima() {
    const g = ctx(cvE, true), w2 = W / 2;
    if (S2.hlK != null && !S2.an) {      // 0.10.4: producto (o categoría) resaltado desde la leyenda: velo sobre la carga y SUS cajas encima, en orden de pintado (se ven aunque queden detrás); la caché no se toca
      g.fillStyle = veloK; g.fillRect(0, 0, S2.w, S2.h); trazo(g);
      const ps = posDe(S2.hlK); for (let j = 0; j < ps.length && ps[j] < S2.cacheN; j++) pintarCaja(g, ord[ps[j]], 0, 0);
    }
    // aristas de las tres caras cercanas (vidrio): sobre la carga, finas
    g.strokeStyle = 'rgba(70,83,92,.7)'; g.lineWidth = 1; g.beginPath();
    for (const [a, b] of [[[L, 0, -w2], [L, H, -w2]], [[L, H, -w2], [L, H, w2]], [[L, H, w2], [L, 0, w2]], [[L, 0, w2], [L, 0, -w2]], [[0, H, -w2], [L, H, -w2]], [[0, H, w2], [L, H, w2]], [[0, H, -w2], [0, H, w2]], [[0, 0, w2], [L, 0, w2]], [[0, 0, w2], [0, H, w2]]]) {
      const A = P(...a), B = P(...b); g.moveTo(A[0], A[1]); g.lineTo(B[0], B[1]); }
    g.stroke();
    // puerta: el vano con trazo de acento
    g.strokeStyle = acento; g.lineWidth = 2; poli(g, [[L, 0, -pA / 2], [L, pH, -pA / 2], [L, pH, pA / 2], [L, 0, pA / 2]]); g.stroke();
    if (S2.fuente) {      // el texto se escribe cuando la fuente de las cotas ya cargó
      const costado = S2.vista === 'costado', cl = 0.001;
      cota(g, [0, 0, w2], [L, 0, w2], [0, 0, cl], 'Largo', m2K(L) + ' m');
      cota(g, [L, 0, w2], [L, 0, -w2], [cl, 0, 0], 'Ancho', m2K(W) + ' m');
      if (costado) cota(g, [0, 0, w2], [0, H, w2], [-cl, 0, 0], 'Alto', m2K(H) + ' m');
      else cota(g, [L, 0, -w2], [L, H, -w2], [0, 0, -cl], 'Alto', m2K(H) + ' m');      // la medida de la puerta va en la leyenda (trazo azul)
    }
    if (S2.hl >= 0) {      // caja bajo el mouse: su contorno
      const q = S2.hl * 14; g.strokeStyle = tinta; g.lineWidth = 2; g.lineJoin = 'round'; g.beginPath();
      for (let j = 0; j < 6; j++) { if (j) g.lineTo(Q[q + j * 2], Q[q + j * 2 + 1]); else g.moveTo(Q[q], Q[q + 1]); }
      g.closePath(); for (const j of [1, 3, 5]) { g.moveTo(Q[q + 12], Q[q + 13]); g.lineTo(Q[q + j * 2], Q[q + j * 2 + 1]); } g.stroke();
    }
  }
  // ---- controles (0.10.4: en la barra única; marcar() los conecta con vista(), pared() y recargar()) y leyenda
  const ac = new AbortController(), o = { signal: ac.signal }, barraK = box && box.querySelector('.k81-barra');
  const rango = barraK && barraK.querySelector('.k81-pared input'), etq = barraK && barraK.querySelector('.k81-pared-n'), rep = barraK && barraK.querySelector('[data-k81rep]'), lblP = rango && rango.closest('.k81-pared');
  const veloK = /^#[0-9a-f]{6}$/i.test(fondo) ? mezcla(fondo, 0, 0.8) : 'rgba(244,247,249,.8)';
  function barra() {
    if (!barraK) return;
    barraK.querySelectorAll('[data-k81v2d]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k81v2d === S2.vista));
    const N = Math.max(1, Math.min(M, S2.N)), uno = par.tarimas ? 'Tarima' : 'Pared', varios = par.tarimas ? 'las tarimas' : 'las paredes';      // 0.10.7: con tarimas, el corte va por tarima
    const largo = M ? `Se muestran ${varios} 1 a ${N} de ${M}: la carga hasta ${m2K(paredX1[N - 1])} m desde el fondo` : '';
    if (rango) { rango.max = Math.max(1, M); rango.value = Math.max(1, S2.N); rango.disabled = M < 2; rango.setAttribute('aria-valuetext', M ? `${uno} ${N} de ${M}, hasta ${m2K(paredX1[N - 1])} m` : 'Sin carga'); }
    if (etq) etq.textContent = M ? `${uno} ${nfK.format(N)} de ${nfK.format(M)}` : 'Sin carga';
    if (lblP) lblP.title = largo;
    if (rep) { etqRep(rep, !!S2.an); rep.disabled = !n; }
  }
  const ley = leyendaK81(cont, k, key => { if (S2.an || key === S2.hlK) return; S2.hlK = key; encima(); }, plan.tarima);
  ley.pintar(modoC); el.after(ley.dom);
  // ---- llenado animado (un solo rAF a la vez)
  let raf = 0;
  function parar() { if (!S2.an) return; S2.an = null; cancelAnimationFrame(raf); raf = 0; extender(n); S2.N = M; volcar(); barra(); }
  function cuadro(t) {
    raf = 0; const an = S2.an; if (!an) return;
    const e = t - an.t0, V = LLENADO.vuelo;
    while (an.iFin < n && inicio[an.iFin] <= e) an.iFin++;
    let ini = S2.cacheN; while (ini < an.iFin && inicio[ini] + V <= e) ini++;
    extender(ini);
    const g = volcar(); g.setTransform(S2.dpr, 0, 0, S2.dpr, 0, 0); trazo(g);
    const r = S2.ej.r, u = S2.ej.u;
    for (let p = ini; p < an.iFin; p++) {      // en vuelo: entran desde la puerta y aparecen
      const uu = Math.min(1, (e - inicio[p]) / V), qq = 1 - uu, ee = 1 - qq * qq * qq, dxm = (1 - ee) * 1.4;
      g.globalAlpha = Math.min(1, uu * 2.5); pintarCaja(g, ord[p], S2.s * r[0] * dxm, -S2.s * u[0] * dxm);
    }
    g.globalAlpha = 1;
    const N = an.iFin ? par.pared[ord[an.iFin - 1]] + 1 : 1; if (N !== S2.N) { S2.N = N; barra(); }
    if (ini >= n) { S2.an = null; S2.N = M; volcar(); barra(); return; }
    raf = requestAnimationFrame(cuadro);
  }
  function recargar() {
    if (S2.an) { parar(); return; }      // mientras corre, el botón la omite
    if (S2.hlK != null) { S2.hlK = null; ley.soltar(); encima(); }      // el resaltado de la leyenda se suelta al repetir el llenado
    if (!n || MOV_REDUCIDO()) { mostrar(M); return; }
    base(); S2.N = 1; S2.an = { t0: performance.now(), iFin: 0 }; barra(); raf = requestAnimationFrame(cuadro);
  }
  // ---- hover / toque: la caja de más adelante bajo el puntero (orden inverso de pintado) y su tooltip
  const dentro = (q, px, py) => { let sg = 0; for (let j = 0; j < 6; j++) { const a = j, b = (j + 1) % 6, c = (Q[q + b * 2] - Q[q + a * 2]) * (py - Q[q + a * 2 + 1]) - (Q[q + b * 2 + 1] - Q[q + a * 2 + 1]) * (px - Q[q + a * 2]); if (c) { const s = c > 0 ? 1 : -1; if (sg && s !== sg) return false; sg = s; } } return true; };
  function buscar(cx, cy) {
    if (S2.an) return -1;
    const r = cv.getBoundingClientRect(), x = cx - r.left, y = cy - r.top, hasta = S2.cacheN;
    for (let p = hasta - 1; p >= 0; p--) { const i = ord[p], b = i * 4; if (x < BB[b] || y < BB[b + 1] || x > BB[b + 2] || y > BB[b + 3]) continue; if (dentro(i * 14, x, y)) return i; }
    return -1;
  }
  let pend = null, rafH = 0;
  function resaltar(i, cx, cy) {
    if (i === S2.hl && i >= 0) { if (tip && !tip.hidden) ponerTipK(tip, cx, cy); return; }
    S2.hl = i; encima();
    if (i < 0) { if (tip) tip.hidden = true; return; }
    const it = cajas[i].it;
    if (tip) { tip.innerHTML = ops.tipHtml ? ops.tipHtml(it, cont.porItem.get(it) || 0, k) : ''; marcarTip(tip, colorItem(it, modoC)); ponerTipK(tip, cx, cy); }
  }
  el.addEventListener('pointermove', ev => { if (ev.pointerType !== 'mouse') return; pend = ev; if (!rafH) rafH = requestAnimationFrame(() => { rafH = 0; const e = pend; pend = null; if (e) resaltar(buscar(e.clientX, e.clientY), e.clientX, e.clientY); }); }, o);
  el.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') { pend = null; resaltar(-1); } }, o);
  el.addEventListener('pointerup', ev => { if (ev.pointerType !== 'mouse') resaltar(buscar(ev.clientX, ev.clientY), ev.clientX, ev.clientY); }, o);
  // ---- primer dibujo, fuente de las cotas y cambios de ancho
  let ancho0 = el.clientWidth;
  const t0 = performance.now(); disponer(); base(); encima(); barra(); recargar(); if (!S2.an) mostrar(M); K81.ms2D = performance.now() - t0;
  const fuente = document.fonts && document.fonts.load ? Promise.race([Promise.all([document.fonts.load(`500 12px ${fam}`), document.fonts.load(`600 10px ${fam}`)]), new Promise(r => setTimeout(r, 800))]).catch(() => null) : Promise.resolve();
  fuente.then(() => { if (ac.signal.aborted) return; S2.fuente = true; encima(); });
  const ro = new ResizeObserver(() => { const w = el.clientWidth; if (w && Math.abs(w - ancho0) > 1) { ancho0 = w; const N = S2.an ? M : S2.N; parar(); disponer(); base(); mostrar(N); S2.hl = -1; encima(); if (tip) tip.hidden = true; } });
  ro.observe(el);
  return {
    modo: '2d', camara() {}, recargar, animando: () => !!S2.an,
    destruir() { ro.disconnect(); ac.abort(); cancelAnimationFrame(raf); cancelAnimationFrame(rafH); S2.an = null; [cv, cvE, cache].forEach(c => { c.width = c.height = 0; }); cv.remove(); cvE.remove(); ley.destruir(); el.style.height = ''; el.style.minHeight = ''; el.style.touchAction = ''; if (tip) tip.hidden = true; },
    medir: () => ({ cajas: n, paredes: M, tarimas: nT, libres: nL, altoUtil: hU, pared: S2.N, vista: S2.vista, pintadas: S2.cacheN, msDibujo: K81.ms2D, alto: S2.h, dpr: S2.dpr, fuente: S2.fuente, nodos: el.getElementsByTagName('*').length, colorModo: modoC, resaltado: S2.hlK }),
    // 0.10.4: cambiar de modo de color vuelve a pintar la caché una vez (mismas posiciones); resaltar solo pinta la capa de encima
    color(c) { if (c !== 'cat' && c !== 'prod') return modoC; if (c === modoC) return modoC; modoC = c; S2.hlK = null; ley.pintar(c); const N = S2.an ? M : S2.N; parar(); base(); mostrar(N); encima(); if (tip) tip.hidden = true; return modoC; },
    resaltar(key) { if (S2.an) return; S2.hlK = key == null ? null : key; encima(); },
    claves: () => [...new Set(modoC === 'prod' ? kP : kC)],
    redibujar() { parar(); disponer(); base(); mostrar(S2.N); S2.hl = -1; encima(); },
    vista(v) { if (VISTAS2D[v]) { S2.vista = K81.v2d = v; parar(); disponer(); base(); mostrar(S2.N); encima(); } return S2.vista; },
    pared(N) { parar(); mostrar(Math.max(0, Math.min(M, N))); return S2.N; },
  };
}
  return { cargarTres, empacar, acomodoPiso, capacidadK, usoCont, escena3D, escena2D, pintarVista, barraHtml, lineasCaja, notaLeyenda, pieLeyenda, modo, hayWebGL, textoMedida: textoMedidaK, tipoMedida: tipoMedidaK, cmCaja: cmCajaK,
    modoColor, colorProducto, claveProducto, muestra: muestraK, paletaProducto: PAL_PROD.slice() };      // 0.10.4: color por producto (un estándar)
}

/* app_5_contenedor.js · ÓRDENES Y CONTENEDOR DEL PAÍS (dueño: agente ORDENES; especificación §2.4).
   Pestaña Órdenes (pintarOrdenes, ordCarga: "Cómo va cargado" de la orden), plan de carga de la orden (planPedido3D), vista Contenedores de antes
   (pintarContenedor: solo sin el módulo de la web) y lo que otras áreas leen de la propuesta de compra (p097De, cont097...). El núcleo de la escena
   (nucleo3D: empacar, escena3D, escena2D, pintarVista) vive en app_6_escena.js (agente CONTENEDOR), que va antes en archivos_portal.json. */
/* ======================================================================================================
   0.5.0 · Contenedores 3D (exportación)
   Escena three.js (import map en la plantilla → jsdelivr three@0.160.0), medidas reales en metros, una InstancedMesh para todas las cajas.
   Datos: D.exportacion (contenedores, empaques, órdenes) cuando el generador los trae; si no, contenedores ISO y empaques de ejemplo,
   marcados en pantalla como "ejemplo". Carga por paredes: desde el fondo hacia la puerta, piso por piso, sin pasar la altura útil.
   ====================================================================================================== */
const EXPO = D.exportacion || null;
const C3 = { tipo: null, fuente: 'kam', desde: null, hasta: null, clase: null, prod: '', pres: '', orden: '', color: 'cat', idx: 0, plan: null, escena: null, tres: null };
const CONT_ISO = [      // respaldo sin exportacion.contenedores: medidas interiores ISO 668 típicas (mm) y carga útil típica (kg), marcadas "Ejemplo"
  { id: "20' estándar", nombre: "20' estándar", largo: 5898, ancho: 2352, alto: 2393, puertaAncho: 2340, puertaAlto: 2280, pesoMax: 28200 },
  { id: "40' estándar", nombre: "40' estándar", largo: 12032, ancho: 2352, alto: 2393, puertaAncho: 2340, puertaAlto: 2280, pesoMax: 26700 },
  { id: "40' High Cube", nombre: "40' High Cube", largo: 12032, ancho: 2352, alto: 2698, puertaAncho: 2340, puertaAlto: 2585, pesoMax: 26500 },
];
const mm = v => { const n = +v; return isFinite(n) && n > 0 ? (n < 50 ? n * 1000 : n) : null; };      // acepta metros o milímetros
function contenedores() {
  const xs = EXPO && Array.isArray(EXPO.contenedores) ? EXPO.contenedores : null;
  if (!xs || !xs.length) return { lista: CONT_ISO, ejemplo: true };
  const lista = xs.map((x, i) => ({ id: String(x.tipo || x.TIPO || x.id || x.codigo || 'C' + i), nombre: String(x.tipo || x.TIPO || x.nombre || x.id || 'Contenedor ' + (i + 1)),
    largo: mm(x.largoMm ?? x.largoM ?? x.largoIntM ?? x.LARGO_INT_M ?? x.largo), ancho: mm(x.anchoMm ?? x.anchoM ?? x.anchoIntM ?? x.ANCHO_INT_M ?? x.ancho), alto: mm(x.altoMm ?? x.altoM ?? x.altoIntM ?? x.ALTO_INT_M ?? x.alto),
    puertaAncho: mm(x.puertaAnchoMm ?? x.puertaAnchoM ?? x.PUERTA_ANCHO_M ?? x.puertaAncho), puertaAlto: mm(x.puertaAltoMm ?? x.puertaAltoM ?? x.PUERTA_ALTO_M ?? x.puertaAlto),
    pesoMax: +(x.pesoMaxKg ?? x.pesoMax ?? x.cargaMaxKg ?? x.CARGA_MAX_KG) || null, sugerencia: x.usarEnSugerencia !== false, orden: +x.orden || i + 1,
    tarimas: +x.tarimas || null, m3Util: +x.m3Util || null, m3Tope: +x.m3Tope || null, manda: x.manda || null }))      // 0.10.7: tarimas y m³ útiles del motor
    .filter(x => x.largo && x.ancho && x.alto).sort((a, b) => (a.orden || 0) - (b.orden || 0));
  return lista.length ? { lista, ejemplo: false } : { lista: CONT_ISO, ejemplo: true };
}
/* tipo inicial desde los datos: el contenedor que más sugiere BI en espacioOrdenes (T_ESPACIO_ORDENES); si no hay, el de mayor volumen
   entre los que se usan en la sugerencia. Nada fijo en el código. */
function tipoInicial(lista) {
  const cnt = new Map();
  ((EXPO && EXPO.espacioOrdenes) || []).forEach(o => { const s = String(o.contenedorSugerido || ''); const k = lista.filter(x => s.includes(x.id)).sort((a, b) => b.id.length - a.id.length)[0]; if (k) cnt.set(k, (cnt.get(k) || 0) + 1); });
  if (cnt.size) return [...cnt.entries()].sort((a, b) => b[1] - a[1])[0][0];
  const cand = lista.filter(x => x.sugerencia !== false);
  return (cand.length ? cand : lista).reduce((a, b) => (b.largo * b.ancho * b.alto > a.largo * a.ancho * a.alto ? b : a));
}
/* empaque de embarque de un código: exportacion.empaques[cod] (T_EMPAQUES). medidas "reales" = largo × ancho × alto (cm);
   si no, cubo equivalente del m³ por caja (ladoCuboCm = M3_CAJA^(1/3)), marcado "medidas estimadas desde m³". Sin datos: tamaño estimado. */
function hashTxt(s) { let h = 2166136261; for (const ch of String(s)) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); } return h >>> 0; }
function empaque(p, c) {
  const emp = EXPO && EXPO.empaques, e = !emp ? null : Array.isArray(emp) ? emp.find(x => String(x.cod || x['COD. PRODUCTO'] || '').trim() === c.cod) : (emp[c.cod] || emp[p.clase + '__' + c.cod]);
  if (e) {
    const cm = v => (+v > 0 ? +v * 10 : null), pzCaja = +(e.pzPorCaja ?? e.piezasPorCaja ?? e.PIEZAS_POR_CAJA) || c.pzPorU || 1, pesoR = +(e.pesoKg ?? e.peso ?? e.PESO_KG), peso = pesoR > 0 ? pesoR : 0, sinPeso = !(pesoR > 0);
    const L = mm(e.largoMm) || cm(e.largoCm ?? e.LARGO_CM), A = mm(e.anchoMm) || cm(e.anchoCm ?? e.ANCHO_CM), H = mm(e.altoMm) || cm(e.altoCm ?? e.ALTO_CM);
    if (L && A && H) return { largo: L, ancho: A, alto: H, peso, pzCaja, ejemplo: false, sinPeso };
    const m3 = +(e.m3Caja ?? e.M3_CAJA ?? e.M3_CAJA_NOMINAL), lado = cm(e.ladoCuboCm) || (m3 > 0 ? Math.cbrt(m3) * 1000 : null);
    if (lado) return { largo: lado, ancho: lado, alto: lado, peso, pzCaja, ejemplo: false, cubo: true, sinPeso };
    const h = hashTxt(c.cod);
    return { largo: 480 + h % 160, ancho: 300 + (h >> 8) % 120, alto: 220 + (h >> 16) % 180, peso, pzCaja, ejemplo: false, estimada: true, sinPeso };
  }
  const h = hashTxt(c.cod), pz = c.pzPorU || 1;
  return { largo: 480 + h % 160, ancho: 300 + (h >> 8) % 120, alto: 220 + (h >> 16) % 180, peso: Math.round((2 + pz * 0.04) * 10) / 10, pzCaja: pz, ejemplo: !EXPO, estimada: !!EXPO };
}
const etiquetaMedida = it => it.ejemplo ? ' (ejemplo)' : it.aTarima ? (it.estimada ? ' (sin medidas ni m³: tamaño estimado, acomodado a la tarima)' : ' (medida estimada: su m³, acomodado a la tarima)')
  : it.cubo ? ' (medida estimada: cubo de m³)' : it.estimada ? ' (sin medidas ni m³: tamaño estimado)' : '';      // 081-CONT: mismo texto que el 2D/3D; 0.10.7: aTarima
const capacidadBI = (cod, tipo) => { const x = EXPO && EXPO.capacidad && EXPO.capacidad[cod]; return x ? x[tipo] || null : null; };
/* órdenes reales para la vista 3D, separadas por fuente:
   · "programados" = pedidos programados (productos[].pedidosProgramados.ordenes; cajas = lo pedido);
   · "transito"    = en tránsito que cuenta como inventario (productos[].transito.ordenes).
   Sin esos campos se cae a exportacion.ordenes con programado / cuentaInventario. */
function ordenesFuente(p, f) {
  const k = f === 'transito' ? 'transito' : 'pedidosProgramados';
  if (p[k] && Array.isArray(p[k].ordenes)) return p[k].ordenes;
  if (!EXPO || !Array.isArray(EXPO.ordenes)) return [];
  return EXPO.ordenes.filter(o => { const n = normOrden(o); return String(n.clase).toUpperCase() === p.clase.toUpperCase() && p.codigos.some(c => c.cod === n.cod) && (f === 'transito' ? o.cuentaInventario === true : o.programado === true); });
}
const mesOrden = o => { const n = normOrden(o); return n.mes || String(n.eta).slice(0, 7); };
const esFuenteOrden = f => f === 'transito' || f === 'programados';
const hayOrdenes = f => P.some(p => ordenesFuente(p, f).length);
function mesesFuente(f) {
  if (esFuentePedido(f)) return P3D() ? P3D().meses3D(C3.clase, f) : [];      // O11-3D
  if (f === 'kam') return MV.slice();
  if (f === 'alg') return MF.slice();
  const s = new Set(); P.forEach(p => ordenesFuente(p, f).forEach(o => { const m = mesOrden(o); if (/^\d{4}-\d{2}$/.test(m)) s.add(m); }));
  return [...s].sort();
}
/* lista de órdenes de la clase para el filtro "Orden" (más cajas primero) */
function ordenesClase(f, cl, ms) {
  const g = new Map();
  P.filter(p => p.clase === cl).forEach(p => ordenesFuente(p, f).forEach(o => { const n = normOrden(o); if (ms && !ms.includes(mesOrden(o))) return; const x = g.get(n.orden) || { orden: n.orden, cliente: o.cliente || '', cajas: 0, mes: mesOrden(o) }; x.cajas += n.cajas || 0; g.set(n.orden, x); }));
  return [...g.values()].sort((a, b) => b.cajas - a.cajas);
}
const PAL3 = ['#149CDC', '#D9661A', '#1A7F37', '#6250D6', '#C5281C', '#B07A00', '#2E8B8B', '#D35D8A', '#5D6A73', '#7A9A01', '#8E44AD', '#0A5E8A'];      // tonos bien separados entre vecinos
function colorDe(p) {
  if (C3.color === 'cat') return colorCatC3(p.cat || 'Sin categoría');      // O11-3D: la misma paleta que el dibujo de la barra y de la orden
  return PAL3[hashTxt(p.id) % PAL3.length];
}

/* cajas a cargar con los filtros vigentes */
function itemsCarga() {
  const ms = mesesFuente(C3.fuente).filter(m => m >= C3.desde && m <= C3.hasta), out = [];
  P.filter(p => p.clase === C3.clase && (!C3.prod || p.id === C3.prod)).forEach(p => p.codigos.forEach(c => {
    if (C3.pres && presDe(c).toLowerCase() !== C3.pres) return;
    const e = empaque(p, c);
    let cajas = 0, pz = 0;
    if (esFuenteOrden(C3.fuente)) {      // órdenes reales: cajas tal como vienen (pedidas o que viajan) y sus piezas
      ordenesFuente(p, C3.fuente).forEach(o => { const n = normOrden(o); if ((n.cod || p.principal) !== c.cod || !ms.includes(mesOrden(o)) || (C3.orden && n.orden !== C3.orden)) return; cajas += n.cajas || 0; pz += n.piezas || (n.cajas || 0) * e.pzCaja; });
      cajas = Math.ceil(cajas - 1e-9);
    } else {
      let u = 0;
      if (C3.fuente === 'kam') u = ms.reduce((a, m) => a + kamU(c, m), 0);
      else { if (c.cod !== p.principal || !c.pzPorU) return; u = ms.reduce((a, m) => a + (p.alg[m] || 0), 0) / c.pzPorU; }
      pz = u * (c.pzPorU || 1); cajas = Math.ceil(pz / (e.pzCaja || 1) - 1e-9);
    }
    if (cajas > 0) out.push(Object.assign({ p, c, cajas, piezas: Math.round(pz), color: colorCatC3(p.cat || 'Sin categoría') }, e));      // 0.10.4: it.color = categoría; el color por producto lo pone la escena (N3.colorProducto)
  }));
  return out.sort((a, b) => b.alto - a.alto || b.largo * b.ancho - a.largo * a.ancho);
}
/* plan de carga: núcleo 3D. 0.10.7: cajas sobre tarimas y hasta los m³ útiles del motor (tarimas y tope de uso del 95 %); antes, el factor de
   llenado de T_PARAMETROS_EXPORTACION (retirado). Datos sin tarimas (de antes de la 0.10.7): sin tarimas y sin tope, como el dibujo físico. */
const N3 = nucleo3D();
const tarimaExpo = () => { const t = EXPO && EXPO.tarima; return t && t.largoM > 0 && t.anchoM > 0 && t.altoM >= 0 && t.utilMax > 0 ? t : null; };
function cfgCarga(k, vMax) {
  const t = tarimaExpo(); if (!t) return null;
  return { tarima: t, tarimas: k.tarimas, vMax: vMax != null ? vMax : (k.m3Util || (N3.capacidadK(k, t, k.tarimas) || {}).m3Util) };
}
function empacar(items, k) { return N3.empacar(items, k, cfgCarga(k)); }
const capK = x => x.m3Util || x.largo * x.ancho * x.alto / 1e9;
/* texto de la capacidad: "cajas sobre 22 tarimas de 1,20 × 1,00 m, sin pasar el 95 % del volumen" */
function textoTarimas(n) { const t = tarimaExpo(); return t ? `cajas sobre ${n ? fN(n) + ' ' : ''}tarimas de ${nf2.format(t.largoM)} × ${nf2.format(t.anchoM)} m, sin pasar el ${nf.format(t.utilMax * 100)} % del volumen` : ''; }
/* ---------- O11-3D (0.9.14-CONT, 1-dic-2026) · la próxima orden y "Mi pedido" dentro del 3D ----------
   Pedido del usuario (captura de HONDURAS en Contenedores): "¿por qué no puedo ver la próxima orden dentro del contenedor? ¿Qué es 'pronóstico
   estimado' entonces? Creo que no hay cohesión entre estas dos secciones".
   - Fuentes nuevas: "Próxima orden (propuesta)" (primera y elegida sola si el país tiene orden) y "Mi pedido (simulación)" (si el KAM guardó una
     en "Armar mi pedido"). Los datos los da app_4 (window.O11.pedido3D: cajas por producto de la orden y la combinación de contenedores).
   - Se cuenta como el motor: cada contenedor de la combinación (pueden ser de tipos distintos) recibe cajas por su m³ hasta su capacidad útil
     (0.10.7: cajas sobre tarimas, sin pasar el tope de uso) y el más chico va al final; el acomodo físico usa ese mismo volumen + la tolerancia del 3 % (sin pasar el tope). Si los cubos
     estimados no entran en el dibujo, se avisa cuántas cajas sobran: nunca se abre un contenedor que la orden no tiene.
   - Sin app_4 (portal de revisión) o sin propuesta en los datos, el 3D queda como antes. */
const P3D = () => (window.O11 && window.O11.pedido3D) ? window.O11 : null;
const esFuentePedido = f => f === 'orden' || f === 'mipedido';
const FUENTES3_TXT = {
  orden: ['Próxima orden (propuesta)', 'Las cajas de la próxima orden del país según el cálculo de pedido sugerido: cuándo pedir (cobertura y días mínimos), cuánto (lo que falta para el objetivo) y en qué contenedores (contenedor óptimo). Propuesta sin validar.'],
  mipedido: ['Mi pedido (simulación)', 'Lo que armaste en "Armar mi pedido": tus contenedores y su carga. Se guarda solo en este navegador.'],
  kam: ['Tu forecast (lo que capturaste)', 'Lo que capturaste en "Capturar forecast" para los meses elegidos, pasado a cajas. No es una orden: sirve para ver cuánto espacio ocupa tu forecast.'],
  alg: ['Pronóstico del algoritmo', 'Lo que el modelo estadístico proyecta con la venta de 3, 6 y 12 meses y la temporada, sin el ajuste del KAM. Sirve para comparar con tu forecast.'],
  programados: ['Pedidos ya hechos, sin facturar', 'Pedidos abiertos que todavía no se facturan (Softland y el libro de validación de órdenes).'],
  transito: ['Facturado, en camino', 'Facturas que ya salieron y todavía no llegan al distribuidor.'] };
function fuentes3() {      // [valor, deshabilitada, motivo]
  const o = P3D(), cl = C3.clase, prop = o && o.tienePropuesta(cl), ord = o ? o.meses3D(cl, 'orden') : [], mio = o ? o.meses3D(cl, 'mipedido') : [];
  return [...(prop ? [['orden', !ord.length, ord.length ? '' : (o.sinOrden3D(cl) || 'sin orden en estos meses')]] : []), ...(mio.length ? [['mipedido', false, '']] : []),
    ['kam', false, ''], ['alg', false, ''], ['programados', !hayOrdenes('programados'), 'Sin órdenes de esta fuente en los datos'], ['transito', !hayOrdenes('transito'), 'Sin órdenes de esta fuente en los datos']];
}
function fuenteAutoC3() {      // sin elección del KAM, la próxima orden; si el país no tiene, su forecast
  const o = P3D(), cl = C3.clase, ord = o ? o.meses3D(cl, 'orden') : [], mio = o ? o.meses3D(cl, 'mipedido') : [];
  if (C3.fuenteAuto === undefined || C3.fuente === C3.fuenteAuto) { C3.fuente = ord.length ? 'orden' : 'kam'; C3.fuenteAuto = C3.fuente; }
  if (C3.fuente === 'orden' && !ord.length) { C3.fuente = 'kam'; C3.fuenteAuto = 'kam'; }
  if (C3.fuente === 'mipedido' && !mio.length) { C3.fuente = ord.length ? 'orden' : 'kam'; C3.fuenteAuto = C3.fuente; }
}
function colorCatC3(cat) { const ord = ordenCategorias() || [...new Set(P.map(x => x.cat))].sort(), i = ord.indexOf(cat); return PAL3[(i >= 0 ? i : hashTxt(cat)) % PAL3.length]; }
/* plan de carga de una orden: el reparto por m³ del motor entre los contenedores de la combinación y el acomodo físico de cada uno */
function planPedido3D(ped, lista) {
  const nh = s => String(s || '').toUpperCase().replace(/\s+/g, ' ').trim(), tol = ped.tolerancia ?? 0.03;
  const kDe = (t, cap) => lista.find(x => nh(x.id) === nh(t) || nh(x.nombre) === nh(t)) || lista.slice().sort((a, b) => Math.abs(capK(a) - cap) - Math.abs(capK(b) - cap))[0];
  const items = ped.items.map(x => { const p = PID[x.id]; if (!p || !(x.cajas > 0)) return null;
    const cod = (p.caja && p.caja.cod) || p.principal, c = p.codigos.find(cc => cc.cod === cod) || p.codigos[0] || { cod, pzPorU: p.uPz };
    let e = empaque(p, c); const lado = Math.cbrt(x.m3Caja) * 1000;
    if (e.cubo || e.estimada || e.ejemplo) e = Object.assign({}, e, { largo: lado, ancho: lado, alto: lado, cubo: true, estimada: false, ejemplo: false });      // el mismo m³ por caja que usó el motor
    return Object.assign({}, e, { p, c, cajas: x.cajas, piezas: x.pz, pzCaja: x.pz / x.cajas, m3Caja: x.m3Caja, color: colorCatC3(p.cat || 'Sin categoría') }); }).filter(Boolean);
  const resto = items.map(it => it.cajas), n = ped.tipos.length;
  const unidades = ped.tipos.map((t, j) => {
    const cap = ped.caps[j], k = kDe(t, cap), ult = j === n - 1, asig = new Map(); let m3 = 0;
    items.forEach((it, i) => { if (!resto[i]) return; const cabe = ult ? resto[i] : Math.max(0, Math.floor((cap - m3) / it.m3Caja + 1e-9)), t2 = Math.min(resto[i], cabe); if (t2 > 0) { asig.set(it, t2); resto[i] -= t2; m3 += t2 * it.m3Caja; } });
    const sub = [...asig.entries()].map(([it, cj]) => Object.assign({}, it, { cajas: cj, piezas: Math.round(cj * it.pzCaja) })).sort((a, b) => b.alto - a.alto || b.largo * b.ancho - a.largo * a.ancho);
    // el volumen útil del motor + la tolerancia, no un contenedor nuevo; 0.10.7: sobre tarimas y sin pasar el tope del 95 % (m3Tope)
    const tope = ped.topes && ped.topes[j] != null ? ped.topes[j] : k.m3Tope, vMax = Math.min(cap * (1 + tol), tope != null ? tope : Infinity);
    const conT = !!tarimaExpo(), volK = k.largo * k.ancho * k.alto, pl = conT ? N3.empacar(sub, k, cfgCarga(k, vMax)) : N3.empacar(sub, k, cap * 1e9 * (1 + tol) / volK);
    const cont = pl.conts[0] || { cajas: [], peso: 0, vol: 0, porItem: new Map(), tarimas: [] }, cajas = sub.reduce((a, it) => a + it.cajas, 0);
    return { tipo: t, k, cap, m3, cajas, piezas: sub.reduce((a, it) => a + it.piezas, 0), sobran: cajas - cont.cajas.length, tarimas: (cont.tarimas || []).length,
      items: sub,      // 0.10.9: lo que la orden manda en este contenedor (cajas por producto), para el manifiesto de carga
      sub: conT ? { conts: [cont], noCaben: pl.noCaben, vol: pl.vol, k, tarima: pl.tarima } : { conts: [cont], noCaben: pl.noCaben, vol: cap * 1e9, k } };
  });
  return { pedido: true, unidades, conts: unidades.map(u => u.sub.conts[0]), k: unidades.length ? unidades[0].k : lista[0], vol: unidades.length ? unidades[0].sub.vol : 1, noCaben: [], items };
}
/* 0.10.4: la leyenda (por categoría o por producto) la dibuja la escena de app_6 debajo del dibujo, en 2D y en 3D (leyendaPedido y leyenda3 se fueron). */
function fuentesHtml3() {
  const fs = fuentes3();
  return `<div class="c3-f c3-fuentes"><span id="c3-fuente-l">Qué cargar</span><div class="seg" role="group" aria-labelledby="c3-fuente-l">${fs.map(([v, dis, mot]) => `<button type="button" data-c3fuente="${esc(v)}" aria-pressed="${v === C3.fuente}"${dis ? ' disabled' : ''} title="${esc(FUENTES3_TXT[v][1] + (dis && mot ? ' · ' + mot : ''))}">${esc(FUENTES3_TXT[v][0])}</button>`).join('')}</div></div>`;
}
function queVes3(ped) {
  const f = C3.fuente, t = FUENTES3_TXT[f], o = P3D(), sin = o && o.tienePropuesta(C3.clase) && !o.meses3D(C3.clase, 'orden').length ? o.sinOrden3D(C3.clase) : '';
  return `<p class="c3-que"><b>Estás viendo: ${esc(t[0])}${ped ? ' · ' + esc(ml(ped.mes)) : ''}.</b> ${esc(t[1])}</p>
    ${sin ? `<p class="aviso info c3-sin"><b>${esc(C3.clase)} no tiene orden en estos meses:</b> ${esc(sin)}.</p>` : ''}
    <details class="c3-dif"><summary>¿En qué se diferencia cada fuente?</summary><ul>${fuentes3().map(([v]) => `<li><b>${esc(FUENTES3_TXT[v][0])}:</b> ${esc(FUENTES3_TXT[v][1])}</li>`).join('')}</ul></details>`;
}
function pintarPedido3D(box, ms, lista, ejemplo) {
  const ped = P3D().pedido3D(C3.clase, C3.desde, C3.fuente);
  if (!ped) { box.innerHTML = `<section class="panel c3" aria-labelledby="c3-t"><div class="panel-h"><h2 id="c3-t">Contenedores</h2></div>${fuentesHtml3()}${queVes3(null)}<p class="c3-msg">Sin orden para ${esc(C3.clase)} en ${esc(ml(C3.desde))}.</p></section>`; return; }
  const plan = planPedido3D(ped, lista); C3.plan = plan; if (C3.idx >= plan.unidades.length) C3.idx = 0;
  const u = plan.unidades[C3.idx], n = plan.unidades.length, pct = x => nf.format(Math.round(x * 100)) + ' %', capT = ped.caps.reduce((a, b) => a + b, 0), sob = plan.unidades.reduce((a, x) => a + x.sobran, 0);
  const sel = (id, lbl, opts, val) => `<label class="c3-f"><span>${lbl}</span><select id="${id}">${opts.map(([v, t]) => `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const pesoT = plan.items.reduce((a, it) => a + it.cajas * it.peso, 0), sinPeso = plan.items.every(it => it.sinPeso);
  box.innerHTML = `<section class="panel c3" aria-labelledby="c3-t" data-c3pedido="${esc(C3.fuente)}" data-cajas="${ped.cajas}" data-pz="${ped.pz}" data-m3="${ped.m3}" data-combo="${esc(ped.combo)}" data-tipos="${esc(plan.unidades.map(x => x.tipo).join('|'))}" data-ucajas="${plan.unidades.reduce((a, x) => a + x.cajas, 0)}" data-um3="${plan.unidades.reduce((a, x) => a + x.m3, 0)}" data-ull="${plan.unidades.map(x => (x.m3 / x.cap).toFixed(4)).join('|')}" data-sobran="${sob}" data-dibujadas="${plan.unidades.reduce((a, x) => a + x.sub.conts[0].cajas.length, 0)}">
    <div class="panel-h"><h2 id="c3-t">Contenedores</h2><span class="nota">${esc(ped.combo)} · capacidad útil ${nf1.format(capT)} m³${tarimaExpo() ? ` (${textoTarimas()}); hasta ${nf.format((ped.tolerancia ?? 0.03) * 100)} % más cuenta como lleno, sin pasar ese tope` : ''}</span></div>
    ${fuentesHtml3()}
    ${queVes3(ped)}
    ${sob > 0 ? `<p class="aviso c3-sobran" data-sobran="${sob}"><b>En el dibujo sobran ${fN(sob)} cajas</b> porque las medidas por caja son estimadas (${tarimaExpo() ? 'su m³ por caja, acomodado a las tarimas' : 'cubo del m³ por caja'}). Por m³, la ${C3.fuente === 'orden' ? 'orden' : 'carga'} entra en ${esc(ped.combo)}: no hace falta otro contenedor. Melissa confirma las medidas reales.</p>` : ''}
    <div class="c3-filtros">
      ${sel('c3-desde', C3.fuente === 'orden' ? 'Mes de la orden' : 'Mes', ms.map(m => [m, ml(m)]), C3.desde)}
      ${sel('c3-clase', 'Distribuidor', D.clases.map(c => [c, c]), C3.clase)}
      ${C3.fuente === 'orden' ? `<div class="c3-f"><span>&nbsp;</span><button type="button" class="btn" data-c3verorden="${esc(C3.clase)}" data-mes="${esc(C3.desde)}">Ver la orden completa</button></div>` : ''}
    </div>
    <div class="c3-kpis">
      <div><span>Cajas a cargar</span><b data-c3k="cajas">${fN(ped.cajas)}</b><small>${fN(ped.pz)} pz · ${nf1.format(ped.m3)} m³ · ${sinPeso ? 'peso sin dato' : fN(pesoT) + ' kg'}</small></div>
      <div><span>Contenedores ${C3.fuente === 'orden' ? 'de la orden' : 'de tu pedido'}</span><b data-c3k="n">${fN(n)}</b><small>${esc(ped.combo)}</small></div>
      <div><span>Contenedor ${C3.idx + 1} de ${n}</span><b>${fN(u.cajas)} cajas</b><small>${esc(u.tipo)} · ${nf1.format(u.m3)} de ${nf1.format(u.cap)} m³${u.tarimas ? ' · ' + fN(u.tarimas) + ' de ' + fN((u.sub.tarima || {}).n || u.tarimas) + ' tarimas con carga' : ''}</small></div>
      <div><span>Ocupación de este contenedor</span><b data-c3k="ll">${pct(u.m3 / u.cap)}</b><small>de la capacidad útil, como el cálculo de la orden</small><span class="c3-bar" aria-hidden="true"><i style="width:${Math.min(100, u.m3 / u.cap * 100).toFixed(1)}%"></i></span></div>
    </div>
    ${n > 1 ? `<nav class="c3-nav" aria-label="Contenedores">${plan.unidades.map((x, i) => `<button type="button" class="c3-mini" data-c3idx="${i}" aria-pressed="${i === C3.idx}" aria-label="Contenedor ${i + 1}, ${esc(x.tipo)}: ${fN(x.cajas)} cajas, ${pct(x.m3 / x.cap)} de la capacidad útil"><b>${i + 1}</b><span class="c3-bar" aria-hidden="true"><i style="width:${Math.min(100, x.m3 / x.cap * 100).toFixed(0)}%"></i></span><small>${esc(x.tipo)} · ${pct(x.m3 / x.cap)}</small></button>`).join('')}</nav>` : ''}
    <div class="c3-escena-box">
      ${N3.barraHtml()}
      <div id="c3-escena" class="c3-escena" role="img" aria-label="${esc(`${u.tipo}, contenedor ${C3.idx + 1} de ${n}: ${u.cajas} cajas, ${pct(u.m3 / u.cap)} de la capacidad útil. El detalle está en la tabla Plan de carga.`)}"><p class="c3-msg">Cargando…</p></div>
      <div class="c3-tip" id="c3-tip" hidden></div>
      ${n > 1 ? `<div class="c3-ctrl"><button type="button" class="btn" data-c3idx="${Math.max(0, C3.idx - 1)}"${C3.idx ? '' : ' disabled'} aria-label="Contenedor anterior">‹</button><button type="button" class="btn" data-c3idx="${Math.min(n - 1, C3.idx + 1)}"${C3.idx < n - 1 ? '' : ' disabled'} aria-label="Contenedor siguiente">›</button></div>` : ''}
    </div>
    <p class="small muted">Por categoría, los colores son los mismos del dibujo de la barra de arriba; por producto, cada producto tiene su color en todo el portal. <span class="k81-solo3d">Arrastre para girar; rueda o pellizco para acercar. </span>Cada contenedor recibe las cajas por su m³, como el cálculo de la orden: primero los grandes, el más chico al final. ${tarimaExpo() ? 'Las cajas van sobre tarimas (una capa), tarima por tarima del fondo a la puerta. ' : ''}${tarimaExpo() ? 'Las cajas sin medidas reales se dibujan con su m³ por caja en una forma que llena la tarima (estimada hasta que Melissa dé las medidas).' : 'Las cajas sin medidas reales se dibujan como el cubo de su m³ por caja.'}</p>
    <details class="c3-plan"><summary>Plan de carga (tabla)</summary>${tablaPlanPedido(plan)}</details>
  </section>`;
  dibujar3D(plan);
}
function tablaPlanPedido(plan) {
  const filas = []; plan.unidades.forEach((u, i) => (u.sub.conts[0].porItem || new Map()).forEach((nC, it) => filas.push([i + 1, u.tipo, it, nC])));
  if (!filas.length) return '<p class="small muted">Sin carga.</p>';
  return `<div class="tw" role="region" tabindex="0" aria-label="Plan de carga" style="max-height:320px"><table class="tbl"><thead><tr><th>Cont.</th><th class="l">Tipo</th><th class="l">Producto</th><th>Cajas</th><th>Piezas</th><th class="l">Caja (cm)</th></tr></thead><tbody>
    ${filas.map(([i, t, it, nC]) => `<tr><td>${i}</td><td class="l">${esc(t)}</td><td class="l" style="white-space:normal">${N3.muestra(it)}${esc(descB(it.c))}</td><td>${fN(nC)}</td><td>${fN(Math.round(nC * it.pzCaja))}</td><td class="l">${nf.format(it.largo / 10)} × ${nf.format(it.ancho / 10)} × ${nf.format(it.alto / 10)}${etiquetaMedida(it)}</td></tr>`).join('')}
    </tbody></table></div>`;
}

/* ---------- fin O11-3D ---------- */

/* ---------- pantalla ---------- */
function opcionesC3() {
  if (!C3.clase || !D.clases.includes(C3.clase)) C3.clase = S.dist !== 'TODOS' ? S.dist : D.clases[0];      // O11-3D: el país primero (las fuentes dependen de él)
  fuenteAutoC3();
  const ms = mesesFuente(C3.fuente);
  if (!ms.includes(C3.desde)) C3.desde = ms.includes(MK[0]) ? MK[0] : ms[0];
  if (!ms.includes(C3.hasta) || C3.hasta < C3.desde || esFuentePedido(C3.fuente)) C3.hasta = C3.desde;
  if (C3.prod && !P.some(p => p.id === C3.prod && p.clase === C3.clase)) C3.prod = '';
  return ms;
}
const conExportacion = () => !!EXPO || KAMN === 'MONICA';
function pintarContenedor() {
  const box = $('#v-contenedor'); if (!box) return;
  const ms = opcionesC3(), { lista, ejemplo } = contenedores(), k = lista.find(x => x.id === C3.tipo) || tipoInicial(lista); C3.tipo = k.id;
  if (esFuentePedido(C3.fuente) && P3D()) return pintarPedido3D(box, ms, lista, ejemplo);      // O11-3D: la orden (o mi pedido) en sus contenedores
  const prods = P.filter(p => p.clase === C3.clase).sort((a, b) => a.nombre.localeCompare(b.nombre));
  const pres = [...new Set(prods.flatMap(p => p.codigos.map(c => presDe(c).toLowerCase())))].filter(Boolean).sort();
  const items = itemsCarga(), plan = empacar(items, k); C3.plan = plan; if (C3.idx >= plan.conts.length) C3.idx = 0;
  const ejEmp = items.some(i => i.ejemplo), totC = items.reduce((a, i) => a + i.cajas, 0), totPz = items.reduce((a, i) => a + i.piezas, 0);
  const volT = items.reduce((a, i) => a + i.cajas * i.largo * i.ancho * i.alto, 0) / 1e9, pesoT = items.reduce((a, i) => a + i.cajas * i.peso, 0);
  const cu = plan.conts[C3.idx], n = plan.conts.length, pct = x => nf.format(x * 100) + ' %', ocupa = x => { const u = N3.usoCont(plan, x); return u ? u.uso : x.vol / plan.vol; };      // 0.10.7: con tarimas, cajas + tarimas
  const sel = (id, lbl, opts, val) => `<label class="c3-f"><span>${lbl}</span><select id="${id}">${opts.map(([v, t]) => `<option value="${esc(v)}"${v === val ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>`;
  const seg = (attr, opts, val) => `<div class="seg" role="group">${opts.map(([v, t, dis]) => `<button type="button" data-${attr}="${esc(v)}" aria-pressed="${v === val}"${dis ? ' disabled title="Sin órdenes de esta fuente en los datos"' : ''}>${esc(t)}</button>`).join('')}</div>`;
  box.innerHTML = `<section class="panel c3" aria-labelledby="c3-t">
    <div class="panel-h"><h2 id="c3-t">Contenedores</h2><span class="nota">${esc(k.nombre)} · interior ${nf2.format(k.largo / 1000)} × ${nf2.format(k.ancho / 1000)} × ${nf2.format(k.alto / 1000)} m · ${nf1.format(k.largo * k.ancho * k.alto / 1e9)} m³${k.pesoMax ? ' · carga máxima ' + fN(k.pesoMax) + ' kg' : ''}</span></div>
    ${fuentesHtml3() + queVes3(null)}
    ${ejemplo || ejEmp ? `<p class="aviso info c3-ej"><b>Ejemplo.</b> ${ejemplo ? 'Contenedores con medidas ISO estándar. ' : ''}${ejEmp ? 'Las cajas usan medidas de empaque estimadas. ' : ''}Los datos reales de contenedores y empaques llegan con la próxima carga.</p>` : ''}
    ${items.some(i => i.cubo || i.estimada) || tarimaExpo() ? `<p class="small muted c3-ej">${items.some(i => i.cubo) ? (tarimaExpo() ? 'Medidas estimadas desde m³: las cajas sin largo, ancho y alto se dibujan con su m³ por caja (T_EMPAQUES · M3_CAJA) en una forma que llena la tarima. ' : 'Medidas estimadas desde m³: las cajas sin largo, ancho y alto se dibujan como el cubo equivalente de su m³ por caja (T_EMPAQUES · M3_CAJA). ') : ''}${items.some(i => i.estimada) ? 'Algunas cajas no tienen medidas ni m³ en T_EMPAQUES: se dibujan con un tamaño estimado. ' : ''}${tarimaExpo() ? `Las cajas van sobre tarimas de ${nf2.format(tarimaExpo().largoM)} × ${nf2.format(tarimaExpo().anchoM)} m (${nf.format(tarimaExpo().altoM * 100)} cm de alto, una capa); cada contenedor se usa hasta el ${nf.format(tarimaExpo().utilMax * 100)} % de su volumen, con las tarimas.` : ''}</p>` : ''}
    <details class="c3-filtros-box"${C3.filtros ?? !matchMedia('(max-width: 620px)').matches ? ' open' : ''}><summary>Filtros</summary><div class="c3-filtros">
      <div class="c3-f"><span>Contenedor</span>${seg('c3tipo', lista.map(x => [x.id, x.nombre]), C3.tipo)}</div>
      ${sel('c3-desde', 'Desde', ms.map(m => [m, ml(m)]), C3.desde)}${sel('c3-hasta', 'Hasta', ms.filter(m => m >= C3.desde).map(m => [m, ml(m)]), C3.hasta)}
      ${sel('c3-clase', 'Distribuidor', D.clases.map(c => [c, c]), C3.clase)}
      ${sel('c3-prod', 'Producto', [['', 'Todos los productos']].concat(prods.map(p => [p.id, p.nombre])), C3.prod)}
      ${sel('c3-pres', 'Presentación', [['', 'Todas']].concat(pres.map(x => [x, x.charAt(0).toUpperCase() + x.slice(1)])), C3.pres)}
      ${esFuenteOrden(C3.fuente) ? sel('c3-orden', 'Orden', [['', 'Todas las órdenes']].concat(ordenesClase(C3.fuente, C3.clase, ms.filter(m => m >= C3.desde && m <= C3.hasta)).map(o => [o.orden, o.orden + (o.cliente ? ' · ' + o.cliente : '') + ' · ' + fN(o.cajas) + ' cajas'])), C3.orden) : ''}
    </div></details>
    <div class="c3-kpis">
      <div><span>Cajas a cargar</span><b>${fN(totC)}</b><small>${fN(totPz)} pz · ${nf1.format(volT)} m³ · ${items.length && items.every(i => i.sinPeso) ? 'peso sin dato' : fN(pesoT) + ' kg'}</small></div>
      <div><span>Contenedores necesarios</span><b>${fN(n)}</b><small>${esc(k.nombre)}${plan.noCaben.length ? ' · ' + plan.noCaben.length + ' empaques no caben por medida' : ''}</small></div>
      <div><span>Contenedor ${n ? C3.idx + 1 : 0} de ${n}</span><b>${cu ? fN(cu.cajas.length) + ' cajas' : '—'}</b><small>${cu ? (n > 1 ? 'caben en este; ' + fN(totC - cu.cajas.length) + ' cajas van en los otros ' + (n - 1) : 'toda la carga cabe aquí') : 'sin carga con estos filtros'}</small></div>
      <div><span>Ocupación de este contenedor</span><b>${cu ? pct(ocupa(cu)) + ' vol.' : '—'}</b><small>${N3.usoCont(plan, cu) ? `${fN(N3.usoCont(plan, cu).tarimas)} de ${fN(N3.usoCont(plan, cu).de)} tarimas con carga · máx. ${pct(N3.usoCont(plan, cu).max)} · ` : ''}${cu && items.length && items.every(i => i.sinPeso) ? 'peso: sin dato en T_EMPAQUES' : cu && k.pesoMax ? pct(cu.peso / k.pesoMax) + ' del peso (' + fN(cu.peso) + ' kg)' : ''}</small><span class="c3-bar" aria-hidden="true"><i style="width:${cu ? Math.min(100, ocupa(cu) * 100).toFixed(1) : 0}%"></i></span></div>
    </div>
    ${n > 1 ? `<nav class="c3-nav" aria-label="Contenedores">${plan.conts.map((x, i) => `<button type="button" class="c3-mini" data-c3idx="${i}" aria-pressed="${i === C3.idx}" aria-label="Contenedor ${i + 1}: ${fN(x.cajas.length)} cajas, ${pct(ocupa(x))} del volumen"><b>${i + 1}</b><span class="c3-bar" aria-hidden="true"><i style="width:${Math.min(100, ocupa(x) * 100).toFixed(0)}%"></i></span><small>${pct(ocupa(x))}</small></button>`).join('')}</nav>` : ''}
    <div class="c3-escena-box">
      ${N3.barraHtml()}
      <div id="c3-escena" class="c3-escena" role="img" aria-label="${esc(cu ? `${k.nombre}, contenedor ${C3.idx + 1} de ${n}: ${cu.cajas.length} cajas${N3.usoCont(plan, cu) ? ' sobre ' + N3.usoCont(plan, cu).tarimas + ' tarimas' : ''}, ${pct(ocupa(cu))} del volumen. El detalle está en la tabla Plan de carga.` : 'Contenedor vacío con estos filtros')}"><p class="c3-msg">Cargando…</p></div>
      <div class="c3-tip" id="c3-tip" hidden></div>
      ${n > 1 ? `<div class="c3-ctrl"><button type="button" class="btn" data-c3idx="${Math.max(0, C3.idx - 1)}"${C3.idx ? '' : ' disabled'} aria-label="Contenedor anterior">‹</button><button type="button" class="btn" data-c3idx="${Math.min(n - 1, C3.idx + 1)}"${C3.idx < n - 1 ? '' : ' disabled'} aria-label="Contenedor siguiente">›</button></div>` : ''}
    </div>
    <p class="small muted"><span class="k81-solo3d">Arrastre para girar; rueda o pellizco para acercar. </span><span class="k81-solo2d">Planta y lateral a escala, con la misma carga que la vista 3D. </span>Al pasar el mouse o tocar una caja se muestran su producto, sus medidas, m³ y piezas. Las cajas no se acuestan: solo giran sobre su base. La carga va del fondo hacia la puerta${tarimaExpo() ? ', tarima por tarima, hasta el techo' : ', piso por piso, sin pasar la altura útil'}.</p>
    <details class="c3-plan"><summary>Plan de carga (tabla)</summary>${tablaPlan(plan)}</details>
  </section>`;
  dibujar3D(plan);
}
function tablaPlan(plan) {
  const filas = []; plan.conts.forEach((x, i) => x.porItem.forEach((nC, it) => filas.push([i + 1, it, nC])));
  if (!filas.length) return '<p class="small muted">Sin carga con estos filtros.</p>';
  return `<div class="tw" role="region" tabindex="0" aria-label="Plan de carga" style="max-height:320px"><table class="tbl"><thead><tr><th>Cont.</th><th class="l">Producto</th><th class="l">Presentación</th><th>Cajas</th><th>Piezas</th><th class="l">Caja (cm)</th><th>Kg por caja</th></tr></thead><tbody>
    ${filas.map(([i, it, nC]) => `<tr><td>${i}</td><td class="l" style="white-space:normal">${N3.muestra(it)}${esc(descB(it.c))}</td><td class="l">${esc(cNom(it.c))}</td><td>${fN(nC)}</td><td>${fN(nC * it.pzCaja)}</td><td class="l">${nf.format(it.largo / 10)} × ${nf.format(it.ancho / 10)} × ${nf.format(it.alto / 10)}${etiquetaMedida(it)}</td><td>${nf1.format(it.peso)}</td></tr>`).join('')}
    </tbody></table></div>${plan.noCaben.length ? `<p class="aviso" style="margin-top:8px">No caben por medida en este contenedor: ${plan.noCaben.map(i => esc(descB(i.c))).join(', ')}.</p>` : ''}`;
}

/* ---------- escena 3D o 2D (núcleo al final del archivo) ----------
   081-CONT: N3.pintarVista elige 3D o 2D (elección guardada; 2D en celular, sin WebGL o si three.js no carga). El nombre dibujar3D
   queda por compatibilidad. three.js solo se descarga si se dibuja en 3D. */
async function dibujar3D(plan) {
  const el = $('#c3-escena'); if (!el) return;
  if (C3.escena) { C3.escena.destruir(); C3.escena = null; }
  const pv = plan.pedido ? plan.unidades[C3.idx].sub : plan;      // O11-3D: cada contenedor de la orden con su tipo y su volumen útil
  const h = await N3.pintarVista(el, pv, pv.conts[plan.pedido ? 0 : C3.idx], { btn: $('#c3-anim'), tip: $('#c3-tip'), redibujar: () => dibujar3D(C3.plan), vigente: () => C3.plan === plan && $('#c3-escena') === el,
    tipHtml: (it, nC, k) => `<b>${esc(descB(it.c))}</b><span>${esc(cNom(it.c))}</span>${N3.lineasCaja(it, nC)}${capacidadBI(it.c.cod, k.id) ? `<span>Capacidad BI: ${fN(capacidadBI(it.c.cod, k.id).cajas)} cajas de este producto por contenedor</span>` : ''}` });
  if (h) C3.escena = h;
}

/* Rediseño 8-dic: el núcleo de la escena (nucleo3D: empacar, escena3D, escena2D, pintarVista) vive en app_6_escena.js. */

/* ---------- pestaña Órdenes: "Cómo va cargado" de la orden ----------
   pintarOrdenes() (gancho de app_9 › vista('ordenes')) pinta #ord-box: con el módulo de la web (app_4 › window.O11.pintar) la lista de órdenes por
   país con la orden abierta debajo de su fila; sin él (portal de revisión), una lista simple y debajo la vista Contenedores de antes.
   ordCarga(el, clase, mes, fuente) = "Cómo va cargado": la escena 2D/3D de app_6 en #ord-carga (2D isométrico por defecto; 3D con su botón), la barra de
   composición en #ord-comp, el manifiesto de carga en #ord-man y la nota de la capacidad y el "Plan de carga (tabla)" en #ord-pos. Devuelve el resumen
   de la carga (ocupa, tarimas), que app_4 pone en la fila del país. La escena queda en C3.escena, así vista() la libera al salir de la pestaña.
   0.10.9 (9-dic-2026, propuesta A elegida por la usuaria): la barra de composición (UNA barra apilada que hace de leyenda: los 8 productos con más m³
   con su número y su color de todo el portal, "Otros N", las tarimas en madera, lo libre y el tope del 95 %) y el manifiesto de carga (número y color,
   nombre completo, cajas, m³, % del contenedor y tarimas, por volumen; 8 + "Otros N"; buscador arriba con más de 15 productos) reemplazan la leyenda
   de cuadritos de la escena, que en esta pestaña queda oculta (su pie, con la puerta y las tarimas, va debajo del dibujo: N3.pieLeyenda). Todo sale del
   MISMO plan que dibuja la escena: cajas y m³ de lo dibujado (si el dibujo no alcanza, "de N" con las de la orden), tarimas con carga y libres, y
   ocupa = N3.usoCont (la cifra de la insignia de la escena, que aquí sube a la fila del país). Pasar el mouse, enfocar o tocar una fila o un tramo
   resalta sus cajas en el dibujo (C3.escena.resaltar, lo mismo que hacía la leyenda). Un plan por orden, en caché (ordPlan): lo usan la fila de cada
   país (cargaResumen) y la escena, así las cifras de la lista y las del dibujo son las mismas. */
const ORDC = { idx: 0, clave: '', plan: null, modoIni: false, otros: new Set(), fijo: null, sobre: null, modo: null };
const ORDP = new Map();
function ordPlan(cl, m, f) {
  const o = P3D(); if (!o) return null;
  const ped = o.pedido3D(cl, m, f) || (f === 'mipedido' ? o.pedido3D(cl, m, 'orden') : null); if (!ped) return null;
  const k = [cl, m, f, ped.combo, ped.cajas, (+ped.m3 || 0).toFixed(4), ped.items.map(x => x.id + ':' + x.cajas).join(',')].join('|');
  let x = ORDP.get(k);
  if (!x) { x = { ped, plan: planPedido3D(ped, contenedores().lista) }; ORDP.set(k, x); if (ORDP.size > 40) ORDP.delete(ORDP.keys().next().value); }
  return x;
}
/* resumen de la carga de una orden para su fila: con tarimas, ocupa (cajas + tarimas ÷ volumen interior), tarimas con carga y libres y el tope;
   sin tarimas (datos de antes de la 0.10.7), el llenado de la capacidad útil */
function cargaResumen(cl, m, f) {
  const x = ordPlan(cl, m, f); if (!x) return null;
  let vol = 0, ocu = 0, de = 0, con = 0, max = null, tar = false, m3 = 0, cap = 0;
  x.plan.unidades.forEach(u => { const cont = u.sub.conts[0], us = N3.usoCont(u.sub, cont), vi = u.k.largo * u.k.ancho * u.k.alto / 1e9; vol += vi; m3 += u.m3; cap += u.cap;
    if (us) { tar = true; ocu += us.uso * vi; de += us.de; con += us.tarimas; max = us.max; } });
  return { tar, ocupa: tar ? (vol ? ocu / vol : null) : (cap ? m3 / cap : null), max, de, con, libres: Math.max(0, de - con), n: x.plan.unidades.length };
}
function ordCarga(el, cl, m, f) {
  if (!el || !P3D()) return null;
  const sec = el.closest('.ordr-carga'), deSec = id => (sec ? sec.querySelector('#' + id) : null);
  const x = ordPlan(cl, m, f);
  if (!x) { el.innerHTML = '<p class="small muted">Sin carga para dibujar.</p>'; ['ord-comp', 'ord-man', 'ord-pos'].forEach(id => { const e = deSec(id); if (e) e.innerHTML = ''; }); return null; }
  if (!ORDC.modoIni) { ORDC.modoIni = true; N3.modo('2d'); }      // §2.4: el 2D isométrico por defecto; "3D" en la barra de la escena
  const { ped, plan } = x, clave = cl + '|' + m + '|' + f;
  if (ORDC.clave !== clave) { ORDC.clave = clave; ORDC.idx = 0; ORDC.fijo = ORDC.sobre = null; }
  if (ORDC.idx >= plan.unidades.length) ORDC.idx = 0;
  ORDC.plan = plan;
  const u = plan.unidades[ORDC.idx], n = plan.unidades.length, pct = x => nf.format(Math.round(x * 100)) + ' %', sob = plan.unidades.reduce((a, x) => a + x.sobran, 0);
  el.innerHTML = `<div class="c3 ord-c3" data-c3pedido="${esc(f)}" data-cajas="${ped.cajas}" data-pz="${ped.pz}" data-m3="${ped.m3}" data-combo="${esc(ped.combo)}" data-tipos="${esc(plan.unidades.map(x => x.tipo).join('|'))}" data-ucajas="${plan.unidades.reduce((a, x) => a + x.cajas, 0)}" data-um3="${plan.unidades.reduce((a, x) => a + x.m3, 0)}" data-ull="${plan.unidades.map(x => (x.m3 / x.cap).toFixed(4)).join('|')}" data-sobran="${sob}" data-dibujadas="${plan.unidades.reduce((a, x) => a + x.sub.conts[0].cajas.length, 0)}">
    ${n > 1 ? `<div class="ord-c3nav" role="group" aria-label="Contenedores de la carga">${plan.unidades.map((x, i) => `<button type="button" class="c3-mini" data-ordidx="${i}" aria-pressed="${i === ORDC.idx}" aria-label="Contenedor ${i + 1}, ${esc(x.tipo)}: ${fN(x.cajas)} cajas, ${pct(x.m3 / x.cap)} de la capacidad útil"><b>${i + 1}</b><span class="c3-bar" aria-hidden="true"><i style="width:${Math.min(100, x.m3 / x.cap * 100).toFixed(0)}%"></i></span><small>${esc(x.tipo)} · ${pct(x.m3 / x.cap)}</small></button>`).join('')}</div>` : ''}
    ${sob > 0 ? `<p class="ui-aviso c3-sobran" data-sobran="${sob}"><span><b>En el dibujo sobran ${fN(sob)} cajas</b> porque las medidas por caja son estimadas (${tarimaExpo() ? 'su m³ por caja, acomodado a las tarimas' : 'cubo del m³ por caja'}). Por m³ la carga entra en ${esc(ped.combo)}: no hace falta otro contenedor.</span></p>` : ''}
    <div class="c3-escena-box">
      ${N3.barraHtml()}
      <div id="ord-escena" class="c3-escena" role="img" aria-label="${esc(`${u.tipo}, contenedor ${ORDC.idx + 1} de ${n}: ${u.cajas} cajas, ${pct(u.m3 / u.cap)} de la capacidad útil. El detalle está en el manifiesto de carga y en la tabla Plan de carga.`)}"><p class="c3-msg">Cargando…</p></div>
      <div class="c3-tip" id="ord-tip" hidden></div>
    </div>
    <p class="k81-ley-pie ordr-pie">${N3.pieLeyenda(u.sub.conts[0], u.k, u.sub.tarima)}</p>
  </div>`;
  const pos = deSec('ord-pos');
  if (pos) pos.innerHTML = `<details class="ui-mas" data-ordmas="cabe"><summary>¿Cómo se calcula lo que cabe?</summary><div class="ui-mas-b"><p class="small muted">Capacidad útil del ${esc(u.tipo)}: ${nf1.format(u.cap)} m³${tarimaExpo() ? ` = ${textoTarimas(u.k.tarimas)}` : ''}. Cada contenedor recibe las cajas por su m³, como el cálculo de la orden: primero los grandes, el más chico al final. ${tarimaExpo() ? 'Las cajas van sobre tarimas (una capa, la madera en el dibujo), tarima por tarima del fondo a la puerta. ' : ''}${tarimaExpo() ? 'Las cajas sin medidas reales se dibujan con su m³ por caja en una forma que llena la tarima (estimada hasta que Melissa dé las medidas).' : 'Las cajas sin medidas reales se dibujan como el cubo de su m³ por caja.'} El acomodo real lo define logística.</p></div></details>
    <details class="ui-mas"><summary>Plan de carga (tabla)</summary><div class="ui-mas-b">${tablaPlanPedido(plan)}</div></details>`;
  ordComposicion();
  dibujarOrd(plan);
  return cargaResumen(cl, m, f);
}
async function dibujarOrd(plan) {
  const el = $('#ord-escena'); if (!el) return;
  if (C3.escena) { C3.escena.destruir(); C3.escena = null; }
  const pv = plan.unidades[ORDC.idx].sub;
  const h = await N3.pintarVista(el, pv, pv.conts[0], { btn: $('#ord-anim'), tip: $('#ord-tip'), redibujar: () => dibujarOrd(ORDC.plan), vigente: () => ORDC.plan === plan && $('#ord-escena') === el,
    alColor: () => ordComposicion(),      // 0.10.9: al cambiar Categoría / Producto, la barra y el manifiesto cambian con el dibujo
    tipHtml: (it, nC, k) => `<b>${esc(descB(it.c))}</b><span>${esc(cNom(it.c))}</span>${N3.lineasCaja(it, nC)}${capacidadBI(it.c.cod, k.id) ? `<span>Capacidad BI: ${fN(capacidadBI(it.c.cod, k.id).cajas)} cajas de este producto por contenedor</span>` : ''}` });
  if (h) { if (C3.escena && C3.escena !== h) C3.escena.destruir(); C3.escena = h; ordResaltar(); }
}
/* la carga del contenedor elegido, con lo que dibuja la escena: por producto (cada uno con su color de todo el portal) o por categoría (con sus
   productos debajo). Cajas, m³ y tarimas de lo dibujado; "de N" = cajas que la orden manda en este contenedor si el dibujo no alcanza. */
/* 0.10.9b (revisión del coordinador, 9-dic): UN solo porcentaje de uso. Ocupa = cajas + tarimas sobre el volumen interior (la misma cifra y el mismo
   redondeo que la insignia y la fila del país). Los % de cada parte (productos y tarimas) se reparten por el resto mayor para que sumen EXACTAMENTE
   ese total. Lo libre es lo que todavía cabe (capacidad útil − m³ de la orden, como el aviso "Sobra espacio"); el resto del contenedor no se usa
   (alrededor de las tarimas y sobre el 95 %). */
function repartir(vals, base, total) {
  const ex = vals.map(x => (base > 0 ? x / base * 100 : 0)), fl = ex.map(Math.floor), ord = ex.map((x, i) => [x - fl[i], i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  let falta = total - fl.reduce((a, b) => a + b, 0);
  for (let k = 0; falta > 0 && k < ord.length; k++, falta--) fl[ord[k][1]]++;
  for (let k = ord.length - 1; falta < 0 && k >= 0; k--) if (fl[ord[k][1]] > 0) { fl[ord[k][1]]--; falta++; }
  return fl;
}
function vistaCarga(u) {
  const cont = u.sub.conts[0] || { cajas: [], vol: 0, tarimas: [], porItem: new Map() }, us = N3.usoCont(u.sub, cont), n = ORDC.plan.unidades.length;
  const pc = p097De(ORDC.clave.split('|')[0]), volInt = u.k.largo * u.k.ancho * u.k.alto / 1e9, base = us ? volInt : u.cap, m3 = cont.vol / 1e9, m3Tar = us ? us.m3Tarimas : 0;
  return { u, cont, us, n, idx: ORDC.idx, tar: u.sub.tarima || null, volInt, base, m3, m3Tar, pcTotal: Math.round((m3 + m3Tar) / base * 100),
    libre: Math.max(0, u.cap - u.m3), ocupa: us ? us.uso : u.m3 / u.cap, max: us ? us.max : null, minimo: ORDC.idx === n - 1 && pc && pc.llenadoMin ? pc.llenadoMin : null };
}
function gruposCarga(v, mc) {
  const d = new Map();
  v.cont.cajas.forEach(b => { const id = b.it.p ? b.it.p.id : b.it; let x = d.get(id); if (!x) d.set(id, x = { n: 0, vol: 0, tars: new Set() }); x.n++; x.vol += b.l * b.w * b.h / 1e9; if (v.tar) x.tars.add(b.tar); });
  const its = (v.u.items || []).map(it => { const x = d.get(it.p.id) || { n: 0, vol: 0, tars: new Set() }, cl = N3.claveProducto(it);
    return { key: 'p:' + cl, keyC: 'c:' + it.color, nombre: it.p.nombre || cl, desc: descB(it.c), cat: it.p.cat || 'Sin categoría', color: N3.colorProducto(cl), colorC: it.color,
      cajas: x.n, deCajas: it.cajas, m3: x.vol, tars: x.tars }; });
  const rep = repartir(its.map(x => x.m3).concat(v.m3Tar ? [v.m3Tar] : []), v.base, v.pcTotal);      // productos + tarimas = ocupa, exacto
  its.forEach((x, i) => { x.pc = rep[i]; }); v.pcTar = v.m3Tar ? rep[its.length] : 0;
  let gs;
  if (mc === 'cat') {
    const m = new Map();
    its.forEach(x => { let g = m.get(x.keyC); if (!g) m.set(x.keyC, g = { key: x.keyC, color: x.colorC, cat: x.cat, cajas: 0, deCajas: 0, m3: 0, pc: 0, tars: new Set(), hijos: [] });
      g.cajas += x.cajas; g.deCajas += x.deCajas; g.m3 += x.m3; g.pc += x.pc; x.tars.forEach(t => g.tars.add(t)); g.hijos.push(x); });
    gs = [...m.values()].map(g => Object.assign(g, { nombre: g.hijos.length === 1 ? g.hijos[0].nombre : (typeof nombreCat === 'function' ? nombreCat(g.cat) : g.cat) }));      // como la leyenda: una sola = su nombre
  } else gs = its;
  gs.sort((a, b) => b.m3 - a.m3 || b.cajas - a.cajas || a.nombre.localeCompare(b.nombre, 'es'));
  gs.forEach((g, i) => { g.n = i + 1; g.tarimas = v.tar ? g.tars.size : null; });      // número por volumen: segundo canal de identidad (barra ↔ manifiesto), además del color
  its.forEach(x => { x.tarimas = v.tar ? x.tars.size : null; });
  const corte = gs.length <= 9 ? gs.length : 8, top = gs.slice(0, corte), resto = gs.slice(corte);
  const otros = resto.length ? { key: 'otros', nombre: `Otros ${resto.length} ${mc === 'cat' ? 'categorías' : 'productos'}`, color: '#8A949C', hijos: resto, cajas: resto.reduce((a, g) => a + g.cajas, 0),
    deCajas: resto.reduce((a, g) => a + g.deCajas, 0), m3: resto.reduce((a, g) => a + g.m3, 0), pc: resto.reduce((a, g) => a + g.pc, 0), tarimas: v.tar ? new Set(resto.flatMap(g => [...g.tars])).size : null } : null;
  return { mc, todos: gs, top, otros };
}
const claveOtros = (v, G) => ORDC.clave + '|' + v.idx + '|' + G.mc;
/* tinta de un número dentro de un color: blanca o la tinta del portal, la de más contraste (WCAG) */
function tintaEn(hex) {
  const h = /^#([0-9a-f]{6})$/i.exec(hex || ''); if (!h) return '#fff';
  const x = parseInt(h[1], 16), lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
  const L = 0.2126 * lin(x >> 16 & 255) + 0.7152 * lin(x >> 8 & 255) + 0.0722 * lin(x & 255);
  return 1.05 / (L + 0.05) >= (L + 0.05) / 0.0653 ? '#fff' : '#14232C';
}
const pcE = n => nf.format(n) + ' %';      // un % ya repartido (entero)
/* barra de composición: UNA barra apilada (28 px, tramos con 2 px de aire) que hace de leyenda; el número y el % van dentro del tramo si caben */
function barraCarga(v, G) {
  const pc = x => nf.format(Math.round(x * 100)) + ' %', usado = v.m3 + v.m3Tar, escala = Math.max(v.base, usado + v.libre);
  let x = 0, s = '';
  const seg = (cls, w, o) => { if (!(w > 1e-9)) return ''; const h = `<span class="ordr-seg ${cls}" style="--x:${(x / escala * 100).toFixed(3)}%;--w:${(w / escala * 100).toFixed(3)}%${o.c ? ';--c:' + o.c + ';--t:' + tintaEn(o.c) : ''}"${o.key ? ` data-key="${esc(o.key)}"` : ''} title="${esc(o.tit)}">${o.etq ? `<i>${o.etq}</i>` : ''}</span>`; x += w; return h; };
  const abiertos = G.otros && ORDC.otros.has(claveOtros(v, G)), segs = abiertos ? G.top.concat(G.otros.hijos) : G.top;      // "Otros N" abierto en el manifiesto: la barra también
  segs.forEach(g => { s += seg('', g.m3, { c: g.color, key: g.key, tit: `${g.n}. ${g.nombre}: ${fN(g.cajas)} cajas · ${nf2.format(g.m3)} m³ · ${pcE(g.pc)} del contenedor`, etq: `<b>${g.n}</b><span class="p">${pcE(g.pc)}</span>` }); });
  if (G.otros && !abiertos) s += seg('otros', G.otros.m3, { c: G.otros.color, key: 'otros', tit: `${G.otros.nombre}: ${fN(G.otros.cajas)} cajas · ${nf2.format(G.otros.m3)} m³ · ${pcE(G.otros.pc)} del contenedor`, etq: `<b>+${G.otros.hijos.length}</b><span class="p">${pcE(G.otros.pc)}</span>` });
  if (v.m3Tar) s += seg('tarimas', v.m3Tar, { tit: `Tarimas: ${fN(v.us.tarimas)} con carga · ${nf2.format(v.m3Tar)} m³ de madera · ${pcE(v.pcTar)} del contenedor`, etq: `<span class="p0">${pcE(v.pcTar)}</span>` });
  s += seg('libre', v.libre, { tit: `Libre: todavía caben ${nf1.format(v.libre)} m³ de cajas`, etq: v.libre / escala > 0.06 ? 'libre' : '' });
  if (escala - x > 1e-6) s += seg('nouso', escala - x, { tit: v.max ? `No se usa: el espacio alrededor de las tarimas y sobre el ${pc(v.max)} (tope de uso del contenedor)` : 'No se usa' });
  const marca = (p, txt, cls) => `<span class="ordr-marca ${cls}" style="--x:${(p * 100).toFixed(2)}%"><b>${txt}</b></span>`;
  let mk = '';
  if (v.max) mk += marca(v.base * v.max / escala, `máx. ${pc(v.max)}`, 'max');
  else if (usado > v.base * 1.0005) mk += marca(v.base / escala, 'capacidad útil', 'max');
  if (!v.max && v.minimo) mk += marca(v.base * v.minimo / escala, `mín. ${pc(v.minimo)}`, 'min');
  const lab = `${v.u.tipo}: ${segs.map(g => `${g.n}. ${g.nombre} ${pcE(g.pc)}`).join(', ')}${G.otros && !abiertos ? `, ${G.otros.nombre} ${pcE(G.otros.pc)}` : ''}${v.m3Tar ? `, tarimas ${pcE(v.pcTar)}` : ''}; ${v.us ? 'ocupa' : 'llena'} ${pcE(v.pcTotal)}; libre ${nf1.format(v.libre)} m³`;
  const us = v.us, izq = `${v.n > 1 ? `Contenedor ${v.idx + 1} de ${v.n} · ` : ''}${esc(v.u.tipo)} · ${fN(v.u.cajas)} cajas · ${nf1.format(v.u.m3)} de ${nf1.format(v.u.cap)} m³ útiles`;
  const der = us ? `${us.libres ? `<b>${fN(us.de)}</b> tarimas · <b>${fN(us.tarimas)}</b> con carga · <b>${fN(us.libres)}</b> ${us.libres === 1 ? 'libre' : 'libres'}` : `<b>${fN(us.de)}</b> ${us.de === 1 ? 'tarima' : 'tarimas'} con carga`} · ocupa <b>${pc(us.uso)}</b> (máx. ${pc(us.max)})`
    : `llena <b>${pc(v.ocupa)}</b> de la capacidad útil`;
  const tit = us ? `${fN(us.de)} lugares de tarima de ${nf2.format(v.tar.l / 1000)} × ${nf2.format(v.tar.w / 1000)} m en este contenedor, ${fN(us.tarimas)} con carga: cajas ${nf1.format(us.m3Cajas)} m³ + tarimas ${nf1.format(us.m3Tarimas)} m³ = ${pc(us.uso)} del volumen interior; el tope es ${pc(us.max)}. Espacio útil sobre cada tarima: ${nf2.format(v.tar.hUtil / 1000)} m de alto${v.tar.limita95 ? ' (el tope del ' + pc(us.max) + ' manda: el techo está a ' + nf2.format(v.tar.techo / 1000) + ' m)' : ', hasta el techo'}.` : '';
  return `<div class="ordr-comp"><div class="ordr-comp-h"><span class="ordr-comp-t">${izq}</span><span class="ordr-comp-d"${tit ? ` title="${esc(tit)}"` : ''}>${der}</span></div>
    <div class="ordr-bar" role="img" aria-label="${esc(lab)}">${s}${mk}</div></div>`;
}
/* manifiesto de carga: una tabla por volumen; 8 + "Otros N" (plegable con la flecha azul); por categoría, cada categoría plegable con sus productos.
   Cierra con cajas y tarimas en m³ y UNA fila "Ocupa" igual a la insignia; lo libre, en m³ (lo que todavía cabe) */
function manifiestoCarga(v, G) {
  const conT = !!v.tar, cat = G.mc === 'cat', maxSh = Math.max(1e-9, ...G.todos.map(g => g.m3)), nP = (v.u.items || []).length;
  const cj = g => `<span class="ordr-cj">${fN(g.cajas)}</span>${g.deCajas > g.cajas ? `<small class="ordr-de" title="Cajas de la orden en este contenedor: en el dibujo no alcanzan todas (medidas estimadas)">de ${fN(g.deCajas)}</small>` : ''}`;
  const celdas = g => `<td class="n" data-l="Cajas">${cj(g)}</td><td class="n ordr-m3" data-l="m³">${nf2.format(g.m3)}</td>
    <td class="ordr-pc" data-l="Del contenedor"><span class="ordr-pb" aria-hidden="true"><i style="--w:${(g.m3 / maxSh * 100).toFixed(1)}%"></i></span><span class="n">${pcE(g.pc)}</span></td>${conT ? `<td class="n" data-l="Tarimas">${fN(g.tarimas)}</td>` : ''}`;
  const nombre = (g, sw) => `<span class="ordr-pn">${sw ? `<i class="ordr-sw num" style="--c:${g.color};--t:${tintaEn(g.color)}" aria-hidden="true">${g.n || ''}</i>` : ''}<span class="ordr-nm" title="${esc(g.desc || g.nombre)}">${esc(g.nombre)}</span></span>`;
  const fila = (g, cls, de, hid) => `<tr class="ordr-mf${cls ? ' ' + cls : ''}" data-key="${esc(g.key)}" data-q="${esc(normQ(g.nombre))}"${de ? ` data-ordr-de="${de}"` : ''} tabindex="0"${hid ? ' hidden' : ''}><th scope="row">${nombre(g, !(cat && cls))}</th>${celdas(g)}</tr>`;      // por categoría, sus productos van sin color (el color es el de la categoría)
  const plegable = (g, id, etq, hijos, ab) => `<tr class="ordr-mf ordr-gr" data-key="${esc(g.key)}"><th scope="row"><span class="ordr-pn"><button type="button" class="ordr-tg" aria-expanded="${!!ab}" data-ordr-tg="${id}"><i class="ordr-sw${g.n ? ' num' : ''}" style="--c:${g.color};--t:${tintaEn(g.color)}" aria-hidden="true">${g.n || ''}</i><span class="ordr-nm">${etq}</span></button></span></th>${celdas(g)}</tr>`
    + hijos.map(h => fila(cat ? Object.assign({}, h, { key: h.keyC }) : h, cat ? 'ordr-hijo' : 'ordr-hijo ordr-hp', id, !ab)).join('');
  const abO = !!(G.otros && ORDC.otros.has(claveOtros(v, G)));
  let cuerpo;
  if (cat) {
    cuerpo = G.top.map((g, i) => plegable(g, 'c' + i, `${esc(g.nombre)} <small>· ${g.hijos.length} ${g.hijos.length === 1 ? 'producto' : 'productos'}</small>`, g.hijos, false)).join('');
    if (G.otros) cuerpo += plegable(G.otros, 'co', esc(G.otros.nombre), G.otros.hijos.flatMap(g => g.hijos), abO);
  } else {
    cuerpo = G.top.map(g => fila(g)).join('');
    if (G.otros) cuerpo += plegable(G.otros, 'po', esc(G.otros.nombre), G.otros.hijos, abO);
  }
  const tot = { cajas: v.cont.cajas.length, deCajas: v.u.cajas }, nada = conT ? '<td></td>' : '';
  const pie = `<tr class="ordr-caj"><th scope="row">Cajas</th><td class="n">${cj(tot)}</td><td class="n ordr-m3">${nf2.format(v.m3)}</td><td></td>${nada}</tr>`
    + (conT ? `<tr class="ordr-tar"><th scope="row"><span class="ordr-pn"><i class="ordr-sw tar" aria-hidden="true"></i>Tarimas (madera)</span></th><td></td><td class="n ordr-m3">${nf2.format(v.m3Tar)}</td><td></td><td class="n">${fN(v.us.tarimas)} de ${fN(v.us.de)}</td></tr>` : '')
    + `<tr class="ordr-tot"><th scope="row" title="${conT ? 'Cajas + tarimas sobre el volumen interior del contenedor: la misma cifra de la fila del país' : 'Cajas sobre la capacidad útil'}">${conT ? 'Ocupa' : 'Llena'}</th><td></td><td class="n ordr-m3">${nf2.format(v.m3 + v.m3Tar)}</td><td class="ordr-pc"><span class="n">${pcE(v.pcTotal)}</span>${conT ? ` <small>máx. ${pcE(Math.round(v.max * 100))}</small>` : ''}</td>${nada}</tr>`
    + `<tr class="ordr-lib"><th scope="row"><span class="ordr-pn"><i class="ordr-sw lib" aria-hidden="true"></i>Libre: todavía cabe</span></th><td></td><td class="n ordr-m3">${nf2.format(v.libre)}</td><td></td>${conT ? `<td class="n">${fN(v.us.libres)} ${v.us.libres === 1 ? 'libre' : 'libres'}</td>` : ''}</tr>`;
  const buscar = !cat && nP > 15 ? `<label class="ordr-q"><span class="vh">Buscar un producto de esta carga</span><input type="search" placeholder="Buscar en los ${fN(nP)} productos" data-ordr-q></label>` : '';
  return `<div class="ordr-man">${buscar}
    <table class="ordr-mt${conT ? ' con-t' : ''}">
      <caption class="vh">Carga de ${esc(v.u.tipo)}: ${fN(nP)} productos, ordenados por volumen</caption>
      <colgroup><col><col class="c-cj"><col class="c-m3"><col class="c-pc">${conT ? '<col class="c-tr">' : ''}</colgroup>
      <thead><tr><th scope="col">${cat ? 'Categoría' : 'Producto'}</th><th scope="col" class="n">Cajas</th><th scope="col" class="n ordr-m3">m³</th><th scope="col" title="${v.us ? 'Parte del volumen interior del contenedor; con la de las tarimas, suman lo que ocupa' : 'Parte de la capacidad útil del contenedor'}">Del contenedor</th>${conT ? '<th scope="col" class="n" title="Tarimas donde va al menos una caja (una tarima puede llevar más de un producto)">Tarimas</th>' : ''}</tr></thead>
      <tbody>${cuerpo}</tbody><tfoot>${pie}</tfoot>
    </table>
    <p class="ordr-man-n">Ordenado por volumen.${conT ? ` Los % de los productos, más el de las tarimas (${pcE(v.pcTar)}), suman lo que ocupa (${pcE(v.pcTotal)}). Una tarima puede llevar más de un producto.` : ''} Pase el mouse o toque una fila para ver sus cajas en el dibujo.</p></div>`;
}
const normQ = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
function ordComposicion() {
  const comp = document.getElementById('ord-comp'), man = document.getElementById('ord-man'), plan = ORDC.plan; if (!comp || !man || !plan) return;
  const u = plan.unidades[ORDC.idx]; if (!u) { comp.innerHTML = man.innerHTML = ''; return; }
  const mc = N3.modoColor(); if (ORDC.modo !== mc) { ORDC.modo = mc; ORDC.fijo = ORDC.sobre = null; }
  const v = vistaCarga(u), G = gruposCarga(v, mc);
  comp.innerHTML = barraCarga(v, G); man.innerHTML = manifiestoCarga(v, G);
  ordResaltar();
}
/* resaltar: la fila o el tramo bajo el mouse (o con el foco) y el fijado con un toque; el dibujo atenúa las demás cajas */
function ordResaltar() {
  const key = ORDC.sobre || ORDC.fijo, h = C3.escena;
  if (h && h.resaltar) h.resaltar(key && key !== 'otros' ? key : null);
  document.querySelectorAll('.ordr-carga [data-key]').forEach(e => e.classList.toggle('hl', !!key && e.dataset.key === key));
  document.querySelectorAll('.ordr-carga').forEach(e => e.classList.toggle('con-hl', !!key));
  document.querySelectorAll('.ordr-mf[tabindex]').forEach(e => e.classList.toggle('fijo', !!ORDC.fijo && e.dataset.key === ORDC.fijo));
}
const ordKey = ev => (ev.target.closest && ev.target.closest('.ordr-carga [data-key]')) || null;
document.addEventListener('pointerover', ev => { if (ev.pointerType !== 'mouse') return; const t = ordKey(ev); if (!t) return; ORDC.sobre = t.dataset.key; ordResaltar(); });
document.addEventListener('pointerout', ev => { if (ev.pointerType !== 'mouse') return; const t = ordKey(ev); if (!t || t.contains(ev.relatedTarget)) return; ORDC.sobre = null; ordResaltar(); });
document.addEventListener('focusin', ev => { const t = ev.target.closest && ev.target.closest('.ordr-mf[data-key][tabindex]'); if (t && t.matches(':focus-visible')) { ORDC.sobre = t.dataset.key; ordResaltar(); } });
document.addEventListener('focusout', ev => { const t = ev.target.closest && ev.target.closest('.ordr-mf[data-key][tabindex]'); if (t && ORDC.sobre) { ORDC.sobre = null; ordResaltar(); } });
document.addEventListener('keydown', ev => {
  if (ev.key === 'Escape' && (ORDC.fijo || ORDC.sobre) && ev.target.closest && ev.target.closest('.ordr-carga')) { ORDC.fijo = ORDC.sobre = null; ordResaltar(); }
  if ((ev.key === 'Enter' || ev.key === ' ') && ev.target.matches && ev.target.matches('.ordr-mf[data-key][tabindex]')) { ev.preventDefault(); const k = ev.target.dataset.key; ORDC.fijo = ORDC.fijo === k ? null : k; ordResaltar(); }
});
document.addEventListener('click', ev => {
  const tg = ev.target.closest && ev.target.closest('[data-ordr-tg]');
  if (tg) {      // "Otros N" o una categoría: abre sus filas (y, para "Otros", sus tramos en la barra)
    const id = tg.dataset.ordrTg, abre = tg.getAttribute('aria-expanded') !== 'true', man = tg.closest('.ordr-man');
    tg.setAttribute('aria-expanded', String(abre)); man.querySelectorAll(`[data-ordr-de="${id}"]`).forEach(r => { r.hidden = !abre; });
    if ((id === 'po' || id === 'co') && ORDC.plan) { const u = ORDC.plan.unidades[ORDC.idx], v = vistaCarga(u), G = gruposCarga(v, N3.modoColor()), k = claveOtros(v, G), comp = document.getElementById('ord-comp');
      if (abre) ORDC.otros.add(k); else ORDC.otros.delete(k); if (comp) comp.innerHTML = barraCarga(v, G); ordResaltar(); }
    return;
  }
  const r = ev.target.closest && ev.target.closest('.ordr-carga .ordr-mf[data-key][tabindex], .ordr-carga .ordr-seg[data-key]');
  if (r) { const k = r.dataset.key; ORDC.fijo = ORDC.fijo === k ? null : k; if (ev.pointerType && ev.pointerType !== 'mouse') ORDC.sobre = null; ordResaltar(); return; }
  const b = ev.target.closest && ev.target.closest('[data-ordidx]'); if (!b || !ORDC.plan) return;      // otro contenedor de la misma orden
  ORDC.idx = +b.dataset.ordidx; const el = b.closest('.ord-carga'), [cl, m, f] = ORDC.clave.split('|'); if (el) ordCarga(el, cl, m, f);
  const nb2 = document.querySelector(`[data-ordidx="${ORDC.idx}"]`); if (nb2) nb2.focus();
});
document.addEventListener('input', ev => {
  if (!ev.target.matches || !ev.target.matches('[data-ordr-q]')) return;
  const q = normQ(ev.target.value.trim()), man = ev.target.closest('.ordr-man');
  man.querySelectorAll('.ordr-mf[data-q]').forEach(f => { f.hidden = q ? !f.dataset.q.includes(q) : (f.classList.contains('ordr-hijo') && (man.querySelector(`[data-ordr-tg="${f.dataset.ordrDe}"]`) || {}).getAttribute?.('aria-expanded') !== 'true'); });
  man.querySelectorAll('.ordr-gr').forEach(g => { g.hidden = !!q; });
});
/* al salir de la orden (cerrar la fila o cambiar de país) se libera la escena; vista() lo hace al salir de la pestaña */
function ordSoltar() { if (C3.escena) { C3.escena.destruir(); C3.escena = null; } ORDC.plan = null; ORDC.fijo = ORDC.sobre = null; }
/* portal de revisión (sin app_4): la próxima orden de cada país en una lista y, debajo, la vista Contenedores de antes */
function ordListaSimple() {
  const ps = D.clases.filter(c => p097De(c) && (S.dist === 'TODOS' || S.dist === c));
  if (!ps.length) return '<p class="ui-aviso nota"><span>Sin propuesta de compra por país en estos datos.</span></p>';
  return `<section class="ui-sec"><h2 class="ui-h3">Próxima orden por país</h2><div class="ui-tabla-w"><table class="ui-tabla"><colgroup><col><col class="w-80"><col class="w-96"><col class="w-144"><col class="w-96"></colgroup>
    <thead><tr><th scope="col">País</th><th scope="col" class="n">Mes</th><th scope="col" class="n">OC límite</th><th scope="col">Contenedor</th><th scope="col" class="n">Cajas</th></tr></thead>
    <tbody>${ps.map(c => { const o = (p097De(c).ordenes || [])[0]; return `<tr><th scope="row">${esc(c)}</th><td class="n">${o ? ml(o.mes) : '—'}</td><td class="n">${o ? fFecha(o.ocLimite || (o.fechas || {}).oc) : '—'}</td><td>${o ? esc(o.combinacion || '—') : 'espera'}</td><td class="n">${o ? fN(o.cajas) : '—'}</td></tr>`; }).join('')}</tbody></table></div></section>`;
}
/* 9-dic: se quitó "El contenedor con otras cargas · BI" (ordOtrasCargas): repetía "Cómo va cargado" y los KAM no la veían. */
function pintarOrdenes() {
  const box = $('#ord-box'), vc = $('#v-contenedor'); if (!box) return;
  if (window.O11 && window.O11.pintar && D.parametrosRestriccion && D.parametrosRestriccion.propuesta097) {
    if (vc) { if (box.contains(vc)) box.after(vc); vc.hidden = true; vc.innerHTML = ''; }
    window.O11.pintar(box); return;
  }
  box.innerHTML = ordListaSimple();
  if (vc) { vc.hidden = false; pintarContenedor(); }
}
/* el módulo de la web (app_4, fuera de iniciarPortal) recibe los formatos y la escena del portal: montos en ₡ o US$ según el interruptor */
if (window.O11 && window.O11.extender) window.O11.extender({ fC, fFecha, vista, carga: ordCarga, cargaResumen, soltarCarga: ordSoltar, htmlAvisoIco: typeof htmlAvisoIco === 'function' ? htmlAvisoIco : null });      // 0.10.9: cargaResumen, soltarCarga

/* 098 (30-nov-2026) · "Próxima orden" del país con la propuesta 097 (parametrosRestriccion.propuesta097, solo a nivel clase).
   Rediseño 8-dic: lo que lee otra área (RESUMEN: p097De, cont097; el pedido sugerido: p097Unida, modo097, p097TardeCurso) se queda.
   La próxima orden ya no se pinta en el gráfico, en Capturar, en el detalle ni en Distribuidores: vive SOLO en la pestaña Órdenes (§1). */
/* PF-0911 (2.ª vuelta): "propuesta en todo" · el pedido sugerido de cada producto usa los mismos parámetros que la orden del país (lead time y DOH
   iguales en parametrosRestriccion.porClase y en propuesta097). Con datos 0.9.10 son distintos y los textos dicen "vista aparte". Solo texto. */
function p097De(cl) { const pr = D.parametrosRestriccion, x = pr && pr.propuesta097; return x && x.porClase ? x.porClase[cl] || null : null; }
/* 0.9.16 (3-dic-2026): el mes en curso tiene orden como los demás. Si su OC límite ya pasó, queda "tarde": se dice cuánto falta y la próxima orden es
   la siguiente (propuesta097.porClase[clase].mesEnCurso, o la espera "tarde" del mes en curso con datos sin ese campo). '' si no está tarde. */

/* rediseño 8-dic (INTEGRACION): se fueron los alias de las entradas viejas a la orden (ord097, tip097, pintarP097, o10CapBar, o10Prod, o10Dist,
   o10Btn, o10Abrir, c3Ver): ya nadie los llama. La orden se abre solo desde la fila del país en la pestaña Órdenes. */

/* app_3_detalle.js · DETALLE DEL PRODUCTO (dueño: agente DETALLE; especificación §2.3).
   0.10.6 (9-dic, pedido de la usuaria: "ese panel da asco… quiero todo más unificado y compacto pero sin perder trazabilidad de todo"):
   el detalle ya NO es un panel lateral. Se despliega EN LÍNEA, justo debajo de la fila del producto en Capturar, a todo el ancho de la grilla
   (div#det, role="row" con una celda; las demás filas siguen a la vista). Uno abierto a la vez; tocar otra vez la fila, ✕ o Esc lo cierra.
   El nombre del producto es el botón que lo abre (aria-expanded, aria-controls="det"); al cerrar, el foco vuelve a ese botón.
   abrir(id) sirve desde cualquier lugar (abrirDetalle, [data-p]): lleva a Capturar, deja la fila en la lista (quita búsqueda o filtros si hace falta)
   y abre el detalle debajo. pintarGrid (app_2b) lo vuelve a poner en su lugar cada vez que repinta la grilla (detReubicar).
   Contenido (el mismo de antes, compacto):
   1) encabezado: nombre único, códigos, clase, categoría, la casilla «Listo» (la misma acción y el mismo guardado que la fila: [data-k72], app_9) y ✕;
   2) venta de los 3 últimos meses, inventario (días) y, en BI, la venta en moneda local; tu forecast total contra el estimado y en dinero,
      «Usar estimado» y «Volver a mi formulario». Las casillas NO se repiten: el forecast se escribe solo en la fila (la única entrada);
   3) dos columnas en escritorio, plegables con la flecha estándar: a la izquierda «Mes a mes» (12 meses atrás, el mes en curso y los de captura)
      y el comentario; a la derecha el gráfico y «¿Por qué este pedido?» (una sola explicación: ocExplica/ocDet de app_2a, r92Html, «Leer mes por
      mes» y o10Prod de app_5). En el celular, una columna debajo de la tarjeta;
   4) «Ver más» plegado: por código (tu forecast y el estimado de cada código, antes las casillas del panel), este producto en tus otros
      países (antes «Productos del mix» agrupada por producto), origen de la demanda, inventario y tránsito, precio, cómo se calcula el estimado e
      historial de capturas. Los avisos del producto (y «Es correcto / Corregir» de las unidades) quedan a la vista debajo de su fila mientras el detalle está abierto.
   Lo técnico (rastreo, linaje, tabla completa del cálculo) solo en la vista BI (.solo-bi).
   0.10.10 (9-dic, propuesta A elegida por la usuaria: "esa sección de por qué este pedido se ve horrible… las vistas gráficas sí me gustan…
   eso debería estar siempre afuera, bien puesto… en celular también debe verse bien"): el mismo contenido, en otro orden y de arriba abajo:
   encabezado (avisos en chips y las acciones juntas a la derecha) · cifras clave (detCifrasHtml) · gráfico · la tarjeta «Cálculo del pedido»
   siempre a la vista (detCalcHtml: mes elegido, resultado, pasos 1 y 2 con barras en piezas y cajas, paso 3, fechas, tu forecast y la orden del
   país; lo largo en «más» y en «Explicación en palabras») · tabla mes a mes · comentario · Ver más. Sin los acordeones «Mes a mes», «Gráfico»
   ni «¿Por qué este pedido?» (detPorQueHtml, detCalcMes y detPintarPq se fueron: sus textos están en detPasos, detDatosMes y detPalabrasHtml).
   Copias propias (det*), para no depender de archivos ajenos: ocEst, ocPorPais, ocPaisTxt, ocExpo, ocMotivo, ocSinInv* (app_2a), k95Est y los meses
   anteriores/siguientes de k82 (app_2b), p097De, p097Unida, cont097 y o10DelProd (app_5). De BASE (app_1, app_9) se usan setKam, sincronizarInputs,
   k72*, htmlInv, reglaInventario, venta3m, nombreProducto, palabraClase, fFecha, fMeses, fCasilla; de CAPTURAR (app_2b) GEL, listaCaptura, pintarGrid, k95Mostrar. */
const DET = { mes: null, sec: { mas: false, pal: false }, av: {}, xab: {}, rg: {}, lectura: false };      // mes del cálculo; plegados abiertos (se recuerdan mientras dure la sesión); 0.10.10: avisos, pasos y «más» abiertos del producto abierto
/* 0.10.8 (pedido de la usuaria: "que la vista Resumen sea eso, resumen, pero que permita ver") · DET.lectura = el detalle de CONSULTA: el mismo
   detalle, abierto debajo de la fila del producto en el Resumen › Por categoría (app_2a › resDetPoner), sin «Listo», sin «Usar estimado» ni
   «Volver a mi formulario» y sin escribir el comentario; un enlace discreto «Capturar este producto» lleva a Capturar. Capturar sigue siendo la
   única tabla donde se escribe. */
const DET_EL = document.getElementById('det');      // el mismo elemento siempre (pintarGrid lo saca de la grilla antes de repintarla: detAparcar)
const detEl = () => DET_EL;
function detAparcar() { const d = DET_EL, v = document.getElementById('v-capturar'); if (d && v && d.parentNode !== v) v.appendChild(d); }
const detTrig = id => id ? document.querySelector(DET.lectura ? `#tab-dist [data-res-det="${CSS.escape(id)}"]` : `#grid [data-cap-det="${CSS.escape(id)}"]`) : null;      // el botón del nombre en la fila
const detVisible = () => { const d = detEl(), v = document.getElementById(DET.lectura ? 'v-resumen' : 'v-capturar'); return !!S.abierto && !!d && !d.hidden && !!d.closest(DET.lectura ? '#tab-dist' : '#grid') && !!v && !v.hidden; };
/* pone div#det justo debajo del bloque del producto (.pr) en la grilla; false si la fila no está pintada */
function detPoner(id) {
  if (DET.lectura) return resDetPoner(id);      // 0.10.8: el de consulta, debajo de la fila del Resumen
  const d = detEl(), g = GEL.get(id); if (!d || !g || !g.isConnected) return false;
  if (g.nextElementSibling !== d) g.after(d);
  d.hidden = false; g.classList.add('det-on'); d.setAttribute('role', 'row'); d.removeAttribute('aria-label'); d.classList.remove('det-lec');
  g.classList.remove('ux-avc'); g.querySelectorAll('[data-uxav]').forEach(b => b.setAttribute('aria-expanded', 'true'));      // los avisos del producto a la vista mientras el detalle está abierto
  const t = detTrig(id); if (t) { t.setAttribute('aria-expanded', 'true'); t.title = nombreProducto(PID[id]) + ' · ' + PID[id].clase + '. Toca para cerrar el detalle'; }
  return true;
}
/* la fila del producto tiene que estar en la lista de Capturar: si una búsqueda o un filtro la esconde, se quitan; si es de otra clase, se elige su clase */
function detAsegurar(p) {
  if (listaCaptura().includes(p)) return false;
  S.q2 = ''; const q = $('#q2'); if (q) q.value = ''; S.chip2 = 'todos'; K72.filtro = 'todos'; S.ocFil = 'todos'; S.capCat = '';
  if (!enDist(p)) { S.dist = p.clase; S.lim = 60; if (typeof C3 !== 'undefined') { C3.clase = S.dist; C3.prod = ''; C3.idx = 0; } }
  S.capLim = CAP_LIM; pintarEncabezado();
  return true;
}
/* o = { fila: true } cuando se abre desde la propia fila (el foco se queda en la fila); si no (otra vista, "Siguiente pendiente"…), la fila sube a
   la vista y el foco va al título del detalle */
function abrir(id, o) {
  o = o || {};
  const p = PID[id]; if (!p) return;
  const lec = !!o.lectura;      // 0.10.8: { lectura: true } = el detalle de consulta en el Resumen (no cambia de vista ni de filtros)
  if (S.abierto && (S.abierto !== id || DET.lectura !== lec)) cerrar({ sinFoco: true });
  if (S.abierto !== id) { DET.mes = null; DET.av = {}; DET.xab = {}; DET.rg = {}; }
  if (lec) {
    DET.lectura = true; S.abierto = id;
    if (!detPoner(id)) { S.abierto = null; DET.lectura = false; return; }
    pintarDetalle(p);
    const d = detEl(), r = d.getBoundingClientRect(); if (r.top > innerHeight - 140) { const tr = detTrig(id); if (tr) tr.closest('tr').scrollIntoView({ block: 'start' }); }
    return;
  }
  DET.lectura = false;
  const cambio = detAsegurar(p);
  S.abierto = id;
  if (S.vista !== 'capturar') vista('capturar');      // pintarCapturar → pintarGrid → detReubicar
  else if (cambio || !GEL.get(id) || !GEL.get(id).isConnected) pintarGrid();
  k95Mostrar(p);      // su categoría, abierta
  if (!detPoner(id)) { S.abierto = null; toast('Este producto no tiene casillas de captura'); return; }
  pintarDetalle(p);
  const g = GEL.get(id), d = detEl();
  if (o.fila) { const r = d.getBoundingClientRect(); if (r.top > innerHeight - 140) detIrA(g); }      // el detalle quedó fuera de la pantalla
  else { abrir.desde = detTrig(id); detIrA(g); const t = $('#det-t'); if (t) t.focus({ preventScroll: true }); }
}
/* lleva la fila arriba (debajo de los encabezados fijos: scroll-margin-top). Las filas tienen content-visibility: auto, así que las de arriba cambian
   de alto cuando se pintan y la fila se corre: se repite en los cuadros siguientes hasta que se queda quieta (como mucho 8 veces) */
function detIrA(g) {
  let n = 0, prev = null;
  const paso = () => { if (!g || !g.isConnected) return; g.scrollIntoView({ block: 'start' }); const t = Math.round(g.getBoundingClientRect().top); if (t !== prev && n++ < 8) { prev = t; requestAnimationFrame(paso); } };
  paso();
}
/* o = { foco: true } devuelve el foco al nombre del producto (✕, Esc); { sinFoco: true } no lo mueve (otro producto se abre) */
function cerrar(o) {
  o = o || {};
  const id = S.abierto, d = detEl(); if (!id) return;
  const lec = DET.lectura, g = lec ? null : GEL.get(id), t = detTrig(id), dentro = !!d && d.contains(document.activeElement);
  S.abierto = null; RS.p = null; DET.mes = null; DET.av = {}; DET.xab = {}; DET.rg = {}; abrir.desde = null; DET.lectura = false;
  if (d) { d.hidden = true; d.innerHTML = ''; detAparcar(); }      // vuelve a su lugar fuera de la grilla
  if (lec) resDetQuitar(id);      // 0.10.8: la fila del detalle de consulta en el Resumen
  if (g) { g.classList.remove('det-on'); const ab = uxAvAbierto(id); g.classList.toggle('ux-avc', !ab); g.querySelectorAll('[data-uxav]').forEach(b => b.setAttribute('aria-expanded', String(ab))); }
  if (t) { t.setAttribute('aria-expanded', 'false'); t.title = nombreProducto(PID[id]) + ' · ' + PID[id].clase + '. Toca para ver el detalle debajo de la fila'; }
  if (!o.sinFoco && (o.foco || dentro) && t) t.focus({ preventScroll: true });
}
const detAlternar = (id, o) => { if (S.abierto === id && DET.lectura === !!(o && o.lectura) && detVisible()) cerrar({ foco: true }); else abrir(id, o); };
/* pintarGrid (app_2b) llama aquí después de repintar: el detalle vuelve debajo de su fila, o se cierra si la fila ya no está en la lista */
function detReubicar() { const id = S.abierto; if (!id) return; if (!detPoner(id)) cerrar({ sinFoco: true }); }      // 0.10.8: también el de consulta (resDetPoner) después de repintar el Resumen
/* ✕ y Esc. Esc no cierra el detalle si antes tiene que cerrar otra cosa: el tooltip de una casilla, un menú o un aviso de unidades (sus manejadores) */
document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-det-cerrar]'); if (b) cerrar({ foco: true }); });
document.addEventListener('keydown', ev => {
  if (ev.key !== 'Escape' || ev.defaultPrevented || !S.abierto || !detVisible()) return;
  const t = ev.target; if (!t || !t.closest) return;
  if (t.closest('.ux-menu,[data-uxmenu][aria-expanded="true"],.unid-row,.unid-form,.ux-avo,[data-uxav],#cap-tip')) return;
  if (!t.closest('#det') && !t.closest(`#grid .pr[data-g="${CSS.escape(S.abierto)}"]`) && !t.closest(`#tab-dist tr[data-res-p="${CSS.escape(S.abierto)}"]`)) return;
  ev.preventDefault(); cerrar({ foco: true });
});

/* ---------- copias propias (rediseño 8-dic) ---------- */
const detU = t => String(t || '').replace(/^unidades de /, 'cajas de ');      // §3.3: "cajas de N pz", nunca "unidades de N pz"
const detUn = p => detU(uNom(p));
const detMayus = s => { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };
const detFechas = s => String(s || '').replace(/(\d{4}-\d{2}-\d{2})/g, x => fFecha(x));      // fechas crudas del motor → "2 dic 26"
const detPc = p => (((D.parametrosRestriccion || {}).porClase) || {})[p.clase] || {};
const detExpo = cl => { const pc = (((D.parametrosRestriccion || {}).porClase) || {})[cl] || {}; return pc.tipo ? pc.tipo === 'EXPORTACION' : KAMN === 'MONICA'; };      // = ocExpo
const detSinInvCl = cl => !(D.distribuidores[cl] || {}).invFecha && !P.some(p => p.clase === cl && p.inv);
const detSinInvTxt = cl => `${cl} ${tipoDe(cl) === 'sell in directo' ? 'es venta directa de Brinova: no hay inventario del cliente' : 'no manda reporte de inventario'}. Sin inventario no se pueden medir los días ni calcular el pedido sugerido; tu forecast se captura igual`;
const detSinInvP = p => !detExpo(p.clase) && (detSinInvCl(p.clase) || !p.inv);
function detMotivo(p) {      // = ocMotivo
  const mo = String((p.restriccion && p.restriccion.motivo) || '');
  if (detExpo(p.clase)) return mo;
  if (detSinInvCl(p.clase)) return detSinInvTxt(p.clase);
  if (!p.inv && (/no reporta inventario|se vende directo/i.test(mo) || !mo)) return `${p.clase} no reporta inventario de este producto${esTiendas(p.clase) ? ' en sus tiendas' : ''}: sin inventario no se calcula su pedido sugerido`;
  return mo;
}
const detP097 = cl => { const x = D.parametrosRestriccion && D.parametrosRestriccion.propuesta097; return x && x.porClase ? x.porClase[cl] || null : null; };      // = p097De
const detUnida = cl => { const pr = D.parametrosRestriccion, o = pr && pr.porClase && pr.porClase[cl], x = detP097(cl); return !!(o && x && o.lt === x.lt && o.dohObj === x.dohObj); };      // = p097Unida
function detCont(pc, x) {      // = cont097
  if (!x.contenedores) return '';
  const pct = Math.round(Math.min(x.llenadoUltimo || 0, 1) * 100), lleno = pct >= 98 ? 'lleno' : 'al ' + pct + ' %', t = pc.contenedor || 'contenedor';
  if (x.contenedor && x.combinacion) {
    if (x.contenedores === 1) return `1 contenedor ${x.combinacion.replace(/^1×/, '')} ${lleno}`;
    return `${x.contenedores} contenedores (${x.combinacion}), ${pct >= 98 ? 'todos llenos' : 'el más chico ' + lleno}`;
  }
  return x.contenedores === 1 ? `1 contenedor ${t} ${lleno}` : `${x.contenedores} contenedores ${t} (el último ${lleno})`;
}
function detOrdenesDe(p) {      // = o10DelProd: las órdenes del país en las que entra el producto, con su fila
  const pc = detP097(p.clase), x7 = D.parametrosRestriccion && D.parametrosRestriccion.propuesta097, cs = (x7 && x7.colsDetalle) || [];
  if (!pc) return [];
  return (pc.ordenes || []).map(o => { const r = ((o.detalle) || []).map(v => { const f = {}; cs.forEach((k, i) => { f[k] = v[i]; }); return f; }).find(f => f.id === p.id); return [o, r]; }).filter(x => x[1]);
}
function detEstCod(p, c, m) {      // = k95Est: pronóstico estimado de un código en un mes, en su unidad
  const u = c.pzPorU; if (!u || sinEst(p)) return null;
  const alg = c.cod === p.principal && p.alg && p.alg[m] != null ? p.alg[m] / u : null;
  if (fuenteEst(p) !== 'algoritmo') return alg;
  if (p.codigos.some(x => x.calc && x.calc.fc && Object.keys(x.calc.fc).length > 0)) { const f = c.calc && c.calc.fc; return f && f[m] != null ? f[m] / u : null; }
  return alg;
}
/* meses del detalle: los 12 anteriores al mes en curso, el mes en curso y los de captura */
function detMeses() { const a = []; for (let m = addM(MC, -12); m < MC; m = addM(m, 1)) a.push(m); return [...new Set(a.concat([MC], MK))].sort(); }
/* historial (= meses anteriores y siguientes de k82, app_2b): 12 antes del mes en curso … hasta antes de la captura; después de la captura hasta el último pronosticado */
function detK82(k) { const o = []; if (k === 'ant') { for (let m = addM(MC, -12); m < MK[0]; m = addM(m, 1)) o.push(m); } else if (ULT_MF > MK[MK.length - 1]) { for (let m = addM(MK[MK.length - 1], 1); m <= ULT_MF; m = addM(m, 1)) o.push(m); } return o; }
const detK82Valor = (c, m) => m < MC ? ((c.kamPasado && c.kamPasado[m] != null) ? c.kamPasado[m] : null) : vig(c, m);
/* estado del pedido de un mes, en palabras (= ocEst de app_2a) */
const DET_K = { va: 'Con pedido', alcanza: 'Cubierto', max: 'Sobrestock', espera: 'En espera', tarde: 'Fuera de plazo', sin: 'Sin datos', sininv: 'Sin inventario' };
const detCjTxt = n => fN(n) + (Math.round(n) === 1 ? ' caja' : ' cajas');
function detPorPais(p, m) {
  const pc = detP097(p.clase), e = pc && (pc.esperas || []).find(x => x.mes === m && x.regla !== 'tarde'), f = r92Mes(p, m) || {};
  if (e && e.motivo) return detFechas(e.motivo);
  const d = r92DecTxt(p, m); if (d) return d;
  const dm = String(f.decisionMotivo || '').split(/\.\s/)[0];
  return dm ? detFechas(dm.replace(/\.$/, '')) : '';
}
function detEst(p, m) {
  const r = r92(p);
  if (!r) { const mo = p.restriccion ? detMotivo(p) : ''; return { k: detSinInvP(p) ? 'sininv' : 'sin', por: mo ? detFechas(String(mo).replace(/[.\s]+$/, '')) : 'este producto no tiene los datos para calcular el pedido sugerido' }; }
  const f = r92Mes(p, m), x = { r, f, ppc: r.pzPorCaja || 1 };
  if (!f || f.sugeridoPz == null) return Object.assign(x, { k: 'sin', f: null, por: 'no hay cálculo del pedido para ' + ml(m) });
  const cam = f.enCaminoPz > 0 ? ' (contando lo que ya viene en camino)' : '';
  if (f.sugeridoPz > 0) return Object.assign(x, { k: 'va', por: f.faltaPz > 0 ? `sin pedir cerraría ${ml(m)} con ${diasTxt(Math.max(0, f.alcanzaDias || 0))} de inventario${cam}; para llegar a su objetivo de ${diasTxt(f.objetivoDias)} le faltan ${fN(f.faltaPz)} pz` : 'no le falta, pero se suma para llenar el contenedor del país' });
  if (f.tarde && f.faltaTardePz > 0) return Object.assign(x, { k: 'tarde', por: `la OC tenía que crearse a más tardar el ${fFecha(f.ocLimite)} y ya pasó: faltan ${fN(f.faltaTardePz)} pz (${detCjTxt(Math.ceil(f.faltaTardePz / x.ppc - 1e-9))})` });
  if (f.faltaPz > 0) return Object.assign(x, { k: 'espera', por: `le faltan ${fN(f.faltaPz)} pz, pero ese mes ${p.clase} no pide: ${detPorPais(p, m) || 'junta carga para llenar el contenedor'}` });
  if (f.alcanzaDias != null && r.dohMax != null && f.alcanzaDias > r.dohMax) return Object.assign(x, { k: 'max', por: `sin pedir cierra ${ml(m)} con ${diasTxt(f.alcanzaDias)} de inventario${cam}, más que el máximo de ${diasTxt(r.dohMax)}` });
  return Object.assign(x, { k: 'alcanza', por: f.alcanzaDias == null ? 'no tiene venta reciente: no hace falta pedir' : `sin pedir cierra ${ml(m)} con ${diasTxt(f.alcanzaDias)} de inventario${cam} y su objetivo es ${diasTxt(f.objetivoDias)}` });
}

/* ---------- 1) encabezado: nombre, códigos, clase y categoría; debajo, los avisos como chips; a la derecha, las acciones juntas
   (0.10.10: «Usar estimado» y «Volver a mi formulario» pasan aquí desde el segundo renglón de cifras; en consulta, «Capturar este producto») ---------- */
function detListoHtml(p) {      // la casilla «Listo»: [data-k72] → k72Poner + k72Despues (app_9), igual que la fila de Capturar
  if (!p.cap.length) return '';
  const on = k72Cerrado(p), puede = k72Puede();
  const tit = !puede ? k72PorQue() : on ? k72CerradoTxt(p) + '. Desmárcala para reabrirlo y cambiar sus números.' : 'Márcala cuando termines de revisarlo: sus casillas quedan bloqueadas hasta que lo reabras.';
  return `<label class="det-listo${on ? ' on' : ''}" title="${esc(tit)}"><input type="checkbox" data-k72="${esc(p.id)}"${on ? ' checked' : ''}${puede ? '' : ' disabled'} aria-label="${esc('Listo: ' + nombreProducto(p) + ' (' + p.clase + ')')}"><span>Listo</span></label>`;
}
function detAccHtml(p) {
  if (DET.lectura) return p.cap.length ? `<button type="button" class="ui-btn txt det-ircap" data-det-cap="${esc(p.id)}" title="Abre Capturar con este producto y su detalle, para escribir tu forecast">Capturar este producto</button>` : '';
  if (!p.cap.length) return '';
  const cp = p.cap.find(c => c.cod === p.principal && c.pzPorU), bloq = VENCIDO || k72Cerrado(p) || k72SoloLectura(), dis = bloq ? ' disabled' : '';
  const usar = cp && puedeCopiarEst(p) ? `<button type="button" class="ui-btn sec" data-det-est="${esc(p.id)}"${dis} title="${esc('Pone en las casillas de ' + cp.cod + ' (en la fila) el pronóstico estimado de cada mes. Los meses sin estimado quedan como están.')}">${estLanz(p) ? 'Usar estimado de lanzamiento' : 'Usar estimado'}</button>` : '';
  return `<div class="ui-btns det-btns">${usar}<button type="button" class="ui-btn txt" data-det-volver="${esc(p.id)}"${dis} title="Deshace tus cambios de este producto: vuelve a los números de tu formulario vigente">Volver a mi formulario</button></div>${detListoHtml(p)}`;
}
/* 0.10.10 · los avisos del producto en una línea de chips (los mismos íconos y colores del indicador de la fila, UXT); tocar uno muestra su
   explicación debajo. Antes: una caja gris con viñetas (consulta) o debajo de la fila (Capturar; con el detalle abierto ya no se repiten ahí) */
function detAvisosHtml(p) {
  const a = uxAvLista(p); if (!a.length) return '';
  const xs = a.map(([t, c, x], i) => {
    const u = UXT[t] || UXT.nota;
    let txt = c === x ? `${u[2]}: ${u[3]}` : detMayus(x);
    if (t === 'unid') txt = DET.lectura ? 'Posible error de unidades: se confirma o se corrige en Capturar.' : 'Posible error de unidades: confírmalo o corrígelo en la fila del producto («Es correcto» o «Corregir»).';
    else if (/^(Sobrestock|Exceso|Riesgo de quiebre)/.test(c) && p.inv && dias(p) != null) txt = `${c}: ${diasTxt(dias(p))} de inventario (${reglaTxt(reglaInventario(p.clase))}).`;
    return { i, u, c: String(c).replace(/^Muy (arriba|abajo) del est\.$/, 'Tu forecast muy $1 del estimado'), txt };
  });
  return `<div class="det-av" role="group" aria-label="Avisos de este producto">${xs.map(x => `<button type="button" class="ux-avt ${x.u[0]} det-chip" data-det-av="${x.i}" aria-expanded="${!!DET.av[x.i]}" aria-controls="det-avt-${x.i}"><span class="ux-avi" aria-hidden="true">${esc(x.u[1])}</span>${esc(x.c)}</button>`).join('')}</div>`
    + xs.map(x => `<p class="det-avt ${x.u[0]}" id="det-avt-${x.i}"${DET.av[x.i] ? '' : ' hidden'}>${esc(x.txt)}</p>`).join('');
}
function detEncHtml(p) {
  const cods = [...new Set(p.codigos.map(c => c.cod))];
  return `<header class="det-ph"><div class="det-tit"><h3 class="det-t" id="det-t" tabindex="-1">${esc(nombreProducto(p))}</h3>
      <p class="det-meta"><span>${esc(cods.join(' · '))}</span><span>${esc(palabraClase({ cls: [p.clase] }))}: <b>${esc(p.clase)}</b></span><span>${esc(p.cat ? nombreCat(p.cat) : 'Sin categoría')}</span>${pillNuevo(p)}${pillInnov(p)}${DET.lectura ? '<span class="det-lec-t">solo consulta</span>' : ''}</p>${detAvisosHtml(p)}</div>
    <div class="det-acc">${detAccHtml(p)}<button type="button" class="ui-cerrar" data-det-cerrar aria-label="${esc('Cerrar el detalle de ' + nombreProducto(p))}" title="Cerrar el detalle (Esc)">${ICO_X}</button></div></header>`;
}

/* ---------- 2) cifras clave (0.10.10): venta de los 3 últimos meses completos (venta3m, §3.2) y en BI la moneda local · inventario (htmlInv, §3.4)
   con su regla · tu forecast contra el estimado de los MISMOS meses (dif) y a precio de lista · el pedido sugerido del próximo pedido del país
   (o del primer mes con pedido) · objetivo de inventario, venta diaria y lead time. Las casillas viven SOLO en la fila (0.10.6) ---------- */
function detCifrasHtml(p) {
  const f = fac(p), v3 = venta3m(p), t = v3.var, un = detUn(p), viejo = !!p.inv && invViejo(p.clase), rg = reglaInventario(p.clase), r = r92(p);
  const tile = (lb, v, sub, cls, tit) => `<div class="det-k${cls ? ' ' + cls : ''}"${tit ? ` title="${esc(tit)}"` : ''}><span class="det-k-l">${lb}</span><span class="det-k-v">${v}</span>${sub ? `<span class="det-k-s">${sub}</span>` : ''}</div>`;
  /* 0.10.8: con una base muy chica (el año anterior vendió menos de la décima parte) no se muestra un % absurdo (+10 800 %): se dice cuánto vendió */
  const crec = t == null ? '' : crecChica(v3) ? `<span class="flat" title="${esc('El porcentaje contra el año anterior no dice nada con una base tan chica (' + fN(v3.pzAnt) + ' pz)')}">el año anterior casi no vendió (${fN1(v3.pzAnt / f)})</span>` : `<span class="${cls3(t)}">${flecha(t) + fP(t)}</span> contra el año anterior`;
  const loc = (() => { const vl = ventaLocalDe(p.clase), vp = p.ventaLocal; return vl && vp && ok(vp.total3) ? BI(`<span title="${esc(vl.queEs || '')}">${esc(fMon(vp.total3, vl.moneda))} en moneda local</span>`) : ''; })();      // moneda local: solo BI (§2.1)
  const inv = p.inv ? htmlInv(dias(p), rg, { viejo, nota: viejo ? 'dato viejo' : false, sinDias: k83SinDias(p), titulo: 'Inventario al ' + fFecha(invDiaReal(p)) + (conTransito(p) ? ', con el tránsito que cuenta' : '') })
    : `<span class="det-k-v0">${tipoDe(p.clase) === 'sell in directo' || p.sinInventario ? 'venta directa' : 'sin reporte'}</span>`;
  /* 0.10.8: el % compara los MISMOS meses (dif: sin los meses sin forecast todavía) y dice cuáles */
  const d = dif(p), ms = mkCon(p), fuera = MK.filter(m => !ms.includes(m));
  const fc = !p.cap.length ? esc('Este producto no tiene un código para capturar en ' + p.clase)
    : (sinEst(p) ? 'sin estimado para comparar' : `<span class="${cls3(d)}">${flecha(d)}${fP(d)}</span> contra el estimado (${fN1(algCmp(p) / f)}${fuera.length ? ', ' + esc(fMeses(ms)) : ''})`) + '<br>' + esc(fC(kamValM(p, MK)) + ' a precio de lista') + (fuera.length ? '<br>' + esc(fMeses(fuera) + ' sin forecast todavía') : '');
  let ped = '';
  if (r) {
    const msC = detMesesCalc(p), m = msC.length ? detMesDef(p, msC) : null, x = m ? r92Mes(p, m) : null;
    if (x) {
      const e = detEst(p, m), prox = msC.find(z => ((r92Mes(p, z) || {}).sugeridoPz || 0) > 0);
      ped = tile(`Pedido sugerido · ${esc(ml(m))}`, `${esc(detCjTxt(x.sugeridoCajas || 0))} ${detEtiq(e)}`, [x.ocLimite && r.lt > 0 ? 'OC a más tardar ' + fFecha(x.ocLimite) : '', prox && prox !== m ? 'el próximo con pedido: ' + ml(prox) + ' (' + detCjTxt(r92Mes(p, prox).sugeridoCajas) + ')' : ''].filter(Boolean).map(esc).join('<br>'), 'det-k-ped');
    }
  }
  return `<div class="det-kpis">`
    + tile(`Venta ${esc(v3.etiqueta)}`, `${fN1(v3.pz / f)} <small>${esc(un)}</small>`, crec + (loc ? (crec ? '<br>' : '') + loc : ''), '', v3.nota || 'Los 3 últimos meses completos')
    + tile(p.inv ? `Inventario al ${esc(fFecha(invDiaReal(p)))}` : 'Inventario', inv, p.inv && !rg.sinRegla ? esc(reglaTxt(rg)) : '', 'det-k-inv')
    + tile(`Tu forecast ${esc(fMeses(MK))}`, `${fN1(kamPz6(p) / f)} <small>${esc(un)}</small>`, fc)
    + ped
    + (r ? tile('Objetivo de inventario', esc(diasTxt(r.objetivoDias)), esc(fN1(r.ventaDiariaPz) + ' pz por día · ' + (r.lt > 0 ? 'lead time ' + diasTxt(Math.round(r.lt)) : 'entrega local'))) : '')
    + `</div>`;
}
function detNotaHtml(p) {
  if (!p.cap.length) return '';
  const notaId = p.princ.id, nota = (local[notaId] && local[notaId].nota != null) ? local[notaId].nota : ((remote[notaId] && remote[notaId].nota) || '');
  if (DET.lectura) return nota.trim() ? `<p class="det-nota-lec"><span class="det-mut">Comentario</span>${esc(nota)}</p>` : '';      // 0.10.8: consulta, el comentario como texto
  return `<label class="det-nota-l">Comentario <span class="det-mut">(motivo si te separas del estimado: promociones, quiebres; se guarda al tocar Guardar)</span><textarea rows="2" id="nota-${sid(notaId)}" data-nota="${esc(notaId)}"${k82Pend(notaId) ? ' class="k82-sg"' : ''}>${esc(nota)}</textarea></label>`;
}
/* Ver más › por código: lo que antes mostraban las casillas del panel, sin casillas (tu forecast de cada código y su estimado, en su unidad) */
function detCodHtml(p) {
  if (!p.cap.length) return '';
  const filas = p.cap.map(c => {
    const est = MK.map(m => detEstCod(p, c, m)), hay = est.some(v => v != null), u = detU(uCod(c));
    return `<tr class="det-cas-r"><th scope="row" title="${esc(nombreCodigo(c))}"><b>${esc(c.cod)}</b><small>${esc(u)}</small></th>${MK.map(m => `<td class="n">${fN(kamU(c, m))}</td>`).join('')}<td class="n det-cas-t">${fN(MK.reduce((a, m) => a + kamU(c, m), 0))}</td></tr>`
      + `<tr class="det-cas-e"><th scope="row">Estimado</th>${est.map(v => `<td class="n">${v == null ? '—' : fN1(v)}</td>`).join('')}<td class="n">${hay ? fN1(est.reduce((a, v) => a + (v || 0), 0)) : '—'}</td></tr>`;
  }).join('');
  return `<div class="det-sh"><h3 id="det-cod-t">Por código</h3><span class="det-mut">tu forecast (se escribe en la fila del producto) y el estimado de cada código, en su unidad · ${esc(ml(MC))} en curso no se cambia</span></div>
    <div class="det-cas-w" role="region" tabindex="0" aria-labelledby="det-cod-t"><table class="det-cas"><colgroup><col class="det-cas-l">${MK.map(() => '<col>').join('')}<col class="det-cas-tc"></colgroup>
      <thead><tr><th scope="col">${p.cap.length > 1 ? 'Códigos' : 'Código'}</th>${MK.map(m => `<th scope="col" class="n">${esc(fMeses([m]))}</th>`).join('')}<th scope="col" class="n">Total</th></tr></thead><tbody>${filas}</tbody></table></div>`;
}

/* ---------- 3) la tabla mes a mes (12 atrás + en curso + 5 de captura), en la unidad del producto ---------- */
function detTablaHtml(p) {
  const ms = detMeses(), f = fac(p), r = r92(p), rg = reglaInventario(p.clase), expo = r92Expo(p), inc = INCOMP[p.clase] || [];
  const mInv = p.inv && p.inv.fecha && String(p.inv.fecha).slice(0, 7) < MC ? String(p.inv.fecha).slice(0, 7) : null;
  /* pedido sugerido y llega: siempre en las cajas del cálculo (las mismas cifras que Capturar y la 0.9.19); si esas cajas no son la unidad de la tabla, la fila lo dice */
  const cajas = !r || f === (r.pzPorCaja || 1), uR = r ? detU('cajas de ' + fN(r.pzPorCaja) + ' pz') : '', lbR = t => cajas ? t : t + '<small>en ' + esc(uR) + '</small>';
  const X = m => { const x = r && r92Mes(p, m); return x && r92Calc(x) ? x : null; };
  const sel = detMesSel(p), calc = detMesesCalc(p);      // 0.10.10: la columna del mes del cálculo, marcada
  const td = (m, h, t, c) => `<td class="n${m === MC ? ' det-cur' : MK.includes(m) ? ' det-capm' : ''}${m === sel ? ' det-sel' : ''}${c ? ' ' + c : ''}"${t ? ` title="${esc(t)}"` : ''}>${h}</td>`;
  /* 0.10.8 · cada fila con serie en el gráfico lleva su glifo (glifoSerie: el mismo color y trazo de la leyenda, de las MISMAS series del gráfico,
     cfgProducto) y data-k para resaltar su serie al pasar el mouse. Las filas sin serie (inventario, llega, OC límite, contenedor) sin glifo */
  const SER = {}; cfgProducto(p).series.forEach(s => { if (s.key && s.data && Object.keys(s.data).length) SER[s.key] = s; });
  const fila = (lb, fn, cls, tit, k) => { const s = k && SER[k];
    return `<tr${cls ? ` class="${cls}"` : ''}${s ? ` data-k="${esc(k)}"` : ''}><th scope="row"${tit ? ` title="${esc(tit)}"` : ''}><span class="det-rl"><span class="det-gl">${s ? glifoSerie(s) : ''}</span><span>${lb}</span></span></th>${ms.map(m => { const v = fn(m) || ['']; return td(m, v[0], v[1], v[2]); }).join('')}</tr>`; };
  const enG = k => SER[k] ? ' En el gráfico: «' + SER[k].nombre + '».' : '';
  const sinR = r ? '' : (p.restriccion && PR92 ? detMayus(detMotivo(p) || 'sin pedido sugerido') : 'sin pedido sugerido');
  const filas = [
    fila('Venta', m => m < MC && MH.includes(m) ? (inc.includes(m) && !(p.real[m] > 0) ? ['<small>sin reporte</small>', incTxt(p.clase, m)] : [fN1((p.real[m] || 0) / f)]) : m === MC ? ['<small>en curso</small>', ml(MC) + ' está en curso: la venta se ve al cierre del mes'] : null, '', realNombre([p]) + enG('real'), 'real'),
    fila('Tu forecast', m => {
      if (m < MC) { const v = p.kamPasadoPz && p.kamPasadoPz[m]; return ok(v) && v > 0 ? [fN1(v / f), 'Forecast registrado en su momento (formulario oficial de ese mes)'] : ['—']; }
      if (sinFcst(p, m)) return ['<small>sin forecast</small>', 'Todavía no hay formulario de ' + ml(m) + ' y no lo capturaste'];
      const e = r ? r92EstadoVis(p, m) : null;
      return [`${e ? `<i class="det-e e-${e}" aria-hidden="true"></i>` : ''}${fN1(kamPz(p, m) / f)}${e ? `<span class="vh"> (${esc(R92E[e][1])})</span>` : ''}`, (m === MC ? 'Oficial del mes en curso (no se captura)' : 'Tu captura') + (e ? ' · ' + R92E[e][1] : '')];
    }, 'det-kam', 'Tu forecast.' + enG('kam') + (SER.kp ? ' Los meses pasados son el número que quedó en tu formulario de cada mes («' + SER.kp.nombre + '», el círculo naranja).' : ''), 'kam'),
    fila('Estimado', m => !sinEst(p) && p.alg && p.alg[m] != null ? [fN1(p.alg[m] / f)] : m >= MC ? ['—'] : null, '', 'Pronóstico estimado: venta real de 3, 6 y 12 meses × temporada.' + enG('alg'), 'alg'),
    fila('Inventario (días)', m => {
      const x = m >= MC ? X(m) : null;
      if (x && x.diasFinal != null) return [htmlInv(Math.max(0, Math.round(x.diasFinal)), rg, { corto: true, nota: false }), 'Al cierre de ' + ml(m) + ' con el pedido sugerido' + (x.quiebreDohMin ? ': queda bajo el mínimo' : '')];
      if (m === mInv) return [htmlInv(dias(p), rg, { corto: true, nota: false, viejo: invViejo(p.clase), sinDias: '—' }), 'Inventario al ' + fFecha(invDiaReal(p)) + (conTransito(p) ? ', con el tránsito que cuenta' : '') + ' · ' + reglaTxt(rg)];
      return m >= MC ? ['—', sinR] : null;
    }, 'det-invr', reglaTxt(rg)),
    fila(lbR('Pedido sugerido'), m => {
      if (m < MC) return null; const x = X(m); if (!x) return ['—', sinR];
      const t = r92TipMes(p, m).join(' ');
      if (x.sugeridoPz > 0) return [`<b>${fN(x.sugeridoCajas)}</b>`, t];
      if (x.tarde === true ? x.faltaTardePz > 0 : x.estado === 'tarde') return ['0<small class="down">fuera de plazo</small>', t];
      if (x.decision === 'esperar' && x.faltaPz > 0) return ['0<small>en espera</small>', t];
      return ['0', t];
    }, 'det-sug', (uR ? 'En ' + uR + '. ' : '') + 'Lo que falta para el objetivo, redondeado a cajas completas.' + enG('sug'), 'sug'),
    fila(lbR('Llega (tránsito)'), m => { if (m < MC) return null; const x = X(m); if (!x) return ['—', sinR]; return x.llegaPz > 0 ? ['+' + r92Cj(x.llegaPz, r), (x.llega || []).map(detLlegaTxt).join(' · ')] : ['0']; }, '', 'Mercadería ya comprada que llega ese mes')
  ];
  if (expo) {
    const cont = detPc(p).contenedorMes;
    filas.push(fila('OC límite', m => { if (m < MC) return null; const x = X(m); if (!x || !x.ocLimite) return ['—']; return [`<span${x.tarde ? ' class="down"' : ''}>${esc(fFecha(x.ocLimite))}</span>${x.tarde ? '<small class="down">ya pasó</small>' : ''}`, r92FechasTxt(r, x, m)]; }, 'det-chica', 'Último día para crear la OC y que llegue en el mes: fin de mes − lead time'));
    if (cont) filas.push(fila('Contenedor', m => { if (m < MC) return null; const c = cont.porMes && cont.porMes[m]; return !c || !c.contenedores ? ['—'] : [`${esc(c.combinacion || c.contenedores + ' × ' + cont.tipo)}<small>al ${nf.format(Math.round((c.llenadoUltimo || 0) * 100))} %</small>`, fN1(c.m3) + ' m³ de todos los pedidos sugeridos de ' + p.clase + ' en ' + ml(m)]; }, 'det-chica', 'Todos los pedidos sugeridos del país en ese mes juntos'));
  }
  return `<div class="det-mm-w" id="det-mm-w" role="region" tabindex="0" aria-labelledby="det-mm-t"><table class="ui-tabla det-mm" style="--det-n:${ms.length}"><colgroup><col class="det-c-l">${ms.map(() => '<col class="det-c-m">').join('')}</colgroup>
    <thead><tr><th scope="col">En ${esc(detUn(p))}</th>${ms.map(m => `<th scope="col" data-m="${m}" class="n${m === MC ? ' det-cur' : MK.includes(m) ? ' det-capm' : ''}${m === sel ? ' det-sel' : ''}${calc.includes(m) ? ' det-th-m' : ''}"${calc.includes(m) ? ` title="${esc('Toca para ver el cálculo del pedido de ' + ml(m))}"` : ''}>${esc(fMeses([m]))}${m === MC ? '<small>en curso</small>' : m === MK[0] ? '<small>captura</small>' : ''}</th>`).join('')}</tr></thead>
    <tbody>${filas.join('')}</tbody></table></div>`;
}
function detLlegaTxt(l) {
  return l.tipo === 'facturado' ? 'Facturado por Brinova en ' + ml(l.mesCompra || '') + ' (después del corte): ' + fN(l.pz) + ' pz'
    : (l.tipo === 'pedido' ? 'Pedido ' : 'Factura ') + r92Corto(l.orden) + ': ' + fN(l.pz) + ' pz, llega ~' + fFecha(l.fecha);
}
/* tablas con desplazamiento lateral: el ancho de los meses se ajusta para que entren columnas ENTERAS (ni la primera ni la última quedan cortadas);
   la tabla mes a mes arranca en los meses de captura */
function detAjustar(w) {
  const t = w && w.querySelector('table'); if (!t) return;
  t.style.removeProperty('--det-c');
  const cs = getComputedStyle(t), l = parseFloat(cs.getPropertyValue('--det-l')) || 160, c = parseFloat(cs.getPropertyValue('--det-c')) || 76, n = +cs.getPropertyValue('--det-n') || 12, disp = w.clientWidth - l;
  const k = Math.max(1, Math.floor(disp / c));      // columnas un poco más anchas, nunca más angostas que el mínimo if (k >= n || disp <= 0) return;
  const c2 = disp / k; if (c2 >= c * 0.85 && c2 <= c * 1.3) t.style.setProperty('--det-c', c2.toFixed(2) + 'px');
}
function detIrFin() { $$('#det .det-mm-w').forEach(detAjustar); const w = $('#det-mm-w'); if (w) w.scrollLeft = w.scrollWidth; }
document.addEventListener('toggle', ev => { if (ev.target.id === 'det-mas' && ev.target.open) $$('#det-mas .det-mm-w').forEach(detAjustar); }, true);
window.addEventListener('resize', () => { if (detVisible()) { clearTimeout(detIrFin.t); detIrFin.t = setTimeout(detIrFin, 150); } });

/* ---------- 4) el gráfico: venta, tu forecast, estimado y pedido sugerido (inventario y llega en el tooltip, como en la tabla) ---------- */
function cfgProducto(p) {
  const o = { meses: detMeses(), series: seriesDe([p], p).filter(s => s.tipo !== 'col'), estados: true, incompletos: INCOMP[p.clase] || [], exclKam: exclKamDe([p.clase]), eje: fCx, tip: v => fN1(v) + ' ' + detUn(p), titulo: 'Mes a mes de ' + nombreProducto(p) + ', en ' + detUn(p), izq: 50, h: 240,
    marca: detMesSel(p), alClic: m => detElegirMes(m) };      // 0.10.10: la banda del mes del cálculo; tocar (o Enter) un mes con cálculo lo elige
  const rs = r92Series(p); if (rs) o.series.push(...rs.series);      // pedido sugerido (y meses en espera), en la unidad del producto
  o.tipExtra = m => detTipMes(p, m);
  return o;
}
function detTipMes(p, m) {
  const L = [], x = r92Mes(p, m), f = fac(p);
  if (x && r92Calc(x)) { if (x.llegaPz > 0) L.push('Llega: ' + fN1(x.llegaPz / f) + ' ' + detUn(p)); if (x.diasFinal != null) L.push('Inventario al cierre con el pedido sugerido: ' + diasTxt(Math.max(0, x.diasFinal))); }
  else if (p.inv && p.inv.fecha && String(p.inv.fecha).slice(0, 7) === m && dias(p) != null) L.push('Inventario al ' + fFecha(invDiaReal(p)) + ': ' + diasTxt(dias(p)));
  return L.concat(r92(p) ? r92TipMes(p, m) : []);
}
function graficoProducto(p) {
  const el = $('#ch-prod'); if (!el) return;
  const o = cfgProducto(p);
  grafico(el, o);
  $('#lg-prod').innerHTML = leyenda(o.series, true, true);      // 0.10.8: con los glifos SVG de la tabla «Mes a mes»
}
/* 0.10.8 · pasar el mouse por una fila de «Mes a mes» con serie resalta esa serie en el gráfico (las demás se atenúan) */
function detResaltar(k) {
  const svg = $('#ch-prod svg'); if (!svg) return;
  const ks = !k ? [] : k === 'kam' ? ['kam', 'kp'] : k === 'sug' ? ['sug', 'esp'] : [k];      // la fila Tu forecast trae también los meses pasados; la del pedido, los meses en espera
  svg.querySelectorAll('[data-k]').forEach(e => e.classList.toggle('g-tenue', !!k && !ks.includes(e.dataset.k)));
  $$('#lg-prod [data-k]').forEach(e => e.classList.toggle('g-tenue', !!k && !ks.includes(e.dataset.k)));
}
document.addEventListener('pointerover', ev => { const t = ev.target; if (!t.closest || !t.closest('#det-mm')) return; const tr = t.closest('tr[data-k]'); detResaltar(tr ? tr.dataset.k : null); });
document.addEventListener('pointerout', ev => { const t = ev.target; if (!t.closest || !t.closest('#det-mm')) return; const r = ev.relatedTarget; if (!r || !r.closest || !r.closest('#det-mm tr[data-k]')) detResaltar(null); });

/* ---------- 5) el cálculo del pedido (0.10.10, propuesta A elegida por la usuaria el 9-dic: "esa sección de por qué este pedido se ve horrible…
   las vistas gráficas sí me gustan… eso debería estar siempre afuera, bien puesto"). Ya no es el acordeón «¿Por qué este pedido?»: una tarjeta
   siempre a la vista con el mes elegido (botones con el pedido de cada mes; también se elige tocando el mes en la tabla o en el gráfico), el
   resultado, los pasos 1 y 2 lado a lado en piezas y cajas, cada uno con una barra en la MISMA escala y la raya del objetivo (tocar un paso
   muestra su cuenta: el mismo «Cálculo / Qué significa» de antes), el paso 3, las fechas, tu forecast y la orden del país en renglones cortos,
   las reglas en una línea con «más», y lo largo (mes por mes en palabras, órdenes del país, tabla de BI) plegado en «Explicación en palabras» ---------- */
const detMesesCalc = p => r92(p) ? r92Ms().filter(m => r92Calc(r92Mes(p, m))) : [];      // el mes en curso y los de captura con cálculo
function detMesDef(p, ms) {
  const pc = detP097(p.clase), x = pc && pc.proximaOrden && pc.proximaOrden.mes;
  if (x && ms.includes(x)) return x;
  return ms.find(m => ((r92Mes(p, m) || {}).sugeridoPz || 0) > 0) || ms[0];
}
function detMesSel(p) { const ms = detMesesCalc(p); return !ms.length ? null : ms.includes(DET.mes) ? DET.mes : detMesDef(p, ms); }
const detEtiq = e => `<span class="det-tag k-${e.k}">${esc(DET_K[e.k])}</span>`;
function detSinCalcTxt(p) {      // = la primera rama de r92Html: por qué no hay pedido sugerido
  if (detSinInvP(p)) return esc(detMayus(detMotivo(p))) + '.';
  const mo = String(p.restriccion.motivo || '');
  if (/lanzamiento\?/i.test(mo)) return 'Producto nuevo sin venta ni inventario: no hay pedido sugerido. Cuando se registre un análogo o un volumen de lanzamiento, el pedido se calcula.';
  if (/apagada en cadenas/i.test(mo)) return 'En las cadenas el pedido sugerido está apagado por ahora: se activa cuando el KAM lo decida con BI.';
  return (mo ? 'Todavía no hay pedido sugerido para ' + esc(p.clase) + '. ' + esc(detMayus(detFechas(mo.replace(/[.\s]+$/, '')))) + '.' : 'Sin pedido sugerido: no aplica.') + ' Tu forecast no se compara contra el inventario.';
}
function detParHtml(p, r) {
  const tramos = r.ltTramos && r.lt > 0 ? ` (${fN(r.ltTramos.pedidoFactura)} pedido → factura + ${fN(r.ltTramos.facturaEmbarque)} factura → embarque + ${fN(r.ltTramos.transito)} de viaje)` : '';
  const vd = r.ventaDiariaFuente ? (r.ventaDiariaFuente.texto || 'venta diaria del estimado de lanzamiento') : r.ventana ? fMeses(r.ventana.meses) : '';
  return `<p class="det-par">Venta diaria <b>${fN1(r.ventaDiariaPz)} pz</b>${vd ? ' (' + esc(vd) + ')' : ''} · objetivo <b>${diasTxt(r.objetivoDias)}</b> = ${detCjTxt(Math.round(r.ventaDiariaPz * r.objetivoDias / (r.pzPorCaja || 1)))} de ${fN(r.pzPorCaja)} pz${r.dohFuente === 'producto' ? ' (de este producto' + (r.dohMotivo ? ': ' + esc(r.dohMotivo) : '') + ')' : ''} · ${r.lt > 0 ? 'lead time <b>' + diasTxt(r.lt) + '</b>' + esc(tramos) : 'entrega local: sin tránsito ni contenedor, cada mes se pide lo que falta'}</p>`;
}
/* los pasos del mes: las mismas filas (y las mismas condiciones) y los mismos textos de «Cálculo / Qué significa» que la explicación de antes.
   a/b = dónde empieza y termina la barra del paso, en piezas (la misma escala para todos los pasos del mes) */
function detPasos(p, m) {
  const e = detEst(p, m), f = e.f, r = e.r; if (!f) return { e, sin: true };
  const tie = !detExpo(p.clase) && esTiendas(p.clase), ct = cediTxt(p.clase), ppc = e.ppc;
  const menos = t => String(t).replace(/^(≈?)-/, '$1−'), pz = v => menos(fN(v)) + ' pz', cj = v => menos(k83Cant((v || 0) / ppc));
  const X = (calc, sig) => `<b>Cálculo:</b> ${calc}<br><b>Qué significa:</b> ${sig}`;
  const ven = r.ventaDiariaFuente ? 'venta estimada de lanzamiento' : r.ventana && r.ventana.meses && r.ventana.meses.length ? 'promedio de ' + fMeses(r.ventana.meses) : 'venta de los últimos meses';
  const proy = f.proyectadoPz || 0, l0 = f.inicialPz || 0, l1 = l0 + (f.llegaPz || 0), cam = f.enCaminoPz || 0, lc = proy + cam, obj = f.objetivoPz || 0, sug = f.sugeridoPz || 0, comp = f.completaPz || 0;
  const bruto = obj - proy - cam, negQ = proy <= -0.5, tarde = e.k === 'tarde', fz = tarde ? (f.faltaTardePz || 0) : f.faltaPz > 0 ? f.faltaPz : 0;
  const g1 = [
    { k: 'ini', t: 'Inventario al empezar', s: f.notaInicial ? detFechas(f.notaInicial) : f.enCurso ? 'último reporte' : 'cierre del mes anterior', pz: l0, a: 0, b: l0, c: 'nivel',
      x: X(f.enCurso ? `${f.notaInicial ? esc(detFechas(f.notaInicial)) : 'último reporte de inventario'} = ${pz(l0)}.` : `inventario final del mes anterior, con su pedido sugerido = ${pz(l0)}.`,
        tie ? `lo que tiene ${esc(p.clase)} en sus ${esc(ct || 'tiendas')} el día 1 de ${esc(ml(m))}. ${esc(invCadTxt([p.clase]))}` : `lo que el ${esc(palabraClase({ min: true, cls: [p.clase] }))} tiene el día 1 de ${esc(ml(m))}.`) },
    { k: 'llega', t: '+ Llega', s: r.lt > 0 ? 'tránsito y pedidos ya hechos' : 'lo facturado por Brinova después del corte', pz: f.llegaPz || 0, a: l0, b: l1, c: 'llega',
      x: f.llegaPz > 0 ? X(`${(f.llega || []).map(l => fN(l.pz) + ' pz' + (l.tipo === 'facturado' ? (l.mesCompra ? ' facturadas por Brinova en ' + esc(ml(l.mesCompra)) : ' facturadas por Brinova') : l.orden ? ' (' + esc(String(l.orden).slice(-6)) + ')' : '')).join(' + ')} = ${pz(f.llegaPz)}.`, `mercadería ya comprada que llega en ${esc(ml(m))}: se suma al inventario.`)
        : X('0 pz.', `en ${esc(ml(m))} no llega nada ya comprado.`) }
  ];
  if (f.enCurso && f.yaCompradoPz > 0) g1.push({ k: 'ya', t: `De eso, ya facturado o pedido en ${ml(m)}`, s: 'se cuenta una sola vez', pz: f.yaCompradoPz, c: 'info',
    x: X(`${pz(f.yaCompradoPz)}.`, 'está dentro de «Llega» (o de «Ya viene en camino» si llega después): se cuenta una sola vez y se descuenta del pedido.') });
  g1.push({ k: 'venta', t: '− Venta del mes', s: f.ventaFuente || 'pronóstico estimado', pz: f.ventaPz || 0, a: proy, b: l1, c: 'venta',
    x: X(`${esc(f.ventaFuente || 'pronóstico estimado')} de ${esc(ml(m))} = ${pz(f.ventaPz)} ÷ ${fN(ppc)} pz por caja = ${cj(f.ventaPz)} cajas.`, `lo que se espera que ${tie ? 'vendan las tiendas de ' + esc(p.clase) : 'venda'} en el mes: el promedio de su venta real de 3, 6 y 12 meses × el índice de temporada de ${esc(ml(m))}.`) });
  g1.push({ k: 'queda', t: '= Queda al cierre', s: f.alcanzaDias != null ? 'alcanza para ' + diasTxt(Math.max(0, f.alcanzaDias)) : 'sin venta para medir días', pz: proy, a: Math.min(0, proy), b: Math.max(0, proy), c: 'nivel', tot: true,
    x: X(`${fN(l0)} + ${fN(f.llegaPz)} − ${fN(f.ventaPz)} = <b>${pz(proy)}</b>.`, `lo que le quedaría al cierre de ${esc(ml(m))} si no le mandamos nada${f.alcanzaDias != null ? `: le alcanza para ${esc(diasTxt(f.alcanzaDias))} de venta` : ''}.`) });
  const g2 = [{ k: 'obj', t: `Objetivo: ${fN(f.objetivoDias)} días × ${fN1(r.ventaDiariaPz)} pz`, s: 'venta diaria: ' + ven, pz: obj, a: 0, b: obj, c: 'obj',
    x: X(`${fN(f.objetivoDias)} días × ${fN1(r.ventaDiariaPz)} pz por día = <b>${pz(obj)}</b>.`, `lo que debería tener al cierre del mes para cubrir ${fN(f.objetivoDias)} días de venta.`) }];
  if (negQ) g2.push({ k: 'falto', t: '+ Lo que faltó en el mes', s: 'sin pedir, la venta pasa lo que hay', pz: -proy, a: proy, b: 0, c: 'venta',
    x: X(`queda ${pz(proy)}, así que se suman ${pz(-proy)}.`, 'sin pedir, la venta del mes se come todo el inventario y todavía faltan estas piezas.') });
  else g2.push({ k: 'queda2', t: '− Queda al cierre', s: 'viene del paso 1', pz: proy, a: 0, b: proy, c: 'nivel', x: X(`viene del paso 1: ${pz(proy)}.`, 'lo que ya tendría sin pedir; eso no hace falta mandarlo.') });
  if (cam > 0) g2.push({ k: 'camino', t: '− Ya viene en camino', s: 'comprado, llega después del mes', pz: cam, a: proy, b: lc, c: 'llega',
    x: X(`${pz(cam)} ya comprados que llegan después de ${esc(ml(m))}.`, 'ya están pedidos: se restan para no pedirlos dos veces.') });
  g2.push({ k: 'falta', t: '= Falta', s: tarde ? 'la OC ya no llega a tiempo' : bruto < 0 ? 'sobran ' + fN(-bruto) + ' pz' : bruto > 0 ? 'lo que le hace falta' : 'ya tiene su objetivo', pz: fz, a: fz > 0 ? lc : null, b: fz > 0 ? lc + fz : null, c: 'falta', tot: true, sobra: bruto < 0,
    x: X(`${fN(obj)} ${negQ ? '+ ' + fN(-proy) : '− ' + fN(proy)}${cam > 0 ? ' − ' + fN(cam) : ''} = ${menos(fN(bruto))} pz${bruto <= 0 ? ' → 0' : ''}.`,
      tarde ? 'le falta, pero la OC ya no llega a tiempo: pasa a la orden siguiente.' : bruto > 0 ? 'lo que le hace falta para llegar a su objetivo.' : 'ya tiene lo que pide el objetivo: no le falta nada.') });
  if (comp) { const d0 = lc + fz; g2.push({ k: 'ajuste', t: `${comp > 0 ? '+' : '−'} Ajuste del país`, s: comp > 0 ? 'para llenar el contenedor' : 'para que la carga quepa en el contenedor', pz: Math.abs(comp), a: Math.min(d0, d0 + comp), b: Math.max(d0, d0 + comp), c: 'sug suave',
    x: X(`${comp > 0 ? '+' : '−'}${pz(Math.abs(comp))}.`, comp > 0 ? `el pedido de todo ${esc(p.clase)} no llenaba el contenedor al mínimo: se reparten los mismos días de venta entre sus productos.` : 'para que la carga quepa en el contenedor se le resta esto, sin bajar de su mínimo.') }); }
  g2.push({ k: 'pedido', t: 'Pedido sugerido', s: e.k === 'va' ? 'redondeado hacia arriba a cajas completas' : e.k === 'espera' ? 'este mes el país no pide' : tarde ? 'la OC ya no llega a tiempo' : 'no falta nada', pz: sug, cajas: f.sugeridoCajas || 0, a: lc, b: lc + sug, c: 'sug', tot: true,
    x: sug > 0 ? X(`${fN(f.faltaPz)}${comp ? (comp > 0 ? ' + ' : ' − ') + fN(Math.abs(comp)) : ''} pz ÷ ${fN(ppc)} pz por caja = ${(((f.faltaPz || 0) + comp) / ppc).toLocaleString('es-CR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} → <b>${fN(f.sugeridoCajas)} cajas = ${pz(sug)}</b> (hacia arriba: no se mandan cajas partidas).`, 'lo que conviene pedir para llegar al objetivo.')
      : X('0 cajas.', e.k === 'espera' ? 'el país no pide este mes: lo que falta va en la orden siguiente.' : tarde ? 'la OC ya no llega a tiempo.' : 'no le falta nada este mes.') });
  const df = f.diasFinal, mn = r.dohMin, mx = r.dohMax, ob = f.objetivoDias;
  const fin = { df, mn, mx, ob, con: sug > 0, cam: cam > 0, pz: f.finalPz != null ? f.finalPz : proy + sug,
    st: df == null ? null : mn != null && df < mn - 0.05 ? ['down', 'queda bajo el mínimo'] : mx != null && df > mx + 0.05 ? ['warn', 'queda sobre el máximo'] : df >= ob - 0.5 ? ['up', 'llega a su objetivo'] : ['', 'queda entre el mínimo y el objetivo'] };
  const dom = [0, l0, l1, proy, lc, obj, lc + sug, lc + fz, fin.pz].concat(comp ? [lc + fz + comp] : []);
  return { e, f, r, ppc, tie, g1, g2, fin, min: Math.min(...dom), max: Math.max(...dom), obj, lc, sug, fz };
}
/* la barra de un paso: posición en la escala del mes; la raya punteada es el objetivo y, si hay cifras bajo cero, una raya fina marca el 0 */
function detBarra(c, x) {
  const lo = c.min, hi = c.max > lo ? c.max : lo + 1, P = v => (v - lo) / (hi - lo) * 100;
  let h = c.min < 0 ? `<i class="det-cero" style="left:${P(0).toFixed(2)}%"></i>` : '';
  if (x.a != null && x.b != null && x.c !== 'info') {
    const l = P(Math.min(x.a, x.b)), w = P(Math.max(x.a, x.b)) - l, cls = x.c.split(' ')[0] + (x.c.includes('suave') ? ' suave' : '');
    h += x.pz || x.c === 'nivel' || x.c === 'obj' ? `<i class="det-b b-${cls}" style="left:${l.toFixed(2)}%;width:${Math.max(w, x.pz > 0 ? 0.8 : 0).toFixed(2)}%"></i>` : `<i class="det-b b-cero" style="left:${l.toFixed(2)}%"></i>`;
  }
  if (x.k === 'pedido' && c.fz > 0 && c.sug < c.fz) h += `<i class="det-b b-falta" style="left:${P(c.lc).toFixed(2)}%;width:${(P(c.lc + c.fz) - P(c.lc)).toFixed(2)}%"></i>`;      // en espera o fuera de plazo: lo que falta, sin pedido
  return `<span class="det-tr" aria-hidden="true" style="--o:${P(c.obj).toFixed(2)}%">${h}</span>`;
}
function detFilaPaso(c, x) {
  const id = 'det-x-' + x.k, ab = !!DET.xab[x.k];
  const pzc = x.k === 'pedido' ? `<b>${esc(String(fN(x.pz)).replace(/^-/, '−'))} pz</b>` : x.sobra ? '0 pz' : esc(String(fN(x.pz)).replace(/^-/, '−')) + ' pz';
  const cjc = x.k === 'pedido' ? `<b>${fN(x.cajas)}</b>` : esc(String(k83Cant((x.pz || 0) / c.ppc)).replace(/^(≈?)-/, '$1−'));
  return `<tr class="det-p p-${x.k}${x.tot ? ' tot' : ''}"><th scope="row"><button type="button" class="det-xb" aria-expanded="${ab}" aria-controls="${id}">${esc(x.t)}</button><small>${esc(x.s)}</small></th><td class="det-pb">${detBarra(c, x)}</td><td class="n">${pzc}</td><td class="n">${cjc}</td></tr>`
    + `<tr class="det-xr" id="${id}"${ab ? '' : ' hidden'}><td colspan="4"><p>${x.x}</p></td></tr>`;
}
const detTablaPaso = (c, m, n, t, filas) => `<div class="det-pw"><table class="det-pasos"><caption class="vh">Paso ${n} del pedido sugerido de ${esc(ml(m))}: ${esc(t)}, en piezas y en cajas de ${esc(fN(c.ppc))} pz</caption>
  <colgroup><col class="c-l"><col class="c-b"><col class="c-n"><col class="c-n"></colgroup>
  <thead><tr class="det-gh"><th scope="col" colspan="2"><span class="det-gn">${n}</span>${esc(t)}</th><th scope="col" class="n">Piezas</th><th scope="col" class="n">Cajas</th></tr></thead>
  <tbody>${filas.map(x => detFilaPaso(c, x)).join('')}</tbody></table></div>`;
function detFinHtml(p, c, m) {
  const x = c.fin; if (x.df == null) return '';
  return `<div class="det-fin"><span class="det-gn">3</span><div><b>Cómo termina ${esc(ml(m))}</b> ${x.con ? 'con el pedido' : 'sin pedido'}${x.cam ? ' (contando lo que viene en camino)' : ''}: ${htmlInv(Math.round(Math.max(0, x.df)), reglaInventario(p.clase), { nota: false })} <b class="${x.st[0]}">${esc(x.st[1])}</b><small>mínimo ${x.mn != null ? fN(x.mn) : '—'} · objetivo ${fN(x.ob)} · máximo ${x.mx != null ? fN(x.mx) : '—'} días</small></div></div>`;
}
/* fechas, tu forecast y la orden del país, en renglones cortos (antes: «Fechas», «Tu forecast» y «El país» en párrafos) */
function detDatosMes(p, c, m) {
  const f = c.f, r = c.r, L = [], e = c.e;
  const fx = r.lt > 0 ? r92FechasTxt(r, f, m) : ''; if (fx) L.push(['Fechas', detMayus(fx)]);
  const base = r92Texto(p, m, false), con = detSinTotal(p, r92Texto(p, m, true)), tu = con.slice(base.length).trim().replace(/^Tú pusiste /, '');      // la comparación con tu forecast (la parte que r92Texto agrega con conKam)
  if (tu) L.push(['Tu forecast', detMayus(tu)]);
  const pc = detP097(p.clase);
  if (pc || r.lt > 0) {
    const o = pc ? (pc.ordenes || []).find(x => x.mes === m) : null, sig = pc ? (pc.ordenes || []).map(x => x.mes).filter(x => x > m).sort()[0] : null, yo = o ? detOrdenesDe(p).find(([oo]) => oo.mes === m) : null;
    let t = '';
    if (e.k === 'espera') t = `no pide en ${ml(m)}: ${detPorPais(p, m) || 'junta carga para llenar el contenedor'}; lo que falta (${fN(f.faltaPz)} pz) va en la orden siguiente${sig ? ', la de ' + ml(sig) : ''}`;
    else if (e.k === 'tarde') t = `la OC tenía que crearse a más tardar el ${fFecha(f.ocLimite)} (fin de mes − ${fN(r.lt)} días de lead time) y ya pasó: faltan ${fN(f.faltaTardePz)} pz, que pasan a la orden siguiente${sig ? ', la de ' + ml(sig) : ''}`;
    else if (o) t = `${detCjTxt(o.cajas)} (${fN(o.pz)} pz)${detCont(pc, o) ? ' · ' + detCont(pc, o) : ''} · ${yo ? 'este producto va con ' + detCjTxt(yo[1].cajas) : 'este producto no la necesita'}${f.completaPz > 0 ? `; a este producto se le suman ${fN(f.completaPz)} pz para llenar el contenedor` : f.completaPz < 0 ? `; para que la carga quepa se le restan ${fN(-f.completaPz)} pz, sin bajar de su mínimo` : ''}`;
    if (t) L.push([pc ? 'Orden de ' + p.clase : p.clase, detMayus(t)]);
  }
  return L.length ? `<dl class="det-dm">${L.map(([a, b]) => `<div><dt>${esc(a)}</dt><dd>${esc(b)}</dd></div>`).join('')}</dl>` : '';
}
/* las reglas del producto, una línea por idea; lo largo en «más» (exportación y «Cómo pide» solo donde aplican) */
function detReglas(p, c) {
  const r = c.r, L = [];
  if (r.lt > 0 && r.ltTramos) L.push([`Lead time <b>${esc(diasTxt(Math.round(r.lt)))}</b>: ${esc(fN(r.ltTramos.pedidoFactura))} pedido → factura, ${esc(fN(r.ltTramos.facturaEmbarque))} factura → embarque y ${esc(fN(r.ltTramos.transito))} de viaje.`, detParHtml(p, r)]);
  else if (r.dohFuente === 'producto' || r.ventaDiariaFuente) L.push([`Venta diaria <b>${esc(fN1(r.ventaDiariaPz))} pz</b> · objetivo <b>${esc(diasTxt(r.objetivoDias))}</b>${r.dohFuente === 'producto' ? ' (propio de este producto)' : ''}.`, detParHtml(p, r)]);
  const t = r92Expo(p) ? r92Total(p) : null;
  if (t) { const d = t.sug > 0 ? t.kam / t.sug - 1 : null; L.push([`Exportación: se compra por embarque; compara el total de ${esc(rango(t.ms))}: tu forecast <b>${esc(t.cj(t.kam))}</b> · sugerido <b>${esc(t.cj(t.sug))}</b> cajas${d != null && Math.round(d * 100) !== 0 ? ' (' + esc(fP(d)) + ')' : ''}.`, `<p>${esc(r92TotalTxt(p))} Un mes en 0 entre embarques no es un error.</p>`]); }
  const pc = r92Pc(p);
  if (pc.decisiones && pc.decisiones.length) { const em = pc.esperaMax || 1; L.push([`${esc(p.clase)} pide cada mes${pc.llenadoMin ? `; si no llena el ${esc(nf.format(Math.round(pc.llenadoMin * 100)))} % del contenedor, espera hasta ${esc(fN(em))} ${em === 1 ? 'mes' : 'meses'}` : ''}.`, r92Modo(p)]); }
  if (c.tie) L.push([`${esc(p.clase)}: el inventario es el de sus tiendas.`, `<p>${esc(invCadTxt([p.clase]))}</p>`]);
  if (PR92 && PR92.ficticio) L.push(['<span class="det-tag k-espera">parámetros de prueba</span> los días objetivo, el lead time y el contenedor todavía son de prueba: cuando se confirmen, los números cambian.', '']);
  return L.length ? `<div class="det-reglas">${L.map(([a, b], i) => `<div class="det-rg"><p>${a}${b ? ` <button type="button" class="det-mas-b" data-det-mas="det-rg-${i}" aria-expanded="${!!DET.rg[i]}" aria-controls="det-rg-${i}">${DET.rg[i] ? 'menos' : 'más'}</button>` : ''}</p>${b ? `<div class="det-rg-b" id="det-rg-${i}"${DET.rg[i] ? '' : ' hidden'}>${b}</div>` : ''}</div>`).join('')}</div>` : '';
}
function detOrdenTxt(p) {      // = o10Prod de app_5, como texto (sin botones a la orden: la orden se abre desde la pestaña Órdenes)
  const pc = detP097(p.clase); if (!pc || !(pc.ordenes || []).length) return '';
  const os = detOrdenesDe(p), px = pc.proximaOrden;
  const L = os.length ? os.map(([o, x]) => `Va en la orden de ${ml(o.mes)} de ${p.clase}: ${detCjTxt(x.cajas)} (${fN(x.pz)} pz) de ${fN(o.pz)} pz${detCont(pc, o) ? ' · ' + detCont(pc, o) : ''}.`)
    : [`No va en las órdenes de ${p.clase} de estos meses: no le falta para su objetivo.${px ? ' La próxima orden del país es la de ' + ml(px.mes) + '.' : ''}`];
  return `<div class="det-orden">${L.map(t => `<p>${esc(t)}</p>`).join('')}<p class="det-mut">Propuesta de compra del país, sin validar${detUnida(p.clase) ? '' : ': usa sus propios parámetros, por eso las cantidades pueden no coincidir con el cálculo de arriba'}.</p></div>`;
}
const detSinTotal = (p, t) => { const x = r92Expo(p) ? r92TotalTxt(p) : ''; return x ? t.split(x).join('').trim() : t; };      // en exportación el total va una vez (en las reglas), no en cada mes
/* «Explicación en palabras» (plegada): lo largo de antes que no está arriba — mes por mes en palabras, las órdenes del país y, en BI, la tabla completa */
function detPalabrasHtml(p) {
  const ms = detMesesCalc(p); if (!ms.length) return '';
  return `<div class="ui-sec"><h4 class="det-h4">Mes por mes, en palabras</h4><ul class="r92-ul">${ms.map(x => `<li>${esc(detSinTotal(p, r92Texto(p, x, true)))}</li>`).join('')}</ul></div>
    ${detOrdenTxt(p)}
    ${BI_DET(r92Html(p), 'Tabla completa del cálculo')}`;
}
/* 0.10.13 (9-dic, pedido de la usuaria sobre Martha › INTERMARCA: "esa sección de los inventarios se me hace muy compleja… hay demasiada info
   ahí… no se puede interpretar con un vistazo limpio y sencillo"): a la vista solo lo de un vistazo — el resultado, UN flujo de cómo cierra el
   mes en cajas (las piezas, en el título de cada caja), UNA frase corta y, si hace falta, una línea de tu forecast. Todo lo demás (pasos 1 y 2
   con sus barras en piezas y cajas, la leyenda, el paso 3, las fechas, la orden del país, las reglas y la explicación en palabras) baja un nivel,
   plegado en «Ver la cuenta paso a paso». Nada se pierde. */
const detCajas = (pz, ppc) => fN(Math.round((pz || 0) / (ppc || 1)));      // en el vistazo, cajas enteras; la cifra exacta (piezas y cajas con decimal) va en el título
const detCajasTit = (pz, ppc) => fN(pz) + ' pz = ' + k83Cant((pz || 0) / (ppc || 1)) + ' cajas';
const detCjN = n => Math.round(n) === 1 ? 'caja' : 'cajas';
const detFinCorto = st => !st ? '' : st[0] === 'up' ? 'su objetivo' : st[0] === 'down' ? 'bajo el mínimo' : st[0] === 'warn' ? 'sobre el máximo' : 'entre el mínimo y el objetivo';
/* el flujo del mes, en cajas: tiene → (+ llega) → − vende → (+ en camino) → + pedido → cierra con N días */
function detFlujoHtml(p, c, m) {
  const f = c.f, ppc = c.ppc, e = c.e, L = [];
  const caja = (cls, lb, v, u, tit, nota) => L.push(`<li class="fl-${cls}"${tit ? ` title="${esc(tit)}"` : ''}><span class="fl-l">${esc(lb)}</span><span class="fl-v"><b>${v}</b> <small>${esc(u)}</small></span>${nota ? `<small class="fl-n">${nota}</small>` : ''}</li>`);
  caja('nivel', f.enCurso ? 'Tiene hoy' : 'Empieza ' + ml(m) + ' con', esc(detCajas(f.inicialPz, ppc)), 'cajas', detCajasTit(f.inicialPz, ppc) + (f.notaInicial ? ' · ' + detFechas(f.notaInicial) : ''));
  if (f.llegaPz > 0) caja('llega', 'Llega', '+' + esc(detCajas(f.llegaPz, ppc)), 'cajas', detCajasTit(f.llegaPz, ppc) + ' ya compradas que llegan en ' + ml(m));
  caja('venta', 'Vende en ' + ml(m), '−' + esc(detCajas(f.ventaPz, ppc)), 'cajas', detCajasTit(f.ventaPz, ppc) + ' · ' + (f.ventaFuente || 'pronóstico estimado'));
  if (f.enCaminoPz > 0) caja('llega', 'En camino', '+' + esc(detCajas(f.enCaminoPz, ppc)), 'cajas', detCajasTit(f.enCaminoPz, ppc) + ' ya compradas que llegan después de ' + ml(m));
  const sc = f.sugeridoCajas || 0;
  caja('sug', 'Pedido', sc > 0 ? '+' + fN(sc) : '0', detCjN(sc), sc > 0 ? fN(f.sugeridoPz) + ' pz' : '', sc > 0 ? '' : esc(e.k === 'espera' ? 'este mes no pide' : e.k === 'tarde' ? 'la OC ya no llega' : 'no hace falta'));
  const x = c.fin;
  if (x.df != null) L.push(`<li class="fl-fin ${x.st[0]}" title="${esc('Mínimo ' + (x.mn != null ? fN(x.mn) : '—') + ' · objetivo ' + fN(x.ob) + ' · máximo ' + (x.mx != null ? fN(x.mx) : '—') + ' días' + (x.cam ? ' · contando lo que viene en camino' : ''))}"><span class="fl-l">Cierra ${esc(ml(m))} con</span><span class="fl-v"><b>${fN(Math.max(0, Math.round(x.df)))}</b> <small>${Math.round(x.df) === 1 ? 'día' : 'días'}</small></span><small class="fl-n"><span aria-hidden="true">${x.st[0] === 'up' ? '✓' : x.st[0] ? '!' : '·'}</span> ${esc(detFinCorto(x.st))}${x.st[0] === 'up' ? '' : ' (objetivo ' + fN(x.ob) + ')'}</small></li>`);
  return `<ol class="det-flujo" aria-label="${esc('Cómo cierra ' + ml(m) + ', en cajas de ' + fN(ppc) + ' pz')}">${L.join('')}</ol>`;
}
/* una frase de no más de ~20 palabras */
function detFraseTxt(p, c, m) {
  const f = c.f, e = c.e, ppc = c.ppc, x = c.fin, mes = ml(m), proy = f.proyectadoPz || 0;
  const cierra = x.df != null ? `llega a ${diasTxt(Math.max(0, Math.round(x.df)))}${x.st && x.st[0] !== '' ? ', ' + detFinCorto(x.st) : ''}` : 'llega a su objetivo';
  if (e.k === 'va') {
    if (!(f.faltaPz > 0) && f.completaPz > 0) return `No le falta, pero se suman ${detCajas(f.sugeridoPz, ppc)} ${detCjN(f.sugeridoCajas)} para llenar el contenedor de ${p.clase}.`;
    const sin = proy <= 0 ? `sin pedir se queda sin inventario en ${mes}` : f.alcanzaDias != null ? `sin pedir cierra ${mes} con ${diasTxt(Math.max(0, Math.round(f.alcanzaDias)))}` : `sin pedir no le alcanza en ${mes}`;
    return `${detMayus(sin)}; con ${fN(f.sugeridoCajas)} ${detCjN(f.sugeridoCajas)} ${cierra}.`;
  }
  if (e.k === 'tarde') return `La OC para ${mes} ya no llega a tiempo: faltan ${fN(Math.ceil((f.faltaTardePz || 0) / ppc - 1e-9))} cajas, que pasan a la orden siguiente.`;
  if (e.k === 'espera') { const pc = detP097(p.clase), sig = pc ? (pc.ordenes || []).map(o => o.mes).filter(o => o > m).sort()[0] : null;
    return `Le faltan ${fN(Math.ceil((f.faltaPz || 0) / ppc - 1e-9))} cajas, pero ${p.clase} no pide en ${mes}: van en la orden ${sig ? 'de ' + ml(sig) : 'siguiente'}.`; }
  if (e.k === 'max') return `No hace falta pedir: sin pedido cierra ${mes} con ${diasTxt(Math.round(f.alcanzaDias))}, más que el máximo de ${fN(c.r.dohMax)}.`;
  if (f.alcanzaDias == null) return 'No tiene venta reciente: no hace falta pedir.';
  return `No hace falta pedir: sin pedido cierra ${mes} con ${diasTxt(Math.max(0, Math.round(f.alcanzaDias)))}; su objetivo es ${fN(f.objetivoDias)}.`;
}
/* tu forecast, solo si se separa de lo sugerido (en exportación se compara el total: se compra por embarque) */
function detTuFcTxt(p, c, m) {
  const f = c.f, r = c.r, ppc = c.ppc || 1, e = r92Estado(p, m);
  if (e === 'exceso') return `Tu forecast ${f.enCurso ? 'oficial ' : ''}de ${ml(m)}: ${k83Cant(kamPz(p, m) / ppc)} ${detCjN(kamPz(p, m) / ppc)}; con este inventario conviene no pedir ese mes.`;
  if (r92Expo(p)) { const t = r92Total(p); return t && ['recortado', 'corto'].includes(t.e) ? `Tu forecast de ${rango(t.ms)}: ${t.cj(t.kam)} cajas; lo sugerido, ${t.cj(t.sug)} (se compara el total: se compra por embarque).` : ''; }
  if (!['recortado', 'corto'].includes(e)) return '';
  const kc = kamPz(p, m) / ppc, sc = (r92SugMes(f) + (f.enCurso ? +f.yaCompradoPz || 0 : 0)) / ppc, d = Math.abs(kc - sc);
  return `Tu forecast ${f.enCurso ? 'oficial ' : ''}de ${ml(m)}: ${k83Cant(kc)} ${detCjN(kc)}, ${k83Cant(d)} ${e === 'recortado' ? 'más' : 'menos'} que lo sugerido.`;
}
/* la tarjeta del cálculo (#det-calc). Sin cálculo: un aviso corto arriba del gráfico (det-sin) */
function detCalcHtml(p) {
  if (!r92(p)) return '';
  const ms = detMesesCalc(p);
  if (!ms.length) return `<p class="det-sin"><b>Pedido sugerido</b> <span>Todavía no hay cálculo del pedido para estos meses.</span></p>`;
  const m = detMesSel(p), c = detPasos(p, m);
  const cab = `<div class="det-sh"><h4 id="det-calc-t">Cálculo del pedido de <span class="det-mes-t">${esc(ml(m))}</span></h4><span class="det-mut">toca un mes</span></div>
    <div class="det-meses" role="group" aria-label="Mes del cálculo">${ms.map(x => { const fx = r92Mes(p, x), ex = detEst(p, x), v = fx && fx.sugeridoCajas > 0 ? fN(fx.sugeridoCajas) + ' cj' : ex.k === 'espera' ? 'espera' : ex.k === 'tarde' ? 'tarde' : '0';
      return `<button type="button" data-det-mes="${x}" aria-pressed="${x === m}"><span>${esc(ml(x))}</span><small class="det-ms-${ex.k}">${esc(v)}</small></button>`; }).join('')}</div>`;
  if (c.sin) return `<section class="det-calc" id="det-calc" aria-labelledby="det-calc-t" data-m="${m}">${cab}<div class="det-rsd"><div class="det-rsd-n">${detEtiq(c.e)}</div><p class="det-rsd-p">${esc(detMayus(c.e.por))}.</p></div></section>`;
  const f = c.f, tu = detTuFcTxt(p, c, m);
  return `<section class="det-calc" id="det-calc" aria-labelledby="det-calc-t" data-m="${m}">${cab}
    <div class="det-rsd"><div class="det-rsd-n"${(f.sugeridoPz || 0) > 0 ? ` title="${esc('= ' + fN(f.sugeridoPz) + ' pz')}"` : ''}><b>${fN(f.sugeridoCajas || 0)}</b> <span>${detCjN(f.sugeridoCajas || 0)}</span>${detEtiq(c.e)}</div></div>
    ${detFlujoHtml(p, c, m)}
    <p class="det-frase">${esc(detFraseTxt(p, c, m))}</p>
    ${tu ? `<p class="det-tufc">${esc(tu)}</p>` : ''}
    <details class="ui-mas det-cuenta" data-det-sec="cuenta"${DET.sec.cuenta ? ' open' : ''}><summary>Ver la cuenta paso a paso <span class="det-mut">${detP097(p.clase) ? 'piezas y cajas, fechas, orden del país y reglas' : 'piezas y cajas, cómo termina el mes y reglas'}</span></summary><div class="ui-mas-b">
      <p class="det-rsd-p">${esc(detMayus(c.e.por))}.</p>
      <div class="det-pg">${detTablaPaso(c, m, 1, 'Sin pedir nada, en ' + ml(m), c.g1)}${detTablaPaso(c, m, 2, 'Lo que le falta para su objetivo', c.g2)}</div>
      <p class="det-ley" aria-hidden="true"><span><i class="det-sw sw-nivel"></i>inventario</span><span><i class="det-sw sw-llega"></i>ya comprado</span><span><i class="det-sw sw-venta"></i>venta del mes</span><span><i class="det-sw sw-sug"></i>pedido sugerido</span><span><i class="det-sw sw-falta"></i>lo que falta</span><span><i class="det-ln"></i>objetivo</span><span class="det-ley-t">toca un paso para ver la cuenta</span></p>
      <div class="det-pie">${detFinHtml(p, c, m)}${detDatosMes(p, c, m)}</div>
      ${detReglas(p, c)}
      <details class="ui-mas det-pal" data-det-sec="pal"${DET.sec.pal ? ' open' : ''}><summary>Explicación en palabras <span class="det-mut">mes por mes y las órdenes del país</span></summary><div class="ui-mas-b" id="det-pal">${detPalabrasHtml(p)}</div></details>
    </div></details>
  </section>`;
}
/* elegir el mes del cálculo (botones, encabezado de la tabla o gráfico): la tarjeta, la columna de la tabla y la banda del gráfico */
function detElegirMes(m, foco) {
  const p = PID[S.abierto]; if (!p || !detMesesCalc(p).includes(m)) return;
  DET.mes = m; DET.xab = {};
  detPintarCalc(p);
  const w = $('#det-mm-w'), x = w ? w.scrollLeft : 0; $('#det-mm').innerHTML = detTablaHtml(p); const w2 = $('#det-mm-w'); if (w2) { detAjustar(w2); w2.scrollLeft = x; }
  graficoProducto(p);
  if (foco) { const b = $(`#det [data-det-mes="${CSS.escape(m)}"]`); if (b) b.focus({ preventScroll: true, focusVisible: foco === 'teclado' }); }
}
function detPintarCalc(p) {      // repinta la tarjeta sin cerrar «Explicación en palabras»
  const w = $('#det-calc-w'); if (!w) return;
  w.innerHTML = detCalcHtml(p);
}

/* ---------- 6) Ver más ---------- */
function detHistorialHtml(p) {
  if (!p.cap.length) return '';
  const ant = detK82('ant'), sig = detK82('sig'), ms = ant.concat([MC], sig), s = sesgoProducto(p);
  const quien = c => { const r = remote[c.id]; return r && r.en ? 'guardado el ' + fFecha(r.en) + (r.por ? ' · ' + k72Quien(r.por) : '') : 'sin guardar en este ciclo'; };
  return `<div class="det-sh"><h3>Historial de capturas</h3><span class="det-mut">forecast registrado de cada mes (oficial en su momento) y formulario vigente</span></div>
    <div class="det-mm-w"><table class="ui-tabla compacta det-hist" style="--det-n:${ms.length}"><colgroup><col class="det-c-l">${ms.map(() => '<col class="det-c-m">').join('')}</colgroup>
      <thead><tr><th scope="col">Código</th>${ms.map(m => `<th scope="col" class="n">${esc(fMeses([m]))}</th>`).join('')}</tr></thead>
      <tbody>${p.cap.map(c => `<tr><th scope="row" title="${esc(quien(c))}">${esc(c.cod)}</th>${ms.map(m => { const v = detK82Valor(c, m); return `<td class="n">${v == null ? '—' : fN(v)}</td>`; }).join('')}</tr>`).join('')}</tbody></table></div>
    <p class="det-mut">${p.cap.map(c => esc(c.cod) + ': ' + esc(quien(c))).join(' · ')}${k72Cerrado(p) ? ' · ' + esc(k72CerradoTxt(p)) : ''}.</p>
    ${s != null ? `<p>En los últimos 12 meses tu forecast de este producto estuvo <b>${fP(s)}</b> contra la venta real (meses con forecast).</p>` : ''}`;
}
function htmlPrecio(p) {
  return `<div class="det-sh"><h3 id="pr-t">Precio por código</h3></div>
    <div class="tw" role="region" tabindex="0" aria-labelledby="pr-t"><table class="tbl tprecio"><thead><tr><th class="l">Código</th><th class="l">Presentación</th><th>Lista</th><th>Facturado (6M)</th><th>Desc.</th><th>Por pieza</th></tr></thead><tbody>
    ${p.codigos.map(c => { const pr = precioU(p, c), ds = c.precio && c.precioFact ? 1 - c.precioFact / c.precio : null; return `<tr><td class="l pr-cod"><b>${esc(nombreCodigo(c))}</b>${nombreDist(p, c, true)}<span class="det-mut" style="display:block">${esc(c.cod)}${c.cod === p.principal ? ' · principal' : ''}</span></td><td class="l" data-l="Presentación">${esc(detU(cNom(c).replace(/^Unidad de /, 'Caja de ')))}</td><td data-l="Lista">${pr != null ? fC2(pr) + (c.precio == null ? '*' : '') : 'sin precio'}</td><td data-l="Facturado (6M)">${c.precioFact ? fC2(c.precioFact) : '—'}</td><td data-l="Desc.">${ds != null ? nf.format(ds * 100) + ' %' : '—'}</td><td data-l="Por pieza">${pr != null && c.pzPorU ? fC2(pr / c.pzPorU) : '—'}</td></tr>`; }).join('')}
    </tbody></table></div>
    <p class="det-mut">El valor de tu forecast es <b>unidades × precio de lista</b>. «Facturado (6M)» = lo facturado en ${esc(monTxt())} ÷ unidades facturadas en los últimos 6 meses${BI(' (DATA SELL IN). Precio de lista: ' + esc([...new Set(p.codigos.map(c => c.precioFuente).filter(Boolean))].join(' / ') || 'FCST_ALGORITMO'))}.${p.codigos.some(c => c.precio == null && precioU(p, c) != null) ? ' * = estimado con el precio por pieza del código principal.' : ''}</p>`;
}
/* ---------- 070-GRAFICO · un producto sumado en todas sus clases (productos[].grupo). Viene de "Productos del mix" › "Agrupar por producto" (app_2a,
   retirada en la 0.10.6): suma piezas de todos los distribuidores; se muestra en la presentación común si todos traen la misma (unidadGraf) y si no
   en piezas. Colones a precio de lista de cada distribuidor. ---------- */
function aggGrupo(ps) {
  const a = { ps, u: unidadGraf(ps), d3: 0, d3ly: 0, inv: 0, conInv: 0, vd: 0, tr: false, alg: 0, algCmp: 0, kam: 0, algC: 0, kamC: 0, real: {}, algM: {}, prMin: null, prMax: null, alerta: 0 };
  ps.forEach(p => {
    a.d3 += p.d3 || 0; a.d3ly += p.d3ly || 0; a.alg += algPz6(p); a.algCmp += algCmp(p); a.kam += kamPz6(p); a.algC += pv(p, algPz6(p)); a.kamC += kamValM(p, MK);
    if (p.inv) { a.inv += Math.max(invTot(p), 0); a.conInv++; const v = ventaDoh(p); if (v > 0) a.vd += v / diasDoh(p); if (conTransito(p)) a.tr = true; }
    MH.forEach(m => { a.real[m] = (a.real[m] || 0) + (p.real[m] || 0); }); MF.forEach(m => { a.algM[m] = (a.algM[m] || 0) + (p.alg[m] || 0); });
    if (p.precioPz != null) { a.prMin = a.prMin == null ? p.precioPz : Math.min(a.prMin, p.precioPz); a.prMax = a.prMax == null ? p.precioPz : Math.max(a.prMax, p.precioPz); }
    if (alertas(p).length) a.alerta++;
  });
  a.t = a.d3ly > 0 ? a.d3 / a.d3ly - 1 : null; a.dif = a.algCmp > 0 ? a.kam / a.algCmp - 1 : null; a.dias = a.vd > 0 ? Math.round(a.inv / a.vd) : null;
  return a;
}
/* Ver más › este producto en todas tus clases: una fila por clase y su suma (las mismas cifras que daba "Productos del mix" agrupada por producto).
   "Ver" abre el detalle de esa clase (si hace falta, cambia la clase elegida arriba para que su fila esté en Capturar). */
function detOtrosHtml(p) {
  const ps = P.filter(x => x.grupo === p.grupo).sort((a, b) => D.clases.indexOf(a.clase) - D.clases.indexOf(b.clase));
  if (ps.length < 2) return '';
  const a = aggGrupo(ps), f = a.u.f, m = ocMes(), pal = palabraClase({ plural: true, min: true, cls: ps.map(x => x.clase) });
  const pc = x => { const e = ocEst(x, m), k = OC_K[e.k]; return esc(e.k === 'va' ? ocCj(e.f.sugeridoCajas) : k.t) + (e.k === 'tarde' && e.f ? `<small>faltan ${esc(ocCj(Math.ceil(e.f.faltaTardePz / e.ppc - 1e-9)))}</small>` : ''); };      // = ocTag de la lista de antes
  const va = ps.filter(x => ocEst(x, m).k === 'va'), cjV = va.reduce((s, x) => s + (ocEst(x, m).f.sugeridoCajas || 0), 0);
  const fila = x => { const t = tend(x), d = dif(x); return `<tr${x.id === p.id ? ' class="det-yo"' : ''}><th scope="row">${esc(x.clase)}${x.id === p.id ? ' <small>(este)</small>' : ''}</th>
      <td class="n">${fN1((x.d3 || 0) / f)}${t != null && t > CREC_MAX ? `<small class="flat" title="${esc('Con una base tan chica el porcentaje no dice nada (' + fP(t) + ')')}">año anterior ${fN1((x.d3ly || 0) / f)}</small>` : `<small class="${cls3(t)}">${t == null ? '' : flecha(t) + fP(t)}</small>`}</td>
      <td class="n">${x.inv ? htmlInv(dias(x), reglaInventario(x.clase), { corto: true, nota: false, viejo: invViejo(x.clase), sinDias: 'sin venta' }) : '<small>sin reporte</small>'}</td>
      <td class="n" title="${esc(ocMayus(ocEst(x, m).por) + '.')}">${pc(x)}</td><td class="n">${sinEst(x) ? '—<small>sin estimado</small>' : fN1(algPz6(x) / f) + `<small>${fC(pv(x, algPz6(x)))}</small>`}</td><td class="n">${fN1(kamPz6(x) / f)}<small class="${cls3(d)}">${d == null ? '' : flecha(d) + fP(d)}</small></td>
      <td class="n">${x.precioPz != null ? fC2(x.precioPz) : '<small>sin precio</small>'}</td>
      <td>${x.id === p.id ? '' : `<button type="button" class="ui-btn txt" data-det-ir="${esc(x.id)}" aria-label="${esc('Ver el detalle de ' + nombreProducto(x) + ' en ' + x.clase)}">Ver</button>`}</td></tr>`; };
  const pr = a.prMin == null ? '<small>sin precio</small>' : a.prMin === a.prMax ? fC2(a.prMin) : fC(a.prMin) === fC(a.prMax) ? fC(a.prMin) : fC(a.prMin) + ' – ' + fC(a.prMax);
  return `<div class="det-sh"><h3 id="det-ot-t">En todos tus ${esc(pal)}</h3><span class="det-mut">en ${esc(a.u.nom)}${a.u.mixto ? ' (presentaciones distintas: suma en piezas)' : ''} · pedido sugerido de ${esc(ml(m))}</span></div>
    <div class="det-mm-w" role="region" tabindex="0" aria-labelledby="det-ot-t"><table class="ui-tabla compacta det-ot"><colgroup><col class="det-ot-l"><col class="det-ot-c"><col class="det-ot-m"><col class="det-ot-m"><col class="det-ot-c"><col class="det-ot-c"><col class="det-ot-m"><col class="det-ot-b"></colgroup>
      <thead><tr><th scope="col">${esc(palabraClase({ cls: ps.map(x => x.clase) }))}</th><th scope="col" class="n">Venta 3M</th><th scope="col" class="n">Días</th><th scope="col" class="n">Pedido sugerido</th><th scope="col" class="n">Estimado ${esc(fMeses(MK, { anio: false }))}</th><th scope="col" class="n">Tu forecast</th><th scope="col" class="n">Precio lista por pieza</th><th scope="col"><span class="vh">Abrir</span></th></tr></thead>
      <tbody>${ps.map(fila).join('')}</tbody>
      <tfoot><tr><th scope="row">Suma · ${fN(ps.length)}</th><td class="n">${fN1(a.d3 / f)}<small class="${cls3(a.t)}">${a.t == null ? '' : flecha(a.t) + fP(a.t)}</small></td><td class="n">${a.dias == null ? (a.conInv ? 'sin venta' : '—') : fN(a.dias) + ' d'}${a.conInv && a.conInv < ps.length ? `<small>${fN(a.conInv)} de ${fN(ps.length)} con reporte</small>` : ''}</td>
        <td class="n">${fN(va.length)} de ${fN(ps.length)} con pedido${va.length ? `<small>${esc(ocCj(cjV))}</small>` : ''}</td><td class="n">${fN1(a.alg / f)}<small>${fC(a.algC)}</small></td><td class="n">${fN1(a.kam / f)}<small class="${cls3(a.dif)}">${a.dif == null ? '' : flecha(a.dif) + fP(a.dif)}</small></td><td class="n">${pr}</td><td></td></tr></tfoot></table></div>`;
}
document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('#det [data-det-ir]'); if (b) abrir(b.dataset.detIr); });
document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('#det [data-det-cap]'); if (b) abrir(b.dataset.detCap); });      // 0.10.8: del detalle de consulta (Resumen) a Capturar, solo al tocarlo
function detMasHtml(p) {
  const otros = [...new Set(P.filter(x => x.grupo === p.grupo && x.id !== p.id).map(x => x.clase))], ot = detOtrosHtml(p);
  return `<section class="ui-sec det-s" id="det-cod">${detCodHtml(p)}</section>
    ${ot ? `<section class="ui-sec det-s" id="det-ot">${ot}</section>` : ''}
    <section class="ui-sec det-s" id="det-or" aria-labelledby="or-t">${htmlOrigen(p)}</section>
    <section class="ui-sec det-s" id="det-inv">${htmlInventario(p)}</section>
    <section class="ui-sec det-s" id="det-pr">${htmlPrecio(p)}</section>
    <section class="ui-sec det-s" id="det-alg"><details class="ui-mas"><summary>Cómo se calcula el pronóstico estimado</summary><div class="ui-mas-b">${htmlAlgoritmo(p)}</div></details></section>
    <section class="ui-sec det-s" id="det-hist">${detHistorialHtml(p)}</section>
    ${otros.length || (p.sustituidos || []).length ? `<section class="ui-sec det-s">${otros.length ? `<p>También en: ${esc(lista(otros))}.</p>` : ''}${(p.sustituidos || []).map(x => `<p class="det-mut">Antes se vendía como ${esc(x.descBrinova || x.cod)}${BI(' · incluye el código anterior ' + esc(x.cod) + ' (sustituido por ' + esc(x.por) + ')')}.</p>`).join('')}</section>` : ''}
    <section class="ui-sec det-s solo-bi"><details class="rs" id="rs-box" data-rs="${esc(p.id)}"><summary><span id="rs-tit">${esc(rsTitulo(p))}</span> <span class="pill">BI</span><span class="nota">${esc(rsNota(p))}</span></summary><div id="rs-cuerpo"></div></details></section>`;
}

/* ---------- el detalle completo, en línea debajo de la fila (0.10.6). 0.10.10 (propuesta A): de arriba abajo y a todo el ancho — encabezado con
   avisos y acciones · cifras clave · gráfico · cálculo del pedido · tabla mes a mes · comentario · Ver más. El gráfico y la tabla ya no son
   acordeones: siempre a la vista ---------- */
function pintarDetalle(p) {
  const d = detEl(); if (!d || !p) return;
  const lec = DET.lectura;
  const sinCalc = !r92(p) && p.restriccion && PR92 ? `<p class="det-sin"><b>Sin pedido sugerido</b> <span>${detSinCalcTxt(p)}</span></p>` : '';
  d.classList.toggle('det-lec', lec);
  d.innerHTML = `<div class="det-cel"${lec ? '' : ' role="cell"'}><section class="det-in" aria-labelledby="det-t">
    ${detEncHtml(p)}
    <div class="det-cif" id="det-cif">${detCifrasHtml(p)}</div>
    ${sinCalc}
    <section class="det-sec det-graf" aria-labelledby="det-graf-t"><div class="det-sh"><h4 id="det-graf-t">Gráfico mes a mes</h4><span class="det-mut">${esc(detUn(p))} · 12 meses atrás, ${esc(ml(MC))} en curso y los de captura</span></div><div class="chart" id="ch-prod"></div><div class="legend" id="lg-prod"></div></section>
    <div class="det-calc-w" id="det-calc-w">${detCalcHtml(p)}</div>
    <section class="det-sec det-tabla" aria-labelledby="det-mm-t"><div class="det-sh"><h4 id="det-mm-t">Mes a mes</h4><span class="det-mut">desliza a la izquierda para ver los meses anteriores</span></div><div id="det-mm">${detTablaHtml(p)}</div></section>
    ${detNotaHtml(p)}
    <details class="ui-mas det-sec det-mas" id="det-mas" data-det-sec="mas"${DET.sec.mas ? ' open' : ''}><summary>Ver más <span class="det-mut">por código, ${esc(P.some(x => x.grupo === p.grupo && x.id !== p.id) ? 'en todos tus ' + palabraClase({ plural: true, min: true }) + ', ' : '')}origen de la demanda, inventario y tránsito, precio, cómo se calcula el estimado e historial</span></summary><div class="ui-mas-b">${detMasHtml(p)}</div></details>
  </section></div>`;
  RS.p = p.id; RS.m = null; RS.path = []; RS.dim = null; RS.lim = 200;
  k72Bloquear();      // 072-CIERRE: el comentario y los botones de un producto cerrado quedan de solo lectura
  graficoProducto(p);
  detIrFin();
}
/* al capturar (en la fila): cifras, tabla, gráfico, el cálculo y la tabla por código; el detalle no tiene casillas */
function refrescarDetalle(p) {
  if (!p || !detVisible() || S.abierto !== p.id || !$('#det-mm')) return;
  const cf = $('#det-cif'); if (cf) cf.innerHTML = detCifrasHtml(p);
  const w = $('#det-mm-w'), x = w ? w.scrollLeft : 0; $('#det-mm').innerHTML = detTablaHtml(p); const w2 = $('#det-mm-w'); if (w2) { detAjustar(w2); w2.scrollLeft = x; }
  graficoProducto(p);
  detPintarCalc(p);
  const dc = $('#det-cod'); if (dc) dc.innerHTML = detCodHtml(p);
  const ot = $('#det-ot'); if (ot) ot.innerHTML = detOtrosHtml(p);
}
/* las secciones plegables (Ver más, Explicación en palabras) se recuerdan mientras dure la sesión */
document.addEventListener('toggle', ev => {
  const x = ev.target; if (!x || !x.dataset || !x.dataset.detSec || !x.closest('#det')) return;
  DET.sec[x.dataset.detSec] = x.open;
}, true);
/* «Usar estimado», «Volver a mi formulario», el mes del cálculo, los avisos, la cuenta de cada paso y los «más» de las reglas */
document.addEventListener('click', ev => {
  const t = ev.target; if (!t.closest) return;
  const mb = t.closest('#det [data-det-mes]');
  if (mb) { detElegirMes(mb.dataset.detMes, ev.detail === 0 ? 'teclado' : 'puntero'); return; }      // detail 0 = Enter o espacio: el foco se ve
  const th = t.closest('#det-mm thead th.det-th-m');
  if (th) { detElegirMes(th.dataset.m); return; }
  const av = t.closest('#det [data-det-av]');
  if (av) { const i = av.dataset.detAv, ab = av.getAttribute('aria-expanded') !== 'true'; DET.av[i] = ab; av.setAttribute('aria-expanded', String(ab)); const x = document.getElementById('det-avt-' + i); if (x) x.hidden = !ab; return; }
  const xb = t.closest('#det .det-xb');
  if (xb) { const id = xb.getAttribute('aria-controls'), ab = xb.getAttribute('aria-expanded') !== 'true'; xb.setAttribute('aria-expanded', String(ab)); const r = document.getElementById(id); if (r) r.hidden = !ab; DET.xab[id.replace('det-x-', '')] = ab; return; }
  const mas = t.closest('#det [data-det-mas]');
  if (mas) { const r = document.getElementById(mas.dataset.detMas), ab = mas.getAttribute('aria-expanded') !== 'true'; mas.setAttribute('aria-expanded', String(ab)); mas.textContent = ab ? 'menos' : 'más'; if (r) r.hidden = !ab; DET.rg[+mas.dataset.detMas.replace('det-rg-', '')] = ab; return; }
  const b = t.closest('#det [data-det-est], #det [data-det-volver]'); if (!b) return;
  const p = PID[b.dataset.detEst || b.dataset.detVolver]; if (!p) return;
  if (VENCIDO || k72Cerrado(p) || k72SoloLectura()) { toast(k72Cerrado(p) ? 'El producto está listo: desmarca «Listo» para cambiarlo' : k72PorQue()); return; }
  if (b.dataset.detEst) {
    const c = p.cap.find(x => x.cod === p.principal && x.pzPorU);
    /* rediseño 8-dic (arreglo): solo los meses CON estimado. Antes, un mes sin estimado se llenaba con 0 y borraba el forecast del KAM */
    const ms = c && puedeCopiarEst(p) && p.alg ? MK.filter(m => editable(m) && p.alg[m] != null) : [];
    if (!ms.length) { toast('Este producto no tiene pronóstico estimado: tu forecast no se cambió'); return; }
    cxAplicar(estLanz(p) ? 'Usar estimado de lanzamiento' : 'Usar estimado', ms.map(m => ({ id: c.id, m, v: Math.round(p.alg[m] / c.pzPorU) })));      // 0.10.13: con deshacer (app_2b)
    const sin = MK.filter(m => editable(m) && !ms.includes(m));
    toast((estLanz(p) ? 'Se copió el estimado de lanzamiento' : 'Se copió el pronóstico estimado') + (sin.length ? '; ' + fMeses(sin) + ' sin estimado: quedó como estaba' : ' en los meses de captura'));
  } else { cxAplicar('Volver a mi formulario', p.cap.flatMap(c => MK.filter(editable).map(m => ({ id: c.id, m, form: true })))); toast('Volvió a tu formulario'); }      // 0.10.13: igual que la fila (kamFormulario): el mes sin formulario queda vacío, no en 0
  sincronizarInputs(); pieGrid(); refrescarGrupo(p); refrescarResumen(); refrescarDetalle(p);      // las casillas de la fila (la única entrada) muestran lo copiado
});
/* la casilla «Listo»: si el cierre no se pudo hacer (sin permiso, captura vencida), vuelve a su estado real */
document.addEventListener('change', ev => { const t = ev.target; if (!t.matches || !t.matches('#det input[data-k72]')) return; requestAnimationFrame(() => { const p = PID[t.dataset.k72]; if (p && t.isConnected) t.checked = k72Cerrado(p); }); });

/* ---------- gráfico: pedido sugerido de la restricción en la unidad del producto (097) ---------- */
/* 097 · pedido sugerido en el gráfico "Mes a mes" (pedido del usuario del 30-nov: "ver en cada mes la compra: si ese mes hay que crear la orden o si espera").
   La restricción viene en piezas (sugeridoPz) y en cajas de su caja (pzPorCaja); el gráfico está en la unidad del producto (fac(p) piezas):
   la barra = sugeridoPz ÷ fac(p). Meses en espera: barra hueca con lo que falta (faltaPz ÷ fac(p)), que pasa al próximo pedido. */
function r92Series(p) {
  const r = r92(p); if (!r) return null;
  const f = fac(p), sug = {}, esp = {};
  r.meses.forEach(x => { if (x.sugeridoPz > 0) sug[x.mes] = x.sugeridoPz / f; else if (x.decision === 'esperar' && x.faltaPz > 0) esp[x.mes] = x.faltaPz / f; });      // 0.9.16: el mes en curso también
  const series = [{ nombre: 'Pedido sugerido', tipo: 'sug', color: COL.sug, data: sug, key: 'sug' }];
  if (Object.keys(esp).length) series.push({ nombre: 'En espera: lo que pasa al próximo pedido', tipo: 'esp', color: COL.sug, data: esp, key: 'esp' });
  return { series, tipExtra: m => r92TipMes(p, m) };
}
const r92Dia = (iso, d) => { const t = new Date(iso + 'T12:00:00'); t.setDate(t.getDate() + Math.round(d || 0)); return t.toISOString().slice(0, 10); };
/* líneas extra del tooltip del mes: pedido en cajas y piezas, estado contra tu forecast, por qué espera y fechas estimadas (factura a mitad de mes) */
function r92TipMes(p, m) {
  const r = r92(p), x = r92Mes(p, m); if (!r || !x) return [];
  const prueba = PR92 && PR92.ficticio ? ' · parámetros de prueba' : '';
  const L = [], e = r92Estado(p, m), cj = n => `${fN(n)} ${n === 1 ? 'caja' : 'cajas'} de ${fN(r.pzPorCaja)} pz`;
  if (!r92Calc(x)) return [`Pedido sugerido: ${ml(m)} está en curso; no se sugiere pedido (solo se lee lo que ya pasó).`];      // datos anteriores a la 0.9.16
  if (x.enCurso) L.push(r92CursoTxt(x));      // 0.9.16: el mes en curso no se captura, pero su pedido se calcula igual que los demás
  if (x.decision === 'esperar' && x.faltaPz > 0) {
    L.push(`Pedido sugerido: 0. Este mes no se pide: ${r92DecTxt(p, m) || 'junta carga para llenar el contenedor'}.`);
    L.push(`Lo que falta (${fN(x.faltaPz)} pz ≈ ${fN(Math.ceil(x.faltaPz / (r.pzPorCaja || 1)))} cajas) se junta con el próximo pedido.`);
  } else if (x.sugeridoPz > 0) {
    L.push(`Pedido sugerido: ${cj(x.sugeridoCajas)} = ${fN(x.sugeridoPz)} pz${x.completaPz > 0 ? ` (incluye ${fN(Math.round(x.completaPz / (r.pzPorCaja || 1)))} cajas para llenar el contenedor)` : ''}.`);
    const fx = r92Fechas(r, x, m);      // UX-1130: "se factura en" y "llega en" por separado; fechas del motor (ocLimite, mesFactura, llegaLimite) si vienen
    if (fx) L.push(`${fx.motor ? 'Fechas' : 'Fechas estimadas'}: ${r92FechasTxt(r, x, m, prueba)}.`);
    else L.push(`Entrega local: sin tránsito; el pedido cubre ${diasTxt(r.doh)} de venta${prueba}.`);
  } else L.push(`Pedido sugerido: 0. Con el inventario y lo que viene en camino alcanza para ${diasTxt(x.alcanzaDias)}.`);
  const ESTK = { exceso: 'exceso: con este inventario conviene no pedir', recortado: 'pusiste más de lo sugerido', corto: 'tu forecast queda corto', coincide: 'coincide con lo sugerido', sinPedido: 'sin pedido', espera: 'este mes el país no pide', tarde: 'la OC de este mes ya no llega a tiempo: lo que falta pasa al mes siguiente', sinForecast: 'sin forecast todavía (no hay formulario de ese mes): no se compara' };
  if (x.tarde === true ? x.faltaTardePz > 0 : x.estado === 'tarde') L.push(`Tarde: la orden que tenía que llegar en ${ml(m)} ya no llega a tiempo${x.ocLimite ? ' (la OC tenía que crearse a más tardar el ' + fFecha(x.ocLimite) + ')' : ''}${x.faltaTardePz > 0 ? ': faltan ' + fN(x.faltaTardePz) + ' pz' : ''}; lo que falta pasa al mes siguiente.`);
  if (x.sugeridoFacturaPz != null && Math.abs((+x.sugeridoFacturaPz || 0) - (x.sugeridoPz || 0)) > 0.5) L.push(`Para facturar en ${ml(m)}: ${fN(x.sugeridoFacturaPz)} pz (${fN(Math.ceil((+x.sugeridoFacturaPz || 0) / (r.pzPorCaja || 1)))} cajas). Con eso se compara tu forecast.`);
  if (x.quiebreDohMin) L.push('Con lo sugerido el inventario queda bajo el mínimo del distribuidor al cierre del mes.');
  if (x.pasaHorizontePz > 0) L.push(`${fN(x.pasaHorizontePz)} pz llegan después de ${ml(MK[MK.length - 1])}: no cuentan como inventario de estos meses.`);
  if (e) L.push(`Tu forecast: ${k83Cant(kamPz(p, m) / (r.pzPorCaja || 1))} cajas · ${ESTK[e]}.`);
  if (r92Expo(p)) L.push(r92TotalTxt(p));
  return L;
}
function textoCierre(p) {
  const t = tipoDe(p.clase), f = fac(p);
  if (t === 'sell in directo') return `En ${esc(p.clase)} la demanda es lo que Brinova facturó: la razón contra el sell in siempre da 1.`;
  const r = `En 12 meses ${t === 'sell out' ? 'las tiendas vendieron al consumidor' : 'el distribuidor vendió'} ${fN(p.d12)} pz (${fN1(p.d12 / f)} ${esc(uNom(p))}) y Brinova le facturó ${fN(p.s12)} pz (${fN1(p.s12 / f)} ${esc(uNom(p))}).`;
  if (p.cierre === 'OK') return r + ' Cuadra: la tendencia es confiable.';
  if (p.cierre === 'COMPRA SIN VENDER') return r + ' El distribuidor compra pero no reporta venta de este producto: puede estar con otro código en su reporte. Avisa a BI si lo vende.';
  if (p.cierre === 'VENDE SIN COMPRAR') return r + ' Reporta venta sin compras en el año: inventario viejo o código cruzado. Tómalo con cuidado.';
  return r + ' No cuadra: puede ser un problema de unidad en el reporte del distribuidor. BI lo está revisando; usa tu criterio.';
}
/* 0.6.0: el origen de la demanda en una línea, en palabras del KAM (lo técnico queda en BI) */
function fuenteUnaLinea(p) {
  const cl = p.clase, t = tipoDe(cl), fu = ((D.distribuidores[cl] || {}).fuente || []).filter(x => x && x !== cl);
  const base = t === 'sell through' ? 'Reporte de ventas de ' + (fu.length ? fu.join('/') : cl) : t === 'sell out' ? 'Escáner de las tiendas de ' + cl : 'Facturación de Brinova a ' + cl;
  if (soloDirecto(p)) return 'Fuente: Facturación directa de Brinova' + (cl === 'PANAMA' ? ' a Supermercados Xtra (marca LIKE)' : ' a ' + cl) + ' (sell in), en ' + uNom(p);      // 0.7.1: la fuente es la del producto
  const o = origenProd(p), conDir = (o['sell in directo'] || 0) > 0;
  return 'Fuente: ' + base + (conDir && t !== 'sell in directo' ? ' + facturación directa a Supermercados Xtra' : '') + ', en ' + uNom(p);
}
function htmlOrigen(p) {
  const t = tipoDe(p.clase), dir = t === 'sell in directo', f = fac(p), L12 = MH.slice(-12), inc = INCOMP[p.clase] || [];
  const og = p.origenPz && Object.keys(p.origenPz).length ? p.origenPz : null, ogT = og ? Object.values(og).reduce((a, b) => a + b, 0) : 0;
  return `<div class="det-sh"><h3 id="or-t">Origen de la demanda</h3></div>
    <p class="origen-linea"><span>${esc(fuenteUnaLinea(p))}</span>${dir ? '' : nb('p_cierre', pill(p.cierre === 'OK' ? 'good' : 'warn', p.cierre === 'OK' ? 'cuadra con lo facturado' : p.cierre.toLowerCase()), `data-p="${esc(p.id)}"`)}</p>
    ${BI_DET('<p>' + fuenteLargaProd(p) + '.</p>', 'Detalle técnico de la fuente')}
    <details class="mas-info" style="margin-top:8px"><summary>Ver demanda y sell in por mes</summary><div style="margin-top:8px">
    ${og ? `<p class="prosa" style="margin-bottom:8px">Este producto, en 12 meses: ${Object.entries(og).sort((a, b) => b[1] - a[1]).map(([t, v]) => `<b>${esc((TIPO[t] || { c: t }).c)}</b> ${fN(v)} pz (${ogT ? nf.format(v / ogT * 100) : 0} %)`).join(' + ')}.</p>` : ''}
    <p class="aviso info solo-bi" style="margin-bottom:10px"><b>¿Qué demanda usa el pronóstico estimado (algoritmo)?</b> ${dir ? 'La facturación directa de Brinova: en este cliente es la demanda.' : t === 'sell out' ? 'El sell out (venta de las tiendas al consumidor). El sell in sirve para comprobar que los datos cuadran.' : 'El sell through: lo que ' + esc(p.clase) + ' le vende a sus clientes. El sell in (lo que Brinova le factura) sirve para comprobar que los datos cuadran.'}</p>
    <div class="tw" role="region" tabindex="0" aria-label="Demanda y sell in por mes" style="max-height:340px"><table class="tbl"><thead><tr><th class="l">Mes</th><th>Demanda (pz)</th>${dir ? '' : '<th>Sell in (pz)</th><th>Sell in − demanda</th>'}<th>Demanda en ${esc(uNom(p))}</th></tr></thead><tbody>
    ${L12.map(m => `<tr><td class="l">${ml(m)}${inc.includes(m) ? ' <span class="pill ' + (incRevisado(p.clase, m) ? '' : 'warn') + '" title="' + esc(incTxt(p.clase, m)) + '">▲ ' + esc(incRevisado(p.clase, m) ? 'sin reporte (revisado)' : incCorto(p.clase, m)) + '</span>' : (REV[p.clase] || {})[m] ? ' <span class="pill" title="' + esc(revNota(p.clase, m)) + '">' + esc(revTxt(p.clase, m)) + '</span>' : ''}</td><td>${fN(p.real[m] || 0)}</td>${dir ? '' : `<td>${fN(p.sellIn[m] || 0)}</td><td>${fN((p.sellIn[m] || 0) - (p.real[m] || 0))}</td>`}<td>${fN1((p.real[m] || 0) / f)}</td></tr>`).join('')}
    </tbody><tfoot><tr><th class="l" scope="row">12 meses</th><td>${fN(p.d12)}</td>${dir ? '' : `<td>${fN(p.s12)}</td><td>${fN(p.s12 - p.d12)}</td>`}<td>${nb('p_cierre', p.cierre === 'OK' ? 'cuadra' : esc(p.cierre.toLowerCase()), `data-p="${esc(p.id)}"`)}</td></tr></tfoot></table></div>
    <p class="prosa small" style="margin-top:8px">${textoCierre(p)}</p></div></details>
    <details class="rs sub solo-bi" id="lj-box" style="margin-top:12px"${RS.cache[p.id] ? ' open' : ''}><summary>Linaje real: del reporte a piezas <span class="pill">BI</span><span class="nota">archivo de origen, unidades del reporte, factor y piezas · se carga del rastreo al abrirlo</span></summary>
      <div id="lj-cuerpo" style="margin-top:10px">${RS.cache[p.id] ? htmlLinaje(p, RS.cache[p.id]) : ''}</div></details>`;
}
function htmlAlgoritmo(p) {
  /* 100-LANZ: el estimado puede no venir del algoritmo (análogo, volumen de lanzamiento o tu forecast) o no existir (producto nuevo sin venta) */
  const fe = fuenteEst(p), lz = p.lanzamiento || {}, ea = p.estimadoAlgoritmo || {};
  if (fe === 'analogo' || fe === 'kam') {
    const f = fac(p), un = S.unidad === 'pz' ? 'piezas' : uNom(p), a = lz.analogo || {}, fa = +a.factor > 0 ? +a.factor : null, ms = MF.filter(m => p.alg[m] != null);
    let h = `<div class="det-sh"><h3>Estimado de lanzamiento</h3><span class="nota">${esc(un)}</span></div>${p.porQueEstimado ? `<p class="prosa" style="margin-bottom:8px">${esc(p.porQueEstimado)}</p>` : ''}`;
    if (fe === 'analogo') h += `<p class="small muted" style="margin-bottom:6px">Pronóstico estimado de <b>${esc(a.nombre || a.cod || 'el análogo')}</b>${a.clase ? ' en ' + esc(a.clase) : ''} × ${fa ? nf2.format(fa) : 'factor'}${lz.mes ? ', desde ' + esc(ml(lz.mes)) : ''}.</p>`
      + `<div class="tw" role="region" tabindex="0" aria-label="Estimado de lanzamiento por mes" style="max-height:300px"><table class="tbl"><thead><tr><th class="l">Mes</th><th>Análogo</th><th>× factor</th><th>= Estimado</th></tr></thead><tbody>`
      + ms.map(m => `<tr><td class="l">${ml(m)}</td><td>${fa ? fN1(p.alg[m] / fa / f) : '—'}</td><td>${fa ? nf2.format(fa) : '—'}</td><td><b>${fN1(p.alg[m] / f)}</b></td></tr>`).join('') + '</tbody></table></div>';
    else if (lzVol(p)) h += `<p class="prosa">Volumen de lanzamiento: <b>${fN(lz.volumenMesPz)} pz por mes</b>${lz.mes ? ' desde ' + esc(ml(lz.mes)) : ''} ${BI(' (T_LANZAMIENTOS' + (lz.responsable ? ', ' + esc(lz.responsable) : '') + ')')}.</p>`;
    else h += '<p class="prosa">Sin análogo: el estimado es tu forecast.</p>';
    if (Object.keys(ea).length) h += `<details class="mas-info" style="margin-top:8px"><summary>Lo que daba el algoritmo</summary><div class="tw" style="margin-top:6px;max-height:260px"><table class="tbl"><thead><tr><th class="l">Mes</th><th>Algoritmo</th></tr></thead><tbody>${MF.filter(m => ea[m] != null).map(m => `<tr><td class="l">${ml(m)}</td><td>${fN1(ea[m] / f)}</td></tr>`).join('')}</tbody></table></div></details>`;
    else if (fe === 'analogo' || lzVol(p)) h += '<p class="small muted" style="margin-top:6px">El algoritmo daba 0 para este producto.</p>';
    return h;
  }
  if (fe === 'sin_dato') return `<div class="det-sh"><h3>Cálculo del pronóstico estimado</h3></div><p class="prosa">Sin venta en el historial: el pronóstico estimado no tiene base para este producto.${p.porQueEstimado ? ' ' + esc(p.porQueEstimado) : ''}</p>${BI('<p class="small muted">Registrar en T_LANZAMIENTOS (08 DATA FCST/maestros) con un análogo o un volumen de lanzamiento.</p>')}`;
  const cs = p.codigos.filter(c => c.calc);
  if (!cs.length) return `<div class="det-sh"><h3>Cálculo del pronóstico estimado</h3></div><p class="prosa">Sin venta en el historial: el pronóstico estimado no tiene base para este producto.</p>`;
  const f = fac(p), ms = MF;      // 0.4.0: todo el horizonte del algoritmo, no solo la captura
  return `<div class="det-sh"><h3>Cálculo del pronóstico estimado en 3 pasos</h3><span class="nota">Por código, en ${esc(S.unidad === 'pz' ? 'piezas' : uNom(p))}</span></div>` + cs.map(c => {
    const k = c.calc, it = inter(k), base = k.base != null ? k.base : (k.l3 + k.l6 + k.l12) / 3, mx = Math.max(k.l3, k.l6, k.l12, base, 1), obs = k.estado !== 'ACTIVO';
    const aplica = k.idxAplica != null ? !!k.idxAplica : !it;
    const motivo = k.idxMotivo ? ({ todos: 'regla vigente: se aplica en todos los clientes', cadena: 'cadena', distribuidor: 'distribuidor', 'exportación': 'exportación', exportacion: 'exportación', intermitente: p.esNuevo ? 'historia de ' + fN(p.mesesHistoria || 0) + ' meses' : 'compra pocas veces' }[k.idxMotivo] || k.idxMotivo) : (it ? (p.esNuevo ? 'historia de ' + fN(p.mesesHistoria || 0) + ' meses' : 'compra pocas veces') : '');
    const fu = k.idxFuente && Array.isArray(k.idxFuente.v1) ? k.idxFuente : null, an = fu ? (fu.anios || [2024, 2025]) : [2024, 2025];
    const fuente = m => { if (!fu) return null; const j = +m.slice(5, 7) - 1, a = fu.v1[j], b = fu.v2[j], vs = [a, b].filter(x => x != null), s = vs.reduce((x, y) => x + y, 0);
      return { a, b, n: vs.length, s, prom: fu.prom, idx: !vs.length || s <= 0 || !(fu.prom > 0) ? 1 : Math.min(2, Math.max(0.4, (s / vs.length) / fu.prom)) }; };
    const bar = (lb, v, cls) => `<div class="barra"><span>${lb}</span><span><span class="b ${cls || ''}" style="width:${(v / mx * 100).toFixed(1)}%"></span></span><span class="v">${fN1(v / f)}</span></div>`;
    const div = n => it ? n + ' meses (calendario)' : `meses con venta (${n === 3 ? k.mv3 : n === 6 ? k.mv6 : k.mv12} de ${n})`;
    return `<div style="border-top:1px solid var(--line);padding-top:12px;margin-top:4px"><p style="margin-bottom:10px"><b>${esc(descB(c))}</b> <span class="muted">${esc(c.cod)}</span> ${obs ? pill('warn', 'Sin venta ' + fN(k.sinVenta) + ' meses → 0') : pill('good', 'Activo')} ${p.esNuevo ? pillNuevo(p) : it ? pill('acc', 'Compra pocas veces') : ''}</p>
    ${obs ? `<p class="aviso" style="margin-bottom:10px">Lleva ${fN(k.sinVenta)} meses sin venta (última: ${k.ultimo ? mll(k.ultimo) : 'sin registro'}). La regla deja el pronóstico estimado en 0 hasta que vuelva a venderse${MK.some(m => kamU(c, m) > 0) ? ', pero tu forecast tiene unidades: revisa si sigue vigente' : ''}.</p>` : ''}
    <div class="pasos3">
      <div class="p3"><h4><span class="nro">1</span>Base mensual</h4>${p.esNuevo && p.porQueEstimado ? `<p class="small">${esc(p.porQueEstimado)}</p>` : ''}<p class="small muted">${it ? `Vendió en ${k.mv12} de los últimos 12 meses (${p.esNuevo ? 'historia de ' + fN(p.mesesHistoria || 0) + ' meses' : 'compra pocas veces'}): cada promedio se divide entre 3, 6 y 12 meses de calendario, contando los meses sin venta.` : 'Promedio de 3, 6 y 12 meses, dividido entre los meses con venta de cada ventana.'}</p>
        ${bar('3 meses', k.l3)}${bar('6 meses', k.l6)}${bar('12 meses', k.l12)}${bar('Base', base, 'base')}
        <p class="small muted">3M ÷ ${div(3)} · 6M ÷ ${div(6)} · 12M ÷ ${div(12)}</p>
        <div class="formula">(${fN1(k.l3 / f)} + ${fN1(k.l6 / f)} + ${fN1(k.l12 / f)}) ÷ 3 = <b>${fN1(base / f)}</b> por mes</div></div>
      <div class="p3"><h4><span class="nro">2</span>Temporada</h4><p class="small muted">${aplica ? 'Índice de cada mes (venta de ese mes en 2024 y 2025 contra un mes normal). 1,00 = mes normal; límites 0,4–2,0.' : 'No se aplica temporada' + (motivo ? ' (' + esc(motivo) + ')' : '') + ': el índice queda en 1,00.'}</p>
        ${ms.map(m => { const v = aplica ? ((k.idx && k.idx[m]) || 1) : 1, w = Math.min(50, Math.abs(v - 1) * 50);
          return `<div class="idx"><span>${ml(m)}</span><span class="eje"><i style="${v >= 1 ? 'left:50%' : 'right:50%'};width:${w.toFixed(1)}%"></i></span><span class="num">${nf2.format(v)}</span></div>`; }).join('')}
        ${fu && aplica ? `<details><summary class="small">De dónde sale cada índice (piezas del código)</summary><div class="tw" style="margin-top:6px"><table class="tbl"><thead><tr><th class="l">Mes</th><th>${an[0]}</th><th>${an[1]}</th><th>Prom. mensual</th><th>Índice</th></tr></thead><tbody>
          ${[...new Set(ms.map(m => m.slice(5, 7)))].map(mm => { const m = ms.find(x => x.slice(5, 7) === mm), x = fuente(m); return `<tr><td class="l">${MES[+mm - 1]}</td><td>${x.a == null ? 'excluido' : fN(x.a)}</td><td>${x.b == null ? 'excluido' : fN(x.b)}</td><td>${fN1(x.prom)}</td><td>${nf2.format(x.idx)}</td></tr>`; }).join('')}
          </tbody></table></div><p class="small muted" style="margin-top:4px">Índice = promedio del mes en ${an[0]} y ${an[1]} ÷ promedio mensual de los dos años, limitado a 0,4–2,0. Si el mes no tuvo venta, vale 1.</p></details>` : ''}</div>
      <div class="p3"><h4><span class="nro">3</span>Resultado</h4><p class="small muted">Base × índice, redondeado${obs ? ', y 0 por la regla de 6 o más meses sin venta' : ''}.</p>
        <div class="tw"><table class="tbl"><thead><tr><th class="l">Mes</th><th>Base × índ.</th><th>Pronóstico estimado</th></tr></thead><tbody>
        ${ms.map(m => `<tr${m === MC ? ' class="muted"' : ''}><td class="l">${ml(m)}${m === MC ? ' (en curso)' : ''}</td><td>${fN1(((k.prom && k.prom[m]) || 0) / f)}</td><td><b>${fN1(((k.fc && k.fc[m]) || 0) / f)}</b></td></tr>`).join('')}</tbody></table></div></div>
    </div></div>`;
  }).join('') + `<p class="small muted" style="margin-top:12px">El pronóstico estimado del producto suma todos sus códigos.</p>` + BI_DET(`<p class="tec">Fuente: ${FUENTE_ALG} → datos.json productos[].codigos[].calc (l3, l6, l12, mv3/6/12, idx, prom, fc).</p>`);
}
/* Ver más › inventario y tránsito: la misma regla de días que todo el portal (htmlInv + reglaInventario; §3.4). Rediseño 8-dic: sin la escala
   30/90/180 ni "15 quiebre · 60 sobrestock · 180 exceso"; el historial de cortes va en una tabla (un solo gráfico en el detalle). */
/* 0.10.10b (9-dic, pedido de la usuaria): los rótulos "Inventario al …" dicen el día REAL de la foto (inv.fechaFoto o distribuidores[cl].invFechaFoto),
   no el cierre del mes de la serie (invFecha). Las cuentas no cambian: siguen con p.inv.fecha. */
function invDiaReal(p) { return (p && p.inv && (p.inv.fechaFoto || fotoInv(p.clase) || p.inv.fecha)) || null; }
const detFotoTxt = (cl, f) => { const fo = fotoInv(cl), c = f || fechaInv(cl); return fo && c && String(fo).slice(0, 10) !== String(c).slice(0, 10) ? ` (foto real del ${fFecha(fo)})` : ''; };
function htmlInventario(p) {
  const f = fac(p), i = p.inv, rg = reglaInventario(p.clase);
  if (!i) return `<div class="det-sh"><h3>Inventario y tránsito</h3></div><p>${tipoDe(p.clase) === 'sell in directo' ? esc(p.clase) + ' es venta directa de Brinova: no hay inventario del cliente.' : tipoDe(p.clase) === 'sell out' ? sinInvSellOut(p.clase) : k83SinInvTxt(p) || 'Este ' + esc(palabraClase({ min: true, cls: [p.clase] })) + ' no ha enviado inventario de este producto.'}</p>`;
  const ip = invPartes(p) || { dist: 0, tr: 0, tot: 0, ordenes: [] }, dd = dias(p), un = detUn(p), viejo = fechaVieja(i.fecha) || invViejo(p.clase);
  const prim = ip.ordenes && ip.ordenes.length ? [...ip.ordenes].map(ordEta).filter(Boolean).sort()[0] : null;
  const hm = MH.filter(m => m >= addM(D.corte, -11) && i.hist && i.hist[m] != null);
  const dTxt = k83NegTxt(p) ? k83NegTxt(p) : baseDoh(p).sinVenta ? `No vendió en los últimos ${baseDoh(p).meses.length} meses, así que ${nb('p_inv', '<b>no se pueden calcular días</b>', `data-p="${esc(p.id)}"`)}.`
    : `Vende en promedio ${fN1(ventaDoh(p) / baseDoh(p).meses.length / f)} al mes, así que le alcanza para ${nb('p_inv', '<b>' + (dd == null ? k83SinDias(p) : diasTxt(dd)) + '</b>', `data-p="${esc(p.id)}"`)}.`;
  return `<div class="det-sh"><h3>${esc(invTit([p.clase]))}</h3>${htmlInv(dd, rg, { viejo, sinDias: k83SinDias(p) })}</div>
    <p>${viejo ? '<b>Dato viejo.</b> ' : ''}Al <b>${esc(fInv(p.clase, i.fecha))}</b> ${esc(p.clase)} tenía <b>${k83Cant(ip.dist / f)} ${esc(un)}</b> (${fN(ip.dist)} pz)${ip.tr ? `; además vienen en camino <b>${k83Cant(ip.tr / f)} ${esc(un)}</b> (${fN(ip.tr)} pz en ${ip.ordenes.length || 'varias'} ${ip.ordenes.length === 1 ? 'orden' : 'órdenes'}${prim ? ', primera llegada ' + esc(fFecha(prim)) : ''}). Inventario total: <b>${fN(ip.tot)} pz</b>` : ''}. ${dTxt}${k83Reporte(i) ? ' ' + k83Reporte(i) : ''}</p>
    <p class="det-mut">${esc(k83Ventana(p))} Regla de ${esc(p.clase)}: ${esc(reglaTxt(rg))}.${ip.tr ? ' Los días incluyen el tránsito que cuenta.' : ''}</p>
    ${i.tiendas != null ? `<p class="det-mut">${esc(tiendasTxt(p))}.</p>` : ''}
    ${r92Transito(p) || (ip.tr ? `${tablaOrdenes(p)}${reglaTransito() ? `<p class="det-mut">Tránsito que cuenta: ${esc(reglaTransito())}</p>` : ''}` : '')}
    ${progDe(p) && !r92Transito(p) ? `<p>Además hay <b>${fN(progDe(p).cajas)} cajas</b> (${fN(progDe(p).pz)} pz) en pedidos programados. ${PROG_KAM.replace('Pedidos programados: t', 'T')}</p>${tablaOrdenes(p, true)}${reglaProgramados() ? `<p class="det-mut solo-bi">Regla completa (BI): ${esc(reglaProgramados())}</p>` : ''}` : ''}
    ${hm.length ? `<div class="det-mm-w"><table class="ui-tabla compacta det-hist" style="--det-n:${hm.length}"><colgroup><col class="det-c-l">${hm.map(() => '<col class="det-c-m">').join('')}</colgroup><thead><tr><th scope="col">Corte</th>${hm.map(m => `<th scope="col" class="n">${esc(fMeses([m]))}</th>`).join('')}</tr></thead><tbody><tr><th scope="row">En ${esc(un)}</th>${hm.map(m => `<td class="n">${fN1(i.hist[m] / f)}</td>`).join('')}</tr></tbody></table></div>
      <p class="det-mut">${hm.length < 3 ? esc(p.clase) + ' solo ha enviado ' + hm.length + (hm.length === 1 ? ' corte' : ' cortes') + ' de inventario: el historial es corto.' : (i.tiendas != null ? 'La última foto semanal de cada mes.' : 'Un corte de inventario por mes.')}</p>` : '<p class="det-mut">Todavía no hay historial de cortes de inventario de este producto.</p>'}`;
}


/* ---------- rastreo hasta cliente o tienda (detalle-v1, informe 04): un archivo por producto, a demanda ----------
   0.3.1 · hay rastreo si existe detalle/indice.json en la carpeta del KAM (no depende de su nombre);
         · si el índice trae la copia comprimida ("gz") y el navegador sabe descomprimir, se baja esa; si no, el .json;
         · el cuadre usa la tolerancia del índice (±0,5 pz por producto y mes: el portal guarda piezas enteras);
         · dice el grano de cada fuente: día y factura, o solo el total del mes por cliente o por tienda. */
const RS = { p: null, m: null, path: [], dim: null, lim: 200, cache: {} };
const SIN_DETALLE = 'Todavía no hay rastreo publicado en tu carpeta. BI lo publica solo cuando cuadra con este portal (tolerancia de redondeo: ±0,5 piezas por producto y mes).';
const PUEDE_GZ = typeof DecompressionStream === 'function' && window.portalGzip !== false;
const nfd = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 2 });
const fPz = v => ok(v) ? nfd.format(Math.abs(v) < 0.005 ? 0 : v) : '—';            // piezas con sus decimales (CODISA y BRYDEN reportan fracciones)
const fKb = kb => !ok(kb) ? '' : kb >= 1024 ? nf1.format(kb / 1024) + ' MB' : nf.format(kb) + ' KB';
const FUENTE_NOM = { 'SELL THROUGH': 'sell through', 'SELL OUT': 'sell out', 'SELL IN DIRECTO': 'sell in directo' };
const filaObj = (t, i) => { const o = {}; if (!t || i == null || i < 0 || !t.filas || !t.filas[i]) return o; t.cols.forEach((k, j) => { o[k] = t.filas[i][j]; }); return o; };
async function cargarRastreo(p) {
  if (RS.cache[p.id]) return RS.cache[p.id];
  if (typeof window.portalLeer !== 'function') return { msg: 'El rastreo se abre en el portal web: lee la carpeta <b>detalle/</b> de tu OneDrive. En esta vista no está disponible.' };
  const rutaIx = (D.detalle && D.detalle.indice) || 'detalle/indice.json', carpeta = rutaIx.replace(/[^/]*$/, '');
  let ix;
  try { ix = await window.portalLeer(rutaIx); } catch (e) { return { msg: 'No se pudo leer el índice del detalle: ' + esc(e && e.message || e) + '. Revisa la conexión e intenta de nuevo.', reintentar: true }; }
  if (!ix) return { msg: SIN_DETALLE };
  if (ix.esquema !== 'detalle-v1') return { msg: 'El detalle publicado tiene un formato que esta página no conoce (' + esc(ix.esquema) + ').' };
  const meta = ix.productos && ix.productos[p.id];
  if (!meta) return { ix, msg: `Este producto no tiene ventas en el detalle (${esc(ml(ix.meses[0]))} – ${esc(ml(ix.meses[ix.meses.length - 1]))}).` };
  /* archivo del producto: la copia comprimida si existe y este navegador la puede abrir; si no hay o falla, el .json sin comprimir */
  let f = null, leido = null, nota = '';
  if (meta.gz && PUEDE_GZ) {
    try { f = await window.portalLeer(carpeta + meta.gz); if (f) leido = { ruta: carpeta + meta.gz, kb: meta.kbGz, kbAbierto: meta.kb, gz: true }; }
    catch (e) { f = null; nota = 'No se pudo abrir la copia comprimida (' + (e && e.message || e) + '): se leyó el archivo sin comprimir.'; }
  } else if (meta.gz) nota = 'Este navegador no descomprime archivos: se bajó el archivo completo.';
  if (!f) {
    try { f = await window.portalLeer(carpeta + meta.archivo); }
    catch (e) {
      if (e && e.code === 'sin_gzip') return { msg: 'Este navegador no puede abrir el detalle comprimido de este producto. Ábrelo en una computadora o actualiza el navegador.' };
      return { msg: 'No se pudo leer el detalle del producto: ' + esc(e && e.message || e), reintentar: true };
    }
    if (f) leido = { ruta: carpeta + meta.archivo, kb: meta.kb, gz: false };
  }
  if (!f) return { ix, msg: 'El índice menciona este producto, pero su archivo no está publicado. Avisa a BI.' };
  const base = Date.parse((f.base || ix.base) + 'T00:00:00Z'), L = [], tot = {};
  const pts = f.puntos, ags = f.agentes, lin = f.linajes;
  const gran = f.granularidadFecha || (ix.clases[p.clase] || {}).granularidadFecha || {};
  const lins = lin && lin.filas ? lin.filas.map((_, i) => filaObj(lin, i)) : [];
  for (let i = 0; i < f.d.length; i++) {
    const fe = new Date(base + f.d[i] * 864e5).toISOString().slice(0, 10), mes = fe.slice(0, 7);
    const pu = filaObj(pts, f.c ? f.c[i] : null), ag = f.a ? filaObj(ags, f.a[i]) : {}, li = lins[f.l ? f.l[i] : -1] || {};
    const pz = f.pz[i]; tot[mes] = (tot[mes] || 0) + pz;
    const fuente = pu.fuente || li.fuente || '';
    L.push({ fecha: fe, mes, factura: f.f && f.f[i] != null ? String(f.f[i]) : '', cod: pu.cod || '', cli: (pu.nombre || pu.cod || 'Sin nombre'), tipo: pu.tipo || 'Sin tipo', canal: pu.canal || (ix.canalPorTipoCliente || {})[pu.tipo] || 'Sin canal',
      prov: pu.provincia || 'Sin provincia', canton: pu.canton || '', dist: pu.distribuidor || li.distribuidor || '', fuente, porMes: gran[fuente] === 'mes', agente: ag.cod ? ag.cod + ' · ' + (ag.nombre || '') : 'Sin agente',
      u: f.u[i], urep: li.unidadReporte || '—', factor: li.factor, codArch: li.codArchivo || '', pt: li.pt || '', li: f.l ? f.l[i] : -1, pz });
  }
  const fuentes = Object.keys(gran), tolIx = ix.tolerancia && ix.tolerancia.celdaPz;
  const res = { ix, f, L, tot, gran, lins, leido, nota, mensual: fuentes.length > 0 && Object.values(gran).every(g => g === 'mes'), soloSO: fuentes.length > 0 && fuentes.every(k => k === 'SELL OUT'),
    conFactura: L.some(l => l.factura), conAgente: L.some(l => l.agente !== 'Sin agente'), tol: ok(tolIx) ? +tolIx : 0.5, clase: ix.clases[p.clase] || {}, misma: ix.datosGenerado === D.generado };
  return (RS.cache[p.id] = res);
}
/* título del rastreo según el grano: antes de cargar se deduce de la fuente del cliente; después, de lo que trae el archivo */
function rsTitulo(p, res) {
  const so = res && res.L ? res.soloSO : tipoDe(p.clase) === 'sell out', men = res && res.L ? res.mensual : tipoDe(p.clase) !== 'sell through';
  return men ? (so ? 'Rastreo por tienda y mes' : 'Rastreo por cliente y mes') : 'Rastreo hasta cliente, fecha y factura';
}
const rsNota = p => (tipoDe(p.clase) === 'sell out' ? 'las cadenas no envían fecha ni factura · ' : '') + 'se carga solo al abrirlo';
/* qué es cada línea, dicho en claro según lo que reporta la fuente */
function rsIntro(p, res) {
  const fin = ' La suma de piezas del mes es la venta real que ves en el portal. Los negativos son devoluciones o notas de crédito.';
  const calc = '<b>unidades del archivo × factor = piezas</b>';
  if (res.mensual && res.soloSO) return `<b>Por tienda y mes; las cadenas no envían fecha ni factura.</b> Cada línea es el total de un mes de una tienda de ${esc(p.clase)}, según el escáner de la cadena (sell out${BI(', CUBO de cadenas')})${BI(': ' + calc)}.` + fin;
  if (res.mensual) return `<b>Por cliente y mes; esta fuente no trae fecha diaria${res.conFactura ? '' : ' ni factura'}.</b> Cada línea es el total de un mes de un cliente de ${esc(p.clase)} (${esc(Object.keys(res.gran).map(k => FUENTE_NOM[k] || k.toLowerCase()).join(', ') || fuenteTxt(p.clase))})${BI(': ' + calc)}.` + fin;
  const partes = Object.entries(res.gran).map(([k, g]) => (FUENTE_NOM[k] || k.toLowerCase()) + ' · ' + (g === 'día' ? 'diario' : 'solo el total del mes')).join(', ');
  return `Cada línea es una fila del reporte de ${esc(p.clase)} (${esc(partes || fuenteTxt(p.clase))}${res.conFactura ? ', con factura' : ''}${res.conAgente ? ' y agente' : ''})${BI(': ' + calc)}.` + fin;
}
function dimsRastreo(res) {
  if (res.dims) return res.dims;
  const so = res.soloSO;
  const cand = [['canal', 'Canal', l => l.canal], ['tipo', so ? 'Formato de tienda' : 'Tipo de cliente', l => l.tipo], ['prov', 'Provincia', l => l.prov], ['agente', 'Agente / ruta', l => l.agente]];
  const d = cand.filter(x => { const v0 = res.L.length ? x[2](res.L[0]) : null; return res.L.some(l => x[2](l) !== v0); });      // una dimensión con un solo valor no desglosa nada
  d.push(['cli', so ? 'Tienda' : 'Cliente', l => l.cli + (l.cod ? ' · ' + l.cod : '')]);
  if (!res.mensual) d.push(['fecha', 'Fecha', l => l.fecha]);
  return (res.dims = d);
}
async function abrirRastreo() {
  const p = PID[RS.p], box = $('#rs-cuerpo'); if (!p || !box) return;
  box.innerHTML = '<p class="muted">Cargando el detalle de este producto…</p>';
  const res = await cargarRastreo(p);
  if (PID[RS.p] !== p || !$('#rs-cuerpo')) return;
  if (res.msg) { box.innerHTML = `<p class="aviso${res.reintentar ? ' bad' : ' info'}">${res.msg}</p>${res.reintentar ? '<button type="button" class="btn" data-rs-reintentar style="margin-top:8px">Intentar de nuevo</button>' : ''}`; if (res.reintentar) delete RS.cache[p.id]; return; }
  const ms = res.ix.meses.filter(m => (res.tot[m] || 0) !== 0 || (p.real[m] || 0) !== 0).reverse();
  if (!RS.m || !ms.includes(RS.m)) RS.m = ms[0];
  const t = $('#rs-tit'); if (t) t.textContent = rsTitulo(p, res);
  pintarRastreo();
}
function pintarRastreo() {
  const p = PID[RS.p], res = RS.cache[RS.p], box = $('#rs-cuerpo'); if (!p || !res || !box || !res.L) return;
  const m = RS.m, f = fac(p), dims = dimsRastreo(res), all = res.L.filter(l => l.mes === m);
  let L = all; RS.path.forEach(([k, v]) => { const d = dims.find(x => x[0] === k); if (d) L = L.filter(l => d[2](l) === v); });
  const usadas = RS.path.map(x => x[0]), libres = dims.filter(d => !usadas.includes(d[0]));
  if (RS.dim !== 'lineas' && (!RS.dim || usadas.includes(RS.dim) || !dims.some(d => d[0] === RS.dim))) RS.dim = libres.length ? libres[0][0] : 'lineas';
  /* cuadre del mes: el portal guarda piezas enteras, así que se acepta la diferencia de redondeo que declara el índice (±0,5 pz) */
  const totN = L.reduce((a, l) => a + l.pz, 0), totM = all.reduce((a, l) => a + l.pz, 0), real = p.real[m] || 0, dif = totM - real;
  const exacto = Math.abs(dif) < 0.005, cuadra = Math.abs(dif) <= res.tol + 1e-9;
  const ms = res.ix.meses.filter(x => (res.tot[x] || 0) !== 0 || (p.real[x] || 0) !== 0).reverse();
  const punto = res.soloSO ? 'Tienda' : 'Cliente', nomLineas = res.conFactura ? 'Líneas de factura' : 'Líneas del reporte', nLin = L.length === 1 ? 'línea' : 'líneas';
  const le = res.leido || {};
  let h = `<p class="small muted" style="margin-bottom:8px">${rsIntro(p, res)}</p>
  ${res.misma ? '' : `<p class="aviso" style="margin-bottom:8px">El detalle es de la corrida del ${esc(res.ix.datosGenerado)} y el portal es del ${esc(D.generado)}: no se compara el cuadre hasta que BI publique los dos de la misma corrida.</p>`}
  <div class="tools"><label class="small muted" for="rs-m">Mes</label><select id="rs-m">${ms.map(x => `<option value="${x}"${x === m ? ' selected' : ''}>${mll(x)}</option>`).join('')}</select></div>
  <nav class="ruta" aria-label="Nivel de detalle"><button type="button" data-rs-nivel="-1">${esc(ml(m))} · todo</button>${RS.path.map(([k, v], i) => `<span class="sep" aria-hidden="true">›</span><button type="button" data-rs-nivel="${i}">${esc((dims.find(d => d[0] === k) || [0, k])[1])}: ${esc(k === 'fecha' ? fFecha(v) : v)}</button>`).join('')}</nav>
  <div class="cuadre"><span>Este nivel: <b>${fPz(totN)} pz</b> = ${fN1(totN / f)} ${esc(uNom(p))} · ${fN(L.length)} ${nLin}</span>
    <span class="muted">Total del mes en el detalle ${fPz(totM)} pz · venta real del portal ${fN(real)} pz${res.misma && cuadra && !exacto ? ` · diferencia de ${fPz(Math.abs(dif))} pz por redondeo: el portal guarda piezas enteras (tolerancia ±${fPz(res.tol)} pz)` : ''}</span>${res.misma ? pill(cuadra ? 'good' : 'bad', cuadra ? (exacto ? '✓ cuadra' : '✓ cuadra (redondeo)') : `no cuadra por ${fPz(Math.abs(dif))} pz: avisa a BI`) : ''}</div>
  <div class="seg" role="group" aria-label="Agrupar por" style="margin-bottom:10px">${libres.map(d => `<button type="button" data-rs-dim="${d[0]}" aria-pressed="${RS.dim === d[0]}">${d[1]}</button>`).join('')}<button type="button" data-rs-dim="lineas" aria-pressed="${RS.dim === 'lineas'}">${nomLineas}</button></div>`;
  if (RS.dim === 'lineas') {
    const vis = L.slice().sort((a, b) => a.fecha.localeCompare(b.fecha)).slice(0, RS.lim), nCol = res.conFactura ? 8 : 7;
    h += `<div class="tw" role="region" tabindex="0" aria-label="${nomLineas}" style="max-height:460px"><table class="tbl"><thead><tr><th class="l" scope="col">${res.mensual ? 'Mes' : 'Fecha'}</th>${res.conFactura ? '<th class="l" scope="col">Factura</th>' : ''}<th class="l" scope="col">${punto}</th><th class="l" scope="col">${res.soloSO ? 'Formato · provincia' : 'Tipo · provincia' + (res.conAgente ? ' · agente' : '')}</th><th class="l solo-bi" scope="col">Código del archivo → PT</th><th scope="col" class="solo-bi">Unidades del archivo</th><th class="l solo-bi" scope="col">Unidad del reporte</th><th scope="col" class="solo-bi">Factor (pz)</th><th scope="col">Piezas</th></tr></thead><tbody>
    ${vis.map(l => `<tr><td class="l">${l.porMes ? esc(ml(l.mes)) : fFecha(l.fecha)}</td>${res.conFactura ? `<td class="l">${esc(l.factura || '—')}</td>` : ''}<td class="l" style="white-space:normal;min-width:180px">${esc(l.cli)} <span class="muted small">${esc(l.cod)}</span></td><td class="l small" style="white-space:normal;min-width:160px">${esc(l.tipo)} · ${esc(l.prov)}${res.conAgente ? ' · ' + esc(l.agente) : ''}</td><td class="l small solo-bi">${esc(l.codArch || '—')} → ${esc(l.pt || p.principal)}</td><td class="solo-bi ${l.pz < 0 ? 'down' : ''}">${fPz(l.u)}</td><td class="l solo-bi">${esc(l.urep)}</td><td class="solo-bi">× ${l.factor == null ? '—' : nfd.format(l.factor)}</td><td><b>${fPz(l.pz)}</b></td></tr>`).join('')}
    </tbody><tfoot><tr><th class="l" colspan="${nCol - 4}" scope="row">Total del nivel (${fN(L.length)} ${nLin}) · en ${esc(uNom(p))}: ${fN1(totN / f)}</th><td class="solo-bi"></td><td class="solo-bi"></td><td class="solo-bi"></td><td class="solo-bi"></td><td>${fPz(totN)}</td></tr></tfoot></table></div>
    ${L.length > RS.lim ? `<div class="mas"><button type="button" class="btn" data-rs-mas>Mostrar ${Math.min(200, L.length - RS.lim)} líneas más (${L.length - RS.lim} restantes)</button></div>` : ''}`;
  } else {
    const d = dims.find(x => x[0] === RS.dim), g = new Map();
    L.forEach(l => { const k = d[2](l), o = g.get(k) || { pz: 0, n: 0, ult: '', fact: new Set() }; o.pz += l.pz; o.n++; if (l.fecha > o.ult) o.ult = l.fecha; if (l.factura) o.fact.add(l.factura); g.set(k, o); });
    const rows = [...g.entries()].sort((a, b) => d[0] === 'fecha' ? a[0].localeCompare(b[0]) : b[1].pz - a[1].pz), mx = Math.max(...rows.map(r => Math.abs(r[1].pz)), 1);
    h += `<div class="tw" role="region" tabindex="0" aria-label="Demanda por ${esc(d[1])}" style="max-height:460px"><table class="tbl drill"><thead><tr><th class="l" scope="col">${esc(d[1])}</th><th scope="col">Piezas</th><th scope="col">${esc(S.unidad === 'pz' ? 'Piezas' : uNom(p))}</th><th scope="col">% del nivel</th><th scope="col">Líneas</th>${res.conFactura ? '<th scope="col">Facturas</th>' : ''}${res.mensual ? '' : '<th class="l" scope="col">Última fecha</th>'}</tr></thead><tbody>
    ${rows.slice(0, 300).map(([k, o]) => `<tr data-rs-ir="${esc(k)}" tabindex="0"><td class="l"><b>${esc(d[0] === 'fecha' ? fFecha(k) : k)}</b></td><td>${fPz(o.pz)}</td><td>${fN1(o.pz / f)}</td><td>${totN ? nf.format(o.pz / totN * 100) + ' %' : '—'}<span class="barpct" style="width:${(Math.abs(o.pz) / mx * 60).toFixed(0)}px" aria-hidden="true"></span></td><td>${o.n}</td>${res.conFactura ? `<td>${o.fact.size}</td>` : ''}${res.mensual ? '' : `<td class="l">${fFecha(o.ult)}</td>`}</tr>`).join('')}
    </tbody><tfoot><tr><th class="l" scope="row">Total (${rows.length} ${rows.length === 1 ? 'grupo' : 'grupos'})</th><td>${fPz(totN)}</td><td>${fN1(totN / f)}</td><td>100 %</td><td>${fN(L.length)}</td>${res.conFactura ? '<td></td>' : ''}${res.mensual ? '' : '<td></td>'}</tr></tfoot></table></div>
    <p class="small muted" style="margin-top:6px">Toca una fila para bajar un nivel. Puedes cambiar el orden con los botones de arriba.${rows.length > 300 ? ' Se muestran los 300 grupos más grandes; el total incluye todos.' : ''}</p>`;
  }
  h += `<p class="tec solo-bi" style="margin-top:10px">Archivo leído: ${esc(le.ruta || '—')}${le.kb != null ? ' · ' + fKb(le.kb) + (le.gz ? ' comprimido' + (le.kbAbierto != null ? ' (' + fKb(le.kbAbierto) + ' al abrirlo)' : '') : '') : ''} · ${fN(res.L.length)} líneas en ${esc(rango([res.ix.meses[0], res.ix.meses[res.ix.meses.length - 1]]))} · detalle generado el ${esc(res.ix.generado || '—')}.${res.nota ? ' ' + esc(res.nota) : ''}</p>`;
  box.innerHTML = h;
}

/* ---------- linaje real de unidades (0.3.1): del reporte a piezas, con las filas del detalle de los últimos 12 meses ---------- */
function htmlLinaje(p, res) {
  const L12 = MH.slice(-12).filter(m => res.ix.meses.includes(m)), en = new Set(L12), g = new Map();
  res.L.forEach(l => { if (!en.has(l.mes)) return; const o = g.get(l.li) || { u: 0, pz: 0, n: 0 }; o.u += l.u; o.pz += l.pz; o.n++; g.set(l.li, o); });
  if (!g.size) return `<p class="prosa">Este producto no tiene filas en el detalle de ${esc(rango(L12))}.</p>`;
  const rows = [...g.entries()].map(([i, o]) => [res.lins[i] || {}, o]).sort((a, b) => Math.abs(b[1].pz) - Math.abs(a[1].pz));
  const tot = rows.reduce((a, r) => a + r[1].pz, 0), real = sum(p.real, L12), dif = tot - real, tol = res.tol * L12.length;
  const exacto = Math.abs(dif) < 0.005, cuadra = Math.abs(dif) <= tol + 1e-9;
  /* filas donde unidades × factor se aparta de las piezas más que el redondeo de los decimales guardados (0,01 pz por línea): solo el sell in directo, que se redondea factura por factura */
  const desv = rows.filter(([li, o]) => li.factor != null && Math.abs(o.u * li.factor - o.pz) > Math.max(0.5, 0.01 * o.n));
  const nf4 = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 4 });
  const num = v => v == null ? '—' : nfd.format(v), corta = t => esc(t).replace(/([_\[\/])/g, '$1<wbr>'), chico = t => t ? `<small class="muted" style="display:block;white-space:normal;overflow-wrap:anywhere">${corta(t)}</small>` : '';   // <wbr>: los nombres largos se parten en _ [ /
  return `<p class="small muted" style="margin-bottom:8px">Así llegó este producto en ${esc(rango(L12))}: cada fila es una combinación de archivo de origen, código y unidad del reporte, con el factor que la convierte en piezas. <b>Unidades del reporte × factor = piezas.</b></p>
  <div class="tw" role="region" tabindex="0" aria-label="Linaje de unidades de ${esc(p.nombre)}" style="max-height:380px"><table class="tbl"><thead><tr><th class="l" scope="col">Archivo de origen</th><th class="l" scope="col">Código del archivo → PT</th><th scope="col">Unidades del reporte</th><th scope="col">Factor (pz)</th><th scope="col">Piezas</th><th scope="col">Líneas</th></tr></thead><tbody>
  ${rows.map(([li, o]) => `<tr><td class="l" style="white-space:normal;overflow-wrap:anywhere;max-width:170px">${corta(li.archivo || '—')}${chico((FUENTE_NOM[li.fuente] || String(li.fuente || '').toLowerCase()) + (li.distribuidor ? ' · ' + li.distribuidor : ''))}</td>
    <td class="l" style="white-space:normal;min-width:140px">${esc(li.codArchivo || '—')} → <b>${esc(li.pt || p.principal)}</b>${chico(li.descPt)}${li.codActivo && li.codActivo !== li.codArchivo ? chico('código vigente del distribuidor: ' + li.codActivo) : ''}</td>
    <td>${nf4.format(o.u)}${chico(String(li.unidadReporte || 'sin unidad').toLowerCase() + (li.combo ? ' · combo de ' + num(li.nComp) + ' componentes' : ''))}</td>
    <td style="min-width:120px;max-width:190px">${li.factor == null ? 'sin factor: no suma' : '× ' + num(li.factor)}${chico(li.factorCaja != null ? num(li.factorCaja) + ' por caja × ' + num(li.uEstandar) + ' de unidad estándar' : (li.uEstandar != null ? 'unidad estándar ' + num(li.uEstandar) + (li.combo ? ' por componente' : '') : ''))}${chico([li.origenFactorCaja, li.origenUEstandar].filter(Boolean).join(' · '))}</td>
    <td><b>${fPz(o.pz)}</b></td><td>${fN(o.n)}</td></tr>`).join('')}
  </tbody><tfoot><tr><th class="l" colspan="4" scope="row">Total del detalle, ${esc(rango(L12))}</th><td>${fPz(tot)}</td><td>${fN(rows.reduce((a, r) => a + r[1].n, 0))}</td></tr></tfoot></table></div>
  <div class="cuadre"><span class="muted">Demanda de ${esc(rango(L12))} en el portal: ${fN(real)} pz${res.misma && cuadra && !exacto ? ` · diferencia de ${fPz(Math.abs(dif))} pz por redondeo (el portal guarda piezas enteras cada mes)` : ''}</span>${res.misma ? pill(cuadra ? 'good' : 'bad', cuadra ? (exacto ? '✓ cuadra' : '✓ cuadra (redondeo)') : `no cuadra por ${fPz(Math.abs(dif))} pz: avisa a BI`) : pill('', 'detalle de otra corrida: no se compara')}</div>
  <p class="tec">${desv.length ? `En ${desv.length === 1 ? 'una fila' : desv.length + ' filas'} unidades × factor no da exactamente las piezas: ${desv.some(r => r[0].fuente === 'SELL IN DIRECTO') ? 'el sell in directo se redondea factura por factura antes de sumar' : 'las cantidades del archivo traen decimales'}. ` : ''}Regla de asignación: ${esc([...new Set(rows.map(r => r[0].asignacion).filter(Boolean))].join(' · ') || '—')}. Fuente: detalle/ del rastreo (linajes), archivo ${esc((res.leido || {}).ruta || '—')}.</p>`;
}
async function abrirLinaje() {
  const p = PID[RS.p], box = $('#lj-cuerpo'); if (!p || !box) return;
  if (!RS.cache[p.id]) box.innerHTML = '<p class="muted">Cargando el detalle de este producto…</p>';
  const res = await cargarRastreo(p);
  if (PID[RS.p] !== p || !$('#lj-cuerpo')) return;
  $('#lj-cuerpo').innerHTML = res.msg ? `<p class="aviso info">${res.msg}</p>` : htmlLinaje(p, res);
}

/* ---------- 092 · tránsito validado, cálculo y amortización del pedido sugerido, montos en USD (26-nov-2026, pedido del usuario) ----------
   Campos opcionales de datos.json (generar_portal_kam.py + fcst/restriccion.py); sin ellos no se muestra nada nuevo:
   - productos[].restriccion {aplica, motivo | doh, lt, ltTramos, objetivoDias, ventaDiariaPz, pzPorCaja, meses: [{mes, enCurso, inicialPz, llegaPz,
     llega[], yaCompradoPz (0.9.16; antes compraPz), ventaPz, proyectadoPz, enCaminoPz, alcanzaDias, objetivoPz, faltaPz, faltaDias, sugeridoCajas, sugeridoPz, finalPz, diasFinal,
     forecastPz, estado}]}: final de un mes = inicial del siguiente; sugerido = máx(0, objetivo − queda − en camino) redondeado hacia arriba a cajas.
   - productos[].transito / pedidosProgramados con fuente 'validacion' y productos[].ordenesRecibidas (VALIDACION_ORDENES_EXPORTACION.xlsx de Melissa).
   - parametrosRestriccion {ficticio, porClase {CLASE: {dohObj, lt, contenedor, contenedorMes}}} y transitoValidado {ordenes, regla}.
   El estado contra tu forecast se recalcula en vivo con lo que escribes (kamPz); el sugerido no cambia: es el plan si compras lo sugerido. */
const PR92 = D.parametrosRestriccion || null, TV92 = D.transitoValidado || null;
const r92 = p => (p && p.restriccion && p.restriccion.aplica && Array.isArray(p.restriccion.meses)) ? p.restriccion : null;
const r92Mes = (p, m) => { const r = r92(p); return r ? r.meses.find(f => f.mes === m) || null : null; };
/* 0.9.16 (3-dic-2026, pedido del usuario: "si ya tengo las ventas y el inventario, ¿por qué no tengo una OC sugerida para diciembre?"): el mes en
   curso no se captura, pero la restricción lo calcula igual que los meses de captura (pedido, OC límite, tarde o espera). Tu forecast
   oficial de ese mes solo se compara, contra lo sugerido que se factura en el mes + lo ya facturado o pedido en el mes (yaCompradoPz). */
function r92Ms() { return [MC].concat(MK.filter(m => m !== MC)); }      // meses con pedido calculado: el mes en curso + los de captura
const r92Calc = f => !!f && (!f.enCurso || f.sugeridoPz != null);      // datos anteriores a la 0.9.16: el mes en curso venía sin pedido (solo lectura)
function r92May(s) { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); }
function r92CursoTxt(x) {
  return `${r92May(ml(x.mes))} está en curso: no se captura, pero el pedido se calcula igual que los otros meses; tu forecast oficial de ${ml(x.mes)} solo se compara.`
    + (x.yaCompradoPz > 0 ? ` Lo ya facturado o pedido en ${ml(x.mes)} (${fN(x.yaCompradoPz)} pz) cuenta como llegada una sola vez.` : '');
}
const r92Prueba = () => PR92 && PR92.ficticio ? `<span class="pill warn" title="Los días objetivo, el lead time y el contenedor del libro de parámetros todavía son de prueba (DATO = FICTICIO). Cuando la analista los confirme, los números cambian.">parámetros de prueba</span>` : '';
const r92Cj = (pz, r) => ok(pz) ? fN(pz / (r.pzPorCaja || 1)) : '—';
const R92E = { exceso: ['bad', 'Exceso: no pedir'], recortado: ['warn', 'Recortado'], corto: ['warn', 'Tu forecast queda corto'], coincide: ['good', 'Coincide'], sinPedido: ['', 'Sin pedido'], espera: ['acc', 'Espera: este mes no pide'],
  tarde: ['bad', 'Tarde: la OC ya no llega a tiempo'], sinRef: ['', 'Sin referencia de venta (producto nuevo)'],      // UX-1130: estado "tarde" del motor (fila.estado = 'tarde'; el faltante pasa al mes siguiente)
  sinForecast: ['', 'Sin forecast todavía'] };      // 0.9.16: mes sin formulario y sin captura (app_1 › sinFcst): no se compara
const r92Lbl = e => R92E[e][1].toLowerCase().replace('tu forecast queda corto', 'corto').replace('espera: este mes no pide', 'espera').replace('tarde: la oc ya no llega a tiempo', 'tarde').replace('sin referencia de venta (producto nuevo)', 'sin referencia');
function r92Estado(p, m) {
  const f = r92Mes(p, m), r = r92(p); if (!f || !r92Calc(f)) return null;
  if (sinFcst(p, m)) {      // 0.9.16: sin tu forecast todavía (mes sin formulario): tarde y espera se ven; la comparación, no
    const sf0 = f.sugeridoFacturaPz != null ? +f.sugeridoFacturaPz || 0 : (f.sugeridoPz || 0);
    if (sf0 <= 0 && f.tarde && f.faltaTardePz > 0) return 'tarde';
    if (sf0 <= 0 && f.decision === 'esperar' && f.faltaPz > 0) return 'espera';
    return 'sinForecast';
  }
  const k = kamPz(p, m), tol = (r.pzPorCaja || 1) + 0.5;
  const nuevoSinRef = e => e === 'exceso' && p.esNuevo && !r.ventaDiariaFuente ? 'sinRef' : e;      // 100-LANZ: el "exceso" de un nuevo sin venta de lanzamiento es falso
  if (f.sugeridoFacturaPz != null) {      // 0911: mismo criterio que fcst/restriccion.py, en vivo con lo que escribes, contra lo que se FACTURA en el mes
    const sf = +f.sugeridoFacturaPz || 0, ref = sf + (f.enCurso ? +f.yaCompradoPz || 0 : 0);      // 0.9.16: en el mes en curso, + lo ya facturado o pedido
    if (sf <= 0 && f.tarde && f.faltaTardePz > 0) return 'tarde';
    if (sf <= 0 && f.decision === 'esperar' && f.faltaPz > 0) return 'espera';
    if (!(ref > 0)) return nuevoSinRef(k > 0.5 ? 'exceso' : 'sinPedido');
    return k > ref + tol ? 'recortado' : k < ref - tol ? 'corto' : 'coincide';
  }
  if (f.estado === 'tarde') return 'tarde';
  if (f.decision === 'esperar' && f.faltaPz > 0) return 'espera';      // el país no pide este mes (junta carga: el contenedor no se llena)
  const pide = (f.faltaPz || 0) + (f.completaPz || 0);
  if (!(pide > 0)) return nuevoSinRef(k > 0.5 ? 'exceso' : 'sinPedido');
  return k > f.sugeridoPz + tol ? 'recortado' : k < f.sugeridoPz - tol ? 'corto' : 'coincide';
}
/* por qué el país pide o espera ese mes, en palabras del KAM (parametrosRestriccion.porClase[clase].decisiones).
   097-LOTE retirado el 9-dic-2026: ya no hay reglas intervalo, reorden ni lote (si un datos.json viejo las trae, no se explican) */
const r92Pc = p => ((PR92 || {}).porClase || {})[p.clase] || {};
function r92DecTxt(p, m) {
  const pc = r92Pc(p), d = (pc.decisiones || []).find(x => x.mes === m); if (!d) return '';
  const cl = quienLlama(p.clase);
  const ll = d.llenadoNecesidad != null ? nf.format(Math.round(d.llenadoNecesidad * 100)) + ' %' : null;
  switch (d.regla) {
    case 'contenedor': return `lo que falta llena el ${ll} del contenedor más chico permitido: se junta con el pedido del mes siguiente`;      // 2-dic (E): sin contenedor fijo
    case 'esperaMax': return `ya esperó ${fN(pc.esperaMax || 1)} ${pc.esperaMax === 1 ? 'mes' : 'meses'} a llenar el contenedor: se embarca igual`;
    case 'proteccion': return `esperar otro mes dejaría a ${cl} bajo su inventario mínimo: se embarca aunque el contenedor no se llene`;
    default: return '';
  }
}
const r92Obj = r => r.lt > 0 && r.regla !== '0911' ? `${fN(r.doh)} días + ${fN(r.lt)} de tránsito` : `${fN(r.doh)} días`;      // 0911: el objetivo es solo el DOH; el lead time adelanta la OC
/* UX-1130 (hallazgos de fechas y cantidades del 30-nov, para la interfaz):
   - Exportación (lead time > 0): se compra por embarque, así que el estado mes a mes confunde (un 0 en un mes sin embarque no es error).
     Se compara el TOTAL de los meses de captura: tu forecast contra el pedido sugerido (y el sell in de 12 meses llevado a esos meses).
     Mes a mes solo se marcan los estados que piden acción ese mes: exceso, espera y tarde.
   - Fechas: el forecast es por mes de FACTURA; la orden llega después. Si el motor manda ocLimite / mesFactura / llegaLimite en la fila, se usan;
     si no, el cálculo de antes (factura a mitad de mes + tramos del lead time), rotulado como estimado. */
const r92Expo = p => { const r = r92(p); return !!r && r.lt > 0; };
const r92SugMes = f => f.sugeridoFacturaPz != null ? +f.sugeridoFacturaPz || 0 : (f.sugeridoPz || 0);      // 0911
function r92EstadoVis(p, m) { const e = r92Estado(p, m); return r92Expo(p) && e && !['exceso', 'espera', 'tarde', 'sinForecast'].includes(e) ? null : e; }
function r92Total(p) {
  const r = r92(p); if (!r) return null;
  const ms = r92Ms().filter(m => r92Calc(r92Mes(p, m)) && !sinFcst(p, m)); if (!ms.length) return null;      // 0.9.16: el mes en curso también (tu forecast oficial); sin los meses sin forecast todavía
  const sug = ms.reduce((a, m) => { const f = r92Mes(p, m); return a + r92SugMes(f) + (f.enCurso ? +f.yaCompradoPz || 0 : 0); }, 0), kam = ms.reduce((a, m) => a + kamPz(p, m), 0), si = (p.s12 || 0) / 12 * ms.length;
  const tol = Math.max((r.pzPorCaja || 1) * ms.length, sug * 0.1);
  const e = !(sug > 0) ? (kam > 0.5 ? 'exceso' : 'sinPedido') : kam > sug + tol ? 'recortado' : kam < sug - tol ? 'corto' : 'coincide';
  return { ms, sug, kam, si, e, cj: pz => fN(pz / (r.pzPorCaja || 1)) };
}
const R92T = { sinRef: 'sin referencia de venta (producto nuevo)', recortado: 'tu forecast arriba del sugerido', corto: 'tu forecast abajo del sugerido', coincide: 'coincide con el sugerido', exceso: 'con este inventario no hace falta pedir', sinPedido: 'sin pedido' };
function r92TotalTxt(p) {
  const t = r92Total(p); if (!t) return '';
  const dif = t.sug > 0 ? t.kam / t.sug - 1 : null;
  return `En exportación se compra por embarque: compara el total de ${rango(t.ms)}, no mes a mes. Tu forecast ${t.cj(t.kam)} cajas · pedido sugerido ${t.cj(t.sug)} cajas${dif != null ? ' (' + (Math.round(dif * 100) === 0 ? 'igual' : 'tu forecast ' + fP(dif) + ' contra el sugerido') + ')' : ''}${t.si > 0 ? ' · lo facturado en 12 meses equivale a ' + t.cj(t.si) + ' cajas en esos meses' : ''}.`;
}
function r92Fechas(r, x, m) {      // {oc, mesFac, fac, llega, mesLlega, motor} o null si no hay lead time
  if (!(r.lt > 0)) return null;      // entrega local (Costa Rica): sin fechas de orden, aunque el motor las mande
  if (x && (x.ocLimite || x.mesFactura || x.llegaLimite)) {
    const mf = x.mesFactura || m;
    return { motor: true, oc: x.ocLimite || null, mesFac: mf, fac: x.facturaLimite || null, llega: x.llegaLimite || null, mesLlega: x.llegaLimite ? String(x.llegaLimite).slice(0, 7) : null };
  }
  if (!(r.lt > 0)) return null;
  const t = r.ltTramos || {}, tramos = [t.pedidoFactura, t.facturaEmbarque, t.transito].every(v => v != null), fac15 = m + '-15';
  const llega = tramos ? r92Dia(fac15, t.facturaEmbarque + t.transito) : r92Dia(fac15, r.lt);
  return { motor: false, tramos, oc: tramos ? r92Dia(fac15, -t.pedidoFactura) : null, mesFac: m, fac: fac15, sale: tramos ? r92Dia(fac15, t.facturaEmbarque) : null, llega, mesLlega: llega.slice(0, 7) };
}
function r92FechasTxt(r, x, m, prueba) {
  const f = r92Fechas(r, x, m); if (!f) return '';
  const lleg = f.llega ? `llega en ${ml(f.mesLlega)} (~${fFecha(f.llega)})` : '';
  return `Se factura en ${ml(f.mesFac)}${f.fac ? ' (~' + fFecha(f.fac) + ')' : ''}${f.oc ? ' · crear la OC a más tardar ~' + fFecha(f.oc) : ''}${f.sale ? ' · sale ~' + fFecha(f.sale) : ''}${lleg ? ' · ' + lleg : ''}${f.mesLlega && f.mesLlega !== f.mesFac ? ' (otro mes)' : ''}`
    + (f.motor ? '' : ` (estimado: factura a mitad de mes${f.tramos ? '' : ', con el lead time total de ' + fN(r.lt) + ' días'}${prueba || ''})`);
}
function r92Texto(p, m, conKam) {
  const r = r92(p), f = r92Mes(p, m); if (!f || !r92Calc(f)) return '';
  const obj = r92Obj(r), dec = r92DecTxt(p, m);
  let t;
  if (f.tarde === true ? f.faltaTardePz > 0 : f.estado === 'tarde') t = `En ${ml(m)} la orden ya no llega a tiempo${f.ocLimite ? ' (la OC tenía que crearse a más tardar el ' + fFecha(f.ocLimite) + ')' : ''}: lo que falta pasa al mes siguiente.`;
  else if (f.decision === 'esperar' && f.faltaPz > 0) t = `En ${ml(m)} tu inventario alcanza para ${diasTxt(f.alcanzaDias)} y el objetivo es ${obj}: te faltan ${diasTxt(f.faltaDias)}, pero este mes no se pide${dec ? ' (' + dec + ')' : ''}. Lo que falta se junta con el próximo pedido.`;
  else if (f.alcanzaDias == null) t = `En ${ml(m)} no hay venta reciente para medir días; con el inventario que tiene, no hace falta pedir.`;
  else if (!(f.faltaPz > 0) && !(f.completaPz > 0)) t = `En ${ml(m)} tu inventario alcanza para ${diasTxt(f.alcanzaDias)}; el objetivo es ${obj}, así que te sobran ${diasTxt(Math.max(0, f.alcanzaDias - r.objetivoDias))}: no hace falta pedir.`;
  else t = `En ${ml(m)} tu inventario alcanza para ${diasTxt(f.alcanzaDias)}; el objetivo es ${obj}, así que te faltan ${diasTxt(f.faltaDias)} = ${fN(f.sugeridoCajas)} ${f.sugeridoCajas === 1 ? 'caja' : 'cajas'}.`
    + (f.completaPz > 0 ? ` Incluye ${r92Cj(f.completaPz, r)} cajas para llenar el contenedor${dec ? ' (' + dec + ')' : ''}.` : '');
  if (f.tarde && f.faltaTardePz > 0) t = t.replace(': lo que falta pasa al mes siguiente.', `: faltan ${r92Cj(f.faltaTardePz, r)} cajas (${fN(f.faltaTardePz)} pz), que pasan al mes siguiente.`);
  if (conKam) {
    const k = kamPz(p, m), e = r92Estado(p, m), kc = k / (r.pzPorCaja || 1), tu = f.enCurso ? `Tu forecast oficial de ${ml(m)} (no se captura) es de` : 'Tú pusiste';      // 0.9.16
    if (e === 'sinForecast') return t + ` Todavía no hay forecast tuyo para ${ml(m)} (no hay formulario de ese mes y no lo capturaste): no se compara.`;      // 0.9.16 (K)
    if (r92Expo(p) && !['exceso', 'espera', 'tarde'].includes(e)) return t + ` ${tu} ${k83Cant(kc)} ${Math.round(kc) === 1 ? 'caja' : 'cajas'}. ` + r92TotalTxt(p);      // UX-1130: en exportación, el total
    const sc = (r92SugMes(f) + (f.enCurso ? +f.yaCompradoPz || 0 : 0)) / (r.pzPorCaja || 1);      // 0911: lo sugerido que se factura en el mes (0.9.16: + lo ya comprado en el mes en curso)
    t += ` ${tu} ${k83Cant(kc)} ${Math.round(kc) === 1 ? 'caja' : 'cajas'}` + (e === 'sinRef' ? ': producto nuevo sin venta de referencia; el pedido se calcula cuando BI le registre un análogo o un volumen de lanzamiento.' : e === 'exceso' ? ': con este inventario conviene no pedir ese mes.' : e === 'recortado' ? `: ${fN(kc - sc)} más de lo sugerido${f.sugeridoFacturaPz != null && f.mesFactura !== m ? ' para facturar en ' + ml(m) : ''}.` : e === 'corto' ? `: ${fN(sc - kc)} menos de lo sugerido (riesgo de quedar bajo el objetivo).` : e === 'espera' ? (kc > 0.5 ? ': ese mes el distribuidor no pediría; revisa si va en el pedido siguiente.' : ', igual que el plan.') : '.');
  }
  return t;
}
/* resumen en la fila del producto (Capturar) */
function r92Resumen(p) {
  const r = r92(p);
  if (!r) return p.restriccion && PR92 && !p.restriccion.aplica ? `<span class="pill" title="${esc(p.restriccion.motivo || '')}">sin restricción</span>` : '';
  const MS = r92Ms().filter(m => r92Calc(r92Mes(p, m)) && !sinFcst(p, m));      // 0.9.16: el mes en curso también tiene pedido sugerido; sin los meses sin forecast todavía
  const sug = MS.reduce((a, m) => a + ((r92Mes(p, m) || {}).sugeridoCajas || 0), 0), k = kamPzM(p, MS) / (r.pzPorCaja || 1);
  const ex = MS.filter(m => r92Estado(p, m) === 'exceso').length, rc = MS.filter(m => r92Estado(p, m) === 'recortado').length, es = MS.filter(m => r92Estado(p, m) === 'espera').length;
  const ta = MS.filter(m => r92Estado(p, m) === 'tarde'), taTxt = ta.length ? 'La OC para que llegue en ' + ta.map(m => ml(m)).join(', ') + ' ya tenía que estar hecha (' + ta.map(m => fFecha((r92Mes(p, m) || {}).ocLimite || '')).join(', ') + '): lo que falta pasa al mes siguiente.' : '';      // 0911: "tarde" visible en la grilla
  return `<span class="r92-res" data-r92res="${esc(p.id)}">Pedido sugerido <b>${fN(sug)}</b> cajas · tú ${k83Cant(k)}${ex ? ` · ${pill('bad', ex + (ex === 1 ? ' mes' : ' meses') + ' exceso: no pedir')}` : ''}${r92Expo(p) ? (() => { const t = r92Total(p); return t && t.e !== 'coincide' && R92E[t.e] ? ` · <span title="${esc(r92TotalTxt(p))}">${pill(R92E[t.e][0], 'en el total, ' + R92T[t.e])}</span>` : ''; })() : rc ? ` · ${pill('warn', rc + (rc === 1 ? ' mes recortado' : ' meses recortados'))}` : ''}${es ? ` · ${pill('acc', es + (es === 1 ? ' mes' : ' meses') + ' sin pedido (junta carga)')}` : ''}${ta.length ? ` · <span title="${esc(taTxt)}">${pill('bad', '⚠ ' + ta.map(m => ml(m)).join(', ') + ' tarde: la OC ya no llega')}</span>` : ''}</span>`;
}
/* PF-0911 (2.ª vuelta): r92Resumen ya no se pinta en la grilla de la 094, así que su píldora "tarde" no se veía. La misma píldora va en la
   línea de cada producto de Capturar (app_2 › fila de la grilla). "Tarde" no depende de lo que escribe el KAM: no hace falta refrescarla. */
function r92TardeTxt(p) {      // UX-1201b: el porqué de la "OC tarde", para el indicador de avisos y sus explicaciones
  if (!r92(p)) return '';
  const ta = r92Ms().filter(m => r92Estado(p, m) === 'tarde'); if (!ta.length) return '';      // 0.9.16: el mes en curso también
  return 'OC tarde en ' + ta.map(m => ml(m)).join(', ') + ': la orden para que llegue en ese mes ya tenía que estar hecha (' + ta.map(m => fFecha((r92Mes(p, m) || {}).ocLimite || '')).join(', ') + '); lo que falta pasa al mes siguiente.';
}
function r92Refrescar(p) {
  if (!r92(p)) return;
  const raices = [GEL.get(p.id), S.abierto === p.id ? $('#det') : null].filter(Boolean);      // 094: solo el bloque del producto y el detalle
  raices.forEach(raiz => {
    raiz.querySelectorAll('[data-r92h]').forEach(el => { const m = el.dataset.m, f = r92Mes(p, m), e = r92EstadoVis(p, m), c = p.cap.find(x => x.cod === p.principal) || p.cap[0], u = (c && c.pzPorU) || 1;
      el.className = 'r92-h e-' + e;
      if (el.hasAttribute('data-corto')) { el.innerHTML = typeof k94SugTxt === 'function' ? k94SugTxt(f.sugeridoPz / u, e) : 'sug. ' + fN1(f.sugeridoPz / u); return; }      // 094: pista de una línea en la grilla (el porqué va en el tooltip)
      el.title = r92Texto(p, m, true); el.textContent = 'sug. ' + fN1(f.sugeridoPz / u) + (e ? ' · ' + r92Lbl(e) : ''); });
    raiz.querySelectorAll('[data-r92res]').forEach(el => { const w = document.createElement('span'); w.innerHTML = r92Resumen(p); el.replaceWith(w.firstElementChild); });
  });
  const sec = $('#r92-sec'); if (sec && S.abierto === p.id) sec.outerHTML = r92Html(p);
}
/* ---------- detalle: inventario reportado + órdenes en tránsito + pedidos + lo que ya llegó, y el total que cuenta ---------- */
const r92Est = o => o.recibida === 'NO' ? 'no recibida' : o.recibida === 'PARCIAL' ? `recibida en parte (${fN(o.cajasRecibidas || 0)} cajas)` : o.recibida === 'SI' ? 'recibida' : 'sin validar';
const r92Origen = o => o.origen === 'MELISSA' ? pill('good', 'Melissa') : pill('warn', 'por confirmar');      // 9-dic: sin "simulado": factura real de Softland que Melissa todavía no marca (llegada estimada por fechas)
const r92Corto = n => { const t = String(n || ''); return /^\d{9,}$/.test(t) ? t.slice(-4) : t; };      // factura de Softland 00100001090000000994 → 0994 (la completa va en el title)
const r92Num = o => (o.tipo === 'PEDIDO' ? 'Pedido ' : 'Factura ') + r92Corto(o.orden);
function r92Transito(p) {
  const tr = (p.transito && p.transito.ordenes) || [], pg = (progDe(p) || {}).ordenes || [], rc = p.ordenesRecibidas || [];
  if (!tr.length && !pg.length && !rc.length) return '';
  const ip = invPartes(p) || { dist: 0, tr: 0, tot: 0 }, cu = o => o.cajasProducto != null ? o.cajasProducto : o.cajas;
  const fila = (o, cajas, extra) => `<tr><td class="l" title="${esc(o.orden)}">${esc(r92Num(o))}</td><td class="l">${esc(fFecha(o.tipo === 'PEDIDO' ? o.fechaPedido : o.fechaFactura))}</td><td><b>${fN(cajas)}</b><small class="muted" style="display:block">de ${fN(o.cajasOrden)} de la orden</small></td><td>${o.pz != null ? '<b>' + fN(o.pz) + '</b>' : '—'}</td><td class="l">~${esc(fFecha(o.fechaLlegada))}</td><td class="l" style="white-space:normal">${extra}</td></tr>`;      // 2-dic (D): + piezas
  const cab = (t, c4) => `<thead><tr><th class="l">${t}</th><th class="l">Fecha</th><th>Cajas de este producto</th><th>Piezas</th><th class="l">Llegada estimada</th><th class="l">${c4}</th></tr></thead>`;
  const corte = (tr[0] || rc[0] || {}).fechaCorte;
  return `<div class="r92-tr">
    <p class="prosa"><b>Inventario que cuenta: ${fN(ip.dist)} pz reportadas</b> al ${esc(fotoInv(p.clase) ? fInv(p.clase, p.inv && p.inv.fecha) : fFecha(corte && p.inv && corte !== p.inv.fecha ? corte : p.inv && p.inv.fecha))}${ip.tr ? ` <b>+ ${fN(ip.tr)} pz en tránsito = ${fN(ip.tot)} pz</b>` : ''}.${pg.length ? ` Los pedidos sin factura (${fN(pg.reduce((a, o) => a + (+o.pz || 0), 0))} pz) no suman días: el pedido sugerido los cuenta en el mes en que llegan.` : ''}</p>
    ${tr.length ? `<div class="tw" role="region" tabindex="0" aria-label="Órdenes en tránsito"><table class="tbl r92-ot"><caption>En tránsito: facturadas que no habían llegado cuando ${esc(quienLlama(p.clase))} tomó la foto del inventario (suman)</caption>${cab('Orden', 'Estado y quién lo dice')}<tbody>${tr.map(o => fila(o, o.cajas, `${esc(r92Est(o))} ${r92Origen(o)}${o.recibida === 'PARCIAL' ? '<small class="muted" style="display:block">cuentan las cajas pendientes</small>' : ''}`)).join('')}</tbody></table></div>` : ''}
    ${pg.length ? `<div class="tw" role="region" tabindex="0" aria-label="Pedidos sin factura"><table class="tbl r92-ot"><caption>Pedidos ya hechos, todavía sin factura (no suman días)</caption>${cab('Pedido', 'Estado')}<tbody>${pg.map(o => fila(o, cu(o), 'pedido hecho, sin factura')).join('')}</tbody></table></div>` : ''}
    ${rc.length ? `<details class="mas-info"><summary>${rc.length} ${rc.length === 1 ? 'factura ya llegó' : 'facturas ya llegaron'} antes del corte: ya están en el inventario reportado, no se suman</summary><div class="tw" role="region" tabindex="0" aria-label="Órdenes ya recibidas"><table class="tbl r92-ot">${cab('Orden', 'Estado y quién lo dice')}<tbody>${rc.map(o => fila(o, cu(o), `${esc(r92Est(o))}${o.fechaRecepcion ? ' el ' + esc(fFecha(o.fechaRecepcion)) : ''} ${r92Origen(o)}`)).join('')}</tbody></table></div></details>` : ''}
    ${BI_DET(`<p class="tec">${esc((TV92 && TV92.regla) || '')} Archivo: ${esc((TV92 && TV92.archivo) || '')} (${esc((TV92 && TV92.modificado) || '')})${TV92 && TV92.enConstruccion ? ' · el libro dice "en construcción"' : ''}.</p>`)}
  </div>`;
}
/* ---------- detalle: cálculo y amortización mes a mes ---------- */
function r92Grafico(r) {
  const ms = r.meses.filter(r92Calc); if (!ms.length) return '';      // 0.9.16: el mes en curso también
  const W = 560, H = 150, iz = 34, dr = 8, top = 10, bot = 24, mx = Math.max(r.objetivoDias * 1.25, ...ms.map(f => Math.max(f.alcanzaDias || 0, f.diasFinal || 0)), 10);
  const y = v => top + (H - top - bot) * (1 - Math.min(v, mx) / mx), bw = (W - iz - dr) / ms.length;
  let g = `<line x1="${iz}" x2="${W - dr}" y1="${y(r.objetivoDias)}" y2="${y(r.objetivoDias)}" class="r92-gobj"/><text x="${W - dr}" y="${y(r.objetivoDias) - 4}" text-anchor="end" class="r92-gt">objetivo ${fN(r.objetivoDias)} días</text>`;
  [0, Math.round(mx / 2)].forEach(v => { g += `<text x="${iz - 4}" y="${y(v) + 4}" text-anchor="end" class="r92-gt">${fN(v)}</text>`; });
  ms.forEach((f, i) => { const x = iz + i * bw, a = Math.max(0, f.alcanzaDias || 0), fi = Math.max(0, f.diasFinal || 0);      // 0911: un mes tarde puede quedar en negativo: la barra va en 0
    g += `<rect x="${(x + bw * 0.18).toFixed(1)}" y="${y(fi).toFixed(1)}" width="${(bw * 0.64).toFixed(1)}" height="${(y(0) - y(fi)).toFixed(1)}" class="r92-gfin"><title>${esc(ml(f.mes))}: con el sugerido, ${diasTxt(fi)}</title></rect>`
      + `<rect x="${(x + bw * 0.18).toFixed(1)}" y="${y(a).toFixed(1)}" width="${(bw * 0.64).toFixed(1)}" height="${(y(0) - y(a)).toFixed(1)}" class="r92-galc ${f.faltaPz > 0 ? '' : 'sobra'}"><title>${esc(ml(f.mes))}: sin comprar alcanza para ${diasTxt(a)}</title></rect>`
      + `<text x="${(x + bw / 2).toFixed(1)}" y="${H - 8}" text-anchor="middle" class="r92-gt">${esc(ml(f.mes))}</text>`; });
  return `<figure class="r92-g"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Días de inventario por mes: lo que alcanza sin comprar y con el pedido sugerido, contra el objetivo de ${fN(r.objetivoDias)} días">${g}</svg>
    <figcaption class="small muted"><span class="r92-k alc"></span> alcanza sin comprar · <span class="r92-k fin"></span> con el pedido sugerido · línea = objetivo</figcaption></figure>`;
}
function r92Html(p) {
  const r = r92(p);
  if (!r) return p.restriccion && PR92 ? `<section class="panel r92" id="r92-sec"><div class="panel-h"><h2>Cálculo del pedido sugerido</h2>${r92Prueba()}</div><p class="prosa">${ocSinInvP(p) ? esc(ocMayus(ocMotivo(p))) + '.'      // 0.9.17: sin inventario (Costa Rica), el mismo mensaje en las tres webs
    : /lanzamiento\?/i.test(p.restriccion.motivo || '') ? 'Producto nuevo sin venta ni inventario: no hay pedido sugerido. Cuando BI registre un análogo o un volumen de lanzamiento, el pedido se calcula.' : /apagada en cadenas/i.test(p.restriccion.motivo || '') ? 'En las cadenas el pedido sugerido está apagado por ahora: se activa cuando el KAM lo decida con BI.' : (p.restriccion.motivo ? 'Todavía no hay pedido sugerido para ' + esc(p.clase) + '. ' + esc(ocMayus(String(p.restriccion.motivo).replace(/[.\s]+$/, ''))) + '.' : 'Sin pedido sugerido: no aplica.')}${ocSinInvP(p) ? '' : ' Tu forecast no se compara contra el inventario.'}</p></section>` : '';
  // 0.9.16: el mes en curso tiene su pedido como los demás (nc = datos anteriores, donde el mes en curso venía sin pedido)
  const ms = r.meses, m1 = r92Ms().find(m => r92Calc(r92Mes(p, m))), cont = ((PR92.porClase || {})[p.clase] || {}).contenedorMes, cajaTxt = 'cajas de ' + fN(r.pzPorCaja) + ' pz', nc = f => !r92Calc(f);
  const tie92 = !ocExpo(p.clase) && esTiendas(p.clase), tie92C = tie92 && cediSuma(p.clase);      // 0.9.17: cadena · 0.9.18: tie92C = su CEDI suma (dato)
  const th = ms.map(f => `<th scope="col"${f.enCurso ? ' class="r92-cur"' : ''}>${esc(ml(f.mes))}${f.enCurso ? '<small>en curso</small>' : ''}</th>`).join('');
  /* 4-dic (usuario: "agrega el cálculo y la interpretación cuando toque cada línea"): x = {t: qué significa, c: (f, i) => cálculo del mes};
     tocar la fila abre debajo una fila con el cálculo de cada mes y, a la izquierda, qué significa (app_3 › r92Tog) */
  const fila = (lb, fn, cls, tit, x) => `<tr class="${[cls, x ? 'r92-x' : ''].filter(Boolean).join(' ')}"${x ? ' tabindex="0" aria-expanded="false"' : ''}><th scope="row" class="l"${tit ? ` title="${esc(tit)}"` : ''}>${lb}</th>${ms.map(f => `<td${f.enCurso ? ' class="r92-cur"' : ''}>${fn(f)}</td>`).join('')}</tr>`
    + (x ? `<tr class="r92-xr" hidden><td colspan="${ms.length + 1}"><div class="r92-xi"><b>Qué significa:</b> ${x.t}</div></td></tr>`
      + `<tr class="r92-xr" hidden><th scope="row" class="l">Cálculo</th>${ms.map((f, i) => `<td${f.enCurso ? ' class="r92-cur"' : ''}>${nc(f) && !x.siempre ? '' : x.c(f, i)}</td>`).join('')}</tr>` : '');
  /* 7-dic (QA): negativos con el signo menos tipográfico y entre paréntesis cuando se restan (antes «44 − -7 = 52» y «-7 ÷ 1,8 por día = 0 días») */
  const cjx = v => r92Cj(v || 0, r).replace(/^-/, '−'), cjp = v => (v || 0) < -0.5 * (r.pzPorCaja || 1) ? '(' + cjx(v) + ')' : cjx(v), vdc = (r.ventaDiariaPz || 0) / (r.pzPorCaja || 1);
  const llegaL = l => l.tipo === 'facturado' ? 'Facturado por Brinova en ' + ml(l.mesCompra || '') + ' (después del corte): ' + fN(l.pz) + ' pz'      // 0.9.16: Costa Rica
    : (l.tipo === 'pedido' ? 'Pedido ' : 'Factura ') + r92Corto(l.orden) + ': ' + fN(l.pz) + ' pz, llega ~' + fFecha(l.fecha) + (l.mesCompra && l.mesCompra === MC ? ' (comprado en ' + ml(MC) + ')' : '');
  const llegaT = f => f.llegaPz > 0 ? `<span title="${esc(f.llega.map(llegaL).join(' · '))}">+${r92Cj(f.llegaPz, r)}</span>` : '0';
  const ya = ms.some(f => f.enCurso && f.yaCompradoPz > 0);
  const est = f => { const e = r92EstadoVis(p, f.mes); return e ? pill(R92E[e][0], R92E[e][1]) : r92Expo(p) ? '<small class="muted">ver el total</small>' : '—'; };      // UX-1130: en exportación, el estado va en el total
  const enCamino = ms.some(f => f.enCaminoPz > 0);
  const contF = f => { const c = cont && cont.porMes && cont.porMes[f.mes]; return !c || !c.contenedores ? '—' : `<span title="${esc(fN1(c.m3) + ' m³ de todos los sugeridos de ' + p.clase + ' en ' + ml(f.mes) + '; ' + (c.combinacion ? 'combinación elegida ' + c.combinacion + ' (la misma de la orden del país)' : cont.tipo + ' útil ' + fN1(cont.m3Util) + ' m³'))}">${c.combinacion ? esc(c.combinacion) : c.contenedores + ' × ' + esc(cont.tipo)}<small style="display:block">último al ${nf.format(c.llenadoUltimo * 100)} %</small></span>`; };
  const tramos = r.ltTramos && r.lt > 0 ? ` (${fN(r.ltTramos.pedidoFactura)} pedido→factura + ${fN(r.ltTramos.facturaEmbarque)} factura→embarque + ${fN(r.ltTramos.transito)} de viaje)` : '';
  return `<section class="panel r92" id="r92-sec" aria-labelledby="r92-t"><div class="panel-h"><h2 id="r92-t">¿Cuánto conviene pedir? Cálculo mes a mes</h2>${r92Prueba()}<span class="nota">en ${esc(cajaTxt)} · es una sugerencia: no bloquea tu captura</span></div>
    ${m1 ? `<p class="r92-lead">${esc(r92Texto(p, m1, true))}</p>` : ''}
    ${r92Expo(p) && r92Total(p) ? (() => { const t = r92Total(p); return `<p class="aviso info ux-tot" data-r92tot5="${esc(p.id)}"><b>Total ${esc(rango(t.ms))}:</b> tu forecast ${t.cj(t.kam)} cajas · pedido sugerido ${t.cj(t.sug)} cajas${t.si > 0 ? ' · facturado de 12 meses llevado a estos meses ' + t.cj(t.si) + ' cajas' : ''} · ${pill(R92E[t.e][0], R92T[t.e])}<br><span class="small">En exportación se compra por embarque: compara el total. Un mes en 0 entre embarques no es un error.</span></p>`; })() : ''}
    <div class="r92-par">
      <span><small>Venta diaria</small><b>${fN1(r.ventaDiariaPz)} pz</b><small>${r.ventaDiariaFuente ? esc(r.ventaDiariaFuente.texto || 'venta diaria del estimado de lanzamiento') : r.ventana ? esc(rango(r.ventana.meses)) : ''}</small></span>
      <span><small>Días objetivo</small><b>${fN(r.doh)}</b><small>${r.dohFuente === 'producto' ? 'de este producto' + (r.dohMotivo ? ': ' + esc(r.dohMotivo) : '') : 'de ' + esc(p.clase)}</small></span>
      ${r.lt > 0 ? `<span><small>Lead time (tránsito)</small><b>${fN(r.lt)} días</b><small>${esc(tramos.replace(/^ \(|\)$/g, ''))}</small></span>` : `<span><small>Entrega</small><b>local</b><small>sin tránsito ni contenedor: cada mes se pide lo que falta</small></span>`}
      <span><small>Objetivo</small><b>${fN(r.objetivoDias)} días</b><small>= ${(x => x + (x === '1' ? ' caja' : ' cajas'))(r92Cj(r.ventaDiariaPz * r.objetivoDias, r))}</small></span>
    </div>
    ${tie92 ? `<p class="small muted r92-tiendas">${esc(ocTiendasTxt([p.clase]))}</p>` : ''}
    ${r92Modo(p)}
    ${r92Grafico(r)}
    <div class="tw r92-tw" role="region" tabindex="0" aria-label="Amortización mes a mes"><table class="tbl r92-t"><thead><tr><th class="l" scope="col">En ${esc(cajaTxt)}</th>${th}</tr></thead><tbody>
      ${fila('Inventario inicial', f => r92Cj(f.inicialPz, r), '', '', { siempre: true, t: 'Lo que tiene el día 1 del mes. El primer mes sale de su último reporte de inventario; los demás, del inventario final del mes anterior.',
        c: (f, i) => i === 0 ? `${tie92C ? 'tiendas + CEDI, foto del' : tie92 ? 'foto de las tiendas del' : fotoInv(p.clase) && r.fechaCorte !== fechaInv(p.clase) ? 'foto real del' : 'reporte del'} ${esc(fFecha(r.fechaCorte || ''))}` : `= final de ${esc(ml(ms[i - 1].mes))}` })}
      ${fila(r.lt > 0 ? '+ Llega (tránsito y pedidos)' : '+ Llega (facturado después del corte)', llegaT, '', '', { siempre: true, t: 'Mercadería ya comprada (facturas en camino o pedidos hechos) que llega ese mes: se suma al inventario.',
        c: f => f.llegaPz > 0 ? esc(f.llega.map(llegaL).join(' · ')) : 'no llega nada' })}
      ${ya ? fila(`De eso, ya facturado o pedido en ${esc(ml(MC))}`, f => f.enCurso && f.yaCompradoPz > 0 ? r92Cj(f.yaCompradoPz, r) : '', '', 'Lo que ya se facturó o pidió este mes. Está dentro de «Llega» (o de «Ya viene en camino» si llega después): se cuenta una sola vez y se descuenta del pedido.') : ''}
      ${fila('− Venta proyectada', f => { const v = r92Cj(f.ventaPz, r); return `<span title="${esc(f.ventaFuente)}">${v === '0' || v === '—' ? v : '−' + v}</span>`; }, '', '', { siempre: true,
        t: 'Lo que se espera que venda en el mes (pronóstico estimado): el promedio de su venta real de 3, 6 y 12 meses × el índice de temporada de ese mes. Se resta porque sale de su inventario.',
        c: f => `${fN(f.ventaPz)} pz ÷ ${fN(r.pzPorCaja)} = ${cjx(f.ventaPz)} cajas` })}
      ${fila('= Queda al cierre', f => `<b>${r92Cj(f.proyectadoPz, r).replace(/^-/, '−')}</b>${f.quiebre ? (nc(f) ? '<small class="down" style="display:block">se acaba antes</small>' : '<small class="warn" style="display:block">sin pedir no alcanza el mes</small>') : ''}`, 'r92-sub', 'Antes del pedido del mes. Si es negativo, la venta del mes pasa lo que hay y el pedido de ese mes tiene que cubrirla.',
        { siempre: true, t: 'Lo que le quedaría al cierre del mes si no le mandamos nada: inicial + llega − venta.', c: f => `${cjx(f.inicialPz)} + ${cjx(f.llegaPz)} − ${cjx(f.ventaPz)} = <b>${cjx(f.proyectadoPz)}</b>` })}
      ${enCamino ? fila('Ya viene en camino (llega después)', f => f.enCaminoPz > 0 ? r92Cj(f.enCaminoPz, r) : '0', '', 'Ya está comprado: no se vuelve a pedir.',
        { siempre: true, t: 'Ya está comprado y llega después de ese mes: se resta del pedido para no pedirlo dos veces.', c: f => f.enCaminoPz > 0 ? cjx(f.enCaminoPz) + ' cajas ya compradas' : '—' }) : ''}
      ${fila('Alcanza para', f => nc(f) ? '' : f.alcanzaDias == null ? '—' : diasTxt(f.alcanzaDias), '', '', { t: `Cuántos días de venta cubre lo que le queda. Venta diaria: ${fN1(vdc)} cajas (${fN1(r.ventaDiariaPz)} pz).`,
        c: f => f.alcanzaDias == null ? '—' : (f.proyectadoPz || 0) + (f.enCaminoPz || 0) < 0 ? `${cjx((f.proyectadoPz || 0) + (f.enCaminoPz || 0))} → no queda nada = ${esc(diasTxt(0))}` : `${cjx((f.proyectadoPz || 0) + (f.enCaminoPz || 0))} ÷ ${fN1(vdc)} por día = ${esc(diasTxt(f.alcanzaDias))}` })}
      ${fila('Objetivo', f => nc(f) ? '' : diasTxt(f.objetivoDias), '', r.lt > 0 ? r92Obj(r) : 'días objetivo', { t: 'Lo que debería tener al cierre: los días objetivo × su venta diaria (solo pasa los días a cajas).',
        c: f => `${fN(f.objetivoDias)} días × ${fN1(vdc)} por día = ${cjx(f.objetivoPz)} cajas` })}
      ${fila('Falta', f => nc(f) ? '' : f.faltaPz > 0 ? r92Cj(f.faltaPz, r) + `<small style="display:block">${diasTxt(f.faltaDias)}</small>` : f.faltaTardePz > 0 ? `<span class="down" title="La OC para que llegue en ${esc(ml(f.mes))} tenía que crearse a más tardar el ${esc(fFecha(f.ocLimite || ''))}: no se sugiere; lo que falta pasa al mes siguiente.">${r92Cj(f.faltaTardePz, r)}</span><small style="display:block">tarde</small>` : '0', '', '',
        { t: 'Lo que le hace falta para llegar al objetivo: objetivo − queda (− lo que ya viene en camino). Si da negativo, no le falta nada.',
          c: f => `${cjx(f.objetivoPz)} − ${cjp(f.proyectadoPz)}${f.enCaminoPz > 0 ? ' − ' + cjx(f.enCaminoPz) : ''} = ${f.faltaPz > 0 ? '<b>' + cjx(f.faltaPz) + '</b>' : f.faltaTardePz > 0 ? cjx(f.faltaTardePz) + ' (la OC ya no llega)' : '0'}` })}
      ${ms.some(f => f.completaPz > 0) ? fila('+ Llenar contenedor', f => nc(f) || !(f.completaPz > 0) ? '' : '+' + r92Cj(f.completaPz, r), '', 'Se suman los mismos días de venta a cada producto hasta llenar el contenedor.',
        { t: `El pedido de todo ${esc(p.clase)} no llenaba el contenedor al mínimo: se reparten los mismos días de venta entre sus productos.`,
          c: f => f.completaPz > 0 ? `+${cjx(f.completaPz)} cajas para llenar la carga de ${esc(p.clase)}` : '—' }) : ''}
      ${fila('Pedido sugerido' + (PR92 && PR92.ficticio ? ' <span class="pill warn" title="Días objetivo, lead time y contenedor todavía son de prueba">prueba</span>' : ''), f => nc(f) ? '' : `<b>${fN(f.sugeridoCajas)}</b>`, 'r92-sug', 'Lo que falta, redondeado hacia arriba a cajas completas',
        { t: 'Lo que falta (+ el ajuste del país), redondeado hacia arriba a cajas completas: no se mandan cajas partidas.',
          c: f => f.sugeridoCajas > 0 ? `${(((f.faltaPz || 0) + (f.completaPz || 0)) / (r.pzPorCaja || 1)).toLocaleString('es-CR', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} → <b>${fN(f.sugeridoCajas)} cajas</b> (${fN(f.sugeridoPz)} pz)` : '0' })}
      ${r.lt > 0 ? fila('Se factura → llega', f => { if (nc(f)) return ''; const x = r92Fechas(r, f, f.mes); return x && x.mesLlega ? `<span title="${esc(r92FechasTxt(r, f, f.mes))}">${esc(ml(x.mesFac))} → ${x.mesLlega !== x.mesFac ? '<b>' + esc(ml(x.mesLlega)) + '</b>' : esc(ml(x.mesLlega))}</span>` : '—'; }, '', 'Tu forecast es por mes de factura; la mercadería llega después del tránsito. Pasa el mouse por cada mes para ver las fechas.',
        { t: `En qué mes se factura y en cuál llega. Lead time ${fN(r.lt)} días${tramos}.`, c: f => esc(r92FechasTxt(r, f, f.mes) || '—') }) : ''}
      ${r.lt > 0 ? fila('Crear la OC a más tardar', f => nc(f) || !f.ocLimite ? '' : `<span${f.tarde ? ' class="down"' : ''}>${esc(fFecha(f.ocLimite))}</span>${f.tarde ? '<small class="down" style="display:block">ya pasó</small>' : ''}`, '', 'Último día del mes − lead time. Si ya pasó, ese mes queda tarde: no se sugiere y lo que falta pasa al mes siguiente.',
        { t: 'Último día para crear la OC y que llegue dentro del mes: fin de mes − lead time. Si ya pasó, lo que falta pasa al mes siguiente.',
          c: f => f.ocLimite ? `fin de ${esc(ml(f.mes))} − ${fN(r.lt)} días = ${esc(fFecha(f.ocLimite))}` : '—' }) : ''}
      ${ms.some(f => f.sugeridoFacturaPz != null) && ms.some(f => !nc(f) && Math.abs((+f.sugeridoFacturaPz || 0) - (f.sugeridoPz || 0)) > 0.5) ? fila('Sugerido que se factura en el mes', f => nc(f) ? '' : r92Cj(+f.sugeridoFacturaPz || 0, r), '', 'Tu forecast es por mes de factura: el estado compara tu número con esta fila.') : ''}
      ${ms.some(f => f.pasaHorizontePz > 0) ? fila('Llega después del horizonte', f => f.pasaHorizontePz > 0 ? fN(f.pasaHorizontePz) + ' pz' : '', '', 'No cuenta como inventario de ningún mes visible.') : ''}
      ${ms.some(f => f.decision) ? fila('¿' + esc(p.clase) + ' pide este mes?', f => nc(f) || !f.decision ? '' : `<span title="${esc(r92DecTxt(p, f.mes))}">${f.decision === 'esperar' ? pill('acc', 'No: espera') : pill('good', 'Sí')}</span>`, '', 'Si lo que falta no llena el contenedor, el país espera un mes. Pasa el mouse por cada mes para ver por qué.') : ''}
      ${fila('Inventario final (con el sugerido)', f => r92Cj(f.finalPz, r), '', 'Queda + sugerido. Es el inventario inicial del mes siguiente.',
        { siempre: true, t: 'Lo que le queda + el pedido sugerido. Es el inventario inicial del mes siguiente.', c: f => `${cjx(f.proyectadoPz)} + ${fN(f.sugeridoCajas || 0)} = <b>${cjx(f.finalPz)}</b>` })}
      ${fila('Días con el sugerido', f => nc(f) || f.diasFinal == null ? '' : diasTxt(f.diasFinal) + (f.quiebreDohMin ? '<small class="warn" style="display:block">bajo el mínimo</small>' : ''), '', '',
        { t: `Días de venta que cubre al cierre con el pedido. Mínimo ${r.dohMin != null ? fN(r.dohMin) : '—'} · objetivo ${fN(r.objetivoDias)} · máximo ${r.dohMax != null ? fN(r.dohMax) : '—'} días.`,
          c: f => f.diasFinal == null ? '—' : `${cjx((f.finalPz || 0) + (f.enCaminoPz || 0))} ÷ ${fN1(vdc)} por día = ${esc(diasTxt(f.diasFinal))}` })}
      ${cont ? fila('Contenedor (todos los sugeridos de ' + esc(p.clase) + ')', f => nc(f) ? '' : contF(f), '', '',
        { t: `Todos los pedidos sugeridos de ${esc(p.clase)} de ese mes juntos, en la combinación de contenedores que eligió el sistema entre los permitidos.`,
          c: f => { const c = cont && cont.porMes && cont.porMes[f.mes]; return c && c.contenedores ? `${fN1(c.m3)} m³ en ${esc(c.combinacion || '')}; el último va al ${nf.format((c.llenadoUltimo || 0) * 100)} %` : '—'; } }) : ''}
      ${fila('Tu forecast', f => sinFcst(p, f.mes) ? '<small class="muted">sin forecast todavía</small>' : k83Cant(kamPz(p, f.mes) / (r.pzPorCaja || 1)) + (f.enCurso ? '<small class="muted" style="display:block">oficial, no se captura</small>' : ''), 'r92-kam', '',
        { siempre: true, t: 'Lo que capturó el KAM para ese mes. Se compara con el pedido sugerido en la fila Estado.', c: f => sinFcst(p, f.mes) ? 'sin forecast todavía' : `${fN(kamPz(p, f.mes))} pz = ${k83Cant(kamPz(p, f.mes) / (r.pzPorCaja || 1))} cajas` })}
      ${fila('Estado', f => nc(f) ? '<small class="muted">no se captura</small>' : est(f))}
    </tbody></table></div>
    <p class="small muted" style="margin-top:6px">Cada mes: inicial + lo que llega − venta proyectada (pronóstico estimado) = queda. Falta = objetivo − queda${enCamino ? ' − lo que ya viene en camino' : ''}. El pedido sugerido redondea lo que falta a cajas completas, y el inventario final (queda + sugerido) es el inicial del mes siguiente.${ms.some(f => f.enCurso && r92Calc(f) && f.sugeridoPz != null) ? ` ${esc(r92May(ml(MC)))} está en curso: no se captura, pero su pedido se calcula igual que los otros meses; tu forecast oficial de ese mes solo se compara${ya ? ' (contra lo sugerido más lo ya facturado o pedido en el mes)' : ''}.` : ''}${r.lt > 0 ? (r.regla === '0911' ? ` En exportación el pedido de cada mes tiene que llegar dentro del mes: la OC sale unos ${diasTxt(r.lt)} antes, así que se factura antes (fila «Se factura → llega»). El estado compara tu forecast con lo que se factura en cada mes.` : ' En exportación el objetivo suma el lead time: lo que pides hoy llega en ' + diasTxt(r.lt) + '.') : ''}${r.pasaHorizontePz > 0 ? ` ${fN(r.pasaHorizontePz)} pz en camino llegan después de ${ml(MK[MK.length - 1])}: no cuentan en estos meses.` : ''}</p>
    <details class="mas-info"><summary>Leer mes por mes</summary><ul class="r92-ul">${r92Ms().filter(m => r92Calc(r92Mes(p, m))).map(m => `<li>${esc(r92Texto(p, m, true))}</li>`).join('')}</ul></details>
  </section>`;
}
/* 4-dic: tocar una fila del cálculo (tabla mes a mes del detalle y explicación del pedido) abre o cierra la fila de abajo con el cálculo y qué significa */
if (!window.__r92xTog) {
  window.__r92xTog = true;
  const r92Tog = tr => {
    const sig = []; let n = tr.nextElementSibling;
    while (n && (n.classList.contains('r92-xr') || n.classList.contains('oc-x-exp'))) { sig.push(n); n = n.nextElementSibling; }
    if (!sig.length) return;
    const abrir = sig[0].hidden; sig.forEach(s => { s.hidden = !abrir; });
    tr.setAttribute('aria-expanded', String(abrir)); tr.classList.toggle('abierta', abrir);
  };
  document.addEventListener('click', ev => {
    const t = ev.target, tr = t && t.closest ? t.closest('tr.r92-x, tr.oc-x-row') : null;
    if (tr && !t.closest('a, button, select, input, summary')) r92Tog(tr);
  });
  document.addEventListener('keydown', ev => {
    if (ev.key !== 'Enter' && ev.key !== ' ') return;
    const t = ev.target; if (t && t.matches && t.matches('tr.r92-x, tr.oc-x-row')) { ev.preventDefault(); r92Tog(t); }
  });
}
/* cómo compra el país (solo si la clase usa la decisión conjunta: ESPERA_MAX_MESES en los parámetros). 097-LOTE retirado el 9-dic-2026:
   todos compran cada mes; si un datos.json viejo trae modo/lotePz/puntoReorden/intervaloMin, se ignoran */
function r92Modo(p) {
  const pc = r92Pc(p); if (!pc.decisiones || !pc.decisiones.length) return '';
  const meses = pc.decisiones.map(d => `${ml(d.mes)} ${d.accion === 'esperar' ? 'espera' : 'pide'}`).join(' · ');
  const em = pc.esperaMax || 1;
  const t = `Pide cada mes lo que le falta a cada producto para llegar a sus días objetivo. Si eso no llena ${pc.llenadoMin ? 'el ' + nf.format(Math.round(pc.llenadoMin * 100)) + ' % d' : ''}el contenedor más chico permitido, espera hasta ${fN(em)} ${em === 1 ? 'mes' : 'meses'} y lo junta con el pedido siguiente, salvo que esperar lo deje bajo su inventario mínimo.`;
  return `<p class="prosa r92-modo"><b>Cómo pide ${esc(p.clase)}.</b> ${esc(t)} <span class="muted">${esc(meses)}.</span></p>`;
}
/* rediseño 8-dic (pedido de ORDENES): sin el manejador [data-r92ver] ni el cierre de #o10; la orden se abre solo desde la pestaña Órdenes y el cálculo vive en «¿Por qué este pedido?» */

/* app_9_eventos.js · BASE: eventos, guardado y arranque (dueño: agente de base; especificación §1).
   Va AL FINAL de iniciarPortal: registra los oyentes de documento en el mismo orden que antes y arranca la página.
   Guardado explícito (082), avisos de unidades (090), vista()/clics globales, cierre por producto (072), menús UX-1201.
   Rediseño 8-dic: vista('resumen' | 'capturar' | 'ordenes') con los ganchos pintarResumen / pintarCapturar / pintarOrdenes / refrescarCapturar
   de cada área, elegirDist(clase) (el filtro vive solo en la barra), casillas con espacio fino, "Órdenes de exportación" solo para EXPORTACION o BI. */
/* ---------- guardar ---------- */
const cadena = {};      // guardado en orden por línea (una promesa por línea)
let pendientes = 0;
function estado(t, cls) { $('#estado').innerHTML = `<span class="dot ${cls || ''}"></span><span>${esc(t)}</span>`; }
/* 082-MESES · guardado explícito: lo que escribe el KAM queda en `local` (borrador en memoria, nunca en localStorage) hasta que toca Guardar.
   localStorage solo guarda la unidad elegida; un borrador viejo (versiones anteriores guardaban `local`) se ofrece una vez (k82Oferta). */
const K82_VIEJO = (() => { try { const g = JSON.parse(localStorage.getItem(LS) || 'null'); return g && g.local && typeof g.local === 'object' && Object.keys(g.local).length ? g.local : null; } catch (e) { return null; } })();
function guardarLocal() { try { localStorage.setItem(LS, JSON.stringify({ unidad: S.unidad })); } catch (e) { } }
function setKam(id, m, v) {
  if (!editable(m) || k72Cerrado((LINES[id] || {}).p)) return;    // nunca se guarda un mes fuera de la ventana de captura · 072-CIERRE: ni de un producto cerrado
  local[id] = local[id] || { meses: {} }; local[id].meses = local[id].meses || {}; local[id].meses[m] = v;
  if (local[id].quitar) delete local[id].quitar[m];      // 0.10.13: escribir un número deja sin efecto «quitar» de ese mes
  k82Cambio();      // 082-MESES: queda en el borrador; se guarda al tocar Guardar
  const L = LINES[id]; if (L) document.dispatchEvent(new CustomEvent('fcst:captura', { detail: { clase: L.p.clase, cod: L.c.cod, mes: m, id, valor: v } }));      // 070-GRAFICO: contrato común (brief 0.7.0 › regla 4)
}
/* 0.10.13 · un mes sin formulario (MSF, hoy may 27) vuelve a «sin forecast todavía»: sin número tuyo en el borrador y, si ya estaba guardado,
   local.quitar[m] lo borra de lo guardado al tocar Guardar (kamU, capExpl, k82Pend y guardar lo leen). Así «Volver a mi formulario» (fila y
   detalle) no deja un 0 que el KAM no escribió. */
function localLimpio(id) { const l = local[id]; if (!l) return; if (l.meses && !Object.keys(l.meses).length) delete l.meses; if (l.quitar && !Object.keys(l.quitar).length) delete l.quitar; if (!Object.keys(l).length) delete local[id]; }
function quitarKam(id, m) {
  const L = LINES[id]; if (!L || !editable(m) || k72Cerrado(L.p)) return;
  const l = local[id] = local[id] || {}; if (l.meses) delete l.meses[m];
  const r = remote[id]; if (r && r.meses && r.meses[m] != null) { l.quitar = l.quitar || {}; l.quitar[m] = true; } else if (l.quitar) delete l.quitar[m];
  localLimpio(id); k82Cambio();
  document.dispatchEvent(new CustomEvent('fcst:captura', { detail: { clase: L.p.clase, cod: L.c.cod, mes: m, id, valor: kamU(L.c, m) } }));
}
/* «Volver a mi formulario» de una casilla: el número de tu formulario vigente; un mes sin formulario y sin número en él, vacío (quitarKam) */
function kamFormulario(id, m) { const L = LINES[id]; if (!L) return; const v = vig(L.c, m); if (MSF.includes(m) && !(v > 0)) quitarKam(id, m); else setKam(id, m, v || 0); }
function soloVentana(o) { const r = {}; Object.keys(o || {}).forEach(m => { if (MK.includes(m)) r[m] = o[m]; }); return r; }
function unidCuerpo(l, r) { const o = soloVentana(Object.assign({}, r && r.confirmaUnidades, l && l.confirmaUnidades)); return Object.keys(o).length ? { confirmaUnidades: o } : {}; }
function guardar(id) {
  const { p, c } = LINES[id], r = remote[id] || {}, l = local[id] || {};
  const body = { clase: p.clase, cod: c.cod, producto: p.grupo, meses: soloVentana(Object.assign({}, r.meses || {}, l.meses || {})),      // 0.10.13: sin los meses quitados (abajo)
    nota: l.nota != null ? l.nota : (r.nota || ''), por: uid || '', en: new Date().toISOString(), ...k72Cuerpo(l, r), ...unidCuerpo(l, r) };      // 072-CIERRE: listo, listoEn, listoPor · 090-UNIDADES: confirmaUnidades
  if (l.quitar) Object.keys(l.quitar).forEach(m => { if (l.quitar[m]) delete body.meses[m]; });      // 0.10.13: «Volver a mi formulario» en un mes sin formulario
  /* 082-MESES: se pasa al guardado de una vez (remote) y se quita del borrador; si falla, el borrador vuelve (lo escrito después gana) */
  const prevL = local[id], prevR = remote[id];
  remote[id] = body; delete local[id];
  if (!db) { k82GuardarNavegador(); return Promise.resolve(); }
  pendientes++;
  const pr = (cadena[id] || Promise.resolve()).then(() => db.doc(`ciclos/${CID}/lineas/${id}`).set(body));
  cadena[id] = pr.catch(() => { });
  return pr.then(() => { pendientes--; }, e => { pendientes--; local[id] = Object.assign({}, prevL, local[id], { meses: Object.assign({}, prevL && prevL.meses, local[id] && local[id].meses) }); if (remote[id] === body) remote[id] = prevR; throw e; });
}
function sincronizarInputs() {
  document.querySelectorAll('.inp').forEach(el => {
    const L = LINES[el.dataset.line]; if (!L) return;
    const v = kamU(L.c, el.dataset.mes), vac = cxVac(L.p, el.dataset.mes);
    const tx = vac ? '' : fCasilla(v); if (document.activeElement !== el && tx !== el.value) el.value = tx;      // rediseño 8-dic (§3.3): '3 500' con espacio fino · 0.10.13: mes sin forecast todavía = vacío
    el.classList.toggle('ed', editado(L.c, el.dataset.mes));
    el.classList.toggle('k82-sg', k82SinGuardar(L.c, el.dataset.mes));      // 082-MESES: editada y sin guardar
    cxMarcarVac(el, vac); cxDescribir(el);      // 0.10.13 (app_2b): «vacío» y el estado en palabras para el lector de pantalla
  });
}
/* ---------- 082-MESES · guardado explícito (borrador en memoria + barra "N cambios sin guardar · Guardar · Descartar") ----------
   Lo guardado = remote (OneDrive; sin OneDrive, LS_K82G en este navegador). Borrador = local. Un cambio = (código, mes de captura) o un comentario
   cuyo valor en el borrador difiere de lo guardado. El formato de lo que se manda (db.doc(...).set(body)) es el de siempre. */
const LS_K82G = LS + '-guardado';
const K82G = { listo: '', guardando: null, n: 0, oferta: null, ofertaHecha: false };
function k82GuardarNavegador() { try { localStorage.setItem(LS_K82G, JSON.stringify(remote)); } catch (e) { } }
const k82Guardado = (c, m) => { const r = remote[c.id]; return r && r.meses && r.meses[m] != null ? r.meses[m] : (vig(c, m) || 0); };
const k82NotaG = id => (remote[id] && remote[id].nota) || '';
function k82Pend(id) {
  const l = local[id], L = LINES[id]; if (!l || !L) return 0;
  let n = 0; if (l.meses) MK.forEach(m => { if (l.meses[m] != null && l.meses[m] !== k82Guardado(L.c, m)) n++; });
  if (l.quitar) MK.forEach(m => { const r = remote[id]; if (l.quitar[m] && (!l.meses || l.meses[m] == null) && r && r.meses && r.meses[m] != null) n++; });      // 0.10.13: quitar un número guardado cuenta como cambio
  if (l.nota != null && l.nota !== k82NotaG(id)) n++;
  if (l.confirmaUnidades) Object.keys(l.confirmaUnidades).forEach(m => { const g = remote[id] && remote[id].confirmaUnidades && remote[id].confirmaUnidades[m]; if (JSON.stringify(g || null) !== JSON.stringify(l.confirmaUnidades[m])) n++; });      // 090-UNIDADES: una confirmación sin guardar cuenta como cambio
  return n;
}
const k82N = () => Object.keys(local).reduce((a, id) => a + k82Pend(id), 0);
const k82PendProd = p => [...new Set(p.cap.map(c => c.id).concat([p.princ.id]))].reduce((a, id) => a + k82Pend(id), 0);
const k82SinGuardar = (c, m) => { const l = local[c.id], r = remote[c.id]; return !!(l && ((l.meses && l.meses[m] != null && l.meses[m] !== k82Guardado(c, m)) || (l.quitar && l.quitar[m] && r && r.meses && r.meses[m] != null))); };
window.portalSinGuardar = () => k82N();      // portal.js lo consulta antes de cambiar de KAM, ir a "Todos los KAM" o "Dejar de editar"
window.addEventListener('beforeunload', ev => { if (k82N() && !window.portalSalidaConfirmada) { ev.preventDefault(); ev.returnValue = ''; } });
function k82Cambio(sil) {
  const n = k82N();
  if (!sil && !K82G.guardando) { if (n) estado('Sin guardar', 'pend'); else if (!pendientes) estado(K82G.listo || 'Sin cambios', 'ok'); }
  k82Barra();
}
function k82Barra() {
  let b = document.getElementById('k82-barra');
  if (!b) { b = document.createElement('div'); b.id = 'k82-barra'; b.className = 'k82-barra'; b.setAttribute('role', 'region'); b.setAttribute('aria-label', 'Cambios sin guardar'); b.hidden = true; document.body.appendChild(b); }
  /* rediseño 8-dic (§2.2): con Capturar a la vista, Guardar/Descartar van en el encabezado de Capturar (#cap-guardar; 0.10.6: también con el
     detalle abierto, que ahora está en línea debajo de la fila); en otra vista, flotando abajo como antes */
  const cg = $('#cap-guardar'), enCab = !!cg && S.vista === 'capturar';
  const dest = enCab ? cg : document.body; if (b.parentNode !== dest) dest.appendChild(b);
  b.classList.toggle('en-cab', enCab);
  const n = k82N(), of = K82G.oferta, modo = of ? 'oferta' : K82G.guardando ? 'guardando' : n ? 'cambios' : '';
  if (b.dataset.modo !== modo) {
    b.dataset.modo = modo;
    b.innerHTML = modo === 'oferta' ? `<span class="k82-bt" role="status">Hay cambios de una sesión anterior sin guardar <span class="k82-r">(${of.n})</span></span><span class="k82-bb"><button type="button" class="btn pri" data-k82g="recuperar">Recuperar</button><button type="button" class="btn" data-k82g="olvidar">Descartar</button></span>`
      : modo === 'guardando' ? `<span class="k82-bt" role="status">Guardando…</span><span class="k82-bb"><button type="button" class="btn pri" disabled>Guardar</button><button type="button" class="btn" disabled>Descartar</button></span>`
      : modo === 'cambios' ? `<span class="k82-bt" role="status"><span class="k82-pt" aria-hidden="true"></span><b class="k82-n"></b></span><span class="k82-bb"><button type="button" class="btn pri" data-k82g="guardar">Guardar</button><button type="button" class="btn" data-k82g="descartar">Descartar</button></span>` : '';
  }
  const t = b.querySelector('.k82-n'); if (t) { const x = n + (n === 1 ? ' cambio sin guardar' : ' cambios sin guardar'); if (t.textContent !== x) t.textContent = x; }
  b.hidden = !modo; document.body.classList.toggle('k82-hay', !!modo && !enCab);      // k82-hay = la barra flota (deja lugar abajo); en el encabezado no hace falta
  cxMovil();      // 0.10.13 (app_2b): la barra del celular (Deshacer · Siguiente pendiente · Guardar N) sigue al conteo
}
function k82Despues(rs) {
  const mal = rs.filter(r => r.status === 'rejected');
  if (mal.length) { const e = mal[0].reason; estado(e && (e.code === 'not_granted' || e.code === 'permission_denied') ? 'No tienes permiso para guardar: avisa a BI' : 'No se pudo guardar; revisa la conexión', 'err'); }
  else { K82G.listo = 'Guardado ' + hora(); if (!k82N()) estado(K82G.listo, 'ok'); }
  sincronizarInputs(); $$('textarea[data-nota]').forEach(x => x.classList.toggle('k82-sg', k82Pend(x.dataset.nota) > 0));
  k82Cambio(true); refrescarResumen();
  return !mal.length;
}
function k82GuardarTodo() {
  if (K82G.guardando) return K82G.guardando;
  const ids = Object.keys(local).filter(id => LINES[id]), con = ids.filter(id => k82Pend(id) > 0 || local[id].listo != null);
  ids.filter(id => !con.includes(id)).forEach(id => { delete local[id]; });      // borrador igual a lo guardado: no se manda
  if (!con.length) { k82Cambio(); return Promise.resolve(true); }
  const n = k82N(); estado('Guardando…', 'pend');
  K82G.guardando = Promise.allSettled(con.map(guardar)).then(rs => { K82G.guardando = null; const okG = k82Despues(rs); if (okG) toast(n === 1 ? 'Se guardó 1 cambio' : `Se guardaron ${n} cambios`); return okG; });
  k82Barra();
  return K82G.guardando;
}
function k82Descartar() {
  const n = k82N(); local = {};
  $$('.inp').forEach(x => { const L = LINES[x.dataset.line]; if (L) x.value = cxVac(L.p, x.dataset.mes) ? '' : Math.round(kamU(L.c, x.dataset.mes)); });      // también la casilla que tiene el foco · 9-dic: el formulario puede traer decimales (Mónica): la casilla muestra el entero · 0.10.13: mes nuevo vacío
  cxPilaLimpiar();      // 0.10.13: lo descartado no se puede deshacer (la pila de Deshacer de Capturar queda vacía)
  sincronizarInputs(); $$('textarea[data-nota]').forEach(x => { x.value = k82NotaG(x.dataset.nota); x.classList.remove('k82-sg'); });
  $$('.inp').forEach(x => { if (x.dataset.line) totFila(x.dataset.line); }); pieGrid();
  if (S.vista === 'capturar') prodGrid.forEach(refrescarGrupo);
  refrescarResumen(); document.dispatchEvent(new CustomEvent('fcst:captura', { detail: { descartar: true } }));
  k82Cambio(); toast(n === 1 ? 'Se descartó 1 cambio' : `Se descartaron ${n} cambios`);
}
/* borrador de una versión anterior (localStorage › local): no se aplica solo; se ofrece una vez */
function k82Oferta() {
  if (!K82_VIEJO || K82G.ofertaHecha) return; K82G.ofertaHecha = true;
  if (VENCIDO || k72SoloLectura()) return;
  const x = {}; let n = 0;
  Object.entries(K82_VIEJO).forEach(([id, l]) => {
    const L = LINES[id]; if (!L || !l || k72Cerrado(L.p)) return;
    const y = { meses: {} }, ms = soloVentana(l.meses);
    Object.keys(ms).forEach(m => { const v = parseInt(ms[m], 10); if (editable(m) && isFinite(v) && v >= 0 && v !== k82Guardado(L.c, m)) { y.meses[m] = v; n++; } });
    if (typeof l.nota === 'string' && l.nota !== k82NotaG(id)) { y.nota = l.nota; n++; }
    if (Object.keys(y.meses).length || y.nota != null) x[id] = y;
  });
  if (!n) { guardarLocal(); return; }
  K82G.oferta = { x, n }; k82Barra();
}
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('[data-k82g]'); if (!b) return;
  const a = b.dataset.k82g;
  if (a === 'guardar') { k82GuardarTodo(); return; }
  if (a === 'descartar') { k82Descartar(); return; }
  if (a === 'recuperar' || a === 'olvidar') {
    const of = K82G.oferta; K82G.oferta = null; guardarLocal();      // localStorage queda sin el borrador viejo
    if (a === 'recuperar' && of) {
      Object.entries(of.x).forEach(([id, y]) => { const l = local[id] = local[id] || { meses: {} }; l.meses = Object.assign(l.meses || {}, y.meses); if (y.nota != null) l.nota = y.nota; });
      sincronizarInputs(); $$('textarea[data-nota]').forEach(x => { if (local[x.dataset.nota] && local[x.dataset.nota].nota != null) { x.value = local[x.dataset.nota].nota; x.classList.add('k82-sg'); } });
      if (S.vista === 'capturar') pintarGrid(); refrescarResumen(); document.dispatchEvent(new CustomEvent('fcst:captura', { detail: { recuperar: true } }));
      toast('Se recuperaron los cambios: revisa y toca Guardar');
    }
    k82Cambio();
  }
});
function refrescarGrupo(p) {
  k94Refrescar(p);      // 094: totales, insignias y sugerido del producto, solo dentro de su bloque de la grilla (antes recorría toda la página)
  unidRepintar(p);      // 090-UNIDADES: el aviso de unidades se enciende o se apaga mientras escribes
  r92Refrescar(p);      // 092: estado del pedido sugerido contra lo que escribes
}
/* ---------- 090-UNIDADES · pintar, confirmar ("Es correcto" + motivo) y corregir (foco en la casilla). La regla está en app_1 (avisosUnid). ---------- */
function unidPintarEn(el, p, ctx) {
  if (!el) return;
  const mot = el.querySelector('.unid-mot'), v = mot ? mot.value : null, foco = mot && document.activeElement === mot;
  const h = unidHtml(p, ctx); if (el.innerHTML !== h) el.innerHTML = h;
  const tr = el.closest('.unid-row, tr.unid-tr'); if (tr) tr.hidden = !h;
  const m2 = el.querySelector('.unid-mot'); if (m2 && v != null) { m2.value = v; if (foco) m2.focus(); }
}
function unidRepintar(p) {
  const g = GEL.get(p.id), raices = [g, S.abierto === p.id ? $('#det') : null].filter(Boolean);      // 094: solo el bloque del producto y el detalle
  if (g) g.querySelectorAll('[data-gu]').forEach(e => unidPintarEn(e, p, 'g'));
  raices.forEach(r => r.querySelectorAll('.inp').forEach(x => { const L = LINES[x.dataset.line]; if (L && L.p === p) x.classList.toggle('unid-on', !!unidCelda(p, L.c, x.dataset.mes)); }));
  const ct = $('#unid-cont-w'); if (ct) ct.outerHTML = unidContador();
}
const unidProdsKam = () => P.filter(p => enDist(p) && p.cap.length);
function unidContador() {
  const n = unidProdsKam().filter(p => unidPend(p).length).length;
  return `<span id="unid-cont-w">${n ? `<button type="button" class="chip unid-cont" data-unid-ir title="Ir al primer producto con un posible error de unidades">Ir al primer posible error de unidades (${n} ${n === 1 ? 'producto' : 'productos'})</button>` : ''}</span>`;
}
function unidConfirmar(p, ctx) {
  const mot = (($(`#unid-mot-${sid(p.id)}-${ctx}`) || {}).value || '').trim().slice(0, 140), en = new Date().toISOString(), pend = unidPend(p);
  pend.forEach(a => {
    const c = a.c, l = local[c.id] = local[c.id] || { meses: {} }; l.meses = l.meses || {};
    l.confirmaUnidades = Object.assign({}, l.confirmaUnidades);
    l.confirmaUnidades[a.m] = { cod: c.cod, valor: kamU(c, a.m), pz: Math.round(a.kpz), veces: a.veces == null ? null : Math.round(a.veces * 10) / 10, refPz: Math.round(a.r.pz), base: a.r.base, motivo: mot, en, por: uid || '' };
  });
  UFORM = ''; k82Cambio(); unidRepintar(p); refrescarResumen();
  toast(pend.length === 1 ? 'Confirmado 1 mes: queda sin guardar hasta que toques Guardar' : `Confirmados ${pend.length} meses: quedan sin guardar hasta que toques Guardar`);
  const b = (ctx === 'd' ? $('#det-unid') : document.querySelector(`#grid [data-gu="${CSS.escape(p.id)}"]`)); if (b) { const x = b.querySelector('.unid-conf span') || b; x.setAttribute('tabindex', '-1'); x.focus({ preventScroll: true }); }
}
function unidCorregir(p, ctx) {
  const a = unidPend(p)[0]; if (!a) return;
  const sel = `.inp[data-line="${CSS.escape(a.c.id)}"][data-mes="${a.m}"]`;
  k95Mostrar(p);      // 095
  let i = $('#grid ' + sel);
  if (!i) { abrir(p.id); i = $('#grid ' + sel); }      // la fila puede estar fuera de la lista (búsqueda o filtro): abrir() la trae a Capturar · 0.10.6: las casillas solo viven en la fila
  if (i) { i.focus(); i.select && i.select(); i.scrollIntoView({ block: 'nearest', inline: 'center' }); }
}
function unidIr() {
  const tiene = p => unidPend(p).length > 0;
  let L = listaCaptura(), p = L.find(tiene);
  if (!p) { S.q2 = ''; S.chip2 = 'aviso'; const q = $('#q2'); if (q) q.value = ''; pintarEncabezado(); L = listaCaptura(); p = L.find(tiene); }
  if (!p) return;
  const i = L.indexOf(p); if (i >= S.capLim) S.capLim = Math.ceil((i + 1) / 25) * 25;
  pintarGrid(); k95Mostrar(p); uxAvPoner(p.id, true);      // UX-1201: el aviso está plegado
  const tr = document.querySelector(`#grid [data-gu-tr="${CSS.escape(p.id)}"]`);
  if (tr) { tr.scrollIntoView({ block: 'center' }); const b = tr.querySelector('[data-unid-ok]'); if (b) b.focus({ preventScroll: true }); }
}
document.addEventListener('click', ev => {
  const t = ev.target.closest && ev.target.closest('[data-unid-ok],[data-unid-fix],[data-unid-si],[data-unid-no],[data-unid-ir],[data-unid-ir-m]'); if (!t) return;
  const ds = t.dataset, enDet = !!t.closest('#det'), ctx = enDet ? 'd' : 'g';
  if ('unidIr' in ds || 'unidIrM' in ds) { uxMenuCerrar(); unidIr(); return; }      // UX-1201: también desde "Mostrar ▾" en el celular
  const p = PID[ds.unidOk || ds.unidFix || ds.unidSi || ds.unidNo]; if (!p) return;
  if (ds.unidOk) { UFORM = p.id + '|' + ctx; unidRepintar(p); const m = $(`#unid-mot-${sid(p.id)}-${ctx}`); if (m) m.focus(); return; }
  if (ds.unidNo) { UFORM = ''; unidRepintar(p); const b = (enDet ? $('#det') : document).querySelector(`[data-unid-ok="${CSS.escape(p.id)}"]`); if (b) b.focus(); return; }
  if (ds.unidSi) { unidConfirmar(p, ctx); return; }
  if (ds.unidFix) unidCorregir(p, ctx);
});
document.addEventListener('keydown', ev => {
  const t = ev.target; if (!t.classList || !t.classList.contains('unid-mot')) return;
  const w = t.closest('.unid-form'), b = w && w.querySelector(ev.key === 'Escape' ? '[data-unid-no]' : '[data-unid-si]');
  if ((ev.key === 'Enter' || ev.key === 'Escape') && b) { ev.preventDefault(); ev.stopPropagation(); b.click(); }
});
/* BI: avisos de unidades del KAM (pendientes, confirmados en este ciclo y confirmados en un ciclo anterior), en el Resumen */
function pintarUnidBI() {
  const box = $('#unid-bi-c'), tit = $('#unid-bi-t'); if (!box) return;
  const filas = [];
  P.filter(p => p.cap.length).forEach(p => gruposUnid(avisosUnid(p)).forEach(g => filas.push({ p, g, a: g[0], est: g[0].conf ? 'conf' : g[0].ant ? 'ant' : 'pend' })));
  const n = k => new Set(filas.filter(f => f.est === k).map(f => f.p.id)).size, ord = { pend: 0, conf: 1, ant: 2 };      // productos (un producto puede tener dos números distintos)
  tit.innerHTML = `Avisos de unidades (BI) <span class="nota" style="font-weight:400;color:var(--ink-3);font-size:var(--fs-12)">· ${n('pend')} pendientes · ${n('conf')} confirmados en este ciclo · ${n('ant')} confirmados en un ciclo anterior</span>`      // 9-dic: título como los demás plegados;
  if (!filas.length) { box.innerHTML = '<p class="small muted">Ningún producto pasa la regla.</p>'; return; }
  filas.sort((x, y) => ord[x.est] - ord[y.est] || (y.a.veces ?? -1) - (x.a.veces ?? -1));      // las veces más altas primero; sin compras al final
  box.innerHTML = `<p class="small muted" style="margin:6px 0">Regla: forecast del mes en piezas ≥ ${fVeces(RU.umbral)}× el promedio mensual facturado a ese distribuidor (${RU.meses} meses${RU.desdePrimeraVenta ? ', desde su primer mes con venta' : ''}; sin sell in de la clase, la venta real). Referencia 0 = "sin compras". Parámetros: datos.json › reglasAvisos.unidades${RA.unidades ? '' : ' (no viene: valores por defecto de la página)'}.</p>
    <div class="tw" role="region" tabindex="0" aria-label="Avisos de unidades"><table class="tbl"><thead><tr><th class="l">Distribuidor</th><th class="l">Producto</th><th class="l">Código</th><th class="l">Meses</th><th>Forecast</th><th>Referencia pz/mes</th><th>Veces</th><th class="l">Estado</th></tr></thead><tbody>
    ${filas.map(({ p, g, a, est }) => { const x = a.conf || a.ant; return `<tr><td class="l">${esc(p.clase)}</td><td class="l"><button type="button" class="chip" data-p="${esc(p.id)}">${esc(p.nombre)}</button></td><td class="l">${esc(a.c.cod)}</td><td class="l">${esc(g.map(y => ml(y.m)).join(', '))}</td><td>${fN(kamU(a.c, a.m))} ${esc(unNom(a.c, kamU(a.c, a.m)))} = ${fN(a.kpz)} pz</td><td>${fN(a.r.pz)} <small class="muted">${esc(a.r.base)}</small></td><td>${a.veces == null ? 'sin compras' : fVeces(a.veces) + '×'}</td><td class="l">${est === 'pend' ? pill('bad', 'pendiente') : est === 'conf' ? pill('good', 'confirmado ' + (x.en ? fFecha(x.en) : '')) + esc(quienCorto(x)) : pill('', 'confirmado en ' + ml(x.ciclo))}${x && x.motivo ? `<small class="muted" style="display:block">“${esc(x.motivo)}”</small>` : ''}</td></tr>`; }).join('')}
    </tbody></table></div>`;
}
let tRef = null;
function refrescarResumen() {        // repinta solo lo visible
  clearTimeout(tRef);
  tRef = setTimeout(() => {
    if (S.vista === 'tendencia') pintarVistaResumen();
    if (S.vista === 'capturar' && typeof refrescarCapturar === 'function') refrescarCapturar();      // rediseño 8-dic: gancho de CAPTURAR (si lo define)
    else if (S.vista === 'capturar') {      // 094: solo los productos tocados desde el último refresco (K94SUC); sin marca, todos
      const todos = !K94SUC.size || K94SUC.has('*'), ps = todos ? prodGrid : prodGrid.filter(p => K94SUC.has(p.id)); K94SUC.clear();
      filasGrid.forEach(totFila); pieGrid(); pintarResumenCap(); ps.forEach(refrescarGrupo);
    }
    if (S.abierto) refrescarDetalle(PID[S.abierto]);
    pintarGuia();      // UX-1130: avance y cambios sin guardar
  }, 250);
}
function pintarEnvio() {
  const el = $('#estado-envio');
  if (envio && envio.estado === 'listo') {
    const f = new Date(envio.en);
    el.className = 'pill good';
    el.textContent = 'Listo · ' + f.toLocaleDateString('es-CR', { day: 'numeric', month: 'short' }) + ' ' + f.toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' });
    if (userCap && envio.por) userCap.profiles([envio.por]).then(ps => { const n = ps[envio.por] && ps[envio.por].name; if (n) el.textContent += ' · ' + n; });
    $('#b-listo').textContent = 'Volver a marcar como listo';
  } else { el.className = 'pill'; el.textContent = 'Sin marcar como listo'; }
  if (VENCIDO) $('#b-listo').disabled = true;
  k72PintarAvance();      // 072-CIERRE: avance en el botón y aviso de forecast listo (fecha y quién)
  pintarGuia();      // UX-1130: paso 4 (listo)
}

/* ---------- eventos ---------- */
/* rediseño 8-dic (BASE, §1-2): 3 pestañas para los 4 KAM: Resumen · Capturar · Órdenes (solo exportación). vista('resumen' | 'capturar' | 'ordenes').
   Nombres internos de S.vista, los de siempre (otros archivos los leen): 'tendencia' = Resumen, 'capturar', 'contenedor' = Órdenes.
   Alias: 'tendencia', 'distribuidores' (Resumen y baja a la tabla por distribuidor), 'metodo' (Resumen con las notas de BI), 'contenedor'.
   Cada pestaña llama a la función de su área si existe y, si no, a lo de antes:
     Resumen  (#v-resumen)  → pintarResumen()  · si no: pintarHorizonte, pintarKpis, pintarTotal y pintarDistribuidores (0.10.6: sin pintarLista)
     Capturar (#v-capturar) → pintarCapturar() · si no: pintarGrid
     Órdenes  (#v-ordenes: #ord-box para ORDENES, #v-contenedor para lo de antes) → pintarOrdenes() · si no: pintarContenedor */
const VISTA_INT = { resumen: 'tendencia', tendencia: 'tendencia', distribuidores: 'tendencia', metodo: 'tendencia', capturar: 'capturar', ordenes: 'contenedor', contenedor: 'contenedor' };
const VISTA_NOM = { tendencia: 'resumen', capturar: 'capturar', contenedor: 'ordenes' };
const vistaActual = () => VISTA_NOM[S.vista] || 'resumen';
function pintarVistaResumen() {
  if (typeof pintarResumen === 'function') { pintarResumen(); return; }
  pintarHorizonte(); pintarKpis(); pintarTotal(); pintarDistribuidores();      // mientras RESUMEN fusiona Resumen y Distribuidores
}
function pintarVistaCapturar() { if (typeof pintarCapturar === 'function') pintarCapturar(); else pintarGrid(); }
function pintarVistaOrdenes() { if (typeof pintarOrdenes === 'function') pintarOrdenes(); else pintarContenedor(); }
function vista(v) {
  const pedida = v;
  if (v === 'metodo') { const nb2 = $('.notas-bi'); if (nb2) nb2.open = true; }      // 0.6.0: las notas de cálculo quedan al final del resumen (BI)
  v = VISTA_INT[v] || 'tendencia';
  if (v === 'contenedor' && !conExportacion()) v = 'tendencia';
  S.vista = v;
  const nom = VISTA_NOM[v];
  document.querySelectorAll('#f-vista [data-v]').forEach(b => b.setAttribute('aria-pressed', String(VISTA_NOM[VISTA_INT[b.dataset.v]] === nom)));
  document.body.dataset.vista = nom;
  $('#v-resumen').hidden = v !== 'tendencia'; $('#v-capturar').hidden = v !== 'capturar';
  const vo = $('#v-ordenes'); if (vo) vo.hidden = v !== 'contenedor';
  if (v !== 'contenedor' && typeof C3 !== 'undefined' && C3.escena) { C3.escena.destruir(); C3.escena = null; }      // libera la GPU al salir de la vista 3D
  if (v === 'contenedor') pintarVistaOrdenes();
  if (v === 'capturar') pintarVistaCapturar();
  if (v === 'tendencia') pintarVistaResumen();
  if (pedida === 'distribuidores') requestAnimationFrame(() => { const e = $('#v-distribuidores'); if (e) e.scrollIntoView({ block: 'start' }); });
  k82Barra();      // la barra de guardado va al encabezado de Capturar o flota
  pintarBarra();
}
function elegirDist(cl) {
  if (cl !== 'TODOS' && !D.clases.includes(cl)) return;
  S.dist = cl; S.lim = 60; S.capLim = CAP_LIM;
  if (S.dist !== 'TODOS' && typeof C3 !== 'undefined') { C3.clase = S.dist; C3.prod = ''; C3.idx = 0; }
  pintarEncabezado(); vista(S.vista);
}
function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 2600); }
let tq = null;
const debounce = fn => { clearTimeout(tq); tq = setTimeout(fn, 160); };
document.addEventListener('click', ev => {
  const t = ev.target.closest('button,[data-rs-ir]'); if (!t) return;
  const ds = t.dataset;
  if (ds.exp) { const fn = EXP[ds.exp]; if (fn) abrirExp(fn(ds)); return; }
  /* rediseño 8-dic (§1): el filtro de distribuidor vive SOLO en el selector de la barra superior (#f-dist y su lista #ux-dist-sel). Un [data-d]
     en otro lugar ya no filtra (la fila de una tabla no navega). Para cambiar el filtro desde código: elegirDist(clase). */
  if (ds.d && t.closest('#f-dist')) { elegirDist(ds.d); return; }
  if (ds.v && t.closest('#f-vista')) { vista(ds.v); return; }
  /* 0.5.0 · contenedores 3D */
  if (ds.c3tipo) { C3.tipo = ds.c3tipo; C3.idx = 0; pintarContenedor(); return; }
  if (ds.c3fuente) { C3.fuente = ds.c3fuente; C3.orden = ''; C3.idx = 0; pintarContenedor(); return; }
  if (ds.c3idx != null) { C3.idx = +ds.c3idx; pintarContenedor(); return; }
  if (ds.c3cam) { if (C3.escena) C3.escena.camara(ds.c3cam); return; }
  if ('c3anim' in ds) { if (C3.escena) C3.escena.recargar(); return; }
  if (ds.u) { S.unidad = ds.u; guardarLocal(); pintarEncabezado(); vista(S.vista); if (S.abierto) pintarDetalle(PID[S.abierto]); return; }
  if (ds.mon) { monSet(ds.mon); try { localStorage.setItem(LS_MON, ds.mon); } catch (e) { } pintarEncabezado(); vista(S.vista); if (S.abierto) pintarDetalle(PID[S.abierto]); return; }      // 092-USD
  if (ds.chip2) { S.chip2 = ds.chip2; S.capLim = CAP_LIM; pintarEncabezado(); pintarGrid(); return; }
  if (ds.capv) { S.capVista = ds.capv; pintarEncabezado(); pintarGrid(); return; }
  if (t.id === 'b-comokam') { const on = document.body.classList.toggle('como-kam'); t.setAttribute('aria-pressed', on); uxCabecera(); return; }
  if ('capmas' in ds) { S.capLim += 25; pintarGrid(); return; }
  if (t.id === 'b-desde') { S.desde = S.desde === '2024-01' ? '2025-01' : '2024-01'; t.setAttribute('aria-pressed', S.desde === '2024-01'); if (S.vista === 'tendencia') pintarTotal(); if (S.abierto) graficoProducto(PID[S.abierto]); return; }
  if (ds.tabla) { const el = $('#' + ds.tabla), box = $('#' + ds.tabla + '-tb'), on = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', on); box.innerHTML = on && el && el._o ? tablaSeries(el._o) : ''; return; }
  if (ds.rsNivel != null) { RS.path = RS.path.slice(0, +ds.rsNivel + 1); RS.dim = null; RS.lim = 200; pintarRastreo(); return; }
  if (ds.rsDim) { RS.dim = ds.rsDim; RS.lim = 200; pintarRastreo(); return; }
  if (ds.rsIr != null) { RS.path.push([RS.dim, ds.rsIr]); RS.dim = null; RS.lim = 200; pintarRastreo(); return; }
  if ('rsMas' in ds) { RS.lim += 200; pintarRastreo(); return; }
  if ('rsReintentar' in ds) { abrirRastreo(); return; }
  if (ds.p && !ds.exp) { abrir(ds.p); return; }      // 0.10.6: lleva a Capturar con el detalle abierto debajo de la fila (Avisos de unidades de BI)
  if (t.id === 'b-listo') {
    if (VENCIDO) { toast('La captura de este ciclo ya cerró'); return; }
    if (!db) { toast('Para marcarlo como listo hay que abrir el enlace con sesión iniciada'); return; }
    const tot = P.reduce((a, p) => a + kamValM(p, MK), 0);
    t.disabled = true;
    (k82N() ? k82GuardarTodo() : Promise.resolve(true)).then(okG => { if (!okG) { t.disabled = false; return Promise.reject(); } return db.doc(`ciclos/${CID}`).set({ estado: 'listo', por: uid || '', en: new Date().toISOString(), valorLista: Math.round(tot) }); })      // 082-MESES: con cambios sin guardar, se guardan antes de marcar
      .then(() => toast('Forecast marcado como listo'), () => toast('No se pudo marcar; revisa tu permiso o la conexión'))
      .finally(() => { t.disabled = false; });
  }
});
document.addEventListener('keydown', ev => {
  const t = ev.target;
  if ((ev.key === 'Enter' || ev.key === ' ') && t.dataset && t.dataset.rsIr != null) { ev.preventDefault(); t.click(); return; }
  if (ev.key === 'Enter' && t.classList && t.classList.contains('inp') && !t.closest('#grid')) {      // Enter baja a la casilla de abajo (como en Excel) · 0.10.13: en la grilla lo hace app_2b › teclado de Capturar
    ev.preventDefault();
    const caja = t.closest('dialog') || t.closest('#v-capturar') || document, todos = [...caja.querySelectorAll('.inp')].filter(o => o === t || !o.closest('[hidden]')), i = todos.indexOf(t);      // 095: sin las de categorías plegadas
    const sig = todos.slice(i + 1).find(o => o.dataset.mes === t.dataset.mes) || todos[i + 1]; if (sig) sig.focus();
  }
});
document.addEventListener('focusin', ev => {
  const el = ev.target;
  if (el.classList && el.classList.contains('inp') && !el.readOnly) { const n = numDe(el.value); if (n != null && String(n) !== el.value) el.value = String(n); }      // rediseño 8-dic: al entrar, el número sin espacios (para escribir)
  if (el.classList && el.classList.contains('inp') && el.closest('#v-capturar')) { S.foco = [el.dataset.line, el.dataset.mes]; if (!el.readOnly) el.select(); }      // 0.10.13: sin globo; los datos de la casilla van en la franja de la fila (app_2b)
});
document.addEventListener('focusout', ev => { const el = ev.target; if (el.classList && el.classList.contains('inp') && !el.readOnly) { const tx = fCasilla(numDe(el.value)); if (el.value !== '' && tx !== el.value) el.value = tx; } });      // rediseño 8-dic: al salir, con espacio fino
document.addEventListener('toggle', ev => { if (ev.target.classList && ev.target.classList.contains('c3-filtros-box')) C3.filtros = ev.target.open; if (ev.target.classList && ev.target.classList.contains('cat')) S.catAbierta[ev.target.dataset.cat] = ev.target.open; if (ev.target.id === 'rs-box' && ev.target.open) abrirRastreo(); if (ev.target.id === 'lj-box' && ev.target.open) abrirLinaje(); }, true);
document.addEventListener('input', ev => {
  const el = ev.target;
  if (el.id === 'q2') { S.q2 = el.value; S.capLim = CAP_LIM; debounce(pintarGrid); return; }
  if (el.dataset.nota) { const id = el.dataset.nota; local[id] = local[id] || { meses: {} }; local[id].nota = el.value; el.classList.toggle('k82-sg', k82Pend(id) > 0); k82Cambio(); return; }
  if (el.classList.contains('inp')) {
    const id = el.dataset.line, m = el.dataset.mes;
    if (!editable(m)) { el.value = Math.round(kamU(LINES[id].c, m)); return; }      // 9-dic: entero en la casilla aunque el formulario traiga decimales
    const raw = el.value.replace(/[^\d]/g, ''); if (raw !== el.value) el.value = raw;
    const v = raw === '' ? 0 : parseInt(raw, 10);
    setKam(id, m, v);
    const gem = $$(`.inp[data-line="${CSS.escape(id)}"][data-mes="${m}"]`).filter(o => o !== el);      // 094: la misma casilla en el detalle (sin recorrer las 2 000 de la grilla)
    el.classList.toggle('ed', editado(LINES[id].c, m)); el.classList.toggle('k82-sg', k82SinGuardar(LINES[id].c, m));
    gem.forEach(o => { o.value = v; o.classList.toggle('ed', el.classList.contains('ed')); o.classList.toggle('k82-sg', el.classList.contains('k82-sg')); });
    totFila(id); pieGrid(); refrescarGrupo(LINES[id].p); refrescarResumen();
  }
});
document.addEventListener('change', ev => {
  const C3SEL = { 'c3-desde': 'desde', 'c3-hasta': 'hasta', 'c3-clase': 'clase', 'c3-prod': 'prod', 'c3-pres': 'pres', 'c3-color': 'color', 'c3-orden': 'orden' };
  if (C3SEL[ev.target.id]) { C3[C3SEL[ev.target.id]] = ev.target.value; if (ev.target.id === 'c3-clase') { C3.prod = ''; C3.pres = ''; C3.orden = ''; } if (ev.target.id === 'c3-desde' || ev.target.id === 'c3-hasta') C3.orden = ''; C3.idx = 0; pintarContenedor(); }
  if (ev.target.id === 'rs-m') { RS.m = ev.target.value; RS.path = []; RS.dim = null; RS.lim = 200; pintarRastreo(); }
});
/* 0.10.6: el detalle ya no es un <dialog>: cerrar() (app_3) devuelve el foco al nombre del producto en la fila */
/* 070-DETALLE: el gráfico del detalle se redibuja en cuanto cambia una captura de este producto (el evento lo dispara quien guarda la captura) */
let rafDetCap = 0;
document.addEventListener('fcst:captura', ev => {
  const x = ev.detail || {}, p = S.abierto && PID[S.abierto];
  if (!p || (x.clase && x.clase !== p.clase) || (x.cod && !p.codigos.some(c => c.cod === x.cod))) return;
  cancelAnimationFrame(rafDetCap); rafDetCap = requestAnimationFrame(() => { if (S.abierto === p.id) refrescarDetalle(p); });
});
/* cierre al tocar fuera donde el navegador no tiene closedby (Safari) */
if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {
  document.querySelectorAll('dialog[closedby="any"]').forEach(dlg => {
    let fuera = false;
    const out = e => { const r = dlg.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
    dlg.addEventListener('pointerdown', e => { fuera = out(e); });
    dlg.addEventListener('pointerup', e => { if (fuera && out(e)) dlg.close(); });
  });
}

/* ---------- 072-CIERRE · cierre por producto y del formulario total ----------
   Un producto (productos[] con casillas, p.cap) se cierra cuando el KAM ya lo revisó: sus casillas, botones y comentario quedan bloqueados
   hasta reabrirlo. Se guarda en la captura, en CADA línea de captura del producto (lineas[CLASE__COD]): listo (true/false), listoEn (ISO) y
   listoPor (correo), junto con los valores (guardar › k72Cuerpo), así que se sincroniza como el resto (portal.js › almacen guarda el cuerpo tal cual).
   Estados (k72Estado): cerrado · progreso (editado o con comentario, sin marcar como listos) · pendiente (sin tocar). Ícono + texto, nunca solo color.
   Cierre total (#b-listo): muestra "N de M productos listos" y solo aparece en Capturar cuando todos los productos están listos (rediseño 8-dic;
   el diálogo de pendientes #k72-dlg se fue con INTEGRACION 8-dic). Captura vencida (VENCIDO) o solo lectura de BI (body.solo-lectura): se ve todo, no se cierra.
   Ganchos en código ajeno: setKam, guardar, pintarEnvio, pintarDetalle (app_3); listaCaptura, grupoCap, pintarGrid, pintarResumenCap,
   pintarDistribuidores (app_2). Evento propio: fcst:cierre {clase, id, listo}. */
const K72 = { filtro: 'todos', plegar: true, ultimo: null, ro: false };
const LS_K72 = 'portal-k72-' + CID;
K72.avPl = true;      // UX-1201: avance plegado (el detalle por distribuidor se abre con "Avance"); se recuerda lo que el KAM elija
try { const g = JSON.parse(localStorage.getItem(LS_K72) || 'null'); if (g && typeof g.plegar === 'boolean') K72.plegar = g.plegar; if (g && typeof g.avPl === 'boolean') K72.avPl = g.avPl; } catch (e) { }
function k72GuardarPref() { try { localStorage.setItem(LS_K72, JSON.stringify({ plegar: K72.plegar, avPl: K72.avPl })); } catch (e) { } }
const K72_ICO = {
  pendiente: '<svg class="k72-i" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-dasharray="2.4 1.9"/></svg>',
  progreso: '<svg class="k72-i" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 2.4a5.6 5.6 0 0 1 0 11.2z" fill="currentColor"/></svg>',
  cerrado: '<svg class="k72-i" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="7" fill="currentColor"/><path d="M4.8 8.2l2.2 2.2 4.2-4.6" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
};
/* estado guardado de una línea: lo de esta sesión (local) gana a lo que trajo la captura (remote) */
function k72Linea(id) { const l = local[id], r = remote[id], x = l && l.listo != null ? l : r && r.listo != null ? r : null; return x ? { listo: !!x.listo, en: x.listoEn || '', por: x.listoPor || '' } : { listo: false, en: '', por: '' }; }
function k72Cuerpo(l, r) { const x = l && l.listo != null ? l : r && r.listo != null ? r : null; return x ? { listo: !!x.listo, listoEn: x.listoEn || '', listoPor: x.listoPor || '' } : {}; }
/* 9-dic (vista de avance de jefatura): k72Cerrado y k72Prods son "function" (no const) para que el modo cálculo de app_1_base.js (CALCULO) pueda
   contar los productos listos con k72Cuenta antes de llegar a este archivo (las declaraciones function se elevan; las const no). */
function k72Cerrado(p) { return !!p && p.cap.length > 0 && p.cap.every(c => k72Linea(c.id).listo); }
function k72Nota(p) { const id = p.princ.id, l = local[id], r = remote[id]; return String(l && l.nota != null ? l.nota : (r && r.nota) || '').trim() !== ''; }
function k72Estado(p) { if (k72Cerrado(p)) return 'cerrado'; return p.cap.some(c => MK.some(m => editado(c, m))) || k72Nota(p) ? 'progreso' : 'pendiente'; }
function k72Prods(cl) { return P.filter(p => p.cap.length && (!cl || cl === 'TODOS' || p.clase === cl)); }
function k72Cuenta(ps) { const n = { cerrado: 0, progreso: 0, pendiente: 0, total: ps.length }; ps.forEach(p => { n[k72Estado(p)]++; }); return n; }
const k72SoloLectura = () => document.body.classList.contains('solo-lectura');
const k72Puede = () => !VENCIDO && !k72SoloLectura();
const k72PorQue = () => VENCIDO ? 'La captura de este ciclo ya cerró' : 'Solo lectura: vista de BI';
const k72Pasa = p => K72.filtro === 'todos' || k72Estado(p) === K72.filtro;
const k72Orden = p => K72.plegar && K72.filtro !== 'cerrado' && k72Cerrado(p) ? 1 : 0;
function k72Quien(por) { if (!por) return ''; const yo = $('#persona span'); return por === uid && yo && yo.textContent ? yo.textContent : por; }
function k72Cuando(iso) { const f = new Date(iso); return isNaN(f) ? '' : f.toLocaleDateString('es-CR', { day: 'numeric', month: 'short' }) + ' ' + f.toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' }); }
function k72CerradoTxt(p) { const x = k72Linea(p.cap[0].id); return 'Listo' + (x.en ? ' el ' + k72Cuando(x.en) : '') + (x.por ? ' · ' + k72Quien(x.por) : ''); }
/* rediseño 8-dic (INTEGRACION): se fueron k72Boton, k72Grupo, k72PillDet y k72BarraDet. La acción de listo es la casilla [data-k72] de la fila de
   Capturar y la del encabezado del detalle (app_3). */
function k72Barra(n) { const w = k => n.total ? (n[k] * 100 / n.total).toFixed(1) + '%' : '0%'; return `<span class="k72-bar" aria-hidden="true"><i class="c" style="width:${w('cerrado')}"></i><i class="p" style="width:${w('progreso')}"></i></span>`; }
const k72Resto = n => `${n.progreso} en progreso · ${n.pendiente} ${n.pendiente === 1 ? 'pendiente' : 'pendientes'}`;
/* columna de la pestaña Distribuidores */
function k72CeldaDist(cl) {
  const n = k72Cuenta(k72Prods(cl)); if (!n.total) return '—';
  return `<span class="k72-dc">${n.cerrado === n.total ? K72_ICO.cerrado : ''}${n.cerrado} de ${n.total} listos</span>${k72Barra(n)}<small class="muted" style="display:block">${k72Resto(n)}</small>`;
}
/* franja de avance de la pestaña Capturar (también repinta estados, bloqueo de casillas y el botón de cierre total) */
function k72PintarAvance(ligero) {      // 094: ligero = mientras se escribe (sin recorrer estados y casillas de toda la grilla)
  const box = $('#k72-avance');
  if (box) {
    const sel = k72Cuenta(k72Prods(S.dist));
    const fil = [['todos', 'Todos', sel.total], ['pendiente', 'Pendientes', sel.pendiente], ['progreso', 'En progreso', sel.progreso], ['cerrado', 'Listos', sel.cerrado]];
    const fb = document.activeElement && document.activeElement.closest && document.activeElement.closest('#k72-avance') ? document.activeElement.dataset : null;
    /* rediseño 8-dic (§1): el avance ("12/292 listos") y el avance por distribuidor van SOLO en la barra superior (pintarCiclo; el title tiene el de
       cada distribuidor). Aquí queda el botón "Siguiente pendiente" del encabezado de Capturar. Los filtros Pendientes / En progreso / Listos siguen
       en "Mostrar ▾" (#k72-fil). */
    box.innerHTML = `<button type="button" class="btn pri k94-sig" data-k72-sig title="Te lleva al próximo producto que todavía no marcaste como listo">Siguiente pendiente</button>`;
    if (fb) { const sel2 = fb.k72Cl ? `[data-k72-cl="${CSS.escape(fb.k72Cl)}"]` : 'k94Av' in fb ? '[data-k94-av]' : 'k72Plegar' in fb ? '[data-k72-plegar]' : 'k72Sig' in fb ? '[data-k72-sig]' : null; const e2 = sel2 && box.querySelector(sel2); if (e2) e2.focus({ preventScroll: true }); }
    const ff = $('#k72-fil');
    if (ff) { const fa = document.activeElement && document.activeElement.closest && document.activeElement.closest('#k72-fil') ? document.activeElement.dataset.k72F : null;
      ff.innerHTML = fil.map(([k, t, n]) => `<button type="button" data-k72-f="${k}" aria-pressed="${K72.filtro === k}">${k === 'todos' ? '' : K72_ICO[k]}${t}<span class="c">${n}</span></button>`).join('');
      if (fa) { const e3 = ff.querySelector(`[data-k72-f="${fa}"]`); if (e3) e3.focus({ preventScroll: true }); } }
  }
  if (!ligero) k72Bloquear();
  k72PintarListo();
  if (typeof uxCapCab === 'function') uxCapCab();
}
function k72Bloquear() {
  const ro = k72SoloLectura();
  $$('.inp[data-line]').forEach(el => { const L = LINES[el.dataset.line]; if (!L) return; const c = k72Cerrado(L.p), v = ro || c || !editable(el.dataset.mes); if (el.readOnly !== v) el.readOnly = v; el.classList.toggle('k72-ro', c); });
  $$('textarea[data-nota]').forEach(el => { const L = LINES[el.dataset.nota]; if (L) el.readOnly = ro || k72Cerrado(L.p); });
  $$('[data-k72]').forEach(b => { const v = !k72Puede(); if (b.disabled !== v) { b.disabled = v; if (v) b.title = k72PorQue(); else b.removeAttribute('title'); } });
}
/* botón existente "Marcar forecast como listo": avance de todo el formulario */
function k72PintarListo() {
  const b = $('#b-listo'); if (!b) return;
  const n = k72Cuenta(k72Prods()), listo = envio && envio.estado === 'listo';
  b.classList.add('k72-listo');
  b.innerHTML = `<span>${listo ? 'Volver a marcar como listo' : 'Marcar <span class="k94-lgo">forecast </span>como listo'}</span><small class="k72-av">${n.cerrado} de ${n.total} productos listos</small>`;
  if (!k72Puede()) b.disabled = true;
}
/* cerrar (on) o reabrir un producto: todas sus líneas de captura, con fecha y persona */
function k72Poner(p, on) {
  if (!k72Puede()) { toast(k72PorQue()); return false; }
  const en = new Date().toISOString(), por = uid || '';
  K72.guardados = k82PendProd(p);      // 082-MESES: los cambios sin guardar del producto se guardan junto con el cierre
  const ids = [...new Set(p.cap.map(c => c.id).concat(local[p.princ.id] ? [p.princ.id] : []))];
  p.cap.forEach(c => { const l = local[c.id] = local[c.id] || { meses: {} }; l.meses = l.meses || {}; Object.assign(l, on ? { listo: true, listoEn: en, listoPor: por } : { listo: false, listoEn: '', listoPor: '' }); });
  estado('Guardando…', 'pend');
  Promise.allSettled(ids.map(guardar)).then(rs => { k82Despues(rs); });
  k82Cambio(true);
  document.dispatchEvent(new CustomEvent('fcst:cierre', { detail: { clase: p.clase, id: p.id, listo: on } }));
  return true;
}
function k72Despues(p, on, btn) {
  const enDet = !!(btn && btn.closest('#det')), enGrid = !!(btn && btn.closest('#grid')) && !enDet;      // 0.10.6: #det vive dentro de la grilla
  const i = prodGrid.indexOf(p), sig = enGrid && on ? prodGrid.slice(i + 1).find(x => !k72Cerrado(x)) || null : null;
  K72.ultimo = p.id;
  if (S.vista === 'capturar') pintarGrid(); else k72PintarAvance();      // pintarGrid deja el detalle en línea debajo de su fila
  if (S.abierto && PID[S.abierto] && detVisible()) pintarDetalle(PID[S.abierto]);      // la casilla «Listo», el comentario y los botones con su estado nuevo
  if (S.vista === 'distribuidores') pintarDistribuidores();
  if (enDet) { const b = document.querySelector(`#det [data-k72="${CSS.escape(p.id)}"]`); if (b) b.focus(); return; }
  if (enGrid) {
    const q = sig || p, b = document.querySelector(`#grid [data-k72="${CSS.escape(q.id)}"]`);
    if (b) { k95Mostrar(q); b.focus({ preventScroll: true }); b.closest('.pr').scrollIntoView({ block: 'nearest' }); }
  }
}
/* siguiente producto sin marcar como listos, en el orden de la captura (distribuidor y valor); si el distribuidor elegido ya está todo listo, el siguiente distribuidor */
function k72Base() { return P.filter(p => enDist(p) && p.cap.length).sort((a, b) => a.clase.localeCompare(b.clase) || pv(b, algPz6(b)) - pv(a, algPz6(a))); }
function k72Siguiente(desde) {
  let L = k72Base();
  if (!L.some(p => !k72Cerrado(p)) && S.dist !== 'TODOS') {
    const otro = P.filter(p => p.cap.length && !k72Cerrado(p)).sort((a, b) => a.clase.localeCompare(b.clase))[0];
    if (otro) { toast(`${S.dist}: todo listo. Sigue ${otro.clase}`); S.dist = otro.clase; S.capLim = CAP_LIM; pintarEncabezado(); L = k72Base(); desde = null; }
  }
  const i = desde ? L.findIndex(p => p.id === desde) : -1;
  const orden = i >= 0 ? L.slice(i + 1).concat(L.slice(0, i)) : L;      // después del actual y, al final, vuelve al principio
  const sig = orden.find(p => !k72Cerrado(p)) || L.find(p => !k72Cerrado(p));
  if (!sig) toast('No quedan productos sin marcar como listos');
  return sig || null;
}
function k72IrA(p) {
  K72.ultimo = p.id;
  if (!listaCaptura().includes(p)) { S.q2 = ''; const q = $('#q2'); if (q) q.value = ''; S.chip2 = 'todos'; K72.filtro = 'todos'; S.ocFil = 'todos'; S.capCat = ''; pintarEncabezado(); }
  const ix = listaCaptura().indexOf(p); if (ix >= S.capLim) S.capLim = Math.ceil((ix + 1) / 25) * 25;
  if (S.abierto && detVisible()) { abrir(p.id); return; }      // 0.10.6: con un detalle abierto, se abre el del siguiente (en línea); en el celular, la tarjeta como en escritorio
  if (S.vista !== 'capturar') vista('capturar'); else pintarGrid();
  k95Mostrar(p);      // 095: si su categoría está plegada, se abre
  const fila = document.querySelector(`#grid .pr[data-g="${CSS.escape(p.id)}"]`); if (!fila) return;
  fila.scrollIntoView({ block: 'center' });
  const inp = [...fila.querySelectorAll('.inp')].find(e => !e.readOnly);
  if (inp) inp.focus({ preventScroll: true }); else { const b = fila.querySelector('[data-k72]'); if (b) b.focus({ preventScroll: true }); }
}
document.addEventListener('click', ev => {
  const t = ev.target.closest && ev.target.closest('[data-k72],[data-k72-f],[data-k72-sig],[data-k72-plegar],[data-k94-av],.k72-d'); if (!t) return;
  const ds = t.dataset;
  if (ds.k72) { const p = PID[ds.k72]; if (!p) return; const on = !k72Cerrado(p); if (!k72Poner(p, on)) return; toast(on ? (K72.guardados ? `Se ${K72.guardados === 1 ? 'guardó 1 cambio' : 'guardaron ' + K72.guardados + ' cambios'} y se cerró el producto` : 'Producto listo: sus casillas quedan bloqueadas') : 'Producto reabierto'); k72Despues(p, on, t); return; }
  if (ds.k72F) { K72.filtro = ds.k72F; S.capLim = CAP_LIM; pintarGrid(); const b = document.querySelector(`[data-k72-f="${ds.k72F}"]`); if (b) b.focus(); return; }
  if ('k72Plegar' in ds) { K72.plegar = !K72.plegar; k72GuardarPref(); pintarGrid(); const b = document.querySelector('[data-k72-plegar]'); if (b) b.focus(); return; }
  if ('k94Av' in ds) { K72.avPl = !K72.avPl; k72GuardarPref(); k72PintarAvance(true); const b = document.querySelector('[data-k94-av]'); if (b) b.focus(); return; }
  if ('k72Sig' in ds) { const p = k72Siguiente(S.abierto || K72.ultimo); if (p) k72IrA(p); return; }
  if (t.classList.contains('k72-d')) { const b = document.querySelector(`.k72-d[data-k72-cl="${CSS.escape(ds.k72Cl)}"]`); if (b) b.focus(); }      // el manejador de data-d ya filtró y repintó
});
document.addEventListener('focusin', ev => { const el = ev.target; if (el.classList && el.classList.contains('inp') && el.closest('#grid') && LINES[el.dataset.line]) K72.ultimo = LINES[el.dataset.line].p.id; });
let rafK72 = 0;
const k72Pronto = () => {      // INTEGRACION 8-dic: sin las píldoras [data-k72-g] (ya nadie las pinta: el estado vive en la casilla de la fila)
  cancelAnimationFrame(rafK72);
  rafK72 = requestAnimationFrame(() => { if (S.vista === 'capturar') k72PintarAvance(true); else k72PintarListo(); });
};
document.addEventListener('fcst:captura', k72Pronto);      // pendiente → en progreso mientras se escribe
document.addEventListener('input', ev => { if (ev.target.dataset && ev.target.dataset.nota) k72Pronto(); });
/* solo lectura de BI: portal.js pone body.solo-lectura después de arrancar la página */
new MutationObserver(() => { const ro = k72SoloLectura(); if (ro === K72.ro) return; K72.ro = ro; k72PintarAvance(); if (S.abierto && PID[S.abierto]) k72Bloquear(); }).observe(document.body, { attributes: true, attributeFilter: ['class'] });
k72PintarAvance();

/* ayuda (?), índice de la ayuda y "Quitar filtros" de los estados vacíos (INTEGRACION 8-dic: sin [data-guia*] ni [data-ir], que ya nadie genera) */
document.addEventListener('click', ev => {
  const t = ev.target.closest && ev.target.closest('[data-ayuda],[data-ux-ir],[data-limpiar]'); if (!t) return;
  const ds = t.dataset;
  if (ds.ayuda) { abrirAyuda(ds.ayuda); return; }
  if (ds.uxIr) { const s = document.getElementById(ds.uxIr); if (s) s.scrollIntoView({ block: 'start', behavior: 'smooth' }); return; }
  if (ds.limpiar === 'cap') { S.q2 = ''; S.chip2 = 'todos'; K72.filtro = 'todos'; S.capCat = ''; S.ocFil = 'todos'; S.capLim = CAP_LIM; const q = $('#q2'); if (q) q.value = ''; pintarEncabezado(); k72PintarAvance(); pintarGrid(); return; }
});
document.addEventListener('fcst:cierre', () => pintarGuia());
/* ---------- UX-1201 (1-dic): parte de arriba más simple, menús y avisos plegables ----------
   Menús desplegables: [data-uxmenu] abre/cierra su .ux-menu (aria-controls), con aria-expanded; se cierran al tocar fuera o con Esc (el foco vuelve
   al botón). Cabecera: los botones que pone portal.js (Todos los KAM y el selector de KAM → "Vista BI ▾"; Editar, Órdenes de exportación y Salir →
   menú de la cuenta) se mueven a su menú en cuanto aparecen (MutationObserver): mismos elementos y mismos eventos, otro lugar.
   Avisos de la grilla: plegados por defecto (.pr.ux-avc); el indicador junto al nombre (data-uxav) abre o cierra los de ese producto; "Ver todos"
   y "Ocultar todos" (data-uxav-todos) arriba de la grilla. Lo abierto se recuerda en la sesión (sessionStorage); un aviso resuelto se cierra solo. */
function uxMenuCerrar(salvo) { $$('[data-uxmenu][aria-expanded="true"]').forEach(b => { if (b === salvo) return; b.setAttribute('aria-expanded', 'false'); const m = document.getElementById(b.getAttribute('aria-controls')); if (m) m.hidden = true; }); }
function uxMenuAbrir(b, abrir) {
  const m = document.getElementById(b.getAttribute('aria-controls')); if (!m) return;
  b.setAttribute('aria-expanded', String(abrir)); m.hidden = !abrir;
  if (abrir) { const f = m.querySelector('[aria-pressed="true"],button:not([disabled]),select,input'); if (f) f.focus({ preventScroll: true }); }
}
document.addEventListener('click', ev => {
  const t = ev.target; if (!t.closest) return;
  const mb = t.closest('[data-uxmenu]');
  if (mb) { if (mb.classList.contains('ux-vacio')) return; const ab = mb.getAttribute('aria-expanded') !== 'true'; uxMenuCerrar(mb); uxMenuAbrir(mb, ab); return; }
  if (!t.closest('.ux-menu')) uxMenuCerrar();
});
document.addEventListener('keydown', ev => {
  if (ev.key !== 'Escape') return;
  const t = ev.target, m = t.closest && t.closest('.ux-menu'), b = m ? document.querySelector(`[aria-controls="${m.id}"]`) : (t.closest && t.closest('[data-uxmenu][aria-expanded="true"]'));
  if (b && b.getAttribute('aria-expanded') === 'true') { ev.preventDefault(); uxMenuAbrir(b, false); b.focus(); return; }
  /* avisos: Esc pliega los del producto que tiene el foco */
  const pr = t.closest && t.closest('#grid .pr:not(.ux-avc)');
  if (pr && (t.closest('.unid-row,.ux-avo,[data-uxav]'))) { ev.preventDefault(); uxAvPoner(pr.dataset.g, false); const x = pr.querySelector('[data-uxav]'); if (x) x.focus(); }
});
document.addEventListener('focusout', ev => {      // salir del menú con Tab lo cierra
  const w = ev.target.closest && ev.target.closest('.ux-mw'); if (!w) return;
  setTimeout(() => { if (!w.contains(document.activeElement)) { const b = w.querySelector('[data-uxmenu][aria-expanded="true"]'); if (b) uxMenuAbrir(b, false); } }, 0);
});
function uxCabecera() {
  const bi = $('#ux-bi-m'), yo = $('#ux-yo-m'), info = $('#ux-bi-info'), yb = $('#ux-yo-b'); if (!bi || !yo || !yb) return;
  ['b-todos', 'sel-kam'].forEach(id => { const e = document.getElementById(id); if (e && e.parentNode !== bi) bi.insertBefore(e, info); });
  ['b-modo', 'b-ordenes', 'b-salir'].forEach(id => { const e = document.getElementById(id); if (e && e.parentNode !== yo) yo.appendChild(e); });
  /* rediseño 8-dic (§2.4): "Órdenes de exportación" (la página aparte) solo para el rol EXPORTACION o BI. portal.js pone el botón a quien puede leer la
     carpeta EXPORTACION (y siempre en la demostración): se ve si la cuenta es de BI (sin "Ver como KAM") o si el KAM es de exportación. */
  { const bo = document.getElementById('b-ordenes'); if (bo) { const ver = (document.body.classList.contains('admin') && !document.body.classList.contains('como-kam')) || conExportacion(); if (bo.hidden === ver) bo.hidden = !ver; } }
  const vac = ![...yo.children].some(e => !e.hidden);
  if (yb.classList.contains('ux-vacio') !== vac) yb.classList.toggle('ux-vacio', vac);
  if (vac) { if (yb.getAttribute('tabindex') !== '-1') { yb.setAttribute('tabindex', '-1'); yb.removeAttribute('aria-haspopup'); } }
  else if (yb.hasAttribute('tabindex')) { yb.removeAttribute('tabindex'); yb.setAttribute('aria-haspopup', 'true'); }
}
{ const h = document.querySelector('header.top'); if (h) new MutationObserver(uxCabecera).observe(h, { childList: true, subtree: true }); uxCabecera(); }
document.addEventListener('change', ev => {      // celular: el selector de distribuidor usa los mismos botones de #f-dist
  if (ev.target.id !== 'ux-dist-sel') return;
  const b = [...document.querySelectorAll('#f-dist [data-d]')].find(x => x.dataset.d === ev.target.value); if (b) b.click();
});
/* avisos plegables */
const LS_UXAV = 'portal-uxav-' + CID;
const UXAV = (() => { try { const g = JSON.parse(sessionStorage.getItem(LS_UXAV) || 'null'); if (g && typeof g === 'object') return { todos: !!g.todos, ab: g.ab || {} }; } catch (e) { } return { todos: false, ab: {} }; })();
function uxAvGuardar() { try { sessionStorage.setItem(LS_UXAV, JSON.stringify(UXAV)); } catch (e) { } }
const uxAvAbierto = id => UXAV.ab[id] != null ? !!UXAV.ab[id] : UXAV.todos;
function uxAvTodos() { return UXAV.todos; }      // UX-1201b: el enlace de la fila de filtros dice lo que va a hacer
function uxAvPoner(id, abrir) {
  UXAV.ab[id] = !!abrir; uxAvGuardar();
  const pr = document.querySelector(`#grid .pr[data-g="${CSS.escape(id)}"]`); if (!pr) return;
  pr.classList.toggle('ux-avc', !abrir);
  pr.querySelectorAll('[data-uxav]').forEach(b => b.setAttribute('aria-expanded', String(!!abrir)));
  if (abrir) { const pn = [...pr.querySelectorAll('.ux-avo:not([hidden]),.unid-row:not([hidden])')].pop(), cj = pr.closest('.cap-wrap'), sl = cj ? cj.scrollLeft : 0;      // UX-1201b: la explicación a la vista (no bajo los totales)
    if (pn) { pn.scrollIntoView({ block: 'nearest', inline: 'nearest' }); if (cj) cj.scrollLeft = sl; } }
}
document.addEventListener('click', ev => {
  const t = ev.target; if (!t.closest) return;
  const b = t.closest('[data-uxav]'); if (b) { const id = b.dataset.uxav; uxAvPoner(id, !uxAvAbierto(id)); return; }
  const td = t.closest('[data-uxav-todos]');
  if (td) { UXAV.todos = td.dataset.uxavTodos === '1'; UXAV.ab = {}; uxAvGuardar(); $$('#grid .pr').forEach(pr => { pr.classList.toggle('ux-avc', !UXAV.todos); pr.querySelectorAll('[data-uxav]').forEach(x => x.setAttribute('aria-expanded', String(UXAV.todos))); }); toast(UXAV.todos ? 'Avisos abiertos debajo de cada producto' : 'Avisos plegados: toca el indicador junto al nombre para ver uno'); uxCapConteos(); }
});
/* tocar "Es correcto", "Corregir", "Confirmar" o "Cancelar" abre los avisos de ese producto antes de que se repinte (el foco tiene adónde ir) */
document.addEventListener('click', ev => {
  const b = ev.target.closest && ev.target.closest('#grid [data-unid-ok],#grid [data-unid-fix],#grid [data-unid-si],#grid [data-unid-no]'); if (!b) return;
  const pr = b.closest('.pr'); if (pr && pr.classList.contains('ux-avc')) uxAvPoner(pr.dataset.g, true);
}, true);
/* fila de los avisos que no son de unidades (riesgo de quiebre, sobrestock, dato a revisar, sin venta, forecast anterior…), con su texto completo */
function uxAvOtros(p) {
  const tt = r92TardeTxt(p), a = (tt ? [['bad', tt]] : []).concat(alertas(p).map(([c, x]) => [c, x]), avisosCaptura(p).map(([c, x]) => [c === 'nota' ? 'nota' : c, x]));      // UX-1201b: con la OC tarde
  return a.length ? `<ul>${a.map(([c, x]) => `<li class="${esc(c || 'nota')}">${esc(x)}</li>`).join('')}</ul>` : '';
}

/* ---------- arranque ---------- */
/* rediseño 8-dic: ✕ de cualquier panel o modal (.ui-panel / .ui-modal) */
document.addEventListener('click', ev => { const b = ev.target.closest && ev.target.closest('[data-ui-cerrar]'); if (!b) return; const d = b.closest('dialog'); if (d && d.open) d.close(); });
pintarEncabezado(); pintarMetodo(); vista('resumen');
novCargar();      // 0.10.6: notas de BI de Novedades (web/portal.js › portalNotas; sin él, solo las actualizaciones del sistema)
/* rediseño 8-dic: en la demostración (?demo), las funciones del contrato quedan en window.portalBase para las pruebas de los agentes (CDP). */
try { if (/[?&]demo(&|=|$)/.test(location.search)) window.portalBase = { D, P, S, PID, MK, MC, venta3m, reglaInventario, reglaTxt, estadoInv, htmlInv, nombreProducto, nombreCodigo, palabraClase, todosTxt, cediTxt, fN, fC, fP, fFecha, fMeses, fCasilla, numDe, abrirPanel, cerrarPanel, abrirModal, cerrarModal, uiCuerpo, htmlAvisoIco, abrirDetalle, cerrarDetalle: () => cerrar({ foco: true }), abrirAyuda, ayudaAgregar, vista, vistaActual, elegirDist, pintarBarra }; } catch (e) { }
if (window.O11) window.O11.montar({ D, S, PID, nomVis: typeof nomVis === 'function' ? nomVis : null, claseC3: () => C3.clase,      // O11: barra "Próximas órdenes" y diálogo (app_4)
  colorDe: id => (PID[id] ? colorDe(PID[id]) : null), colorCat: colorCatC3 });      // O11-3D: "Ver en 3D" y la misma paleta que el 3D (app_2)
/* 25-nov · órdenes de exportación en vivo: si la cuenta puede leer ordenes.json (rol EXPORTACION), reemplaza el tránsito y los pedidos
   programados del generador (app_1_base.js › aplicarOrdenesVivo). Si no, queda lo de datos.json. Solo en la web (portal.js › portalOrdenes). */
if (typeof window.portalOrdenes === 'function' && conExportacion()) {
  window.portalOrdenes().then(x => {
    if (!x || !aplicarOrdenesVivo(x)) return;
    pintarEncabezado(); vista(S.vista); if (S.abierto) refrescarDetalle(PID[S.abierto]);
  }).catch(() => { });
}
if (VENCIDO) $('#b-listo').disabled = true;
(async () => {
  if (!window.claude || !window.claude.use) {
    try { const g = JSON.parse(localStorage.getItem(LS_K82G) || 'null'); if (g && typeof g === 'object') { remote = g; sincronizarInputs(); refrescarResumen(); pintarCiclo(); } } catch (e) { }      // 082-MESES: lo guardado en este navegador (sin OneDrive)
    K82G.listo = 'Sin conexión: Guardar lo deja en este navegador'; estado(K82G.listo, 'pend'); k82Oferta(); return;
  }
  const t10 = setTimeout(() => estado('OneDrive no responde todavía; lo que escribas se guarda al tocar Guardar cuando vuelva la conexión', 'pend'), 10000);
  try {
    userCap = await window.claude.use('user');
    if (userCap) {
      const me = await userCap.me(); uid = me.id;
      const pe = $('#persona'); pe.textContent = '';
      const img = document.createElement('img'); img.alt = ''; img.src = me.avatarUrl; pe.appendChild(img);
      const sp = document.createElement('span'); sp.textContent = me.name || 'Tú'; pe.appendChild(sp);
    }
  } catch (e) { }
  db = await window.claude.use('db');
  if (!db) { clearTimeout(t10); estado('Inicia sesión para guardar; por ahora se guarda en este navegador', 'pend'); return; }
  db.collection(`ciclos/${CID}/lineas`).onSnapshot(snap => {
    const nr = {}; snap.docs.forEach(d => { nr[d.id] = d.data(); }); remote = nr;
    if (!snap.metadata.fromCache) clearTimeout(t10);
    K82G.listo = K82G.listo && /^Guardado \d/.test(K82G.listo) ? K82G.listo : VENCIDO ? 'Captura cerrada · solo lectura' : snap.size ? 'Guardado al día' : 'Listo para capturar';
    if (!pendientes) { if (k82N()) estado('Sin guardar', 'pend'); else estado(K82G.listo, 'ok'); }      // 082-MESES
    sincronizarInputs(); refrescarResumen(); pintarCiclo();      // 094: la línea de BI dice cuándo se guardó la captura
  }, () => { clearTimeout(t10); estado('No se pudo leer lo guardado: revisa tu conexión y recarga la página', 'err'); });
  db.doc(`ciclos/${CID}`).onSnapshot(d => { envio = d.exists ? d.data() : null; pintarEnvio(); }, () => { });
  k82Oferta();
})();

};
/* ======================================================================================================
   Órdenes de exportación (25-nov-2026) · módulo de la web (rol EXPORTACION: Melissa, Mónica y BI)
   Brief: 14 EXPORTACION/BRIEF_SISTEMA_ORDENES.md (contrato ordenes-v1).  Informe: 14 EXPORTACION/INFORME_WEB.md.
   - Solo en la web: construir_web.py lo agrega a app.js FUERA de iniciarPortal (no depende de los datos de un KAM).
     El portal de revisión que arma generar_portal_kam.py no lo incluye.
   - Lee datos_exportacion.json (maestros) y lee/escribe ordenes.json con eTag (If-Match): portal.js le da el "almacen".
     Si otra persona guardó antes (412/409), recarga, avisa y no pisa nada.
   - Derivados (no se guardan; misma regla que Python, Excel y el dataflow):
       PIEZAS = cajas × piezas por caja (T_SKU, vigente en fechaOc) · PRECIO = T_PRECIOS_EXPORTACION cliente + código con
       VIGENTE_DESDE ≤ fechaOc ≤ VIGENTE_HASTA (o precio manual) · M3 = m³ caja × cajas · MONTO OC = pedidas × precio ·
       MONTO FACTURA = confirmadas × precio · BO = pedidas − confirmadas · VALOR ₡ = USD × T_TIPO_CAMBIO vigente en fechaOc.
       Sin precio o sin m³ se avisa: nunca un 0 silencioso.
   - window.Ordenes.indicadores(): líneas en tránsito / programadas para el inventario del KAM (portal.js › portalOrdenes).
   - Contenedor 3D: núcleo de app_2_vistas.js (window.iniciarPortal('nucleo3D')).
   ====================================================================================================== */
(function () {
  'use strict';
  /* ---------- formatos ---------- */
  const MESC = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const MESL = ['enero', 'febrero', 'marzo', 'abril', 'mayo', 'junio', 'julio', 'agosto', 'septiembre', 'octubre', 'noviembre', 'diciembre'];
  const nf0 = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 });
  const nf1 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const nf2 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const ok = v => v != null && v !== '' && isFinite(v);
  const num = v => { if (v == null || v === '') return null; const n = +v; return isFinite(n) ? n : null; };
  const fN = v => ok(v) ? nf0.format(Math.round(v)) : '—';
  const fM3 = v => ok(v) ? nf1.format(v) : '—';
  const fUsd = v => ok(v) ? 'USD ' + nf0.format(Math.round(v)) : '—';
  const fCrc = v => ok(v) ? '₡' + nf0.format(Math.round(v)) : '—';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ml = m => /^\d{4}-\d{2}$/.test(m || '') ? MESC[+m.slice(5, 7) - 1] + ' ' + m.slice(2, 4) : (m || 'sin mes');
  const mll = m => /^\d{4}-\d{2}$/.test(m || '') ? MESL[+m.slice(5, 7) - 1] + ' ' + m.slice(0, 4) : 'Sin mes de embarque';
  const fecha = f => f ? (+String(f).slice(8, 10)) + ' ' + MESC[+String(f).slice(5, 7) - 1] + ' ' + String(f).slice(2, 4) : '—';      // rediseño 8-dic (§3.3): "2 dic 26", como el portal (antes dd/mm/aaaa)
  const dosD = n => String(n).padStart(2, '0');
  const hoy = () => { const d = new Date(); return d.getFullYear() + '-' + dosD(d.getMonth() + 1) + '-' + dosD(d.getDate()); };
  const mesHoy = () => hoy().slice(0, 7);
  const ahoraIso = () => { const d = new Date(), o = -d.getTimezoneOffset(), s = o >= 0 ? '+' : '-', a = Math.abs(o);
    return `${d.getFullYear()}-${dosD(d.getMonth() + 1)}-${dosD(d.getDate())}T${dosD(d.getHours())}:${dosD(d.getMinutes())}:${dosD(d.getSeconds())}${s}${dosD(Math.floor(a / 60))}:${dosD(a % 60)}`; };
  const hora = iso => { const d = iso ? new Date(iso) : new Date(); return isNaN(d) ? '' : d.toLocaleDateString('es-CR', { day: 'numeric', month: 'short' }) + ' ' + d.toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' }); };
  const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'o-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10);
  const sinT = s => String(s == null ? '' : s).normalize('NFD').replace(/[̀-ͯ]/g, '');
  const clave = s => sinT(s).trim().toUpperCase().replace(/\s+/g, ' ');
  const pk = (o, ...ks) => { if (!o) return null; for (const k of ks) if (o[k] != null && o[k] !== '') return o[k]; return null; };
  const si = v => v === true || /^(S[IÍ]|TRUE|1)$/i.test(String(v == null ? '' : v).trim());
  const lista = x => Array.isArray(x) ? x : x && typeof x === 'object' ? Object.entries(x).map(([k, v]) => Object.assign({ _k: k }, v)) : [];
  const dia = v => { if (!v) return null; const t = String(v); return /^\d{4}-\d{2}-\d{2}/.test(t) ? t.slice(0, 10) : null; };
  const copia = o => (typeof structuredClone === 'function' ? structuredClone(o) : JSON.parse(JSON.stringify(o)));

  /* ---------- maestros: datos_exportacion.json (acepta camelCase y los nombres de las tablas del libro) ---------- */
  const ESTADOS_RESPALDO = [      // solo si datos_exportacion.json no trae estados (T_ESTADOS_ORDEN al 24-nov)
    { estado: 'PROGRAMADO', prioridad: 5, pendiente: true, inventario: false, descripcion: 'OC recibida, todavía sin confirmar ni facturar.' },
    { estado: 'PARCIAL', prioridad: 4, pendiente: true, inventario: true, descripcion: 'Parte facturada, el resto en back order.' },
    { estado: 'EN TRANSITO', prioridad: 3, pendiente: true, inventario: true, descripcion: 'Ya salió de Brinova.' },
    { estado: 'ENTREGADO', prioridad: 2, pendiente: false, inventario: false, descripcion: 'Ya llegó al cliente.' },
    { estado: 'RETIRADA', prioridad: 1, pendiente: false, inventario: false, descripcion: 'Ya no va.' },
  ];
  const mmDe = v => { const n = +v; return isFinite(n) && n > 0 ? (n < 50 ? n * 1000 : n) : null; };
  function modelo(DX) {
    DX = DX || {};
    const M = { DX, clientes: new Map(), listaClientes: [], productos: new Map(), precios: new Map(), estados: new Map(), listaEstados: [], tc: [], contenedores: [], factor: null, respaldoEstados: false };
    lista(DX.clientes).forEach(c => {
      const cli = String(pk(c, 'cliente', 'CLIENTE', '_k') || '').trim(); if (!cli) return;
      const x = { cliente: cli, clase: String(pk(c, 'clase', 'CLASE') || '').trim().toUpperCase(), codCliente: pk(c, 'codCliente', 'COD. CLIENTE'), pais: pk(c, 'pais', 'PAIS') };
      M.clientes.set(clave(cli), x); M.listaClientes.push(x);
      const alias = pk(c, 'clienteTCustomer', 'CLIENTE_T_CUSTOMER'); if (alias && !M.clientes.has(clave(alias))) M.clientes.set(clave(alias), x);
    });
    M.listaClientes.sort((a, b) => a.cliente.localeCompare(b.cliente));
    lista(DX.productos).forEach(p => {
      const cod = String(pk(p, 'cod', 'COD. PRODUCTO', 'codigo', '_k') || '').trim().toUpperCase(); if (!cod) return;
      const hist = lista(pk(p, 'pzReglas', 'pzPorCajaHist', 'pzHist')).map(h => ({ clase: h.clase ? String(h.clase).toUpperCase() : null, desde: dia(pk(h, 'desde', 'vigenteDesde', 'VIGENTE_DESDE')), hasta: dia(pk(h, 'hasta', 'vigenteHasta', 'VIGENTE_HASTA')), pz: num(pk(h, 'pzPorCaja', 'pz', 'PIEZAS_POR_CAJA')) })).filter(h => h.pz > 0);
      M.productos.set(cod, {
        cod, desc: String(pk(p, 'descripcionBrinova', 'descBrinova', 'desc', 'descripcion', 'DESCRIPCION', 'DESCRIPCIÓN') || ''), cat: String(pk(p, 'categoria', 'cat', 'CATEGORIA', 'CATEGORÍA') || 'Sin categoría'),
        pz: num(pk(p, 'pzPorCajaTsku', 'pzPorCaja', 'piezasPorCaja', 'PIEZAS_POR_CAJA', 'PIEZAS_T_SKU')), pzHist: hist, pzFuente: pk(p, 'pzOrigen', 'pzFuente', 'fuentePz') || '',
        m3: num(pk(p, 'm3Caja', 'M3_CAJA')), largoCm: num(pk(p, 'largoCm', 'LARGO_CM')), anchoCm: num(pk(p, 'anchoCm', 'ANCHO_CM')), altoCm: num(pk(p, 'altoCm', 'ALTO_CM')), pesoKg: num(pk(p, 'pesoKg', 'PESO_KG')),
      });
    });
    lista(DX.precios).forEach(r => {
      const cli = pk(r, 'cliente', 'CLIENTE'), cod = String(pk(r, 'cod', 'COD. PRODUCTO', 'codigo') || '').trim().toUpperCase(), pr = num(pk(r, 'precioCajaUsd', 'precio', 'PRECIO'));
      if (!cli || !cod || pr == null) return;
      const k = clave(cli) + '|' + cod, a = M.precios.get(k) || [];
      a.push({ precio: pr, moneda: String(pk(r, 'moneda', 'MONEDA') || 'USD').toUpperCase(), desde: dia(pk(r, 'vigenteDesde', 'desde', 'VIGENTE_DESDE')), hasta: dia(pk(r, 'vigenteHasta', 'hasta', 'VIGENTE_HASTA')), fuente: pk(r, 'fuente', 'FUENTE') || '' });
      M.precios.set(k, a);
    });
    M.precios.forEach(a => a.sort((x, y) => String(y.desde || '').localeCompare(String(x.desde || ''))));
    let est = lista(DX.estados);
    if (!est.length) { est = ESTADOS_RESPALDO; M.respaldoEstados = true; }
    est.forEach(e => {
      const k = String(pk(e, 'estado', 'ESTADO', '_k') || '').trim().toUpperCase(); if (!k) return;
      const x = { estado: k, prioridad: num(pk(e, 'prioridad', 'PRIORIDAD')) || 0, descripcion: pk(e, 'descripcion', 'DESCRIPCION') || '',
        inventario: si(pk(e, 'cuentaComoInventario', 'inventario', 'CUENTA_COMO_INVENTARIO')), pendiente: si(pk(e, 'cuentaComoPendiente', 'pendiente', 'CUENTA_COMO_PENDIENTE')) };
      M.estados.set(k, x); M.listaEstados.push(x);
    });
    M.listaEstados.sort((a, b) => b.prioridad - a.prioridad);      // PROGRAMADO primero, como el flujo de una orden
    const tcs = Array.isArray(DX.tipoCambio) ? DX.tipoCambio : DX.tipoCambio ? [DX.tipoCambio] : [];
    M.tc = tcs.filter(t => !(t.usar === false || /^NO$/i.test(String(t.usar ?? t.USAR ?? t.USAR_PARA_MAESTROS ?? ''))))      // DATOS: solo filas con usar = true
      .map(t => ({ desde: dia(pk(t, 'vigenteDesde', 'desde', 'VIGENTE_DESDE')) || '0000-01-01', de: String(pk(t, 'de', 'MONEDA_ORIGEN') || 'USD').toUpperCase(), a: String(pk(t, 'a', 'MONEDA_DESTINO') || 'CRC').toUpperCase(), valor: num(pk(t, 'valor', 'TIPO_CAMBIO')) }))
      .filter(t => t.valor > 0 && t.de === 'USD' && t.a === 'CRC').sort((a, b) => b.desde.localeCompare(a.desde));
    M.contenedores = lista(DX.contenedores).map((x, i) => ({ id: String(pk(x, 'tipo', 'TIPO', 'id', '_k') || 'C' + i), nombre: String(pk(x, 'tipo', 'TIPO', 'nombre') || 'Contenedor ' + (i + 1)),
      largo: mmDe(pk(x, 'largoMm', 'largoM', 'LARGO_INT_M')), ancho: mmDe(pk(x, 'anchoMm', 'anchoM', 'ANCHO_INT_M')), alto: mmDe(pk(x, 'altoMm', 'altoM', 'ALTO_INT_M')),
      puertaAncho: mmDe(pk(x, 'puertaAnchoM', 'PUERTA_ANCHO_M')), puertaAlto: mmDe(pk(x, 'puertaAltoM', 'PUERTA_ALTO_M')), pesoMax: num(pk(x, 'cargaMaxKg', 'CARGA_MAX_KG', 'pesoMaxKg')),
      orden: num(pk(x, 'orden', 'ORDEN')) || i + 1, tarimas: num(pk(x, 'tarimas')), m3Util: num(pk(x, 'm3Util')), m3Tope: num(pk(x, 'm3Tope')) }))
      .filter(x => x.largo && x.ancho && x.alto).sort((a, b) => a.orden - b.orden);
    // 0.10.7: tarimas y tope de uso (datos_exportacion.json › tarima, PARAMETROS_RESTRICCION_FCST.xlsx › TARIMAS); FACTOR_LLENADO se retiró.
    // Sin tarima (un datos_exportacion.json de antes) se dibuja sin tarimas, con todo el volumen.
    const t = DX.tarima;
    M.tarima = t && num(t.largoM) > 0 && num(t.anchoM) > 0 && num(t.altoM) >= 0 && num(t.utilMax) > 0 ? t : null;
    return M;
  }
  const cliDe = (M, nombre) => M.clientes.get(clave(nombre)) || null;
  /* regla de DATOS (datos_exportacion.json › reglas.piezas): la regla de pzReglas que cubre la fecha; la de la clase de la orden gana a la
     que no tiene clase; si empatan, la de 'desde' más reciente; si ninguna, pzPorCajaTsku. Nunca lo que escribió Melissa. */
  function pzCaja(M, p, f, clase) {
    if (!p) return { pz: null };
    const cl = clase ? String(clase).toUpperCase() : null;
    const h = p.pzHist.filter(x => (!x.clase || x.clase === cl) && (!x.desde || x.desde <= f) && (!x.hasta || f <= x.hasta))
      .sort((a, b) => (b.clase ? 1 : 0) - (a.clase ? 1 : 0) || String(b.desde || '').localeCompare(String(a.desde || '')))[0];
    return h ? { pz: h.pz, fuente: 'T_FACTOR_SKU_HIST desde ' + fecha(h.desde) + (h.clase ? ' (' + h.clase + ')' : '') } : { pz: p.pz > 0 ? p.pz : null, fuente: p.pzFuente || 'T_SKU' };
  }
  function precioDe(M, cliente, cod, f) {
    const a = M.precios.get(clave(cliente) + '|' + cod) || [];
    const r = a.find(x => (!x.desde || x.desde <= f) && (!x.hasta || f <= x.hasta));
    if (r && r.moneda === 'CRC') {      // PRISMAR: lista en colones → USD = precio ÷ tipo de cambio vigente
      const tc = tcDe(M, f);
      return tc ? { precio: r.precio / tc.valor, desde: r.desde, hasta: r.hasta, fuente: r.fuente, crc: r.precio, tc: tc.valor } : { precio: null, motivo: 'precio en colones y no hay tipo de cambio' };
    }
    if (r) return { precio: r.precio, desde: r.desde, hasta: r.hasta, fuente: r.fuente };
    if (!a.length) return { precio: null, motivo: 'el cliente no tiene precio para este código en la lista' };
    const rangos = a.map(x => (x.desde ? 'desde ' + fecha(x.desde) : '') + (x.hasta ? ' hasta ' + fecha(x.hasta) : '')).join('; ');
    return { precio: null, motivo: `ningún precio vigente el ${fecha(f)} (la lista tiene: ${rangos})` };
  }
  function tcDe(M, f) { return M.tc.find(t => t.desde <= f) || M.tc[M.tc.length - 1] || null; }

  /* ---------- derivados ---------- */
  const fechaRef = o => dia(o.fechaOc) || (/^\d{4}-\d{2}$/.test(o.mesEmbarque || '') ? o.mesEmbarque + '-01' : hoy());      // DATOS: sin fechaOc, primer día del mes de embarque
  function derivarLinea(M, o, l) {
    const cod = String(l.cod || '').trim().toUpperCase(), p = cod ? M.productos.get(cod) : null, f = fechaRef(o);
    const ped = num(l.cajasPedidas) || 0, conf = num(l.cajasConfirmadas), confN = conf || 0;
    const cli = cliDe(M, o.cliente), pz = pzCaja(M, p, f, o.clase || (cli && cli.clase));
    const man = !!l.precioManual && num(l.precioCajaUsd) != null;
    const pr = man ? { precio: +l.precioCajaUsd, manual: true } : cod ? precioDe(M, o.cliente, cod, f) : { precio: null, motivo: 'sin código' };
    const precio = pr.precio, m3c = num(l.m3CajaManual) != null ? num(l.m3CajaManual) : p ? p.m3 : null;
    const av = [];
    if (!cod) av.push(['bad', 'Sin código']);
    else if (!p) av.push(['bad', 'Código desconocido']);
    if (p && !pz.pz) av.push(['warn', 'Sin piezas por caja']);
    if (precio == null && cod) av.push(['bad', 'Sin precio', pr.motivo]);
    if (cod && m3c == null) av.push(['warn', 'Sin m³']);
    if (!dia(o.fechaOc)) av.push(['info', 'Fecha OC supuesta', 'La orden no tiene fecha de OC: se usa el primer día del mes de embarque']);
    if (conf != null && conf > ped) av.push(['warn', 'Confirmadas > pedidas']);
    if (man) av.push(['info', 'Precio manual']);
    const bo = ped - confN;
    return { l, cod, p, desc: p ? p.desc : '', cat: p ? p.cat : 'Sin categoría', pz: pz.pz, pzFuente: pz.fuente, ped, conf, bo, fcst: num(l.cajasFcst),
      piezas: pz.pz ? ped * pz.pz : null, piezasConf: pz.pz ? confN * pz.pz : null, precio, precioInfo: pr,
      m3c, m3Oc: m3c != null ? ped * m3c : null, m3Fact: m3c != null ? confN * m3c : null,
      usdOc: precio != null ? ped * precio : null, usdFact: precio != null ? confN * precio : null, usdBo: precio != null ? bo * precio : null,
      cajasEnvio: confN > 0 ? confN : ped, avisos: av };
  }
  function derivarOrden(M, o) {
    const lineas = (o.lineas || []).map(l => derivarLinea(M, o, l)), tc = tcDe(M, fechaRef(o));
    const t = { cajas: 0, conf: 0, bo: 0, piezas: 0, m3Oc: 0, m3Fact: 0, usdOc: 0, usdFact: 0, usdBo: 0, sinPrecio: 0, sinM3: 0, desconocidos: 0, avisos: 0 };
    lineas.forEach(d => {
      t.cajas += d.ped; t.conf += d.conf || 0; t.bo += d.bo; t.piezas += d.piezas || 0;
      if (d.m3c != null) { t.m3Oc += d.m3Oc; t.m3Fact += d.m3Fact; } else t.sinM3++;
      if (d.precio != null) { t.usdOc += d.usdOc; t.usdFact += d.usdFact; t.usdBo += d.usdBo; } else t.sinPrecio++;
      if (!d.p) t.desconocidos++;
      t.avisos += d.avisos.filter(a => a[0] !== 'info').length;
    });
    return { o, cli: cliDe(M, o.cliente), lineas, tot: t, tc };
  }
  const estadoDe = (M, e) => M.estados.get(String(e || '').toUpperCase()) || null;

  /* ---------- indicadores para el portal del KAM (inventario en tránsito y pedidos programados) ----------
     Tránsito = estado con CUENTA_COMO_INVENTARIO = SI; cajas que viajan = confirmadas si hay, si no pedidas (igual que el generador).
     Programado = estado pendiente que no cuenta como inventario; cantidad = lo pedido. Fecha de llegada = ETA, si no fecha de
     embarque, si no el primer día del mes de embarque (la página del KAM decide con su corte si ya llegó). */
  function indicadores(M, doc) {
    const out = [];
    ((doc && doc.ordenes) || []).forEach(o => {
      const e = estadoDe(M, o.estado); if (!e) return;
      const prog = e.pendiente && !e.inventario; if (!e.inventario && !prog) return;
      const cli = cliDe(M, o.cliente), clase = String(o.clase || (cli && cli.clase) || '').toUpperCase(), f = fechaRef(o);
      const eta = dia(o.eta), emb = dia(o.fechaEmbarque), mes = /^\d{4}-\d{2}$/.test(o.mesEmbarque || '') ? o.mesEmbarque : null;
      const [lleg, fuente] = eta ? [eta, 'ETA'] : emb ? [emb, 'fecha de embarque'] : mes ? [mes + '-01', 'mes de embarque (primer día)'] : [null, 'sin fecha'];
      (o.lineas || []).forEach(l => {
        const cod = String(l.cod || '').trim().toUpperCase(); if (!cod) return;
        const p = M.productos.get(cod), pz = pzCaja(M, p, f, clase).pz, ped = num(l.cajasPedidas) || 0, conf = num(l.cajasConfirmadas) || 0, env = conf > 0 ? conf : ped;
        out.push({ orden: String(o.oc || ''), ordenId: o.id, cliente: o.cliente, clase, cod, desc: p ? p.desc : '', estado: e.estado,
          cuentaInventario: e.inventario, programado: prog, cajas: env, cajasPedidas: ped, cajasConfirmadas: conf || null, pzPorCaja: pz,
          pz: pz ? Math.round(env * pz) : 0, pzPedidas: pz ? Math.round(ped * pz) : 0, mesEmbarque: mes, eta, fechaEmbarque: emb,
          fechaLlegada: lleg, fechaLlegadaFuente: fuente, contenedor: o.contenedor || null, archivo: 'ordenes.json (web)' });
      });
    });
    return out;
  }

  /* ---------- pegar desde Excel (hoja BASE de Melissa) ----------
     Con encabezado: CLIENTE, OC, COD. SOFTLAND y CANTIDAD PEDIDA CAJAS (opcionales CANTIDAD CONFIRMADA CAJAS y FCST CAJAS).
     Sin encabezado: 4 columnas en ese orden, o la fila completa de BASE (CLIENTE=A, OC=B, COD=C, FCST=H, PEDIDA=L, CONFIRMADA=N). */
  function numPegado(t) {
    let s = String(t == null ? '' : t).trim().replace(/[\s ]/g, ''); if (!s || s === '-') return null;
    if (/^-?\d{1,3}([.,]\d{3})+$/.test(s)) s = s.replace(/[.,]/g, '');
    else if (/^-?\d+,\d+$/.test(s)) s = s.replace(',', '.');
    else if (/^-?\d{1,3}(,\d{3})+\.\d+$/.test(s)) s = s.replace(/,/g, '');
    else if (/^-?\d{1,3}(\.\d{3})+,\d+$/.test(s)) s = s.replace(/\./g, '').replace(',', '.');
    const n = +s; return isFinite(n) ? n : NaN;
  }
  function parsearPegado(texto) {
    const filas = String(texto || '').replace(/\r/g, '').split('\n').map(r => r.split('\t')).filter(r => r.some(c => c.trim()));
    if (!filas.length) return { lineas: [], errores: [], modo: '' };
    const h = filas[0].map(c => clave(c));
    let idx = null, desde = 0, modo = '';
    if (h.some(c => c === 'CLIENTE')) {
      const col = re => h.findIndex(c => re.test(c));
      idx = { cliente: col(/^CLIENTE$/), oc: col(/^(OC|ORDEN|ORDEN DE COMPRA)$/), cod: col(/^COD/), cajas: col(/^(CANTIDAD PEDIDA CAJAS|CAJAS PEDIDAS|CANTIDAD|CAJAS)$/),
        conf: col(/^(CANTIDAD CONFIRMADA CAJAS|CAJAS CONFIRMADAS|CONFIRMADAS)$/), fcst: col(/^(FCST CAJAS|CAJAS FCST)$/) };
      desde = 1; modo = 'encabezado';
      const falta = ['cliente', 'oc', 'cod', 'cajas'].filter(k => idx[k] < 0);
      if (falta.length) return { lineas: [], errores: ['Faltan columnas en el encabezado: ' + falta.map(k => ({ cliente: 'CLIENTE', oc: 'OC', cod: 'COD. SOFTLAND', cajas: 'CANTIDAD PEDIDA CAJAS' }[k])).join(', ')], modo };
    } else if (filas[0].length >= 12) { idx = { cliente: 0, oc: 1, cod: 2, cajas: 11, conf: 13, fcst: 7 }; modo = 'fila completa de BASE'; }
    else { idx = { cliente: 0, oc: 1, cod: 2, cajas: 3, conf: -1, fcst: -1 }; modo = '4 columnas'; }
    const lineas = [], errores = [];
    filas.slice(desde).forEach((r, i) => {
      const n = i + desde + 1, g = k => idx[k] >= 0 ? String(r[idx[k]] == null ? '' : r[idx[k]]).trim() : '';
      const cliente = g('cliente'), oc = g('oc'), cod = g('cod').toUpperCase(), cajas = numPegado(g('cajas')), conf = numPegado(g('conf')), fcst = numPegado(g('fcst'));
      if (!cliente && !oc && !cod && cajas == null) return;
      if (/^(TOTAL|TOTAL GENERAL)$/i.test(cliente)) return;
      if (!cliente || !oc) { errores.push(`Fila ${n}: falta ${!cliente ? 'CLIENTE' : 'OC'}`); return; }
      if (cajas == null || isNaN(cajas)) { errores.push(`Fila ${n} (${cliente} · OC ${oc}): la cantidad "${g('cajas')}" no es un número`); return; }
      lineas.push({ fila: n, cliente, oc, cod, cajas, conf: conf == null || isNaN(conf) ? null : conf, fcst: fcst == null || isNaN(fcst) || fcst === 0 ? null : fcst });
    });
    return { lineas, errores, modo };
  }

  /* ---------- historial: qué cambió entre dos versiones de una orden ---------- */
  const CAMPOS = [['cliente', 'cliente'], ['oc', 'OC'], ['fechaOc', 'fecha OC'], ['mesEmbarque', 'mes de embarque'], ['estado', 'estado'], ['contenedor', 'contenedor'], ['fechaEmbarque', 'fecha de embarque'], ['eta', 'ETA'], ['notas', 'notas']];
  const vTxt = v => v == null || v === '' ? '—' : String(v);
  function cambios(a, b) {
    const out = [];
    CAMPOS.forEach(([k, n]) => { if (vTxt(a[k]) !== vTxt(b[k])) out.push(k === 'notas' ? 'cambió las notas' : `${n}: ${vTxt(a[k])} → ${vTxt(b[k])}`); });
    const la = new Map(), lb = new Map();
    (a.lineas || []).forEach((l, i) => la.set(l.cod || '#' + i, l)); (b.lineas || []).forEach((l, i) => lb.set(l.cod || '#' + i, l));
    lb.forEach((l, k) => { if (!la.has(k)) out.push(`agregó ${l.cod || 'una línea sin código'} (${fN(l.cajasPedidas)} cajas)`); });
    la.forEach((l, k) => { if (!lb.has(k)) out.push(`quitó ${l.cod || 'una línea sin código'}`); });
    lb.forEach((l, k) => {
      const x = la.get(k); if (!x) return;
      [['cajasPedidas', 'pedidas'], ['cajasConfirmadas', 'confirmadas'], ['cajasFcst', 'FCST']].forEach(([c, n]) => { if (vTxt(x[c]) !== vTxt(l[c])) out.push(`${l.cod}: ${n} ${vTxt(x[c])} → ${vTxt(l[c])}`); });
      if (!!x.precioManual !== !!l.precioManual || (l.precioManual && vTxt(x.precioCajaUsd) !== vTxt(l.precioCajaUsd))) out.push(`${l.cod}: ${l.precioManual ? 'precio manual USD ' + vTxt(l.precioCajaUsd) : 'vuelve al precio de lista'}`);
    });
    return out;
  }

  /* Conflicto dentro del editor: se aplican SOLO los campos que cambió esta persona (base → mío) sobre la versión que guardó la otra
     (suyo). Si los dos cambiaron el mismo campo, queda el valor de la otra persona y se informa: nunca se pisa lo que otro guardó. */
  const CAMPOS_L = ['cajasPedidas', 'cajasConfirmadas', 'cajasFcst', 'precioCajaUsd', 'precioManual'];
  function combinar(base, mio, suyo) {
    const out = copia(suyo), choques = [], igual = (a, b) => vTxt(a) === vTxt(b);
    CAMPOS.forEach(([k, n]) => {
      if (igual(mio[k], base[k])) return;                    // no lo toqué: queda lo suyo
      if (igual(suyo[k], base[k]) || igual(suyo[k], mio[k])) out[k] = mio[k];
      else choques.push(`${n}: quedó «${vTxt(suyo[k])}» (tu valor: «${vTxt(mio[k])}»)`);
    });
    const key = (l, i) => l.cod || '#' + i, mapa = ls => new Map((ls || []).map((l, i) => [key(l, i), l]));
    const B = mapa(base.lineas), Mi = mapa(mio.lineas), Su = mapa(suyo.lineas);
    const lin = (out.lineas || []).slice();
    Mi.forEach((l, k) => {
      const b = B.get(k), s = Su.get(k);
      if (!b) { if (!s) lin.push(copia(l)); else choques.push(`${l.cod}: la otra persona también la agregó; quedó su línea`); return; }
      if (!s) { choques.push(`${l.cod}: la otra persona quitó esta línea; no se volvió a agregar`); return; }
      const x = lin.find((y, i) => key(y, i) === k);
      CAMPOS_L.forEach(c => {
        if (igual(l[c], b[c])) return;
        if (igual(s[c], b[c]) || igual(s[c], l[c])) x[c] = l[c];
        else choques.push(`${l.cod} · ${c === 'cajasPedidas' ? 'pedidas' : c === 'cajasConfirmadas' ? 'confirmadas' : c === 'cajasFcst' ? 'FCST' : 'precio'}: quedó ${vTxt(s[c])} (tu valor: ${vTxt(l[c])})`);
      });
    });
    B.forEach((b, k) => {                                     // líneas que quité yo
      if (Mi.has(k)) return; const s = Su.get(k); if (!s) return;
      if (CAMPOS_L.every(c => igual(s[c], b[c]))) { const i = lin.findIndex((y, j) => key(y, j) === k); if (i >= 0) lin.splice(i, 1); }
      else choques.push(`${b.cod}: la quitaste, pero la otra persona la cambió; quedó su línea`);
    });
    out.lineas = lin;
    return { orden: out, choques };
  }

  /* ======================================================================================================
     Pantalla
     ====================================================================================================== */
  const CSS = `
body.modo-ordenes>header.top:not(#ord-top),body.modo-ordenes>section.filtros:not(#ord-filtros),body.modo-ordenes>main:not(#ord-main){display:none!important}
#ord-app{min-height:100vh}
#ord-top .who h1{font-size:var(--fs-20)}
#ord-top .who small{font-size:var(--fs-12)}
#ord-top .btn{padding:5px 10px;font-size:var(--fs-12)}
.ord-f{display:flex;flex-direction:column;gap:4px;font-size:var(--fs-12);font-weight:600;color:var(--ink-3);min-width:0}
.ord-f select,.ord-f input,.ord-f textarea{border:1px solid var(--line-2);background:var(--surface);border-radius:8px;padding:6px 10px;min-height:var(--target);font-size:var(--fs-14);color:var(--ink);font-weight:400;min-width:0}
.ord-f textarea{min-height:60px;resize:vertical}
.ord-f :user-invalid,.ord-f [aria-invalid="true"]{border-color:var(--bad);background:var(--bad-bg)}
.ord-f .req::after{content:" *";color:var(--bad)}
#ord-filtros .wrap{align-items:flex-end}
.ord-mes{display:flex;flex-direction:column;gap:10px}
.ord-mes-h{display:flex;flex-wrap:wrap;gap:6px 14px;align-items:baseline}
.ord-mes-h h2{font-size:var(--fs-16)}
.ord-mes-h .der{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}
.ord-cont{container:ordtab/inline-size}
.tbl.ord-tab td.l,.tbl.ord-tab th.l{text-align:left}
.tbl.ord-tab select{border:1px solid var(--line-2);border-radius:6px;padding:3px 6px;background:var(--surface);min-height:var(--target);font-size:var(--fs-13)}
.ord-acc{display:flex;gap:6px;justify-content:flex-end;flex-wrap:wrap}
.ord-acc .btn{padding:4px 10px;font-size:var(--fs-12)}
.ord-av{display:flex;gap:4px;flex-wrap:wrap}
@container ordtab (width < 700px){
  .tbl.ord-tab,.tbl.ord-tab tbody,.tbl.ord-tab tr,.tbl.ord-tab td,.tbl.ord-tab th{display:block}
  .tbl.ord-tab thead{display:none}
  .tbl.ord-tab tr{border-bottom:1px solid var(--line-2);padding:8px 0}
  .tbl.ord-tab td,.tbl.ord-tab th{border:0;padding:3px 12px;text-align:left;white-space:normal}
  .tbl.ord-tab td[data-l]::before{content:attr(data-l) ": ";color:var(--ink-3);font-size:var(--fs-12)}
  .tbl.ord-tab tbody th{font-size:var(--fs-14)}
  .tbl.ord-tab tfoot{display:block}
  .ord-acc{justify-content:flex-start}
}
.ord-piv td.l,.ord-piv th.l{text-align:left}
.ord-piv tr.cli>*{background:var(--surface-2);font-weight:600}
.ord-piv tr.cat th{padding-left:34px;font-weight:400}
.ord-piv button.exp{all:unset;cursor:pointer;display:inline-flex;gap:6px;align-items:center;min-height:var(--target)}
.ord-piv button.exp:focus-visible{outline:2px solid var(--accent);outline-offset:2px}
.ord-piv button.exp::before{content:"▸";display:inline-block;width:12px;transition:transform .15s}
.ord-piv button.exp[aria-expanded="true"]::before{transform:rotate(90deg)}
.ord-piv tbody th{position:sticky;left:0;background:var(--surface);z-index:1}
.ord-piv tr.cli th{background:var(--surface-2)}
.ord-piv tfoot th{position:sticky;left:0}
@media (prefers-reduced-motion:reduce){.ord-piv button.exp::before{transition:none}}
.ord-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px 14px;border:0;padding:0;margin:0}
.ord-grid .ancho{grid-column:1/-1}
.ord-lin input{border:1px solid var(--line-2);border-radius:6px;padding:4px 6px;min-height:var(--target);font-size:var(--fs-13);background:var(--surface);width:100%;min-width:0;text-align:right;font-variant-numeric:tabular-nums}
.ord-lin input.cod{text-align:left;min-width:150px}
.ord-lin td{vertical-align:top}
.ord-lin td.desc{white-space:normal;min-width:200px;max-width:320px;text-align:left}
.ord-lin td.desc small{display:block;color:var(--ink-3)}
.ord-lin .w{width:86px}
.ord-lin .x{all:unset;cursor:pointer;color:var(--ink-3);padding:4px 8px;border-radius:6px;min-height:var(--target)}
.ord-lin .x:hover{color:var(--bad)}
.ord-lin .x:focus-visible{outline:2px solid var(--accent)}
.ord-pie{display:flex;gap:8px;flex-wrap:wrap;align-items:center;position:sticky;bottom:0;background:var(--bg);padding:10px 0 4px;border-top:1px solid var(--line)}
.ord-pie .der{margin-left:auto;display:flex;gap:8px;flex-wrap:wrap}
.btn.peligro{color:var(--bad);border-color:#E9B7B2}
.ord-hist{font-size:var(--fs-13)}
.ord-hist ol{margin:8px 0 0;padding-left:18px;display:flex;flex-direction:column;gap:4px}
.ord-hist small{color:var(--ink-3)}
.ord-res{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:var(--sp-16)}      /* rediseño 8-dic: el estilo de .ui-card (etiqueta 12/500, cifra 24/600, nota 12) */
.ord-res>div{border:1px solid var(--line);border-radius:var(--r);padding:var(--sp-16);background:var(--surface);display:flex;flex-direction:column;gap:var(--sp-4);min-width:0}
.ord-res span{font-size:var(--fs-12);font-weight:500;color:var(--ink-3)} .ord-res b{font-size:var(--fs-24);font-weight:600;font-variant-numeric:tabular-nums} .ord-res small{font-size:var(--fs-12);color:var(--ink-3)}
@media (max-width:900px){.ord-res{grid-template-columns:repeat(2,minmax(0,1fr))}}
#ord-pg textarea{width:100%;min-height:140px;font:var(--fs-12)/1.4 ui-monospace,Consolas,monospace;border:1px solid var(--line-2);border-radius:8px;padding:8px;background:var(--surface)}
.ord-vacio{padding:24px;text-align:center;color:var(--ink-3)}
.ord-est-b{display:flex;flex-direction:column;gap:12px}
.ord-est-b .row{display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap}
.vh{position:absolute;clip-path:inset(50%);width:1px;height:1px;margin:-1px;overflow:hidden;white-space:nowrap;border:0;padding:0}
@media (max-width:640px){#ord-top .ciclo{display:none}.ord-pie .der{margin-left:0}}
`;
  const PAL = ['#149CDC', '#D9661A', '#1A7F37', '#6250D6', '#C5281C', '#B07A00', '#2E8B8B', '#D35D8A', '#5D6A73', '#7A9A01'];

  function iniciar(opc) {
    const A = opc.almacen, persona = opc.persona || { nombre: '?' };
    const S = { DX: null, M: null, doc: null, etag: null, vista: 'lista', mes: '', estados: new Set(), moneda: 'USD', abiertos: new Set(), ed: null, c3: { tipo: null, orden: '', idx: 0, escena: null, plan: null }, guardando: false, soloLectura: false };
    const $ = s => document.querySelector(s);
    /* ---------- estructura ---------- */
    const st = document.createElement('style'); st.textContent = CSS; document.head.appendChild(st);
    document.body.classList.add('modo-ordenes'); document.body.classList.remove('cargando');
    document.title = 'Órdenes de exportación';
    const raiz = document.createElement('div'); raiz.id = 'ord-app';
    raiz.innerHTML = `
<header class="top" id="ord-top"><div class="wrap">
  <div class="who"><small>Brinova · Exportación</small><h1>Órdenes de exportación</h1></div>
  <div class="ciclo" id="ord-sub"></div>
  <div class="spacer"></div>
  <div class="estado" id="ord-estado" role="status"><span class="dot"></span><span>Cargando…</span></div>
  <div class="persona"><span>${esc(persona.nombre)}</span></div>
  ${opc.volver ? '<button type="button" class="btn" id="ord-volver">Volver al forecast</button>' : ''}
  ${opc.salir ? '<button type="button" class="btn" id="ord-salir">Salir</button>' : ''}
</div></header>
<section class="filtros" id="ord-filtros" aria-label="Filtros"><div class="wrap">
  <div class="seg" role="group" aria-label="Vista">
    <button type="button" data-ov="lista" aria-pressed="true">Órdenes</button>
    <button type="button" data-ov="pivot" aria-pressed="false">Resumen órdenes</button>
    <button type="button" data-ov="c3" aria-pressed="false">Contenedor</button>
  </div>
  <label class="ord-f"><span>Mes de embarque</span><select id="ord-f-mes"></select></label>
  <div class="ord-f"><span id="ord-f-est-l">Estado</span><div class="chips" id="ord-f-est" role="group" aria-labelledby="ord-f-est-l"></div></div>
  <div class="spacer"></div>
  <button type="button" class="btn" id="ord-pegar">Pegar desde Excel</button>
  <button type="button" class="btn pri" id="ord-nueva">Nueva orden</button>
</div></section>
<main class="wrap" id="ord-main">
  <div id="ord-aviso" role="status"></div>
  <section class="view" id="ord-v-lista"></section>
  <section class="view" id="ord-v-pivot" hidden></section>
  <section class="view" id="ord-v-c3" hidden></section>
</main>
<dialog class="det" id="ord-ed" aria-labelledby="ord-ed-t" closedby="none"></dialog>
<dialog class="det" id="ord-pg" aria-labelledby="ord-pg-t" closedby="any"></dialog>
<dialog class="dx" id="ord-est" aria-labelledby="ord-est-t" closedby="any"></dialog>
<datalist id="ord-dl-prod"></datalist>
<datalist id="ord-dl-cont"></datalist>
<div class="toast" id="ord-toast" role="status" hidden></div>`;
    document.body.appendChild(raiz);
    const toast = t => { const el = $('#ord-toast'); el.textContent = t; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => { el.hidden = true; }, 3200); };
    const estado = (t, c) => { $('#ord-estado').innerHTML = `<span class="dot ${c || ''}"></span><span>${esc(t)}</span>`; };
    const aviso = (html, tipo) => { $('#ord-aviso').innerHTML = html ? `<p class="aviso ${tipo || ''}" style="margin:8px 0">${html}</p>` : ''; };
    if (opc.volver) $('#ord-volver').onclick = opc.volver;
    if (opc.salir) $('#ord-salir').onclick = opc.salir;

    /* ---------- carga ---------- */
    async function cargar() {
      estado('Cargando…', 'pend');
      let dx, od;
      try { [dx, od] = await Promise.all([A.leerDatos(), A.leerOrdenes()]); }
      catch (e) { estado('No se pudo leer OneDrive', 'err'); aviso(`No se pudieron leer las órdenes: ${esc(e.message || e)}. Revisá la conexión o pedí a BI acceso a la carpeta EXPORTACION.`, 'bad'); return; }
      if (!dx) { estado('Falta datos_exportacion.json', 'err'); aviso('La carpeta EXPORTACION no tiene <b>datos_exportacion.json</b> (clientes, precios, productos y contenedores). BI lo publica con el generador; sin él no se pueden calcular precios ni m³.', 'bad'); }
      S.DX = dx ? dx.datos : {}; S.M = modelo(S.DX);
      ponerDoc(od);
      llenarListas();
      if (S.M.respaldoEstados) aviso('datos_exportacion.json no trae T_ESTADOS_ORDEN: se usan los estados del 24-nov (PROGRAMADO, PARCIAL, EN TRANSITO, ENTREGADO, RETIRADA).', 'nota');
      if (!S.mes) { const ms = mesesDoc(); S.mes = ms.includes(mesHoy()) ? mesHoy() : ''; }
      estado(S.doc.actualizado ? 'Al día · ' + hora(S.doc.actualizado) + (S.doc.actualizadoPor ? ' · ' + S.doc.actualizadoPor : '') : 'Sin órdenes guardadas todavía', 'ok');
      pintar();
    }
    function ponerDoc(od) {
      S.doc = od && od.datos && Array.isArray(od.datos.ordenes) ? od.datos : { version: 'ordenes-v1', actualizado: null, actualizadoPor: null, ordenes: [] };
      S.etag = od ? od.etag : null;
      $('#ord-sub').textContent = `${S.doc.ordenes.length} ${S.doc.ordenes.length === 1 ? 'orden' : 'órdenes'}` + (S.DX && S.DX.generado ? ' · maestros del ' + hora(S.DX.generado) : '');
    }
    function llenarListas() {
      $('#ord-dl-prod').innerHTML = [...S.M.productos.values()].sort((a, b) => a.desc.localeCompare(b.desc)).map(p => `<option value="${esc(p.cod + ' · ' + p.desc)}"></option>`).join('');
      $('#ord-dl-cont').innerHTML = S.M.contenedores.map(k => `<option value="${esc(k.id)}"></option>`).join('');
    }
    const mesesDoc = () => [...new Set(S.doc.ordenes.map(o => o.mesEmbarque || ''))].sort().reverse();

    /* ---------- guardar con eTag: nunca pisa lo que otra persona guardó ---------- */
    async function guardar(mut, okMsg) {
      if (S.guardando) { toast('Espere: se está guardando el cambio anterior'); return false; }
      const nuevo = copia(S.doc); mut(nuevo);
      nuevo.version = 'ordenes-v1'; nuevo.actualizado = ahoraIso(); nuevo.actualizadoPor = persona.nombre;
      S.guardando = true; estado('Guardando…', 'pend'); document.body.classList.add('ord-guardando');
      try {
        const et = await A.escribirOrdenes(nuevo, S.etag);
        S.doc = nuevo; S.etag = et || null; ponerDoc({ datos: nuevo, etag: S.etag });
        estado('Guardado · ' + hora(nuevo.actualizado), 'ok'); aviso('');
        if (okMsg) toast(okMsg);
        pintar(); return true;
      } catch (e) {
        if (e.status === 412 || e.status === 409) {
          let rem = null; try { rem = await A.leerOrdenes(); } catch (e2) { }
          ponerDoc(rem); pintar();
          const quien = S.doc.actualizadoPor ? `${esc(S.doc.actualizadoPor)}, ${esc(hora(S.doc.actualizado))}` : 'otra pestaña o persona';
          aviso(`<b>No se guardó tu cambio.</b> Otra persona guardó las órdenes antes (${quien}). Se cargó la versión más reciente; revisá y volvé a guardar. Nada de lo que guardaron se perdió.`, 'bad');
          estado('Recargado: había cambios de otra persona', 'err');
          return 'conflicto';
        }
        if (e.status === 403 || e.status === 401 || e.code === 'permission_denied') {
          S.soloLectura = true; estado('Solo lectura: sin permiso para guardar', 'err');
          aviso('Tu cuenta puede ver las órdenes pero no guardarlas. Pedí a BI permiso de <b>edición</b> en la carpeta EXPORTACION.', 'bad');
          return false;
        }
        estado('No se pudo guardar', 'err'); aviso(`No se pudo guardar: ${esc(e.message || e)}. Tu cambio sigue en pantalla; probá de nuevo.`, 'bad');
        return false;
      } finally { S.guardando = false; document.body.classList.remove('ord-guardando'); }
    }

    /* ---------- filtros ---------- */
    function pintarFiltros() {
      const ms = mesesDoc(); if (S.mes && !ms.includes(S.mes)) ms.unshift(S.mes);
      $('#ord-f-mes').innerHTML = `<option value=""${S.mes === '' ? ' selected' : ''}>Todos los meses</option>` + [...new Set(ms)].sort().reverse().map(m => `<option value="${esc(m || '__sin')}"${m === S.mes ? ' selected' : ''}>${esc(mll(m))}</option>`).join('');
      const cnt = e => S.doc.ordenes.filter(o => (o.estado || '').toUpperCase() === e && pasaMes(o)).length;
      $('#ord-f-est').innerHTML = S.M.listaEstados.map(e => `<button type="button" class="chip" data-oest="${esc(e.estado)}" aria-pressed="${S.estados.has(e.estado)}">${esc(cap(e.estado))} <span class="muted">${cnt(e.estado)}</span></button>`).join('');
      document.querySelectorAll('[data-ov]').forEach(b => b.setAttribute('aria-pressed', b.dataset.ov === S.vista));
      $('#ord-nueva').disabled = $('#ord-pegar').disabled = S.soloLectura;
    }
    const cap = s => String(s || '').charAt(0) + String(s || '').slice(1).toLowerCase();
    const pasaMes = o => !S.mes || (S.mes === '__sin' ? !o.mesEmbarque : o.mesEmbarque === S.mes);
    const pasa = o => pasaMes(o) && (!S.estados.size || S.estados.has((o.estado || '').toUpperCase()));
    const visibles = () => S.doc.ordenes.filter(pasa);
    function pillEstado(e) { const x = estadoDe(S.M, e); const c = !x ? 'bad' : x.inventario ? 'acc' : x.pendiente ? 'warn' : 'good'; return `<span class="pill ${c}" title="${esc(x ? x.descripcion + (x.inventario ? ' Cuenta como inventario en tránsito.' : x.pendiente ? ' Pedido programado: no suma al inventario.' : '') : 'Estado que no está en T_ESTADOS_ORDEN')}">${esc(e || 'sin estado')}</span>`; }
    const pillsAv = avs => avs.map(a => `<span class="pill ${a[0]}"${a[2] ? ` title="${esc(a[2])}"` : ''}>${esc(a[1])}</span>`).join('');
    function resumenAvisos(d) {
      const g = new Map(); d.lineas.forEach(x => x.avisos.forEach(a => { if (a[0] !== 'info') g.set(a[1], [a[0], (g.get(a[1]) || [a[0], 0])[1] + 1]); }));
      return [...g.entries()].map(([t, [c, n]]) => [c, `${n} ${t.toLowerCase()}`]);
    }

    /* ---------- vista: lista de órdenes por mes de embarque ---------- */
    function pintarLista() {
      const box = $('#ord-v-lista'), os = visibles();
      if (!S.doc.ordenes.length) { box.innerHTML = `<section class="panel ord-vacio"><p><b>Todavía no hay órdenes.</b></p><p>Creá una con <b>Nueva orden</b> o pegá las filas de la hoja BASE de tu Excel con <b>Pegar desde Excel</b>.</p></section>`; return; }
      if (!os.length) { box.innerHTML = `<section class="panel ord-vacio">No hay órdenes con estos filtros.</section>`; return; }
      const porMes = new Map(); os.forEach(o => { const k = o.mesEmbarque || ''; if (!porMes.has(k)) porMes.set(k, []); porMes.get(k).push(o); });
      box.innerHTML = [...porMes.entries()].sort((a, b) => String(b[0]).localeCompare(String(a[0]))).map(([m, xs]) => {
        const ds = xs.map(o => derivarOrden(S.M, o)).sort((a, b) => a.o.cliente.localeCompare(b.o.cliente) || String(a.o.oc).localeCompare(String(b.o.oc)));
        const T = ds.reduce((t, d) => { ['cajas', 'conf', 'usdOc', 'm3Oc', 'sinPrecio', 'sinM3', 'avisos'].forEach(k => { t[k] += d.tot[k]; }); t.lin += d.lineas.length; return t; }, { cajas: 0, conf: 0, usdOc: 0, m3Oc: 0, sinPrecio: 0, sinM3: 0, avisos: 0, lin: 0 });
        const idt = 'ord-m-' + (m || 'sin');
        return `<section class="panel ord-mes" aria-labelledby="${idt}">
          <div class="ord-mes-h"><h2 id="${idt}">${esc(mll(m))}</h2>
            <span class="muted">${ds.length} ${ds.length === 1 ? 'orden' : 'órdenes'} · ${fN(T.lin)} líneas · <b>${fN(T.cajas)}</b> cajas · <b>${fUsd(T.usdOc)}</b> · <b>${fM3(T.m3Oc)}</b> m³${T.sinPrecio ? ` · <span class="warn">${T.sinPrecio} sin precio</span>` : ''}${T.sinM3 ? ` · <span class="warn">${T.sinM3} sin m³</span>` : ''}</span>
            <span class="der"><button type="button" class="btn" data-oc3mes="${esc(m)}">Ver el mes en contenedor</button></span></div>
          <div class="ord-cont"><div class="tw" role="region" tabindex="0" aria-labelledby="${idt}"><table class="tbl ord-tab"><thead><tr>
            <th class="l" scope="col">Cliente · OC</th><th class="l" scope="col">Estado</th><th scope="col">Líneas</th><th scope="col">Cajas</th><th scope="col">Confirmadas</th><th scope="col">Valor OC</th><th scope="col">m³ OC</th><th class="l" scope="col">Contenedor · ETA</th><th class="l" scope="col">Avisos</th><th scope="col"><span class="vh">Acciones</span></th></tr></thead><tbody>
            ${ds.map(d => { const o = d.o; return `<tr>
              <th class="l" scope="row">${esc(o.cliente)} · OC ${esc(o.oc)}<small class="muted" style="display:block;font-weight:400">${esc(d.cli ? d.cli.clase : 'cliente desconocido')} · OC del ${esc(fecha(o.fechaOc))}</small></th>
              <td class="l" data-l="Estado">${S.soloLectura ? pillEstado(o.estado) : `<select data-oestado="${esc(o.id)}" aria-label="Estado de la OC ${esc(o.oc)} de ${esc(o.cliente)}">${S.M.listaEstados.map(e => `<option value="${esc(e.estado)}"${e.estado === (o.estado || '').toUpperCase() ? ' selected' : ''}>${esc(e.estado)}</option>`).join('')}${estadoDe(S.M, o.estado) ? '' : `<option selected>${esc(o.estado || '')}</option>`}</select>`}</td>
              <td data-l="Líneas">${fN(d.lineas.length)}</td><td data-l="Cajas">${fN(d.tot.cajas)}</td><td data-l="Confirmadas">${d.tot.conf ? fN(d.tot.conf) : '—'}</td>
              <td data-l="Valor OC">${fUsd(d.tot.usdOc)}${d.tot.sinPrecio ? '<small class="warn" style="display:block">sin ' + d.tot.sinPrecio + ' línea' + (d.tot.sinPrecio > 1 ? 's' : '') + '</small>' : ''}</td>
              <td data-l="m³ OC">${fM3(d.tot.m3Oc)}</td>
              <td class="l" data-l="Contenedor · ETA">${esc(o.contenedor || '—')}${o.eta ? ' · ETA ' + esc(fecha(o.eta)) : ''}</td>
              <td class="l" data-l="Avisos"><span class="ord-av">${pillsAv(resumenAvisos(d)) || '<span class="muted">—</span>'}</span></td>
              <td><span class="ord-acc"><button type="button" class="btn" data-oedit="${esc(o.id)}">${S.soloLectura ? 'Ver' : 'Editar'}</button><button type="button" class="btn" data-oc3="${esc(o.id)}">Contenedor</button></span></td></tr>`; }).join('')}
          </tbody></table></div></div></section>`;
      }).join('');
    }

    /* ---------- vista: RESUMEN ORDENES (cliente × categoría) ---------- */
    function pintarPivot() {
      const box = $('#ord-v-pivot'), ds = visibles().map(o => derivarOrden(S.M, o));
      const crc = S.moneda === 'CRC', g = new Map(), tcs = new Map();
      const T = () => ({ cajas: 0, usdOc: 0, usdFact: 0, usdBo: 0, m3Oc: 0, m3Fact: 0, sinP: 0, sinM: 0 });
      const tot = T(), problemas = [];
      ds.forEach(d => {
        const tc = d.tc ? d.tc.valor : null; if (crc && d.tc) tcs.set(d.tc.desde + '|' + d.tc.valor, d.tc);
        const cli = d.o.cliente; if (!g.has(cli)) g.set(cli, { t: T(), cats: new Map() });
        const G = g.get(cli);
        d.lineas.forEach(x => {
          if (!G.cats.has(x.cat)) G.cats.set(x.cat, T());
          const k = crc ? (tc || 0) : 1;
          [G.t, G.cats.get(x.cat), tot].forEach(t => {
            t.cajas += x.ped;
            if (x.precio != null && (!crc || tc)) { t.usdOc += x.usdOc * k; t.usdFact += x.usdFact * k; t.usdBo += x.usdBo * k; } else t.sinP++;
            if (x.m3c != null) { t.m3Oc += x.m3Oc; t.m3Fact += x.m3Fact; } else t.sinM++;
          });
          if (x.precio == null || x.m3c == null || !x.p) problemas.push([d.o, x]);
        });
      });
      const fV = v => crc ? fCrc(v) : fUsd(v), mon = crc ? '₡' : 'USD';
      const celdas = t => `<td>${fN(t.cajas)}</td><td>${fV(t.usdOc)}${t.sinP ? `<small class="warn" title="${t.sinP} línea(s) sin precio no suman">*</small>` : ''}</td><td>${fV(t.usdFact)}</td><td>${fV(t.usdBo)}</td><td>${fM3(t.m3Oc)}${t.sinM ? `<small class="warn" title="${t.sinM} línea(s) sin m³ no suman">*</small>` : ''}</td><td>${fM3(t.m3Fact)}</td>`;
      const filas = [...g.entries()].sort((a, b) => b[1].t.usdOc - a[1].t.usdOc).map(([cli, G], i) => {
        const id = 'ord-pc-' + i, ab = S.abiertos.has(cli);
        return `<tr class="cli"><th class="l" scope="row"><button type="button" class="exp" aria-expanded="${ab}" aria-controls="${[...G.cats.keys()].map((_, j) => id + '-' + j).join(' ')}" data-opiv="${esc(cli)}">${esc(cli)}</button></th>${celdas(G.t)}</tr>`
          + [...G.cats.entries()].sort((a, b) => b[1].usdOc - a[1].usdOc).map(([cat, t], j) => `<tr class="cat" id="${id}-${j}"${ab ? '' : ' hidden'}><th class="l" scope="row">${esc(cat)}</th>${celdas(t)}</tr>`).join('');
      }).join('');
      const tcTxt = crc ? (tcs.size ? 'Tipo de cambio de T_TIPO_CAMBIO vigente en la fecha de cada OC: ' + [...tcs.values()].map(t => '₡' + nf2.format(t.valor) + ' desde ' + fecha(t.desde)).join('; ') + '.' : 'Sin tipo de cambio en datos_exportacion.json: no se puede mostrar en colones.') : '';
      const filtro = (S.mes ? mll(S.mes) : 'todos los meses') + (S.estados.size ? ' · ' + [...S.estados].map(cap).join(', ') : ' · todos los estados');
      box.innerHTML = `<section class="panel" aria-labelledby="ord-piv-t">
        <div class="panel-h"><h2 id="ord-piv-t">Resumen órdenes</h2><span class="nota">${esc(filtro)} · ${ds.length} ${ds.length === 1 ? 'orden' : 'órdenes'}</span>
          <span class="der"><span class="seg" role="group" aria-label="Moneda"><button type="button" data-omon="USD" aria-pressed="${!crc}">USD</button><button type="button" data-omon="CRC" aria-pressed="${crc}">Colones (₡)</button></span>
          <button type="button" class="chip" data-opivtodo="1">Expandir todo</button><button type="button" class="chip" data-opivtodo="0">Contraer todo</button></span></div>
        <div class="ord-res" style="margin-bottom:12px">
          <div><span>Cajas OC</span><b>${fN(tot.cajas)}</b><small>${fN(ds.reduce((a, d) => a + d.lineas.length, 0))} líneas</small></div>
          <div><span>Valor OC</span><b>${fV(tot.usdOc)}</b><small>${tot.sinP ? tot.sinP + ' línea(s) sin precio no suman' : 'todas las líneas con precio'}</small></div>
          <div><span>Monto BO</span><b>${fV(tot.usdBo)}</b><small>Factura: ${fV(tot.usdFact)}</small></div>
          <div><span>M3 OC</span><b>${fM3(tot.m3Oc)}</b><small>${tot.sinM ? tot.sinM + ' línea(s) sin m³ no suman' : 'Factura: ' + fM3(tot.m3Fact) + ' m³'}</small></div>
        </div>
        ${crc ? `<p class="small muted" style="margin-bottom:8px">${esc(tcTxt)}</p>` : ''}
        ${ds.length ? `<div class="tw" role="region" tabindex="0" aria-labelledby="ord-piv-t"><table class="tbl ord-piv"><thead><tr><th class="l" scope="col">Cliente / categoría</th><th scope="col">Cajas OC</th><th scope="col">Valor OC (${mon})</th><th scope="col">Valor factura (${mon})</th><th scope="col">Monto BO (${mon})</th><th scope="col">M3 OC</th><th scope="col">M3 factura</th></tr></thead>
          <tbody>${filas}</tbody><tfoot><tr><th class="l" scope="row">Total general</th>${celdas(tot)}</tr></tfoot></table></div>` : '<p class="ord-vacio">No hay órdenes con estos filtros.</p>'}
        <p class="small muted" style="margin-top:8px">Valor OC = cajas pedidas × precio · Valor factura = cajas confirmadas × precio · Monto BO = (pedidas − confirmadas) × precio · M3 = m³ por caja (T_EMPAQUES) × cajas. Precio de T_PRECIOS_EXPORTACION vigente en la fecha de la OC. * = hay líneas que no suman (ver abajo).</p>
        ${problemas.length ? `<details class="ord-hist" style="margin-top:8px"><summary><b>${problemas.length} línea(s) con aviso</b> (no suman en valor o en m³)</summary><div class="tw" style="margin-top:8px"><table class="tbl"><thead><tr><th class="l">Cliente · OC</th><th class="l">Código</th><th class="l">Producto</th><th>Cajas</th><th class="l">Aviso</th></tr></thead><tbody>
          ${problemas.map(([o, x]) => `<tr><td class="l">${esc(o.cliente)} · ${esc(o.oc)}</td><td class="l">${esc(x.cod || '—')}</td><td class="l" style="white-space:normal">${esc(x.desc || '')}</td><td>${fN(x.ped)}</td><td class="l" style="white-space:normal">${pillsAv(x.avisos.filter(a => a[0] !== 'info'))}${x.precioInfo && x.precioInfo.motivo ? `<small class="muted" style="display:block">${esc(x.precioInfo.motivo)}</small>` : ''}</td></tr>`).join('')}
        </tbody></table></div></details>` : ''}
      </section>`;
    }

    /* ---------- vista: contenedor 3D (núcleo de app_2_vistas.js) ---------- */
    let N3 = null;
    try { N3 = typeof window.iniciarPortal === 'function' ? window.iniciarPortal('nucleo3D') : null; } catch (e) { N3 = null; }
    function itemsC3() {
      const os = S.c3.orden ? S.doc.ordenes.filter(o => o.id === S.c3.orden) : visibles();
      const g = new Map(), cats = [...new Set([...S.M.productos.values()].map(p => p.cat))].sort();
      os.forEach(o => derivarOrden(S.M, o).lineas.forEach(x => {
        if (!x.cajasEnvio) return;
        const k = x.cod || '(sin código)', it = g.get(k) || { cod: k, desc: x.desc || k, cat: x.cat, cajas: 0, pz: x.pz, p: x.p }; it.cajas += x.cajasEnvio; g.set(k, it);
      }));
      return [...g.values()].map(it => {
        const p = it.p, cm = v => (v > 0 ? v * 10 : null);
        let L = p && cm(p.largoCm), W = p && cm(p.anchoCm), H = p && cm(p.altoCm), tipo = 'real';
        if (!(L && W && H)) { const lado = p && p.m3 > 0 ? Math.cbrt(p.m3) * 1000 : null; if (lado) { L = W = H = lado; tipo = 'cubo'; } else { L = 500; W = 350; H = 300; tipo = 'estimada'; } }
        return { cod: it.cod, desc: it.desc, cat: it.cat, cajas: Math.ceil(it.cajas - 1e-9), pzCaja: it.pz || 0, largo: L, ancho: W, alto: H, peso: p && p.pesoKg > 0 ? p.pesoKg : 0, sinPeso: !(p && p.pesoKg > 0), medida: tipo, color: PAL[Math.max(0, cats.indexOf(it.cat)) % PAL.length] };
      }).sort((a, b) => b.alto - a.alto || b.largo * b.ancho - a.largo * a.ancho);
    }
    function pintarC3() {
      const box = $('#ord-v-c3');
      if (S.c3.escena) { S.c3.escena.destruir(); S.c3.escena = null; }
      const ks = S.M.contenedores;
      if (!N3 || !ks.length) { box.innerHTML = `<section class="panel ord-vacio">${!N3 ? 'La vista del contenedor no está disponible en esta página.' : 'datos_exportacion.json no trae contenedores (T_CONTENEDORES).'}</section>`; return; }
      const k = ks.find(x => x.id === S.c3.tipo) || ks.find(x => /40' HC/i.test(x.id)) || ks[ks.length - 1]; S.c3.tipo = k.id;
      const T = S.M.tarima, cfg = T ? { tarima: T, tarimas: k.tarimas, vMax: k.m3Util || (N3.capacidadK(k, T, k.tarimas) || {}).m3Util } : null;
      const items = itemsC3(), plan = N3.empacar(items, k, cfg); S.c3.plan = plan; if (S.c3.idx >= plan.conts.length) S.c3.idx = 0;
      const cu = plan.conts[S.c3.idx], n = plan.conts.length, pct = x => nf0.format(x * 100) + ' %', ocupa = x => { const u = N3.usoCont(plan, x); return u ? u.uso : x.vol / plan.vol; };
      const totC = items.reduce((a, i) => a + i.cajas, 0), volT = items.reduce((a, i) => a + i.cajas * i.largo * i.ancho * i.alto, 0) / 1e9;
      const ordSel = S.c3.orden ? S.doc.ordenes.find(o => o.id === S.c3.orden) : null;
      const opts = visibles().map(o => [o.id, `${o.cliente} · OC ${o.oc}`]);
      if (ordSel && !opts.some(x => x[0] === ordSel.id)) opts.unshift([ordSel.id, `${ordSel.cliente} · OC ${ordSel.oc}`]);
      // 0.10.4: la leyenda (categoría o producto), las vistas, repetir y el color van en la barra y debajo de la escena del núcleo (app_6)
      const filasPlan = []; plan.conts.forEach((x, i) => x.porItem.forEach((nC, it) => filasPlan.push([i + 1, it, nC])));
      box.innerHTML = `<section class="panel c3" aria-labelledby="ord-c3-t">
        <div class="panel-h"><h2 id="ord-c3-t">Contenedor</h2><span class="nota">${esc(ordSel ? `${ordSel.cliente} · OC ${ordSel.oc}` : (S.mes ? mll(S.mes) : 'todos los meses') + (S.estados.size ? ' · ' + [...S.estados].map(cap).join(', ') : ''))} · ${esc(k.nombre)} · interior ${nf2.format(k.largo / 1000)} × ${nf2.format(k.ancho / 1000)} × ${nf2.format(k.alto / 1000)} m</span></div>
        <div class="c3-filtros">
          <div class="c3-f"><span>Contenedor</span><div class="seg" role="group" aria-label="Tipo de contenedor">${ks.map(x => `<button type="button" data-oc3tipo="${esc(x.id)}" aria-pressed="${x.id === k.id}">${esc(x.id)}</button>`).join('')}</div></div>
          <label class="c3-f"><span>Órdenes</span><select id="ord-c3-orden"><option value="">Todas las del filtro (${visibles().length})</option>${opts.map(([v, t]) => `<option value="${esc(v)}"${v === S.c3.orden ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label>
        </div>
        ${items.some(i => i.medida !== 'real') ? `<p class="small muted c3-ej">${items.some(i => i.medida === 'cubo') ? (T ? 'Las cajas sin largo, ancho y alto en T_EMPAQUES se dibujan con su m³ por caja en una forma que llena la tarima. ' : 'Las cajas sin largo, ancho y alto en T_EMPAQUES se dibujan como el cubo de su m³ por caja. ') : ''}${items.some(i => i.medida === 'estimada') ? 'Hay códigos sin medidas ni m³: se dibujan con un tamaño estimado. ' : ''}${T ? `Las cajas van sobre tarimas de ${nf2.format(T.largoM)} × ${nf2.format(T.anchoM)} m (una capa) y cada contenedor se usa hasta el ${nf0.format(T.utilMax * 100)} % de su volumen.` : ''}</p>` : ''}
        <div class="c3-kpis">
          <div><span>Cajas a cargar</span><b>${fN(totC)}</b><small>${fM3(volT)} m³ · confirmadas si hay, si no pedidas</small></div>
          <div><span>Contenedores necesarios</span><b>${fN(n)}</b><small>${esc(k.nombre)}${plan.noCaben.length ? ' · ' + plan.noCaben.length + ' empaques no caben por medida' : ''}</small></div>
          <div><span>Contenedor ${n ? S.c3.idx + 1 : 0} de ${n}</span><b>${cu ? fN(cu.cajas.length) + ' cajas' : '—'}</b><small>${cu ? (n > 1 ? fN(totC - cu.cajas.length) + ' cajas van en los otros ' + (n - 1) : 'toda la carga cabe aquí') : 'sin carga con estos filtros'}</small></div>
          <div><span>Ocupación</span><b>${cu ? pct(ocupa(cu)) + ' vol.' : '—'}</b><small>${N3.usoCont(plan, cu) ? `${fN(N3.usoCont(plan, cu).tarimas)} de ${fN(N3.usoCont(plan, cu).de)} tarimas con carga · máx. ${pct(N3.usoCont(plan, cu).max)} · ` : ''}${cu && items.every(i => i.sinPeso) ? 'peso sin dato en T_EMPAQUES' : cu && k.pesoMax ? pct(cu.peso / k.pesoMax) + ' del peso' : ''}</small><span class="c3-bar" aria-hidden="true"><i style="width:${cu ? Math.min(100, ocupa(cu) * 100).toFixed(1) : 0}%"></i></span></div>
        </div>
        ${n > 1 ? `<nav class="c3-nav" aria-label="Contenedores">${plan.conts.map((x, i) => `<button type="button" class="c3-mini" data-oc3idx="${i}" aria-pressed="${i === S.c3.idx}" aria-label="Contenedor ${i + 1}: ${fN(x.cajas.length)} cajas, ${pct(ocupa(x))} del volumen"><b>${i + 1}</b><span class="c3-bar" aria-hidden="true"><i style="width:${Math.min(100, ocupa(x) * 100).toFixed(0)}%"></i></span><small>${pct(ocupa(x))}</small></button>`).join('')}</nav>` : ''}
        <div class="c3-escena-box">
          ${N3.barraHtml()}
          <div id="ord-c3-escena" class="c3-escena" role="img" aria-label="${esc(cu ? `${k.nombre}, contenedor ${S.c3.idx + 1} de ${n}: ${cu.cajas.length} cajas, ${pct(ocupa(cu))} del volumen. El detalle está en la tabla Plan de carga.` : 'Contenedor vacío con estos filtros')}"><p class="c3-msg">Cargando…</p></div>
          <div class="c3-tip" id="ord-c3-tip" hidden></div>
        </div>
        <details class="c3-plan"><summary>Plan de carga (tabla)</summary>${filasPlan.length ? `<div class="tw" role="region" tabindex="0" aria-label="Plan de carga" style="max-height:320px"><table class="tbl"><thead><tr><th>Cont.</th><th class="l">Código</th><th class="l">Producto</th><th>Cajas</th><th>Piezas</th><th class="l">Caja (cm)</th></tr></thead><tbody>${filasPlan.map(([i, it, nC]) => `<tr><td>${i}</td><td class="l">${esc(it.cod)}</td><td class="l" style="white-space:normal">${N3.muestra ? N3.muestra(it) : ''}${esc(it.desc)}</td><td>${fN(nC)}</td><td>${it.pzCaja ? fN(nC * it.pzCaja) : '—'}</td><td class="l">${nf0.format(it.largo / 10)} × ${nf0.format(it.ancho / 10)} × ${nf0.format(it.alto / 10)}${it.aTarima ? ' (estimada: su m³, acomodado a la tarima)' : it.medida === 'cubo' ? ' (cubo del m³)' : it.medida === 'estimada' ? ' (estimada)' : ''}</td></tr>`).join('')}</tbody></table></div>` : '<p class="small muted">Sin carga con estos filtros.</p>'}</details>
      </section>`;
      dibujarC3(plan);
    }
    async function dibujarC3(plan) {      // 081-CONT: 3D o 2D con N3.pintarVista (three.js solo se descarga en 3D)
      const el = $('#ord-c3-escena'); if (!el) return;
      if (S.c3.escena) { S.c3.escena.destruir(); S.c3.escena = null; }
      const h = await N3.pintarVista(el, plan, plan.conts[S.c3.idx], { btn: $('#ord-c3-anim'), tip: $('#ord-c3-tip'), redibujar: () => dibujarC3(S.c3.plan),
        vigente: () => S.c3.plan === plan && S.vista === 'c3' && $('#ord-c3-escena') === el,
        tipHtml: (it, nC) => `<b>${esc(it.desc)}</b><span>${esc(it.cod)} · ${esc(it.cat || '')}</span>${N3.lineasCaja(it, nC)}` });
      if (h) S.c3.escena = h;
    }

    function pintar() {
      pintarFiltros();
      ['lista', 'pivot', 'c3'].forEach(v => { $('#ord-v-' + v).hidden = v !== S.vista; });
      if (S.vista !== 'c3' && S.c3.escena) { S.c3.escena.destruir(); S.c3.escena = null; }
      if (S.vista === 'lista') pintarLista();
      if (S.vista === 'pivot') pintarPivot();
      if (S.vista === 'c3') pintarC3();
      if (S.ed && $('#ord-ed').open) refrescarTotalesEd();
    }

    /* ---------- editor de una orden ---------- */
    const dlgEd = $('#ord-ed');
    function nuevaOrden() {
      return { id: uid(), cliente: '', clase: '', oc: '', fechaOc: hoy(), mesEmbarque: S.mes && S.mes !== '__sin' ? S.mes : mesHoy(), estado: (S.M.listaEstados[0] || { estado: 'PROGRAMADO' }).estado, contenedor: '', fechaEmbarque: null, eta: null, notas: '', lineas: [lineaVacia()], historial: [] };
    }
    const lineaVacia = () => ({ cod: '', cajasPedidas: null, cajasConfirmadas: null, cajasFcst: null, precioCajaUsd: null, precioManual: false });
    function abrirEditor(id) {
      const o = id ? S.doc.ordenes.find(x => x.id === id) : null;
      if (id && !o) { toast('Esa orden ya no existe (otra persona la eliminó)'); return; }
      S.ed = { base: o ? copia(o) : null, d: o ? copia(o) : nuevaOrden(), sucio: false };
      if (!S.ed.d.lineas || !S.ed.d.lineas.length) S.ed.d.lineas = [lineaVacia()];
      pintarEditor(); dlgEd.showModal();
      const f = dlgEd.querySelector(o ? '#oe-estado' : '#oe-cliente'); if (f) f.focus();
    }
    function pintarEditor(msg) {
      const d = S.ed.d, ro = S.soloLectura, nuevo = !S.ed.base, e = estadoDe(S.M, d.estado), pideEta = !!(e && e.inventario);
      const cliOpts = S.M.listaClientes.map(c => `<option value="${esc(c.cliente)}"${clave(c.cliente) === clave(d.cliente) ? ' selected' : ''}>${esc(c.cliente)} · ${esc(c.clase)}</option>`).join('');
      dlgEd.innerHTML = `<div class="det-h"><div><span class="eyebrow">${nuevo ? 'Nueva orden de exportación' : 'Orden de exportación'}</span><h1 id="ord-ed-t" style="font-size:var(--fs-20)">${esc(d.cliente || 'Cliente sin elegir')}${d.oc ? ' · OC ' + esc(d.oc) : ''}</h1>
          <div class="meta">${S.ed.base && S.ed.base.historial && S.ed.base.historial.length ? 'Último cambio: ' + esc(hora(S.ed.base.historial[S.ed.base.historial.length - 1].fecha)) + ' · ' + esc(S.ed.base.historial[S.ed.base.historial.length - 1].por) : 'Sin guardar todavía'}</div></div>
          <button type="button" class="btn" data-oed="cerrar" style="margin-left:auto">Cerrar</button></div>
        <div class="det-in">
          <div id="oe-msg" role="alert">${msg || ''}</div>
          <form id="oe-form" novalidate>
          <fieldset class="ord-grid"${ro ? ' disabled' : ''}><legend class="vh">Datos de la orden</legend>
            <label class="ord-f"><span class="req">Cliente</span><select id="oe-cliente" required data-error="oe-e-cli"><option value="">Elegir cliente…</option>${cliOpts}${d.cliente && !cliDe(S.M, d.cliente) ? `<option selected value="${esc(d.cliente)}">${esc(d.cliente)} (no está en T_CLIENTES_EXPORTACION)</option>` : ''}</select></label>
            <label class="ord-f"><span class="req">OC</span><input id="oe-oc" required value="${esc(d.oc)}" autocomplete="off" spellcheck="false"></label>
            <label class="ord-f"><span class="req">Fecha de la OC</span><input id="oe-fecha" type="date" required value="${esc(d.fechaOc || '')}"></label>
            <label class="ord-f"><span class="req">Mes de embarque</span><input id="oe-mes" type="month" required value="${esc(d.mesEmbarque || '')}"></label>
            <label class="ord-f"><span>Estado</span><select id="oe-estado">${S.M.listaEstados.map(x => `<option value="${esc(x.estado)}"${x.estado === (d.estado || '').toUpperCase() ? ' selected' : ''}>${esc(x.estado)}</option>`).join('')}</select></label>
            <label class="ord-f"><span class="${pideEta ? 'req' : ''}">Contenedor</span><input id="oe-cont" list="ord-dl-cont" value="${esc(d.contenedor || '')}" placeholder="40' HC o número" autocomplete="off"${pideEta ? ' required' : ''}></label>
            <label class="ord-f"><span>Fecha de embarque</span><input id="oe-femb" type="date" value="${esc(d.fechaEmbarque || '')}"></label>
            <label class="ord-f"><span class="${pideEta ? 'req' : ''}">ETA (llegada)</span><input id="oe-eta" type="date" value="${esc(d.eta || '')}"${pideEta ? ' required' : ''}></label>
            <label class="ord-f ancho"><span>Notas</span><textarea id="oe-notas">${esc(d.notas || '')}</textarea></label>
          </fieldset>
          ${pideEta ? `<p class="aviso info" style="margin-top:10px">Estado <b>${esc(e.estado)}</b>: cuenta como inventario en tránsito del distribuidor (T_ESTADOS_ORDEN). Indicá la ETA y el contenedor.</p>` : ''}
          <div class="panel-h" style="margin-top:16px"><h2>Líneas</h2><span class="nota">Escribí el código o parte del nombre Brinova y elegí de la lista.</span>
            <span class="der">${ro ? '' : '<button type="button" class="btn" data-oed="linea">Agregar línea</button>'}</span></div>
          <div class="tw" role="region" tabindex="0" aria-label="Líneas de la orden"><table class="tbl ord-lin"><thead><tr><th class="l">Código</th><th class="l">Producto</th><th>Cajas pedidas</th><th>Confirmadas</th><th>FCST cajas</th><th>Precio caja USD</th><th>Piezas</th><th>m³</th><th>Monto OC</th><th>BO</th><th>Monto BO</th><th class="l">Avisos</th><th><span class="vh">Quitar</span></th></tr></thead>
            <tbody id="oe-lin">${d.lineas.map((l, i) => filaLinea(l, i, ro)).join('')}</tbody><tfoot id="oe-tot"></tfoot></table></div>
          ${histHtml()}
          <div class="ord-pie">
            ${ro ? '' : `<button type="submit" class="btn pri" id="oe-guardar">Guardar</button>`}
            <button type="button" class="btn" data-oed="cerrar">${ro ? 'Cerrar' : 'Cancelar'}</button>
            ${S.ed.base ? `<button type="button" class="btn" data-oc3="${esc(d.id)}">Ver en contenedor</button>` : ''}
            <span class="der">${!ro && S.ed.base ? '<button type="button" class="btn peligro" data-oed="borrar">Eliminar orden</button>' : ''}</span>
          </div>
          </form>
        </div>`;
      refrescarTotalesEd();
    }
    function filaLinea(l, i, ro) {
      const v = x => x == null ? '' : x, di = ro ? ' disabled' : '';
      return `<tr data-i="${i}"><td class="l"><input class="cod" list="ord-dl-prod" data-oc="cod" value="${esc(v(l.cod))}" aria-label="Código de la línea ${i + 1}" autocomplete="off" spellcheck="false"${di}></td>
        <td class="desc" data-k="desc"></td>
        <td><input class="w" inputmode="numeric" data-oc="cajasPedidas" value="${esc(v(l.cajasPedidas))}" aria-label="Cajas pedidas, línea ${i + 1}"${di}></td>
        <td><input class="w" inputmode="numeric" data-oc="cajasConfirmadas" value="${esc(v(l.cajasConfirmadas))}" aria-label="Cajas confirmadas, línea ${i + 1}"${di}></td>
        <td><input class="w" inputmode="numeric" data-oc="cajasFcst" value="${esc(v(l.cajasFcst))}" aria-label="FCST cajas, línea ${i + 1}"${di}></td>
        <td><input class="w" inputmode="decimal" data-oc="precio" value="${esc(l.precioManual ? v(l.precioCajaUsd) : '')}" aria-label="Precio manual por caja en USD, línea ${i + 1} (vacío = precio de lista)"${di}></td>
        <td data-k="pz"></td><td data-k="m3"></td><td data-k="usd"></td><td data-k="bo"></td><td data-k="usdbo"></td><td class="l" data-k="av"></td>
        <td>${ro ? '' : `<button type="button" class="x" data-oed="quitar" data-i="${i}" aria-label="Quitar la línea ${i + 1}">✕</button>`}</td></tr>`;
    }
    function histHtml() {
      const h = (S.ed.base && S.ed.base.historial) || [];
      return `<details class="ord-hist panel" style="margin-top:14px"><summary><b>Historial de cambios</b> (${h.length})</summary>${h.length ? `<ol>${h.slice().reverse().map(x => `<li><small>${esc(hora(x.fecha))} · ${esc(x.por || '?')}</small><br>${esc(x.cambio)}</li>`).join('')}</ol>` : '<p class="small muted">Sin cambios guardados todavía.</p>'}</details>`;
    }
    function refrescarTotalesEd() {
      if (!S.ed) return;
      const d = derivarOrden(S.M, S.ed.d);
      dlgEd.querySelectorAll('#oe-lin tr').forEach(tr => {
        const x = d.lineas[+tr.dataset.i]; if (!x) return;
        const c = k => tr.querySelector(`[data-k="${k}"]`);
        const coinc = !x.p && x.cod && clave(x.cod).length >= 3 ? [...S.M.productos.values()].filter(p => clave(p.desc).includes(clave(x.cod))).length : 0;
        c('desc').innerHTML = x.p ? `${esc(x.desc)}<small>${esc(x.cat)} · ${x.pz ? fN(x.pz) + ' pz por caja' : 'sin piezas por caja'}</small>`
          : coinc > 1 ? `<span class="warn">${coinc} productos contienen «${esc(x.cod)}»: elegí uno de la lista</span>` : x.cod ? '<span class="down">Código desconocido</span>' : '<span class="muted">—</span>';
        c('pz').textContent = fN(x.piezas); c('m3').textContent = x.m3c != null ? fM3(x.m3Oc) : '—';
        c('usd').innerHTML = x.precio != null ? `${fUsd(x.usdOc)}<small class="muted" style="display:block">${x.precioInfo.manual ? 'manual' : 'lista'} USD ${nf2.format(x.precio)}</small>` : '—';
        c('bo').textContent = fN(x.bo); c('usdbo').textContent = x.precio != null ? fUsd(x.usdBo) : '—';
        c('av').innerHTML = `<span class="ord-av">${pillsAv(x.avisos)}</span>`;
        const pin = tr.querySelector('[data-oc="precio"]'); if (pin && !x.precioInfo.manual) pin.placeholder = x.precio != null ? nf2.format(x.precio) : 'sin precio';
      });
      const t = d.tot, foot = dlgEd.querySelector('#oe-tot');
      if (foot) foot.innerHTML = `<tr><th class="l" colspan="2">Total · ${d.lineas.length} líneas${t.sinPrecio ? ` · <span class="warn">${t.sinPrecio} sin precio</span>` : ''}${t.sinM3 ? ` · <span class="warn">${t.sinM3} sin m³</span>` : ''}</th><td>${fN(t.cajas)}</td><td>${t.conf ? fN(t.conf) : '—'}</td><td></td><td></td><td>${fN(t.piezas)}</td><td>${fM3(t.m3Oc)}</td><td>${fUsd(t.usdOc)}</td><td>${fN(t.bo)}</td><td>${fUsd(t.usdBo)}</td><td class="l">${d.tc ? '<small class="muted">₡' + fN(t.usdOc * d.tc.valor) + ' (TC ' + nf2.format(d.tc.valor) + ')</small>' : ''}</td><td></td></tr>`;
    }
    function leerCampo(el) {
      const d = S.ed.d, id = el.id, v = el.value;
      const map = { 'oe-oc': 'oc', 'oe-fecha': 'fechaOc', 'oe-mes': 'mesEmbarque', 'oe-cont': 'contenedor', 'oe-femb': 'fechaEmbarque', 'oe-eta': 'eta', 'oe-notas': 'notas' };
      if (id === 'oe-cliente') { d.cliente = v; const c = cliDe(S.M, v); d.clase = c ? c.clase : ''; return 'cab'; }
      if (id === 'oe-estado') { d.estado = v; return 'estado'; }
      if (map[id]) { d[map[id]] = ['fechaOc', 'fechaEmbarque', 'eta'].includes(map[id]) ? (v || null) : v.trim ? (map[id] === 'notas' ? v : v.trim()) : v; return map[id] === 'fechaOc' ? 'precio' : 'cab'; }
      const tr = el.closest('tr[data-i]'); if (!tr || !el.dataset.oc) return null;
      const l = d.lineas[+tr.dataset.i], k = el.dataset.oc;
      if (k === 'cod') { const m = String(v).match(/^\s*([A-Za-z]{1,4}-?[\w.-]+?)\s*(·|$)/); l.cod = (m ? m[1] : v.split('·')[0]).trim().toUpperCase(); return 'linea'; }
      const n = numPegado(v);
      if (k === 'precio') { if (v.trim() === '') { l.precioManual = false; l.precioCajaUsd = null; } else if (isFinite(n)) { l.precioManual = true; l.precioCajaUsd = n; } return 'linea'; }
      l[k] = v.trim() === '' || !isFinite(n) ? null : n; return 'linea';
    }
    dlgEd.addEventListener('input', ev => { if (!S.ed || S.soloLectura) return; const r = leerCampo(ev.target); if (r) { S.ed.sucio = true; if (r !== 'cab' && r !== 'estado') refrescarTotalesEd(); if (ev.target.id === 'oe-oc') dlgEd.querySelector('#ord-ed-t').textContent = (S.ed.d.cliente || 'Cliente sin elegir') + (S.ed.d.oc ? ' · OC ' + S.ed.d.oc : ''); } });
    dlgEd.addEventListener('change', ev => {
      if (!S.ed || S.soloLectura) return;
      const r = leerCampo(ev.target); if (!r) return; S.ed.sucio = true;
      if (ev.target.dataset.oc === 'cod') {      // si se escribió parte del nombre y no se eligió de la lista: si coincide un solo producto, se toma ese
        const l = S.ed.d.lineas[+ev.target.closest('tr').dataset.i], txt = clave(ev.target.value.split('·').pop());
        if (l.cod && !S.M.productos.has(l.cod) && txt.length >= 3) { const c = [...S.M.productos.values()].filter(p => clave(p.desc).includes(txt)); if (c.length === 1) l.cod = c[0].cod; }
        ev.target.value = l.cod;
      }
      if (r === 'estado' || ev.target.id === 'oe-cliente') { pintarEditor(); const f = dlgEd.querySelector(r === 'estado' && estadoDe(S.M, S.ed.d.estado) && estadoDe(S.M, S.ed.d.estado).inventario && !S.ed.d.eta ? '#oe-eta' : '#' + ev.target.id); if (f) f.focus(); }
      else refrescarTotalesEd();
    });
    dlgEd.addEventListener('cancel', ev => { if (S.ed && S.ed.sucio && !confirm('Hay cambios sin guardar en esta orden. ¿Cerrar sin guardar?')) ev.preventDefault(); });
    dlgEd.addEventListener('close', () => { S.ed = null; });
    function validar(d) {
      const errs = [], e = estadoDe(S.M, d.estado);
      if (!d.cliente) errs.push(['oe-cliente', 'Elegí el cliente.']);
      else if (!cliDe(S.M, d.cliente)) errs.push(['oe-cliente', `El cliente "${d.cliente}" no está en T_CLIENTES_EXPORTACION.`]);
      if (!String(d.oc || '').trim()) errs.push(['oe-oc', 'Escribí el número de OC.']);
      if (!d.fechaOc) errs.push(['oe-fecha', 'Indicá la fecha de la OC (define el precio vigente).']);
      if (!/^\d{4}-\d{2}$/.test(d.mesEmbarque || '')) errs.push(['oe-mes', 'Indicá el mes de embarque.']);
      if (e && e.inventario) { if (!d.eta) errs.push(['oe-eta', `Para pasar a ${e.estado} indicá la ETA.`]); if (!String(d.contenedor || '').trim()) errs.push(['oe-cont', `Para pasar a ${e.estado} indicá el contenedor.`]); }
      const ls = d.lineas.filter(l => l.cod || num(l.cajasPedidas));
      if (!ls.length) errs.push([null, 'La orden no tiene líneas.']);
      ls.forEach((l, i) => { if (!(num(l.cajasPedidas) > 0)) errs.push([null, `La línea ${l.cod || i + 1} no tiene cajas pedidas.`]); });
      const dup = S.doc.ordenes.find(o => o.id !== d.id && clave(o.cliente) === clave(d.cliente) && String(o.oc).trim() === String(d.oc).trim());
      if (dup) errs.push(['oe-oc', `Ya existe la OC ${d.oc} de ${d.cliente} (${mll(dup.mesEmbarque)}).`]);
      return errs;
    }
    dlgEd.addEventListener('submit', async ev => {
      ev.preventDefault(); if (!S.ed || S.soloLectura) return;
      const d = S.ed.d; d.lineas = d.lineas.filter(l => l.cod || num(l.cajasPedidas) || num(l.cajasConfirmadas));
      const errs = validar(d);
      dlgEd.querySelectorAll('[aria-invalid="true"]').forEach(x => x.setAttribute('aria-invalid', 'false'));
      if (errs.length) {
        if (!d.lineas.length) d.lineas.push(lineaVacia());
        dlgEd.querySelector('#oe-msg').innerHTML = `<div class="aviso bad"><b>Falta completar:</b><ul style="margin:4px 0 0;padding-left:18px">${errs.map(x => `<li>${esc(x[1])}</li>`).join('')}</ul></div>`;
        errs.forEach(x => { if (x[0]) { const f = dlgEd.querySelector('#' + x[0]); if (f) f.setAttribute('aria-invalid', 'true'); } });
        const f = errs[0][0] && dlgEd.querySelector('#' + errs[0][0]);
        if (f) f.focus(); else { const m = dlgEd.querySelector('#oe-msg'); m.tabIndex = -1; m.focus(); }
        return;
      }
      const cambio = S.ed.base ? cambios(S.ed.base, d) : null;
      if (S.ed.base && !cambio.length) { dlgEd.close(); toast('Sin cambios'); return; }
      const nueva = copia(d);
      nueva.historial = (nueva.historial || []).concat([{ fecha: ahoraIso(), por: persona.nombre, cambio: cambio ? cambio.join('; ') : `creó la orden con ${nueva.lineas.length} líneas` }]);
      const id = nueva.id, base = S.ed.base ? JSON.stringify(S.ed.base) : null;
      const r = await guardar(doc => { const i = doc.ordenes.findIndex(o => o.id === id); if (i >= 0) doc.ordenes[i] = nueva; else doc.ordenes.push(nueva); }, S.ed.base ? 'Orden guardada' : 'Orden creada');
      if (r === true) { dlgEd.close(); return; }
      if (r === 'conflicto' && S.ed) {      // se recargó: el borrador sigue en el editor; si la misma orden cambió, se avisa
        const rem = S.doc.ordenes.find(o => o.id === id);
        let msg;
        if (!base) msg = 'Otra persona guardó órdenes mientras escribías. Tu orden nueva no se guardó todavía: revisala y tocá Guardar otra vez.';
        else if (!rem) msg = 'Otra persona <b>eliminó</b> esta orden mientras la editabas. Si la guardás de nuevo, se vuelve a crear con tus datos.';
        else if (JSON.stringify(rem) === base) msg = 'Otra persona guardó otras órdenes mientras editabas. Esta orden no cambió: tocá Guardar otra vez.';
        else {
          const cb = combinar(JSON.parse(base), d, rem);
          S.ed.d = cb.orden; if (!S.ed.d.lineas.length) S.ed.d.lineas.push(lineaVacia());
          msg = `Otra persona también cambió <b>esta orden</b> (${esc((rem.historial || []).slice(-1).map(h => h.por + ': ' + h.cambio).join('') || 'sin detalle')}). Se juntaron sus cambios con los tuyos y nada se guardó todavía: revisá y tocá Guardar.`
            + (cb.choques.length ? `<br><b>En esto cambiaron lo mismo; quedó lo de la otra persona</b> (si querés el tuyo, escribilo de nuevo):<ul style="margin:4px 0 0;padding-left:18px">${cb.choques.map(c => `<li>${esc(c)}</li>`).join('')}</ul>` : '');
        }
        S.ed.base = rem ? copia(rem) : null;
        if (rem) S.ed.d.historial = rem.historial;
        pintarEditor(`<div class="aviso bad">${msg}</div>`);
      }
    });
    dlgEd.addEventListener('click', async ev => {
      const b = ev.target.closest('button'); if (!b) return;
      const a = b.dataset.oed;
      if (a === 'cerrar') { if (S.ed && S.ed.sucio && !S.soloLectura && !confirm('Hay cambios sin guardar en esta orden. ¿Cerrar sin guardar?')) return; dlgEd.close(); return; }
      if (a === 'linea') { S.ed.d.lineas.push(lineaVacia()); const tb = dlgEd.querySelector('#oe-lin'); tb.insertAdjacentHTML('beforeend', filaLinea(S.ed.d.lineas[S.ed.d.lineas.length - 1], S.ed.d.lineas.length - 1, false)); refrescarTotalesEd(); tb.lastElementChild.querySelector('input').focus(); return; }
      if (a === 'quitar') { S.ed.d.lineas.splice(+b.dataset.i, 1); if (!S.ed.d.lineas.length) S.ed.d.lineas.push(lineaVacia()); S.ed.sucio = true; dlgEd.querySelector('#oe-lin').innerHTML = S.ed.d.lineas.map((l, i) => filaLinea(l, i, false)).join(''); refrescarTotalesEd(); return; }
      if (a === 'borrar') {
        const d = S.ed.base; if (!d || !confirm(`¿Eliminar la OC ${d.oc} de ${d.cliente}? Si la orden ya no va, es mejor pasarla a RETIRADA para que quede su historial.`)) return;
        const r = await guardar(doc => { doc.ordenes = doc.ordenes.filter(o => o.id !== d.id); }, 'Orden eliminada');
        if (r === true) dlgEd.close();
        return;
      }
      if (b.dataset.oc3) { if (S.ed && S.ed.sucio && !confirm('Hay cambios sin guardar. ¿Ir al contenedor sin guardar?')) return; S.ed = null; dlgEd.close(); verC3(b.dataset.oc3); }
    });

    /* ---------- cambio rápido de estado desde la lista (EN TRANSITO pide ETA y contenedor) ---------- */
    const dlgEst = $('#ord-est');
    async function cambiarEstado(id, nuevo, sel) {
      const o = S.doc.ordenes.find(x => x.id === id); if (!o) return;
      const e = estadoDe(S.M, nuevo), viejo = o.estado;
      const aplicar = async extra => {
        const d = Object.assign(copia(o), { estado: nuevo }, extra || {});
        const c = cambios(o, d); d.historial = (d.historial || []).concat([{ fecha: ahoraIso(), por: persona.nombre, cambio: c.join('; ') }]);
        const r = await guardar(doc => { const i = doc.ordenes.findIndex(x => x.id === id); if (i >= 0) doc.ordenes[i] = d; }, `OC ${o.oc}: ${nuevo}`);
        if (r !== true) pintar();
        return r;
      };
      if (!(e && e.inventario)) { await aplicar(); return; }
      dlgEst.innerHTML = `<div class="dx-h"><div><span class="eyebrow">${esc(o.cliente)} · OC ${esc(o.oc)}</span><h1 id="ord-est-t" style="font-size:var(--fs-16)">Pasar a ${esc(nuevo)}</h1></div></div>
        <form class="dx-b ord-est-b" method="dialog" novalidate>
          <p class="small">Desde este estado la orden cuenta como inventario en tránsito del distribuidor (T_ESTADOS_ORDEN). Indicá cuándo llega y en qué contenedor va.</p>
          <label class="ord-f"><span class="req">ETA (llegada)</span><input type="date" id="oest-eta" required value="${esc(o.eta || '')}" autofocus></label>
          <label class="ord-f"><span class="req">Contenedor</span><input id="oest-cont" list="ord-dl-cont" required value="${esc(o.contenedor || '')}" placeholder="40' HC o número" autocomplete="off"></label>
          <label class="ord-f"><span>Fecha de embarque</span><input type="date" id="oest-femb" value="${esc(o.fechaEmbarque || '')}"></label>
          <p id="oest-err" class="aviso bad" hidden></p>
          <div class="row"><button type="button" class="btn" value="cancelar" data-oest-btn="cancelar">Cancelar</button><button type="submit" class="btn pri" value="ok">Guardar</button></div>
        </form>`;
      const f = dlgEst.querySelector('form');
      dlgEst.querySelector('[data-oest-btn="cancelar"]').onclick = () => dlgEst.close('');
      dlgEst.onclose = () => { if (dlgEst.returnValue !== 'ok' && sel) sel.value = viejo; dlgEst.returnValue = ''; };
      f.onsubmit = async ev => {
        ev.preventDefault();
        const eta = dlgEst.querySelector('#oest-eta').value, cont = dlgEst.querySelector('#oest-cont').value.trim(), femb = dlgEst.querySelector('#oest-femb').value || null;
        const err = dlgEst.querySelector('#oest-err');
        dlgEst.querySelector('#oest-eta').setAttribute('aria-invalid', !eta); dlgEst.querySelector('#oest-cont').setAttribute('aria-invalid', !cont);
        if (!eta || !cont) { err.hidden = false; err.textContent = 'Faltan ' + [!eta && 'la ETA', !cont && 'el contenedor'].filter(Boolean).join(' y ') + '.'; (dlgEst.querySelector(!eta ? '#oest-eta' : '#oest-cont')).focus(); return; }
        dlgEst.returnValue = 'ok'; dlgEst.close('ok');
        await aplicar({ eta, contenedor: cont, fechaEmbarque: femb });
      };
      dlgEst.showModal();
    }

    /* ---------- pegar desde Excel ---------- */
    const dlgPg = $('#ord-pg');
    function abrirPegar() {
      dlgPg.innerHTML = `<div class="det-h"><div><span class="eyebrow">Migración desde el Excel de órdenes</span><h1 id="ord-pg-t" style="font-size:var(--fs-20)">Pegar filas de la hoja BASE</h1>
          <div class="meta">Copiá en Excel las columnas CLIENTE, OC, COD. SOFTLAND y CANTIDAD PEDIDA CAJAS (con o sin encabezado), o filas completas de BASE, y pegalas aquí.</div></div>
          <form method="dialog" style="margin-left:auto"><button class="btn" value="cerrar">Cerrar</button></form></div>
        <div class="det-in">
          <label class="ord-f"><span>Filas copiadas de Excel</span><textarea id="opg-txt" placeholder="CLIENTE&#9;OC&#9;COD. SOFTLAND&#9;CANTIDAD PEDIDA CAJAS" autofocus spellcheck="false"></textarea></label>
          <div class="ord-grid">
            <label class="ord-f"><span class="req">Mes de embarque</span><input type="month" id="opg-mes" value="${esc(S.mes && S.mes !== '__sin' ? S.mes : mesHoy())}" required></label>
            <label class="ord-f"><span class="req">Fecha de las OC</span><input type="date" id="opg-fecha" value="${hoy()}" required></label>
            <label class="ord-f"><span>Estado</span><select id="opg-est">${S.M.listaEstados.filter(e => !e.inventario).map(e => `<option${e.estado === 'PROGRAMADO' ? ' selected' : ''}>${esc(e.estado)}</option>`).join('')}</select></label>
            <label class="ord-f"><span>Si la OC ya existe</span><select id="opg-modo"><option value="agregar">Agregar las líneas</option><option value="reemplazar">Reemplazar sus líneas</option></select></label>
          </div>
          <div id="opg-prev" aria-live="polite"></div>
          <div class="ord-pie"><button type="button" class="btn pri" id="opg-ok" disabled>Crear órdenes</button><span class="small muted" id="opg-nota"></span></div>
        </div>`;
      dlgPg.showModal();
      const prev = () => pintarPrevia();
      ['opg-txt', 'opg-mes', 'opg-fecha', 'opg-modo'].forEach(id => dlgPg.querySelector('#' + id).addEventListener('input', prev));
      dlgPg.querySelector('#opg-ok').onclick = crearDesdePegado;
    }
    function agruparPegado() {
      const r = parsearPegado(dlgPg.querySelector('#opg-txt').value), g = new Map();
      const f = dlgPg.querySelector('#opg-fecha').value || hoy();
      r.lineas.forEach(l => {
        const k = clave(l.cliente) + '|' + String(l.oc).trim();
        if (!g.has(k)) g.set(k, { cliente: (cliDe(S.M, l.cliente) || { cliente: l.cliente }).cliente, conocido: !!cliDe(S.M, l.cliente), oc: String(l.oc).trim(), lineas: [] });
        g.get(k).lineas.push({ cod: l.cod, cajasPedidas: l.cajas, cajasConfirmadas: l.conf, cajasFcst: l.fcst, precioCajaUsd: null, precioManual: false });
      });
      const grupos = [...g.values()].map(x => { const o = { cliente: x.cliente, oc: x.oc, fechaOc: f, lineas: x.lineas }; return Object.assign(x, { d: derivarOrden(S.M, o), existe: S.doc.ordenes.find(e => clave(e.cliente) === clave(x.cliente) && String(e.oc).trim() === x.oc) || null }); });
      return { r, grupos };
    }
    function pintarPrevia() {
      const { r, grupos } = agruparPegado(), box = dlgPg.querySelector('#opg-prev'), btn = dlgPg.querySelector('#opg-ok');
      const malos = grupos.filter(x => !x.conocido), buenos = grupos.filter(x => x.conocido);
      const lin = buenos.reduce((a, x) => a + x.lineas.length, 0);
      btn.disabled = !buenos.length || S.soloLectura;
      btn.textContent = buenos.length ? `Crear ${buenos.filter(x => !x.existe).length} órdenes${buenos.some(x => x.existe) ? ' y actualizar ' + buenos.filter(x => x.existe).length : ''} (${fN(lin)} líneas)` : 'Crear órdenes';
      if (!r.lineas.length && !r.errores.length) { box.innerHTML = ''; return; }
      const T = grupos.reduce((t, x) => { t.c += x.d.tot.cajas; t.u += x.d.tot.usdOc; t.m += x.d.tot.m3Oc; return t; }, { c: 0, u: 0, m: 0 });
      box.innerHTML = `<p class="small muted">Formato reconocido: ${esc(r.modo)} · ${fN(r.lineas.length)} filas · ${fN(T.c)} cajas · ${fUsd(T.u)} · ${fM3(T.m)} m³ (precio vigente el ${esc(fecha(dlgPg.querySelector('#opg-fecha').value))})</p>
        ${r.errores.length ? `<div class="aviso bad"><b>${r.errores.length} fila(s) no se pueden leer:</b><ul style="margin:4px 0 0;padding-left:18px">${r.errores.slice(0, 12).map(e => `<li>${esc(e)}</li>`).join('')}</ul></div>` : ''}
        ${malos.length ? `<div class="aviso bad"><b>Cliente desconocido</b> (no está en T_CLIENTES_EXPORTACION; esas órdenes no se crean): ${malos.map(x => esc(x.cliente)).join(', ')}</div>` : ''}
        <div class="tw" role="region" tabindex="0" aria-label="Vista previa" style="margin-top:8px"><table class="tbl"><thead><tr><th class="l">Cliente · OC</th><th>Líneas</th><th>Cajas</th><th>Valor OC</th><th>m³</th><th class="l">Avisos</th></tr></thead><tbody>
        ${grupos.map(x => `<tr><td class="l">${esc(x.cliente)} · OC ${esc(x.oc)}${x.existe ? ' <span class="pill warn">ya existe</span>' : ''}</td><td>${x.lineas.length}</td><td>${fN(x.d.tot.cajas)}</td><td>${fUsd(x.d.tot.usdOc)}</td><td>${fM3(x.d.tot.m3Oc)}</td><td class="l" style="white-space:normal"><span class="ord-av">${pillsAv(resumenAvisos(x.d))}</span>${x.d.lineas.filter(l => l.avisos.some(a => a[0] !== 'info')).slice(0, 6).map(l => `<small class="muted" style="display:block">${esc(l.cod || 'sin código')} (${fN(l.ped)} cajas): ${esc(l.avisos.filter(a => a[0] !== 'info').map(a => a[1].toLowerCase()).join(', '))}</small>`).join('')}</td></tr>`).join('')}
        </tbody></table></div>`;
    }
    async function crearDesdePegado() {
      const { grupos } = agruparPegado(), buenos = grupos.filter(x => x.conocido); if (!buenos.length) return;
      const mes = dlgPg.querySelector('#opg-mes').value, f = dlgPg.querySelector('#opg-fecha').value, est = dlgPg.querySelector('#opg-est').value, modo = dlgPg.querySelector('#opg-modo').value;
      if (!/^\d{4}-\d{2}$/.test(mes) || !f) { dlgPg.querySelector('#opg-nota').textContent = 'Indicá el mes de embarque y la fecha de las OC.'; return; }
      const ahora = ahoraIso();
      const r = await guardar(doc => {
        buenos.forEach(x => {
          const ex = doc.ordenes.find(e => clave(e.cliente) === clave(x.cliente) && String(e.oc).trim() === x.oc);
          if (ex) {
            const antes = copia(ex);
            ex.lineas = modo === 'reemplazar' ? copia(x.lineas) : (ex.lineas || []).concat(copia(x.lineas));
            ex.historial = (ex.historial || []).concat([{ fecha: ahora, por: persona.nombre, cambio: `pegó ${x.lineas.length} líneas desde Excel (${modo === 'reemplazar' ? 'reemplazó las líneas' : 'agregadas'}): ` + cambios(antes, ex).slice(0, 8).join('; ') }]);
          } else {
            const c = cliDe(S.M, x.cliente);
            doc.ordenes.push({ id: uid(), cliente: c.cliente, clase: c.clase, oc: x.oc, fechaOc: f, mesEmbarque: mes, estado: est, contenedor: '', fechaEmbarque: null, eta: null, notas: '',
              lineas: copia(x.lineas), historial: [{ fecha: ahora, por: persona.nombre, cambio: `creó la orden pegando ${x.lineas.length} líneas desde Excel` }] });
          }
        });
      }, `${buenos.length} órdenes guardadas`);
      if (r === true) { S.mes = mes; dlgPg.close(); pintar(); }
    }

    function verC3(id, mes) {
      if (id) S.c3.orden = id; else { S.c3.orden = ''; if (mes != null) S.mes = mes; }
      S.c3.idx = 0; S.vista = 'c3'; pintar(); window.scrollTo({ top: 0 });
    }

    /* ---------- eventos de la pantalla ---------- */
    raiz.addEventListener('click', ev => {
      const b = ev.target.closest('button'); if (!b || b.closest('dialog')) return;
      const ds = b.dataset;
      if (ds.ov) { S.vista = ds.ov; if (ds.ov === 'c3') S.c3.idx = 0; pintar(); return; }
      if (ds.oest) { const e = ds.oest; S.estados.has(e) ? S.estados.delete(e) : S.estados.add(e); S.c3.orden = ''; pintar(); return; }
      if (b.id === 'ord-nueva') { abrirEditor(null); return; }
      if (b.id === 'ord-pegar') { abrirPegar(); return; }
      if (ds.oedit) { abrirEditor(ds.oedit); return; }
      if (ds.oc3) { verC3(ds.oc3); return; }
      if (ds.oc3mes != null) { verC3(null, ds.oc3mes); return; }
      if (ds.opiv) { S.abiertos.has(ds.opiv) ? S.abiertos.delete(ds.opiv) : S.abiertos.add(ds.opiv); pintarPivot(); const nb = [...document.querySelectorAll('[data-opiv]')].find(x => x.dataset.opiv === ds.opiv); if (nb) nb.focus(); return; }
      if (ds.opivtodo) { S.abiertos = ds.opivtodo === '1' ? new Set(S.doc.ordenes.map(o => o.cliente)) : new Set(); pintarPivot(); return; }
      if (ds.omon) { S.moneda = ds.omon; pintarPivot(); return; }
      if (ds.oc3tipo) { S.c3.tipo = ds.oc3tipo; S.c3.idx = 0; pintarC3(); return; }
      if (ds.oc3idx != null) { S.c3.idx = +ds.oc3idx; pintarC3(); return; }
      if (ds.oc3cam) { if (S.c3.escena) S.c3.escena.camara(ds.oc3cam); return; }
      if ('oc3anim' in ds) { if (S.c3.escena) S.c3.escena.recargar(); }
    });
    raiz.addEventListener('change', ev => {
      const t = ev.target; if (t.closest('dialog')) return;
      if (t.id === 'ord-f-mes') { S.mes = t.value; S.c3.orden = ''; S.c3.idx = 0; pintar(); return; }
      if (t.id === 'ord-c3-orden') { S.c3.orden = t.value; S.c3.idx = 0; pintarC3(); return; }
      if (t.dataset.oestado) cambiarEstado(t.dataset.oestado, t.value, t);
    });
    if (typeof HTMLDialogElement !== 'undefined' && !('closedBy' in HTMLDialogElement.prototype)) {      // Safari: cerrar al tocar fuera
      [dlgPg, dlgEst].forEach(dlg => {
        let fuera = false; const out = e => { const r = dlg.getBoundingClientRect(); return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom; };
        dlg.addEventListener('pointerdown', e => { fuera = out(e); }); dlg.addEventListener('pointerup', e => { if (fuera && out(e)) dlg.close(); });
      });
    }
    cargar();
    return { recargar: cargar };
  }

  window.Ordenes = { modelo, derivarOrden, derivarLinea, indicadores, parsearPegado, precioDe, tcDe, cambios, combinar, iniciar };
})();

/* ======================================================================================================
   O11 (30-nov-2026) · Próximas órdenes de exportación (propuesta 097): tablero por país, contenedores dibujados, opciones lado a lado,
   "por qué este mes", lo que ya está pedido, producto por producto y de dónde sale cada dato.
   Pedido del usuario: "no entiendo la interfaz ni cómo interactuar con el sistema de los contenedores; no veo cómo ver ese 'pedido simulado'
   en los contenedores". Mónica tiene que responder en 10 segundos: ¿cuándo hago la próxima orden de cada país, con cuánto, en qué
   contenedores y por qué?
   - Va en app_4 (solo en la web), FUERA de iniciarPortal: el portal llama window.O11.montar(ctx) al arrancar (app_9) con los datos del KAM.
     Sin este módulo (portal de revisión de generar_portal_kam.py) la pestaña Órdenes muestra la lista simple y la vista Contenedores (app_5).
   - Rediseño 8-dic (INTEGRACION): la orden se abre SOLO desde la fila del país en la pestaña Órdenes; se fueron o10Abrir, #o10 y #p097.
   - Datos: parametrosRestriccion.propuesta097.porClase[clase] (ordenes[] con detalle, contenedor, opciones, coberturaConOrden; esperas; fuentes).
     Los campos O11 del generador (opciones, coberturaConOrden, fuentes, dohMax) son opcionales: sin ellos se muestra lo que hay.
     Fechas: si el motor trae ocLimite / mesFactura / llegaLimite en la orden se usan; si no, las estimadas de "fechas".
   REDISEÑO 8-dic-2026 (ORDENES, especificación §2.4): ya no hay diálogo #o11, ni tablero, ni barra arriba de las vistas, ni "Armar mi pedido"
   aparte. La pestaña Órdenes (#ord-box) la pinta pintar(box), que llama app_5 › pintarOrdenes: a la izquierda la lista de países con su
   próxima orden (mes, OC límite, contenedor, cajas, estado una vez por país) y a la derecha (apilado en el celular) la orden del país elegido:
   5 cifras · tabla de productos con el interruptor "Editar cantidades" (= Armar mi pedido: misma repartirJS, mismo localStorage) · "Cómo va
   cargado" (escena 2D/3D de app_6 por app_5 › ordCarga) · tránsito del país · plegados "¿Por qué este mes?", "Otras opciones de contenedor"
   y "De dónde sale cada dato". abrir(cl, mes) y tablero() quedan como alias: llevan a la pestaña Órdenes con ese país. Montos con fC del
   portal (respeta ₡/US$) y fechas "2 ene 27". Los cálculos (repartirJS, calcularAR, pedido3D) no cambian.
   ====================================================================================================== */
(function () {
  'use strict';
  const MESC = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];      // rediseño 8-dic: "sep", como el portal
  const nf0 = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 });
  const nf1 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
  const nf2 = new Intl.NumberFormat('es-CR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
  const ok = v => v != null && v !== '' && isFinite(v);
  const fN = v => ok(v) ? nf0.format(Math.round(v)) : '—';
  const f1 = v => ok(v) ? nf1.format(v) : '—';
  const pct = v => ok(v) ? nf0.format(Math.round(v * 100)) + ' %' : '—';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const ml = m => /^\d{4}-\d{2}/.test(m || '') ? MESC[+m.slice(5, 7) - 1] + ' ' + m.slice(2, 4) : (m || '—');
  const dosD = n => String(n).padStart(2, '0');
  const hoyIso = () => { const d = new Date(); return d.getFullYear() + '-' + dosD(d.getMonth() + 1) + '-' + dosD(d.getDate()); };
  /* rediseño 8-dic (§3.3): una sola forma de fecha, "2 ene 27" (la de fFecha del portal); nunca "2026-12-02" ni "02/12/2026" */
  const fF = f => { if (!f) return '—'; const s = String(f); return /^\d{4}-\d{2}-\d{2}/.test(s) ? (+s.slice(8, 10)) + ' ' + MESC[+s.slice(5, 7) - 1] + ' ' + s.slice(2, 4) : /^\d{4}-\d{2}$/.test(s) ? ml(s) : s; };
  const fCorta = fF, fLarga = fF;
  const fechasTxt = s => String(s || '').replace(/\d{4}-\d{2}-\d{2}/g, fF);      // textos del motor que traen la fecha cruda
  const diasEntre = (a, b) => Math.round((Date.parse(b + 'T12:00:00') - Date.parse(a + 'T12:00:00')) / 864e5);
  const cuando = f => { if (!f) return ''; const d = diasEntre(hoyIso(), String(f).slice(0, 10)); return d === 0 ? 'hoy' : d === 1 ? 'mañana' : d > 0 ? 'en ' + d + ' días' : 'hace ' + (-d) + (d === -1 ? ' día' : ' días'); };
  /* rediseño 8-dic (§1, moneda): los montos en colones pasan por fC del portal (C.fC, respeta el interruptor ₡/US$); sin él, como antes */
  const crcC = v => { if (!ok(v)) return '—'; if (C && C.fC) return C.fC(v); const a = Math.abs(v); return a >= 1e6 ? '₡' + nf1.format(v / 1e6) + ' M' : a >= 1e4 ? '₡' + nf0.format(v / 1e3) + ' mil' : '₡' + nf0.format(v); };
  const usdC = v => { if (!ok(v)) return '—'; const a = Math.abs(v); return a >= 1e6 ? 'US$' + nf1.format(v / 1e6) + ' M' : a >= 1e4 ? 'US$' + nf1.format(v / 1e3) + ' mil' : 'US$' + nf0.format(v); };
  const sg = v => Math.abs(v || 0) >= 0.5 ? (v > 0 ? '+' : '−') + fN(Math.abs(v)) : '0';
  const mayus = s => { s = String(s || ''); return s.charAt(0).toUpperCase() + s.slice(1); };
  const PAL = ['#149CDC', '#D9661A', '#1A7F37', '#6250D6', '#C5281C', '#B07A00', '#2E8B8B', '#D35D8A', '#5D6A73', '#7A9A01'];

  let C = null;      // contexto del portal (montar)
  const st = { cl: null, mes: null, id: null, orden: { col: null, dir: null }, cerrado: false };      // cerrado (0.10.9): la fila del país elegido, cerrada
  const $ = s => document.querySelector(s);

  /* ---------- datos ---------- */
  const X7 = () => { const pr = C && C.D.parametrosRestriccion; return (pr && pr.propuesta097) || null; };
  const pcDe = cl => { const x = X7(); return x && x.porClase ? x.porClase[cl] || null : null; };
  const ordDe = (cl, m) => { const pc = pcDe(cl); return pc ? (pc.ordenes || []).find(o => o.mes === m) || null : null; };
  /* 0.9.16 (3-dic-2026): el mes en curso se calcula igual que los demás. Con OC a tiempo, su orden es la próxima (ordenes[0], enCurso); si su OC
     límite ya pasó queda "tarde" (mesEnCurso.estado) y se dice cuánto falta. '' si no está tarde. */
  const tardeCurso = pc => { const e = pc && pc.mesEnCurso && pc.mesEnCurso.estado === 'tarde' ? pc.mesEnCurso : null;
    return e ? `${mayus(ml(e.mes))} (mes en curso) tarde: la OC tenía que crearse a más tardar el ${fLarga(e.ocLimite)}${e.faltaTardePz > 0 ? '; faltan ' + fN(e.faltaTardePz) + ' pz, que pasan a la orden siguiente' : ''}.` : ''; };
  const enCursoTxt = o => o && o.enCurso ? ' <span class="muted">(mes en curso)</span>' : '';
  const filas = o => { const x = X7(), cs = (x && x.colsDetalle) || []; return ((o && o.detalle) || []).map(r => { const f = {}; cs.forEach((k, i) => { f[k] = r[i]; }); return f; }); };
  const prod = id => (C && C.PID[id]) || null;
  const nomP = id => { const p = prod(id); return p ? (C.nomVis ? C.nomVis(p) : p.nombre) : id; };
  const paises = () => { const x = X7(); return x ? (C.D.clases || Object.keys(x.porClase)).filter(c => x.porClase[c] && (x.porClase[c].ordenes || []).length) : []; };
  const tcDe = o => { const x = X7(); return (x && x.tc) || (o && o.crc && o.usd ? o.crc / o.usd : null); };
  const usdDe = o => ok(o.usd) ? o.usd : (tcDe(o) ? o.crc / tcDe(o) : null);
  /* 097-LOTE retirado el 9-dic-2026: todos los países de exportación compran cada mes, con espera de contenedor.
     Si un datos.json viejo trae modo/lotePz/puntoReorden/intervaloMin, se ignoran. */
  /* PF-0911: ¿el objetivo de la propuesta suma el lead time? Con el motor 0911 el objetivo es solo el DOH (el lead time adelanta la OC);
     con datos anteriores (0.9.10) objetivoDias = DOH + lead time. Se mira en el detalle de la primera orden: solo cambia el texto, no el cálculo. */
  const conLt = pc => { const o = ((pc && pc.ordenes) || [])[0], f = o ? filas(o)[0] : null; return !!(f && ok(f.objetivoDias) && pc.lt > 0 && Math.abs(f.objetivoDias - (pc.dohObj || 0) - pc.lt) < 0.6); };
  const diasMas = (pc, d) => (d || 0) + (conLt(pc) ? (pc.lt || 0) : 0);
  const ltTxt = pc => conLt(pc) ? ` + ${fN(pc.lt)} de tránsito` : '';
  /* fechas: las del motor si vienen (ocLimite, mesFactura, llegaLimite); si no, las estimadas de la propuesta (fechas.oc, factura, llega) */
  function fechasDe(o) {
    const f = o.fechas || {}, motor = !!(o.ocLimite || o.mesFactura || o.llegaLimite);
    return { motor, oc: o.ocLimite || f.oc || null, mesFactura: o.mesFactura || (f.factura ? String(f.factura).slice(0, 7) : o.mes), factura: motor ? null : f.factura || null,
      sale: motor ? null : f.sale || null, llega: o.llegaLimite || f.llega || null, tramos: !!f.tramos };
  }
  /* alertas de la orden: estado del motor ("tarde", riesgo de quiebre, llegadas fuera del horizonte) y la fecha de OC ya pasada */
  function alertas(o, pc) {
    const a = [], fx = fechasDe(o);
    if (o.estado === 'tarde' || o.tarde === true) a.push(['bad', 'Tarde', 'La OC ya no llega a tiempo' + (fx.oc ? ' (había que crearla a más tardar el ' + fLarga(fx.oc) + ')' : '') + ': lo que falta pasa al mes siguiente.']);
    if (o.riesgoQuiebre || o.quiebre) a.push(['bad', 'Riesgo de quiebre', 'Con la orden tarde, el país queda bajo su inventario mínimo.']);
    else if (fx.oc && fx.oc < hoyIso() && !(o.estado === 'tarde' || o.tarde === true)) a.push(['bad', 'OC vencida', 'La fecha para crear la OC (' + fLarga(fx.oc) + ') ya pasó: confirma con logística si todavía llega.']);
    if (o.pasaHorizontePz > 0) a.push(['warn', 'Fuera del horizonte', fN(o.pasaHorizontePz) + ' pz llegan después del último mes: no cuentan como inventario de estos meses.']);
    const c = o.contenedor || {};
    if (c.nota) a.push(['warn', 'Llenado', c.nota]);
    if (o.productosSinPrecio) a.push(['warn', 'Sin precio', o.productosSinPrecio + ' producto' + (o.productosSinPrecio === 1 ? '' : 's') + ' sin precio de lista: el monto queda corto.']);
    return a;
  }
  /* pedidos ya hechos del país: tránsito (facturas que no han llegado) y pedidos sin facturar, por orden (productos[].transito / pedidosProgramados) */
  function yaPedido(cl) {
    const g = new Map();
    (C.D.productos || []).filter(p => p.clase === cl).forEach(p => [['transito', 'En camino (facturado)'], ['pedidosProgramados', 'Pedido sin facturar']].forEach(([k, tipo]) => {
      ((p[k] && p[k].ordenes) || []).forEach(o => {
        if (/^S[IÍ]$/i.test(String(o.recibida || ''))) return;
        const id = String(o.orden || o.pedido || o.factura || '?'), x = g.get(id) || { orden: id, pedido: o.pedido || null, tipo, fecha: o.fechaFactura || o.fechaPedido || null, fechaPedido: o.fechaPedido || null,
          llega: o.fechaLlegada || o.eta || null, llegaFuente: o.fechaLlegadaFuente || '', pz: 0, productos: 0, origen: o.origen || '', items: [] };
        const pzL = ok(o.pz) ? +o.pz : (+o.cajasProducto || +o.cajas || 0) * (+o.pzPorCaja || 0);
        x.pz += pzL; x.productos += 1; g.set(id, x);
        if (pzL > 0) x.items.push({ id: p.id, cod: o.cod || '', cajas: +o.cajas || 0, pz: pzL });      // 2-dic (D): qué productos trae la orden
      });
    }));
    return [...g.values()].filter(x => x.pz > 0).sort((a, b) => String(a.llega || '').localeCompare(String(b.llega || '')));
  }
  const corto = s => String(s || '').replace(/^PED-0+/, 'PED-').replace(/^0{3,}(\d+)$/, '…$1').replace(/^(\d{6})\d+(\d{4})$/, '…$2');
  /* unidades de la combinación (de mayor a menor capacidad): tipos del generador o la combinación "1×40' DRY + 1×20' DRY" */
  function unidades(op, pc, o) {
    const cat = (((X7() || {}).contenedores) || []).concat((pc && pc.opciones) || []), cap = new Map(cat.map(x => [x.tipo, x.m3Util]));      // O11-ARMAR: también los tipos no permitidos
    const tope = new Map(cat.filter(x => ok(x.m3Tope)).map(x => [x.tipo, x.m3Tope]));      // 0.10.7: m³ de cajas en el tope de uso (95 %)
    let tipos = (op && op.tipos && op.tipos.length) ? op.tipos.slice() : [];
    if (!tipos.length && op && op.combinacion) String(op.combinacion).split('+').forEach(t => { const m = t.trim().match(/^(\d+)×(.+)$/); if (m) for (let i = 0; i < +m[1]; i++) tipos.push(m[2].trim()); });
    if (!tipos.length && o && o.contenedores) for (let i = 0; i < o.contenedores; i++) tipos.push(pc.contenedor || 'contenedor');
    const capT = op && op.m3Capacidad, sinCap = tipos.filter(t => !cap.has(t)).length;
    let us = tipos.map(t => ({ tipo: t, cap: cap.get(t) || (capT && sinCap === tipos.length ? capT / tipos.length : pc && pc.m3Util) || 0, tope: tope.has(t) ? tope.get(t) : null }));
    us.sort((a, b) => b.cap - a.cap);
    return us;
  }
  const opcionesDe = o => {
    if (o.opciones && o.opciones.length) return o.opciones;
    const c = o.contenedor || {}, el = c.elegida; if (!el) return [];
    return [Object.assign({}, el, { elegida: true, m3: o.m3, llenado: o.llenado, pz: o.pz, cajas: o.cajas, crc: o.crc, coberturaDias: o.coberturaConOrden })]
      .concat((c.alternativas || []).map(a => Object.assign({}, a, { m3: a.m3Carga })));
  };
  const elegidaDe = o => opcionesDe(o).find(x => x.elegida) || null;
  const catDe = id => { const p = prod(id); return (p && p.cat) || 'Sin categoría'; };
  const colorCat0 = (() => { const m = new Map(); return c => { if (!m.has(c)) m.set(c, PAL[m.size % PAL.length]); return m.get(c); }; })();
  const colorCat = c => (C && C.colorCat ? C.colorCat(c) : colorCat0(c));      // O11-3D: la paleta del 3D (app_2 › colorCatC3), por categoría

  /* ---------- dibujo de contenedores (SVG, a escala de m³) ----------
     Cada contenedor = un rectángulo de ancho proporcional a su capacidad útil (m³ útiles: tarimas y tope de uso, 0.10.7). Los productos van en bloques
     proporcionales a su m³, de mayor a menor, llenando primero los contenedores grandes y el más chico al final (así mide el motor el llenado
     mínimo). Línea punteada: llenado mínimo de la unidad más chica. Lo que pasa la capacidad útil (hasta 3 %) se dibuja rayado afuera. */
  function svgCont(o, pc, op, { escala, ancho = 640, alto = 46, mini = false, sel = null, items = null, colorPor = null } = {}) {
    const us = unidades(op, pc, o); if (!us.length) return '';
    const fs = items || filas(o), m3T = ok(op && op.m3) ? op.m3 : (o.m3 || 0), gap = mini ? 6 : 10, capT = us.reduce((a, u) => a + u.cap, 0) || 1;      // items (O11-ARMAR): [{id, m3, cajas}] de mi pedido
    const k = escala || ((ancho - gap * (us.length - 1) - (mini ? 4 : 30)) / capT), y0 = mini ? 2 : 22, H = alto;
    let x = 0, out = '', resto = fs.map(r => ({ id: r.id, m3: (r.m3 || 0) * (!items && m3T && op && !op.elegida && fs.length ? m3T / (o.m3 || m3T) : 1) })), i = 0, usado = 0;
    const llMin = pc.llenadoMin || 0, sobra = Math.max(0, m3T - capT);
    us.forEach((u, j) => {
      const w = u.cap * k, ult = j === us.length - 1;
      let cap = ult ? Infinity : u.cap, dentro = 0, bloques = '';
      while (i < resto.length && cap - dentro > 1e-9) {
        const r = resto[i], tomar = Math.min(r.m3, cap - dentro);
        if (tomar > 1e-9) {
          const bx = x + dentro * k, vis = Math.max(0, Math.min(dentro + tomar, u.cap) - dentro), cat = catDe(r.id), es = sel && r.id === sel;
          const tt = `${nomP(r.id)} · ${fN((fs.find(f => f.id === r.id) || {}).cajas)} cajas · ${nf2.format(r.m3)} m³ · ${pct(r.m3 / u.cap)} de este contenedor`;
          bloques += `<rect class="o11-pb${es ? ' o11-bsel' : ''}" data-o11t="${esc(tt)}" data-o11id="${esc(r.id)}" data-m3="${tomar.toFixed(4)}" x="${bx.toFixed(2)}" y="${y0}" width="${Math.max(vis > 0 ? 0.6 : 0, vis * k).toFixed(2)}" height="${H}" fill="${(colorPor && colorPor(r.id)) || colorCat(cat)}"><title>${esc(tt)}</title></rect>`;
        }
        dentro += tomar; r.m3 -= tomar; if (r.m3 <= 1e-9) i++;
      }
      usado += dentro;
      const fuera = ult ? Math.max(0, dentro - u.cap) : 0;
      if (fuera > 1e-6) bloques += `<rect class="o11-over" data-o11t="${esc('Pasa la capacidad útil en ' + nf2.format(fuera) + ' m³: el m³ por caja es estimado y hasta 3 % cuenta como lleno, sin pasar el tope de uso del contenedor')}" x="${(x + w).toFixed(2)}" y="${y0}" width="${Math.max(2, fuera * k).toFixed(2)}" height="${H}"><title>Pasa la capacidad útil</title></rect>`;
      const ll = dentro / u.cap, lm = ult && llMin ? `<line class="o11-min" x1="${(x + u.cap * llMin * k).toFixed(2)}" x2="${(x + u.cap * llMin * k).toFixed(2)}" y1="${y0 - 4}" y2="${y0 + H + 4}"><title>Llenado mínimo: ${pct(llMin)}</title></line>` : '';
      out += `<g class="o11-u" data-cap="${u.cap}" data-tipo="${esc(u.tipo)}" data-ll="${ll.toFixed(4)}"><rect class="o11-uf" x="${x.toFixed(2)}" y="${y0}" width="${w.toFixed(2)}" height="${H}" rx="3"/>${bloques}<rect class="o11-ub" x="${x.toFixed(2)}" y="${y0}" width="${w.toFixed(2)}" height="${H}" rx="3"/>${lm}`
        + (mini ? '' : `<text class="o11-ut" x="${(x + 2).toFixed(2)}" y="${y0 - 7}">${esc(u.tipo)} · ${pct(ll)} de ${f1(u.cap)} m³</text>`) + '</g>';
      x += w + gap;
    });
    const W = Math.max(ancho, x + (sobra > 0 ? sobra * k + 4 : 0)), Ht = y0 + H + (mini ? 2 : 10);
    const lab = `${us.length} contenedor${us.length > 1 ? 'es' : ''} (${esc(op ? op.combinacion || '' : '')}): ${f1(m3T)} de ${f1(capT)} m³ útiles, ${pct(m3T / capT)}`;
    return `<svg class="o11-svg${mini ? ' mini' : ''}" viewBox="0 0 ${W.toFixed(1)} ${Ht}" width="100%" preserveAspectRatio="xMinYMid meet" role="img" aria-label="${lab}" data-m3total="${m3T}" data-capt="${capT}" data-n="${us.length}">${out}</svg>`;
  }
  function leyendaCats(o) {
    const g = new Map(); filas(o).forEach(r => { const c = catDe(r.id); g.set(c, (g.get(c) || 0) + (r.m3 || 0)); });
    return `<div class="o11-ley">${[...g.entries()].sort((a, b) => b[1] - a[1]).map(([c, v]) => `<span><i style="background:${colorCat(c)}"></i>${esc(mayus(String(c).toLowerCase()))} · ${f1(v)} m³</span>`).join('')}<span><i class="o11-imin"></i>llenado mínimo</span></div>`;
  }
  function avisosCont(o, pc) {
    const el = elegidaDe(o), us = unidades(el, pc, o), cap = us.reduce((a, u) => a + u.cap, 0), L = [];
    if (cap && o.m3 < cap * 0.98) L.push(['info', `Sobra espacio: todavía caben ${f1(cap - o.m3)} m³ de cajas. En compra mensual se pide lo que falta, sin rellenar el contenedor.`]);      // 0.10.9b: en m³ (un solo % de uso en la pestaña: ocupa)
    if (cap && o.m3 > cap * 1.0005) L.push(['info', `Va ${pct(o.m3 / cap - 1)} por encima de la capacidad útil (${f1(o.m3)} de ${f1(cap)} m³): el m³ por caja es estimado y hasta 3 % cuenta como lleno.`]);
    if (o.extraDias < -0.5) L.push(['warn', `Recortado: lo que faltaba (${f1(((o.contenedor || {}).ventana || {}).m3Objetivo)} m³) no entraba en ${esc(o.combinacion)}; se restaron ${fN(-o.extraDias)} días de venta a cada producto, sin bajar del inventario mínimo.`]);
    if (o.extraDias > 0.5) L.push(['info', `Completado: se sumaron ${fN(o.extraDias)} días de venta a cada producto para llenar ${esc(o.combinacion)}, sin pasar el inventario máximo.`]);
    return L.map(([t, s]) => nota(s, t === 'warn' ? 'warn' : 'info')).join('');      // 0.10.9: un renglón en la caja de avisos de la orden
  }

  /* ---------- línea de tiempo: cobertura del país (días con lo que viene en camino) mes a mes ---------- */
  const anchoDisp = () => { const d = document.getElementById('ord-det'), w = d && d.clientWidth ? d.clientWidth - 8 : (window.innerWidth || 1000) - ((window.innerWidth || 1000) < 640 ? 56 : 140); return Math.max(320, Math.min(960, w)); };      // rediseño 8-dic: el ancho del panel de la orden (el SVG no agranda ni achica el texto)
  function svgTiempo(cl, pc, mesSel) {
    // 9-dic: cobertura al cierre de cada mes antes de pedir (sin la línea del punto de reorden: el modo lote se retiró)
    const pts = (pc.ordenes || []).map(o => ({ mes: o.mes, cob: o.coberturaDias, con: ok(o.coberturaConOrden) ? o.coberturaConOrden : null, pide: true, o }))
      .concat((pc.esperas || []).map(e => ({ mes: e.mes, cob: e.coberturaDias, pide: false, e }))).filter(p => ok(p.cob)).sort((a, b) => a.mes.localeCompare(b.mes));
    if (pts.length < 1) return '';
    const minD = diasMas(pc, pc.dohMin), vals = pts.flatMap(p => [p.cob, p.con]).concat([minD]).filter(ok);
    const W = anchoDisp(), H = W < 500 ? 230 : 210, L = 40, R = 10, T = 16, B = 34, top = Math.ceil(Math.max(...vals) * 1.12 / 20) * 20, n = pts.length, bw = (W - L - R) / n;
    const y = v => T + (H - T - B) * (1 - v / top), xc = i => L + bw * (i + 0.5);
    let g = '';
    for (let v = 0; v <= top; v += top > 200 ? 50 : top > 100 ? 25 : 20) g += `<line class="o11-gl" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="o11-ax" x="${L - 6}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    pts.forEach((p, i) => { if (p.mes === mesSel) g += `<rect class="o11-tsel" x="${L + bw * i + 2}" y="${T - 6}" width="${bw - 4}" height="${H - T - B + 10}" rx="4"/>`; });
    if (minD) g += `<line class="o11-lmin" x1="${L}" x2="${W - R}" y1="${y(minD)}" y2="${y(minD)}"/><text class="o11-lt mn" x="${W - R}" y="${y(minD) + 13}" text-anchor="end">mínimo ${fN(minD)} días${conLt(pc) ? ` (${fN(pc.dohMin)} de inventario + ${fN(pc.lt)} de tránsito)` : ' de inventario'}</text>`;
    g += `<polyline class="o11-lcob" points="${pts.map((p, i) => xc(i) + ',' + y(p.cob)).join(' ')}"/>`;
    pts.forEach((p, i) => {
      const tt = p.pide ? `${ml(p.mes)}: cobertura ${fN(p.cob)} días → pide${ok(p.con) ? ' y sube a ' + fN(p.con) + ' días con la orden' : ''}` : `${ml(p.mes)}: cobertura ${fN(p.cob)} días → espera: ${p.e.motivo}`;
      if (p.pide && ok(p.con)) g += `<line class="o11-up" x1="${xc(i)}" x2="${xc(i)}" y1="${y(p.cob) - 6}" y2="${y(p.con) + 6}"/><path class="o11-upa" d="M${xc(i) - 4},${y(p.con) + 8} L${xc(i)},${y(p.con) + 1} L${xc(i) + 4},${y(p.con) + 8}Z"/>`;
      g += `<circle class="${p.pide ? 'o11-pp' : 'o11-pe'}" cx="${xc(i)}" cy="${y(p.cob)}" r="${p.mes === mesSel ? 7 : 5.5}" data-o11t="${esc(tt)}"><title>${esc(tt)}</title></circle>`;
      g += `<text class="o11-ax mes${p.mes === mesSel ? ' sel' : ''}" x="${xc(i)}" y="${H - B + 16}" text-anchor="middle">${ml(p.mes)}</text><text class="o11-ax ac ${p.pide ? 'si' : 'no'}" x="${xc(i)}" y="${H - B + 30}" text-anchor="middle">${p.pide ? 'pide' : '⏸ espera'}</text>`;
    });
    const lab = `Cobertura de ${cl} mes a mes: ` + pts.map(p => `${ml(p.mes)} ${fN(p.cob)} días, ${p.pide ? 'pide' : 'espera'}`).join('; ');
    return `<svg class="o11-svg o11-tl" viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="${esc(lab)}">${g}</svg>`;
  }
  function condiciones(cl, pc, o) {
    const L = [], ck = (b, t) => `<li class="${b ? 'si' : 'no'}"><span aria-hidden="true">${b ? '✓' : '✗'}</span> ${t}</li>`;
    const falta = filas(o).reduce((a, r) => a + (+r.falta || 0), 0), m3n = ((o.contenedor || {}).ventana || {}).m3Objetivo;
    L.push(ck(true, `${esc(cl)} compra cada mes: pide lo que le falta a cada producto para llegar a ${fN(diasMas(pc, pc.dohObj))} días${conLt(pc) ? ` (${fN(pc.dohObj)} de inventario + ${fN(pc.lt)} de tránsito)` : ` de inventario al cierre del mes (la OC sale ${fN(pc.lt)} días antes para que llegue a tiempo)`}. Este mes: <b>${fN(falta)} pz</b>${ok(m3n) ? ' (' + f1(m3n) + ' m³)' : ''}.`));
    if (ok(o.coberturaDias)) L.push(ck(true, `Antes de pedir le alcanza para <b>${fN(o.coberturaDias)} días</b>${ok(o.coberturaConOrden) ? '; con esta orden sube a ' + fN(o.coberturaConOrden) + ' días' : ''}.`));
    if (pc.esperaMax != null && pc.llenadoMin) L.push(ck(o.regla !== 'proteccion' && o.regla !== 'esperaMax', o.regla === 'proteccion' ? 'No llena el mínimo del contenedor, pero esperar un mes lo dejaría bajo su inventario mínimo: se embarca igual.' : o.regla === 'esperaMax' ? 'No llena el mínimo del contenedor, pero ya esperó lo máximo: se embarca igual.' : `Llena al menos el ${pct(pc.llenadoMin)} del contenedor más chico: no hace falta esperar.`));
    return `<ul class="o11-ck">${L.join('')}</ul>`;
  }

  /* ---------- escenarios de contenedor lado a lado ----------
     2-dic-2026 (agente E, pedido del usuario: "el tipo de contenedor se debe seleccionar algorítmicamente en la web y ver sus escenarios"):
     el generador manda la recomendada, las alternativas y la mejor opción de CADA tipo permitido (opciones[].soloTipo); cada tarjeta dice si
     cumple el llenado mínimo (cumpleLlenado), el monto en US$ y los días de inventario con la orden. Datos anteriores: sin esos campos, igual que antes. */
  function opcionesHtml(o, pc) {
    const ops = opcionesDe(o); if (!ops.length) return '<p class="muted">Esta orden usa un solo tipo de contenedor: no hubo combinaciones para comparar.</p>';
    const capMax = Math.max(...ops.map(x => unidades(x, pc, o).reduce((a, u) => a + u.cap, 0))), escala = 300 / capMax;
    const minU = Math.min(...ops.map(x => x.unidades || 1)), varU = ops.some(x => (x.unidades || 1) !== minU);
    const llOk = ops.filter(x => ok(x.llenado) && x.llenado <= 1.031), maxLl = llOk.length ? Math.max(...llOk.map(x => x.llenado)) : null;
    const dMin = diasMas(pc, pc.dohMin), dMax = ok(pc.dohMax) ? diasMas(pc, pc.dohMax) : null, crit = ((o.contenedor || {}).criterio) || 'MIN_UNIDADES';
    const tarjeta = x => {
      const tags = [x.elegida ? '<span class="pill good">Recomendado</span>' : '', varU && (x.unidades || 1) === minU ? '<span class="pill acc">Menos contenedores</span>' : '',
        (x.masLleno || (ok(maxLl) && x.llenado === maxLl && llOk.length > 1)) ? '<span class="pill acc">Más lleno</span>' : ''].join('');
      const ap = x.estimado ? '≈ ' : '', cob = ok(x.coberturaDias) ? `${fN(x.coberturaDias)} días` : '—';
      const cMin = x.cumpleMin !== false, cMax = x.cumpleMax !== false, cLl = x.cumpleLlenado !== false, usd = ok(x.usd) ? x.usd : (ok(x.crc) && tcDe(o) ? x.crc / tcDe(o) : null);
      return `<article class="o11-op${x.elegida ? ' el' : ''}${cLl && cMin && cMax ? '' : ' no'}" data-o11op="${esc(x.combinacion)}">
        <header><b>${esc(x.combinacion)}</b>${tags}</header>
        ${svgCont(o, pc, x, { escala, ancho: 320, alto: 26, mini: true })}
        <dl>
          <div><dt>Contenedores</dt><dd>${fN(x.unidades || unidades(x, pc, o).length)}</dd></div>
          <div><dt>Llenado</dt><dd>${pct(x.llenado)} <span class="muted">· ${f1(x.m3)} de ${f1(x.m3Capacidad)} m³</span></dd></div>
          <div><dt>Llenado mínimo${ok(pc.llenadoMin) ? ' (' + pct(pc.llenadoMin) + ')' : ''}</dt><dd><span class="${cLl ? 'up' : 'down'}">${cLl ? '✓ cumple' : '✗ no cumple'}</span>${ok(x.llenadoChica) && (x.unidades || 1) > 1 ? ` <span class="muted">· el más chico al ${pct(x.llenadoChica)}</span>` : ''}</dd></div>
          <div><dt>Cajas · piezas</dt><dd>${ok(x.cajas) ? ap + fN(x.cajas) + ' cajas' : '—'}${ok(x.pz) ? ' <span class="muted">· ' + ap + fN(x.pz) + ' pz</span>' : ''}</dd></div>
          <div><dt>Monto</dt><dd>${ok(x.crc) ? ap + crcC(x.crc) : ok(usd) ? ap + usdC(usd) : '—'}</dd></div>
          <div><dt>Días de inventario con la orden</dt><dd>${ap}${cob}</dd></div>
          <div><dt>Respeta mínimo y máximo</dt><dd><span class="${cMin ? 'up' : 'down'}" title="No baja del inventario mínimo">${cMin ? '✓' : '✗'} mín.${dMin ? ' ' + fN(dMin) + ' d' : ''}</span> · <span class="${cMax ? 'up' : 'down'}" title="No pasa el inventario máximo">${cMax ? '✓' : '✗'} máx.${dMax ? ' ' + fN(dMax) + ' d' : ''}</span></dd></div>
        </dl>
        <p class="o11-pq">${x.elegida ? '<b>Por qué se recomienda:</b> ' + (crit === 'MIN_UNIDADES' ? 'es la que usa menos contenedores cumpliendo el mínimo, el máximo y el llenado mínimo; si empatan, la que queda más cerca de lo que falta y después la más llena.' : crit === 'MAX_LLENADO' ? 'es la que más llena los contenedores cumpliendo el mínimo y el máximo.' : 'es la más barata que cumple el mínimo y el máximo.') : 'No se eligió: ' + esc(x.porQueNo || '—') + '.'}</p>
      </article>`;
    };
    const desc = (o.contenedor || {}).descartadas || [], perm = (pc.opciones || []).map(x => x.tipo);
    return `${perm.length ? `<p class="small">El sistema elige el contenedor entre los permitidos para este país (${perm.map(esc).join(', ')}): compara la recomendada, las siguientes opciones y cada tipo solo, con la misma carga y las mismas reglas (inventario mínimo y máximo, llenado mínimo).</p>` : ''}
      <div class="o11-ops">${ops.map(tarjeta).join('')}</div>
      ${ops.some(x => x.estimado) ? '<p class="small muted">≈: piezas, cajas y monto de las otras opciones con el mismo cálculo de la recomendada (mismos días de venta para cada producto).</p>' : ''}
      ${desc.length ? `<details class="o11-desc"><summary>Tipos que no sirven solos (${desc.length})</summary><ul>${desc.map(d => `<li><b>${esc(d.tipo)}</b>: ${esc(d.motivo)}</li>`).join('')}</ul></details>` : ''}`;
  }

  /* ---------- tabla de productos de la orden ----------
     Rediseño 8-dic (§2.4): UNA sola tabla .ui-tabla. Sin editar: la orden sugerida con su cálculo (necesita − le queda − en camino = le falta,
     + ajuste por contenedor = piezas). Con "Editar cantidades" (antes "Armar mi pedido", que tenía su propia tabla "Producto por producto con
     mi pedido"): las mismas filas con la sugerida, mi pedido y la diferencia (calcularAR, sin cambios). Ordenable por columna; el nombre ya no
     abre el detalle del producto (el único camino al detalle es la fila de Capturar). */
  const COLS = [['nombre', 'Producto', 't', 'Producto'], ['vd', 'Venta diaria', 'n', 'Vende por día: venta diaria del producto, en piezas'],
    ['queda', 'Le queda', 'n', 'Le queda antes de pedir: inventario inicial + lo que llega − venta proyectada del mes'], ['enCamino', 'En camino', 'n', 'Ya viene en camino: comprado, llega después'],
    ['objetivo', 'Necesita', 'n', 'Necesita = vende por día × días objetivo'], ['falta', 'Le falta', 'n', 'Le falta = necesita − le queda − en camino'],
    ['completa', 'Ajuste', 'n', 'Ajuste por contenedor'], ['cajas', 'Cajas', 'n', 'Cajas de la orden'], ['pz', 'Piezas', 'n', 'Piezas = le falta + ajuste, redondeado a cajas completas'],
    ['m3', 'm³', 'n', 'm³ de la carga del producto'], ['crc', 'Monto', 'n', 'Piezas × precio de lista'], ['diasFinal', 'Días', 'n', 'Días de inventario con la orden, contando lo que viene en camino']];
  const ANCHO = { nombre: '', vd: 'w-96', queda: 'w-96', enCamino: 'w-96', objetivo: 'w-96', falta: 'w-96', completa: 'w-80', cajas: 'w-80', pz: 'w-96', m3: 'w-64', crc: 'w-96', diasFinal: 'w-64' };
  const thSort = (k, t, ty, tit) => `<th scope="col"${ty === 'n' ? ' class="n"' : ''} data-type="${ty}" title="${esc(tit)}"><button type="button" class="ord-sort" data-o11col="${k}">${t}</button></th>`;
  function tablaHtml(cl, pc, o) {
    const fs = filas(o), sum = k => fs.reduce((a, r) => a + (+r[k] || 0), 0), tot = { falta: sum('falta'), completa: sum('completa'), cajas: sum('cajas'), pz: sum('pz'), m3: sum('m3'), crc: sum('crc') };
    const cuadra = Math.abs(tot.pz - o.pz) < 0.5 && Math.abs(tot.cajas - o.cajas) < 0.5 && Math.abs(tot.crc - o.crc) <= Math.max(5, o.crc * 1e-6);
    const dias = fs.length ? fs[0].objetivoDias : (pc.dohObj || 0) + (pc.lt || 0), neg = fs.some(r => r.queda < 0);
    const fila = r => { const nm = nomP(r.id);
      return `<tr data-o11f="${esc(r.id)}" data-pz="${r.pz}" data-cajas="${r.cajas}" data-crc="${r.crc || 0}">`
        + `<th scope="row" data-val="${esc(nm)}" title="${esc(nm)}"><span class="ord-nm">${esc(nm)}</span></th>`
        + `<td class="n" data-val="${r.vd}">${ok(r.vd) && r.vd < 10 ? f1(r.vd) : fN(r.vd)}</td>`
        + `<td class="n${r.queda < 0 ? ' ord-neg' : ''}" data-val="${r.queda}" title="${esc('Inventario inicial ' + fN(r.inicial) + ' + llega ' + fN(r.llega) + ' − venta proyectada ' + fN(r.venta) + ' = ' + fN(r.queda) + ' pz')}">${fN(r.queda)}</td>`
        + `<td class="n" data-val="${r.enCamino || 0}">${fN(r.enCamino || 0)}</td>`
        + `<td class="n" data-val="${r.objetivo}" title="${esc(fN(r.objetivoDias) + ' días')}">${fN(r.objetivo)}</td>`
        + `<td class="n" data-val="${r.falta}">${fN(r.falta)}</td>`
        + `<td class="n" data-val="${r.completa || 0}">${sg(r.completa)}</td>`
        + `<td class="n ord-fuerte" data-val="${r.cajas}">${fN(r.cajas)}</td>`
        + `<td class="n" data-val="${r.pz}">${fN(r.pz)}</td>`
        + `<td class="n" data-val="${r.m3 || 0}">${nf2.format(r.m3 || 0)}</td>`
        + `<td class="n" data-val="${r.crc || 0}">${crcC(r.crc)}</td>`
        + `<td class="n" data-val="${r.diasFinal == null ? -1 : r.diasFinal}">${r.diasFinal == null ? '—' : fN(r.diasFinal) + ' d'}</td></tr>`; };
    const aj = o.extraDias > 0.5 ? `se suman ${fN(o.extraDias)} días de venta a cada producto para llenar ${esc(o.combinacion)}` : o.extraDias < -0.5 ? `se restan ${fN(-o.extraDias)} días de venta a cada producto para que entre en ${esc(o.combinacion)}` : 'sin ajuste: lo que falta ya cabe';
    return `<p class="vh" role="status" id="o11-sortst"></p>
      <div class="ui-tabla-w ord-tw" role="region" tabindex="0" aria-labelledby="ord-tcap">
        <table class="ui-tabla ord-t" id="ord-tab" data-modo="sugerida"><caption class="vh" id="ord-tcap">${fs.length} productos de la orden de ${esc(cl)} de ${ml(o.mes)}</caption>
          <colgroup>${COLS.map(([k]) => `<col${ANCHO[k] ? ` class="${ANCHO[k]}"` : ''}>`).join('')}</colgroup>
          <thead><tr>${COLS.map(([k, t, ty, tit]) => thSort(k, k === 'objetivo' ? `Necesita <small>${fN(dias)} d</small>` : t, ty, tit)).join('')}</tr></thead>
          <tbody>${fs.map(fila).join('')}</tbody>
          <tfoot><tr><th scope="row">Total${cuadra ? '' : ' <span class="ord-mal">(no cuadra con la orden)</span>'}</th><td></td><td></td><td></td><td></td>
            <td class="n">${fN(tot.falta)}</td><td class="n">${sg(tot.completa)}</td><td class="n" data-o11-suma-cajas="${tot.cajas}">${fN(tot.cajas)}</td><td class="n" data-o11-suma="${tot.pz}">${fN(tot.pz)}</td>
            <td class="n">${nf2.format(tot.m3)}</td><td class="n" data-o11-suma-crc="${tot.crc}">${crcC(tot.crc)}</td><td></td></tr></tfoot>
        </table></div>
      <p class="small muted">Necesita = vende por día × ${fN(dias)} días (${conLt(pc) ? `${fN(pc.dohObj)} de inventario objetivo + ${fN(pc.lt)} de tránsito` : `inventario objetivo al cierre del mes; los ${fN(pc.lt)} días de tránsito solo adelantan la OC`}). Le falta = necesita − le queda − en camino. Piezas = le falta + ajuste (${aj}), redondeado a cajas completas.${neg ? ' "Le queda" en negativo: la venta proyectada del mes pasa lo que tiene; el pedido lo cubre.' : ''}</p>`;
  }
  /* "Editar cantidades": mi pedido contra la sugerida, en la MISMA tabla (mismas filas, ordenable) */
  function tablaMiPedido(o, pc, A) {
    const dMin = diasMas(pc, pc.dohMin), dMax = ok(pc.dohMax) ? diasMas(pc, pc.dohMax) : null;
    const dif = (a, b) => { const x = a - b; return Math.abs(x) < 0.5 ? '0' : (x > 0 ? '+' : '−') + fN(Math.abs(x)); };
    const its = A.items.filter(x => x.pz > 0 || x.sugPz > 0).sort((a, b) => b.m3 - a.m3 || b.sugCajas - a.sugCajas);
    const cols = [['nombre', 'Producto', 't', 'Producto', ''], ['vd', 'Venta diaria', 'n', 'Vende por día: venta diaria del producto, en piezas', 'w-96'], ['sug', 'Sugerida', 'n', 'Cajas de la orden sugerida', 'w-96'],
      ['mio', 'Mi pedido', 'n', 'Cajas de mi pedido', 'w-96'], ['dif', 'Diferencia', 'n', 'Mi pedido − sugerida, en cajas', 'w-96'], ['pz', 'Piezas', 'n', 'Piezas de mi pedido', 'w-96'],
      ['m3', 'm³', 'n', 'm³ de mi pedido', 'w-64'], ['crc', 'Monto', 'n', 'Piezas × precio de lista', 'w-96'], ['dias', 'Días', 'n', 'Días con mi pedido = (lo que le queda + lo que viene en camino + mi pedido) ÷ venta diaria', 'w-64']];
    return `<p class="vh" role="status" id="o11-sortst"></p>
      <div class="ui-tabla-w ord-tw" role="region" tabindex="0" aria-labelledby="ord-tcap">
        <table class="ui-tabla ord-t" id="ord-tab" data-modo="mio"><caption class="vh" id="ord-tcap">Mi pedido contra la sugerida, ${its.length} productos, en cajas</caption>
          <colgroup>${cols.map(c => `<col${c[4] ? ` class="${c[4]}"` : ''}>`).join('')}</colgroup>
          <thead><tr>${cols.map(([k, t, ty, tit]) => thSort(k, t, ty, tit)).join('')}</tr></thead>
          <tbody>${its.map(x => { const nm = nomP(x.id), cd = ok(x.dias) && x.dias < dMin - 1e-6 ? ' down' : dMax && ok(x.dias) && x.dias > dMax + 1e-6 ? ' warn' : '';
            return `<tr data-o11ar="${esc(x.id)}" data-pz="${x.pz}" data-cajas="${x.cajas}" data-crc="${x.crc}" data-m3="${x.m3}"><th scope="row" data-val="${esc(nm)}" title="${esc(nm + (x.porDefecto ? ' · m³ por caja por defecto' : ''))}"><span class="ord-nm">${esc(nm)}</span>${x.porDefecto ? ' <small class="muted">· m³ por defecto</small>' : ''}</th>`
              + `<td class="n" data-val="${x.vd}">${x.vd < 10 ? f1(x.vd) : fN(x.vd)}</td><td class="n" data-val="${x.sugCajas}">${fN(x.sugCajas)}</td><td class="n ord-fuerte" data-val="${x.cajas}">${fN(x.cajas)}</td>`
              + `<td class="n${x.cajas > x.sugCajas ? ' up' : x.cajas < x.sugCajas ? ' down' : ''}" data-val="${x.cajas - x.sugCajas}">${dif(x.cajas, x.sugCajas)}</td><td class="n" data-val="${x.pz}">${fN(x.pz)}</td>`
              + `<td class="n" data-val="${x.m3}">${nf2.format(x.m3)}</td><td class="n" data-val="${x.crc}">${crcC(x.crc)}</td><td class="n${cd}" data-val="${ok(x.dias) ? x.dias : -1}">${ok(x.dias) ? fN(x.dias) + ' d' : '—'}</td></tr>`; }).join('')}</tbody>
          <tfoot><tr><th scope="row">Total</th><td></td><td class="n">${fN(o.cajas)}</td><td class="n" data-o11ar-cajas="${A.tot.cajas}">${fN(A.tot.cajas)}</td><td class="n">${dif(A.tot.cajas, o.cajas)}</td>
            <td class="n" data-o11ar-pz="${A.tot.pz}">${fN(A.tot.pz)}</td><td class="n" data-o11ar-m3="${A.tot.m3}">${nf2.format(A.tot.m3)}</td><td class="n" data-o11ar-crc="${A.tot.crc}">${crcC(A.tot.crc)}</td><td></td></tr></tfoot>
        </table></div>
      <p class="small muted">${A.igualSug ? 'Carga: la de la sugerencia, sin cambios.' : `Carga: ${AR.llenar ? 'llenar la capacidad útil elegida' : 'lo que falta, recortado a la capacidad'} (${f1(A.meta)} m³), repartida con los mismos días de venta para cada producto y redondeada a cajas.`} Días con mi pedido = (lo que le queda + lo que viene en camino + mi pedido) ÷ venta diaria.</p>`;
  }
  const collator = new Intl.Collator('es', { numeric: true, sensitivity: 'base' });
  function ordenar(btn) {
    const tab = $('#ord-tab'); if (!tab) return;
    const th = btn.closest('th'), dir = th.getAttribute('aria-sort') === 'descending' ? 'ascending' : th.getAttribute('aria-sort') === 'ascending' ? 'descending' : (th.dataset.type === 't' ? 'ascending' : 'descending');
    [...tab.tHead.rows[0].cells].forEach(c => c.removeAttribute('aria-sort')); th.setAttribute('aria-sort', dir);
    const ix = th.cellIndex, f = dir === 'ascending' ? 1 : -1, tb = tab.tBodies[0];
    const val = r => { const c = r.cells[ix]; return c.dataset.val; };
    const rows = [...tb.rows].map(r => [r, val(r)]).sort((a, b) => f * (th.dataset.type === 'n' ? (+a[1] - +b[1]) : collator.compare(a[1], b[1]))).map(x => x[0]);
    rows.forEach(r => (tb.moveBefore ? tb.moveBefore(r, null) : tb.appendChild(r)));
    st.orden = { col: btn.dataset.o11col, dir };
    const s = $('#o11-sortst'); if (s) s.textContent = `Ordenado por ${btn.textContent.trim()}, ${dir === 'ascending' ? 'de menor a mayor' : 'de mayor a menor'}`;
  }

  /* ---------- de dónde sale cada dato ---------- */
  function fuentesHtml(cl, pc, o) {
    const F = pc.fuentes || {}, D = C.D, dist = (D.distribuidores || {})[cl] || {}, lin = dist.linaje || {}, x7 = X7() || {};
    const cortes = F.cortes ? Object.entries(F.cortes) : dist.invFecha ? [[dist.invFecha, null]] : [];
    const lle = F.llegadas || {}, m3 = F.m3 || null, ven = F.ventanaVenta ? Object.entries(F.ventanaVenta).sort((a, b) => b[1] - a[1]) : [];
    const rango = s => { const ms = String(s).split(' · ').filter(Boolean); return ms.length ? (ms.length > 1 ? ml(ms[0]) + ' a ' + ml(ms[ms.length - 1]) : ml(ms[0])) : 'sin venta reciente'; };
    const fx = fechasDe(o), tr = pc.ltTramos || {};
    const li = (t, d) => `<div><dt>${t}</dt><dd>${d}</dd></div>`;
    const m3Txt = m3 ? `${fN(m3.conDato)} de ${fN(m3.conDato + (m3.porDefecto || []).length)} productos con m³ por caja de ${esc(Object.keys(m3.fuentes || {})[0] || 'la lista de productos de exportación')}; `
      + `${m3.medidasReales ? fN(m3.medidasReales) + ' con medidas reales (largo × ancho × alto)' : 'ninguno con medidas reales (largo × ancho × alto): es un m³ estimado'}.`
      + ((m3.porDefecto || []).length ? ` Sin dato, ${fN(m3.porDefecto.length)} producto${m3.porDefecto.length === 1 ? '' : 's'} usan la mediana (${nf2.format((m3.mediana || 0) * 1000)} litros por caja, <b>por defecto</b>): ${m3.porDefecto.map(id => esc(nomP(id))).join(', ')}.` : '')
      : 'm³ por caja de la lista de productos de exportación<span class="solo-bi"> (T_EMPAQUES · M3_CAJA)</span>; sin dato, la mediana de la clase.';
    return `<dl class="o11-fu">
      ${li('Inventario del distribuidor', cortes.length ? cortes.map(([f, n]) => `corte del <b>${fLarga(f)}</b>${n ? ' (' + fN(n) + ' productos)' : ''}`).join('; ') + `${lin.fuente ? ' · reporte ' + esc(lin.fuente) + (lin.reporta ? ' de ' + esc([].concat(lin.reporta).join(', ')) : '') : ''}. Se le resta la venta hasta el día 1 y se proyecta mes a mes.` : 'sin dato')}
      ${li('Ya viene en camino', Object.keys(lle).length ? Object.entries(lle).map(([k, g]) => `<b>${k === 'pedido' ? 'pedidos sin facturar' : k === 'tránsito' ? 'facturas que todavía no llegan' : esc(k)}</b>: ${fN(g.pz)} pz en ${fN(g.ordenes)} orden${g.ordenes === 1 ? '' : 'es'} (llegada estimada ${g.desde === g.hasta ? fCorta(g.desde) : fCorta(g.desde) + ' a ' + fCorta(g.hasta)})`).join('; ') + '. Del libro de validación de órdenes de exportación; las llegadas simuladas por fechas las confirma Melissa.' : 'nada en camino en los datos.')}
      ${li('Venta diaria', ven.length ? ven.map(([s, n]) => `promedio de ${rango(s)} (${fN(n)} productos)`).join('; ') + '. La venta de cada mes que viene es el pronóstico estimado (o la venta diaria × días si no hay pronóstico).' : 'promedio de la venta de los últimos meses; la venta de cada mes que viene es el pronóstico estimado.')}
      ${li('Días objetivo y mínimos', `${fN(pc.dohObj)} días de inventario${conLt(pc) ? ' + ' + fN(pc.lt) + ' de tránsito' : ' al cierre del mes (lead time ' + fN(pc.lt) + ' días: adelanta la OC)'}; mínimo ${fN(pc.dohMin)}${ok(pc.dohMax) ? ', máximo ' + fN(pc.dohMax) : ''}. Del libro ${esc(String(x7.archivo || 'de la propuesta de compra').split('/').pop())} (propuesta, sin validar).`)}
      ${li('m³ por caja', m3Txt)}
      ${li('Capacidad útil de los contenedores', ((pc.opciones || []).map(x => `${esc(x.tipo)} ${f1(x.m3Util)} m³`).join(' · ') || '—') + '. Los tipos permitidos para el país <span class="solo-bi">(hoja CONTENEDORES del libro de parámetros)</span>; lo que cabe sobre sus tarimas hasta el techo, sin pasar el ' + (tarimaTxt() || 'tope de uso') + '<span class="solo-bi"> (hoja TARIMAS del libro de parámetros)</span>; hasta ' + pct(regla().toleranciaCapacidad ?? 0.03) + ' más cuenta como lleno, sin pasar ese tope.')}
      ${li('Monto', `piezas × precio de lista del distribuidor${(F.sinPrecio || []).length ? '; sin precio: ' + F.sinPrecio.map(id => esc(nomP(id))).join(', ') : ''}. US$ con el tipo de cambio ${tcDe(o) ? nf2.format(tcDe(o)) : '—'}.`)}
      ${li('Fechas', fx.motor ? 'las da el motor: fecha límite de la OC, mes en que se factura y llegada.' : `estimadas: factura el día 15 del mes${fx.tramos ? `, la OC ${fN(tr.pedidoFactura)} días antes, ${tr.facturaEmbarque >= 0.5 ? 'sale ' + fN(tr.facturaEmbarque) + ' días después' : 'sale el mismo día'} y llega ${fN((tr.facturaEmbarque || 0) + (tr.transito || 0))} días después de facturar` : `; llega con el lead time total de ${fN(pc.lt)} días`} (lead time de la propuesta). Logística confirma las fechas reales.`)}
    </dl>`;
  }
  /* PF-0911 (2.ª vuelta): "propuesta en todo": la restricción de cada producto usa el mismo lead time y DOH que la propuesta (solo texto) */
  const unida = cl => { const pr = C && C.D.parametrosRestriccion, o = pr && pr.porClase && pr.porClase[cl], pc = pcDe(cl); return !!(o && pc && o.lt === pc.lt && o.dohObj === pc.dohObj); };
  function avisoHonesto(pc, igual) {
    const m3 = pc && pc.fuentes && pc.fuentes.m3, n = m3 ? m3.conDato + (m3.porDefecto || []).length : null;
    return `<p class="ui-aviso solo-bi"><span>${igual ? '<b>Propuesta sin validar.</b> El pedido sugerido de cada producto usa estos mismos parámetros (propuestos, todavía no validados por la analista): la orden es la suma de esos pedidos.' : '<b>Propuesta sin validar · vista aparte.</b> La orden oficial sale de la plantilla de la analista (parámetros de restricción); esto no cambia el pedido sugerido de cada producto.'}
      Antes de usarla, <b>Melissa</b> tiene que confirmar el <b>m³ por caja</b> de cada producto en EXPORTACION_MONICA.xlsx (T_EMPAQUES)${m3 ? `: hoy ${m3.medidasReales ? fN(n - m3.medidasReales) + ' de ' + fN(n) : 'los ' + fN(n)} productos usan un m³ estimado${(m3.porDefecto || []).length ? ' y ' + fN(m3.porDefecto.length) + ' uno por defecto' : ''}` : ''}, y las fechas de embarque.</span></p>`;
  }
  /* rediseño 8-dic (§2.4.4): el tránsito del país en UNA tabla de facturas y pedidos (.ui-tabla); qué productos trae cada una, plegado */
  function yaPedidoHtml(cl) {
    const xs = yaPedido(cl);
    if (!xs.length) return `<p class="small muted">${esc(cl)} no tiene pedidos abiertos ni facturas en camino en los datos.</p>`;
    const tot = xs.reduce((a, x) => a + x.pz, 0);
    return `<div class="ui-tabla-w" role="region" tabindex="0" aria-label="${esc('Tránsito de ' + cl)}"><table class="ui-tabla ord-yt">
      <colgroup><col class="w-160"><col><col class="w-96"><col class="w-96"><col class="w-96"><col class="w-112"></colgroup>
      <thead><tr><th scope="col">Factura o pedido</th><th scope="col">Qué es</th><th scope="col" class="n">Fecha</th><th scope="col" class="n">Llega</th><th scope="col" class="n">Productos</th><th scope="col" class="n">Piezas</th></tr></thead>
      <tbody>${xs.map(x => `<tr><th scope="row" title="${esc(x.orden + (x.pedido && x.pedido !== x.orden ? ' · pedido ' + x.pedido : ''))}">${esc(corto(x.orden))}${x.pedido && x.pedido !== x.orden ? ` <small class="muted">${esc(corto(x.pedido))}</small>` : ''}</th><td>${esc(x.tipo)}${/simul/i.test(x.origen) ? ' <small class="muted">· fechas simuladas</small>' : ''}</td><td class="n">${fF(x.fecha)}</td><td class="n" title="${esc(x.llegaFuente)}">${fF(x.llega)}</td><td class="n">${fN(x.productos)}</td><td class="n">${fN(x.pz)}</td></tr>`).join('')}</tbody>
      ${xs.length > 1 ? `<tfoot><tr><th scope="row">Total</th><td></td><td></td><td></td><td></td><td class="n">${fN(tot)}</td></tr></tfoot>` : ''}</table></div>
      ${yaPedidoProductos(cl, xs)}
      <p class="small muted">Ya cuentan en el cálculo: suman como "en camino" o llegan en su mes. La orden nueva es aparte.</p>`;
  }
  /* 2-dic-2026 (agente D, pedido del usuario: "saber qué productos en específico tenemos en tránsito"): producto por producto de cada orden
     ya hecha (factura en camino o pedido sin facturar), con sus piezas y la llegada estimada. Mismos datos que la tabla de arriba. */
  function yaPedidoProductos(cl, xs) {
    const fs = xs.flatMap(x => x.items.slice().sort((a, b) => b.pz - a.pz).map(it => ({ x, it })));
    if (!fs.length) return '';
    return `<details class="ui-mas"><summary>Qué productos trae cada una (${fN(fs.length)})</summary><div class="ui-mas-b"><div class="ui-tabla-w" role="region" tabindex="0" aria-label="${esc('Productos en camino de ' + cl)}"><table class="ui-tabla compacta ord-yt">
      <colgroup><col class="w-160"><col><col class="w-80"><col class="w-96"><col class="w-96"></colgroup>
      <thead><tr><th scope="col">Factura o pedido</th><th scope="col">Producto</th><th scope="col" class="n">Cajas</th><th scope="col" class="n">Piezas</th><th scope="col" class="n">Llega</th></tr></thead>
      <tbody>${fs.map(({ x, it }) => `<tr><th scope="row" title="${esc(x.orden)}">${esc(corto(x.orden))} <small class="muted">${esc(x.tipo === 'Pedido sin facturar' ? 'pedido' : 'factura')}</small></th><td title="${esc(nomP(it.id) + ' · ' + it.cod)}">${esc(nomP(it.id))} <small class="muted">${esc(it.cod)}</small></td><td class="n">${fN(it.cajas)}</td><td class="n">${fN(it.pz)}</td><td class="n">${fF(x.llega)}</td></tr>`).join('')}</tbody></table></div></div></details>`;
  }

  /* ---------- O11-ARMAR (0.9.12, 1-dic-2026) · "Armar mi pedido": el KAM elige sus contenedores; la sugerencia no es obligatoria ----------
     Pedido del usuario: "además de la sugerencia en el contenedor, poder jugar con el pedido de manera que pueda seleccionar el contenedor que yo
     quiera y visualizarlo, que el tema de la sugerencia no sea mandatorio".
     - Contenedores: cualquier tipo de T_CONTENEDORES (propuesta097.contenedores), con +/− por tipo. Se marcan los permitidos para el país
       (porClase.opciones) y el sugerido; un tipo no permitido lleva un aviso, nunca un bloqueo.
     - "Ajustar la carga a mis contenedores": la misma regla que restriccion.repartir_carga (mismos días de venta a cada producto, bisección de
       60 pasos, redondeo a cajas), con ordenes[].recalculo del generador. Meta: con "Llenar los contenedores", la capacidad útil elegida; sin
       llenar, lo que falta (sin bajar del mínimo en m³) recortado a la capacidad + tolerancia. Con la combinación sugerida y el llenado de la
       regla del país, la meta es la del motor: da exactamente la orden sugerida (más ajusteCajas, la caja que suma el redondeo del motor).
     - "Mantener lo sugerido": la carga sugerida tal cual, en mis contenedores: dice si entra o cuánto sobra.
     - Simulación: se guarda solo en este navegador (localStorage, por KAM, país y mes); no cambia el pedido sugerido ni el forecast.
     Sin recalculo o sin catálogo en datos.json, el botón no aparece. */
  const AR = { abierto: false, cl: null, mes: null, sel: {}, modo: 'ajustar', llenar: null };
  const armarListo = o => !!(o && o.recalculo && (o.recalculo.filas || []).length && ((X7() || {}).contenedores || []).length);
  const catalogo = () => ((X7() || {}).contenedores || []).slice().sort((a, b) => (a.m3Util || 0) - (b.m3Util || 0));
  const permitidos = pc => new Set(((pc && pc.opciones) || []).map(x => x.tipo));
  const tiposSug = o => { const el = elegidaDe(o); return el ? unidades(el, pcDe(AR.cl || st.cl) || {}, o).map(u => u.tipo) : []; };
  const conteo = ts => ts.reduce((a, t) => { a[t] = (a[t] || 0) + 1; return a; }, {});
  const mismaSel = (a, b) => { const ka = Object.keys(a).filter(k => a[k] > 0), kb = Object.keys(b).filter(k => b[k] > 0); return ka.length === kb.length && ka.every(k => a[k] === b[k]); };
  const regla = () => (X7() || {}).reglaContenedor || {};
  /* 0.10.7: carga máxima de unos contenedores con la tolerancia, sin pasar el tope de uso de cada uno (fcst/tarimas.py › tope_con_tolerancia) */
  const capConTol = (us, t) => us.reduce((a, u) => a + Math.min(u.cap * (1 + (t || 0)), ok(u.tope) ? u.tope : Infinity), 0);
  const tarimaTxt = () => { const t = (X7() || {}).tarima; return t && t.utilMax > 0 ? `${pct(t.utilMax)} del volumen con las tarimas` : ''; };
  const llenarDef = pc => regla().completarMensual === true;      // 9-dic: sin modo lote, siempre la regla mensual
  const claveAR = (cl, m) => `o11-armar|${(C && C.D && C.D.kam) || ''}|${cl}|${m}`;
  function guardarAR() { try { localStorage.setItem(claveAR(AR.cl, AR.mes), JSON.stringify({ sel: AR.sel, modo: AR.modo, llenar: AR.llenar })); } catch (e) { } }
  function leerAR(cl, m) { try { const x = JSON.parse(localStorage.getItem(claveAR(cl, m)) || 'null'); return x && x.sel ? x : null; } catch (e) { return null; } }
  function borrarAR(cl, m) { try { localStorage.removeItem(claveAR(cl, m)); } catch (e) { } }
  function iniciarAR(cl, m, o, pc) {
    const g = leerAR(cl, m);
    AR.cl = cl; AR.mes = m;
    AR.sel = g ? g.sel : conteo(tiposSug(o));
    AR.modo = g && g.modo === 'mantener' ? 'mantener' : 'ajustar';
    AR.llenar = g && typeof g.llenar === 'boolean' ? g.llenar : llenarDef(pc);
    return !!g;
  }
  /* repartir_carga en JS (misma aritmética que restriccion.py: los mismos números de punto flotante dan las mismas cajas) */
  function repartirJS(rs, diasObj, meta, med) {
    const q = rs.map(r => { const vd = Math.max(r.vd || 0, 0); return { vd, raw: (r.falta || 0) > 0 ? r.falta : vd * diasObj - (r.pos || 0), ppc: r.ppc, m3: r.m3Caja || med || 0 }; });
    const m3De = d => { let s = 0; for (const x of q) if (x.ppc) s += Math.ceil(Math.max(0, x.raw + d * x.vd) / x.ppc - 1e-9) * x.m3; return s; };
    let lo = -Math.max(diasObj, 1) * 2, hi = 400, delta;
    if (m3De(hi) <= meta) delta = hi;
    else { for (let i = 0; i < 60; i++) { const mid = (lo + hi) / 2; if (m3De(mid) <= meta + 1e-9) lo = mid; else hi = mid; } delta = lo; }
    return { delta, cajas: q.map(x => x.ppc ? Math.ceil(Math.max(0, x.raw + delta * x.vd) / x.ppc - 1e-9) : 0) };
  }
  /* mi pedido: {us (contenedores), cap, items por producto, totales, meta, delta, esSug} */
  function calcularAR(o, pc) {
    const R = o.recalculo, cs = R.cols, rows = R.filas.map(f => { const r = {}; cs.forEach((k, i) => { r[k] = f[i]; }); return r; });
    const tipos = []; Object.keys(AR.sel).forEach(t => { for (let i = 0; i < (AR.sel[t] || 0); i++) tipos.push(t); });
    const combo = Object.entries(conteo(tipos)).sort((a, b) => (unidades({ tipos: [b[0]] }, pc, o)[0] || {}).cap - (unidades({ tipos: [a[0]] }, pc, o)[0] || {}).cap).map(([t, n]) => `${n}×${t}`).join(' + ');
    const us = unidades({ tipos }, pc, o), cap = us.reduce((a, u) => a + u.cap, 0);
    const sugSel = conteo(tiposSug(o)), esSug = mismaSel(AR.sel, sugSel), v = (o.contenedor || {}).ventana || {}, tcap = ok(v.toleranciaCapacidad) ? v.toleranciaCapacidad : ok(regla().toleranciaCapacidad) ? regla().toleranciaCapacidad : 0.03;
    const capMax = capConTol(us, tcap);      // 0.10.7: la tolerancia nunca pasa el tope de uso de cada contenedor (como restriccion.elegir_contenedores)
    const sugPorId = new Map(filas(o).map(f => [f.id, f]));
    let meta = null, delta = null, cajas;
    const igualSug = AR.modo === 'mantener' || (esSug && AR.llenar === llenarDef(pc));
    if (igualSug) cajas = rows.map(r => ((sugPorId.get(r.id) || {}).cajas) || 0);
    else {
      const qObj = ok(v.m3Objetivo) ? v.m3Objetivo : o.m3, qMin = ok(v.m3MinDoh) ? v.m3MinDoh : 0;
      meta = AR.llenar ? cap : Math.min(Math.max(qObj, qMin), capMax);
      const rp = repartirJS(rows, R.diasObj, meta, R.med); delta = rp.delta;
      cajas = rp.cajas.map((c, i) => Math.max(0, c + (rows[i].ajusteCajas || 0)));
    }
    const items = rows.map((r, i) => { const cj = cap > 0 || igualSug ? cajas[i] : 0, pz = cj * r.ppc, m3 = cj * (r.m3Caja || R.med || 0), vd = Math.max(r.vd || 0, 0), s = sugPorId.get(r.id);
      return { id: r.id, vd, pos: r.pos, ppc: r.ppc, cajas: cj, pz, m3, crc: pz * (r.precioPz || 0), dias: vd > 0 ? (r.pos + pz) / vd : null, sinPrecio: pz > 0 && !r.precioPz,
        porDefecto: !r.m3Caja, sugCajas: s ? s.cajas : 0, sugPz: s ? s.pz : 0, sugDias: vd > 0 ? (r.pos + (s ? s.pz : 0)) / vd : null }; });
    const t = k => items.reduce((a, x) => a + (+x[k] || 0), 0), vdT = t('vd'), posT = t('pos');
    const tot = { pz: t('pz'), cajas: t('cajas'), m3: t('m3'), crc: t('crc') };
    return { us, cap, capMax, combo, items, tot, meta, delta, esSug, igualSug, tcap, cobertura: vdT > 0 ? (posT + tot.pz) / vdT : null, coberturaSug: vdT > 0 ? (posT + o.pz) / vdT : null };
  }
  /* llenado de cada contenedor con la carga (grandes primero, el más chico al final, como el dibujo) */
  function llenados(us, m3) { let r = m3; return us.map((u, j) => { const d = j === us.length - 1 ? r : Math.min(r, u.cap); r -= d; return { tipo: u.tipo, cap: u.cap, m3: d, ll: u.cap ? d / u.cap : 0 }; }); }
  function avisosAR(o, pc, cl, A) {
    const L = [], per = permitidos(pc), dMin = diasMas(pc, pc.dohMin), dMax = ok(pc.dohMax) ? diasMas(pc, pc.dohMax) : null;
    if (!A.us.length) return [['bad', 'Elige al menos un contenedor con los botones +.']];
    const noPer = [...new Set(A.us.map(u => u.tipo))].filter(t => per.size && !per.has(t));
    noPer.forEach(t => L.push(['warn', `El ${t} no está permitido para ${cl} (no está entre sus contenedores permitidos): confírmalo con logística antes de usarlo.`]));
    const sobre = A.tot.m3 - A.capMax;
    if (sobre > 1e-6) L.push(['bad', `No entra: la carga (${f1(A.tot.m3)} m³) pasa la capacidad útil de tus contenedores (${f1(A.cap)} m³) en ${f1(A.tot.m3 - A.cap)} m³. Agrega un contenedor o usa "Ajustar la carga".`]);
    else if (A.tot.m3 > A.cap * 1.005) L.push(['info', `Va ${pct(A.tot.m3 / A.cap - 1)} sobre la capacidad útil: hasta ${pct(A.tcap)} cuenta como lleno (el m³ por caja es estimado), sin pasar el ${tarimaTxt() || 'tope de uso'}.`]);
    else if (A.cap - A.tot.m3 > 0.02 * A.cap) L.push(['info', `Sobra espacio: quedan ${f1(A.cap - A.tot.m3)} m³ libres (${pct(1 - A.tot.m3 / A.cap)} de la capacidad útil).`]);
    const ll = llenados(A.us, A.tot.m3), ult = ll[ll.length - 1];
    if (A.us.length && pc.llenadoMin && ult && ult.ll < pc.llenadoMin - 1e-6 && A.tot.m3 > 0) L.push(['warn', `El ${A.us.length > 1 ? 'último contenedor' : 'contenedor'} (${ult.tipo}) va al ${pct(ult.ll)}: el mínimo para ${cl} es ${pct(pc.llenadoMin)}.`]);
    if (ok(A.delta) && Math.abs(A.delta) >= 0.5 && !A.igualSug) L.push(['info', A.delta > 0 ? `Para llenarlos se suman ${fN(A.delta)} días de venta a cada producto.` : `Para que entre se restan ${fN(-A.delta)} días de venta a cada producto.`]);
    const bajo = A.items.filter(x => ok(x.dias) && x.dias < dMin - 1e-6 && x.vd > 0), bajoS = A.items.filter(x => ok(x.sugDias) && x.sugDias < dMin - 1e-6 && x.vd > 0);
    const alto = dMax ? A.items.filter(x => ok(x.dias) && x.dias > dMax + 1e-6 && x.pz > 0) : [], altoS = dMax ? A.items.filter(x => ok(x.sugDias) && x.sugDias > dMax + 1e-6 && x.sugPz > 0) : [];
    if (bajo.length) L.push([bajo.length > bajoS.length ? 'warn' : 'info', `Queda bajo el mínimo (${fN(dMin)} días) en ${bajo.length} producto${bajo.length === 1 ? '' : 's'}${bajoS.length ? ` (con la sugerida, ${bajoS.length})` : ''}.`]);
    if (alto.length) L.push([alto.length > altoS.length ? 'warn' : 'info', `Pasa el máximo (${fN(dMax)} días) en ${alto.length} producto${alto.length === 1 ? '' : 's'}${altoS.length ? ` (con la sugerida, ${altoS.length})` : ''}.`]);
    if (ok(A.cobertura) && A.cobertura < dMin) L.push(['warn', `El país queda en ${fN(A.cobertura)} días, bajo su mínimo de ${fN(dMin)}.`]);
    if (ok(A.cobertura) && dMax && A.cobertura > dMax) L.push(['warn', `El país queda en ${fN(A.cobertura)} días, sobre su máximo de ${fN(dMax)}.`]);
    const sp = A.items.filter(x => x.sinPrecio).length; if (sp) L.push(['info', `${sp} producto${sp === 1 ? '' : 's'} sin precio de lista: el monto queda corto.`]);
    return L;
  }
  /* "Editar cantidades" (rediseño 8-dic; antes "Armar mi pedido"): contenedores con − / + y cómo cargarlos. Mismo estado AR y mismo localStorage. */
  function armarControles(o, pc, cl, A) {      // A: con la simulación ya calculada, el resultado (llenado, avisos) va desde el primer pintado
    const per = permitidos(pc), sug = conteo(tiposSug(o));
    const fila = c => { const n = AR.sel[c.tipo] || 0, p = !per.size || per.has(c.tipo), id = 'o11-ar-n-' + c.tipo.replace(/[^\w]/g, '');
      return `<li class="ord-ar-t${n ? ' on' : ''}${p ? '' : ' np'}"><div class="ord-ar-nm"><b>${esc(c.tipo)}</b><small>${f1(c.m3Util)} m³ útiles${c.cargaMaxKg ? ' · ' + fN(c.cargaMaxKg) + ' kg' : ''}${sug[c.tipo] ? ' · sugerido' + (sug[c.tipo] > 1 ? ' ×' + sug[c.tipo] : '') : ''}${p ? '' : ` · <span class="ord-np" title="No está entre los contenedores permitidos para ${esc(cl)}">no permitido para ${esc(cl)}</span>`}</small></div>
        <div class="ord-ar-st" role="group" aria-label="${esc('Cantidad de ' + c.tipo)}"><button type="button" class="ui-btn sec ico" data-o11dec="${esc(c.tipo)}" aria-label="${esc('Quitar un ' + c.tipo)}"${n ? '' : ' disabled'}>−</button>
        <output id="${id}" aria-live="polite" data-o11n="${esc(c.tipo)}">${n}</output><button type="button" class="ui-btn sec ico" data-o11inc="${esc(c.tipo)}" aria-label="${esc('Agregar un ' + c.tipo)}">+</button></div></li>`; };
    return `<p class="ui-aviso info"><span><b>Simulación.</b> No cambia el pedido sugerido ni tu forecast. Se guarda solo en este navegador, para ${esc(cl)} ${ml(o.mes)}.</span></p>
      <div class="ord-ar-g">
        <fieldset class="ord-ar-f"><legend>Tus contenedores</legend><ul class="ord-ar-l">${catalogo().map(fila).join('')}</ul></fieldset>
        <fieldset class="ord-ar-f"><legend>Cómo cargarlos</legend>
          <label class="ord-ar-r"><input type="radio" name="o11-ar-modo" value="ajustar"${AR.modo === 'ajustar' ? ' checked' : ''}> <span><b>Ajustar la carga a mis contenedores</b><small>Suma o resta los mismos días de venta a cada producto, como el cálculo de la orden.</small></span></label>
          <label class="ord-ar-c"><input type="checkbox" id="o11-ar-llenar"${AR.llenar ? ' checked' : ''}${AR.modo === 'ajustar' ? '' : ' disabled'}> <span>Llenar los contenedores <small>Sin marcar: pide lo que falta y recorta si no entra.${llenarDef(pc) ? ' La regla de ' + esc(cl) + ' es llenar.' : ' La regla de ' + esc(cl) + ' es pedir lo que falta.'}</small></span></label>
          <label class="ord-ar-r"><input type="radio" name="o11-ar-modo" value="mantener"${AR.modo === 'mantener' ? ' checked' : ''}> <span><b>Mantener lo sugerido</b><small>La misma carga de la sugerencia: dice si entra o cuánto espacio sobra.</small></span></label>
          <span class="ui-btns"><button type="button" class="ui-btn txt" id="o11-ar-reset" data-o11reset>Volver a la sugerencia</button></span>
        </fieldset>
      </div>
      <p class="vh" role="status" id="o11-ar-st"></p>
      <div id="o11-ar-res" class="ord-ar-res">${A ? armarResultado(o, pc, cl, A) : ''}</div>`;
  }
  /* avisos de mi pedido y "Contra la sugerida" (plegado); la tabla de productos es la misma de la orden */
  function armarResultado(o, pc, cl, A) {
    const el = elegidaDe(o), capS = unidades(el || { combinacion: o.combinacion }, pc, o).reduce((a, u) => a + u.cap, 0);
    const dMin = diasMas(pc, pc.dohMin), dMax = ok(pc.dohMax) ? diasMas(pc, pc.dohMax) : null, av = avisosAR(o, pc, cl, A);
    const bajo = xs => xs.filter(x => ok(x) && x < dMin - 1e-6).length;
    const fila = (t, s, m, d) => `<tr><th scope="row">${t}</th><td class="n">${s}</td><td class="n">${m}</td><td class="n">${d}</td></tr>`;
    const dif = (a, b, f = fN) => { const x = a - b; return Math.abs(x) < 0.5 && f === fN ? '0' : (x > 0 ? '+' : x < 0 ? '−' : '') + f(Math.abs(x)); };
    const lls = llenados(A.us, A.tot.m3), llT = A.cap ? A.tot.m3 / A.cap : null, vdP = A.items.filter(x => x.vd > 0);
    return `${A.us.length ? `<p class="small">${lls.map((x, i) => `Contenedor ${i + 1} (${esc(x.tipo)}): <b>${pct(x.ll)}</b>`).join(' · ')}</p>` : ''}
      ${av.length ? `<ul class="ord-ar-av" aria-label="Avisos de mi pedido">${av.map(([t, s]) => `<li class="ui-aviso ${t === 'bad' ? 'bad' : t === 'warn' ? '' : 'info'}"><span>${s}</span></li>`).join('')}</ul>` : '<p class="small up">Sin avisos: respeta la capacidad, el llenado mínimo y los días mínimo y máximo.</p>'}
      <details class="ui-mas"><summary>Mi pedido contra la sugerida</summary><div class="ui-mas-b"><div class="ui-tabla-w" role="region" tabindex="0" aria-label="Mi pedido contra la sugerida"><table class="ui-tabla compacta">
        <colgroup><col><col class="w-144"><col class="w-144"><col class="w-112"></colgroup>
        <thead><tr><th scope="col">Contra la sugerida</th><th scope="col" class="n">Sugerida</th><th scope="col" class="n">Mi pedido</th><th scope="col" class="n">Diferencia</th></tr></thead><tbody>
        ${fila('Contenedores', esc(o.combinacion || '—'), esc(A.combo || '—'), dif(A.us.length, (el && el.unidades) || o.contenedores || 0))}
        ${fila('Capacidad útil', f1(capS) + ' m³', f1(A.cap) + ' m³', dif(A.cap, capS, f1) + ' m³')}
        ${fila('m³ cargados', f1(o.m3) + ' m³', f1(A.tot.m3) + ' m³', dif(A.tot.m3, o.m3, f1) + ' m³')}
        ${fila('Llenado', pct(o.llenado), pct(llT), ok(llT) && ok(o.llenado) ? dif(Math.round(llT * 100), Math.round(o.llenado * 100)) + ' pts' : '—')}
        ${fila('Piezas', fN(o.pz), fN(A.tot.pz), dif(A.tot.pz, o.pz))}
        ${fila('Cajas', fN(o.cajas), fN(A.tot.cajas), dif(A.tot.cajas, o.cajas))}
        ${fila('Monto', crcC(o.crc), crcC(A.tot.crc), (A.tot.crc >= o.crc ? '+' : '−') + crcC(Math.abs(A.tot.crc - o.crc)))}
        ${fila(`Días del país (mín. ${fN(dMin)}${dMax ? ', máx. ' + fN(dMax) : ''})`, ok(A.coberturaSug) ? fN(A.coberturaSug) + ' d' : '—', ok(A.cobertura) ? fN(A.cobertura) + ' d' : '—', ok(A.cobertura) && ok(A.coberturaSug) ? dif(A.cobertura, A.coberturaSug) + ' d' : '—')}
        ${fila('Productos bajo el mínimo', fN(bajo(vdP.map(x => x.sugDias))), fN(bajo(vdP.map(x => x.dias))), dif(bajo(vdP.map(x => x.dias)), bajo(vdP.map(x => x.sugDias))))}
      </tbody></table></div></div></details>`;
  }

  /* ---------- pestaña Órdenes ----------
     0.10.9 (9-dic-2026, propuesta A elegida por la usuaria: "toda esa interfaz está horrible, esa forma de ver los productos muy anticuada… hazlo
     bien"): UNA lista de órdenes por país a todo el ancho (embarque, OC límite con los días que faltan, contenedor, cajas, cuánto ocupa el contenedor y
     un solo estado). Al tocar un país, su orden se abre DEBAJO de su fila (como el detalle en Capturar; tocarla otra vez la cierra) y esa fila es el
     encabezado de la orden: las cifras de las 5 tarjetas de antes, las mismas cuentas, y con "Editar cantidades" las de mi pedido. Debajo: los avisos
     en una sola caja (el "!" rojo del mes en curso pasó a un aviso escrito), "Cómo va cargado" (barra de composición, 2D/3D y manifiesto de carga:
     app_5 › ordCarga), "Órdenes de los próximos meses" y, plegados, el cálculo de cada producto, el tránsito, ¿Por qué?, otras opciones y de dónde sale
     cada dato. Antes (rediseño 8-dic, §2.4): lista a la izquierda y la orden a la derecha con 5 tarjetas. */
  const ED = {};      // "Editar cantidades" encendido por país y mes (en esta visita); sin elección, encendido si hay una simulación guardada
  const edKey = (cl, m) => cl + '|' + m;
  const editando = (cl, o) => { const k = edKey(cl, o.mes); if (!armarListo(o)) return false; if (!(k in ED)) ED[k] = !!leerAR(cl, o.mes); return ED[k]; };
  const ocDe = o => fechasDe(o).oc;
  /* UN estado por país, el de su próxima orden según la OC límite: A tiempo, Crear OC ya (7 días o menos), OC vencida o Sin orden */
  function estadoPais(c) {
    const pc = pcDe(c), o = pc && (pc.ordenes || [])[0];
    if (!o) { const es = (pc && pc.esperas) || [], e = es.find(x => x.regla !== 'tarde') || es[0]; return { k: 'espera', t: 'Sin orden', tit: e ? mayus(fechasTxt(e.motivo)) : 'No le hace falta pedir en estos meses' }; }
    const oc = ocDe(o), d = oc ? diasEntre(hoyIso(), String(oc).slice(0, 10)) : null;
    if (o.estado === 'tarde' || o.tarde === true || (d != null && d < 0)) return { k: 'tarde', t: 'OC vencida', tit: oc ? 'La OC tenía que crearse a más tardar el ' + fF(oc) + ': lo que falta pasa a la orden siguiente' : 'La OC ya no llega a tiempo' };
    if (d != null && d <= 7) return { k: 'pronto', t: 'Crear OC ya', tit: 'Crear la OC a más tardar el ' + fF(oc) + ' (' + cuando(oc) + ')' };
    return { k: 'ok', t: 'A tiempo', tit: oc ? 'Hay tiempo: crear la OC a más tardar el ' + fF(oc) + ' (' + cuando(oc) + ')' : '' };
  }
  const chipEstado = e => `<span class="ordr-chip ${e.k}" title="${esc(e.tit)}"><i aria-hidden="true"></i>${esc(e.t)}</span>`;
  function ordenPaises() {
    const S = C.S, todos = (C.D.clases || []).filter(c => pcDe(c));
    const xs = S && S.dist && S.dist !== 'TODOS' ? todos.filter(c => c === S.dist) : todos;
    return xs.map(c => [c, (pcDe(c).ordenes || [])[0] || null]).sort((a, b) => String(a[1] ? ocDe(a[1]) || '9' : '99').localeCompare(String(b[1] ? ocDe(b[1]) || '9' : '99'))).map(x => x[0]);
  }
  /* un aviso de la orden: un renglón con su ícono, dentro de la caja de avisos */
  const nota = (html, k) => `<p class="ordr-nota"><span class="ordr-ico ${k || 'info'}" aria-hidden="true">${k === 'warn' || k === 'bad' ? '!' : 'i'}</span><span>${html}</span></p>`;
  /* el "!" rojo de antes, en palabras: el mes en curso (y los meses siguientes) cuya OC límite ya pasó quedan sin orden y lo que les falta pasa a la
     próxima orden. Solo en la próxima orden. Los meses y sus piezas siguen en "Órdenes de los próximos meses" y en ¿Por qué? */
  function atrasoHtml(pc, o) {
    const o0 = (pc.ordenes || [])[0]; if (!o0 || o !== o0) return '';
    const xs = (pc.esperas || []).filter(e => e.regla === 'tarde' && e.mes < o0.mes).map(e => ({ mes: e.mes, oc: e.ocLimite, pz: ok(e.faltaTardePz) && e.faltaTardePz > 0 ? e.faltaTardePz : e.faltaPz, curso: !!e.enCurso }));
    const mc = pc.mesEnCurso;
    if (mc && mc.estado === 'tarde' && mc.mes < o0.mes) { const x = xs.find(y => y.mes === mc.mes); if (x) x.curso = true; else xs.push({ mes: mc.mes, oc: mc.ocLimite, pz: mc.faltaTardePz, curso: true }); }
    if (!xs.length) return '';
    xs.sort((a, b) => (a.mes < b.mes ? -1 : 1));
    const ms = xs.map(x => ml(x.mes) + (x.curso ? ' (mes en curso)' : '')), lista = ms.length === 1 ? ms[0] : ms.slice(0, -1).join(', ') + ' y ' + ms[ms.length - 1];
    return nota(xs.length === 1 ? `<b>${esc(mayus(lista))} quedó sin orden:</b> su OC límite era el ${fF(xs[0].oc)} y ya pasó. Lo que le falta${ok(xs[0].pz) && xs[0].pz > 0 ? ` (${fN(xs[0].pz)} pz)` : ''} pasa a esta orden.`
      : `<b>${esc(mayus(lista))} quedaron sin orden:</b> sus OC límite (${xs.map(x => fF(x.oc)).join(' y ')}) ya pasaron. Lo que les falta pasa a esta orden.`, 'warn');
  }
  /* las cifras del encabezado de la orden (antes, las 5 tarjetas; mismas cuentas). A = mi pedido con "Editar cantidades" */
  function cifras(pc, o, A) {
    const fx = fechasDe(o), el = elegidaDe(o), capS = unidades(el || { combinacion: o.combinacion }, pc, o).reduce((a, u) => a + u.cap, 0);
    const oc = fx.oc, vencida = (oc && oc < hoyIso()) || o.estado === 'tarde' || o.tarde === true, llT = A ? (A.cap ? A.tot.m3 / A.cap : null) : o.llenado;
    return {
      mes: { v: ml(o.mes) + (o.enCurso ? ' <small>(en curso)</small>' : ''), n: `se factura ${ml(fx.mesFactura)} · llega ${fF(fx.llega)}` },
      oc: { v: fF(oc), n: vencida ? (oc ? 'ya pasó: lo que falta pasa a la orden siguiente' : 'la OC ya no llega a tiempo') : (cuando(oc) + (fx.motor ? '' : ' · estimada')), mal: vencida },
      cont: { v: esc(A ? A.combo || 'sin contenedores' : o.combinacion || '—'), n: A ? `sugerido ${esc(o.combinacion || '—')}` : `${f1(o.m3)} de ${f1(capS)} m³ útiles` },
      cajas: { v: fN(A ? A.tot.cajas : o.cajas), n: A ? `sugerida ${fN(o.cajas)} · ${fN(A.tot.pz)} pz · ${crcC(A.tot.crc)}` : `${fN(o.pz)} pz · ${crcC(o.crc)}`, dat: ` data-o11-orden="${o.pz}" data-cajas="${A ? A.tot.cajas : o.cajas}"` },
      llen: { v: pct(llT), n: A ? `sugerida ${pct(o.llenado)}` : `de la capacidad útil${ok(pc.llenadoMin) ? ' · mínimo ' + pct(pc.llenadoMin) : ''}` }
    };
  }
  /* medidor fino del contenedor: ocupa (con la marca del tope de uso) o llenado (con la marca del mínimo) */
  const medidor = (v, max, min) => !ok(v) ? '' : `<span class="ordr-mtr${v > (max || 1.0005) ? ' sobre' : ''}" aria-hidden="true"><i style="--w:${Math.min(100, v * 100).toFixed(1)}%"></i>${max ? `<b style="--x:${(max * 100).toFixed(1)}%"></b>` : min ? `<b class="mn" style="--x:${(min * 100).toFixed(1)}%"></b>` : ''}</span>`;
  /* la fila de un país. Cerrada: su próxima orden. Abierta (ver = { o, A, rs }): la orden que se ve, con las cifras completas, y debajo la orden */
  function filaPais(c, ver) {
    const pc = pcDe(c), o0 = (pc.ordenes || [])[0], e = estadoPais(c), ab = !!ver, o = ab ? ver.o || o0 : o0, nP = o ? filas(o).length : 0;
    const cf = o ? cifras(pc, o, ab ? ver.A : null) : null;
    const rs = o ? (ab && ver.rs !== undefined ? ver.rs : (C.cargaResumen ? C.cargaResumen(c, o.mes, ab && ver.A ? 'mipedido' : 'orden') : null)) : null;
    const tar = !!(rs && rs.tar), ocu = rs ? rs.ocupa : o ? o.llenado : null;
    const sub0 = !o ? 'sin orden en estos meses' : ab ? (o !== o0 ? `Orden de ${ml(o.mes)} · próxima: ${ml(o0.mes)}` : `Próxima orden · ${fN(nP)} productos`) : `${fN(nP)} productos`;
    const subOc = tar ? (ab ? `${fN(rs.con)} de ${fN(rs.de)} tarimas con carga · ${fN(rs.libres)} ${rs.libres === 1 ? 'libre' : 'libres'} · máx. ${pct(rs.max)}` : `${fN(rs.con)} de ${fN(rs.de)} tarimas · máx. ${pct(rs.max)}`)
      : o ? (ab ? cf.llen.n : 'de la capacidad útil') : '';
    const fx = o ? fechasDe(o) : null;
    return `<li class="ordr-li${ab ? ' abierta' : ''}" data-pais="${esc(c)}">
      <button type="button" class="ordr-fb" data-ordpais="${esc(c)}" aria-expanded="${ab}"${ab ? ' aria-controls="ord-det"' : ''}>
        <span class="ordr-c c-pais"><b>${esc(c)}</b><small>${esc(sub0)}</small></span>
        <span class="ordr-c c-mes"><span class="vh">Embarque </span><b>${o ? cf.mes.v : '—'}</b><small>${o ? (ab ? cf.mes.n : 'llega ' + fF(fx.llega)) : ''}</small></span>
        <span class="ordr-c c-oc"><span class="vh">OC límite </span><b>${o ? cf.oc.v : '—'}</b><small class="${cf && cf.oc.mal ? 'tarde' : e.k}">${o ? cf.oc.n : ''}</small></span>
        <span class="ordr-c c-cont"><span class="vh">Contenedor </span><b>${o ? cf.cont.v : '—'}</b>${ab ? `<small>${cf.cont.n}</small>${tar ? `<small class="ordr-regla">carga ${cf.llen.v} de lo que cabe${ver.A ? ' · ' + cf.llen.n : ok(pc.llenadoMin) ? ' · mínimo para pedir: ' + pct(pc.llenadoMin) : ''}</small>` : ''}` : ''}</span>
        <span class="ordr-c c-cj"><span class="vh">Cajas </span><b${o ? cf.cajas.dat : ''}>${o ? cf.cajas.v : '—'}</b><small>${o ? (ab ? cf.cajas.n : fN(o.pz) + ' pz') : ''}</small></span>
        <span class="ordr-c c-ocu"><span class="vh">${tar ? 'Ocupa ' : 'Llenado '}</span><span class="ordr-oc-l"><b>${o ? pct(ocu) : '—'}</b>${o ? medidor(ocu, tar ? rs.max : null, tar ? null : pc.llenadoMin) : ''}</span><small>${esc(subOc)}</small></span>
        <span class="ordr-c c-est">${chipEstado(e)}</span>
        <span class="ordr-flecha" aria-hidden="true"></span>
      </button>`;
  }
  /* 9-dic-2026 (0.10.4, pedido de la usuaria): "Órdenes de los próximos meses" a la vista en la orden del país (antes, plegado en "¿Por qué <mes>?").
     Una fila por mes desde el mes en curso: si pide o espera, cajas, contenedor, OC límite y por qué. Resaltado: el primer mes que cumple las
     condiciones (la próxima orden); "viendo" = la orden abierta. Tocar un mes con orden abre esa orden (data-ordmes). */
  function mesesHtml(cl, pc, o) {
    const ords = pc.ordenes || [], esps = pc.esperas || []; if (!ords.length && !esps.length) return '';
    const filasM = ords.map(x => ({ m: x.mes, x })).concat(esps.filter(e => !ords.some(x => x.mes === e.mes)).map(e => ({ m: e.mes, e })))
      .sort((a, b) => a.m < b.m ? -1 : a.m > b.m ? 1 : 0);
    const prim = ords[0] && ords[0].mes;
    const fila = r => {      // dos filas por mes: los datos y, debajo y a lo ancho, por qué (gris, chico)
      if (r.x) { const x = r.x, es1 = x.mes === prim, ve = o && x.mes === o.mes, cls = `ord-mrow${es1 ? ' ord-m1' : ''}${ve ? ' ord-mver' : ''}`;
        return `<tr data-ordmes="${esc(x.mes)}" tabindex="0" class="${cls}" title="Abrir la orden de ${esc(ml(x.mes))}">
          <th scope="row">${ml(x.mes)}</th><td class="m-que">${es1 ? '<span class="pill good" title="El primer mes que cumple las condiciones: es la próxima orden">Próxima orden</span>' : 'Pide'}${ve && !es1 ? ' <span class="pill">viendo</span>' : ''}</td>
          <td class="n m-cj">${fN(x.cajas)}</td><td class="m-ct">${esc(x.combinacion || '—')}</td><td class="n m-oc">${fF(ocDe(x))}</td>
          <td class="m-res">${fN(x.cajas)} cajas · ${esc(x.combinacion || '—')} · OC límite ${fF(ocDe(x))}</td></tr>
          <tr data-ordmes="${esc(x.mes)}" class="${cls} ord-msub"><td colspan="5">${esc(fechasTxt(x.razonMes || x.motivo || ''))}</td></tr>`; }
      const e = r.e, fp = ok(e.faltaTardePz) && e.faltaTardePz > 0 ? e.faltaTardePz : e.faltaPz;
      return `<tr class="ord-mesp"><th scope="row">${ml(e.mes)}${e.enCurso ? ' <span class="muted">(en curso)</span>' : ''}</th>
        <td class="m-que">${e.regla === 'tarde' ? 'Tarde: no pide' : 'Espera'}</td><td class="n m-cj">—</td><td class="m-ct">—</td><td class="n m-oc">${e.ocLimite ? fF(e.ocLimite) : '—'}</td>
        <td class="m-res">OC límite ${e.ocLimite ? fF(e.ocLimite) : '—'}</td></tr>
        <tr class="ord-mesp ord-msub"><td colspan="5">${esc(fechasTxt(e.motivo || ''))}${ok(fp) && fp > 0 ? ` · lo que falta (${fN(fp)} pz) pasa a la orden siguiente` : ''}</td></tr>`;
    };
    /* 0.10.9b: m-res = cajas · contenedor · OC límite en un renglón, solo cuando el mes se ve como tarjeta (celular; estilos_ordenes.css › @container mes) */
    return `<section class="ui-sec ord-sec ordr-mes" aria-labelledby="ord-mes-t"><h3 class="ui-h3" id="ord-mes-t">Órdenes de los próximos meses <span class="muted">· toca un mes para ver su orden</span></h3>
      <div class="ui-tabla-w"><table class="ui-tabla compacta ord-meses"><colgroup><col class="w-144"><col class="w-144"><col class="w-80"><col><col class="w-96"></colgroup>
      <thead><tr><th scope="col">Mes</th><th scope="col">Qué pasa</th><th scope="col" class="n">Cajas</th><th scope="col">Contenedor</th><th scope="col" class="n">OC límite</th></tr></thead>
      <tbody>${filasM.map(fila).join('')}</tbody></table></div></section>`;
  }
  function porQueHtml(cl, pc, o) {
    const m = o.mes, tc = tardeCurso(pc);
    /* 0.10.4: la lista de esperas pasó a "Órdenes de los próximos meses" (mesesHtml), a la vista */
    const ult = pc.ultimaOrden ? `<p class="small">Orden anterior de ${esc(cl)}: <b>${fF(pc.ultimaOrden)}</b>.</p>` : '';
    return `${o.razonMes ? `<p><b>Mes sugerido: ${ml(m)}.</b> ${esc(fechasTxt(o.razonMes))}</p>` : ''}
      ${tc ? `<p class="ui-aviso bad"><span>${esc(tc)}</span></p>` : ''}
      ${condiciones(cl, pc, o)}
      <div class="ord-dib">${svgTiempo(cl, pc, m)}</div>
      <p class="small muted">Cobertura = (inventario que le queda + lo que viene en camino) ÷ venta diaria, al cierre de cada mes antes de pedir. La flecha es lo que sube con la orden.${pc.frecuenciaResultado ? ' Frecuencia que sale del cálculo: ' + esc(pc.frecuenciaResultado.texto) + '.' : ''}</p>
      ${ult}`;      // 0.10.4: esperas y órdenes siguientes, a la vista en mesesHtml (sin duplicar)
  }
  /* la orden del país, debajo de su fila: { o, A, html }. La fila abierta lleva las cifras (filaPais) */
  function detalleHtml(cl) {
    const pc = pcDe(cl), o = ordDe(cl, st.mes) || (pc.ordenes || [])[0];
    const plegado = (k, t, b, abierto) => `<details class="ui-mas" data-ordmas="${k}"${abierto ? ' open' : ''}><summary>${t}</summary><div class="ui-mas-b">${b}</div></details>`;
    if (!o) {      // el país espera todos los meses (sin orden): por qué y su cobertura
      const e = estadoPais(cl);
      return { o: null, A: null, html: `<header class="ord-h"><h2 class="ord-tit" id="ord-t" tabindex="-1">${esc(cl)}</h2><p class="small muted">Compra cada mes</p></header>
        <div class="ordr-notas">${nota(`<b>Sin orden en estos meses.</b> ${esc(e.tit)}.`, 'info')}</div>
        ${mesesHtml(cl, pc, null)}
        <div class="ord-dib">${svgTiempo(cl, pc, null)}</div>
        <div class="ordr-pls">${plegado('tr', `Tránsito de ${esc(cl)} · facturas y pedidos que ya vienen`, yaPedidoHtml(cl))}</div>` };
    }
    st.mes = o.mes;
    const ed = editando(cl, o), A = ed ? (iniciarAR(cl, o.mes, o, pc), calcularAR(o, pc)) : null;
    const al = alertas(o, pc).filter(a => a[1] !== 'Tarde' && a[1] !== 'OC vencida');      // la OC vencida o tarde ya la dice la fila (OC límite y estado)
    return { o, A, html: `<header class="ord-h"><h2 class="ord-tit" id="ord-t" tabindex="-1">${(pc.ordenes || [])[0] === o ? 'Próxima orden' : 'Orden'} de ${esc(cl)}</h2>
        <p class="small muted">Compra cada mes · ${fN(filas(o).length)} productos<span class="solo-bi"> · propuesta de compra, sin validar</span></p></header>
      <div class="ordr-notas" id="ord-notas">${atrasoHtml(pc, o)}${al.map(a => nota(`<b>${esc(a[1])}.</b> ${esc(fechasTxt(a[2]))}`, a[0] === 'bad' ? 'bad' : 'warn')).join('')}<div id="ord-carga-av"${ed ? ' hidden' : ''}>${avisosCont(o, pc)}</div></div>
      <section class="ui-sec ordr-carga" aria-labelledby="ord-carga-t">
        <div class="ordr-carga-h"><h3 class="ui-h3" id="ord-carga-t">Cómo va cargado <span class="muted" id="ord-carga-q">· ${ed ? 'mi pedido' : 'orden sugerida'}</span></h3>
          ${armarListo(o) ? `<label class="ord-sw"><input type="checkbox" role="switch" id="ord-editar"${ed ? ' checked' : ''}> <span>Editar cantidades</span></label>` : ''}</div>
        <div class="ordr-grid"><div class="ordr-comp-w" id="ord-comp"></div><div class="ordr-3d"><div id="ord-carga" class="ord-carga"></div></div><div class="ordr-man-w" id="ord-man"></div></div>
        <div class="ordr-pos" id="ord-pos"></div>
      </section>
      ${mesesHtml(cl, pc, o)}
      <div class="ordr-pls">
        ${plegado('calc', 'Cálculo de cada producto · venta diaria, le queda, le falta, piezas y monto', `<div id="ord-edicion"${ed ? '' : ' hidden'}>${ed ? armarControles(o, pc, cl, A) : ''}</div>
          <div id="ord-tabla">${ed ? tablaMiPedido(o, pc, A) : tablaHtml(cl, pc, o)}</div>`, ed)}
        ${plegado('tr', `Tránsito de ${esc(cl)} · facturas y pedidos que ya vienen`, yaPedidoHtml(cl))}
        ${plegado('pq', `¿Por qué ${ml(o.mes)}?`, porQueHtml(cl, pc, o))}
        ${plegado('op', 'Otras opciones de contenedor', opcionesHtml(o, pc))}
        ${plegado('fu', 'De dónde sale cada dato', avisoHonesto(pc, unida(cl)) + fuentesHtml(cl, pc, o))}
      </div>` };
  }
  /* "Cómo va cargado": la escena, la barra y el manifiesto los pinta app_5 (C.carga = ordCarga) con la orden o mi pedido (pedido3D, sin cambios);
     devuelve cuánto ocupa el contenedor (tarimas), que va en la fila abierta */
  function pintarCarga() {
    const el = $('#ord-carga'); if (!el || !C.carga) return;
    const o = ordDe(st.cl, st.mes); if (!o) return;
    const ed = editando(st.cl, o), rs = C.carga(el, st.cl, st.mes, ed ? 'mipedido' : 'orden');
    ponerFila(o, ed ? calcularAR(o, pcDe(st.cl)) : null, rs || null);
  }
  /* vuelve a pintar la fila abierta (el encabezado de la orden) con las cifras de la orden que se ve */
  function ponerFila(o, A, rs) {
    const li = document.querySelector('.ordr-li.abierta'); if (!li || li.dataset.pais !== st.cl) return;
    const t = document.createElement('ul'); t.innerHTML = filaPais(st.cl, { o, A, rs }) + '</li>';
    const nb = t.querySelector('.ordr-fb'), vb = li.querySelector(':scope > .ordr-fb'), foco = document.activeElement === vb;
    vb.replaceWith(nb); if (foco) nb.focus({ preventScroll: true });
  }
  /* después de un cambio en "Editar cantidades": la fila abierta, controles (sin recrearlos: el foco queda), avisos, tabla y carga */
  function refrescarEdicion(todo) {
    const cl = st.cl, o = ordDe(cl, st.mes), pc = pcDe(cl); if (!o || !pc) return;
    const ed = editando(cl, o), A = ed ? calcularAR(o, pc) : null;
    const box = $('#ord-edicion');
    if (box) {
      box.hidden = !ed;
      if (!ed) box.innerHTML = '';
      else if (todo || !box.querySelector('#o11-ar-res')) box.innerHTML = armarControles(o, pc, cl);
      else {
        box.querySelectorAll('[data-o11n]').forEach(e => { const n = AR.sel[e.dataset.o11n] || 0; e.textContent = n; const li = e.closest('li'); li.classList.toggle('on', n > 0); li.querySelector('[data-o11dec]').disabled = !n; });
        const ll = $('#o11-ar-llenar'); if (ll) { ll.disabled = AR.modo !== 'ajustar'; ll.checked = !!AR.llenar; }
      }
      const res = $('#o11-ar-res'); if (res && A) res.innerHTML = armarResultado(o, pc, cl, A);
      const pl = box.closest('details'); if (pl && ed && todo) pl.open = true;      // 0.10.9: al encender "Editar cantidades" se abre el cálculo de cada producto
    }
    const tb = $('#ord-tabla'); if (tb) tb.innerHTML = ed ? tablaMiPedido(o, pc, A) : tablaHtml(cl, pc, o);
    const q = $('#ord-carga-q'); if (q) q.textContent = '· ' + (ed ? 'mi pedido' : 'orden sugerida');
    const av = $('#ord-carga-av'); if (av) av.hidden = ed;
    pintarCarga();      // la carga y, con su resumen, la fila abierta
  }
  function eventoArmar(t) {
    const o = ordDe(st.cl, st.mes), pc = pcDe(st.cl); if (!o || !pc) return false;
    if (t.dataset.o11inc) { AR.sel[t.dataset.o11inc] = Math.min(12, (AR.sel[t.dataset.o11inc] || 0) + 1); guardarAR(); refrescarEdicion(); return true; }
    if (t.dataset.o11dec) { AR.sel[t.dataset.o11dec] = Math.max(0, (AR.sel[t.dataset.o11dec] || 0) - 1); guardarAR(); refrescarEdicion(); if (t.disabled) { const inc = t.parentNode.querySelector('[data-o11inc]'); if (inc) inc.focus(); } return true; }
    if (t.dataset.o11reset != null) {
      borrarAR(st.cl, st.mes); AR.sel = conteo(tiposSug(o)); AR.modo = 'ajustar'; AR.llenar = llenarDef(pc);
      refrescarEdicion(true); const r = $('#o11-ar-reset'); if (r) r.focus(); const s = $('#o11-ar-st'); if (s) s.textContent = 'Volviste a la sugerencia.'; return true;
    }
    return false;
  }
  function cambioOrd(ev) {
    const t = ev.target; if (!t) return;
    if (t.id === 'ord-editar') {
      const o = ordDe(st.cl, st.mes), pc = pcDe(st.cl); if (!o || !pc) return;
      ED[edKey(st.cl, o.mes)] = t.checked;
      if (t.checked) { iniciarAR(st.cl, o.mes, o, pc); AR.cl = st.cl; AR.mes = o.mes; }
      refrescarEdicion(true); return;
    }
    if (t.name === 'o11-ar-modo') { AR.modo = t.value; guardarAR(); refrescarEdicion(); }
    else if (t.id === 'o11-ar-llenar') { AR.llenar = t.checked; guardarAR(); refrescarEdicion(); }
  }
  function tip(ev) {
    const t = $('#o11-tip'); if (!t) return;
    const el = ev && ev.target.closest && ev.target.closest('[data-o11t]');
    if (!el) { t.hidden = true; return; }
    t.textContent = el.dataset.o11t; t.hidden = false;
    const w = t.offsetWidth, h = t.offsetHeight, x = Math.min(innerWidth - w - 8, Math.max(8, ev.clientX + 12)), y = ev.clientY + h + 20 > innerHeight ? ev.clientY - h - 12 : ev.clientY + 16;
    t.style.left = x + 'px'; t.style.top = y + 'px';
  }
  /* abrir la orden de un país (debajo de su fila); tocar la fila abierta la cierra y otra vez la abre */
  function elegir(cl, foco) {
    if (cl === st.cl) st.cerrado = !st.cerrado;
    else { st.cl = cl; st.cerrado = false; const pc = pcDe(cl); st.mes = pc && (pc.ordenes || [])[0] ? pc.ordenes[0].mes : null; }
    pintar($('#ord-box'));
    const b = document.querySelector(`.ordr-li[data-pais="${CSS.escape(cl)}"] > .ordr-fb`);
    if (b && foco) {
      b.focus({ preventScroll: true });
      const r = b.getBoundingClientRect(), arriba = matchMedia('(max-width: 760px)').matches ? 8 : 116;      // 116 = barra + pestañas fijas
      if (!st.cerrado && (r.top < arriba || r.top > innerHeight * 0.45)) b.closest('li').scrollIntoView({ block: 'start', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }
  function clicOrd(ev) {
    const t = ev.target.closest && ev.target.closest('button,tr[data-ordmes]'); if (!t) return;
    if (t.dataset.ordmes) { abrir(st.cl, t.dataset.ordmes); return; }      // 0.10.4: un mes de "Órdenes de los próximos meses"
    if (t.dataset.ordpais) { elegir(t.dataset.ordpais, true); return; }
    if (t.tagName === 'BUTTON' && eventoArmar(t)) return;
    if (t.dataset.o11col) { ordenar(t); return; }
  }
  /* pintar(box): la pestaña completa. Abierta: la orden del país del filtro de arriba, el último que se tocó o el de la OC más próxima. */
  function pintar(box) {
    if (!box || !C) return;
    if (!box._ord) {
      box._ord = true;
      box.addEventListener('click', clicOrd); box.addEventListener('change', cambioOrd);
      box.addEventListener('keydown', ev => { if (ev.key === 'Enter' && ev.target.matches && ev.target.matches('tr[data-ordmes]')) abrir(st.cl, ev.target.dataset.ordmes); });
      box.addEventListener('pointermove', tip); box.addEventListener('pointerdown', tip); box.addEventListener('pointerleave', () => tip(null));
    }
    if (C.soltarCarga) C.soltarCarga();      // la escena anterior (y su contexto WebGL) se libera antes de volver a pintar
    if (!X7()) { box.innerHTML = '<p class="ui-aviso nota"><span>No hay propuesta de compra por país en estos datos.</span></p>'; return; }
    const ps = ordenPaises(), S = C.S;
    if (S && S.dist && S.dist !== 'TODOS' && !pcDe(S.dist)) {
      box.innerHTML = `<p class="ui-aviso nota"><span><b>${esc(S.dist)} no tiene propuesta de compra</b> (sin cortes mensuales de inventario o sin regla). Elige otro país arriba o "Todos los países".</span></p>`; return;
    }
    if (!ps.includes(st.cl)) { st.cl = ps[0] || null; st.mes = null; st.cerrado = false; }
    if (st.cl && !ordDe(st.cl, st.mes)) { const pc = pcDe(st.cl); st.mes = pc && (pc.ordenes || [])[0] ? pc.ordenes[0].mes : null; }
    const abierta = st.cl && !st.cerrado, d = abierta ? detalleHtml(st.cl) : null;
    const sin = (C.D.clases || []).filter(c => !pcDe(c) && (!S || S.dist === 'TODOS' || S.dist === c));
    const tar = ps.some(c => { const o = (pcDe(c).ordenes || [])[0], r = o && C.cargaResumen ? C.cargaResumen(c, o.mes, 'orden') : null; return r && r.tar; });
    box.innerHTML = `<section class="ordr" aria-labelledby="ordr-lt">
        <div class="ordr-lh"><h2 class="ordr-lt" id="ordr-lt">Órdenes de exportación</h2><span class="ordr-lh-s">${fN(ps.length)} ${ps.length === 1 ? 'país' : 'países'} · ordenados por la OC más próxima · toca un país para abrir su orden</span></div>
        <div class="ordr-tabla">
          <div class="ordr-cols" aria-hidden="true"><span>País</span><span>Embarque</span><span>OC límite</span><span>Contenedor</span><span class="n">Cajas</span><span>${tar ? 'Ocupa' : 'Llenado'}</span><span>Estado</span><span></span></div>
          <ul class="ordr-filas">${ps.map(c => (abierta && c === st.cl ? filaPais(c, { o: d.o, A: d.A, rs: null }) + `<div class="ordr-det"><article class="ord-det ordr-d" id="ord-det" aria-labelledby="ord-t">${d.html}</article></div>` : filaPais(c, null)) + '</li>').join('')}</ul>
        </div>
        ${sin.length ? `<p class="ordr-sin">Sin propuesta de compra: ${sin.map(esc).join(', ')} (sin cortes mensuales de inventario o sin regla).</p>` : ''}
      </section><div class="ord-tip" id="o11-tip" hidden></div>`;
    pintarCarga();      // la carga de la orden abierta y, con su resumen, las cifras de su fila
  }
  /* alias de las entradas viejas (rediseño 8-dic): todas llevan a la pestaña Órdenes con ese país; ya no hay diálogo */
  function abrir(cl, m) {
    if (!C || !pcDe(cl)) return false;
    st.cl = cl; st.mes = m || null; st.cerrado = false;
    if (C.vista) C.vista('ordenes'); else pintar($('#ord-box'));
    return true;
  }
  function tablero() { if (!C || !X7()) return false; if (C.vista) C.vista('ordenes'); return true; }
  function barra() { const b = $('#o11-barra'); if (b) b.remove(); }      // rediseño 8-dic: la barra arriba de las vistas se quitó (§1)
  /* rediseño 8-dic: el CSS de las órdenes vive en estilos_ordenes.css (escala única y componentes .ui-*), ya no se inyecta desde aquí.
     montar(ctx): ctx = { D, S, PID, nomVis, claseC3, ver3D, colorDe, colorCat } desde app_9 (arranque). extender(x): lo que agrega app_5
     (fC, fFecha, vista, carga, htmlAvisoIco...), que corre antes. Ya no inserta la barra arriba de las vistas ni observa los filtros. */
  const EXT = {};
  function extender(x) { Object.assign(EXT, x || {}); if (C) Object.assign(C, x || {}); }
  function montar(ctx) {
    C = Object.assign({}, EXT, ctx); if (!X7()) return;
    document.body.classList.add('o11-on');
    barra();
  }
  /* O11-3D (0.9.14-CONT): la orden y "Mi pedido" para el 3D de la pestaña Contenedores (app_2 › pintarPedido3D). Cajas por producto con el
     m³ por caja del motor (recalculo; si no, m³ ÷ cajas del detalle) y los contenedores de la combinación, de mayor a menor capacidad. */
  const tienePropuesta = cl => !!(C && pcDe(cl));
  function meses3D(cl, f) {
    const pc = C && pcDe(cl); if (!pc) return [];
    const ms = (pc.ordenes || []).map(o => o.mes);
    return f === 'mipedido' ? ms.filter(m => leerAR(cl, m) && armarListo(ordDe(cl, m))) : ms;
  }
  function sinOrden3D(cl) { const pc = C && pcDe(cl); if (!pc || (pc.ordenes || []).length) return null; const es = pc.esperas || [], e = es.find(x => x.regla !== 'tarde') || es[0]; return e ? e.motivo : 'no le hace falta pedir en estos meses'; }
  function pedido3D(cl, m, f) {
    const pc = C && pcDe(cl), o = pc && ordDe(cl, m); if (!o) return null;
    const v = (o.contenedor || {}).ventana || {}, tol = ok(v.toleranciaCapacidad) ? v.toleranciaCapacidad : ok(regla().toleranciaCapacidad) ? regla().toleranciaCapacidad : 0.03;
    if (f === 'mipedido') {
      const g = leerAR(cl, m); if (!g || !armarListo(o)) return null;
      const bak = Object.assign({}, AR), bcl = st.cl; let A;
      try { Object.assign(AR, { cl, mes: m, sel: g.sel, modo: g.modo === 'mantener' ? 'mantener' : 'ajustar', llenar: typeof g.llenar === 'boolean' ? g.llenar : llenarDef(pc) }); st.cl = cl; A = calcularAR(o, pc); }
      finally { Object.assign(AR, bak); st.cl = bcl; }
      if (!A || !A.us.length) return null;
      return { cl, mes: m, combo: A.combo, tipos: A.us.map(u => u.tipo), caps: A.us.map(u => u.cap), topes: A.us.map(u => u.tope), tolerancia: A.tcap,
        items: A.items.filter(x => x.cajas > 0).sort((a, b) => b.m3 - a.m3).map(x => ({ id: x.id, cajas: x.cajas, pz: x.pz, m3Caja: x.m3 / x.cajas })),
        cajas: A.tot.cajas, pz: A.tot.pz, m3: A.tot.m3, crc: A.tot.crc };
    }
    const R = o.recalculo, m3c = new Map();
    if (R) R.filas.forEach(fl => { const i = R.cols.indexOf('id'), j = R.cols.indexOf('m3Caja'); m3c.set(fl[i], fl[j] || R.med); });
    const el = elegidaDe(o), us = unidades(el || { combinacion: o.combinacion }, pc, o);
    return { cl, mes: m, combo: o.combinacion, tipos: us.map(u => u.tipo), caps: us.map(u => u.cap), topes: us.map(u => u.tope), tolerancia: tol,
      items: filas(o).map(r => ({ id: r.id, cajas: r.cajas, pz: r.pz, m3Caja: m3c.get(r.id) || (r.cajas ? (r.m3 || 0) / r.cajas : 0) })), cajas: o.cajas, pz: o.pz, m3: o.m3, crc: o.crc };
  }
  window.O11 = { montar, extender, pintar, abrir, tablero, barra, pedido3D, meses3D, sinOrden3D, tienePropuesta, _fechasDe: fechasDe, _yaPedido: yaPedido };
})();

