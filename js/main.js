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
