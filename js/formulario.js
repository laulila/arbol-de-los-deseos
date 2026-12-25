
export function configurarFormulario(botonDeseo, formulario) {

  // Mostrar el formulario
  botonDeseo.addEventListener("click", function () {

    const titulo = document.createElement("h2");
    titulo.textContent = "Dejá tu deseo ✨";

    const inputNombre = document.createElement("input");
    inputNombre.type = "text";
    inputNombre.id = "nombre";
    inputNombre.placeholder = "Tu nombre";

    const textareaDeseo = document.createElement("textarea");
    textareaDeseo.id = "deseo";
    textareaDeseo.maxLength = 80;
    textareaDeseo.placeholder = "Escribí tu deseo...";

    const contador = document.createElement("p");
    contador.id = "contador-palabras";
    contador.textContent = "0 / 80 caracteres";

    const botonEnviar = document.createElement("button");
    botonEnviar.type = "button";
    botonEnviar.id = "enviar-deseo";
    botonEnviar.textContent = "Colgar mi deseo 🌟";

    formulario.replaceChildren(
      titulo,
      inputNombre,
      textareaDeseo,
      contador,
      botonEnviar
    );
  });

  // Contar caracteres mientras se escribe
  formulario.addEventListener("input", function (evento) {
    if (evento.target.id === "deseo") {
      const caracteres = evento.target.value.length;

      document.getElementById("contador-palabras").textContent =
        `${caracteres} / 80 caracteres`;
    }
  });

}
