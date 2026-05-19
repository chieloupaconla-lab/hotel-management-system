
// lib/firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";




const firebaseConfig = {
  apiKey: "AIzaSyDNCfN5h7jyZIwOQj4TIdpxURqawkW1EyU",
  authDomain: "hotelsystem-e0c5d.firebaseapp.com",
  projectId: "hotelsystem-e0c5d",
  storageBucket: "hotelsystem-e0c5d.firebasestorage.app",
  messagingSenderId: "972965804244",
  appId: "1:972965804244:web:e2ee455cda4aaba7bce341"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);