import { auth, db, createUserWithEmailAndPassword, signInWithEmailAndPassword, collection, addDoc } from "./config.js";

let generateCustomUID = () => {
    let timestamp = Date.now();
    let randomDigits = Math.floor(1000 + Math.random() * 9000);
    return `USR-${timestamp}-${randomDigits}`;
};

let mainContainer = document.getElementById('container');
let switchToRegisterBtn = document.getElementById('register');
let switchToLoginBtn = document.getElementById('login');

if (switchToRegisterBtn && switchToLoginBtn) {
    switchToRegisterBtn.addEventListener('click', () => mainContainer.classList.add("active"));
    switchToLoginBtn.addEventListener('click', () => mainContainer.classList.remove("active"));
}

let signupForm = document.querySelector("#register-form");
let signupName = document.querySelector("#name-inp");
let signupEmail = document.querySelector("#email-inp");
let signupPassword = document.querySelector("#password-inp");

let loginForm = document.querySelector("#login-form");
let loginEmail = document.querySelector("#login-email-inp");
let loginPassword = document.querySelector("#login-pass-inp");

let isFormInvalid = (email, password) => {
    return !email.trim() || !password.trim() || password.length < 6;
};

let saveUserToFirestore = async (customId, name, email) => {
    try {
        console.log("Firestore function starting...", { customId, name, email });

        let accountData = {
            userId: customId,
            fullName: name,
            userEmail: email,
            createdAt: new Date().toISOString()
        };

        let usersCollection = collection(db, 'users');
        let docRef = await addDoc(usersCollection, accountData);

        console.log("Document successfully written with ID: ", docRef.id);

        localStorage.setItem('uid', JSON.stringify(customId));
    } catch (dbError) {
        console.error("CRITICAL FIRESTORE ERROR:", dbError.code, dbError.message);
        throw dbError;
    }
};

signupForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    let email = signupEmail.value;
    let password = signupPassword.value;
    let fullName = signupName ? signupName.value : "";

    if (isFormInvalid(email, password)) {
        alert("Please fill all fields. Password must be at least 6 characters long.");
        return;
    }

    try {
        console.log("Signup started...");
        let myOwnUID = generateCustomUID();

        await createUserWithEmailAndPassword(auth, email, password);
        console.log("1. Auth account created!");

        await saveUserToFirestore(myOwnUID, fullName, email);
        console.log("2. Database saved!");

        window.location.replace("./dashboard.html");

    } catch (error) {
        console.error("Registration Failed:", error.message);
        alert(`Signup Error: ${error.message}`);
    }
});

loginForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    let email = loginEmail.value;
    let password = loginPassword.value;

    if (!email.trim() || !password.trim()) {
        alert("Please enter both email and password.");
        return;
    }

    try {
        await signInWithEmailAndPassword(auth, email, password);
        localStorage.setItem('uid', JSON.stringify("Logged-In"));
        window.location.replace('./dashboard.html');
    } catch (error) {
        console.error("Authentication Failed:", error.message);
        alert("Invalid credentials.");
    }
});