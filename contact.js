// Initialize EmailJS
emailjs.init({
  publicKey: "RDUbpnvTKUQr9FTgY",
});

// Contact Form
document
  .getElementById("contactForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Get Values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const message = document.getElementById("message").value.trim();

    // ===========================
    // Empty Validation
    // ===========================

    if (name === "" || email === "" || message === "") {
      alert("Please fill all the fields.");
      return;
    }

    // ===========================
    // Name Validation
    // ===========================

    const nameRegex = /^[A-Za-z ]{3,30}$/;

    if (!nameRegex.test(name)) {
      alert("Enter a valid name.");
      return;
    }

    // ===========================
    // Email Validation
    // ===========================

    const emailRegex =
      /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.com$/;

    if (!emailRegex.test(email)) {
      alert("Please enter a valid Gmail address ending with .com");
      return;
    }

    // ===========================
    // Message Validation
    // ===========================

    if (message.length < 10) {
      alert("Message should contain at least 10 characters.");
      return;
    }

    // ===========================
    // Email Parameters
    // ===========================

    const params = {
      name: name,
      email: email,
      message: message,
    };

    // ===========================
    // Send Email
    // ===========================

    emailjs
      .send(
        "kiruba-emailjs",
        "template_himcc98",
        params
      )
      .then(function () {
        alert("✅ Message Sent Successfully!");

        document.getElementById("contactForm").reset();
      })
      .catch(function (error) {
        console.error(error);

        alert("❌ Failed to Send.\n" + (error.text || error.message));
      });
  });