/* Portal Forecast KAM: inicio de sesión de Microsoft, lectura de datos.json y guardado de captura_<ciclo>.json en OneDrive.
   La página no trae datos: los lee de la carpeta que BI le compartió a cada KAM.
   La lógica del portal (app.js) es la misma del portal de revisión; aquí solo se le da de dónde leer y dónde guardar. */
(function () {
  'use strict';
  const C = window.PORTAL_CONFIG || {};
  const G = 'https://graph.microsoft.com/v1.0';
  const SCOPES = ['User.Read', 'Files.ReadWrite.All'];
  const LOCAL = ['localhost', '127.0.0.1'].includes(location.hostname);
  const PARAMS = new URLSearchParams(location.search);
  const DEMO = LOCAL && PARAMS.has('demo');            // solo en la PC de BI: datos locales, sin Microsoft, no guarda
  const $ = s => document.querySelector(s);
  /* 10-dic (auditoría área 1): las carpetas van en mayúsculas y sin tilde (MONICA); el nombre se muestra como en el portal del KAM ("Mónica") */
  const TILDES = { Monica: 'Mónica' };
  const titulo = s => { const t = String(s || '').toLowerCase().replace(/(^|\s)\S/g, c => c.toUpperCase()); return TILDES[t] || t; };

  /* ---------- pantalla de acceso ----------
     10-dic (auditoría UX área 1): mientras trabaja (cargando = true) muestra un indicador que gira (CSS, sigue girando aunque la página calcule)
     y, al bajar datos.json (2-4 MB; en 4G pueden ser 10-20 s), una barra con el porcentaje (accesoAvance). Los errores dicen en palabras qué pasó y
     qué hacer (errorTxt); el mensaje técnico queda debajo como "Detalle para BI". El estado va en #acceso[data-estado] (cargando · error · entrar). */
  function acceso(msg, boton, alHacerClic, detalle, cargando) {
    const a = $('#acceso'); a.hidden = false;
    a.dataset.estado = cargando ? 'cargando' : boton && !detalle ? 'entrar' : 'error';
    const m = $('#acceso-msg'); m.textContent = msg;
    if (!m.hasAttribute('role')) { m.setAttribute('role', 'status'); m.setAttribute('aria-live', 'polite'); }
    $('#acceso-det').textContent = detalle ? 'Detalle para BI: ' + detalle : '';
    accesoAvance(null);
    const b = $('#acceso-btn');
    b.hidden = !boton;
    if (boton) { b.textContent = boton; b.disabled = false; b.onclick = () => { b.disabled = true; alHacerClic(); }; }
  }
  /* barra de avance de la descarga (0 a 1); null la quita */
  function accesoAvance(f) {
    let p = $('#acceso-prog');
    if (f == null) { if (p) p.hidden = true; return; }
    if (!p) {
      p = document.createElement('div'); p.id = 'acceso-prog'; p.className = 'acceso-prog'; p.setAttribute('role', 'progressbar'); p.setAttribute('aria-label', 'Descarga de tus datos');
      p.setAttribute('aria-valuemin', '0'); p.setAttribute('aria-valuemax', '100'); p.innerHTML = '<span class="acceso-prog-b"><span></span></span><span class="acceso-prog-t"></span>';
      $('#acceso-msg').after(p);
    }
    const v = Math.max(0, Math.min(100, Math.round(f * 100)));
    p.hidden = false; p.setAttribute('aria-valuenow', String(v));
    p.querySelector('.acceso-prog-b>span').style.width = v + '%'; p.querySelector('.acceso-prog-t').textContent = v + ' %';
  }
  /* qué pasó, en palabras del KAM (null = sin una causa clara) */
  function errorTxt(e) {
    const s = e && e.status, txt = String((e && e.message) || e || '');
    if ((typeof navigator !== 'undefined' && navigator.onLine === false) || /Failed to fetch|NetworkError|Load failed|network/i.test(txt)) return 'No hay conexión a internet o se cortó. Revisa la señal y toca «Intentar de nuevo».';
    if (s === 401 || s === 403 || (e && e.code === 'permission_denied')) return 'Tu cuenta no tiene permiso para abrir esta carpeta. Avísale a BI.';
    if (s === 404) return 'No se encontraron tus datos en OneDrive. Avísale a BI.';
    if (s === 429 || s >= 500) return 'OneDrive no respondió a tiempo. Espera un minuto y toca «Intentar de nuevo».';
    if (e && e.code === 'sin_gzip') return 'Este navegador es muy viejo para abrir el portal. Ábrelo en Edge o Chrome actualizados.';
    return null;
  }
  const fallo = (titulo, e) => acceso(titulo + ' ' + (errorTxt(e) || 'Toca «Intentar de nuevo»; si vuelve a pasar, avísale a BI.'), 'Intentar de nuevo', () => location.reload(), String((e && e.message) || e || ''));
  /* lee el cuerpo de una respuesta avisando cuánto lleva (total = tamaño del archivo; sin total o sin flujo, se lee de una vez) */
  async function conAvance(r, total, alAvanzar) {
    total = +total || +r.headers.get('Content-Length') || 0;
    if (!alAvanzar || !total || !r.body || typeof r.body.getReader !== 'function') return r;
    const lector = r.body.getReader(), partes = []; let n = 0;
    for (;;) { const { done, value } = await lector.read(); if (done) break; partes.push(value); n += value.length; alAvanzar(Math.min(1, n / total)); }
    return new Response(new Blob(partes), { status: r.status, headers: r.headers });
  }
  /* deja pintar el mensaje antes de un cálculo largo (el que arma el portal) */
  const pintarAntes = () => new Promise(ok => requestAnimationFrame(() => setTimeout(ok, 0)));
  function informar(obj) {            // deja constancia en la PC de BI cuando se prueba en localhost
    if (!LOCAL) return;
    try { fetch('/resultado', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(obj) }); } catch (e) { }
  }

  /* ---------- Microsoft ---------- */
  let pca = null, cuenta = null;
  async function token() {
    try { return (await pca.acquireTokenSilent({ scopes: SCOPES, account: cuenta })).accessToken; }
    catch (e) { await pca.acquireTokenRedirect({ scopes: SCOPES, account: cuenta }); throw e; }
  }
  /* 0.10.24 · el asistente de preguntas (app_7_asistente.js) se identifica ante su intermediario con el token de identidad de Microsoft
     (audiencia = esta app, firmado por Microsoft): el intermediario lo verifica antes de gastar la API. forzar = pedir uno nuevo (venció) */
  window.portalIdToken = async forzar => {
    if (!pca || !cuenta) return null;
    const r = await pca.acquireTokenSilent({ scopes: SCOPES, account: cuenta, forceRefresh: !!forzar });
    return (r && r.idToken) || null;
  };
  async function graph(metodo, url, cuerpo, extra) {
    const h = Object.assign({ Authorization: 'Bearer ' + await token() }, cuerpo != null ? { 'Content-Type': 'application/json' } : {}, extra || {});
    const r = await fetch(url.startsWith('http') ? url : G + url, { method: metodo, headers: h, body: cuerpo });
    if (!r.ok) {
      let txt = await r.text(); try { const j = JSON.parse(txt); txt = (j.error && (j.error.code + ': ' + j.error.message)) || txt; } catch (e) { }
      const err = new Error(`HTTP ${r.status} · ${txt}`); err.status = r.status;
      if (r.status === 403 || r.status === 401) err.code = 'permission_denied';
      throw err;
    }
    return r;
  }
  const gj = async url => (await graph('GET', url)).json();
  /* Ruta dentro de la carpeta del KAM: cada tramo va codificado (detalle/DIFARR/x.json) y no se permite salir de la carpeta. */
  const ruta = nombre => {
    const t = String(nombre).split('/');
    if (t.some(x => !x || x === '.' || x === '..')) throw new Error('Ruta no permitida: ' + nombre);
    return t.map(encodeURIComponent).join('/');
  };
  const item = (c, nombre) => `/drives/${c.driveId}/items/${c.itemId}:/${ruta(nombre)}`;

  /* Texto de una respuesta. Un archivo .gz (detalle del rastreo comprimido, 0.3.1) llega como bytes: OneDrive y Graph entregan
     el archivo tal cual, sin Content-Encoding, así que se descomprime aquí con DecompressionStream('gzip'). Si un servidor ya lo
     entregó descomprimido (no empieza con 1F 8B) se usa tal cual. En un navegador sin DecompressionStream se lanza un error con
     code = 'sin_gzip' y la página pide el .json sin comprimir, que BI publica junto al .gz. */
  const PUEDE_GZ = typeof DecompressionStream === 'function' && typeof Blob !== 'undefined' && typeof Blob.prototype.stream === 'function';
  async function textoDe(r, nombre) {
    if (!/\.gz$/i.test(String(nombre))) return r.text();
    const bytes = new Uint8Array(await r.arrayBuffer());
    if (!(bytes.length > 2 && bytes[0] === 0x1f && bytes[1] === 0x8b)) return new TextDecoder().decode(bytes);
    if (!PUEDE_GZ) { const e = new Error('Este navegador no puede abrir archivos comprimidos (.gz)'); e.code = 'sin_gzip'; throw e; }
    return new Response(new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'))).text();
  }

  /* Lee un archivo JSON (o .json.gz). Devuelve {datos, etag, modificado}; null si no existe.
     094: modificado = lastModifiedDateTime de OneDrive (cuándo llegó el archivo a la nube); la página lo muestra a BI junto a datos.json › generado. */
  async function leerJson(c, nombre, alAvanzar) {      // 10-dic: alAvanzar(0..1) = avance de la descarga (solo datos.json, en la pantalla de acceso)
    let meta;
    try { meta = await gj(item(c, nombre) + '?$select=id,eTag,size,lastModifiedDateTime,@microsoft.graph.downloadUrl'); }
    catch (e) { if (e.status === 404) return null; throw e; }
    const url = meta['@microsoft.graph.downloadUrl'];
    let r = null;
    if (url) { try { r = await fetch(url); if (!r.ok) r = null; } catch (e) { r = null; } }
    if (!r) r = await graph('GET', item(c, nombre) + ':/content');
    if (alAvanzar) r = await conAvance(r, meta.size, alAvanzar);
    return { datos: JSON.parse(await textoDe(r, nombre)), etag: meta.eTag, modificado: meta.lastModifiedDateTime || null };
  }

  /* Carpetas de KAM que esta cuenta puede abrir. */
  async function carpetas() {
    // La configuración solo trae identificadores; el nombre de cada carpeta (el KAM) se lee de OneDrive con la sesión iniciada.
    const conf = Array.isArray(C.carpetas) ? C.carpetas : [];
    const res = await Promise.all(conf.map(async (c, i) => {
      try { const j = await gj(`/drives/${c.driveId}/items/${c.itemId}?$select=id,name`); return { kam: String(j.name).toUpperCase(), driveId: c.driveId, itemId: c.itemId, orden: i }; }
      catch (e) { return null; }
    }));
    const out = res.filter(Boolean);
    if (C.rutaPropietario) {      // la cuenta dueña de la carpeta (BI) la encuentra por su ruta; 25-nov: también las que aún no están en config.js (EXPORTACION)
      try {
        const j = await gj(`/me/drive/root:/${encodeURI(C.rutaPropietario)}:/children?$select=id,name,folder,parentReference`);
        j.value.filter(x => x.folder && !out.some(o => o.itemId === x.id)).forEach((x, i) => out.push({ kam: String(x.name).toUpperCase(), driveId: x.parentReference.driveId, itemId: x.id, orden: conf.length + i, propietario: true }));
      } catch (e) { }
    }
    return out.sort((a, b) => a.orden - b.orden);
  }

  /* ---------- 25-nov · órdenes de exportación: carpeta EXPORTACION (rol EXPORTACION: Melissa, Mónica y BI) ----------
     La carpeta 13 PORTAL WEB DATOS/EXPORTACION se reconoce por su nombre; quién la ve lo decide OneDrive (con quién la compartió BI).
     datos_exportacion.json = maestros (solo lectura) · ordenes.json = única fuente de verdad de las órdenes (contrato ordenes-v1).
     Se escribe siempre con If-Match (eTag leído); si no existe, con conflictBehavior=fail. 412/409 = otra persona guardó: la página
     recarga y avisa, nunca pisa. En demostración (?demo) lee y escribe en el servidor local (14 EXPORTACION/_pruebas). */
  const EXPO = 'EXPORTACION';
  function almacenExpo(c) {
    const local = nombre => fetch('/_local/' + EXPO + '/' + ruta(nombre)).then(async r => r.status === 404 ? null : r.ok ? { datos: JSON.parse(await r.text()), etag: r.headers.get('ETag') } : Promise.reject(Object.assign(new Error('HTTP ' + r.status), { status: r.status })));
    const leer = nombre => DEMO ? local(nombre) : leerJson(c, nombre);
    return {
      leerDatos: () => leer('datos_exportacion.json'),
      leerOrdenes: () => leer('ordenes.json'),
      async escribirOrdenes(doc, etag) {
        const cuerpo = JSON.stringify(doc, null, 1);
        if (DEMO) {
          const r = await fetch('/_local/' + EXPO + '/ordenes.json', { method: 'PUT', headers: Object.assign({ 'Content-Type': 'application/json' }, etag ? { 'If-Match': etag } : { 'If-None-Match': '*' }), body: cuerpo });
          if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
          return (await r.json()).eTag;
        }
        const r = await graph('PUT', item(c, 'ordenes.json') + ':/content' + (etag ? '' : '?@microsoft.graph.conflictBehavior=fail'), cuerpo, etag ? { 'If-Match': etag } : null);
        return (await r.json()).eTag;
      },
    };
  }
  /* ---------- 9-dic (0.10.6) · Novedades: notas de BI para cada KAM ----------
     <carpeta del KAM>/notas.json, contrato notas-v1: { version: 'notas-v1', actualizado, notas: [{ id, en, por, porNombre, texto, fijada, tipo: 'nota',
     destino: 'kam' | 'todos', editadaEn?, editadaPor? }] }. Solo BI escribe (la cuenta con varias carpetas, no jefatura); el KAM y jefatura solo leen.
     "Todos los KAM" escribe la misma nota (mismo id) en la carpeta de cada uno. Se escribe como ordenes.json: If-Match con el eTag leído (si no
     existe, conflictBehavior=fail); si otra persona guardó entre medio (412/409), se vuelve a leer, se aplica el mismo cambio y se reintenta (3
     veces). El archivo que todavía no existe se busca en la lista de la carpeta: así no se pide un 404. En demostración, el servidor de pruebas
     (carpeta de pruebas, nunca 13 PORTAL WEB DATOS). Lo leído por el KAM se recuerda en su navegador (app_2a), no en OneDrive. */
  const NOTAS = 'notas.json', NOTAS_V = 'notas-v1';
  const notasNorm = d => ({ version: NOTAS_V, actualizado: (d && d.actualizado) || null, notas: (d && Array.isArray(d.notas) ? d.notas : []).filter(n => n && n.id && typeof n.texto === 'string') });
  async function notasLeer(c) {
    if (DEMO) {
      const r = await fetch('/_local/' + encodeURIComponent(c.kam) + '/' + NOTAS);
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
      return { doc: notasNorm(await r.json()), etag: r.headers.get('ETag') };
    }
    const j = await gj(`/drives/${c.driveId}/items/${c.itemId}/children?$select=name&$top=500`);
    if (!(j.value || []).some(x => x.name === NOTAS)) return { doc: notasNorm(null), etag: null };
    const x = await leerJson(c, NOTAS);
    return x ? { doc: notasNorm(x.datos), etag: x.etag } : { doc: notasNorm(null), etag: null };
  }
  async function notasEscribir(c, doc, etag) {
    const cuerpo = JSON.stringify(doc, null, 1);
    if (DEMO) {
      const r = await fetch('/_local/' + encodeURIComponent(c.kam) + '/' + NOTAS, { method: 'PUT', headers: Object.assign({ 'Content-Type': 'application/json' }, etag ? { 'If-Match': etag } : { 'If-None-Match': '*' }), body: cuerpo });
      if (!r.ok) throw Object.assign(new Error('HTTP ' + r.status), { status: r.status });
      return (await r.json()).eTag;
    }
    const r = await graph('PUT', item(c, NOTAS) + ':/content' + (etag ? '' : '?@microsoft.graph.conflictBehavior=fail'), cuerpo, etag ? { 'If-Match': etag } : null);
    return (await r.json()).eTag;
  }
  function notasAplicar(doc, op, persona) {
    const ns = doc.notas.slice(), ahora = new Date().toISOString();
    if (op.op === 'agregar' && !ns.some(n => n.id === op.nota.id)) ns.push(op.nota);
    if (op.op === 'editar') { const i = ns.findIndex(n => n.id === op.id); if (i >= 0) ns[i] = Object.assign({}, ns[i], { texto: op.texto, fijada: !!op.fijada, editadaEn: ahora, editadaPor: persona.correo }); }
    if (op.op === 'borrar') { const i = ns.findIndex(n => n.id === op.id); if (i >= 0) ns.splice(i, 1); }
    return { version: NOTAS_V, actualizado: ahora, notas: ns };
  }
  async function notasCambiar(c, op, persona) {
    for (let intento = 0; ; intento++) {
      const x = await notasLeer(c), doc = notasAplicar(x.doc, op, persona);
      try { await notasEscribir(c, doc, x.etag); return doc; }
      catch (e) { if (![409, 412].includes(e.status) || intento >= 2) throw e; }
    }
  }
  function portalNotas(actual, cActual, lista, persona, puede) {
    return {
      puede, kam: actual, kams: lista.map(x => x.kam),
      leer: () => notasLeer(cActual).then(x => x.doc),
      /* op = { op: 'agregar', texto, fijada, todos } | { op: 'editar', id, texto, fijada, todos } | { op: 'borrar', id, todos }. Devuelve las notas del KAM actual
         y en qué carpetas no se pudo escribir ({ doc, fallas: [kam] }). */
      async guardar(op) {
        if (!puede) throw Object.assign(new Error('Solo BI escribe notas'), { status: 403 });
        const o = Object.assign({}, op);
        if (o.op === 'agregar') o.nota = { id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), en: new Date().toISOString(), por: persona.correo, porNombre: persona.nombre, texto: String(o.texto || '').slice(0, 2000), fijada: !!o.fijada, tipo: 'nota', destino: o.todos ? 'todos' : 'kam' };
        const destinos = o.todos ? lista : [cActual], fallas = []; let doc = null;
        for (const c of destinos) {
          try { const d = await notasCambiar(c, o, persona); if (c.kam === actual) doc = d; }
          catch (e) { fallas.push(c.kam + ' (' + (e.message || e) + ')'); }
        }
        if (!doc) doc = (await notasLeer(cActual)).doc;
        return { doc, fallas };
      },
    };
  }

  /* ---------- 0.10.37 (15-dic) · Observados por BI ----------
     Pedido de la usuaria (15-dic): BI marca los productos cuyo forecast está claramente mal hecho, con un comentario opcional, y el KAM los ve
     (bandera en la fila, «Mostrar › Observados» y una línea arriba del detalle: app_1_base.js › OBS, obsCargar, obsGuardar). Sin hojas ni pantallas nuevas.
     <carpeta del KAM>/observaciones.json, contrato observaciones-v1: { version: 'observaciones-v1', kam, actualizado, actualizadoPor, observaciones:
     [{ producto (p.id), ciclo ('AAAA-MM'), clase, cod, nombre, estado: 'abierta' | 'quitada', texto (≤ 500, '' = sin comentario), en, por, porNombre,
     editadaEn, editadaPor, quitadaEn, quitadaPor, historial: [{ accion: 'observar' | 'editar' | 'quitar', en, por, porNombre, texto }] (≤ 50) }] }.
     Clave única (producto, ciclo): volver a observar uno quitado reabre el MISMO registro; quitar no borra (queda en el historial); en el ciclo
     siguiente nada se arrastra. Va aparte de captura_<ciclo>.json para no chocar nunca con el guardado del KAM, y sobrevive a cada carga de datos
     (generar_detalle_kam.py solo limpia detalle/). Solo BI escribe (la cuenta con varias carpetas, no jefatura: el mismo criterio de las notas); el
     KAM y jefatura solo leen y cambiar() les responde 403 sin tocar la red. Se escribe con If-Match: a diferencia de notasCambiar (que relee siempre),
     el primer intento usa el eTag de la última lectura o escritura (portalObs › ultimo), así se ahorra una lectura; si otra persona guardó entre
     medio (412, o 409 si lo creó primero) se vuelve a leer, se aplica la MISMA operación (cada una toca un solo registro, así que lo de la otra
     pestaña se conserva) y se reintenta: 3 intentos. Un archivo de una versión más nueva del portal se lee pero no se pisa (422). Lectura tolerante:
     sin archivo o vacío = lista vacía; registros sin producto o sin ciclo válido se ignoran; los campos desconocidos se conservan al reescribir.
     En demostración (?demo), el servidor de pruebas (pruebas/observaciones_demo o --observaciones; nunca 13 PORTAL WEB DATOS). */
  const OBSA = 'observaciones.json', OBS_V = 'observaciones-v1', OBS_TXT_MAX = 500, OBS_HIST_MAX = 50;
  const OBS_CICLO = /^\d{4}-\d{2}$/;
  const obsError = (msg, status) => Object.assign(new Error(msg), { status });
  function obsNorm(d, kam) {
    const x = d && typeof d === 'object' && !Array.isArray(d) ? d : {};
    const obs = (Array.isArray(x.observaciones) ? x.observaciones : [])
      .filter(o => o && typeof o === 'object' && typeof o.producto === 'string' && o.producto && typeof o.ciclo === 'string' && OBS_CICLO.test(o.ciclo))
      .map(o => (o.estado === 'abierta' || o.estado === 'quitada') ? o : Object.assign({}, o, { estado: 'quitada' }));      // estado desconocido = quitada (no se muestra)
    return Object.assign({}, x, {
      version: typeof x.version === 'string' && x.version ? x.version : OBS_V,      // sin versión (archivo hecho a mano) = v1; otra versión se respeta para no pisarla (obsAplicar)
      kam: String(kam || x.kam || '').toUpperCase() || null,
      actualizado: x.actualizado || null, actualizadoPor: x.actualizadoPor || null, observaciones: obs,
    });
  }
  async function obsLeer(c) {
    if (DEMO) {
      const r = await fetch('/_local/' + encodeURIComponent(c.kam) + '/' + OBSA, { cache: 'no-store' });
      if (!r.ok) throw obsError('HTTP ' + r.status, r.status);
      const txt = await r.text();
      let d = null;
      try { d = txt.trim() ? JSON.parse(txt) : null; } catch (e) { throw Object.assign(e, { danado: true }); }      // 0.10.37 (revisión): JSON roto = archivo dañado (app_1 › obsErrTxt lo dice), no «revisa la conexión»
      return { doc: obsNorm(d, c.kam), etag: r.headers.get('ETag') || null };
    }
    const j = await gj(`/drives/${c.driveId}/items/${c.itemId}/children?$select=name&$top=500`);      // el que todavía no existe se busca en la lista: no se pide un 404
    if (!(j.value || []).some(x => x.name === OBSA)) return { doc: obsNorm(null, c.kam), etag: null };
    let x;
    try { x = await leerJson(c, OBSA); }
    catch (e) {      // archivo vacío (0 bytes): se toma como lista vacía con su eTag; un JSON roto con contenido no se pisa (error)
      if (!(e instanceof SyntaxError)) throw e;
      const m = await gj(item(c, OBSA) + '?$select=eTag,size');
      if (+m.size) throw Object.assign(e, { danado: true });      // 0.10.37 (revisión): app_1 › obsErrTxt avisa a BI que el archivo está dañado
      return { doc: obsNorm(null, c.kam), etag: m.eTag || null };
    }
    return x ? { doc: obsNorm(x.datos, c.kam), etag: x.etag } : { doc: obsNorm(null, c.kam), etag: null };
  }
  async function obsEscribir(c, doc, etag) {
    const cuerpo = JSON.stringify(doc, null, 1);
    if (DEMO) {
      const r = await fetch('/_local/' + encodeURIComponent(c.kam) + '/' + OBSA, { method: 'PUT', headers: Object.assign({ 'Content-Type': 'application/json' }, etag ? { 'If-Match': etag } : { 'If-None-Match': '*' }), body: cuerpo });
      if (!r.ok) throw obsError('HTTP ' + r.status, r.status);
      return (await r.json()).eTag || r.headers.get('ETag');
    }
    const r = await graph('PUT', item(c, OBSA) + ':/content' + (etag ? '' : '?@microsoft.graph.conflictBehavior=fail'), cuerpo, etag ? { 'If-Match': etag } : null);
    return (await r.json()).eTag;
  }
  /* función pura: aplica op = { op: 'observar' | 'editar' | 'quitar', producto, ciclo, clase, cod, nombre, texto } sobre doc (sin mutarlo) y devuelve
     { doc, cambio, motivo, accion }. motivo (solo sin cambio): 'igual' (mismo texto), 'quitada' (editar una que otra persona de BI quitó: no se
     reabre sola), 'ya-quitada'. accion (solo con cambio): 'observar' | 'reabrir' | 'editar' | 'quitar', para el aviso de la página. */
  function obsAplicar(doc, op, persona) {
    doc = doc || obsNorm(null, '');
    if (doc.version !== OBS_V) throw obsError('El archivo de observaciones es de una versión más nueva del portal: recarga la página', 422);
    const tipo = op && op.op, producto = String((op && op.producto) || ''), ciclo = String((op && op.ciclo) || '');
    if (!['observar', 'editar', 'quitar'].includes(tipo) || !producto || !OBS_CICLO.test(ciclo)) throw obsError('Operación de observación no válida', 400);
    const ahora = new Date().toISOString(), por = String((persona && persona.correo) || ''), porNombre = String((persona && (persona.nombre || persona.correo)) || '');
    const texto = String(op.texto == null ? '' : op.texto).trim().slice(0, OBS_TXT_MAX);
    const lista = doc.observaciones.slice(), i = lista.findIndex(o => o.producto === producto && o.ciclo === ciclo), r = i >= 0 ? lista[i] : null;
    const abierta = !!r && r.estado === 'abierta';
    const hist = (x, accion, t) => {      // nunca se borra; si pasa de 50 se quita la más vieja salvo la primera
      const h = (Array.isArray(x && x.historial) ? x.historial : []).concat([{ accion, en: ahora, por, porNombre, texto: t }]);
      while (h.length > OBS_HIST_MAX) h.splice(1, 1);
      return h;
    };
    const sin = motivo => ({ doc, cambio: false, motivo, accion: null });
    const con = (nuevo, accion) => {
      if (i >= 0) lista[i] = nuevo; else lista.push(nuevo);
      return { doc: Object.assign({}, doc, { version: OBS_V, actualizado: ahora, actualizadoPor: por, observaciones: lista }), cambio: true, motivo: null, accion };
    };
    const dato = (k, def) => op[k] != null && op[k] !== '' ? String(op[k]) : (r && r[k] != null ? r[k] : def);
    if (tipo === 'quitar') {
      if (!abierta) return sin('ya-quitada');
      return con(Object.assign({}, r, { estado: 'quitada', quitadaEn: ahora, quitadaPor: por, historial: hist(r, 'quitar', String(r.texto || '')) }), 'quitar');
    }
    if (tipo === 'editar' || abierta) {      // observar una abierta = editar
      if (!abierta) return sin('quitada');
      if (texto === String(r.texto || '')) return sin('igual');
      return con(Object.assign({}, r, { texto, editadaEn: ahora, editadaPor: por, historial: hist(r, 'editar', texto) }), 'editar');
    }
    return con(Object.assign({}, r || {}, {      // observar: nuevo, o reabre el mismo registro (clase, código y nombre al día)
      producto, ciclo, clase: dato('clase', null), cod: dato('cod', null), nombre: dato('nombre', null), estado: 'abierta', texto,
      en: ahora, por, porNombre, editadaEn: null, editadaPor: null, quitadaEn: null, quitadaPor: null, historial: hist(r, 'observar', texto),
    }), r ? 'reabrir' : 'observar');
  }
  /* previo = { doc, etag } de la última lectura o escritura (null: se lee primero). Devuelve { doc, etag, cambio, motivo, accion }; sin cambio no escribe.
     0.10.37 (15-dic, revisión): un «sin cambio» («Sin cambios», «ya estaba quitada», «otra persona la quitó») calculado sobre previo no se cree sin
     preguntar: previo puede ser viejo (una lectura que terminó después de un guardado) y entonces BI veía «La observación ya estaba quitada» sin que
     nada se escribiera, mientras el KAM la seguía viendo. Se relee una vez (no cuenta como intento) y solo se responde «sin cambio» con lo recién
     leído. Cuesta un GET solo en esos casos; el camino normal (observar, editar o quitar con cambio) sigue con una sola escritura. */
  async function obsCambiar(c, op, persona, previo) {
    let x = previo && previo.doc ? previo : null, fresco = !x;
    for (let intento = 0; ; ) {
      if (!x) { x = await obsLeer(c); fresco = true; }
      const r = obsAplicar(x.doc, op, persona);
      if (!r.cambio) {
        if (!fresco) { x = null; continue; }      // calculado sobre previo: se confirma con una lectura nueva
        return { doc: x.doc, etag: x.etag, cambio: false, motivo: r.motivo, accion: null };
      }
      try { return { doc: r.doc, etag: await obsEscribir(c, r.doc, x.etag), cambio: true, motivo: null, accion: r.accion }; }
      catch (e) { if (![409, 412].includes(e.status) || intento >= 2) throw e; x = null; intento++; }      // otra persona guardó entre medio: releer y reaplicar
    }
  }
  function portalObs(kam, c, persona, puede) {
    /* { doc, etag } de la última lectura o escritura de esta pestaña. 0.10.37 (revisión): n cuenta los cambios; una lectura que empezó antes de un
       cambio y termina después no pisa «ultimo» (si no, el siguiente cambio partía del archivo de antes del guardado; app_1 ya la descartaba con OBS._n) */
    let ultimo = null, n = 0;
    const cv = c || { kam };
    return {
      puede: !!puede, kam,
      async leer() { const n0 = n, x = await obsLeer(cv); if (n === n0) ultimo = x; return x.doc; },
      /* op = { op, producto, ciclo, clase, cod, nombre, texto } → { doc, cambio, motivo, accion }. Sin permiso: 403 sin tocar la red. */
      async cambiar(op) {
        if (!puede) throw obsError('Solo BI marca productos observados', 403);
        n++;      // antes del await: una lectura en curso ya no pisa lo que quede de este cambio
        const r = await obsCambiar(cv, op, persona, ultimo);
        ultimo = { doc: r.doc, etag: r.etag };
        return { doc: r.doc, cambio: r.cambio, motivo: r.motivo, accion: r.accion };
      },
    };
  }

  /* Pantalla de órdenes de exportación (app.js › window.Ordenes, módulo app_4_ordenes.js). */
  function abrirOrdenes(expo, persona, kams) {
    if (!window.Ordenes) { acceso('Esta versión de la página no trae el módulo de órdenes.', 'Intentar de nuevo', () => location.reload()); return; }
    $('#acceso').hidden = true; $('#inicio').hidden = true;
    window.Ordenes.iniciar({
      almacen: almacenExpo(expo), persona,
      volver: kams.length ? () => { PARAMS.delete('ordenes'); location.search = PARAMS.toString(); } : null,
      salir: pca ? salir : null,
    });
  }
  /* Para el portal del KAM (Mónica, BI): las órdenes en vivo, ya convertidas en líneas de tránsito y programadas (Ordenes.indicadores).
     null si no se puede leer: la página usa lo que trae datos.json del generador. */
  function lectorOrdenes(expo) {
    let pr = null;
    return () => pr || (pr = (async () => {
      if (!window.Ordenes) return null;
      const A = almacenExpo(expo);
      const [dx, od] = await Promise.all([A.leerDatos(), A.leerOrdenes()]);
      if (!dx || !od) return null;
      const M = window.Ordenes.modelo(dx.datos);
      return { lineas: window.Ordenes.indicadores(M, od.datos), actualizado: od.datos.actualizado || null, actualizadoPor: od.datos.actualizadoPor || null, ordenes: (od.datos.ordenes || []).length };
    })().catch(() => null));
  }

  /* ---------- guardado: un archivo por KAM y por ciclo (captura_2026-11.json); los ciclos anteriores quedan como historia ---------- */
  const archCaptura = D => 'captura_' + (/^\d{4}-\d{2}$/.test(D.ciclo) ? D.ciclo : 'ciclo') + '.json';
  /* 9-dic · historial liviano del avance, dentro de la misma captura (campo nuevo "historial"; ningún campo existente cambia).
     Una entrada por guardado: {en, por, lineas (líneas guardadas), listos (productos revisados), productos (con casillas), estado}. Los guardados
     seguidos de la misma persona en menos de 2 minutos cuentan como uno (un "Guardar" puede escribir dos veces). Máximo 200 entradas: si se pasa,
     se quita la más vieja que tenga otra después el mismo día (queda el último guardado de cada día). Producto listo = todas sus líneas con
     casilla tienen listo = true (la misma regla de app_9 › k72Cerrado y de recolectar_capturas.py). Capturas viejas sin historial: empiezan uno. */
  const HIST_MAX = 200, HIST_JUNTAR_MS = 2 * 60 * 1000;
  function listosDe(D, lineas) {
    const n = { listos: 0, productos: 0 };
    (D.productos || []).forEach(p => {
      const ids = (p.codigos || []).filter(c => c.captura).map(c => p.clase + '__' + c.cod); if (!ids.length) return;
      n.productos++; if (ids.every(id => (lineas[id] || {}).listo === true)) n.listos++;
    });
    return n;
  }
  function anotarHistorial(st, D, quien) {
    const h = Array.isArray(st.historial) ? st.historial.filter(x => x && typeof x === 'object') : [];
    const n = listosDe(D, st.lineas || {});
    const e = { en: new Date().toISOString(), por: quien || '', lineas: Object.keys(st.lineas || {}).length, listos: n.listos, productos: n.productos, estado: st.estado === 'listo' ? 'listo' : 'borrador' };
    const u = h[h.length - 1];
    if (u && u.por === e.por && Date.parse(e.en) - Date.parse(u.en) < HIST_JUNTAR_MS) h[h.length - 1] = e; else h.push(e);
    const dia = x => String(x.en || '').slice(0, 10);
    while (h.length > HIST_MAX) { const i = h.findIndex((x, k) => k < h.length - 1 && dia(x) === dia(h[k + 1])); h.splice(i < 0 ? 0 : i, 1); }
    st.historial = h;
  }
  function almacen(c, D, previo, quien, lectura) {
    const ARCH = archCaptura(D);
    const st = Object.assign({ kam: D.kam, ciclo: D.ciclo, estado: 'borrador', en: '', por: '', lineas: {} }, previo ? previo.datos : {});
    let etag = previo ? previo.etag : null;
    const tocadas = new Set(), colL = [], docL = [];
    let enCurso = null, sucio = false;
    const emitCol = () => { const docs = Object.entries(st.lineas).map(([id, d]) => ({ id, data: () => d })); colL.forEach(cb => cb({ docs, size: docs.length, metadata: { fromCache: false } })); };
    const emitDoc = () => docL.forEach(cb => cb(st.estado === 'listo' ? { exists: true, data: () => ({ estado: 'listo', por: st.listoPor, en: st.listoEn, valorLista: st.valorLista }) } : { exists: false }));
    async function escribir() {
      for (let intento = 0; ; intento++) {
        try {
          anotarHistorial(st, D, quien);
          const r = await graph('PUT', item(c, ARCH) + ':/content', JSON.stringify(st, null, 1), etag && intento < 3 ? { 'If-Match': etag } : null);
          etag = (await r.json()).eTag; return;
        } catch (e) {
          if (e.status !== 412 || intento >= 3) throw e;
          const rem = await leerJson(c, ARCH);           // otra pestaña guardó antes: se conserva lo suyo y gana lo editado aquí
          if (rem) {
            etag = rem.etag;
            if (Array.isArray(rem.datos.historial)) st.historial = rem.datos.historial;      // 9-dic: se conserva el historial de la otra pestaña
            Object.entries(rem.datos.lineas || {}).forEach(([id, d]) => { if (!tocadas.has(id)) st.lineas[id] = d; });
            if (rem.datos.estado === 'listo' && st.estado !== 'listo') Object.assign(st, { estado: 'listo', listoPor: rem.datos.listoPor, listoEn: rem.datos.listoEn, valorLista: rem.datos.valorLista });
          } else etag = null;
        }
      }
    }
    function guardar() {
      sucio = true;
      if (!enCurso) enCurso = (async () => { try { while (sucio) { sucio = false; await escribir(); } } catch (e) { sucio = true; throw e; } finally { enCurso = null; } })();
      return enCurso;
    }
    const db = {
      collection: () => ({ onSnapshot(cb) { colL.push(cb); emitCol(); return () => { }; } }),
      doc(ruta) {
        const i = ruta.indexOf('/lineas/');
        if (i >= 0) {
          const id = ruta.slice(i + 8);
          return { set(body) { st.lineas[id] = body; tocadas.add(id); st.en = body.en; st.por = quien; emitCol(); return guardar(); } };
        }
        return {
          set(body) { Object.assign(st, { estado: body.estado, listoPor: quien, listoEn: body.en, valorLista: body.valorLista }); emitDoc(); return guardar(); },
          onSnapshot(cb) { docL.push(cb); emitDoc(); return () => { }; },
        };
      },
    };
    if (DEMO || lectura) {      // en solo lectura (BI mirando) y en demostración no se escribe nada
      const real = db.doc;
      /* 082-MESES: en demostración la llamada a set() queda registrada en window.portalDemoGuardados (para las pruebas), sin escribir nada */
      db.doc = ruta => { const d = real(ruta); return { set: body => { (window.portalDemoGuardados = window.portalDemoGuardados || []).push({ ruta, body }); demoRecordar(ruta, body); return Promise.resolve(); }, onSnapshot: d.onSnapshot || (cb => cb({ exists: false })) }; };
      /* 090-UNIDADES (pruebas): en demostración las líneas guardadas quedan en sessionStorage de esta pestaña, para probar "Guardar y recargar".
         Nunca en OneDrive; se borra al cerrar la pestaña. En solo lectura real (BI mirando) no se recuerda nada. */
      /* 9-dic: la demostración hace con la captura lo mismo que el guardado real (líneas, estado listo, en/por e historial) y la deja entera en
         sessionStorage (window.portalDemoCaptura para las pruebas); la vista de avance en demostración la lee de ahí. */
      const demoRecordar = (ruta, body) => {
        if (!DEMO || lectura) return;
        const i = ruta.indexOf('/lineas/');
        if (i >= 0) { st.lineas[ruta.slice(i + 8)] = body; st.en = body.en; st.por = quien; }
        else Object.assign(st, { estado: body.estado, listoPor: quien, listoEn: body.en, valorLista: body.valorLista });
        anotarHistorial(st, D, quien);
        window.portalDemoCaptura = st;
        try { sessionStorage.setItem(demoClave(D), JSON.stringify(st)); } catch (e) { }
      };
    }
    return db;
  }

  const demoClave = D => 'portal-demo-captura-' + D.kam + '-' + D.ciclo;      // 090-UNIDADES: captura de la demostración (sessionStorage)
  const demoPrevio = D => { try { const x = JSON.parse(sessionStorage.getItem(demoClave(D)) || 'null'); return x && x.lineas ? { datos: x, etag: null } : null; } catch (e) { return null; } };      // 9-dic: la captura entera (antes solo las líneas)

  /* ---------- arranque del portal con los datos de un KAM ---------- */
  function iniciar(D, db, persona, lista, actual, lectura, c, expo, jefe, expoLee) {
    /* 25-nov: lo usa app_3_detalle.js › órdenes en vivo. 0.10.31 (11-dic): expoLee = la carpeta EXPORTACION para SOLO leer (jefatura): si se la
       compartieron, ve el mismo tránsito en vivo que BI y la KAM de exportación, sin el botón ni el editor de órdenes. */
    window.portalOrdenes = (expo || expoLee) ? lectorOrdenes(expo || expoLee) : null;
    window.portalNotas = portalNotas(actual, DEMO ? { kam: actual } : c, lista, persona, lista.length > 1 && !jefe);      // 0.10.6: Novedades (app_2a); escribe solo BI
    window.portalObs = portalObs(actual, DEMO ? { kam: actual } : c, persona, lista.length > 1 && !jefe);      // 0.10.37: Observados por BI (app_1); escribe solo BI
    /* Lectura a demanda de otros archivos de la carpeta del KAM (detalle/ del rastreo, linaje.json…), con el mismo leerJson.
       Una vez por archivo y por sesión; null = el archivo no existe (404). En demostración se lee del servidor local.
       Los nombres que terminan en .gz se descomprimen (textoDe); window.portalGzip dice si este navegador puede hacerlo. */
    const cache = new Map();
    window.portalLeer = nombre => {
      const n = String(nombre);
      if (!cache.has(n)) {
        let pr;
        try {
          pr = DEMO ? fetch(`/_local/${encodeURIComponent(actual)}/${ruta(n)}`).then(r => r.ok ? textoDe(r, n).then(JSON.parse) : (r.status === 404 ? null : Promise.reject(new Error('HTTP ' + r.status))))
            : c ? leerJson(c, n).then(x => x ? x.datos : null) : Promise.resolve(null);
        } catch (e) { pr = Promise.reject(e); }
        cache.set(n, pr.catch(e => { cache.delete(n); throw e; }));
      }
      return cache.get(n);
    };
    window.portalGzip = PUEDE_GZ;
    window.leerDetalle = nombre => window.portalLeer('detalle/' + nombre);
    const ini = (persona.nombre || '?').split(/\s+/).map(p => p[0]).slice(0, 2).join('').toUpperCase();
    const avatar = 'data:image/svg+xml,' + encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48"><circle cx="24" cy="24" r="24" fill="#5F6B76"/><text x="24" y="30" font-family="Segoe UI,Arial" font-size="18" fill="#fff" text-anchor="middle">${ini}</text></svg>`);
    const user = {
      me: async () => ({ id: persona.correo, name: persona.nombre, avatarUrl: avatar }),
      profiles: async ids => Object.fromEntries(ids.map(id => [id, { name: id === persona.correo ? persona.nombre : id }])),
    };
    window.claude = { use: async n => n === 'db' ? db : n === 'user' ? user : null };
    document.title = 'Forecast ' + titulo(D.kam);
    $('#t-kam').textContent = titulo(D.kam);
    $('#acceso').hidden = true;
    document.body.classList.remove('cargando');
    window.iniciarPortal(D);
    // Quien tiene acceso a varias carpetas (BI) ve además: volver a la lista, cambiar de KAM y el modo (solo lectura o edición)
    const pe = $('#persona');
    const boton = (id, texto, fn) => { const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.id = id; b.textContent = texto; b.onclick = fn; return b; };
    /* 082-MESES: guardado explícito. Antes de salir de la página con cambios sin guardar se pide confirmación (el beforeunload de la página no se repite) */
    const salirOk = () => {
      const n = typeof window.portalSinGuardar === 'function' ? window.portalSinGuardar() : 0;
      if (n && !confirm(`Tienes ${n === 1 ? '1 cambio' : n + ' cambios'} sin guardar. Si sales ahora se pierden. ¿Salir sin guardar?`)) return false;
      window.portalSalidaConfirmada = true; return true;
    };
    /* 9-dic · jefatura: siempre solo lectura, sin "Editar" ni detalle técnico de BI (body.como-kam); "Avance de todos" vuelve a la vista de avance */
    if (jefe) {
      document.body.classList.add('admin', 'como-kam', 'jefatura');
      const bb = $('#ux-bi-b'); if (bb && bb.firstChild && bb.firstChild.nodeType === 3) { bb.firstChild.textContent = 'KAM '; bb.title = 'Cambiar de KAM o volver al avance de todos'; }
    }
    if (lista.length > 1 || jefe) {
      document.body.classList.add('admin');
      const sel = document.createElement('select'); sel.id = 'sel-kam'; sel.setAttribute('aria-label', 'KAM');
      lista.forEach(x => { const o = document.createElement('option'); o.value = x.kam; o.textContent = titulo(x.kam); o.selected = x.kam === actual; sel.appendChild(o); });
      sel.onchange = () => { if (!salirOk()) { sel.value = actual; return; } PARAMS.set('kam', sel.value); PARAMS.delete('editar'); location.search = PARAMS.toString(); };
      pe.parentNode.insertBefore(boton('b-todos', jefe ? 'Avance de todos' : 'Todos los KAM', () => { if (!salirOk()) return; PARAMS.delete('kam'); PARAMS.delete('editar'); location.search = PARAMS.toString(); }), pe);
      pe.parentNode.insertBefore(sel, pe);
      if (!jefe) pe.parentNode.insertBefore(boton('b-modo', lectura ? 'Editar' : 'Dejar de editar', () => {
        if (lectura && !confirm(`Vas a editar el forecast de ${titulo(D.kam)}. Lo que cambies queda guardado en su captura, a tu nombre.`)) return;
        if (!lectura && !salirOk()) return;      // "Dejar de editar" con cambios sin guardar
        if (lectura) PARAMS.set('editar', '1'); else PARAMS.delete('editar');
        location.search = PARAMS.toString();
      }), pe);
    }
    if (expo) pe.parentNode.insertBefore(boton('b-ordenes', 'Órdenes de exportación', () => { if (!salirOk()) return; PARAMS.set('ordenes', '1'); location.search = PARAMS.toString(); }), pe);
    if (pca) pe.parentNode.appendChild(boton('b-salir', 'Salir', () => { if (salirOk()) salir(); }));
    if (lectura || jefe) soloLectura(jefe ? 'Solo lectura · vista de jefatura' : null);
    if (!DEMO || PARAMS.has('probarVersion')) vigilarVersion(salirOk);      // 0.10.33
  }

  /* 0.10.33 (14-dic) · versión nueva. La página se carga una sola vez: una pestaña abierta (o dormida por el navegador) desde antes de una
     publicación sigue corriendo el código viejo. Así un KAM con la pestaña del 10-dic seguía sin el sell in que la 0.10.31 (11-dic) ya le mostraba.
     Al volver a la pestaña (máximo una vez cada 5 minutos) y cada 30 minutos se lee el index.html publicado, sin caché, y se comparan los ?v= de
     app.js, portal.js y config.js con los de esta página. Si cambiaron, un aviso abajo ofrece «Recargar» (con la misma confirmación de cambios sin
     guardar que «Salir»). En la demostración solo con &probarVersion. */
  function vigilarVersion(salirOk) {
    const firma = srcs => srcs.filter(s => /^(app|portal|config)\.js\?v=/.test(s)).sort().join('|');
    const actual = firma([...document.scripts].map(s => s.getAttribute('src') || ''));
    if (!actual) return;
    let ultima = Date.now(), avisada = false;
    const revisar = async () => {
      if (avisada || document.visibilityState !== 'visible' || Date.now() - ultima < 5 * 60 * 1000) return;
      ultima = Date.now();
      try {
        const r = await fetch(location.pathname, { cache: 'no-store' }); if (!r.ok) return;
        const nueva = firma([...(await r.text()).matchAll(/<script src="([^"]+)"/g)].map(m => m[1]));
        if (nueva && nueva !== actual) avisar();
      } catch (e) { }
    };
    const avisar = () => {
      avisada = true;
      const d = document.createElement('div'); d.className = 'toast'; d.id = 'aviso-version'; d.setAttribute('role', 'status');
      d.style.cssText = 'display:flex;align-items:center;gap:10px;flex-wrap:wrap;bottom:calc(64px + env(safe-area-inset-bottom,0px));width:max-content;max-width:calc(100vw - 24px)';
      const t = document.createElement('span'); t.textContent = 'Hay una versión nueva del portal.';
      const b = (txt, css, fn) => { const x = document.createElement('button'); x.type = 'button'; x.textContent = txt; x.style.cssText = 'font:inherit;font-weight:600;border-radius:6px;padding:4px 12px;min-height:32px;cursor:pointer;' + css; x.onclick = fn; return x; };
      d.append(t, b('Recargar', 'background:#fff;color:#14232C;border:0', () => { if (salirOk()) location.reload(); }),
        b('Después', 'background:transparent;color:#fff;border:1px solid rgba(255,255,255,.55)', () => d.remove()));
      document.body.appendChild(d);
    };
    document.addEventListener('visibilitychange', revisar);
    setInterval(() => { ultima = 0; revisar(); }, 30 * 60 * 1000);
    if (PARAMS.has('probarVersion')) window.portalRevisarVersion = () => { ultima = 0; return revisar(); };      // solo pruebas (demostración)
  }
  const salir = () => pca.logoutRedirect({ account: cuenta, postLogoutRedirectUri: location.origin + location.pathname });

  /* BI entra a ver, no a capturar: las casillas no se pueden cambiar hasta que elige "Editar". */
  function soloLectura(texto) {
    document.body.classList.add('solo-lectura');
    const campo = t => t && t.matches && t.matches('.inp,textarea:not([data-nota-bi])');      // 0.10.6: la nota de BI (Novedades) y 0.10.37: la observación de BI (su campo también lleva data-nota-bi) se escriben aunque la captura sea de solo lectura
    document.addEventListener('focusin', ev => { if (campo(ev.target)) ev.target.readOnly = true; }, true);
    document.addEventListener('beforeinput', ev => { if (campo(ev.target)) ev.preventDefault(); }, true);
    document.addEventListener('click', ev => {
      const b = ev.target.closest && ev.target.closest('#b-listo,[data-usar-alg],[data-volver]');
      if (b) { ev.stopPropagation(); ev.preventDefault(); }
    }, true);
    const pon = () => { $('#estado').innerHTML = '<span class="dot"></span><span></span>'; $('#estado span:last-child').textContent = texto || 'Solo lectura · vista de BI'; };
    [0, 300, 1500].forEach(ms => setTimeout(pon, ms));
  }

  /* ---------- inicio para BI: los KAM y el estado de su captura ---------- */
  async function resumen(c) {
    const out = { kam: c.kam, estado: 'sin' };
    if (DEMO) return out;
    try {
      const j = await gj(`/drives/${c.driveId}/items/${c.itemId}/children?$select=name,lastModifiedDateTime`);
      const d = j.value.find(x => x.name === 'datos.json'); out.datosEn = d && d.lastModifiedDateTime;
      const caps = j.value.map(x => x.name).filter(n => /^captura_\d{4}-\d{2}\.json$/.test(n)).sort();
      if (caps.length) {
        const cap = await leerJson(c, caps[caps.length - 1]);
        if (cap) {
          const x = cap.datos, listo = x.estado === 'listo';
          Object.assign(out, { estado: listo ? 'listo' : 'borrador', ciclo: x.ciclo, en: listo ? (x.listoEn || x.en) : x.en, por: listo ? (x.listoPor || x.por) : x.por, lineas: Object.keys(x.lineas || {}).length, valor: x.valorLista });
        }
      }
    } catch (e) { out.error = String(e.message || e); }
    return out;
  }
  function inicioBI(filas, persona, expo) {
    const fecha = iso => { const f = new Date(iso); return isNaN(f) ? '' : f.toLocaleDateString('es-CR', { day: 'numeric', month: 'short' }) + ' ' + f.toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' }); };
    const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
    const caja = $('#inicio-lista'); caja.textContent = '';
    filas.forEach(f => {
      const a = el('a', 'fila-kam'); const q = new URLSearchParams(PARAMS); q.set('kam', f.kam); a.href = '?' + q.toString();
      a.appendChild(el('span', 'nombre', titulo(f.kam)));
      const est = f.estado === 'listo' ? ['pill good', 'Listo'] : f.estado === 'borrador' ? ['pill warn', 'En borrador'] : ['pill', 'Sin capturar'];
      a.appendChild(el('span', est[0], est[1]));
      let det = f.error ? 'No se pudo leer su carpeta' : f.estado === 'sin' ? 'Todavía no ha cambiado nada en el portal' :
        `Ciclo ${f.ciclo} · ${f.lineas} ${f.lineas === 1 ? 'línea cambiada' : 'líneas cambiadas'} · ${fecha(f.en)}${f.por ? ' · ' + f.por : ''}`;
      if (f.datosEn) det += ` · datos del ${fecha(f.datosEn)}`;
      a.appendChild(el('span', 'detalle', det));
      a.appendChild(el('span', 'abrir', 'Abrir'));
      caja.appendChild(a);
    });
    {      // 9-dic: la vista de avance de todos los KAM (la misma que ve jefatura)
      const a = el('a', 'fila-kam'); a.id = 'inicio-avance'; const q = new URLSearchParams(PARAMS); q.delete('kam'); q.delete('editar'); q.set('avance', '1'); a.href = '?' + q.toString();
      a.appendChild(el('span', 'nombre', 'Avance')); a.appendChild(el('span', 'pill acc', 'Todos los KAM'));
      a.appendChild(el('span', 'detalle', 'Forecast capturado contra el estimado, productos listos y avance por semana (lo que ve jefatura)'));
      a.appendChild(el('span', 'abrir', 'Abrir')); caja.appendChild(a);
    }
    if (expo) {      // 25-nov: órdenes de exportación (Melissa, Mónica y BI)
      const a = el('a', 'fila-kam'); const q = new URLSearchParams(PARAMS); q.delete('kam'); q.set('ordenes', '1'); a.href = '?' + q.toString();
      a.appendChild(el('span', 'nombre', 'Exportación')); a.appendChild(el('span', 'pill acc', 'Órdenes'));
      a.appendChild(el('span', 'detalle', 'Órdenes de exportación, resumen por cliente y categoría, y contenedor 3D'));
      a.appendChild(el('span', 'abrir', 'Abrir')); caja.appendChild(a);
    }
    $('#inicio-quien').textContent = `Entraste como ${persona.nombre}. Esta cuenta ve a todos los KAM; cada KAM solo ve el suyo.`;
    const s = $('#inicio-salir'); s.hidden = !pca; s.onclick = salir;
    $('#acceso').hidden = true; $('#inicio').hidden = false;
    document.title = 'Forecast · Vista de BI';
  }

  /* ---------- 9-dic · vista de AVANCE (jefatura: Johnny, Jaeson y Luis; BI desde su inicio) ----------
     Una sola página, solo lectura, leída en vivo de OneDrive al abrirla (nada la actualiza por detrás). Por KAM: estado de la captura, productos
     listos, líneas cambiadas, último guardado, forecast capturado contra el estimado del sistema y fecha de los datos. Los montos salen del mismo
     código del portal (app.js › iniciarPortal en modo cálculo: resumen(), k72Cuenta) con datos.json + captura_<ciclo>.json, así que cuadran con
     "Tu forecast" y "vs estimado" del Resumen de cada KAM. Los datos.json (2-4 MB) se leen en paralelo y cada fila dice "Cargando…" hasta tener lo suyo. */
  /* 9-dic: config.js guarda el SHA-256 del correo (repositorio público), no el correo */
  const JEFATURA = (Array.isArray(C.jefaturaSha256) ? C.jefaturaSha256 : []).map(s => String(s).trim().toLowerCase()).filter(Boolean);
  const sha256 = async s => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2, '0')).join('');
  const esJefe = async correo => { const c = String(correo || '').trim().toLowerCase(); return !!c && JEFATURA.includes(await sha256(c)); };
  const escH = s => String(s == null ? '' : s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
  const MESC = ['ene', 'feb', 'mar', 'abr', 'may', 'jun', 'jul', 'ago', 'sep', 'oct', 'nov', 'dic'];
  const mesTxt = m => /^\d{4}-\d{2}/.test(String(m || '')) ? MESC[+m.slice(5, 7) - 1] + ' ' + m.slice(2, 4) : '—';
  const diaTxt = f => { const d = f instanceof Date ? f : new Date(/^\d{4}-\d{2}-\d{2}$/.test(String(f)) ? f + 'T12:00:00' : String(f || '').replace(' ', 'T')); return isNaN(d) ? '—' : d.getDate() + ' ' + MESC[d.getMonth()] + ' ' + String(d.getFullYear()).slice(2); };
  const horaTxt = f => { const d = new Date(String(f || '').replace(/^(\d{4}-\d{2}-\d{2}) /, '$1T')); return isNaN(d) ? '' : d.toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' }); };
  const fino = s => String(s).replace(/ /g, ' ');
  const nfA = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 0 }), nfA1 = new Intl.NumberFormat('es-CR', { maximumFractionDigits: 1 });
  const entero = v => fino(nfA.format(Math.round(v) || 0));
  /* el mismo formato que fC del portal (₡ 123,4 M · ₡ 850 mil); el texto de cada KAM viene del propio portal, esto es solo para el total */
  const monto = (v, sim) => { if (v == null || !isFinite(v)) return '—'; const a = Math.abs(v); return sim + (a >= 1e6 ? fino(nfA1.format(v / 1e6)) + ' M' : a >= 1e4 ? fino(nfA.format(v / 1e3)) + ' mil' : fino(nfA.format(v))); };
  const pctTxt = v => { if (v == null || !isFinite(v)) return '—'; const r = Math.round(v * 100); return (r > 0 ? '▲ +' : r < 0 ? '▼ −' : '') + fino(nfA.format(Math.abs(r))) + ' %'; };
  const quienTxt = por => String(por || '').split('@')[0];
  const COLOR_KAM = ['#257de0', '#f47230', '#00b894', '#f2a600', '#ee7fac', '#008a17'];      // categórica validada (dataviz), en orden fijo por KAM

  async function leerAvance(c) {
    if (DEMO) {      // demostración: datos.json local y la captura que se guardó en esta pestaña (sessionStorage)
      const r = await fetch(`/_local/${encodeURIComponent(c.kam)}/datos.json`); if (!r.ok) throw new Error('HTTP ' + r.status);
      const D = await r.json(), prev = demoPrevio(D);
      return { datos: D, datosEn: r.headers.get('Last-Modified'), captura: prev ? prev.datos : null };
    }
    const d = await leerJson(c, 'datos.json'); if (!d) throw new Error('No se encontró datos.json');
    const cap = await leerJson(c, archCaptura(d.datos));
    return { datos: d.datos, datosEn: d.modificado, captura: cap ? cap.datos : null };
  }
  function calcularAvance(x) {
    const cap = x.captura, lineas = (cap && cap.lineas) || {}, listo = !!cap && cap.estado === 'listo';
    const k = window.iniciarPortal({ modoCalculo: 'avance', datos: x.datos, lineas });      // app.js › app_1_base.js (modo cálculo)
    if (!k || k.forecast == null) throw new Error('Esta versión de la página no trae el cálculo del avance');
    return Object.assign(k, {
      estado: !cap ? 'sin' : listo ? 'listo' : 'borrador', lineas: Object.keys(lineas).length,
      en: cap ? (listo ? cap.listoEn || cap.en : cap.en) || null : null, por: cap ? (listo ? cap.listoPor || cap.por : cap.por) || null : null,
      historial: cap && Array.isArray(cap.historial) ? cap.historial.filter(h => h && h.en) : [], datosEn: x.datosEn || null,
    });
  }
  /* días que faltan para el cierre: por calendario (hoy 9-dic y cierre 31-dic = 22 días) */
  function diasCierre(f) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(f || ''))) return null;
    const h = new Date(), hoy = Date.UTC(h.getFullYear(), h.getMonth(), h.getDate());
    return Math.round((Date.UTC(+f.slice(0, 4), +f.slice(5, 7) - 1, +f.slice(8, 10)) - hoy) / 864e5);
  }

  function avance(lista, persona, jefe) {
    const raiz = $('#avance');
    if (!raiz) { acceso('Esta versión de la página no trae la vista de avance.', 'Intentar de nuevo', () => location.reload()); return; }
    document.title = 'Forecast · Avance de los KAM';
    $('#acceso').hidden = true; $('#inicio').hidden = true; raiz.hidden = false;
    const enlace = kam => { const q = new URLSearchParams(PARAMS); q.delete('avance'); q.delete('editar'); q.set('kam', kam); return '?' + q.toString(); };
    const filas = lista.map((c, i) => ({ c, i, estado: 'cargando', r: null, error: null }));
    const qBI = new URLSearchParams(PARAMS); qBI.delete('avance'); qBI.delete('kam');
    raiz.innerHTML = `<div class="av-cab"><div><small>Brinova · Forecast por KAM</small><h1>Avance del forecast</h1><p id="av-sub">Leyendo OneDrive…</p></div>
      <div class="ui-btns">${jefe ? '' : `<a class="btn" href="?${escH(qBI.toString())}" id="av-bi">Vista de BI</a>`}<button type="button" class="btn" id="av-act">Actualizar</button>${pca ? '<button type="button" class="btn" id="av-salir">Salir</button>' : ''}</div></div>
      <div class="ui-cards" id="av-cards"></div>
      <h2 class="av-h2">Por KAM</h2>
      <div class="ui-tabla-w" role="region" aria-label="Avance por KAM" tabindex="0"><table class="ui-tabla av-tabla" id="av-tabla">
        <colgroup><col class="w-112"><col class="w-112"><col class="w-160"><col class="w-96"><col><col class="w-144"><col class="w-128"><col class="w-96"><col class="w-112"></colgroup>
        <thead><tr><th scope="col">KAM</th><th scope="col">Estado</th><th scope="col">Productos listos</th><th scope="col" class="n">Líneas cambiadas</th><th scope="col">Último guardado</th><th scope="col" class="n" id="av-th-fc">Forecast capturado</th><th scope="col" class="n">Estimado del sistema</th><th scope="col" class="n">Diferencia</th><th scope="col">Datos del</th></tr></thead>
        <tbody id="av-filas"></tbody><tfoot id="av-total"></tfoot></table></div>
      <p class="small muted av-nota" id="av-nota"></p>
      <h2 class="av-h2">Avance por semana</h2>
      <div class="av-sem" id="av-sem"></div>
      <p class="small muted av-nota" id="av-quien"></p>`;
    $('#av-act').onclick = () => location.reload();
    if (pca) $('#av-salir').onclick = salir;
    $('#av-quien').textContent = `Entraste como ${persona.nombre}${persona.correo && persona.correo !== persona.nombre ? ' (' + persona.correo + ')' : ''}. ` + (jefe ? 'Vista de solo lectura: desde aquí no se cambia nada.' : 'Vista de BI: la misma que ve jefatura.');
    const pinta = () => pintarAvance(filas, enlace);
    pinta();
    filas.forEach(f => {
      leerAvance(f.c).then(x => { f.r = calcularAvance(x); f.estado = 'ok'; }).catch(e => { f.estado = 'error'; f.error = String(e && e.message || e); f.causa = errorTxt(e); }).finally(pinta);
    });
    const ir = ev => { const tr = ev.target.closest && ev.target.closest('tr[data-kam]'); if (!tr || ev.target.closest('a')) return; location.search = enlace(tr.dataset.kam).slice(1); };
    $('#av-filas').addEventListener('click', ir);
  }

  function pintarAvance(filas, enlace) {
    const ok = filas.filter(f => f.estado === 'ok').map(f => f.r), cargando = filas.filter(f => f.estado === 'cargando').length;
    const ref = ok[0] || null;
    /* encabezado */
    const sub = [];
    if (ref) sub.push(`Ciclo ${mesTxt(ref.ciclo)} · forecast de ${ref.mesesTxt}`);
    sub.push(cargando ? `cargando ${cargando} de ${filas.length} KAM…` : 'leído en vivo de OneDrive a las ' + new Date().toLocaleTimeString('es-CR', { hour: '2-digit', minute: '2-digit' }));
    $('#av-sub').textContent = sub.join(' · ');
    /* tarjetas: empresa */
    const tot = ok.reduce((a, r) => ({ fc: a.fc + r.forecast, est: a.est + r.estimado, listos: a.listos + r.listos, prods: a.prods + r.productos, lineas: a.lineas + r.lineas }), { fc: 0, est: 0, listos: 0, prods: 0, lineas: 0 });
    const dif = tot.est > 0 ? tot.fc / tot.est - 1 : null;
    const nL = ok.filter(r => r.estado === 'listo').length, nB = ok.filter(r => r.estado === 'borrador').length, nS = ok.filter(r => r.estado === 'sin').length;
    const completo = !cargando && ok.length === filas.length, parcial = completo ? '' : ` <span class="av-parcial">(${ok.length} de ${filas.length} KAM)</span>`;
    const dias = ref ? diasCierre(ref.capturaHasta) : null;
    const card = (l, v, n, cls) => `<div class="ui-card"><span class="ui-card-l">${l}</span><span class="ui-card-v">${v}</span><span class="ui-card-n${cls ? ' ' + cls : ''}">${n || '&nbsp;'}</span></div>`;
    $('#av-cards').innerHTML = !ok.length ? card('Forecast capturado · empresa', '…', 'cargando') + card('Contra el estimado del sistema', '…', '') + card('KAM listos', '…', '') + card('Cierre del ciclo', '…', '')
      : card('Forecast capturado · empresa', monto(tot.fc, '₡') + parcial, `${escH(ref.mesesTxt)} · a precio de lista`)
      + card('Contra el estimado del sistema', escH(pctTxt(dif)), `Estimado ${monto(tot.est, '₡')}`, dif != null && Math.abs(dif) > 0.5 ? 'warn' : '')
      + card('KAM listos', `${nL} de ${filas.length}`, [nB ? `${nB} en borrador` : '', nS ? `${nS} sin capturar` : '', cargando ? `${cargando} cargando` : ''].filter(Boolean).join(' · ') || 'todos marcaron su forecast como listo', '')
      + card('Cierre del ciclo', dias == null ? '—' : dias > 1 ? `${dias} días` : dias === 1 ? '1 día' : dias === 0 ? 'Hoy' : 'Cerrado',
        dias == null ? '' : (dias >= 0 ? 'la captura cierra el ' : 'la captura cerró el ') + diaTxt(ref.capturaHasta), dias != null && dias <= 5 ? 'warn' : '');
    /* filas */
    const hayUsd = ok.some(r => r.usdPorDefecto);
    $('#av-filas').innerHTML = filas.map(f => {
      const nk = f.r && f.r.kam ? f.r.kam : titulo(f.c.kam);
      const nom = `<th scope="row"><a href="${escH(enlace(f.c.kam))}" title="Abrir el portal de ${escH(nk)} en solo lectura">${escH(nk)}</a></th>`;
      if (f.estado === 'cargando') return `<tr data-kam="${escH(f.c.kam)}">${nom}<td colspan="8" class="muted"><span class="av-cargando" role="status">Cargando sus datos…</span></td></tr>`;
      if (f.estado === 'error') return `<tr data-kam="${escH(f.c.kam)}">${nom}<td colspan="8" class="envuelve"><span class="pill bad">No se pudo leer</span> <small class="muted" title="${escH('Detalle para BI: ' + f.error)}">${escH(f.causa || 'Toca «Actualizar» para intentar de nuevo; si sigue, avísale a BI.')}</small></td></tr>`;      // 10-dic: en palabras; el mensaje técnico, al pasar el cursor
      const r = f.r, pill = r.estado === 'listo' ? '<span class="pill good">✓ Listo</span>' : r.estado === 'borrador' ? '<span class="pill warn">En borrador</span>' : '<span class="pill">Sin capturar</span>';
      const pct = r.productos ? r.listos / r.productos : 0;
      const usd = r.usdPorDefecto && r.usd;
      const fc = usd ? `${escH(r.usd.kam)}<small class="av-sub2">${escH(r.crc.kam)}</small>` : escH(r.crc.kam);
      const est = usd ? `${escH(r.usd.est)}<small class="av-sub2">${escH(r.crc.est)}</small>` : escH(r.crc.est);
      const titEst = 'Pronóstico estimado del sistema para los mismos meses' + (r.sinFcstTxt ? ` (sin ${r.sinFcstTxt}, que todavía no tiene forecast; con todos los meses: ${r.crc.estTodo})` : '');
      const lejos = r.dif != null && Math.abs(r.dif) > 0.5;
      return `<tr data-kam="${escH(f.c.kam)}">${nom}<td data-l="Estado">${pill}</td>`      // 10-dic: data-l = rótulo de cada dato en la tarjeta del celular
        + `<td data-l="Productos listos"><span class="av-prog" title="${escH(`${r.listos} de ${r.productos} productos marcados como listos · ${r.progreso} en progreso · ${r.pendientes} sin tocar`)}"><span class="av-barra" aria-hidden="true"><span style="width:${(pct * 100).toFixed(1)}%"></span></span><span class="n">${entero(r.listos)} de ${entero(r.productos)}</span></span></td>`
        + `<td class="n" data-l="Líneas cambiadas">${entero(r.lineas)}</td>`
        + `<td class="envuelve" data-l="Último guardado">${r.en ? `${escH(diaTxt(r.en))} ${escH(horaTxt(r.en))}${r.por ? `<small class="av-sub2" title="${escH(r.por)}">${escH(quienTxt(r.por))}</small>` : ''}` : '<span class="muted">todavía no ha guardado</span>'}</td>`
        + `<td class="n envuelve" data-l="Forecast capturado"${usd ? ` title="${escH('En dólares, como lo ve el KAM; debajo en colones (tipo de cambio ' + r.tc + ')')}"` : ''}>${fc}</td>`
        + `<td class="n envuelve" data-l="Estimado del sistema" title="${escH(titEst)}">${est}</td>`
        + `<td class="n${lejos ? ' av-lejos' : ''}" data-l="Diferencia"${lejos ? ' title="Más de 50 % lejos del estimado"' : ''}>${escH(r.difTxt)}</td>`
        + `<td class="envuelve" data-l="Datos del">${escH(diaTxt(r.generado || r.datosEn))}<small class="av-sub2">${escH(horaTxt(r.generado || r.datosEn))}</small></td></tr>`;
    }).join('');
    $('#av-th-fc').title = 'Formulario vigente más lo que el KAM guardó en el portal, a precio de lista' + (hayUsd ? '. Exportación en US$, con su equivalente en ₡ debajo' : '');
    $('#av-total').innerHTML = ok.length ? `<tr><th scope="row">Empresa</th><td data-l="Estado">${nL} de ${filas.length} listos</td><td data-l="Productos listos"><span class="av-prog"><span class="av-barra" aria-hidden="true"><span style="width:${(tot.prods ? tot.listos / tot.prods * 100 : 0).toFixed(1)}%"></span></span><span class="n">${entero(tot.listos)} de ${entero(tot.prods)}</span></span></td><td class="n" data-l="Líneas cambiadas">${entero(tot.lineas)}</td><td class="av-vac"></td>`
      + `<td class="n" data-l="Forecast capturado">${monto(tot.fc, '₡')}</td><td class="n" data-l="Estimado del sistema">${monto(tot.est, '₡')}</td><td class="n" data-l="Diferencia">${escH(pctTxt(dif))}</td><td${completo ? ' class="av-vac"' : ''}>${completo ? '' : '<small class="muted">parcial</small>'}</td></tr>` : '';
    $('#av-nota').textContent = 'Toca un KAM para ver su portal en solo lectura. Forecast capturado = su formulario vigente más lo que guardó en el portal'
      + (ref ? `, meses ${ref.mesesTxt}` : '') + ', en colones a precio de lista' + (hayUsd ? ' (exportación en dólares, con los colones debajo)' : '')
      + '. Diferencia = contra el pronóstico estimado del sistema de los mismos meses. Productos listos = los que el KAM ya revisó y marcó.';
    pintarSemanas(filas, completo);
  }

  /* ---------- avance por semana (captura › historial) ---------- */
  const SEM = { metrica: 'listos' };
  const lunesDe = f => { const d = new Date(f); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return d; };
  function semanas(filas) {
    const con = filas.filter(f => f.estado === 'ok' && f.r.historial.length);
    if (!con.length) return null;
    const t0 = lunesDe(Math.min(...con.flatMap(f => f.r.historial.map(h => Date.parse(h.en))).filter(isFinite)));
    const ws = []; for (let w = new Date(t0); w <= new Date(); w.setDate(w.getDate() + 7)) ws.push(new Date(w));
    const series = filas.filter(f => f.estado === 'ok').map(f => {
      const hs = f.r.historial.slice().sort((a, b) => String(a.en).localeCompare(String(b.en)));
      const pts = ws.map(w => { const fin = +w + 7 * 864e5, h = hs.filter(x => Date.parse(x.en) < fin).pop(); if (!h) return null;
        const prods = +h.productos || f.r.productos || 0;
        return { listos: +h.listos || 0, productos: prods, pct: prods ? (+h.listos || 0) / prods : 0, lineas: +h.lineas || 0, en: h.en }; });
      return { kam: f.c.kam, nombre: f.r.kam || titulo(f.c.kam), color: COLOR_KAM[f.i % COLOR_KAM.length], pts };
    });
    return { ws, series };
  }
  function pintarSemanas(filas, completo) {
    const caja = $('#av-sem'); if (!caja) return;
    const s = semanas(filas);
    if (!s) { caja.innerHTML = `<p class="av-vacio">${completo ? 'Todavía ningún KAM ha guardado en este ciclo. Cada vez que uno guarde queda una marca, y aquí se va dibujando su avance semana a semana.' : 'Cargando…'}</p>`; return; }
    const M = SEM.metrica, val = p => M === 'listos' ? p.pct * 100 : p.lineas;
    const max = M === 'listos' ? 100 : Math.max(10, ...s.series.flatMap(x => x.pts.filter(Boolean).map(val)));
    const top = M === 'listos' ? 100 : (() => { const e = Math.pow(10, Math.floor(Math.log10(max))), k = [1, 2, 2.5, 5, 10].find(k => k * e >= max); return k * e; })();
    /* 10-dic (auditoría área 1): el dibujo mide lo que mide su caja (antes 760 fijo: en el celular la letra quedaba de 5 px); se vuelve a dibujar si la caja cambia */
    const W = Math.round(Math.min(1200, Math.max(300, caja.clientWidth - 34))), H = 220, L = 48, R = W < 520 ? 112 : 150, T = 14, B = 30, pw = W - L - R, ph = H - T - B;
    caja._sem = [filas, completo]; caja._w = caja.clientWidth;
    if (!caja._ro && typeof ResizeObserver !== 'undefined') { caja._ro = new ResizeObserver(() => { cancelAnimationFrame(caja._raf); caja._raf = requestAnimationFrame(() => { if (caja._sem && Math.abs(caja.clientWidth - caja._w) > 8) pintarSemanas(...caja._sem); }); }); caja._ro.observe(caja); }
    const x = i => s.ws.length === 1 ? L + pw / 2 : L + i * pw / (s.ws.length - 1), y = v => T + ph - v / top * ph;
    const fmtV = v => M === 'listos' ? fino((v > 0 && v < 10 ? nfA1 : nfA).format(v > 0 && v < 10 ? Math.round(v * 10) / 10 : Math.round(v))) + ' %' : entero(v);
    let g = '';
    [0, 0.5, 1].forEach(t => { const yy = y(top * t); g += `<line x1="${L}" x2="${L + pw}" y1="${yy}" y2="${yy}" class="av-grid"/><text x="${L - 8}" y="${yy + 4}" text-anchor="end" class="av-eje">${escH(fmtV(top * t))}</text>`; });
    const paso = Math.ceil(s.ws.length / (W < 520 ? 4 : 8));
    s.ws.forEach((w, i) => { if (i % paso && i !== s.ws.length - 1) return; g += `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" class="av-eje">${escH(diaTxt(w).replace(/ \d{2}$/, ''))}</text>`; });
    const etiquetas = [];
    s.series.forEach(se => {
      const ps = se.pts.map((p, i) => p ? [x(i), y(val(p)), p, i] : null).filter(Boolean); if (!ps.length) return;
      if (ps.length > 1) g += `<path d="${ps.map((p, k) => (k ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ')}" fill="none" stroke="${se.color}" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>`;
      ps.forEach(p => { g += `<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="4" fill="${se.color}" stroke="#fff" stroke-width="2"><title>${escH(`${se.nombre} · semana del ${diaTxt(s.ws[p[3]])}: ${p[2].listos} de ${p[2].productos} productos listos (${fmtV(p[2].pct * 100)}) · ${p[2].lineas} ${p[2].lineas === 1 ? 'línea cambiada' : 'líneas cambiadas'}`)}</title></circle>`; });
      const u = ps[ps.length - 1]; etiquetas.push({ y: u[1], x: u[0], txt: `${se.nombre} ${fmtV(val(u[2]))}`, color: se.color });
    });
    etiquetas.sort((a, b) => a.y - b.y); etiquetas.forEach((e, i) => { e.ly = Math.max(e.y, i ? etiquetas[i - 1].ly + 15 : T + 4); });
    const exceso = etiquetas.length ? etiquetas[etiquetas.length - 1].ly - (T + ph + 4) : 0; if (exceso > 0) etiquetas.forEach(e => { e.ly -= exceso; });
    etiquetas.forEach(e => { g += `<circle cx="${L + pw + 14}" cy="${(e.ly - 4).toFixed(1)}" r="4" fill="${e.color}"/><text x="${L + pw + 22}" y="${e.ly.toFixed(1)}" class="av-et">${escH(e.txt)}</text>`; });
    const tabla = `<details class="av-det"><summary>Ver en tabla</summary><div class="ui-tabla-w"><table class="ui-tabla compacta"><thead><tr><th scope="col">Semana del</th>${s.series.map(se => `<th scope="col" class="n">${escH(se.nombre)}</th>`).join('')}</tr></thead><tbody>`
      + s.ws.map((w, i) => `<tr><th scope="row">${escH(diaTxt(w))}</th>${s.series.map(se => { const p = se.pts[i]; return `<td class="n">${p ? `${entero(p.listos)} de ${entero(p.productos)} listos · ${entero(p.lineas)} ${p.lineas === 1 ? 'línea' : 'líneas'}` : '—'}</td>`; }).join('')}</tr>`).join('') + '</tbody></table></div></details>';
    caja.innerHTML = `<div class="av-sem-cab"><p class="small muted">${M === 'listos' ? 'Porcentaje de productos listos al cierre de cada semana (acumulado)' : 'Líneas cambiadas en el portal al cierre de cada semana (acumulado)'}${s.ws.length === 1 ? ' · primera semana con registro: los puntos se unen a medida que pasen las semanas' : ''}</p>
      <div class="seg" role="group" aria-label="Qué medir"><button type="button" data-sem="listos" aria-pressed="${M === 'listos'}">Productos listos</button><button type="button" data-sem="lineas" aria-pressed="${M === 'lineas'}">Líneas cambiadas</button></div></div>
      <svg class="av-graf" viewBox="0 0 ${W} ${H}" role="img" aria-label="Avance por semana de cada KAM">${g}</svg>${tabla}`;
    caja.querySelectorAll('[data-sem]').forEach(b => { b.onclick = () => { SEM.metrica = b.dataset.sem; pintarSemanas(filas, completo); }; });
  }

  async function demo() {
    /* 9-dic: ?demo&jefatura simula una cuenta de jefatura (el primer correo de config.js › jefatura, o ?jefatura=<correo>). Solo existe en la
       demostración, que a su vez solo corre en localhost: en la página publicada el rol sale del correo con que se inició sesión. */
    const jefe = PARAMS.has('jefatura');
    const kam = (PARAMS.get('kam') || '').toUpperCase();
    /* 0.10.31 (11-dic): ?demo&kam=<KAM>&rol=kam simula la cuenta del KAM: ve solo su carpeta, como en la página publicada (sin menú BI, sin
       detalle técnico, sin "Editar", y las órdenes de exportación solo si su datos.json es de exportación). Sin &rol la demostración entra
       como BI (ve todas las carpetas) y con &jefatura como jefatura. */
    const comoKam = !jefe && !!kam && PARAMS.get('rol') === 'kam';
    const kams = await (await fetch('/_local/')).json(), lista = kams.map(k => ({ kam: k })).filter(x => !comoKam || x.kam === kam);
    const persona = jefe ? { correo: (PARAMS.get('jefatura') || 'jefatura@demo').toLowerCase(), nombre: PARAMS.get('nombre') || 'Jefatura Demostración' }
      : comoKam ? { correo: 'kam@demo', nombre: PARAMS.get('nombre') || titulo(kam) } : { correo: 'demo', nombre: PARAMS.get('nombre') || 'Demostración' };
    const expo = { kam: EXPO, demo: true };      // el servidor de pruebas sirve EXPORTACION desde 14 EXPORTACION/_pruebas
    if (PARAMS.has('ordenes') && !jefe && !comoKam) return abrirOrdenes(expo, persona, lista);
    if (!kam && (jefe || PARAMS.has('avance'))) return avance(lista, persona, jefe);
    if (!kam) return inicioBI(await Promise.all(lista.map(resumen)), persona, expo);
    acceso(`Cargando el forecast de ${titulo(kam)}…`, null, null, '', true);      // 10-dic: la demostración pasa por los mismos mensajes que la página publicada
    const rD0 = await fetch(`/_local/${kam}/datos.json`); if (!rD0.ok) throw Object.assign(new Error('HTTP ' + rD0.status + ' · datos.json de ' + kam), { status: rD0.status });
    const rD = await conAvance(rD0, 0, accesoAvance), D = await rD.json();
    acceso('Preparando tu Resumen…', null, null, '', true); await pintarAntes();
    window.portalDatosEn = rD.headers.get('Last-Modified') || null;      // 094: en la demostración, la fecha del archivo local
    const lectura = jefe || (!comoKam && !PARAMS.has('editar'));      // 0.10.31: el KAM captura (como en la página publicada); BI y jefatura entran a ver
    const conExpo = !jefe && !PARAMS.has('sinOrdenes') && (!comoKam || !!D.exportacion);      // 0.10.31: el KAM de exportación lee las órdenes en vivo; los demás KAM no
    iniciar(D, almacen(null, D, demoPrevio(D), persona.correo, lectura), persona, lista, kam, lectura, null, conExpo ? expo : null, jefe, jefe && !PARAMS.has('sinOrdenes') ? expo : null);      // 090-UNIDADES: con lo guardado en esta pestaña · 0.10.31: jefatura lee las órdenes en vivo
  }

  async function principal() {
    if (DEMO) return demo();
    if (!C.clientId || !C.tenantId || !window.msal) { acceso('La página no está configurada todavía.', null); return; }
    const redirectUri = location.origin + location.pathname.replace(/[^/]*$/, '');
    pca = new msal.PublicClientApplication({
      auth: { clientId: C.clientId, authority: 'https://login.microsoftonline.com/' + C.tenantId, redirectUri },
      cache: { cacheLocation: 'localStorage' },
    });
    await pca.initialize();
    let r = null;
    try { r = await pca.handleRedirectPromise(); }
    catch (e) { informar({ paso: 'login', error: String(e && e.message || e) }); acceso('No se pudo iniciar sesión. ' + (errorTxt(e) || 'Toca «Intentar de nuevo» y entra otra vez con tu cuenta de Brinova.'), 'Intentar de nuevo', () => pca.loginRedirect({ scopes: SCOPES, prompt: 'select_account' }), String(e && e.message || e)); return; }
    cuenta = (r && r.account) || pca.getAllAccounts()[0] || null;
    if (!cuenta) { acceso('Entra con tu cuenta de Brinova para ver y llenar tu forecast.', 'Entrar con Microsoft', () => pca.loginRedirect({ scopes: SCOPES, prompt: 'select_account' })); return; }
    pca.setActiveAccount(cuenta);
    acceso('Buscando tu forecast…', null, null, '', true);
    const persona = { correo: cuenta.username, nombre: cuenta.name || cuenta.username };
    let lista;
    try { lista = await carpetas(); }
    catch (e) { informar({ paso: 'carpetas', cuenta: persona.correo, error: String(e.message || e) }); fallo('No se pudo consultar OneDrive.', e); return; }
    const jefe = await esJefe(persona.correo);                    // 9-dic: rol JEFATURA (config.js › jefatura): solo lectura, inicio = avance
    const prueba = { en: new Date().toISOString(), origen: location.origin, cuenta: persona.correo, carpetas: lista, jefatura: jefe };
    const expoC = lista.find(x => x.kam === EXPO) || null, expo = jefe ? null : expoC, kams = lista.filter(x => x.kam !== EXPO);      // 25-nov: rol EXPORTACION (jefatura no edita órdenes; 0.10.31: sí las lee, expoC)
    if (expo && (PARAMS.has('ordenes') || !kams.length)) { informar(prueba); abrirOrdenes(expo, persona, kams); return; }
    lista = kams;
    if (!lista.length) {
      informar(prueba);
      acceso(jefe ? `La cuenta ${persona.correo} todavía no ve las carpetas de los KAM. Avisa a BI para que te las comparta.` : `La cuenta ${persona.correo} todavía no tiene un forecast compartido. Avisa a BI.`, 'Entrar con otra cuenta', () => pca.loginRedirect({ scopes: SCOPES, prompt: 'select_account' }));
      return;
    }
    const pedido = (PARAMS.get('kam') || '').toUpperCase();
    const admin = lista.length > 1;                         // BI: acceso a varias carpetas
    if ((jefe || (admin && PARAMS.has('avance'))) && !lista.some(x => x.kam === pedido)) { informar(prueba); avance(lista, persona, jefe); return; }
    if (admin && !lista.some(x => x.kam === pedido)) {
      informar(prueba);
      acceso('Revisando el estado de cada KAM…', null, null, '', true);
      inicioBI(await Promise.all(lista.map(resumen)), persona, expo);
      return;
    }
    const c = lista.find(x => x.kam === pedido) || lista[0];
    const lectura = jefe || (admin && !PARAMS.has('editar'));      // jefatura: siempre solo lectura (?editar no cuenta)
    try {
      acceso(`Cargando el forecast de ${titulo(c.kam)}…`, null, null, '', true);
      const t0 = performance.now();
      const datos = await leerJson(c, 'datos.json', accesoAvance);      // 10-dic: barra de avance de la descarga
      if (!datos) throw Object.assign(new Error('No se encontró datos.json en la carpeta de ' + c.kam), { status: 404 });
      acceso('Leyendo lo que ya guardaste…', null, null, '', true);
      const captura = await leerJson(c, archCaptura(datos.datos));
      prueba.lectura = { kam: datos.datos.kam, ciclo: datos.datos.ciclo, productos: datos.datos.productos.length, ms: Math.round(performance.now() - t0), capturaPrevia: !!captura };
      if (LOCAL && PARAMS.has('prueba') && !jefe) {      // prueba de escritura, solo desde la PC de BI y a pedido: http://localhost:5500/?kam=JULIO&prueba
        try {
          await graph('PUT', item(c, 'prueba_escritura.json') + ':/content', JSON.stringify({ prueba: true, en: prueba.en }));
          const v = await leerJson(c, 'prueba_escritura.json');
          await graph('DELETE', item(c, 'prueba_escritura.json'));
          prueba.escritura = v && v.datos.prueba ? 'OK: escribió, releyó y borró' : 'FALLA: el contenido no coincide';
        } catch (e) { prueba.escritura = 'FALLA: ' + String(e.message || e); }
      }
      informar(prueba);
      window.portalDatosEn = datos.modificado || null;      // 094: cuándo llegó datos.json a OneDrive (la línea de BI lo muestra)
      acceso('Preparando tu Resumen…', null, null, '', true); await pintarAntes();      // 10-dic: el mensaje se pinta antes del cálculo
      iniciar(datos.datos, almacen(c, datos.datos, captura, persona.correo, lectura), persona, lista, c.kam, lectura, c, expo, jefe, jefe ? expoC : null);      // 0.10.31: jefatura lee las órdenes en vivo si ve la carpeta
    } catch (e) {
      prueba.error = String(e.message || e); informar(prueba);
      fallo('No se pudo cargar el forecast.', e);
    }
  }
  principal().catch(e => fallo('No se pudo abrir el portal.', e));
})();
