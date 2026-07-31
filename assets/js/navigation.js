(function () {
  "use strict";

  const navLinks = Array.from(
    document.querySelectorAll('.greedy-nav a[href*="#"]')
  );

  if (!navLinks.length) return;

  const reduceMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const sections = navLinks
    .map((link) => {
      const linkUrl = new URL(link.href, window.location.href);
      const id = decodeURIComponent(linkUrl.hash.slice(1));
      const section = id ? document.getElementById(id) : null;
      return section ? { link, section } : null;
    })
    .filter(Boolean);

  function setActiveLink(activeLink) {
    sections.forEach(({ link }) => {
      const active = link === activeLink;
      link.classList.toggle("is-active", active);
      if (active) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  sections.forEach(({ link, section }) => {
    link.addEventListener("click", (event) => {
      const linkUrl = new URL(link.href, window.location.href);
      const samePage =
        linkUrl.origin === window.location.origin &&
        linkUrl.pathname.replace(/\/$/, "") ===
          window.location.pathname.replace(/\/$/, "");

      if (!samePage) return;

      event.preventDefault();
      section.scrollIntoView({
        behavior: reduceMotion.matches ? "auto" : "smooth",
        block: "start",
      });
      setActiveLink(link);

      // Keep the clean homepage URL instead of adding #about, #news, etc.
      if (window.location.hash) {
        window.history.replaceState(
          null,
          "",
          window.location.pathname + window.location.search
        );
      }
    });
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (!visible) return;
        const match = sections.find(
          ({ section }) => section === visible.target
        );
        if (match) setActiveLink(match.link);
      },
      {
        rootMargin: "-18% 0px -68% 0px",
        threshold: [0, 0.1, 0.35],
      }
    );

    sections.forEach(({ section }) => observer.observe(section));
  }
})();
