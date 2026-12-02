// Logro 1: alternar modo claro / oscuro
// ⏩ Adelanto: JavaScript y eventos se ven en M2 (C05-C08).

const botonTema = document.getElementById("boton-tema");

botonTema.addEventListener("click", function () {
  // toggle agrega la clase si no está y la quita si está; devuelve true si quedó puesta
  const estaOscuro = document.body.classList.toggle("oscuro");

  // Accesibilidad: el lector de pantalla anuncia si el botón está activado
  botonTema.setAttribute("aria-pressed", estaOscuro);
  botonTema.textContent = estaOscuro ? "Modo claro" : "Modo oscuro";
});
