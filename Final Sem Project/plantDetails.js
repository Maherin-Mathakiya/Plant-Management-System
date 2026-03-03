import { db } from "./firebase.js";
import { doc, getDoc } from "https://www.gstatic.com/firebasejs/11.5.0/firebase-firestore.js";

// Get plant name from URL query parameters
const urlParams = new URLSearchParams(window.location.search);
const category = urlParams.get("category");
const plantId = urlParams.get("id");

async function loadPlantDetails() {
    if (!plantId || !category) return;

    const plantRef = doc(db, category, plantId);
    const plantSnap = await getDoc(plantRef);

    if (plantSnap.exists()) {
        const plantData = plantSnap.data();
        document.getElementById("plant-image").src = plantData.image;
        document.getElementById("plant-name").innerText = plantData.name;
        document.getElementById("scientific-name").innerText = plantData.scientific_name;

        const stagesContainer = document.getElementById("growth-stages");
        plantData.growth_stages.forEach(stage => {
            const stageElement = document.createElement("div");
            stageElement.classList.add("growth-stage");
            stageElement.innerHTML = `<h3>${stage.stage_name}</h3><p>${stage.description}</p><strong>Care Tip:</strong> ${stage.care_tips}`;
            stagesContainer.appendChild(stageElement);
        });
    } else {
        console.log("No plant data found.");
    }
}

// Load plant details when page loads
loadPlantDetails();
