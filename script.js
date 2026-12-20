import { configurarFormulario } from "./js/formulario.js";
import { configurarDeseos } from "./js/deseos.js";
const botonDeseo = document.getElementById("btn-deseo");
const formulario = document.getElementById("formulario-deseo");
const deseosColgados = document.getElementById("deseos-colgados");
configurarFormulario(botonDeseo, formulario);
configurarDeseos(formulario, deseosColgados);

