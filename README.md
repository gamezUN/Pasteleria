# GMZ Pastelería — Maison Miel

Demo comercial estática para una pastelería artesanal, con el mismo sistema de diseño que GMZ Barber. HTML, CSS y JavaScript sin frameworks ni compilación.

## Ejecutar
Abre `index.html` o usa Live Server.

## Personalización
Todo se edita en `js/config.js`: nombre, ciudad, WhatsApp, horario, días de anticipación, productos, precios, fotos, pasos, valores y preguntas frecuentes. Los colores están en las variables `:root` de `css/styles.css`.

## Funciones
- Inicio con estado «Abierto / Cerrado» según el horario.
- Catálogo filtrable; cada pastel lleva al pedido ya seleccionado.
- Pedido con pastel, tamaño, fecha (respeta los días de anticipación) y detalles, que se envía como mensaje de WhatsApp.
- Barra de navegación inferior para celular. Responsive.

## Antes de usarla con un negocio real
- `whatsapp` está vacío: sin número, el pedido muestra un aviso y no se envía.
- Las fotos son de Unsplash (enlaces externos) y los textos de preguntas frecuentes son ejemplos. Sustituirlos por fotos propias y datos reales.
- No incluye pagos, inventario, panel administrativo, base de datos ni confirmación automática.

Maison Miel es una marca ficticia. Diseño y desarrollo GMZ Digital Solutions.
