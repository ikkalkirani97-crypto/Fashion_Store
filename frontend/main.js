ECHO is on.
import { initializeApp } from "firebase/app";
import { getFirestore, collection, addDoc } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCjyA8XMWgAv4wHuspj5tqvwEk1r84m5D0",
  authDomain: "fashionstore-95ecc.firebaseapp.com",
  projectId: "fashionstore-95ecc",
  storageBucket: "fashionstore-95ecc.firebasestorage.app",
  messagingSenderId: "373396332314",
  appId: "1:373396332314:web:7683ba376e7f8fc2b9d6a3"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// Example: Firestore मध्ये user add करणे
async function addUser() {
  try {
    const docRef = await addDoc(collection(db, "users"), {
      name: "Saurabh",
      age: 25
    });
    console.log("User added with ID:", docRef.id);
  } catch (e) {
    console.error("Error adding user:", e);
  }
}

addUser();