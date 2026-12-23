import { configurarFormulario } from "./js/formulario.js";
import { configurarDeseos } from "./js/deseos.js";
const parametros = new URLSearchParams(window.location.search);
const idArbol = parametros.get("arbol");
console.log("ID del árbol:", idArbol);
console.log("Árbol seleccionado:", idArbol);
const botonDeseo = document.getElementById("btn-deseo");
const formulario = document.getElementById("formulario-deseo");
const deseosColgados = document.getElementById("deseos-colgados");
configurarFormulario(botonDeseo, formulario);
configurarDeseos(formulario, deseosColgados);

