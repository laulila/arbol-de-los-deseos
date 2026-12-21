
import { initializeApp } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/13.5.1/firebase-firestore.js";

// Datos de conexión de nuestro proyecto
const firebaseConfig = {
  apiKey: "AIzaSyDHub_O2raRfFpB3TRdsFmXFp1DsK4oeFk",
  authDomain: "arbol-de-los-deseos-18ca9.firebaseapp.com",
  projectId: "arbol-de-los-deseos-18ca9",
  storageBucket: "arbol-de-los-deseos-18ca9.firebasestorage.app",
  messagingSenderId: "510921483682",
  appId: "1:510921483682:web:cb8b7064542c323154fefb"
};

// Inicializamos Firebase
const app = initializeApp(firebaseConfig);

// Conectamos Firestore
export const db = getFirestore(app);
