import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDkwqKfK5Rcfgdl3P4-z93ez7SaJQi9GkA",
  authDomain: "filipinoemigrantsdb-2f715.firebaseapp.com",
  projectId: "filipinoemigrantsdb-2f715",
  storageBucket: "filipinoemigrantsdb-2f715.firebasestorage.app",
  messagingSenderId: "737736382897",
  appId: "1:737736382897:web:b5454d3244ea039aa9c590"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);