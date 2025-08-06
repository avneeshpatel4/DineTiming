
// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDaiBDnM3f-nBE7sJTZQo4KE-mJpEyd-lw",
  authDomain: "dining-7d235.firebaseapp.com",
  projectId: "dining-7d235",
  storageBucket: "dining-7d235.firebasestorage.app",
  messagingSenderId: "319407790711",
  appId: "1:319407790711:web:7b2f5e85789298c8bdc472",
  measurementId: "G-G2F4QKBC8Y"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

