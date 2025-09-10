// firebase.js
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyCQCUVJP3nG-vMCHEVsVhbzxZP56rdym0s",
  authDomain: "financetracker1222.firebaseapp.com",
  projectId: "financetracker1222",
  storageBucket: "financetracker1222.appspot.com", // ✅ fixed ".app" typo
  messagingSenderId: "244765379871",
  appId: "1:244765379871:web:70faea9f563dc2cf3bb42a",
  measurementId: "G-687K643DSH"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Export Firestore and Auth
export const db = getFirestore(app);
export const auth = getAuth(app);
