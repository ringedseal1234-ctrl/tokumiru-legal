(() => {
  'use strict';

  const menu = document.querySelector('.mobile-nav');
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  });
  for (const name of ['click', 'focusin']) {
    document.addEventListener(name, event => {
      if (!menu.contains(event.target)) menu.open = false;
    });
  }

  // Derive the active section from the current position, even after big jumps.
  // No timers or queued image transitions to unwind on reverse scroll.
  function track(nav, offset, onChange) {
    if (!nav) return;
    const links = [...nav.querySelectorAll('a')];
    const sections = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))));
    if (sections.some(section => !section)) return;
    let current;
    let pending = false;

    function update() {
      pending = false;
      const line = offset();
      let next = sections.length - 1;
      while (next >= 0 && sections[next].getBoundingClientRect().top > line) next--;
      if (onChange && next < 0) next = 0;
      if (next === current) return;
      if (current >= 0) links[current].removeAttribute('aria-current');
      current = next;
      if (current < 0) return;

      const link = links[current];
      link.setAttribute('aria-current', 'location');
      // Keep the selected link in its own scroll area without moving the page.
      if (nav.scrollWidth > nav.clientWidth) {
        nav.scrollLeft = link.offsetLeft - (nav.clientWidth - link.offsetWidth) / 2;
      }
      if (nav.scrollHeight > nav.clientHeight) {
        const y = link.getBoundingClientRect().top - nav.getBoundingClientRect().top;
        if (y < 0 || y + link.offsetHeight > nav.clientHeight) nav.scrollTop += y - nav.clientHeight / 2;
      }
      if (onChange) onChange(sections[current], current);
    }
    function schedule() {
      if (!pending) requestAnimationFrame(update);
      pending = true;
    }
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('pageshow', schedule);
    update();
  }

  for (const table of document.querySelectorAll('.table-scroll')) {
    const heading = table.previousElementSibling;
    const updateTable = () => {
      if (table.scrollWidth > table.clientWidth) {
        table.tabIndex = 0;
        table.setAttribute('role', 'region');
        if (heading?.id) table.setAttribute('aria-labelledby', heading.id);
      } else {
        table.removeAttribute('tabindex');
        table.removeAttribute('role');
        table.removeAttribute('aria-labelledby');
      }
    };
    window.addEventListener('resize', updateTable);
    updateTable();
  }

  const journey = document.querySelector('[data-journey]');
  if (journey) {
    const stage = journey.querySelector('[data-journey-stage-image]');
    const caption = journey.querySelector('[data-journey-stage-caption]');
    const count = journey.querySelector('[data-journey-stage-count]');
    journey.classList.add('has-stage');
    track(journey.querySelector('nav'), () => Math.max(175, innerHeight * .44), (step, index) => {
      journey.querySelector('.is-active')?.classList.remove('is-active');
      step.classList.add('is-active');
      const image = step.querySelector('img');
      for (const attr of ['width', 'height', 'alt', 'src']) stage.setAttribute(attr, image.getAttribute(attr));
      caption.textContent = step.dataset.caption;
      count.textContent = String(index + 1).padStart(2, '0') + ' / 05';
    });
  }

  track(document.querySelector('.feature-journey-nav'), () => Math.max(175, innerHeight * .4));
  track(document.querySelector('.section-index'), () => Math.max(105, innerHeight * .3));
})();
