// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth/cordova";
import { getDatabase, ref, set } from "firebase/database";

const firebaseConfig = {
    apiKey: "AIzaSyD8ob8P7kmdhQTucu6CHGG7OdPb4-m7OQw",
    authDomain: "app-06-684e6.firebaseapp.com",
    databaseURL: "https://app-06-684e6-default-rtdb.firebaseio.com",
    projectId: "app-06-684e6",
    storageBucket: "app-06-684e6.firebasestorage.app",
    messagingSenderId: "749825590766",
    appId: "1:749825590766:web:eda61c464728fd27e9baff"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getDatabase(app);