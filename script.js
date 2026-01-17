  (function() {
    emailjs.init("EFvoGk1stzZRcXq8x"); 
  })();

  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");

  form.addEventListener("submit", function(event) {
    event.preventDefault();
    status.innerHTML = "Sending...";

    emailjs.sendForm("service_n531d44", "template_4teseoe", this)
      .then(() => {
        status.style.color = "#00ff88";
        status.innerHTML = "✅ Message Sent Successfully!";
        form.reset();
      }, (err) => {
        console.log(err);
        status.style.color = "#ff5555";
        status.innerHTML = "❌ Failed to send. Please try again.";
      });
  });