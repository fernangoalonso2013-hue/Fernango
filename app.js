const productosIniciales = [
  { id: 1, nombre: "bon o bon", precio: 250, stock: 20, dueno: "Fernando", cat: "chocolates", img: "🍬" },
  { id: 2, nombre: "hielo", precio: 1000, stock: 15, dueno: "Fernando", cat: "helados", variantes: [{ nombre: "Redondo", img: "⚪", stock: 10 }, { nombre: "Cuadrado", img: "🧊", stock: 10 }], img: "🧊" },
  { id: 3, nombre: "Chupa Chups", precio: 100, stock: 30, dueno: "Florencia", cat: "dulces", img: "🍭" },
  { id: 4, nombre: "frutillaYA", precio: 200, stock: 25, dueno: "Florencia", cat: "dulces", img: "🍓" },
  { id: 5, nombre: "super 8", precio: 500, stock: 20, dueno: "Fernando", cat: "chocolates", img: "🍫" },
  { id: 6, nombre: "chubi", precio: 500, stock: 20, dueno: "Florencia", cat: "chocolates", img: "🌈" },
  { id: 7, nombre: "grosos", precio: 100, stock: 40, dueno: "Florencia", cat: "dulces", img: "🫧" },
  { id: 8, nombre: "helados en bolsa", precio: 100, stock: 50, dueno: "Florencia", cat: "helados", variantes: [{ nombre: "Frutilla", img: "🍓", stock: 15 }, { nombre: "Crema", img: "🍦", stock: 15 }, { nombre: "Piña", img: "🍍", stock: 20 }, { nombre: "Chocolate", img: "🍫", stock: 10 }], img: "🍦" },
  { id: 9, nombre: "loly choc", precio: 200, stock: 25, dueno: "Fernando", cat: "chocolates", img: "🍫" },
  { id: 10, nombre: "nuttino", precio: 200, stock: 25, dueno: "Fernando", cat: "chocolates", img: "🥜" }
];
let productos = JSON.parse(localStorage.getItem("superRataProdsFinal")) || productosIniciales;
let ventas = JSON.parse(localStorage.getItem("superRataVentas")) || [];
let reservas = JSON.parse(localStorage.getItem("superRataReservas")) || [];
let bannerGuardado = localStorage.getItem("superRataBanner") || "";
let firebaseUrl = localStorage.getItem("superRataFirebase") || "https://firebaseio.com";
let mpUrl = localStorage.getItem("superRataMP") || "";
let catActual = "todos", carrito = [], varianteSeleccionada = null, prodEditandoOpId = null, ultimoUrlWsp = "";

function verificarHorario() {
  const h = new Date().getHours(), b = document.getElementById("estado-tienda");
  if (h >= 22 || h < 10) { b.innerText = "🟢 Abierto ahora (hasta las 10am)"; b.className = "estado-badge abierto"; }
  else { b.innerText = "🔴 Cerrado (abrimos a las 10pm)"; b.className = "estado-badge cerrado"; }
}
function guardarProds() {
  localStorage.setItem("superRataProdsFinal", JSON.stringify(productos));
  if (firebaseUrl) {
    fetch(firebaseUrl + "/productos.json", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(productos)
    }).then(function(r) {
      if (!r.ok) alert("⚠️ Firebase bloqueó el guardado. Ve a Firebase -> Realtime Database -> Reglas y pon .read: true y .write: true");
    });
  }
  renderizarTodo();
}
function guardarMP() { mpUrl = document.getElementById("in-mp-url").value.trim(); localStorage.setItem("superRataMP", mpUrl); alert("Link de pago guardado"); }
function guardarFirebase() { const u = document.getElementById("in-firebase-url").value.trim().replace(/\/$/, ""); firebaseUrl = u; localStorage.setItem("superRataFirebase", u); if (u) { guardarProds(); alert("Nube conectada"); } else alert("Nube desconectada"); }
function cargarDesdeNube() {
  if (mpUrl && document.getElementById("in-mp-url")) document.getElementById("in-mp-url").value = mpUrl;
  if (!firebaseUrl) return;
  if (document.getElementById("in-firebase-url")) document.getElementById("in-firebase-url").value = firebaseUrl;
  fetch(firebaseUrl + "/productos.json?t=" + Date.now())
    .then(function(r) { return r.json(); })
    .then(function(d) {
      if (d && Array.isArray(d)) {
        productos = d;
        localStorage.setItem("superRataProdsFinal", JSON.stringify(productos));
        renderizarTodo();
      }
    });
}
 {   if (mpUrl && document.getElementById("in-mp-url")) document.getElementById("in-mp-url").value = mpUrl;   if (!firebaseUrl) return;   if (document.getElementById("in-firebase-url")) document.getElementById("in-firebase-url").value = firebaseUrl;   fetch(firebaseUrl + "/productos.json?t=" + Date.now())     .then(function(r) { return r.json(); })     .then(function(d) {       if (d && Array.isArray(d)) {         productos = d;         localStorage.setItem("superRataProdsFinal", JSON.stringify(productos));         renderizarTodo();       }     }); } {   if (mpUrl && document.getElementById("in-mp-url")) document.getElementById("in-mp-url").value = mpUrl;   if (!firebaseUrl) return;   if (document.getElementById("in-firebase-url")) document.getElementById("in-firebase-url").value = firebaseUrl;   fetch(firebaseUrl + "/productos.json?t=" + Date.now())     .then(function(r) { return r.json(); })     .then(function(d) {       if (d && Array.isArray(d)) {         productos = d;         localStorage.setItem("superRataProdsFinal", JSON.stringify(productos));         renderizarTodo();       }     }); } { if (mpUrl && document.getElementById("in-mp-url")) document.getElementById("in-mp-url").value = mpUrl; if (!firebaseUrl) return; if (document.getElementById("in-firebase-url")) document.getElementById("in-firebase-url").value = firebaseUrl; fetch(firebaseUrl + "/productos.json").then(function(r){ return r.json(); }).then(function(d){ if (d && Array.isArray(d)) { productos = d; localStorage.setItem("superRataProdsFinal", JSON.stringify(productos)); renderizarTodo(); } }); }
function aplicarBanner() { const h = document.getElementById("hero-banner"), p = document.getElementById("hero-personaje-default"); if (bannerGuardado) { h.style.backgroundImage = "url('" + bannerGuardado + "')"; p.style.display = "none"; } else { h.style.backgroundImage = "linear-gradient(135deg, #2b2d42 0%, #8d0801 60%, #bf0603 100%)"; p.style.display = "block"; } }
function guardarBannerUrl() { const u = document.getElementById("in-banner-url").value.trim(); if (u) { bannerGuardado = u; localStorage.setItem("superRataBanner", u); aplicarBanner(); alert("Banner actualizado"); } }
function comprimirImagen(file, cb) { const r = new FileReader(); r.onload = function(e) { const img = new Image(); img.onload = function() { const c = document.createElement("canvas"); const max = 450; let w = img.width, h = img.height; if (w > max) { h = Math.round(h * max / w); w = max; } c.width = w; c.height = h; c.getContext("2d").drawImage(img, 0, 0, w, h); cb(c.toDataURL("image/jpeg", 0.75)); }; img.src = e.target.result; }; r.readAsDataURL(file); }
function subirBannerLocal(input) { if (input.files && input.files[0]) { comprimirImagen(input.files[0], function(dataUrl) { bannerGuardado = dataUrl; localStorage.setItem("superRataBanner", bannerGuardado); aplicarBanner(); alert("Banner subido"); }); } }
function restaurarBanner() { bannerGuardado = ""; localStorage.removeItem("superRataBanner"); aplicarBanner(); }
function cargarDatosCliente() { const d = JSON.parse(localStorage.getItem("superRataCliente")); if (d) { document.getElementById("in-nombre").value = d.nombre || ""; document.getElementById("in-direccion").value = d.direccion || ""; document.getElementById("in-ciudad").value = d.ciudad || "Villarrica"; document.getElementById("in-email").value = d.email || ""; document.getElementById("in-telefono").value = d.telefono || ""; } }
function filtrarCat(c, btn) { catActual = c; document.querySelectorAll(".btn-cat").forEach(function(b) { b.classList.remove("activo"); }); btn.classList.add("activo"); renderizarCatalogo(); }
function obtenerStockTotal(p) { return (p.variantes && p.variantes.length > 0) ? p.variantes.reduce(function(s, v) { return s + (v.stock !== undefined ? v.stock : 10); }, 0) : (p.stock !== undefined ? p.stock : 10); }
function renderizarCatalogo() {
  const cat = document.getElementById("catalogo"); cat.innerHTML = "";
  const txt = (document.getElementById("in-buscar") ? document.getElementById("in-buscar").value : "").toLowerCase();
  productos.filter(function(p) { return (catActual === "todos" || p.cat === catActual) && p.nombre.toLowerCase().indexOf(txt) !== -1; }).forEach(function(p) {
    const st = obtenerStockTotal(p), v = (p.img.indexOf("http") === 0 || p.img.indexOf("data:image") === 0) ? '<img src="' + p.img + '">' : p.img;
    const badge = st > 0 ? '<span class="tag-stock">Disponibles: ' + st + '</span>' : '<span class="tag-stock tag-agotado">Agotado</span>';
    cat.innerHTML += '<div class="card' + (st <= 0 ? ' agotado' : '') + '" onclick="verDetalleProducto(' + p.id + ')"><div class="card-img-box">' + v + '</div><h3>' + p.nombre + '</h3><div class="precio">' + p.precio.toLocaleString("es-CL") + ' CLP</div>' + badge + '</div>';
  });
}
function verDetalleProducto(id) {
  const p = productos.find(function(x) { return x.id === id; });
  if (p.variantes && p.variantes.length > 0 && typeof p.variantes[0] === "string") p.variantes = p.variantes.map(function(s) { return { nombre: s, img: p.img, stock: 10 }; });
  varianteSeleccionada = (p.variantes && p.variantes.length > 0) ? p.variantes[0] : null;
  const st = varianteSeleccionada ? (varianteSeleccionada.stock !== undefined ? varianteSeleccionada.stock : 10) : (p.stock !== undefined ? p.stock : 10);
  const imgIni = varianteSeleccionada ? varianteSeleccionada.img : p.img;
  const v = (imgIni.indexOf("http") === 0 || imgIni.indexOf("data:image") === 0) ? '<img src="' + imgIni + '">' : imgIni;
  const btn = st > 0 ? '<button id="btn-add-detalle" class="btn-durazno" onclick="agregarDesdeDetalle(' + p.id + ')">🛍️ Añadir a la cesta</button>' : '<button id="btn-add-detalle" class="btn-durazno" disabled>Producto Agotado</button>';
  let selHtml = "";
  if (p.variantes && p.variantes.length > 0) {
    const cards = p.variantes.map(function(op, idx) {
      const mini = (op.img.indexOf("http") === 0 || op.img.indexOf("data:image") === 0) ? '<img src="' + op.img + '">' : op.img;
      const stOp = op.stock !== undefined ? op.stock : 10;
      return '<div class="var-card' + (idx === 0 ? ' activa' : '') + '" data-prod="' + p.id + '" data-idx="' + idx + '" onclick="seleccionarTarjetaVariante(this)"><div class="var-card-img">' + mini + '</div><div style="font-size:0.8rem;">' + op.nombre + '</div><div style="font-size:0.7rem;color:#666;">(' + stOp + ' disp.)</div></div>';
    }).join("");
    selHtml = '<div style="margin-top:1.2rem;padding-top:1rem;border-top:1px solid #eee;"><label style="display:block;font-size:0.9rem;color:#555;"><strong>Elige opción / sabor:</strong></label><div class="var-grid">' + cards + '</div></div>';
  }
  document.getElementById("contenedor-detalle").innerHTML = '<div class="detalle-img" id="detalle-img-principal">' + v + '</div><div class="detalle-info"><h1>' + p.nombre + '</h1><div class="detalle-precio">' + p.precio.toLocaleString("es-CL") + ' CLP</div><p style="color:#666;" id="detalle-stock-txt">Stock disponible: <strong>' + st + ' unidades</strong></p>' + btn + selHtml + '</div>';
  irAVista("detalle");
}
function seleccionarTarjetaVariante(el) {
  const prodId = Number(el.getAttribute("data-prod")), idx = Number(el.getAttribute("data-idx"));
  const p = productos.find(function(x) { return x.id === prodId; });
  if (!p || !p.variantes[idx]) return;
  varianteSeleccionada = p.variantes[idx];
  document.querySelectorAll(".var-card").forEach(function(c) { c.classList.remove("activa"); });
  el.classList.add("activa");
  const im = varianteSeleccionada.img;
  document.getElementById("detalle-img-principal").innerHTML = (im.indexOf("http") === 0 || im.indexOf("data:image") === 0) ? '<img src="' + im + '">' : im;
  const st = varianteSeleccionada.stock !== undefined ? varianteSeleccionada.stock : 10;
  document.getElementById("detalle-stock-txt").innerHTML = 'Stock disponible: <strong>' + st + ' unidades</strong>';
  const btn = document.getElementById("btn-add-detalle");
  if (st > 0) { btn.disabled = false; btn.innerText = "🛍️ Añadir a la cesta"; } else { btn.disabled = true; btn.innerText = "Opción Agotada"; }
}
function agregarDesdeDetalle(id) {
  const p = productos.find(function(x) { return x.id === id; });
  const nomVar = varianteSeleccionada ? varianteSeleccionada.nombre : null;
  const st = varianteSeleccionada ? (varianteSeleccionada.stock !== undefined ? varianteSeleccionada.stock : 10) : (p.stock !== undefined ? p.stock : 10);
  const nomFinal = nomVar ? p.nombre + " (" + nomVar + ")" : p.nombre;
  const imgFinal = varianteSeleccionada ? varianteSeleccionada.img : p.img;
  const ex = carrito.find(function(x) { return x.nombre === nomFinal; });
  if ((ex ? ex.cantidad : 0) >= st) return alert("No hay más stock disponible de esta opción.");
  if (ex) ex.cantidad++; else carrito.push({ id: p.id, varNombre: nomVar, dueno: p.dueno || "Fernando", nombre: nomFinal, precio: p.precio, img: imgFinal, cantidad: 1 });
  actualizarContadorCesta(); irAVista("cesta");
}
function actualizarContadorCesta() { document.getElementById("contador-cesta").innerText = carrito.reduce(function(s, i) { return s + i.cantidad; }, 0); }
function toggleReserva(mostrar) { document.getElementById("caja-fecha-reserva").classList.toggle("oculto", !mostrar); }
function cambiarDuenoProducto(id, nuevoDueno) { productos.find(function(x) { return x.id === id; }).dueno = nuevoDueno; guardarProds(); }
function renderizarTodo() {
  renderizarCatalogo();
  const t = document.getElementById("tabla-productos-admin"); t.innerHTML = "";
  productos.forEach(function(p) {
    const st = obtenerStockTotal(p), m = (p.img.indexOf("http") === 0 || p.img.indexOf("data:image") === 0) ? '<img src="' + p.img + '" style="width:40px;height:40px;object-fit:cover;">' : p.img;
    const tieneVars = (p.variantes && p.variantes.length > 0);
    const listaVars = (p.variantes || []).map(function(v) { return typeof v === "string" ? v : v.nombre + " (" + (v.stock !== undefined ? v.stock : 10) + ")"; });
    const varsTxt = listaVars.length ? '<br><small style="color:#aaa;">Opciones: ' + listaVars.join(", ") + '</small>' : "";
    const btnStock = tieneVars ? '' : '<button class="btn-mini" style="background:#06d6a0;color:#000;" onclick="editarStock(' + p.id + ')">📦 Stock</button>';
    const dActual = p.dueno || "Fernando";
    const selDueno = '<select style="background:#141312;color:#fff;border:1px solid #444;padding:0.3rem;border-radius:4px;" onchange="cambiarDuenoProducto(' + p.id + ', this.value)"><option value="Fernando"' + (dActual === "Fernando" ? " selected" : "") + '>👦 Fernando</option><option value="Florencia"' + (dActual === "Florencia" ? " selected" : "") + '>👧 Florencia</option></select>';
    t.innerHTML += '<tr><td>' + m + '</td><td><strong>' + p.nombre + '</strong>' + varsTxt + '</td><td>' + selDueno + '</td><td>' + (p.cat || 'dulces') + '</td><td>' + p.precio.toLocaleString("es-CL") + ' CLP</td><td><strong>' + st + '</strong></td><td>' + btnStock + '<button class="btn-mini" style="background:#b5179e;color:#fff;" onclick="editarVariantes(' + p.id + ')">🎨 Opciones / Stock</button><label class="btn-mini" style="background:#0096c7;color:#fff;cursor:pointer;display:inline-block;">📁 Foto<input type="file" accept="image/*" style="display:none;" onchange="subirFotoProducto(' + p.id + ', this)"></label><button class="btn-mini" style="background:#ffd166;color:#000;" onclick="editarPrecio(' + p.id + ')">✏️ Precio</button><button class="btn-mini" style="background:#ff477e;color:#fff;" onclick="eliminarProducto(' + p.id + ')">🗑️</button></td></tr>';
  });
  const tv = document.getElementById("tabla-ventas"); tv.innerHTML = ""; let totCaja = 0, totFer = 0, totFlo = 0;
  ventas.forEach(function(v) {
    totCaja += v.total; totFer += (v.gananciaFernando || 0); totFlo += (v.gananciaFlorencia || 0);
    const desglose = (v.gananciaFernando || v.gananciaFlorencia) ? '<br><small style="color:#aaa;">👦 Fer: $' + (v.gananciaFernando || 0).toLocaleString("es-CL") + ' | 👧 Flo: $' + (v.gananciaFlorencia || 0).toLocaleString("es-CL") + '</small>' : '';
    tv.innerHTML += '<tr><td>' + v.hora + '</td><td>' + v.cliente + '</td><td>' + v.detalle + desglose + '</td><td><strong>$' + v.total.toLocaleString("es-CL") + '</strong></td></tr>';
  });
  document.getElementById("total-caja-turno").innerText = totCaja.toLocaleString("es-CL") + " CLP";
  if (document.getElementById("caja-fernando")) document.getElementById("caja-fernando").innerText = totFer.toLocaleString("es-CL") + " CLP";
  if (document.getElementById("caja-florencia")) document.getElementById("caja-florencia").innerText = totFlo.toLocaleString("es-CL") + " CLP";
  const tr = document.getElementById("tabla-reservas"); if (tr) { tr.innerHTML = ""; if (reservas.length === 0) tr.innerHTML = '<tr><td colspan="5" style="color:#aaa;">No hay reservas pendientes.</td></tr>'; reservas.forEach(function(r, idx) { tr.innerHTML += '<tr><td><strong>' + r.fecha + ' (' + r.hora + ')</strong></td><td>' + r.cliente + '<br><small>' + r.tel + '</small></td><td>' + r.detalle + '</td><td>$' + r.total.toLocaleString("es-CL") + '</td><td><button class="btn-mini" style="background:#06d6a0;color:#000;" onclick="completarReserva(' + idx + ')">✅ Entregado</button></td></tr>'; }); }
}
function completarReserva(idx) { if (confirm("¿Marcar esta reserva como entregada?")) { reservas.splice(idx, 1); localStorage.setItem("superRataReservas", JSON.stringify(reservas)); renderizarTodo(); } }
function editarVariantes(id) {
  prodEditandoOpId = id; const p = productos.find(function(x) { return x.id === id; });
  if (!p.variantes) p.variantes = [];
  if (p.variantes.length > 0 && typeof p.variantes[0] === "string") p.variantes = p.variantes.map(function(s) { return { nombre: s, img: p.img, stock: 10 }; });
  document.getElementById("titulo-op-prod").innerText = p.nombre;
  document.getElementById("caja-editar-opciones").classList.remove("oculto");
  renderizarListaOpciones();
  document.getElementById("caja-editar-opciones").scrollIntoView({ behavior: "smooth" });
}
function cerrarEditorOpciones() { document.getElementById("caja-editar-opciones").classList.add("oculto"); prodEditandoOpId = null; }
function renderizarListaOpciones() {
  const p = productos.find(function(x) { return x.id === prodEditandoOpId; }), cont = document.getElementById("lista-opciones-edit"); cont.innerHTML = "";
  if (!p.variantes || p.variantes.length === 0) { cont.innerHTML = '<p style="color:#aaa;">Este producto aún no tiene opciones.</p>'; return; }
  p.variantes.forEach(function(op, idx) {
    const stOp = op.stock !== undefined ? op.stock : 10;
    const mini = (op.img.indexOf("http") === 0 || op.img.indexOf("data:image") === 0) ? '<img src="' + op.img + '" style="width:40px;height:40px;object-fit:cover;border-radius:4px;">' : '<span style="font-size:1.5rem;">' + op.img + '</span>';
    cont.innerHTML += '<div style="display:flex;align-items:center;justify-content:space-between;padding:0.6rem;border-bottom:1px solid #333;flex-wrap:wrap;gap:0.5rem;"><div style="display:flex;align-items:center;gap:0.8rem;">' + mini + '<div><strong>' + op.nombre + '</strong><br><small style="color:#06d6a0;">Stock: ' + stOp + ' unidades</small></div></div><div><button class="btn-mini" style="background:#06d6a0;color:#000;" onclick="editarStockOpcion(' + idx + ')">📦 Stock</button><label class="btn-mini" style="background:#0096c7;color:#fff;cursor:pointer;">📁 Foto<input type="file" accept="image/*" style="display:none;" onchange="subirFotoOpcion(' + idx + ', this)"></label><button class="btn-mini" style="background:#ff477e;color:#fff;" onclick="quitarOpcion(' + idx + ')">🗑️</button></div></div>';
  });
}
function editarStockOpcion(idx) { const op = productos.find(function(x) { return x.id === prodEditandoOpId; }).variantes[idx], s = prompt('Stock disponible para "' + op.nombre + '":', op.stock !== undefined ? op.stock : 10); if (s !== null && !isNaN(parseInt(s))) { op.stock = Math.max(0, parseInt(s)); guardarProds(); renderizarListaOpciones(); } }
function subirFotoOpcion(idx, input) { if (input.files && input.files[0]) { comprimirImagen(input.files[0], function(dataUrl) { productos.find(function(x) { return x.id === prodEditandoOpId; }).variantes[idx].img = dataUrl; guardarProds(); renderizarListaOpciones(); }); } }
function quitarOpcion(idx) { productos.find(function(x) { return x.id === prodEditandoOpId; }).variantes.splice(idx, 1); guardarProds(); renderizarListaOpciones(); }
function agregarOpcionProd() {
  const nom = document.getElementById("nueva-op-nombre").value.trim(), stIn = parseInt(document.getElementById("nueva-op-stock").value), fileIn = document.getElementById("nueva-op-file"), p = productos.find(function(x) { return x.id === prodEditandoOpId; });
  if (!nom) return alert("Escribe el nombre de la opción");
  const stVal = isNaN(stIn) ? 10 : Math.max(0, stIn);
  if (fileIn.files && fileIn.files[0]) { comprimirImagen(fileIn.files[0], function(dataUrl) { p.variantes.push({ nombre: nom, img: dataUrl, stock: stVal }); document.getElementById("nueva-op-nombre").value = ""; document.getElementById("nueva-op-stock").value = ""; fileIn.value = ""; guardarProds(); renderizarListaOpciones(); }); }
  else { p.variantes.push({ nombre: nom, img: p.img, stock: stVal }); document.getElementById("nueva-op-nombre").value = ""; document.getElementById("nueva-op-stock").value = ""; guardarProds(); renderizarListaOpciones(); }
}
function reiniciarCaja() { if (confirm("¿Cerrar turno y poner la caja en $0?")) { ventas = []; localStorage.setItem("superRataVentas", "[]"); renderizarTodo(); } }
function subirFotoProducto(id, input) { if (input.files && input.files[0]) { comprimirImagen(input.files[0], function(dataUrl) { productos.find(function(x) { return x.id === id; }).img = dataUrl; guardarProds(); alert("✅ Foto comprimida y guardada en la nube"); }); } }
function renderizarCesta() {
  const tbody = document.getElementById("cuerpo-cesta"); tbody.innerHTML = ""; let totalGeneral = 0;
  if (carrito.length === 0) { tbody.innerHTML = '<tr><td colspan="5" style="text-align:center;padding:2rem;">Tu cesta está vacía.</td></tr>'; document.getElementById("cesta-total-general").innerText = "0 CLP"; return; }
  carrito.forEach(function(item, idx) {
    const sub = item.precio * item.cantidad; totalGeneral += sub;
    const mini = (item.img.indexOf("http") === 0 || item.img.indexOf("data:image") === 0) ? '<img src="' + item.img + '">' : item.img;
    tbody.innerHTML += '<tr><td><div class="cesta-prod-info"><div class="cesta-mini">' + mini + '</div><strong>' + item.nombre + '</strong></div></td><td>' + item.precio.toLocaleString("es-CL") + ' CLP</td><td><div class="qty-control"><button class="btn-qty" onclick="cambiarCantidad(' + idx + ', -1)">-</button><span class="num-qty">' + item.cantidad + '</span><button class="btn-qty" onclick="cambiarCantidad(' + idx + ', 1)">+</button></div></td><td><strong>' + sub.toLocaleString("es-CL") + ' CLP</strong></td><td><button class="btn-quitar-x" onclick="quitarDeCesta(' + idx + ')">✕</button></td></tr>';
  });
  document.getElementById("cesta-total-general").innerText = totalGeneral.toLocaleString("es-CL") + " CLP";
}
function cambiarCantidad(idx, delta) {
  const item = carrito[idx], p = productos.find(function(x) { return x.id === item.id; });
  let st = (p && p.stock !== undefined) ? p.stock : 10;
  if (item.varNombre && p && p.variantes) { const vObj = p.variantes.find(function(v) { return v.nombre === item.varNombre; }); if (vObj && vObj.stock !== undefined) st = vObj.stock; }
  if (delta > 0 && item.cantidad >= st) return alert("Solo quedan " + st + " unidades de esta opción.");
  item.cantidad += delta; if (item.cantidad <= 0) carrito.splice(idx, 1); actualizarContadorCesta(); renderizarCesta();
}
function quitarDeCesta(idx) { carrito.splice(idx, 1); actualizarContadorCesta(); renderizarCesta(); }
function abrirAdminConClave() { const c = prompt("Contraseña de administrador:"); if (c === "3593") irAVista("admin"); else if (c !== null) alert("Contraseña incorrecta"); }
function editarStock(id) { const p = productos.find(function(x) { return x.id === id; }), s = prompt('Stock para "' + p.nombre + '":', p.stock !== undefined ? p.stock : 10); if (s !== null && !isNaN(parseInt(s))) { p.stock = Math.max(0, parseInt(s)); guardarProds(); } }
function agregarNuevoProducto() { const n = document.getElementById("nuevo-nombre").value.trim(), pr = parseInt(document.getElementById("nuevo-precio").value), st = parseInt(document.getElementById("nuevo-stock").value), due = document.getElementById("nuevo-dueno").value, cat = document.getElementById("nuevo-cat").value, i = document.getElementById("nuevo-icono").value.trim() || "🍬"; if (!n || isNaN(pr)) return alert("Completa nombre y precio"); productos.push({ id: Date.now(), nombre: n, precio: pr, stock: isNaN(st) ? 10 : Math.max(0, st), dueno: due, cat: cat, img: i }); guardarProds(); }
function editarPrecio(id) { const p = productos.find(function(x) { return x.id === id; }), n = prompt('Nuevo precio para "' + p.nombre + '":', p.precio); if (n && !isNaN(parseInt(n))) { p.precio = parseInt(n); guardarProds(); } }
function eliminarProducto(id) { if (confirm("¿Quitar producto?")) { productos = productos.filter(function(x) { return x.id !== id; }); guardarProds(); } }
function irAVista(vista, paso) {
  if (!paso) paso = 1; if (vista === "checkout" && carrito.length === 0) return alert("Tu cesta está vacía");
  ["inicio", "productos", "detalle", "cesta", "admin", "checkout", "mp", "gracias"].forEach(function(v) { document.getElementById("vista-" + v).classList.add("oculto"); const nav = document.getElementById("nav-" + v); if (nav) nav.classList.remove("activo-link"); });
  const navA = document.getElementById("nav-" + vista); if (navA) navA.classList.add("activo-link");
  document.getElementById("barra-pasos").style.display = (vista === "checkout") ? "block" : "none";
  document.getElementById("vista-" + vista).classList.remove("oculto"); window.scrollTo(0, 0);
  if (vista === "cesta") renderizarCesta(); if (vista === "checkout") irAPaso(paso);
}
function irAPaso(num) {
  if (num > 1) {
    const nom = document.getElementById("in-nombre").value.trim(), dir = document.getElementById("in-direccion").value.trim(), ciu = document.getElementById("in-ciudad").value.trim(), em = document.getElementById("in-email").value.trim(), tel = document.getElementById("in-telefono").value.trim();
    if (!nom || !dir || !em || !tel) return alert("Completa todos los campos");
    localStorage.setItem("superRataCliente", JSON.stringify({ nombre: nom, direccion: dir, ciudad: ciu, email: em, telefono: tel }));
  }
  for (let i = 1; i <= 4; i++) { document.getElementById("paso-" + i).classList.add("oculto"); document.getElementById("p-" + i).classList.remove("activo"); }
  document.getElementById("paso-" + num).classList.remove("oculto"); document.getElementById("p-" + num).classList.add("activo");
  if (num === 4) {
    document.getElementById("rev-datos").innerHTML = document.getElementById("in-nombre").value + "<br>" + document.getElementById("in-direccion").value + ", " + document.getElementById("in-ciudad").value + "<br>" + document.getElementById("in-email").value + "<br>" + document.getElementById("in-telefono").value;
    const envVal = document.querySelector('input[name="envio"]:checked').value, fRes = document.getElementById("in-res-fecha").value, hRes = document.getElementById("in-res-hora").value;
    document.getElementById("rev-envio").innerText = (envVal === "Reserva programada") ? "Reserva para el " + fRes + " a las " + hRes + " hrs" : envVal;
    document.getElementById("rev-pago").innerText = document.querySelector('input[name="pago"]:checked').value;
  }
  const lista = document.getElementById("lista-resumen"); lista.innerHTML = ""; let sub = 0;
  carrito.forEach(function(i) { const t = i.precio * i.cantidad; sub += t; lista.innerHTML += '<div class="item-resumen"><span>' + i.nombre + ' (' + i.cantidad + 'x)</span><strong>' + t.toLocaleString("es-CL") + ' CLP</strong></div>'; });
  document.getElementById("res-total").innerText = sub.toLocaleString("es-CL") + " CLP";
}
function confirmarPedido() {
  if (!document.getElementById("chk-terminos").checked) return alert("Acepta los Términos y Condiciones");
  const envTipo = document.querySelector('input[name="envio"]:checked').value, fRes = document.getElementById("in-res-fecha").value, hRes = document.getElementById("in-res-hora").value, esReserva = (envTipo === "Reserva programada");
  if (esReserva && (!fRes || !hRes)) return alert("Elige la fecha y hora de tu reserva en el paso de Envío.");
  let txt = "", res = [], tot = 0, ganFer = 0, ganFlo = 0;
  carrito.forEach(function(i) {
    const s = i.precio * i.cantidad; tot += s;
    const p = productos.find(function(x) { return x.id === i.id; });
    const d = (p && p.dueno) ? p.dueno : (i.dueno || "Fernando");
    if (d === "Florencia") ganFlo += s; else ganFer += s;
    txt += "• " + i.cantidad + "x " + i.nombre + " ($" + s.toLocaleString("es-CL") + ")\n";
    res.push(i.cantidad + "x " + i.nombre);
    if (p) {
      if (i.varNombre && p.variantes) { const vObj = p.variantes.find(function(v) { return v.nombre === i.varNombre; }); if (vObj && vObj.stock !== undefined) vObj.stock = Math.max(0, vObj.stock - i.cantidad); }
      else if (p.stock !== undefined) p.stock = Math.max(0, p.stock - i.cantidad);
    }
  });
  const nom = document.getElementById("in-nombre").value, pagoSel = document.querySelector('input[name="pago"]:checked').value;
  if (esReserva) { reservas.push({ fecha: fRes, hora: hRes, cliente: nom, tel: document.getElementById("in-telefono").value, detalle: res.join(", "), total: tot }); localStorage.setItem("superRataReservas", JSON.stringify(reservas)); }
  ventas.unshift({ hora: new Date().toLocaleTimeString("es-CL", {hour:"2-digit", minute:"2-digit"}), cliente: nom, detalle: res.join(", "), total: tot, gananciaFernando: ganFer, gananciaFlorencia: ganFlo });
  localStorage.setItem("superRataVentas", JSON.stringify(ventas)); guardarProds();
  const tituloWsp = esReserva ? "🗓️ RESERVA PROGRAMADA (" + fRes + " - " + hRes + " hrs) - SUPER RATA" : "PEDIDO SUPER RATA";
  const msg = tituloWsp + "\nCliente: " + nom + "\nTel: " + document.getElementById("in-telefono").value + "\nGmail: " + document.getElementById("in-email").value + "\nDir: " + document.getElementById("in-direccion").value + ", " + document.getElementById("in-ciudad").value + "\nEnvio: " + envTipo + "\nPago: " + pagoSel + "\n\n" + txt + "\nTOTAL: $" + tot.toLocaleString("es-CL") + " CLP";
  ultimoUrlWsp = "https://" + "wa.me/" + "56966663593" + "?text=" + encodeURIComponent(msg);
  document.getElementById("btn-wsp-directo").href = ultimoUrlWsp;
  const htmlResumen = "<strong>Cliente:</strong> " + nom + "<br><strong>Entrega:</strong> " + (esReserva ? "Reserva " + fRes + " " + hRes + " hrs" : envTipo) + "<br><strong>Método de pago:</strong> " + pagoSel + "<br><br><strong>Productos:</strong><br>" + res.join("<br>") + "<br><br><strong>Total: $" + tot.toLocaleString("es-CL") + " CLP</strong>";
  document.getElementById("resumen-final-gracias").innerHTML = htmlResumen;
  if (pagoSel.indexOf("Transferencia") !== -1 || pagoSel.indexOf("Mercado Pago") !== -1) {
    document.getElementById("mp-monto-box").innerText = "$" + tot.toLocaleString("es-CL") + " CLP";
    document.getElementById("mp-detalle-box").innerHTML = htmlResumen;
    const btnMp = document.getElementById("btn-abrir-mp-paso");
    if (mpUrl && mpUrl.indexOf("http") === 0) { btnMp.href = mpUrl; btnMp.innerText = "💳 Pagar $" + tot.toLocaleString("es-CL") + " CLP en Línea"; btnMp.classList.remove("oculto"); }
    else { btnMp.classList.add("oculto"); }
    irAVista("mp");
  } else { irAVista("gracias"); window.location.href = ultimoUrlWsp; }
}
function finalizarPagoMp() { irAVista("gracias"); window.location.href = ultimoUrlWsp; }
function reiniciarTienda() { carrito = []; actualizarContadorCesta(); irAVista("inicio"); }
document.getElementById("link-wsp-flotante").href = "https://" + "wa.me/" + "56966663593";
verificarHorario(); aplicarBanner(); cargarDatosCliente(); renderizarTodo(); cargarDesdeNube();
