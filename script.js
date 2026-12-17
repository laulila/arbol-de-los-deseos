console.log("El Árbol de los Deseos está conectado ✨");
const botonDeseo = document.getElementById("btn-deseo");

const formulario = document.getElementById("formulario-deseo");
const deseosColgados = document.getElementById("deseos-colgados");
botonDeseo.addEventListener("click", function () {
  formulario.innerHTML = `
    <h2>Dejá tu deseo ✨</h2>

    <input type="text" id="nombre" placeholder="Tu nombre">

    <textarea id="deseo" placeholder="Escribí tu deseo..."></textarea>

    <button id="enviar-deseo">Colgar mi deseo 🌟</button>
  `;
});

formulario.addEventListener("click", function (evento) {
  if (evento.target.id === "enviar-deseo") {
    const nombre = document.getElementById("nombre").value;
    const deseo = document.getElementById("deseo").value;

    if (nombre.trim() === "" || deseo.trim() === "") {
      alert("Completá tu nombre y tu deseo ✨");
      return;
    }

    const tarjeta = document.createElement("p");

tarjeta.innerHTML = `✨ ${nombre}<br>${deseo}`;

const colores = ["#fff1a8", "#ffd6e0", "#d9f2dc", "#d9e8ff", "#f0dcff"];
const formas = [
  { forma: "50%", giro: "0deg" },
  { forma: "50% 50% 0 0", giro: "-8deg" },
  { forma: "12px", giro: "5deg" },
  { forma: "5px 20px 5px 20px", giro: "-5deg" }
];

tarjeta.style.background = colores[Math.floor(Math.random() * colores.length)];
tarjeta.style.borderRadius = formas[Math.floor(Math.random() * formas.length)];

const posiciones = [
  { left: 18, top: 20 },
  { left: 42, top: 15 },
  { left: 67, top: 23 },
  { left: 25, top: 48 },
  { left: 62, top: 50 },
  { left: 40, top: 72 },
  { left: 78, top: 42 },
  { left: 10, top: 62 }
];

const posicion = posiciones[deseosColgados.children.length % posiciones.length];

tarjeta.style.left = posicion.left + "%";
tarjeta.style.top = posicion.top + "%";
tarjeta.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;

deseosColgados.appendChild(tarjeta);
    formulario.innerHTML = "";
  }
});