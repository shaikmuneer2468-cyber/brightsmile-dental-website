const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
menuToggle.addEventListener("click", () => navMenu.classList.toggle("open"));
navMenu.querySelectorAll("a").forEach(link => link.addEventListener("click", () => navMenu.classList.remove("open")));
document.getElementById("year").textContent = new Date().getFullYear();

// Prevent selection of past appointment dates
const dateInput = document.getElementById("appointmentDate");
const today = new Date();
dateInput.min = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().split("T")[0];

// Demo appointment request: opens the user's email app. Replace with a secure backend/form service for production.
document.getElementById("bookingForm").addEventListener("submit", function (event) {
  event.preventDefault();
  const data = new FormData(this);
  const clinicEmail = "hello@brightsmile.example"; // Replace with your real clinic email
  const subject = encodeURIComponent("Appointment request - " + data.get("name"));
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nPhone: ${data.get("phone")}\nService: ${data.get("service")}\nPreferred date: ${data.get("date") || "Not specified"}\nMessage: ${data.get("message") || "None"}`
  );
  document.getElementById("formMessage").textContent = "Your email app will open with the appointment request. Please send the email to complete the request.";
  window.location.href = `mailto:${clinicEmail}?subject=${subject}&body=${body}`;
});
