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
        messageBox.className = "message success";
        messageBox.style.display = "block"
        
        // Redirect to home.html after 2 seconds
        setTimeout(() => {
            window.location.href = "Home.html";
        }, 2000);
        } catch (error) {
            console.log("Firebase Error Code:", error.code);
            let errorMessage = "Error: " + error.message;
        
            // Handling specific Firebase errors for login
            if (error.code === "auth/invalid-email") {
                errorMessage = "Invalid email format. Please enter a valid email.";
            } else if (error.code === "auth/user-not-found") {
                errorMessage = "No account found with this email. Please sign up first.";
            } else if (error.code === "auth/wrong-password") {
                errorMessage = "Incorrect password. Please try again.";
            } else if (error.code === "auth/too-many-requests") {
                errorMessage = "Too many failed attempts. Please try again later.";
            }
        
            messageBox.innerText = errorMessage;
            messageBox.className = "message error";
            messageBox.style.display = "block";
        }
        
    
});
