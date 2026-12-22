(() => {
  const toggle = document.querySelector(".news-toggle");
  if (toggle) {
    const list = document.getElementById(toggle.getAttribute("aria-controls"));
    const olderItems = Array.from(list.children).slice(Number(toggle.dataset.limit));

    function showAll(expanded) {
      toggle.setAttribute("aria-expanded", String(expanded));
      olderItems.forEach((item) => { item.hidden = !expanded; });
    }

    showAll(false);
    toggle.hidden = false;
    toggle.addEventListener("click", () => {
      showAll(toggle.getAttribute("aria-expanded") !== "true");
    });
  }

  const nav = document.querySelector(".masthead nav");
  if (!nav) return;
  const entries = Array.from(nav.querySelectorAll("a"), link => ({
    link,
    section: document.getElementById(link.hash.slice(1))
  })).filter(entry => entry.section);
  if (!entries.length) return;
  let current;
  let target = entries.find(entry => entry.link.hash === location.hash);

  function updateNavigation() {
    const marker = nav.getBoundingClientRect().bottom + 40;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let active = entries[0];
    for (const entry of entries) {
      if (entry.section.getBoundingClientRect().top <= marker) active = entry;
    }
    // The last two sections can share the same final scroll position.
    if (atBottom && (window.scrollY > 0 || target)) {
      active = target && target.section.getBoundingClientRect().top > 0
        ? target : entries[entries.length - 1];
    }
    if (current === active) return;
    if (current) current.link.removeAttribute("aria-current");
    active.link.setAttribute("aria-current", "location");
    current = active;
  }

  entries.forEach(entry => {
    entry.link.addEventListener("click", event => {
      if (event.ctrlKey || event.shiftKey || event.metaKey || event.altKey) return;
      event.preventDefault();
      target = entry;
      entry.section.tabIndex = -1;
      entry.section.focus({ preventScroll: true });
      entry.section.scrollIntoView();
      if (location.hash) history.replaceState(null, "", location.pathname + location.search);
      updateNavigation();
    });
  });

  window.addEventListener("scroll", updateNavigation, { passive: true });
  window.addEventListener("resize", updateNavigation);
  updateNavigation();
})();
