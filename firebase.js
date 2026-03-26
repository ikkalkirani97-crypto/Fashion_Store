// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // Firestore वापरायचे असेल तर
import { getAuth } from "firebase/auth";           // Auth वापरायचे असेल तर

const firebaseConfig = {
  apiKey: "AIzaSyCjyA8XMWgAv4wHuspj5tqvwEk1r84m5D0",
  authDomain: "fashionstore-95ecc.firebaseapp.com",
  projectId: "fashionstore-95ecc",
  storageBucket: "fashionstore-95ecc.firebasestorage.app",
  messagingSenderId: "373396332314",
  appId: "1:373396332314:web:7683ba376e7f8fc2b9d6a3"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app); // Firestore वापरण्यासाठी
export const auth = getAuth(app);    // Auth वापरण्यासाठी