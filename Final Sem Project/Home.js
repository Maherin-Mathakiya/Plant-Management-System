// Profile dropdown menu
function toggleMenu() {
    const menu = document.getElementById("user-menu");

    menu.style.display =
        menu.style.display === "block" ? "none" : "block";
}

// Close profile menu when clicking outside
document.addEventListener("click", function (event) {
    const menu = document.getElementById("user-menu");
    const user = document.getElementById("user");

    if (!menu.contains(event.target) && !user.contains(event.target)) {
        menu.style.display = "none";
    }
});

// Camera button functionality
const cameraButton = document.querySelector(".camera-btn");

const cameraInput = document.createElement("input");
cameraInput.type = "file";
cameraInput.accept = "image/*";
cameraInput.setAttribute("capture", "environment");
cameraInput.style.display = "none";

document.body.appendChild(cameraInput);

cameraButton.addEventListener("click", function () {
    cameraInput.click();
});

cameraInput.addEventListener("change", function () {
    if (cameraInput.files.length > 0) {
        alert("Image selected successfully!");
    }
});
