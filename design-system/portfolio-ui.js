/* Portfolio presentation rules, shared by initial load and return navigation. */
(function () {
  function chooseActiveSection(sections, marker, atBottom) {
    if (!sections.length) return null;
    if (atBottom) return sections[sections.length - 1].id;
    var active = sections[0].id;
    sections.forEach(function (section) { if (section.top <= marker) active = section.id; });
    return active;
  }
  /* Built lives in LAB, outside the case sequence; its own next link falls back to the first case. */
  var projectOrder = ['plazo-fijo', 'dialpad', 'yuda', 'kavak', 'shiftmed', 'plei', 'iunigo'];
  function nextProject(id) {
    var index = projectOrder.indexOf(id);
    return projectOrder[(index + 1) % projectOrder.length];
  }
  var principles = [
    { title: 'Frame the problem before the screens', text: 'Business goals, technical constraints and what people actually need come first: from discovery to a roadmap the team believes in.', tags: 'Discovery · Workshops & co-creation · Prioritization' },
    { title: 'Design AI people can trust', text: 'When AI should act, when it should stay silent, and how it explains itself. For agents: show the plan, ask permission at the right moment, and keep review and undo in human hands.', tags: 'Human-AI interaction · Agent workflows · Human in the loop' },
    { title: 'Build systems, not one-off screens', text: 'Design systems built from scratch at Yuda and Plei, and grown inside existing ones at Dialpad and Kavak: documented, accessible and ready for engineering.', tags: 'Tokens & variables · Component libraries · Accessibility (WCAG)' },
    { title: 'Prototype early, test with real people', text: 'From interviews and usability tests to high-fidelity prototypes, using AI to synthesize findings faster and put ideas in front of people sooner.', tags: 'User interviews · Usability testing · Rapid prototyping' }
  ];
  /* Every decision restates something the case itself already says. */
  var caseDecisions = {
    'plazo-fijo': [
      ['An agent instead of a guided flow', 'The guided flow answered value and liquidity, but still depended on people finding it and doing the math. The agent does the math; the person still decides.'],
      ['“Suggest” as the default trust level', 'A bank should never move money without explicit consent, but a notify-only agent adds no value.'],
      ['The model talks, the bank owns the numbers', 'The model handles language and never writes a number: balances, rates, interest and dates always come from the bank’s systems.']
    ],
    dialpad: [
      ['The question before the screens', 'Deciding whether this was a tool for agents in the moment or for managers afterwards set the direction for everything else.'],
      ['One transcript, two audiences', 'Agents need focus and managers need visibility, so the live transcript became a third column that can be collapsed at any time.'],
      ['Extend the Design System, don’t work around it', 'Building the badges and the recap card inside the system made AI feel native, and saved other teams the work.']
    ],
    yuda: [
      ['Trust before action', 'Users struggled to trust who they were letting into their home, so verified badges and review summaries come before booking.'],
      ['Urgent jobs first for professionals', 'Switching between new requests and ongoing jobs hurt response rates, so the dashboard surfaces what needs action first.'],
      ['One design system for two apps', 'With two apps and a small team, inconsistency was a real risk, so I built the system from scratch, documented and ready for engineering.']
    ],
    kavak: [
      ['Listen to the calls first', 'Recorded Contact Center calls showed users’ primary pain points before any design work started.'],
      ['Sketch in the open', 'Lo-fi designs lived on a shared Miro board, so the whole team could give feedback and start writing instructions for the devs early.'],
      ['Grow the Design System, not around it', 'Weekly check-ins with the Design System team kept the new section coherent with the rest of the app.']
    ],
    shiftmed: [
      ['One document at a time', 'Instead of a long list of requirements, the flow asks only for the four documents that unlock shifts, with a progress bar and a reason for each.'],
      ['A short wizard instead of a modal', 'The pay rules were first explained in a modal, but in testing nobody saw it; a short wizard worked much better.'],
      ['Closer to Venmo than to Paylocity', 'The first version followed Paylocity and its interactions weren’t clear. Testers kept mentioning Venmo, so we moved that way.']
    ],
    plei: [
      ['Five core flows, not every feature', 'There were many possible features and users with no time to learn a new tool, so we prioritized with a MoSCoW matrix.'],
      ['Reduce thinking, not add features', 'Status-based color and patterns built for scanning: what matters right now comes first.'],
      ['Responsive from the start', 'The same flows work on mobile, for staff who check players in away from a desk.']
    ],
    built: [
      ['REPS: sign-in over a log kept on the phone', 'It costs one screen at the door, but the log survives a new phone. It is the trade I would make again.'],
      ['Open Seat: a switch before the search field', 'The first control filters to the jobs you can take from Argentina; the rest are counted, not deleted.'],
      ['Filtro: a checked list, not a directory', 'What the guide gives you is the selection, not the coverage, and the saved list lives in the browser with no sign-up.']
    ],
    iunigo: [
      ['Prioritise with the team, not alone', 'A three-hour workshop turned tested pain points into 35+ ideas and 10 prioritised opportunities, with an impact and effort matrix.'],
      ['Ask for the phone number after the plans', 'Many users saw the step as invasive before seeing a price. Moving it after the plan view was the smallest idea in the room, and the one that shipped.'],
      ['An overdue instalment gets its own screen', 'Instead of sitting in the same list as the healthy ones, it has one primary action and a route for someone who already paid elsewhere.']
    ]
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = { chooseActiveSection: chooseActiveSection, nextProject: nextProject, projectOrder: projectOrder, getContent: function () { return { principles: principles, caseDecisions: caseDecisions }; } };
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
    'Self-initiated · 2026': 'LAB'
  };
  var cardIndustries = {
    'plazo-fijo': 'Fintech', yuda: 'Marketplace', kavak: 'Fintech',
    dialpad: 'AI', plei: 'B2B SaaS', panda: 'Pet health',
    shiftmed: 'Healthcare', built: 'Digital products', iunigo: 'Insurance'
  };
  var projectTitles = {
    'plazo-fijo': 'Agentic term deposits', dialpad: 'Dialpad', yuda: 'Yuda',
    kavak: 'Kavak Capital', shiftmed: 'ShiftMed', plei: 'Plei',
    built: 'Design, then code.', iunigo: 'iúnigo, revisited.'
  };
  function updateNextProject() {
    var match = window.location.hash.match(/^#\/work\/([^/]+)/);
    var link = document.querySelector('main.pj .cs-next__link');
    if (!match || !link) return;
    var next = nextProject(match[1]);
    var href = '#/work/' + next;
    if (link.getAttribute('data-lp-next') === next && link.getAttribute('href') === href) return;
    var arrow = link.querySelector('i');
    link.textContent = projectTitles[next] + ' ';
    if (arrow) link.appendChild(arrow);
    link.setAttribute('href', href);
    link.setAttribute('data-lp-next', next);
    var description = link.parentElement.querySelector('.cs-next__desc');
    if (description) description.textContent = cardOutcomes[next];
  }
  /* Only claims already evidenced inside each case; no borrowed or inferred metrics. */
  var cardOutcomes = {
    'plazo-fijo': 'Coded app and WhatsApp prototypes, with a validation plan; not yet tested.',
    dialpad: 'Shipped real-time transcription and AI summaries across web and mobile, reaching 100K+ users.',
    yuda: 'Professional-app tests: 90% saw value; 63% completed a quote unaided.',
    kavak: 'In testing, 100% understood payment self-service; after launch, NPS rose and calls fell.',
    plei: 'Qualitative feedback after implementation: fewer match-day errors and less manual tracking.',
    panda: '43-screen clickable prototype and a design system; user validation is next.',
    shiftmed: 'After the redesign, 30% more users completed credentialing requirements.',
    built: 'Designed, coded and shipped three live products: Filtro, Open Seat and REPS.',
    iunigo: 'Shipped quote-flow fix: moved the phone-number request until after customers saw plans.'
  };
  var caseBriefs = {
    'plazo-fijo': {
      bet: 'An agent could suggest a term-deposit amount and duration while leaving the decision with the customer.',
      challenge: 'Build interest beyond displaying the product, while testing hypotheses about findability, value, triggers and liquidity.',
      role: 'As sole designer, I led the proof of concept from initial drafts to coded app and WhatsApp prototypes and a validation plan.'
    },
    dialpad: {
      bet: 'Live transcription and structured recaps could help people stay present during calls and capture next steps.',
      challenge: 'Users had to listen, take notes and prepare follow-ups without losing track of the conversation.',
      role: 'I researched and designed transcripts, call-purpose badges and AI summaries across desktop, iPad and mobile.'
    },
    yuda: {
      bet: 'Verified profiles, reviews and booking tools could make home-service hiring more trustworthy in Paraguay.',
      challenge: 'Customers relied on informal referrals, while professionals lacked clear ways to find clients and manage work.',
      role: 'I designed both mobile apps end to end and built their shared design system from scratch.'
    },
    kavak: {
      bet: 'In-app loan self-service could reduce customers’ need to call about payments.',
      challenge: 'Post-sales payment issues generated more than 2,000 Contact Center calls a month.',
      role: 'As the squad’s principal UX designer, I led research, co-creation, testing and design of the post-sales section.'
    },
    plei: {
      bet: 'One responsive dashboard could replace scattered tools for match-day operations.',
      challenge: 'Staff coordinated games, check-ins and field occupancy through spreadsheets, WhatsApp, paper and memory.',
      role: 'I interviewed operations staff, prioritized core flows and designed the dashboard through engineering implementation.'
    },
    panda: {
      bet: 'An owner-focused app could bring appointments, pet records, payments and emergency access into one place.',
      challenge: 'Care information was scattered across calls, WhatsApp, emails and paper, and the existing prototype mixed two roles.',
      role: 'I audited the prototype and designed the owner flows, visual language, design system and 43-screen clickable prototype.'
    },
    shiftmed: {
      bet: 'Guided credentialing and faster access to earnings could address barriers to claiming shifts and continuing to work.',
      challenge: 'Caregivers faced unclear document requirements and slow or opaque payments.',
      role: 'As freelance Lead Product Designer, I redesigned credentialing, the mobile interface and the pay-access experience.'
    },
    built: {
      bet: 'Building products for my own needs would let me carry design decisions through to working software.',
      challenge: 'I needed a selective coffee guide, jobs open to applicants in Argentina and a replacement for my gym notebook.',
      role: 'I designed, coded and deployed all three products, learning the backend and deployment tools myself.'
    },
    iunigo: {
      work: 'Three insurance projects covered car quoting, rent and home insurance, and in-app statements and payments.',
      challenge: 'Customers left before seeing a quote price and called for help understanding when and how much to pay.',
      role: 'I facilitated quote-flow prioritization, redesigned rent-insurance and payment flows, and explored home insurance.'
    }
  };
  function arrangeCards() {
    document.querySelectorAll('#work a.feature, #work a.tile').forEach(function (card) {
      var info = card.querySelector('.tile__info, .feature__info');
      if (!info) return;
      var existingOutcome = info.querySelector('.outcome');
      if (existingOutcome && cardOutcomes[card.id] && existingOutcome.textContent !== cardOutcomes[card.id]) existingOutcome.textContent = cardOutcomes[card.id];
      if (info.getAttribute('data-lp-card-layout') === '2') return;
      var meta = info.querySelector('.meta');
      var chips = info.querySelector('.chips');
      var title = info.querySelector('h3');
      var desc = info.querySelector('.tile__desc, .feature__desc');
      var outcome = existingOutcome;
      var year = meta && meta.textContent.match(/\d{4}(?:[–-]\d{4})?/);
      if (year) meta.textContent = year[0];
      if (chips && cardIndustries[card.id]) {
        chips.textContent = '';
        var chip = document.createElement('li');
        chip.textContent = cardIndustries[card.id];
        chips.appendChild(chip);
      }
      /* Built already states its result in the description: reuse, don't invent. */
      if (!outcome && card.id === 'built' && desc) {
        outcome = document.createElement('p');
        outcome.className = 'outcome';
        outcome.textContent = cardOutcomes.built;
        desc.textContent = 'The thinking and the code come from the same person.';
      }
      [meta, chips, title, desc, outcome].forEach(function (node) { if (node) info.appendChild(node); });
      info.setAttribute('data-lp-card-layout', '2');
    });
    var lastCard = document.querySelector('#work a[href="#/work/iunigo"]');
    if (lastCard) {
      var siblings = lastCard.parentElement.querySelectorAll(':scope > a');
      if (siblings[siblings.length - 1] !== lastCard) lastCard.parentElement.appendChild(lastCard);
    }
  }
  /* Four featured cases lead; the rest sit in a compact "More work" list. */
  var featuredCards = ['plazo-fijo', 'dialpad', 'yuda', 'kavak'];
  function groupCards() {
    var grid = document.querySelector('#work .work-grid3');
    if (!grid) return;
    document.querySelectorAll('#work a.feature, #work a.tile').forEach(function (card) {
      var cls = featuredCards.indexOf(card.id) > -1 ? 'lp-featured' : 'lp-more';
      if (!card.classList.contains(cls)) card.classList.add(cls);
    });
    if (grid.parentElement && !grid.parentElement.classList.contains('lp-work-grid')) grid.parentElement.classList.add('lp-work-grid');
    if (!grid.querySelector('.lp-more-head')) {
      var head = document.createElement('h3');
      head.className = 'lp-more-head';
      head.textContent = 'More work';
      grid.appendChild(head);
    }
  }
  /* LAB: Lala's self-initiated experiments live on their own page (the Built route), reached from the menu, not among the client cases. */
  var labRoute = '#/work/built';
  var labItems = [
    { name: 'Filtro', text: 'I never knew which café in Buenos Aires was worth the trip, so I built a guide where every place is checked before it goes in. Save your own list in one tap, with no sign-up.', href: 'https://filtro-ba.github.io/', cta: 'Visit Filtro' },
    { name: 'Open Seat', text: 'Half the remote job postings never say if you can apply from Argentina. This board shows the ones you can take first, and sends you to the original posting.', href: 'https://open-seat.github.io/', cta: 'Visit Open Seat' },
    { name: 'REPS', text: 'The replacement for my gym notebook. Last session’s weight and reps are already filled in, and the rest timer starts on its own when you save a set.', href: 'https://lalapicoroso.com/reps/prototype/', cta: 'Open the prototype' }
  ];
  function buildLab() {
    var card = document.querySelector('#work a#built');
    if (card && !card.classList.contains('lp-in-lab')) card.classList.add('lp-in-lab');
    var onLab = window.location.hash.indexOf(labRoute) === 0;
    var nav = document.querySelector('.hdr-nav');
    if (nav) {
      var link = nav.querySelector('.lp-nav-lab');
      if (!link) {
        link = element('a', 'lp-nav-lab', 'Lab');
        link.href = labRoute;
        var work = nav.querySelector('a[href$="work"]');
        if (work) work.after(link); else nav.appendChild(link);
      }
      if (link.classList.contains('lp-nav-active') !== onLab) link.classList.toggle('lp-nav-active', onLab);
      if (onLab) {
        if (link.getAttribute('aria-current') !== 'page') link.setAttribute('aria-current', 'page');
        Array.prototype.forEach.call(nav.querySelectorAll('a:not(.lp-nav-lab)[aria-current]'), function (other) { other.removeAttribute('aria-current'); });
      } else if (link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
    }
    var main = document.querySelector('main.pj');
    var hero = main && main.querySelector('.ed-hero');
    if (!onLab || !hero || main.querySelector('.lp-lab')) return;
    var section = element('section', 'lp-lab');
    var wrap = element('div', 'cs-wrap');
    var list = element('ol', 'lp-lab__list');
    section.setAttribute('aria-label', 'Try the experiments');
    wrap.appendChild(element('p', 'lp-lab__label', 'Try them'));
    labItems.forEach(function (item) {
      var row = element('li');
      var link = element('a', 'lp-lab__link', item.cta);
      link.href = item.href;
      link.target = '_blank';
      link.rel = 'noopener';
      row.appendChild(element('h3', 'lp-lab__name', item.name));
      row.appendChild(element('p', 'lp-lab__text', item.text));
      row.appendChild(link);
      list.appendChild(row);
    });
    wrap.appendChild(list);
    section.appendChild(wrap);
    var cover = main.querySelector('.ed-cover');
    (cover || hero).after(section);
  }
  function element(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text) node.textContent = text;
    return node;
  }
  function buildPrinciples() {
    var list = document.querySelector('#capacidades ul.acc');
    if (!list) return;
    var grid = element('ol', 'lp-principles');
    principles.forEach(function (item, index) {
      var row = element('li');
      row.appendChild(element('span', 'lp-principles__num', '0' + (index + 1)));
      row.appendChild(element('h3', 'lp-principles__title', item.title));
      row.appendChild(element('p', 'lp-principles__text', item.text));
      row.appendChild(element('p', 'lp-principles__tags', item.tags));
      grid.appendChild(row);
    });
    list.replaceWith(grid);
  }
  function buildCaseDecisions() {
    var match = window.location.hash.match(/^#\/work\/([^/]+)/);
    var main = document.querySelector('main.pj');
    var hero = main && main.querySelector('.ed-hero');
    if (!match || !hero || main.querySelector('.lp-decisions')) return;
    var decisions = caseDecisions[match[1]];
    if (!decisions) return;
    var section = element('section', 'lp-decisions');
    var wrap = element('div', 'cs-wrap');
    var list = element('ol', 'lp-decisions__list');
    section.setAttribute('aria-label', 'Key decisions');
    wrap.appendChild(element('p', 'lp-decisions__label', 'Key decisions'));
    decisions.forEach(function (decision, index) {
      var row = element('li');
      row.appendChild(element('span', 'lp-decisions__num', '0' + (index + 1)));
      row.appendChild(element('b', 'lp-decisions__title', decision[0]));
      row.appendChild(element('span', 'lp-decisions__why', decision[1]));
      list.appendChild(row);
    });
    wrap.appendChild(list);
    section.appendChild(wrap);
    var cover = main.querySelector('.ed-cover');
    (cover || hero).after(section);
  }
  function buildCaseBrief() {
    var match = window.location.hash.match(/^#\/work\/([^/]+)/);
    var hero = document.querySelector('main.pj .ed-hero');
    if (!match || !hero || hero.querySelector('.lp-case-brief')) return;
    var content = caseBriefs[match[1]];
    var intro = hero.querySelector('.ed-intro');
    if (!content || !intro) return;
    var fields = content.work ? [['work', 'The work'], ['challenge', 'The challenge'], ['role', 'My role']] : [['bet', 'The bet'], ['challenge', 'The challenge'], ['role', 'My role']];
    var brief = document.createElement('dl');
    brief.className = 'lp-case-brief';
    brief.setAttribute('aria-label', 'Case summary');
    fields.forEach(function (field) {
      var row = document.createElement('div');
      var term = document.createElement('dt');
      var description = document.createElement('dd');
      term.textContent = field[1];
      description.textContent = content[field[0]];
      row.appendChild(term);
      row.appendChild(description);
      brief.appendChild(row);
    });
    intro.replaceWith(brief);
  }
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
  var heroCompanies = ['Dialpad', 'Kavak', 'McKesson', 'PedidosYa', 'Swiss Medical'];

  function refineAbout() {
    var bio = document.querySelector('#about .ab-bio');
    if (bio && bio.getAttribute('data-lp-about') !== 'short') {
      bio.innerHTML = '<p class="ab-arc">I turn complex problems into products that feel simple. Across AI, fintech, healthcare and marketplaces, I connect research, product strategy and hands-on design—and build prototypes to test the answer early.</p>' +
        '<p>Outside of product, I’m usually behind a camera. Photography keeps me curious about what people notice, what they miss, and what’s worth keeping.</p>';
      bio.setAttribute('data-lp-about', 'short');
    }
    var statement = document.querySelector('#about .ab-statement');
    if (statement) statement.remove();
  }
  var processEntrancePlayed = false;
  function fixPresentation() {
    var heroInner = document.querySelector('.lh__in');
    if (heroInner && !heroInner.querySelector('.lp-process')) {
      var process = document.createElement('aside');
      process.className = 'lp-process';
      process.setAttribute('aria-label', 'How I work: question, design, build, ship');
      process.innerHTML = '<p class="lp-process__label">HOW I WORK</p>' +
        '<div class="lp-process__step lp-process__step--question"><span class="lp-process__symbol" aria-hidden="true">?</span><span>question</span><small>01</small></div>' +
        '<div class="lp-process__step lp-process__step--design"><span class="lp-process__symbol" aria-hidden="true">↗</span><span>design</span><small>02</small></div>' +
        '<div class="lp-process__step lp-process__step--build"><span class="lp-process__symbol" aria-hidden="true">&lt;/&gt;</span><span>build</span><small>03</small></div>' +
        '<div class="lp-process__step lp-process__step--ship"><span class="lp-process__symbol" aria-hidden="true">↑</span><span>ship</span><small>04</small></div>';
      if (!processEntrancePlayed && window.matchMedia('(min-width: 1280px) and (prefers-reduced-motion: no-preference)').matches) {
        process.classList.add('lp-process--enter');
        processEntrancePlayed = true;
      }
      heroInner.appendChild(process);
    }
    var heroIntro = document.querySelector('.lh__p');
    var heroIntroText = 'I’m a product designer who also codes. For 12+ years, I’ve worked across AI, fintech, healthcare and marketplaces. Clarity first, then design, then code.';
    if (heroIntro && heroIntro.textContent !== heroIntroText) heroIntro.textContent = heroIntroText;
    if (heroIntro && !(heroIntro.nextElementSibling && heroIntro.nextElementSibling.classList.contains('lp-companies'))) {
      var companies = document.createElement('p');
      companies.className = 'lp-companies';
      companies.textContent = heroCompanies.join(' · ');
      heroIntro.insertAdjacentElement('afterend', companies);
    }
    arrangeCards();
    groupCards();
    buildCaseBrief();
    buildCaseDecisions();
    buildLab();
    buildPrinciples();
    refineAbout();
    var experience = document.querySelector('#experience .xp');
    if (experience && !experience.classList.contains('lp-timeline')) experience.classList.add('lp-timeline');
    updateNextProject();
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
