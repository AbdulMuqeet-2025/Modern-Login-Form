import { checkIfLoggedOut } from "./authgard.js";
import { auth, db, signOut, deleteUser, collection, query, where, getDocs, deleteDoc, doc } from "./config.js";

checkIfLoggedOut();

let logoutBtn = document.getElementById("logout-btn");
let deleteBtn = document.getElementById("delete-btn");

let clearLocalSession = () => {
    localStorage.removeItem("uid");
    window.location.replace("index.html");
};

logoutBtn.addEventListener("click", async () => {
    try {
        await signOut(auth);
        console.log("User successfully signed out.");
        clearLocalSession();
    } catch (error) {
        console.error("Logout Error:", error.message);
        alert("Sign out failed. Please try again.");
    }
});

deleteBtn.addEventListener("click", async () => {
    let confirmAction = confirm("Are you absolutely sure you want to delete your account? This action cannot be undone.");
    
    if (!confirmAction) return;

    try {
        let activeUser = auth.currentUser;

        if (!activeUser) {
            alert("No active session found. Please re-login and try again.");
            return;
        }

        let savedCustomUID = JSON.parse(localStorage.getItem("uid"));

        if (savedCustomUID) {
            let userQuery = query(collection(db, "users"), where("userId", "==", savedCustomUID));
            let querySnapshot = await getDocs(userQuery);

            querySnapshot.forEach(async (document) => {
                await deleteDoc(doc(db, "users", document.id));
                console.log("Firestore document deleted successfully.");
            });
        }

        await deleteUser(activeUser);
        console.log("Firebase Auth user deleted.");

        alert("Your account has been permanently deleted.");
        clearLocalSession();

    } catch (error) {
        console.error("Account Deletion Failure:", error.message);
        
        if (error.code === "auth/requires-recent-login") {
            alert("Security Check: Please log out and log back in, then try deleting your account immediately.");
        } else {
            alert(`Error: ${error.message}`);
        }
    }
});