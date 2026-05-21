// lib/firebase.js

import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyCG6rYfQ5c1rhbrEnJo6UKXOfCCy9kjGyw",
  authDomain: "hotel-management-system-5c0e1.firebaseapp.com",
  projectId: "hotel-management-system-5c0e1",
  storageBucket: "hotel-management-system-5c0e1.firebasestorage.app",
  messagingSenderId: "256035050354",
  appId: "1:256035050354:web:4cf0b9905c9f68a8c103eb",
  measurementId: "G-PRRTK94X1Z"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);