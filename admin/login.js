
const passwordInput = document.getElementById("password");
const passwordToggle = document.getElementById("password-toggle");
const loginForm = document.getElementById("login-form");
const feedback = document.getElementById("form-feedback");

// Show / hide password
passwordToggle.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  passwordToggle.textContent = isPassword ? "Hide" : "Show";
  passwordToggle.setAttribute("aria-label", isPassword ? "Hide password" : "Show password");
  passwordToggle.setAttribute("aria-pressed", String(isPassword));
});

// Temporary form behavior
loginForm.addEventListener("submit", (event) => {
  event.preventDefault();

  feedback.textContent =
    "Authentication isn't connected yet. Your login details haven't been submitted.";
});

// Current year
document.getElementById("current-year").textContent =
  new Date().getFullYear();
