
// ---- VARIABLES ----
let menuOpen = false;

const nav        = document.getElementById("nav");
const hamburger  = document.getElementById("hamburger");
const mobileMenu = document.getElementById("mobileMenu");
const formStatus = document.getElementById("formStatus");
const contactForm = document.getElementById("contactForm");

// Array of nav links (used in loop below)
const mobileLinks = ["about", "skills", "projects", "contact"];


// ---- NAV: add background when user scrolls down ----
function handleScroll() {
  if (window.scrollY > 60) {
    nav.className = "nav scrolled";
  } else {
    nav.className = "nav";
  }
}

window.onscroll = handleScroll;


// ---- HAMBURGER MENU ----
function openMenu() {
  menuOpen = true;
  hamburger.className = "nav__hamburger open";
  mobileMenu.className = "mobile-menu open";
}

function closeMenu() {
  menuOpen = false;
  hamburger.className = "nav__hamburger";
  mobileMenu.className = "mobile-menu";
}

function toggleMenu() {
  if (menuOpen) {
    closeMenu();
  } else {
    openMenu();
  }
}

hamburger.onclick = toggleMenu;

// Close menu when any mobile link is clicked (using a loop)
for (let i = 0; i < mobileLinks.length; i++) {
  let id = mobileLinks[i];
  let linkEl = document.getElementById("mlink-" + id);
  if (linkEl) {
    linkEl.onclick = closeMenu;
  }
}


// ---- TYPEWRITER EFFECT ----
// Array of job titles to cycle through
const titles = ["Frontend Developer", "UI Engineer", "React Specialist", "Web Craftsman"];

let titleIndex = 0;
let charIndex  = 0;
let deleting   = false;

const typedEl = document.getElementById("typedText");

function typeWriter() {
  let current = titles[titleIndex];

  if (deleting) {
    charIndex = charIndex - 1;
    typedEl.textContent = current.substring(0, charIndex);
  } else {
    charIndex = charIndex + 1;
    typedEl.textContent = current.substring(0, charIndex);
  }

  let speed = 100;

  if (deleting) {
    speed = 60;
  }

  if (!deleting && charIndex === current.length) {
    deleting = true;
    speed = 1800;
  }

  if (deleting && charIndex === 0) {
    deleting = false;
    titleIndex = titleIndex + 1;

    if (titleIndex >= titles.length) {
      titleIndex = 0;
    }

    speed = 400;
  }

  setTimeout(typeWriter, speed);
}

// Start typewriter after 1 second
setTimeout(typeWriter, 1000);


// ---- CONTACT FORM ----

// Object to store form data
let formData = {
  name: "",
  email: "",
  message: ""
};

function showStatus(msg, type) {
  formStatus.textContent = msg;
  formStatus.className = "form__status " + type;
}

function checkEmail(email) {
  if (email.indexOf("@") === -1) {
    return false;
  }
  if (email.indexOf(".") === -1) {
    return false;
  }
  return true;
}

function handleFormSubmit(event) {
  event.preventDefault();

  // Store values in object
  formData.name    = document.getElementById("name").value;
  formData.email   = document.getElementById("email").value;
  formData.message = document.getElementById("message").value;

  // Conditions to validate fields
  if (formData.name === "") {
    showStatus("Please enter your name.", "error");
    return;
  }

  if (formData.email === "") {
    showStatus("Please enter your email.", "error");
    return;
  }

  if (!checkEmail(formData.email)) {
    showStatus("Please enter a valid email.", "error");
    return;
  }

  if (formData.message === "") {
    showStatus("Please write a message.", "error");
    return;
  }

  // All good — show success
  showStatus("Message sent! I will get back to you soon.", "success");
  contactForm.reset();
}

contactForm.onsubmit = handleFormSubmit;


// ---- HIGHLIGHT ACTIVE NAV LINK on click ----
const navLinks = document.querySelectorAll(".nav__links a");

function setActiveLink(clickedLink) {
  for (let i = 0; i < navLinks.length; i++) {
    navLinks[i].style.color = "";
  }
  clickedLink.style.color = "var(--accent)";
}

for (let i = 0; i < navLinks.length; i++) {
  navLinks[i].onclick = function () {
    setActiveLink(this);
  };
}
