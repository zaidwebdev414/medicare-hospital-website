
// ==============================
// MEDICARE - JAVASCRIPT
// ==============================


// Mobile Navigation

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");

    menuToggle.textContent =
        navLinks.classList.contains("active") ? "✕" : "☰";
});


// Close Menu After Clicking a Link

const navItems = document.querySelectorAll(".nav-links a");

navItems.forEach((item) => {
    item.addEventListener("click", () => {
        navLinks.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});


// Appointment Enquiry Form

const appointmentForm = document.getElementById("appointmentForm");

appointmentForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("patientName").value.trim();
    const email = document.getElementById("patientEmail").value.trim();
    const department = document.getElementById("patientDepartment").value;

    if (!name || !email || !department) {
        alert("Please fill in all required fields.");
        return;
    }

    alert(
        `Thank you, ${name}!\n\nYour enquiry has been received in this demo.\nDepartment: ${department}\n\nNo actual appointment has been booked.`
    );

    appointmentForm.reset();

});


// Current Year in Footer

const copyright = document.querySelector(".copyright p");

if (copyright) {
    copyright.textContent =
        `© ${new Date().getFullYear()} MediCare. All rights reserved. Portfolio demo project.`;
}
