 import { db } from "./firebase.js";
 import { collection, getDocs } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// async function displayVegetables() {
//     const vegetableList = document.getElementById("vegetable-list");
//     vegetableList.innerHTML = ""; 

//     const querySnapshot = await getDocs(collection(db, "vegetables"));

//     querySnapshot.forEach((doc) => {
//         const vegetable = doc.data();
//         const listItem = document.createElement("li");
//         listItem.innerHTML = `<strong>${vegetable.name}</strong> (${vegetable.scientific_name})`;
//         listItem.addEventListener("click", () => {
//             window.location.href = `vegetableDetails.html?id=${doc.id}`;
//         });
//         vegetableList.appendChild(listItem);
//     });
// }


// displayVegetables();

async function displayVegetables() {
    const vegetableList = document.getElementById("vegetable-list");
    vegetableList.innerHTML = ""; 

    try {
        const querySnapshot = await getDocs(collection(db, "vegetables"));

        querySnapshot.forEach((doc) => {
            const vegetable = doc.data();
            const listItem = document.createElement("li");

            listItem.setAttribute("data-id", doc.id);
            listItem.setAttribute("data-category", "vegetables");
            listItem.innerHTML = `<strong>${vegetable.name}</strong> (${vegetable.scientific_name})`;

            // Add click event inside the loop
            listItem.addEventListener("click", () => {
                window.location.href = `plantDetails.html?category=vegetables&id=${doc.id}`;
            });

            vegetableList.appendChild(listItem);
        });
    } catch (error) {
        console.error("Error fetching vegetables:", error);
    }
}

document.addEventListener("DOMContentLoaded", () => {
    const homeButton = document.querySelector(".header button");
    
    if (homeButton) {
        homeButton.addEventListener("click", () => {
            window.location.href = "home.html"; // Change this to your actual home page file
        });
    }
});
// Run function when page loads
displayVegetables();


