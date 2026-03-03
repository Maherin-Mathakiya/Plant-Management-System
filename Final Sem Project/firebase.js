import { initializeApp } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

const firebaseConfig = {
  apiKey: "AIzaSyBWWIwSuS42Qpyr2RTn97I8vqcPtTzk3AI",
  authDomain: "plant-management-system-4d126.firebaseapp.com",
  projectId: "plant-management-system-4d126",
  storageBucket: "plant-management-system-4d126.appspot.com",
  messagingSenderId: "288283997496",
  appId: "1:288283997496:web:99eea0483dd4bf78bdfdcd",
  measurementId: "G-TYGGLP8T9B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { auth, db };
