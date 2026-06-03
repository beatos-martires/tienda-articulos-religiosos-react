// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCg1AFDh_DOPwX2LNyHVh8h3guL_xKjRRQ",
  authDomain: "tienda-de-articulos-religiosos.firebaseapp.com",
  projectId: "tienda-de-articulos-religiosos",
  storageBucket: "tienda-de-articulos-religiosos.firebasestorage.app",
  messagingSenderId: "846510867735",
  appId: "1:846510867735:web:344a24acc248e5de6c2352"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const db = getFirestore (app);