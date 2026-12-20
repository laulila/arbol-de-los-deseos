
export function configurarDeseos(formulario, deseosColgados) {

  // Enviar y colgar el deseo
  formulario.addEventListener("click", function (evento) {
    if (evento.target.id === "enviar-deseo") {

      const nombre = document.getElementById("nombre").value;
      const deseo = document.getElementById("deseo").value;

      if (nombre.trim() === "" || deseo.trim() === "") {
        alert("Completá tu nombre y tu deseo ✨");
        return;
      }

      if (deseo.length > 120) {
        alert("Tu deseo puede tener un máximo de 120 caracteres ✨");
        return;
      }

      const tarjeta = document.createElement("p");

      const adornos = ["💗", "⭐", "💛", "🌟", "💜"];
      const adorno = adornos[Math.floor(Math.random() * adornos.length)];

      const simbolo = document.createElement("span");
      simbolo.textContent = adorno;

      const nombreElemento = document.createElement("span");
      nombreElemento.textContent = nombre;

      const deseoElemento = document.createElement("span");
      deseoElemento.textContent = deseo;

      tarjeta.append(simbolo, nombreElemento, deseoElemento);

      const colores = [
        "#fff1a8",
        "#ffd6e0",
        "#d9f2dc",
        "#d9e8ff",
        "#f0dcff"
      ];

      const formas = [
        { forma: "50%", giro: "0deg" },
        { forma: "50% 50% 0 0", giro: "-8deg" },
        { forma: "12px", giro: "5deg" },
        { forma: "5px 20px 5px 20px", giro: "-5deg" }
      ];

      tarjeta.style.background =
        colores[Math.floor(Math.random() * colores.length)];

      const tamanos = [65, 75, 85, 95];
      const tamano = tamanos[Math.floor(Math.random() * tamanos.length)];

      tarjeta.style.width = tamano + "px";
      tarjeta.style.animationDuration = (2 + Math.random() * 3) + "s";
      tarjeta.style.animationDelay = (Math.random() * 2) + "s";

      const formaElegida = formas[Math.floor(Math.random() * formas.length)];

      tarjeta.style.borderRadius = formaElegida.forma;
      tarjeta.style.transform = `rotate(${formaElegida.giro})`;

      const posiciones = [
        { left: 18, top: 20 },
        { left: 42, top: 15 },
        { left: 67, top: 23 },
        { left: 25, top: 48 },
        { left: 62, top: 50 },
        { left: 40, top: 72 },
        { left: 78, top: 42 },
        { left: 10, top: 62 },
        { left: 32, top: 30 },
        { left: 55, top: 32 },
        { left: 80, top: 65 },
        { left: 15, top: 38 },
        { left: 48, top: 58 },
        { left: 70, top: 75 },
        { left: 35, top: 82 },
        { left: 85, top: 25 }
      ];

      let posicion = posiciones.find((posicion) => {
        return !Array.from(deseosColgados.children).some((deseo) => {
          return deseo.dataset.posicion === `${posicion.left}-${posicion.top}`;
        });
      });

      if (!posicion) {
        alert("¡El árbol está lleno! Pronto podrás colgar más deseos ✨");
        return;
      }

      tarjeta.style.left = posicion.left + "%";
      tarjeta.style.top = posicion.top + "%";
      tarjeta.dataset.posicion = `${posicion.left}-${posicion.top}`;

      deseosColgados.appendChild(tarjeta);
      formulario.innerHTML = "";
    }
  });

}
