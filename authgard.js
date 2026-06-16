import { auth, onAuthStateChanged } from "./config.js";

export function checkIfLoggedIn() {
    onAuthStateChanged(auth, (activeUser) => {
        if (activeUser) {
            window.location.replace("dashboard.html");
        }
    });
}

export function checkIfLoggedOut() {
    onAuthStateChanged(auth, (activeUser) => {
        if (!activeUser) {
            window.location.replace("index.html");
        }
    });
}