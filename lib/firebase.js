import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";

// Your Firebase config
const firebaseConfig = {
  apiKey: "AIzaSyBM3IiJCTCi4T4ahmumV3JtqlAcfN3iyj4",
  authDomain: "zustand-b534e.firebaseapp.com",
  projectId: "zustand-b534e",
  storageBucket: "zustand-b534e.firebasestorage.app",
  messagingSenderId: "970712778448",
  appId: "1:970712778448:web:eee76ecd2dca8a2b9240d5",
  measurementId: "G-FHB06DVR2P",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Auth
export const auth = getAuth(app);
