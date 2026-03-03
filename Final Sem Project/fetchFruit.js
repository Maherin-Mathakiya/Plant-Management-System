
import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// Function to display fruits list
async function displayFruits() {
    const fruitList = document.getElementById("fruit-list");
    fruitList.innerHTML = ""; // Clear existing list

    const querySnapshot = await getDocs(collection(db, "fruits"));

    querySnapshot.forEach((doc) => {
        const fruit = doc.data();
        const listItem = document.createElement("li");

        // Store data attributes for easy access in event listener
        listItem.setAttribute("data-id", doc.id);
        listItem.setAttribute("data-category", "fruits");
        listItem.innerHTML = `<strong>${fruit.name}</strong> (${fruit.scientific_name})`;

        fruitList.appendChild(listItem);
    });
}

// Function to handle clicks on list items
document.getElementById("fruit-list").addEventListener("click", (event) => {
    if (event.target.tagName === "LI") {
        const plantId = event.target.getAttribute("data-id");
        const category = event.target.getAttribute("data-category");
        window.location.href = `plantDetails.html?category=${category}&id=${plantId}`;
    }
});


document.addEventListener("DOMContentLoaded", () => {
    const homeButton = document.querySelector(".header button");
    
    if (homeButton) {
        homeButton.addEventListener("click", () => {
            window.location.href = "home.html"; // Change this to your actual home page file
        });
    }
});
// Run function when the page loads
displayFruits();
