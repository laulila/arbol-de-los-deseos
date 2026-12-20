export function configurarFormulario(botonDeseo, formulario) {

  // Mostrar el formulario
  botonDeseo.addEventListener("click", function () {
    formulario.innerHTML = `
      <h2>Dejá tu deseo ✨</h2>

      <input type="text" id="nombre" placeholder="Tu nombre">

      <textarea id="deseo" maxlength="120" placeholder="Escribí tu deseo..."></textarea>

      <p id="contador-palabras">0 / 120 caracteres</p>

      <button id="enviar-deseo">Colgar mi deseo 🌟</button>
    `;
  });

  // Contar caracteres mientras se escribe
  formulario.addEventListener("input", function (evento) {
    if (evento.target.id === "deseo") {
      const caracteres = evento.target.value.length;

      document.getElementById("contador-palabras").textContent =
        `${caracteres} / 120 caracteres`;
    }
  });

}