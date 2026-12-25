import { db } from "./firebase.js";
import { collection, getDocs } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// async function displayFlowers() {
//     const flowerList = document.getElementById("flower-list");
//     flowerList.innerHTML = ""; 

//     const querySnapshot = await getDocs(collection(db, "flowers"));

//     querySnapshot.forEach((doc) => {
//         const flower = doc.data();
//         const listItem = document.createElement("li");
//         listItem.innerHTML = `<strong>${flower.name}</strong> (${flower.scientific_name})`;
//         listItem.addEventListener("click", () => {
//             window.location.href = `flowerDetails.html?id=${doc.id}`;
//         });
//         flowerList.appendChild(listItem);
//     });
// }


// displayFlowers();


async function displayFlowers() {
    const flowerList = document.getElementById("flower-list");
    flowerList.innerHTML = ""; 

    const querySnapshot = await getDocs(collection(db, "flowers"));

    querySnapshot.forEach((doc) => {
        const flower = doc.data();
        const listItem = document.createElement("li");

        listItem.setAttribute("data-id", doc.id);
        listItem.setAttribute("data-category", "flowers");
        listItem.innerHTML = `<strong>${flower.name}</strong> (${flower.scientific_name})`;

        flowerList.appendChild(listItem);
    });
}

// Click event for flower list
document.getElementById("flower-list").addEventListener("click", (event) => {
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
            window.location.href = "Home.html"; // Change this to your actual home page file
        });
    }
});
// Run function when page loads
displayFlowers();



