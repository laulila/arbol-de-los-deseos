
import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

export function configurarArboles(botonCrearArbol) {
  const formularioArbol = document.getElementById("formulario-arbol");

  botonCrearArbol.addEventListener("click", () => {
    // Creamos el título
    const titulo = document.createElement("h2");
    titulo.textContent = "Creá tu propio árbol ✨";

    // Creamos el campo para escribir el nombre
    const inputNombre = document.createElement("input");
    inputNombre.type = "text";
    inputNombre.id = "nombre-arbol";
    inputNombre.placeholder = "Ejemplo: Mis amigas";
    inputNombre.maxLength = 60;

    // Creamos el botón
    const botonConfirmar = document.createElement("button");
    botonConfirmar.type = "button";
    botonConfirmar.textContent = "Crear árbol";

    // Mostramos los elementos en pantalla
    formularioArbol.replaceChildren(
      titulo,
      inputNombre,
      botonConfirmar
    );

    botonConfirmar.addEventListener("click", async () => {
      const nombre = inputNombre.value.trim();

      if (nombre === "") {
        alert("Escribí un nombre para tu árbol ✨");
        return;
      }

      try {
        botonConfirmar.disabled = true;

        const nuevoArbol = await addDoc(collection(db, "arboles"), {
          nombre: nombre,
          fechaCreacion: serverTimestamp(),
        });

        const enlace = `${window.location.origin}/?arbol=${nuevoArbol.id}`;

        // Creamos el mensaje de confirmación
        const tituloFinal = document.createElement("h2");
        tituloFinal.textContent = "¡Tu árbol está creado! ✨";

        const mensaje = document.createElement("p");
        mensaje.textContent = "Compartí este enlace con tus amigas:";

        // Creamos el campo con el enlace
        const inputEnlace = document.createElement("input");
        inputEnlace.type = "text";
        inputEnlace.value = enlace;
        inputEnlace.readOnly = true;

        // Creamos el botón para copiar
        const botonCopiar = document.createElement("button");
        botonCopiar.type = "button";
        botonCopiar.textContent = "Copiar enlace";

        formularioArbol.replaceChildren(
          tituloFinal,
          mensaje,
          inputEnlace,
          botonCopiar
        );

        botonCopiar.addEventListener("click", async () => {
          try {
            await navigator.clipboard.writeText(enlace);
            alert("¡Enlace copiado! Ya podés compartirlo ✨");
          } catch (error) {
            console.error("Error al copiar el enlace:", error);
            alert("No pudimos copiar el enlace. Podés seleccionarlo y copiarlo manualmente.");
          }
        });

      } catch (error) {
        console.error("Error al crear el árbol:", error);
        alert("No pudimos crear tu árbol. Intentá nuevamente ✨");
        botonConfirmar.disabled = false;
      }
    });
  });
}
