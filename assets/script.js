const siteNav = document.querySelector('.site-nav');
const sectionLinks = [...document.querySelectorAll('.site-nav [data-target]')];
const jumpControls = [...document.querySelectorAll('[data-target]')];

jumpControls.forEach((link) => {
  link.addEventListener('click', () => {
    const target = document.getElementById(link.dataset.target);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});

const observedSections = sectionLinks
  .map((link) => document.getElementById(link.dataset.target))
  .filter(Boolean);

const observer = new IntersectionObserver(
  (entries) => {
    const visible = entries
      .filter((entry) => entry.isIntersecting)
      .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

    if (!visible) return;
    sectionLinks.forEach((link) => {
      const active = link.dataset.target === visible.target.id;
      link.classList.toggle('active', active);
      if (active) link.setAttribute('aria-current', 'page');
      else link.removeAttribute('aria-current');
    });
  },
  { rootMargin: '-16% 0px -72% 0px', threshold: [0, 0.1, 0.3] }
);

observedSections.forEach((section) => observer.observe(section));
document.getElementById('year').textContent = new Date().getFullYear();
