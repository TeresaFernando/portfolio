
// Fade-in animation setup
document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".fade-in").forEach(el => {
        el.classList.add("visible");
    });
});
// contact
const form = document.getElementById("contactForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

  if (name === "" || email === "" || message === "") {
    alert("All fields are required.");
    return;
  }

  if (!email.match(emailPattern)) {
    alert("Invalid email format.");
    return;
  }

  // Hide form and show success message
  form.style.display = "none";
  const successMsg = document.createElement("p");
  successMsg.textContent = "Thank you! Your message has been sent.";
  successMsg.style.color = "#5aab6aff";
  successMsg.style.fontWeight = "bold";
  document.querySelector(".contact-section").appendChild(successMsg);
});



