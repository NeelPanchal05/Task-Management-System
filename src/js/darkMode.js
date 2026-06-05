// Dark Mode Toggle Script
const darkModeToggle = () => {
  const html = document.documentElement;
  const currentTheme = localStorage.getItem("theme") || "light";
  const newTheme = currentTheme === "dark" ? "light" : "dark";

  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  // Update icon
  const icon = document.getElementById("themeToggleIcon");
  if (icon) {
    icon.className = newTheme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-fill";
  }
};

// Apply saved theme on page load
document.addEventListener("DOMContentLoaded", () => {
  const savedTheme = localStorage.getItem("theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);

  const icon = document.getElementById("themeToggleIcon");
  if (icon) {
    icon.className =
      savedTheme === "dark" ? "bi bi-sun-fill" : "bi bi-moon-fill";
  }
});
