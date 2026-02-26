// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD92T_r2YaC59yyRPBDYtMt8pMtUpby5as",
  authDomain: "rr-construction-billing.firebaseapp.com",
  projectId: "rr-construction-billing",
  storageBucket: "rr-construction-billing.firebasestorage.app",
  messagingSenderId: "432644465882",
  appId: "1:432644465882:web:7556eb72cbc85762c0f1e3",
  measurementId: "G-XVS03G60GE"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);