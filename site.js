const root = document.documentElement;
const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
const preferences = document.querySelector(".theme-dropdown");
const themeOptions = preferences.querySelectorAll("[data-theme]");
const storageKey = "xiaopei-wang-color-scheme";
let preference = "auto";

try {
  const saved = localStorage.getItem(storageKey);
  if (saved === "light" || saved === "dark") preference = saved;
} catch {
  // File previews can block local storage.
}

function applyTheme() {
  const dark = preference === "dark" || (preference === "auto" && systemTheme.matches);
  root.classList.toggle("dark", dark);
  for (const option of themeOptions) {
    option.setAttribute("aria-pressed", String(option.dataset.theme === preference));
  }
}

for (const option of themeOptions) {
  option.addEventListener("click", () => {
    preference = option.dataset.theme;
    try {
      localStorage.setItem(storageKey, preference);
    } catch {
      // The setting still applies to the current page.
    }
    applyTheme();
    preferences.open = false;
    preferences.querySelector("summary").focus();
  });
}

document.addEventListener("click", (event) => {
  if (!preferences.contains(event.target)) preferences.open = false;
});
systemTheme.addEventListener("change", applyTheme);
applyTheme();
preferences.hidden = false;

const menu = document.querySelector("#navbar-content");
const toggle = document.querySelector(".navbar-toggler");
const sectionLinks = menu.querySelectorAll('a[href^="#"]');

function setMenu(open) {
  menu.classList.toggle("show", open);
  toggle.setAttribute("aria-expanded", String(open));
}

function markSection() {
  const hash = window.location.hash;
  for (const link of sectionLinks) {
    if (link.hash === hash || (link.hash === "#about" && (!hash || hash === "#top"))) {
      link.setAttribute("aria-current", "location");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}

toggle.addEventListener("click", () => setMenu(!menu.classList.contains("show")));
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (preferences.open) {
    preferences.open = false;
    preferences.querySelector("summary").focus();
  } else if (menu.classList.contains("show")) {
    setMenu(false);
    toggle.focus();
  }
});

window.addEventListener("hashchange", markSection);
markSection();
root.classList.add("has-js");
toggle.hidden = false;
