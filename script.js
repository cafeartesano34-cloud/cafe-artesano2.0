/* =========================================================
   Café Artesano — Interacciones
   Para cambiar productos, precios o imágenes edita MENU.
   Precios en COP.
   ========================================================= */

// "price" puede ser un número o una lista de opciones [["Libra", 38000], ...].
// "pos" ajusta qué parte de la foto se ve en la tarjeta (object-position).
const MENU = {
  "Café": [
    { name: "Café fuerte molido", desc: "Cuerpo intenso, aroma profundo y amargor equilibrado.", price: [["Libra", 38000], ["Media libra", 20000], ["Un cuarto de libra", 12000]], img: "img/about.jpg", pos: "45% 75%" },
    { name: "Café suave molido", desc: "Perfil suave y aromático, con delicadas notas frutales y maduras.", price: [["Libra", 38000], ["Media libra", 20000], ["Un cuarto de libra", 12000]], img: "img/drinks.jpg", pos: "48% 58%" },
    { name: "Café en grano fuerte y suave", desc: "Disponible en tostado fuerte o suave, para elegir el carácter de cada taza.", price: [["Libra", 38000], ["Media libra", 20000]], img: "img/hero.jpg", pos: "20% 80%" },
    { name: "Café orgánico", desc: "100% sin procesos químicos ni sustancias artificiales, de perfil limpio y natural.", price: [["Libra", 55000], ["Media libra", 30000]], img: "img/about.jpg", pos: "50% 40%" },
  ],
  "Helado (malteadas)": [
    { name: "Malteada Café", desc: "Helado de vainilla, café, leche condensada, leche y hielo en una mezcla cremosa.", price: 12000, img: "img/drinks.jpg", pos: "20% 50%" },
    { name: "Malteada de fresa", desc: "Helado de fresa, fresas, leche condensada, leche y hielo; fresca y cremosa.", price: 12000, img: "img/cakes.jpg", pos: "28% 50%" },
    { name: "Malteada de vainilla", desc: "Helado de vainilla, leche, leche condensada y hielo; suave y refrescante.", price: 12000, img: "img/drinks.jpg", pos: "78% 45%" },
    { name: "Malteada de chocolate", desc: "Helado de vainilla, chocolate, leche condensada, leche y hielo; sabor intenso y cremoso.", price: 12000, img: "img/sweets.jpg", pos: "70% 25%" },
  ],
  "Aperitivos": [
    { name: "Vino de café", desc: "Aperitivo artesanal de café, con aroma profundo y un carácter cálido para disfrutar lentamente.", price: 30000, img: "img/interior.jpg", pos: "50% 50%" },
    { name: "Vino de ciruela", desc: "Aperitivo artesanal frutal, suave y con dulzor equilibrado.", price: 25000, img: "img/snacks.jpg", pos: "80% 22%" },
    { name: "Vino de fresa", desc: "Aperitivo artesanal fresco, frutal y delicadamente dulce.", price: 25000, img: "img/cakes.jpg", pos: "80% 45%" },
    { name: "Vino de flor de Jamaica", desc: "Aperitivo artesanal aromático, floral y de color intenso.", price: 25000, img: "img/interior.jpg", pos: "20% 60%" },
    { name: "Vino de coroso", desc: "Aperitivo artesanal frutal, aromático y de sabor particular.", price: 25000, img: "img/interior.jpg", pos: "80% 40%" },
  ],
  "Bebidas": [
    { name: "Capuchino", desc: "Leche cremosa y café, terminado con vainilla o arequipe y un toque de canela.", price: 6000, img: "img/hero.jpg", pos: "68% 40%" },
    { name: "Espresso", desc: "Café preparado en máquina, corto o largo, con aroma concentrado.", price: 3000, img: "img/drinks.jpg", pos: "48% 58%" },
    { name: "Tinto", desc: "Café americano servido caliente, sencillo, aromático y reconfortante.", price: 2000, img: "img/drinks.jpg", pos: "50% 62%" },
    { name: "Frappé", desc: "Nevado de café con leche, hielo, leche condensada, crema chantillí y vainilla.", price: 12000, img: "img/drinks.jpg", pos: "20% 50%" },
    { name: "Mocachino", desc: "Leche, café y chocolate en una combinación cremosa y equilibrada.", price: 7000, img: "img/hero.jpg", pos: "72% 45%" },
    { name: "Chocolate", desc: "Chocolate artesanal con leche y un toque opcional de vainilla o canela.", price: 6000, img: "img/drinks.jpg", pos: "78% 45%" },
    { name: "Jugos naturales de frutas", desc: "Jugos naturales de fruta, preparados con leche o sin leche.", price: [["Con leche", 8000], ["Sin leche", 6000]], img: "img/snacks.jpg", pos: "28% 75%" },
    { name: "Yogur artesanal", desc: "Elaborado con leche entera de ordeño pasteurizada. Variedades: café, fresa, mora, melocotón, natural sin azúcar y natural con azúcar.", price: [["Litro", 14000], ["280 ml", 5000]], img: "img/cakes.jpg", pos: "30% 65%" },
  ],
  "Postres y productos de la casa": [
    { name: "Jalea real", desc: "Jalea real multivitamínica, presentada como producto natural de la casa.", price: 30000, img: "img/sweets.jpg", pos: "35% 80%" },
    { name: "Miel", desc: "Miel de la casa, dulce y aromática, ideal para disfrutar o acompañar.", price: 15000, img: "img/snacks.jpg", pos: "80% 22%" },
    { name: "Polen", desc: "Polen natural, de sabor característico y presentación tradicional.", price: 20000, img: "img/sweets.jpg", pos: "85% 65%" },
    { name: "Propóleo", desc: "Propóleo de la casa, de sabor intenso y uso tradicional.", price: 20000, img: "img/sweets.jpg", pos: "20% 25%" },
    { name: "Oblea básica", desc: "Oblea crujiente con arequipe de café.", price: 3000, img: "img/sweets.jpg", pos: "85% 65%" },
    { name: "Oblea especial", desc: "Oblea con arequipe de café, mermelada y queso.", price: 5000, img: "img/cakes.jpg", pos: "25% 60%" },
    { name: "Arequipe y dulce de leche", desc: "Arequipe de café y dulce de leche cortada, de textura suave y sabor casero muy cafetero.", price: 6000, img: "img/cakes.jpg", pos: "35% 25%" },
  ],
  "Panadería": [
    { name: "Muffin de café y ciruela", desc: "Muffin suave con notas de café y trozos de ciruela, de miga tierna y aromática.", price: 2000, img: "img/bakery.jpg", pos: "70% 85%" },
    { name: "Almojábanas", desc: "Almojábanas colombianas de queso, doradas por fuera y suaves por dentro.", price: 3000, img: "img/bakery.jpg", pos: "80% 82%" },
    { name: "Galletas de ciruela", desc: "Galletas caseras de ciruela campechana, con toque frutal y textura crujiente.", price: 2000, img: "img/sweets.jpg", pos: "20% 25%" },
    { name: "Pudín de ciruela", desc: "Pudín suave de ciruela campechana, de sabor frutal y textura delicada.", price: 5000, img: "img/cakes.jpg", pos: "28% 50%" },
    { name: "Pudín de café", desc: "Pudín aromático de café con uvas pasas, suave, húmedo y de sabor casero.", price: 5000, img: "img/cakes.jpg", pos: "50% 50%" },
    { name: "Mini galletas de café", desc: "Pequeñas galletas horneadas con sabor a café, ideales para acompañar una bebida caliente.", price: 2000, img: "img/sweets.jpg", pos: "35% 80%" },
    { name: "Brownie", desc: "Brownie de chocolate relleno de arequipe de chocolate, intenso, húmedo y cremoso.", price: 5000, img: "img/sweets.jpg", pos: "70% 25%" },
    { name: "Yucaditos", desc: "Palitos de yuca crocantes, dorados y ligeros, perfectos para compartir.", price: 4000, img: "img/bakery.jpg", pos: "78% 85%" },
    { name: "Perlas de yuca y queso", desc: "Perlitas de almidón de yuca con queso, doradas por fuera y suaves en el centro.", price: 5000, img: "img/bakery.jpg", pos: "60% 40%" },
    { name: "Pan de café", desc: "Pan aromático de café con uvas pasas, de miga suave y sabor casero.", price: 5000, img: "img/bakery.jpg", pos: "15% 25%" },
    { name: "Maní", desc: "Maní garrapiñado con sabor a café, crujiente, dulce y aromático.", price: 3000, img: "img/snacks.jpg", pos: "74% 60%" },
  ],
};

/* ---------- Utilidades ---------- */
// Convierte el nombre del producto en un nombre de archivo: "Café orgánico" -> "cafe-organico"
const slug = (t) => t.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
// Las rutas de las fotos están en las etiquetas <img> del bloque <template id="productImages"> de index.html.
const PRODUCT_IMAGES = {};
const imgTpl = document.getElementById("productImages");
if (imgTpl) imgTpl.content.querySelectorAll("img[data-product]").forEach((im) => {
  PRODUCT_IMAGES[im.dataset.product] = { src: im.getAttribute("src"), alt: im.getAttribute("alt") };
});
// Ruta de la foto real de cada producto. Si el archivo aún no existe, se usa la foto provisional (p.img).
const productImg = (p) => {
  const ref = PRODUCT_IMAGES[p.name] || { src: `img/productos/${slug(p.name)}.jpg`, alt: p.name };
  return `<img src="${ref.src}" alt="${ref.alt}" class="producto-img" loading="lazy" data-name="${p.name}" style="object-position:${p.pos};cursor:zoom-in" onerror="this.onerror=null;this.src='${p.img}'">`;
};
const priceHTML = (p) =>
  Array.isArray(p)
    ? `<ul class="price-list">${p.map(([l, v]) => `<li><span>${l}</span><span class="price">${formatCOP(v)}</span></li>`).join("")}</ul>`
    : "";
const formatCOP = (n) =>
  new Intl.NumberFormat("es-CO", { style: "currency", currency: "COP", maximumFractionDigits: 0 }).format(n);

/* ---------- Menú con pestañas ---------- */
const tabsEl = document.getElementById("menuTabs");
const gridEl = document.getElementById("menuGrid");

function renderCategory(cat) {
  gridEl.innerHTML = MENU[cat]
    .map(
      (p, i) => `
      <article class="card" style="animation-delay:${i * 60}ms">
        <div class="card-img">${productImg(p)}</div>
        <div class="card-body">
          <div class="card-top"><h3>${p.name}</h3>${Array.isArray(p.price) ? "" : `<span class="price">${formatCOP(p.price)}</span>`}</div>
          <p>${p.desc}</p>${priceHTML(p.price)}
        </div>
      </article>`
    )
    .join("");
  tabsEl.querySelectorAll(".tab").forEach((t) => t.setAttribute("aria-selected", t.dataset.cat === cat));
}

Object.keys(MENU).forEach((cat, i) => {
  const btn = document.createElement("button");
  btn.className = "tab";
  btn.type = "button";
  btn.role = "tab";
  btn.dataset.cat = cat;
  btn.textContent = cat;
  btn.setAttribute("aria-selected", i === 0);
  btn.addEventListener("click", () => renderCategory(cat));
  tabsEl.appendChild(btn);
});
renderCategory(Object.keys(MENU)[0]);

/* ---------- Productos destacados ---------- */
// Edita esta lista para cambiar los productos destacados (deben existir en MENU).
const FEATURED = [
  { cat: "Café", name: "Café orgánico", badge: "De la casa" },
  { cat: "Bebidas", name: "Capuchino", badge: "Bebida" },
  { cat: "Helado (malteadas)", name: "Malteada Café", badge: "Malteada" },
  { cat: "Panadería", name: "Brownie", badge: "Postre" },
];
const featEl = document.getElementById("featuredGrid");
if (featEl) {
  featEl.innerHTML = FEATURED.map(({ cat, name, badge }) => {
    const p = MENU[cat].find((it) => it.name === name);
    if (!p) return "";
    const price = Array.isArray(p.price)
      ? `Desde ${formatCOP(Math.min(...p.price.map(([, v]) => v)))}`
      : formatCOP(p.price);
    return `
      <figure class="feat reveal">
        ${productImg(p)}
        <span class="badge">${badge}</span>
        <figcaption class="feat-info">
          <h3>${p.name}</h3>
          <span class="price">${price}</span>
        </figcaption>
      </figure>`;
  }).join("");
}

/* ---------- Navegación móvil ---------- */
const toggle = document.getElementById("navToggle");
const menu = document.getElementById("navMenu");
toggle.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  })
);

/* ---------- Header al hacer scroll + enlace activo ---------- */
const header = document.getElementById("header");
const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

const links = document.querySelectorAll(".nav-links a:not(.btn)");
const sectionObs = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting)
        links.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("section[id]").forEach((s) => sectionObs.observe(s));

/* ---------- Aparición suave ---------- */
const revealObs = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        revealObs.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((el) => revealObs.observe(el));

/* ---------- Vista ampliada (lightbox) ---------- */
const lb = document.getElementById("lightbox");
const findProduct = (n) => Object.values(MENU).flat().find((p) => p.name === n);
document.addEventListener("click", (e) => {
  const im = e.target.closest(".producto-img");
  if (!im) return;
  const p = findProduct(im.dataset.name);
  if (!p) return;
  const big = document.getElementById("lbImg");
  big.src = im.currentSrc || im.src; big.alt = im.alt;
  document.getElementById("lbTitle").textContent = p.name;
  document.getElementById("lbDesc").textContent = p.desc;
  document.getElementById("lbPrice").innerHTML = Array.isArray(p.price) ? priceHTML(p.price) : `<span class="price">${formatCOP(p.price)}</span>`;
  lb.hidden = false; document.body.style.overflow = "hidden";
  document.getElementById("lbClose").focus();
});
const closeLb = () => { lb.hidden = true; document.body.style.overflow = ""; };
document.getElementById("lbClose").addEventListener("click", closeLb);
lb.addEventListener("click", (e) => { if (e.target === lb) closeLb(); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !lb.hidden) closeLb(); });

/* ---------- Año del pie de página ---------- */
document.getElementById("year").textContent = new Date().getFullYear();
