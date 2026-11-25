/* ============================================================
   Shivanshi Pandey — Portfolio JavaScript
   ============================================================
   Handles:
     • Smooth-scroll for nav links
     • Mobile hamburger menu
     • Navbar background on scroll
     • Scroll-reveal animations (IntersectionObserver)
     • Active nav-link highlighting
   ============================================================ */

document.addEventListener("DOMContentLoaded", () => {

  /* ── 1 · MOBILE MENU TOGGLE ───────────────────────── */
  const toggle = document.getElementById("navToggle");
  const menu   = document.getElementById("navMenu");

  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", !open);
    menu.classList.toggle("navbar__menu--open");
    document.body.classList.toggle("menu-open");
  });

  // Close menu when a link is tapped
  menu.querySelectorAll(".navbar__link").forEach(link => {
    link.addEventListener("click", () => {
      toggle.setAttribute("aria-expanded", "false");
      menu.classList.remove("navbar__menu--open");
      document.body.classList.remove("menu-open");
    });
  });

  /* ── 2 · NAVBAR SCROLL BACKGROUND ─────────────────── */
  const navbar = document.getElementById("navbar");
  const onScroll = () => {
    navbar.classList.toggle("navbar--scrolled", window.scrollY > 60);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ── 3 · SMOOTH SCROLL ────────────────────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", (e) => {
      const target = document.querySelector(anchor.getAttribute("href"));
      if (!target) return;
      e.preventDefault();
      const offset = navbar.offsetHeight + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: "smooth" });
    });
  });

  /* ── 4 · SCROLL-REVEAL (Intersection Observer) ───── */
  const revealEls = document.querySelectorAll(
    ".section__title, .about__grid, .skill-card, .project-card, " +
    ".timeline__item, .github__card, .contact-card, .hero__content, .hero__code-block, " +
    ".pr-card, .achievement-card, .edu-block"
  );

  // Respect prefers-reduced-motion
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!prefersReduced && "IntersectionObserver" in window) {
    revealEls.forEach(el => el.classList.add("reveal"));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  }

  /* ── 5 · ACTIVE NAV-LINK HIGHLIGHTING ─────────────── */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".navbar__link");

  const highlightNav = () => {
    let current = "";
    sections.forEach(sec => {
      const top = sec.offsetTop - navbar.offsetHeight - 100;
      if (window.scrollY >= top) current = sec.getAttribute("id");
    });
    navLinks.forEach(link => {
      link.classList.toggle(
        "navbar__link--active",
        link.getAttribute("href") === `#${current}`
      );
    });
  };
  window.addEventListener("scroll", highlightNav, { passive: true });
  highlightNav();
});
