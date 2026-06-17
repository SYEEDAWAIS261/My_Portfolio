import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getFunctions, httpsCallable } from "firebase/functions";

const firebaseConfig = {
    apiKey: "AIzaSyBcoVB24U-Tu2j5N4Py9tezs7VLP2rN5PQ",
    authDomain: "myportfolio-fa03f.firebaseapp.com",
    projectId: "myportfolio-fa03f",
    storageBucket: "myportfolio-fa03f.appspot.com",
    messagingSenderId: "605539104318",
    appId: "1:605539104318:web:b06ce1be8e24392d05436f"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const functions = getFunctions(app); // Add this

export default app;
