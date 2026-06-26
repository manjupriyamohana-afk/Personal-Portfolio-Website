// Dark Mode

const btn = document.getElementById("theme-btn");

btn.onclick = () => {
  document.body.classList.toggle("dark");
};

// Typing Animation

const text = "Aspiring Software Engineer";
let i = 0;

function type() {
  if (i < text.length) {
    document.getElementById("typing").innerHTML += text.charAt(i);
    i++;
    setTimeout(type, 100);
  }
}

type();


// Contact Form Validation

document.getElementById("contactForm")
.addEventListener("submit", function (e) {

  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let message = document.getElementById("message").value.trim();

  document.getElementById("nameError").innerHTML = "";
  document.getElementById("emailError").innerHTML = "";
  document.getElementById("messageError").innerHTML = "";

  let valid = true;

  if (name === "") {
    document.getElementById("nameError").innerHTML =
      "Enter your name";
    valid = false;
  }

  if (
    email === "" ||
    !email.includes("@") ||
    !email.includes(".")
  ) {
    document.getElementById("emailError").innerHTML =
      "Enter a valid email";
    valid = false;
  }

  if (message === "") {
    document.getElementById("messageError").innerHTML =
      "Enter your message";
    valid = false;
  }

  if (valid) {
    document.getElementById("success").innerHTML =
      "Message sent successfully!";
    this.reset();
  }
});