function setActiveTab(activeTab, inactiveTab) {
  activeTab.classList.add(
    "border-indigo-500",
    "scale-105",
    "font-semibold"
  );

  activeTab.classList.remove(
    "border-transparent",
    "scale-100"
  );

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

export function initTabs() {
  const sidebar = document.getElementById("sidebar");
  const chat = document.getElementById("chat-section");

  const sourcesTab = document.getElementById("sources-tab");
  const chatTab = document.getElementById("chat-tab");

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
}