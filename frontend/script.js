const sidebar = document.getElementById("sidebar");
const chat = document.getElementById("chat-section");

const sourcesTab = document.getElementById("sources-tab");
const chatTab = document.getElementById("chat-tab");

if (window.innerWidth < 1024) {
    sidebar.classList.remove("hidden");
    chat.classList.add("hidden");

    sourcesTab.classList.add("border-indigo-500", "text-white");
    sourcesTab.classList.remove("border-transparent", "text-white/60");

    chatTab.classList.add("border-transparent", "text-white/60");
    chatTab.classList.remove("border-indigo-500", "text-white");
}
sourcesTab.addEventListener("click", () => {

  if (window.innerWidth < 1024) {

    sidebar.classList.remove("hidden");

    chat.classList.add("hidden");
  }
  sourcesTab.classList.add("border-indigo-500", "text-white");
  sourcesTab.classList.remove("border-transparent", "text-white/60");

  chatTab.classList.remove("border-indigo-500", "text-white");
  chatTab.classList.add("border-transparent", "text-white/60");
});

chatTab.addEventListener("click", () => {

  if (window.innerWidth < 1024) {

    chat.classList.remove("hidden");

    sidebar.classList.add("hidden");

  }
  chatTab.classList.add("border-indigo-500", "text-white");
  chatTab.classList.remove("border-transparent", "text-white/60");

  sourcesTab.classList.remove("border-indigo-500", "text-white");
  sourcesTab.classList.add("border-transparent", "text-white/60");
});