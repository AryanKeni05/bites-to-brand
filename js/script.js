document.addEventListener("DOMContentLoaded", () => {
  const ctaBtn = document.getElementById("ctaBtn");

  ctaBtn.addEventListener("click", () => {
    alert("Thank you for getting started with BITS Website!");
  });
});

document.addEventListener("DOMContentLoaded", () => {
  // Handle login
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Login successful! Redirecting to dashboard...");
      window.location.href = "dashboard.html";
    });
  }

  // Handle register
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", (e) => {
      e.preventDefault();
      alert("Account created! Please login.");
      window.location.href = "login.html";
    });
  }
});
