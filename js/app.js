/* Presentación y pedido. Todo lo editable vive en js/config.js. */
(function () {
  const B = BUSINESS;
  const page = document.body.dataset.page;
  const $ = (s) => document.querySelector(s);
  const money = (v) => new Intl.NumberFormat("es-MX", { style: "currency", currency: B.currency, maximumFractionDigits: 0 }).format(v);

  function el(tag, attrs, ...kids) {
    const n = document.createElement(tag);
    Object.entries(attrs || {}).forEach(([k, v]) => {
      if (v === false || v == null) return;
      if (k.startsWith("on")) n.addEventListener(k.slice(2), v); else n.setAttribute(k, v === true ? "" : v);
    });
    n.append(...kids.flat().filter((c) => c != null && c !== false));
    return n;
  }
  function icon(path) {
    const ns = "http://www.w3.org/2000/svg", s = document.createElementNS(ns, "svg"), p = document.createElementNS(ns, "path");
    s.setAttribute("viewBox", "0 0 24 24"); s.setAttribute("aria-hidden", "true"); p.setAttribute("d", path); s.append(p); return s;
  }

  // Abierto o cerrado según el horario y la zona horaria del negocio.
  function status() {
    const f = new Intl.DateTimeFormat("en-CA", { timeZone: B.timeZone, weekday: "short", hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).formatToParts(new Date());
    const p = Object.fromEntries(f.map((x) => [x.type, x.value]));
    const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), now = +p.hour * 60 + +p.minute;
    const mins = (t) => +t.slice(0, 2) * 60 + +t.slice(3);
    const names = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
    for (let i = 0; i <= 7; i++) {
      const h = B.hours[(day + i) % 7];
      if (!h || (i === 0 && now >= mins(h[1]))) continue;
      if (i === 0 && now >= mins(h[0])) return { open: true, title: "Abierto ahora", detail: "Cerramos a las " + h[1] };
      return { open: false, title: "Cerrado ahora", detail: "Abrimos " + (i === 0 ? "hoy" : i === 1 ? "mañana" : "el " + names[(day + i) % 7]) + " a las " + h[0] };
    }
    return { open: false, title: "Cerrado", detail: "" };
  }

  function chrome() {
    const s = status();
    const header = $("[data-header]");
    header.className = "site-header";
    header.append(el("div", { class: "wrap site-header__inner" },
      el("a", { class: "brand", href: "index.html" }, el("span", { class: "brand__mark" }, "m."), B.name),
      el("span", { class: "pill" + (s.open ? " is-open" : ""), title: s.detail }, s.open ? "Abierto" : "Cerrado")));
    const tab = (href, label, d, id, main) => el("a", { href, class: "tab" + (main ? " tab--main" : ""), "aria-current": page === id ? "page" : false }, icon(d), el("span", {}, label));
    document.body.append(el("nav", { class: "tabbar", "aria-label": "Principal" },
      tab("index.html", "Inicio", "M3 11l9-8 9 8M5 10v10h14V10", "home"),
      tab("catalogo.html", "Pasteles", "M4 11h16v9H4zM6 11V8a6 6 0 0112 0v3M12 4V2", "catalog"),
      tab("pedido.html", "Pedir", "M4 5h16v11H8l-4 4zM8 9h8M8 12h5", "order", true),
      tab("personalizados.html", "Personaliza", "M12 3l2.5 5.5L20 9l-4 4 1 6-5-3-5 3 1-6-4-4 5.5-.5z", "custom"),
      tab("nosotros.html", "Historia", "M12 21s-8-5-8-11a4.5 4.5 0 018-2.8A4.5 4.5 0 0120 10c0 6-8 11-8 11z", "about")));
    const f = $("[data-footer]");
    f.className = "site-footer";
    f.append(el("div", { class: "wrap site-footer__inner" },
      el("div", {}, el("strong", {}, B.name), el("p", {}, B.tagline + " · " + B.city), el("p", { class: "muted" }, "Sitio de demostración con datos ficticios.")),
      el("a", { href: "pedido.html" }, "Haz tu pedido")),
      el("p", { class: "wrap credit" }, "Diseño y desarrollo ", el("a", { href: "https://gamezun.github.io/Gamez.web/", target: "_blank", rel: "noopener" }, "GMZ Digital Solutions")));
    document.querySelectorAll("[data-business]").forEach((n) => { n.textContent = B[n.dataset.business]; });
    const st = $("[data-status]");
    if (st) { st.classList.toggle("is-open", s.open); st.append(el("strong", {}, s.title), el("span", {}, s.detail)); }
    document.querySelectorAll("[data-hero-image]").forEach((i) => { i.src = B.heroImage; });
    document.querySelectorAll("[data-custom-image]").forEach((i) => { i.src = B.customImage; });
  }

  // Foto con respaldo: si la imagen no carga, se muestra un recuadro con el nombre.
  function photo(src, label) {
    const box = el("div", { class: "photo" });
    const fallback = () => box.replaceChildren(el("span", { class: "photo__empty", role: "img", "aria-label": "Foto pendiente: " + label }, label));
    box.append(el("img", { src, alt: label, loading: "lazy", onerror: fallback }));
    return box;
  }

  const grid = $("#product-grid");
  function products(filter, limit) {
    const list = B.products.filter((p) => filter === "todos" || p.category === filter).slice(0, limit || 99);
    grid.replaceChildren(...(list.length ? list.map((p) => el("article", { class: "product" },
      photo(p.image, p.name), el("span", { class: "product__tag" }, p.tag),
      el("div", { class: "product__info" }, el("h3", {}, p.name), el("p", {}, p.description), el("b", {}, "Desde " + money(p.price)), 
        el("a", { class: "btn btn--small", href: "pedido.html?pastel=" + encodeURIComponent(p.id) }, "Pedir este")))) : [el("p", { class: "empty" }, "Pronto agregaremos más opciones.")]));
  }
  function list(target, items, ordered) {
    const t = $(target); if (!t) return;
    t.append(...items.map((x, i) => el("li", {}, ordered && el("span", { class: "num" }, String(i + 1)), el("h3", {}, x.title), el("p", {}, x.text))));
  }

  function order() {
    const cake = $("#cake-choice"), date = $("#date-choice"), err = $("[data-error]");
    B.products.forEach((p) => cake.add(new Option(p.name + " — desde " + money(p.price), p.name)));
    const wanted = B.products.find((p) => p.id === new URLSearchParams(location.search).get("pastel"));
    if (wanted) cake.value = wanted.name;
    const local = (d) => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
    const min = new Date(); min.setDate(min.getDate() + B.leadDays);
    date.min = date.value = local(min);
    $("[data-lead]").textContent = B.leadDays + " días";
    const show = (m) => { err.textContent = m; err.hidden = !m; };
    $("#order-form").addEventListener("submit", (e) => {
      e.preventDefault();
      if (!cake.value || !date.value) return show("Elige un pastel y una fecha.");
      if (date.value < date.min) return show("Pedimos al menos " + B.leadDays + " días de anticipación. Elige una fecha posterior.");
      if (!/^\d{12,15}$/.test(B.whatsapp)) return show("Falta el número de WhatsApp del negocio. Se configura en js/config.js.");
      const details = $("#details").value.trim();
      const text = "Hola, " + B.name + ". Me gustaría pedir información para un pastel.\n\nPastel: " + cake.value + "\nTamaño: " + $("#size-choice").value + "\nFecha deseada: " + date.value + "\nDetalles: " + (details || "Por definir") + "\n\n¿Me pueden confirmar disponibilidad y precio?";
      show("");
      window.open("https://wa.me/" + B.whatsapp + "?text=" + encodeURIComponent(text), "_blank", "noopener");
    });
  }

  chrome();
  if (page === "home") {
    products("todos", 4);
    list("[data-values]", B.values, true); list("[data-faq]", B.faq);
    $("[data-facts]").append(...[[money(Math.min(...B.products.map((p) => p.price))), "desde"], [B.products.length, "sabores"], [B.leadDays + " días", "de anticipación"], ["A mano", "en pequeños lotes"]].map(([v, l]) => el("li", {}, el("b", {}, String(v)), el("span", {}, l))));
  }
  if (page === "catalog") {
    products("todos");
    document.querySelectorAll(".filter").forEach((b) => b.addEventListener("click", () => {
      document.querySelector(".filter.is-active").classList.remove("is-active"); b.classList.add("is-active"); b.setAttribute("aria-pressed", "true");
      document.querySelectorAll(".filter:not(.is-active)").forEach((o) => o.setAttribute("aria-pressed", "false")); products(b.dataset.filter);
    }));
  }
  if (page === "custom") list("[data-steps]", B.steps, true);
  if (page === "about") list("[data-values]", B.values, true);
  if (page === "order") { order(); list("[data-faq]", B.faq); }
})();
