// Mobile navigation toggle
const navToggle = document.getElementById("navToggle");
const siteNav = document.getElementById("site-nav");
if (navToggle && siteNav) {
  navToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("is-open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
}

// Project category filtering (projects.html)
const filterBtns = document.querySelectorAll(".filter-btn");
const filterItems = document.querySelectorAll("[data-tags]");
if (filterBtns.length && filterItems.length) {
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterBtns.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const target = btn.dataset.filter;
      filterItems.forEach((item) => {
        const tags = (item.dataset.tags || "").split(/\s+/);
        item.classList.toggle("is-hidden", target !== "all" && !tags.includes(target));
      });
    });
  });
}

// Single-key navigation shortcuts (case-insensitive / Caps Lock safe)
const SHORTCUTS = {
  v: "index.html", // Vedant Jha (Home)
  h: "index.html", // Home fallback
  p: "projects.html",
  e: "experience.html",
  a: "about.html",
  c: "coursework.html",
  i: "contact.html", // Contact Info
};

document.addEventListener("keydown", (event) => {
  if (event.ctrlKey || event.altKey || event.metaKey) return;
  const tag = (event.target && event.target.tagName) || "";
  if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT" || event.target.isContentEditable) return;

  const key = event.key.toLowerCase();
  const dest = SHORTCUTS[key];
  if (!dest) return;

  const current = window.location.pathname.split("/").pop() || "index.html";
  if (current === dest) return;

  window.location.href = dest;
});

// Add hover tooltips and visually bold each shortcut letter
const HINTS = {
  "index.html": { title: "Home (V)", html: '<span class="nav-key">V</span>edant Jha' },
  "projects.html": { title: "Projects (P)", html: '<span class="nav-key">P</span>rojects' },
  "experience.html": { title: "Experience (E)", html: '<span class="nav-key">E</span>xperience' },
  "about.html": { title: "About Me (A)", html: '<span class="nav-key">A</span>bout Me' },
  "coursework.html": { title: "Coursework (C)", html: '<span class="nav-key">C</span>oursework' },
  "contact.html": { title: "Contact Info (I)", html: 'Contact <span class="nav-key">I</span>nfo' },
};
document.querySelectorAll(".site-header__brand, .site-nav a").forEach((el) => {
  const href = el.getAttribute("href");
  const info = HINTS[href];
  if (!info) return;
  el.title = info.title;
  if (info.html) {
    el.innerHTML = info.html;
  }
});
