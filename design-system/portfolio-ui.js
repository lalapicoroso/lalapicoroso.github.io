/* Portfolio presentation rules, shared by initial load and return navigation. */
(function () {
  function chooseActiveSection(sections, marker, atBottom) {
    if (!sections.length) return null;
    if (atBottom) return sections[sections.length - 1].id;
    var active = sections[0].id;
    sections.forEach(function (section) { if (section.top <= marker) active = section.id; });
    return active;
  }
  if (typeof module !== 'undefined' && module.exports) module.exports = { chooseActiveSection: chooseActiveSection };
  if (typeof document === 'undefined') return;

  var industries = {
    'POC · Fintech · Agent for term deposits': 'Fintech',
    'AI · Assistant for business communication': 'AI',
    'Marketplace · Home services in Paraguay': 'Marketplace',
    'B2B SaaS · Match-day ops for soccer facilities': 'B2B SaaS',
    'Fintech · Car loan self-service in Mexico': 'Fintech',
    'Work in progress · Pet health · Mobile app': 'Pet health',
    'Healthcare · On-demand staffing': 'Healthcare',
    'Insurance · Project retrospective': 'Insurance',
    'Self-initiated · 2026': 'Digital products'
  };
  var pending = false;
  function updateNavigation() {
    var nav = document.querySelector('.hdr-nav');
    if (!nav || document.querySelector('main.pj')) return;
    var links = Array.prototype.slice.call(nav.querySelectorAll('a[href^="#"]'));
    var sections = [];
    links.forEach(function (link) {
      var id = link.getAttribute('href').split('/').pop().replace(/^#/, '');
      var section = document.getElementById(id);
      if (section && section.getBoundingClientRect().height) sections.push({ id: id, top: section.getBoundingClientRect().top, link: link });
    });
    sections.sort(function (a, b) { return a.top - b.top; });
    var root = document.getElementById('root');
    var scroller = root && root.scrollHeight > root.clientHeight + 8 ? root : document.scrollingElement;
    var atBottom = scroller && scroller.scrollHeight > scroller.clientHeight + 8 && scroller.scrollTop + scroller.clientHeight >= scroller.scrollHeight - 8;
    /* The navigation can sit at the bottom; use the reading area, not its position. */
    var marker = window.innerHeight * .35;
    var current = chooseActiveSection(sections, marker, atBottom);
    links.forEach(function (link) {
      var selected = sections.some(function (section) { return section.id === current && section.link === link; });
      if (link.classList.contains('lp-nav-active') !== selected) link.classList.toggle('lp-nav-active', selected);
      if (selected) { if (link.getAttribute('aria-current') !== 'location') link.setAttribute('aria-current', 'location'); }
      else if (link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
      if (!selected && link.classList.contains('is-active')) link.classList.remove('is-active');
    });
  }
  function fixPresentation() {
    document.querySelectorAll('main.pj .ed-hero .cs-eyebrow').forEach(function (chip) {
      var label = industries[chip.textContent.trim()];
      if (label) chip.textContent = label;
    });
    document.querySelectorAll('#work .mv-card').forEach(function (card) {
      var info = card.querySelector('.tile__info, .feature__info');
      var line = card.querySelector('.mv-line');
      if (info && line && line.parentElement !== info) info.appendChild(line);
    });
    updateNavigation();
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; fixPresentation(); });
  }
  function boot() {
    fixPresentation();
    var root = document.getElementById('root');
    if (root) new MutationObserver(schedule).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  }
  document.addEventListener('scroll', schedule, { capture: true, passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule);
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
