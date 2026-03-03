import { auth, db } from "./firebase.js";
import { createUserWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-auth.js";
import { doc, setDoc } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// Get form elements
const signupForm = document.getElementById("signup-form");

signupForm.addEventListener("submit", async (e) => {
    e.preventDefault(); // Prevent form from refreshing

    // Get user input
    const username = document.getElementById("user").value;
    const contactNo = document.getElementById("no").value;
    const email = document.getElementById("signup-email").value;
    const password = document.getElementById("signup-password").value;
    const messageBox = document.getElementById("signup-message");

    try {
        // Register user in Firebase Authentication
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Store additional user data in Firestore
        await setDoc(doc(db, "users", user.uid), {
            username: username,
            contactNo: contactNo,
            email: email,
        });

        messageBox.innerText = "Signup Successful! Redirecting to login...";
        messageBox.className = "message success";
        messageBox.style.display = "block"
        
        
        // Redirect to login page after 2 seconds
        setTimeout(() => {
            window.location.href = "login.html";
        }, 2000);
    } catch (error) {
        console.log("Firebase Error Code:", error.code);
        let errorMessage = "Error: " + error.message;
    
        // Handling specific Firebase errors for signup
        if (error.code === "auth/email-already-in-use") {
            errorMessage = "This email is already registered. Try logging in instead.";
        } else if (error.code === "auth/invalid-email") {
            errorMessage = "Invalid email format. Please enter a valid email.";
        } else if (error.code === "auth/weak-password") {
            errorMessage = "Weak password. Please use at least 6 characters.";
        } else if (error.code === "auth/operation-not-allowed") {
            errorMessage = "Signup is currently disabled. Please contact support.";
        }
    
        messageBox.innerText = errorMessage;
        messageBox.className = "message error";
        messageBox.style.display = "block";
    }
    
});
