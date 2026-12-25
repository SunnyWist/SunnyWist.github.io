(() => {
  'use strict';

  /* ========================================================================
     1. Scroll-Spy for Sidebar Navigation
     ======================================================================== */
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  if ('IntersectionObserver' in window && sections.length > 0) {
    const visibleMap = new Map();
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          visibleMap.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
        });

        let activeId = null;
        let maxRatio = 0;
        for (const section of sections) {
          const ratio = visibleMap.get(section.id) || 0;
          if (ratio > maxRatio) {
            maxRatio = ratio;
            activeId = section.id;
          }
        }

        if (activeId) {
          navLinks.forEach((link) => {
            const isMatch = link.getAttribute('href') === `#${activeId}`;
            link.classList.toggle('is-active', isMatch);
          });
        }
      },
      { rootMargin: '-12% 0px -65% 0px', threshold: [0, 0.25, 0.5, 1] }
    );

    sections.forEach((section) => observer.observe(section));
  }

  /* ========================================================================
     2. Publications Filter Tabs & BibTeX Toggle / Copy
     ======================================================================== */
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const pubItems = Array.from(document.querySelectorAll('.pub-item'));

  filterTabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      const filter = tab.dataset.filter;
      filterTabs.forEach((t) => {
        const active = t === tab;
        t.classList.toggle('is-active', active);
        t.setAttribute('aria-selected', String(active));
      });

      pubItems.forEach((item) => {
        const tags = (item.dataset.tags || '').split(/\s+/);
        item.hidden = filter !== 'all' && !tags.includes(filter);
      });
    });
  });

  document.querySelectorAll('.bibtex-toggle').forEach((btn) => {
    btn.addEventListener('click', () => {
      const targetId = btn.getAttribute('aria-controls');
      const panel = targetId ? document.getElementById(targetId) : null;
      if (!panel) return;
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      btn.setAttribute('aria-expanded', String(!expanded));
      panel.hidden = expanded;
    });
  });

  document.querySelectorAll('.bibtex-copy').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const panel = btn.closest('.bibtex-panel');
      const code = panel ? panel.querySelector('.bibtex-code') : null;
      if (!code) return;
      const originalLabel = btn.textContent;
      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        btn.textContent = btn.dataset.copiedLabel || 'Copied';
      } catch {
        btn.textContent = 'Select & Copy';
      }
      setTimeout(() => {
        btn.textContent = originalLabel;
      }, 1600);
    });
  });
})();
