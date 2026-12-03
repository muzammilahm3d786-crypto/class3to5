const contactForm = document.getElementById("contact-form");
contactForm.addEventListener("submit", event => {
  event.preventDefault();
  document.getElementById("contact-feedback").textContent = "Thank you! Your demo message has been prepared. This form is not connected to an inbox yet.";
  contactForm.reset();
});