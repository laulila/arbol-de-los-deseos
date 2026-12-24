import { configurarFormulario } from "./js/formulario.js";
import { configurarDeseos } from "./js/deseos.js";
import { configurarArboles } from "./js/arboles.js";
const parametros = new URLSearchParams(window.location.search);
const idArbol = parametros.get("arbol");

const botonDeseo = document.getElementById("btn-deseo");
const formulario = document.getElementById("formulario-deseo");
const deseosColgados = document.getElementById("deseos-colgados");
const botonCrearArbol = document.getElementById("btn-crear-arbol");
configurarArboles(botonCrearArbol);
if (idArbol) {
  configurarFormulario(botonDeseo, formulario);
  configurarDeseos(formulario, deseosColgados);
} else {
  document.querySelector(".contenido-principal").style.display = "none";
}
