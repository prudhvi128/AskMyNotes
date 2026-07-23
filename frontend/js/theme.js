export function initTheme() {
  const html = document.documentElement;
  const themeButton = document.getElementById("theme_button");
  const themeIcon = document.getElementById("theme_icon");

  let darkMode = html.classList.contains("dark");

  themeButton.addEventListener("click", () => {
    darkMode = !darkMode;

    if (darkMode) {
      html.classList.add("dark");
      themeIcon.setAttribute("data-lucide", "moon");
    } else {
      html.classList.remove("dark");
      themeIcon.setAttribute("data-lucide", "sun");
    }

    lucide.createIcons();
  });
}