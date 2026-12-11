const openModelButton = document.getElementById("open-modal");
const closeModelButton = document.getElementById("close-modal");
const overlayModel = document.querySelector(".overlay");
const form = document.getElementById("modal-form");

openModelButton.addEventListener("click", () => {
    overlayModel.classList.add("active");
})

closeModelButton.addEventListener("click", () => {
    overlayModel.classList.remove("active");
})

overlayModel.addEventListener("click", (event) => {
    if (event.target === overlayModel) {
        overlayModel.classList.remove("active");
    }
})

overlayModel.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        overlayModel.classList.remove("active");
    }
})

form.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Form submitted successfully!");
    form.reset();
    overlayModel.classList.remove("active");
})