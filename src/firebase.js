// src/pages/src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyAqDHHorxLZvtsppgLCgCuBJLCFrJ950bA",
  authDomain: "sialpro-482ce.firebaseapp.com",
  projectId: "sialpro-482ce",
  storageBucket: "sialpro-482ce.appspot.com",
  messagingSenderId: "627956552709",
  appId: "1:627956552709:web:6842b912221181986e386c",
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
