import { auth } from "./firebase.js";
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";

// Get form elements
const loginForm = document.getElementById("login-form");

loginForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent form from refreshing

    // Get user input
    const email = document.getElementById("login-email").value;
    const password = document.getElementById("login-password").value;
    const messageBox = document.getElementById("login-message");

    try {
        // Authenticate user with Firebase
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        messageBox.innerText = "Login Successful! Redirecting to home...";
        
        // Redirect to home.html after 2 seconds
        setTimeout(() => {
            window.location.href = "home.html";
        }, 2000);
    } catch (error) {
        messageBox.innerText = "Error: " + error.message;
    }
});
