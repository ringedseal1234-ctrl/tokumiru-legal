(() => {
  'use strict';

  // 共有リンクとQRコードの遷移先。PCや ?stay=1 では両ストアを選べる。
  const download = document.querySelector('[data-store-redirect]');
  if (download && new URLSearchParams(location.search).get('stay') !== '1') {
    const ua = navigator.userAgent;
    const isIOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    const store = isIOS ? 'ios' : /Android/.test(ua) ? 'android' : null;
    const link = store && download.querySelector(`[data-store="${store}"]`);
    if (link) location.replace(link.href);
  }

  const menu = document.querySelector('.mobile-nav');
  menu.addEventListener('click', event => {
    if (event.target.closest('a')) menu.open = false;
  });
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

  // Crops are an enhancement. Leave the complete screenshots in place without dialog support.
  const template = document.querySelector('#preview-template');
  if (template && window.HTMLDialogElement?.prototype.showModal) {
    const dialog = template.content.querySelector('dialog');
    const fullImage = dialog.querySelector('img');
    const viewport = dialog.querySelector('.preview__scroll');
    document.body.append(dialog);
    dialog.querySelector('.preview__close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });

    for (const visual of document.querySelectorAll('[data-preview]')) {
      const image = visual.querySelector('img');
      const trigger = template.content.querySelector('.preview-trigger').cloneNode(true);
      const label = visual.closest('.journey-stage') ? '現在のステップの画面' : visual.dataset.preview || image.alt;
      trigger.setAttribute('aria-label', label + 'を拡大');
      trigger.addEventListener('click', () => {
        dialog.querySelector('strong').textContent = visual.dataset.preview || image.alt;
        fullImage.src = image.src;
        dialog.showModal();
        viewport.scrollTop = 0;
      });
      visual.append(trigger);
    }
  }

  // Derive the active section from the current position, even after big jumps.
  // No timers or queued image transitions to unwind on reverse scroll.
  function track(nav, offset, onChange, firstActive = false) {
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
      if (firstActive && next < 0) next = 0;
      if (next === current) return;
      if (current >= 0) links[current].removeAttribute('aria-current');
      current = next;
      if (current < 0) {
        onChange?.(null);
        return;
      }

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
    }, true);
  }

  const featureNav = document.querySelector('.feature-journey-nav');
  if (featureNav) {
    const bar = featureNav.parentElement;
    const toggle = document.createElement('button');
    toggle.className = 'feature-toggle';
    toggle.type = 'button';
    toggle.setAttribute('aria-controls', featureNav.id);
    toggle.setAttribute('aria-expanded', 'false');
    toggle.textContent = featureNav.getAttribute('aria-label');
    const current = document.createElement('span');
    toggle.prepend(current);
    bar.prepend(toggle);

    function closeList() {
      toggle.setAttribute('aria-expanded', 'false');
    }
    toggle.addEventListener('click', () => {
      toggle.setAttribute('aria-expanded', String(toggle.getAttribute('aria-expanded') !== 'true'));
    });
    bar.addEventListener('keydown', event => {
      if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
        closeList();
        toggle.focus();
      }
    });
    featureNav.addEventListener('click', event => {
      if (event.target.closest('a')) closeList();
    });
    for (const name of ['click', 'focusin']) {
      document.addEventListener(name, event => {
        if (!bar.contains(event.target)) closeList();
      });
    }
    track(featureNav, () => Math.max(175, innerHeight * .4), () => {
      current.textContent = featureNav.querySelector('[aria-current]').textContent;
    }, true);
  }

  const sectionNav = document.querySelector('.section-index');
  const article = document.querySelector('.legal-document');
  if (sectionNav && article) {
    const title = document.querySelector('h1').textContent;
    const back = document.createElement('a');
    back.className = 'section-return';
    back.href = '#' + sectionNav.id;
    article.prepend(back);
    track(sectionNav, () => Math.max(160, innerHeight * .3), section => {
      back.textContent = section ? section.textContent : title;
      back.setAttribute('aria-label', back.textContent + 'から目次へ戻る');
    });
  } else if (sectionNav) {
    track(sectionNav, () => Math.max(105, innerHeight * .3));
  }
})();
