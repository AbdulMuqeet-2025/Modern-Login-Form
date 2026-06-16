import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-app.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-analytics.js";
import { signInWithEmailAndPassword,deleteUser, signOut, getAuth, onAuthStateChanged, createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-auth.js";
import { query, where, onSnapshot, deleteDoc, doc, setDoc, getFirestore, addDoc, collection, getDocs } from "https://www.gstatic.com/firebasejs/12.12.1/firebase-firestore.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries


const firebaseConfig = {
    apiKey: "AIzaSyCCp6EAQJwNBy2OQ5fce5gqhxePiRAGXY0",
    authDomain: "register-form-64125.firebaseapp.com",
    projectId: "register-form-64125",
    storageBucket: "register-form-64125.firebasestorage.app",
    messagingSenderId: "751842382493",
    appId: "1:751842382493:web:be2d1950ba529b20007a74",
    measurementId: "G-S3TBGLX1B2"
};



// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);

// Initialize Cloud Firestore and get a reference to the service
const db = getFirestore(app);
// Initialize Firebase Authentication and get a reference to the service
const auth = getAuth(app);

export { auth,deleteUser, signInWithEmailAndPassword, signOut, getAuth, onAuthStateChanged, createUserWithEmailAndPassword, onSnapshot, doc, setDoc, db, addDoc, collection, getDocs, deleteDoc, where, query };