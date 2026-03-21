// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBwX__yMODpf-O82kk_SzE8CoIFfdYK1NI",
  authDomain: "blood-bank-managment-sys-ca650.firebaseapp.com",
  projectId: "blood-bank-managment-sys-ca650",
  storageBucket: "blood-bank-managment-sys-ca650.firebasestorage.app",
  messagingSenderId: "975490082460",
  appId: "1:975490082460:web:5634fb9fd682dc8c1cef59",
  measurementId: "G-260GQ9KRXM"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
