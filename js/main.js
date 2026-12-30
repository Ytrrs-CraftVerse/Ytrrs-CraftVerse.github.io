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
  h: "index.html",
  p: "projects.html",
  e: "experience.html",
  a: "about.html",
  c: "coursework.html",
  m: "contact.html", // Mail / Contact (avoids conflict with C for Coursework)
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

// Add hover tooltips showing each page shortcut
const HINTS = {
  "index.html": "Home (H)",
  "projects.html": "Projects (P)",
  "experience.html": "Experience (E)",
  "about.html": "About Me (A)",
  "coursework.html": "Coursework (C)",
  "contact.html": "Contact (M)",
};
document.querySelectorAll(".site-header__brand, .site-nav a").forEach((el) => {
  const href = el.getAttribute("href");
  if (HINTS[href]) el.title = HINTS[href];
});
