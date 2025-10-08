// src/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyC9RJFW6asMs8VfFyd3bTg7aSgxnkFSnc0",
  authDomain: "album-cande.firebaseapp.com",
  projectId: "album-cande",
  storageBucket: "album-cande.firebasestorage.app",
  messagingSenderId: "1096673271355",
  appId: "1:1096673271355:web:34da63891d9bd81339061e"
};

// Inicializa Firebase
const app = initializeApp(firebaseConfig);

// Exporta Firestore
export const db = getFirestore(app);
