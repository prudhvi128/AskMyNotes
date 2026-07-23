const sidebar = document.getElementById("sidebar");
const chat = document.getElementById("chat-section");

const sourcesTab = document.getElementById("sources-tab");
const chatTab = document.getElementById("chat-tab");

const html = document.documentElement;

const themeButton = document.getElementById("theme_button");
const themeIcon = document.getElementById("theme_icon");

// ---------------- Mobile Tabs ----------------
function setActiveTab(activeTab, inactiveTab) {
  // Active tab
  activeTab.classList.add(
    "border-indigo-500",
    "scale-105",
    "font-semibold"
  );
  activeTab.classList.remove(
    "border-transparent",
    "scale-100"
  );

  // Inactive tab
  inactiveTab.classList.add(
    "border-transparent",
    "scale-100"
  );
  inactiveTab.classList.remove(
    "border-indigo-500",
    "scale-105",
    "font-semibold"
  );
}

// ---------------- Mobile Tabs ----------------

if (window.innerWidth < 1024) {
  sidebar.classList.remove("hidden");
  chat.classList.add("hidden");

  setActiveTab(sourcesTab, chatTab);
}

sourcesTab.addEventListener("click", () => {
  if (window.innerWidth < 1024) {
    sidebar.classList.remove("hidden");
    chat.classList.add("hidden");
  }

  setActiveTab(sourcesTab, chatTab);
});

chatTab.addEventListener("click", () => {
  if (window.innerWidth < 1024) {
    chat.classList.remove("hidden");
    sidebar.classList.add("hidden");
  }

  setActiveTab(chatTab, sourcesTab);
});

// ---------------- Theme Toggle ----------------

// Page starts in dark mode because <html> has class="dark"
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