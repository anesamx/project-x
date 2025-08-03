// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBDRuIsT0csTxOEAlfM2bduTRDR_wSAR-4",
  authDomain: "project-a-9d372.firebaseapp.com",
  projectId: "project-a-9d372",
  storageBucket: "project-a-9d372.firebasestorage.app",
  messagingSenderId: "546952515074",
  appId: "1:546952515074:web:b936daae31a2f50093211b",
  measurementId: "G-MLE9KC4Q3N"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export { app };