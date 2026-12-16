// Personaliza este archivo para adaptar la demo a una pastelería real.
const BUSINESS = {
  name: "Maison Miel",
  tagline: "Pastelería artesanal",
  city: "Monterrey, N.L.",
  whatsapp: "", // Número real con código de país y sin signos, p. ej. "528112345678". Vacío = el pedido no se puede enviar.
  currency: "MXN",
  timeZone: "America/Mexico_City",
  leadDays: 2, // Días de anticipación mínima para pedir
  hours: { 0: ["10:00", "15:00"], 1: ["09:00", "19:00"], 2: ["09:00", "19:00"], 3: ["09:00", "19:00"], 4: ["09:00", "19:00"], 5: ["09:00", "19:00"], 6: ["09:00", "17:00"] },
  heroImage: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=1600&q=80",
  customImage: "https://images.unsplash.com/photo-1550617931-e17a7b70dce2?auto=format&fit=crop&w=1200&q=80",
  faq: [
    { title: "¿Con cuánta anticipación pido?", text: "Con 48 horas. Para bodas o pasteles de varios pisos, escríbenos con más tiempo." },
    { title: "¿Tienen entrega a domicilio?", text: "Ejemplo: recogida en el obrador y envío local con costo. Confirmar con el negocio." },
    { title: "¿Cómo se paga?", text: "Ejemplo: anticipo del 50% al confirmar y el resto al recoger. Confirmar con el negocio." },
    { title: "¿Puedo cambiar el sabor?", text: "Sí. Cuéntanos qué se te antoja y te decimos qué combina." }
  ],
  // Imágenes de ejemplo de Unsplash: sustituir por fotos propias (assets/images/) antes de vender.
  products: [
    {id:"fresa",name:"Fresas & crema",category:"frutales",tag:"Favorito",description:"Bizcocho de vainilla, crema ligera y fresas frescas.",price:580,image:"https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=900&q=80"},
    {id:"chocolate",name:"Chocolate intenso",category:"clasicos",tag:"Clásico",description:"Chocolate oscuro, ganache sedosa y cacao.",price:620,image:"https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=900&q=80"},
    {id:"limon",name:"Limón & merengue",category:"frutales",tag:"De temporada",description:"Crema de limón, merengue tostado y base crujiente.",price:540,image:"https://images.unsplash.com/photo-1519915028121-7d3463d20b13?auto=format&fit=crop&w=900&q=80"},
    {id:"zanahoria",name:"Carrot cake",category:"clasicos",tag:"De la casa",description:"Especias suaves, nuez y frosting de queso crema.",price:560,image:"https://images.unsplash.com/photo-1621303837174-89787a7d4729?auto=format&fit=crop&w=900&q=80"},
    {id:"pistache",name:"Pistache & frambuesa",category:"especiales",tag:"Especial",description:"Pistache tostado, frambuesa y crema de vainilla.",price:720,image:"https://images.unsplash.com/photo-1488477181946-6428a0291777?auto=format&fit=crop&w=900&q=80"},
    {id:"redvelvet",name:"Red velvet",category:"especiales",tag:"Celebración",description:"Bizcocho aterciopelado y betún clásico de queso.",price:650,image:"https://images.unsplash.com/photo-1616541823729-00fe0aec6a56?auto=format&fit=crop&w=900&q=80"}
  ],
  steps: [
    { title: "Elige tus sabores", text: "Bizcochos, rellenos y coberturas preparados para combinarse a tu gusto." },
    { title: "Define el estilo", text: "Minimalista, floral, divertido o elegante. Cuéntanos la inspiración." },
    { title: "Lo hacemos realidad", text: "Revisamos contigo disponibilidad, tamaño y presupuesto antes de confirmar." }
  ],
  values: [
    { title: "Ingredientes reales", text: "Elegimos ingredientes de calidad y evitamos atajos. El sabor siempre va primero." },
    { title: "Hecho a mano", text: "Cada pastel se prepara y decora en nuestro obrador, cuidando cada pequeño detalle." },
    { title: "Para tu momento", text: "Desde un antojo de domingo hasta una celebración que recordarás por años." }
  ]
};
