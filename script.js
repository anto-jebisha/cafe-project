const form = document.getElementById("contactForm");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = {
    name: form.name.value,
    email: form.email.value,
    message: form.message.value,
  };

  try {
    const res = await fetch("/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    if (res.ok) {
      alert("Your form has been submitted!");
      form.reset(); 
    } else {
      alert("Error sending message. Please try again.");
    }
  } catch (err) {
    alert("Server error. Please try again later.");
  }
});
