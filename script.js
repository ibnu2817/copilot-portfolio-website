// Set the footer year automatically.
const yearElement = document.querySelector("#current-year");
if (yearElement) {
  yearElement.textContent = new Date().getFullYear();
}

// Theme toggle: use the saved choice, or the visitor's system preference.
const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  localStorage.setItem("portfolio-theme", theme);
  updateThemeButton(theme);
}

function updateThemeButton(theme) {
  if (!themeToggle) return;

  const isDark = theme === "dark";
  const icon = themeToggle.querySelector("span[aria-hidden='true']");
  const label = themeToggle.querySelectorAll("span")[1];

  if (icon) icon.textContent = isDark ? "☀️" : "🌙";
  if (label) label.textContent = isDark ? "Light mode" : "Dark mode";

  themeToggle.setAttribute("aria-pressed", String(isDark));
  themeToggle.setAttribute(
    "aria-label",
    isDark ? "Switch to light mode" : "Switch to dark mode"
  );
}

applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle?.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(nextTheme);
});

// Contact form: validate the fields in the browser. This demo does not send data.
const contactForm = document.querySelector("#contact-form");
const successMessage = document.querySelector("#form-status");

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  clearErrors();
  successMessage.textContent = "";

  const name = document.querySelector("#name").value.trim();
  const email = document.querySelector("#email").value.trim();
  const message = document.querySelector("#message").value.trim();
  let isValid = true;

  if (name.length < 2) {
    showError("name", "Please enter your name (at least 2 characters).");
    isValid = false;
  }

  // A simple format check for a typical email address.
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (message.length < 10) {
    showError("message", "Please enter a message of at least 10 characters.");
    isValid = false;
  }

  if (!isValid) {
    const firstInvalidField = contactForm.querySelector(
      ".field-error:not(:empty)"
    )?.previousElementSibling;
    firstInvalidField?.focus();
    return;
  }

  successMessage.textContent =
    `Thanks, ${name}! Your message passed validation. This demo doesn't send it anywhere.`;
  contactForm.reset();
});

function showError(fieldName, message) {
  document.querySelector(`#${fieldName}-error`).textContent = message;
  document.querySelector(`#${fieldName}`).setAttribute("aria-invalid", "true");
}

function clearErrors() {
  document.querySelectorAll(".field-error").forEach((error) => {
    error.textContent = "";
  });

  contactForm.querySelectorAll("[aria-invalid='true']").forEach((field) => {
    field.removeAttribute("aria-invalid");
  });
}
