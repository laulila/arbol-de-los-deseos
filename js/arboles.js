import { db } from "./firebase.js";

import {
  collection,
  addDoc,
  serverTimestamp,
} from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

export function configurarArboles(botonCrearArbol) {
  const formularioArbol = document.getElementById("formulario-arbol");

  botonCrearArbol.addEventListener("click", () => {
    formularioArbol.innerHTML = `
      <h2>Creá tu propio árbol ✨</h2>

      <input
        type="text"
        id="nombre-arbol"
        placeholder="Ejemplo: Mis amigas"
        maxlength="60"
      >

      <button id="confirmar-arbol">Crear árbol</button>
    `;

    const botonConfirmar = document.getElementById("confirmar-arbol");

    botonConfirmar.addEventListener("click", async () => {
      const nombre = document.getElementById("nombre-arbol").value.trim();

      if (nombre === "") {
        alert("Escribí un nombre para tu árbol ✨");
        return;
      }

      try {
        const nuevoArbol = await addDoc(collection(db, "arboles"), {
          nombre: nombre,
          fechaCreacion: serverTimestamp(),
        });
        const enlace = `${window.location.origin}/?arbol=${nuevoArbol.id}`;

        formularioArbol.innerHTML = `
  <h2>¡Tu árbol está creado! ✨</h2>
  <p>Compartí este enlace con tus amigas:</p>
  <input type="text" value="${enlace}" readonly>
  <button id="copiar-enlace">Copiar enlace</button>
`;

        document
          .getElementById("copiar-enlace")
          .addEventListener("click", async () => {
            await navigator.clipboard.writeText(enlace);
            alert("¡Enlace copiado! Ya podés compartirlo ✨");
          });
      } catch (error) {
        console.error("Error al crear el árbol:", error);
        alert("No pudimos crear tu árbol. Intentá nuevamente ✨");
      }
    });
  });
}
