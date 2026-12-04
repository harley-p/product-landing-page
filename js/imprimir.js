// HU-03: guardar el catálogo como PDF
// ⏩ Adelanto: JavaScript y eventos se ven en el Módulo 2 (C05-C08).

const botonPdf = document.getElementById("boton-pdf");

botonPdf.addEventListener("click", function () {
  // Abre el diálogo de impresión del navegador.
  // Ahí el asesor elige "Guardar como PDF" como destino.
  window.print();
});
