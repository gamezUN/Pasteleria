const grid=document.querySelector("#product-grid");
const cakeSelect=document.querySelector("#cake-choice");
const money=value=>new Intl.NumberFormat("es-MX",{style:"currency",currency:BUSINESS.currency,maximumFractionDigits:0}).format(value);
function renderProducts(filter="todos"){
 if(!grid||typeof BUSINESS==="undefined")return;
 const products=BUSINESS.products.filter(p=>filter==="todos"||p.category===filter);
 grid.innerHTML=products.map(p=>`<article class="product-card"><div class="product-photo"><img src="${p.image}" alt="${p.name}" loading="lazy"><span class="product-tag">${p.tag}</span></div><div class="product-info"><div><h3>${p.name}</h3><p>${p.description}</p></div><span class="product-price">Desde ${money(p.price)}</span></div></article>`).join("")||'<p class="empty">Pronto agregaremos más opciones.</p>';
}
if(grid)renderProducts();
document.querySelectorAll(".filter").forEach(button=>button.addEventListener("click",()=>{
 document.querySelector(".filter.active")?.classList.remove("active");button.classList.add("active");renderProducts(button.dataset.filter);
}));
if(cakeSelect&&typeof BUSINESS!=="undefined")BUSINESS.products.forEach(p=>cakeSelect.add(new Option(`${p.name} — desde ${money(p.price)}`,p.name)));
const dateInput=document.querySelector("#date-choice");
if(dateInput){const today=new Date();const minDate=new Date();minDate.setDate(minDate.getDate()+2);dateInput.min=today.toISOString().split("T")[0];dateInput.value=minDate.toISOString().split("T")[0];}
const orderForm=document.querySelector("#order-form");
if(orderForm)orderForm.addEventListener("submit",event=>{
 event.preventDefault();
 if(typeof BUSINESS==="undefined"||!BUSINESS.whatsapp||BUSINESS.whatsapp==="528112345678"){alert("Configura el número real de WhatsApp en js/config.js antes de usar esta demo.");return;}
 const cake=cakeSelect?.value,size=document.querySelector("#size-choice").value,date=dateInput?.value,details=document.querySelector("#details").value.trim();
 if(!cake||!date){alert("Selecciona un pastel y una fecha para continuar.");return;}
 const message=`Hola, Maison Miel. Me gustaría pedir información para un pastel.\n\nPastel: ${cake}\nTamaño: ${size}\nFecha deseada: ${date}\nDetalles: ${details||"Por definir"}\n\n¿Me pueden confirmar disponibilidad y precio?`;
 window.open(`https://wa.me/${BUSINESS.whatsapp}?text=${encodeURIComponent(message)}`,"_blank","noopener");
});
const menuButton=document.querySelector(".menu-toggle"),nav=document.querySelector(".nav");
if(menuButton&&nav){menuButton.addEventListener("click",()=>{const open=nav.classList.toggle("open");menuButton.setAttribute("aria-expanded",String(open));});nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{nav.classList.remove("open");menuButton.setAttribute("aria-expanded","false");}));}
