// The archive is intentionally dependency-free.
// Smooth scrolling is handled by CSS; this script adds a small year marker
// and keeps external links safe and explicit.
document.documentElement.classList.add("js-enabled");

const yearLabel = document.querySelector(".wordmark-year");
if (yearLabel) {
  yearLabel.setAttribute("aria-label", "Archive year 2026");
}

// Add a subtle active state to the section navigation as the reader scrolls.
const navLinks = [...document.querySelectorAll('.main-nav a')];
const sections = navLinks
  .map(link => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

if ("IntersectionObserver" in window && navLinks.length && sections.length) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.getAttribute("href") === `#${entry.target.id}`;
        if (active) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });

  sections.forEach(section => observer.observe(section));
}