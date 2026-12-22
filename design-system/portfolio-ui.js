/* Portfolio presentation rules, shared by initial load and return navigation. */
(function () {
  function chooseActiveSection(sections, marker, atBottom) {
    if (!sections.length) return null;
    if (atBottom) return sections[sections.length - 1].id;
    var active = sections[0].id;
    sections.forEach(function (section) { if (section.top <= marker) active = section.id; });
    return active;
  }
  /* The opening plays once per visit, only on the home, and never under reduced motion. */
  function shouldPlayIntro(hash, alreadySeen, reducedMotion) {
    return !alreadySeen && !reducedMotion && (hash || '').indexOf('#/') !== 0;
  }
  /* The shell hides the page until this says the current home headline, or the case, is in place. */
  function canReveal(hash, headlineBuilt, casePresent) {
    return (hash || '').indexOf('#/') === 0 ? casePresent : headlineBuilt;
  }
  /* One divider pattern: a hairline as wide as the container, only between neighbouring sections that share a background; a colour change is its own divider. */
  function dividerPlan(sections) {
    var previous = null;
    return sections.map(function (section) {
      if (section.attached) return false;
      var divided = previous !== null && previous === section.bg;
      previous = section.bg;
      return divided;
    });
  }
  /* Built lives in LAB; visible cases follow the Work cards in a circular sequence. */
  var projectOrder = ['plazo-fijo', 'dialpad', 'yuda', 'kavak', 'shiftmed', 'plei', 'iunigo', 'pedidosya', 'clip'];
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
      ['One transcript, two audiences', 'Agents need focus and managers need visibility, so the live transcript became a third column that can be collapsed at any time.'],
      ['Semantic badges, not a new visual language', 'Call purposes became understandable at a glance by extending components people already recognized.'],
      ['One structured recap, not scattered AI outputs', 'Summary, action items and follow-up share a predictable hierarchy, so the conversation leads somewhere useful.']
    ],
    yuda: [
      ['Trust before action', 'Users struggled to trust who they were letting into their home, so verified badges and review summaries come before booking.'],
      ['Urgent jobs first for professionals', 'Switching between new requests and ongoing jobs made the next action unclear, so the dashboard surfaces what needs attention first.'],
      ['One design system for two apps', 'With two apps and a small team, inconsistency was a real risk, so I built the system from scratch, documented and ready for engineering.']
    ],
    kavak: [
      ['Decide together', 'A co-creation workshop with IT, Product, UX and Business set the problem statement, the scope and the priorities.'],
      ['Sketch in the open', 'Lo-fi designs lived on a shared Miro board, so the whole team could give feedback and start writing instructions for the devs early.'],
      ['Grow the Design System, not around it', 'Weekly check-ins with the Design System team kept the new section coherent with the app; its new components supported other teams in their own projects.']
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
  /* Lab page, lower part: one compact entry per experiment (where it started, two decisions, what is open) replaces the long decisions and still-moving sections, which stay in the DOM, hidden. */
  var labNotes = [
    { name: 'Filtro', kind: 'Coffee guide', image: 'assets/lab/filtro.webp', alt: 'Filtro on a phone: the headline, the search field, plan chips and the list by neighbourhood', href: 'https://filtro-ba.github.io/', cta: 'Visit Filtro',
      startLabel: 'Started from', start: 'Not knowing which café in Buenos Aires was worth the trip.',
      decisions: [
        ['A checked list, not a directory', 'Every café is checked before it goes in, and the list is deliberately narrow: the ones worth the trip. It opens as a list by neighbourhood, with chips for the plan you have in mind and the map as a mode you switch into.'],
        ['Your list stays on your phone', 'Saving a café is one tap on the heart, and the saved list lives in the browser, not in an account: no sign-up to keep a list of coffee shops.']
      ],
      open: 'Sign-in, so a saved list survives a new phone. As built, the list lives in the browser and dies with it.' },
    { name: 'Open Seat', kind: 'Job board', image: 'assets/lab/open-seat.webp', alt: 'Open Seat on a phone: the headline, the switch for jobs you can take from Argentina and the first job ads', href: 'https://open-seat.github.io/', cta: 'Visit Open Seat',
      startLabel: 'Started from', start: 'A job search where half the postings never say whether you can apply from Argentina.',
      decisions: [
        ['The first control is not a search field', 'It is a switch, solo los que puedo tomar desde Argentina, and it sits above the search box. Ads you cannot take are not deleted: they are counted on the index, so the number says how much is out there.'],
        ['It sends you to the source', 'Every ad says where it came from and how long ago it was seen, and tapping through opens the posting where it was published. There is no second application form to fill, and nothing that can quietly go stale.']
      ],
      open: 'Whether a posting can be applied to from Argentina is not stated by every source, so the board shows what it can prove and counts the rest rather than guessing.' },
    { name: 'REPS', kind: 'Gym log', image: 'assets/lab/reps.webp', alt: 'REPS on a phone: my routine for the day with three exercises, their sets and reps, and the button to start the workout', href: 'https://lalapicoroso.com/reps/prototype/', cta: 'Open the prototype',
      startLabel: 'The prompt it started from', start: '“an app to track my gym routine”', prompt: true,
      decisions: [
        ['One screen, one set', 'You are between sets, holding a phone, with about ten seconds of attention. The set you are on is already open, last time’s weight and reps are in the fields, and saving it moves you to the next set while the rest timer starts on its own.'],
        ['One screen at the door', 'The first version kept the whole log on the phone; the live one signs in with email and password so the log survives a new phone. That costs one screen at the door, and it is the trade I would make again.']
      ],
      open: 'A trainer dashboard: sharing a routine with a client and following that client’s records and sessions. That is the next build, not a redesign.' }
  ];
  if (typeof module !== 'undefined' && module.exports) module.exports = { shouldPlayIntro: shouldPlayIntro, canReveal: canReveal, dividerPlan: dividerPlan, chooseActiveSection: chooseActiveSection, nextProject: nextProject, projectOrder: projectOrder, getContent: function () { return { labNotes: labNotes, principles: principles, caseDecisions: caseDecisions }; } };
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
    'Food delivery · Project retrospective': 'Food delivery',
    'Fintech · Merchant loyalty program': 'Fintech',
    'Self-initiated · 2026': 'LAB'
  };
  var cardIndustries = {
    'plazo-fijo': 'Fintech', yuda: 'Marketplace', kavak: 'Fintech',
    dialpad: 'AI', plei: 'B2B SaaS', panda: 'Pet health',
    shiftmed: 'Healthcare', built: 'Digital products', iunigo: 'Insurance', pedidosya: 'Food delivery',
    clip: 'Fintech'
  };
  var projectTitles = {
    'plazo-fijo': 'Agentic term deposits', dialpad: 'Dialpad', yuda: 'Yuda',
    kavak: 'Kavak Capital', shiftmed: 'ShiftMed', plei: 'Plei',
    built: 'Design, then code.', iunigo: 'iúnigo, revisited.', pedidosya: 'PedidosYa', clip: 'Socios Clip'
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
    yuda: '12 people tested both apps; quoted results come from the 6 professionals.',
    kavak: 'In testing, 100% understood payment self-service; NPS rose significantly after the phased rollout reached all users.',
    plei: 'Qualitative feedback after implementation: fewer match-day errors and less manual tracking.',
    panda: '43-screen clickable prototype and a design system; user validation is next.',
    shiftmed: '30% relative increase in credentialing completion after the redesign.',
    built: 'Designed, coded and shipped three live products: Filtro, Open Seat and REPS.',
    iunigo: 'Shipped quote-flow fix: moved the phone-number request until after customers saw plans.',
    pedidosya: 'Shipped cart redesign, payment options and coupon system; no impact metrics survive.',
    clip: 'Final screens and a coded prototype of the level-up moment.'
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
      role: 'I led end-to-end product design for transcripts, call-purpose badges and AI summaries across desktop, iPad and mobile, within a cross-functional team.'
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
      role: 'As a freelance Lead Product Designer through a staffing agency, I redesigned credentialing, the mobile interface and the pay-access experience.'
    },
    built: {
      bet: 'Building products for my own needs would let me carry design decisions through to working software.',
      challenge: 'I needed a selective coffee guide, jobs open to applicants in Argentina and a replacement for my gym notebook.',
      role: 'I designed, coded and deployed all three products, learning the backend and deployment tools myself.'
    },
    iunigo: {
      work: 'Four shipped initiatives covered car quoting, surety and home insurance, and in-app statements and payments.',
      challenge: 'Customers left before seeing a quote price and called for help understanding when and how much to pay.',
      role: 'I facilitated quote-flow prioritization, redesigned rent-insurance and payment flows, and explored home insurance.'
    },
    pedidosya: {
      work: 'The cart redesign, more payment options and the coupon system of a food-delivery app.',
      challenge: 'A cart and checkout hold a changing basket, discounts, delivery, payment and drop-off details in very little space.',
      role: 'As a Senior Product Designer, I worked on the cart redesign, the payment options and the coupon system.'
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
  /* Owner-supplied compositions replace only the Work thumbnail, not case evidence. */
  function refineRetrospectiveThumbnails() {
    var artwork = {
      iunigo: ['https://lalapicoroso.com/assets/thumbnails/iunigo-devices.webp', 'iúnigo: payment review and instalment history on two phones'],
      pedidosya: ['https://lalapicoroso.com/assets/thumbnails/pedidosya-devices.webp', 'PedidosYa: checkout screen beside the back of an iPhone']
    };
    Object.keys(artwork).forEach(function (id) {
      var media = document.querySelector('#work a#' + id + ' > .iu-card-media');
      if (!media || media.querySelector('.lp-retro-art')) return;
      var image = document.createElement('img');
      image.className = 'lp-retro-art';
      image.src = artwork[id][0];
      image.alt = artwork[id][1];
      image.width = 960; image.height = 720; image.loading = 'lazy';
      media.classList.add('lp-retro-thumbnail');
      media.appendChild(image);
    });
  }
  /* LAB: Lala's self-initiated experiments live on their own page (the Built route), reached from the menu, not among the client cases. */
  var labRoute = '#/work/built';
  var labItems = [
    { name: 'Filtro', tag: 'Coffee guide', short: 'A café guide for Buenos Aires where every place is checked before it goes in.', text: 'I never knew which café in Buenos Aires was worth the trip, so I built a guide where every place is checked before it goes in. Save your own list in one tap, with no sign-up.', href: 'https://filtro-ba.github.io/', cta: 'Visit Filtro',
      art: '<div class="lab-ui lab-ui--stack"><span class="lab-ui__search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/></svg>Search a neighbourhood</span><span class="lab-ui__photo"></span><span class="lab-ui__head"><b>Negro Cueva de Café</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20s-7-4.400-7-9.500A4 4 0 0 1 12 8a4 4 0 0 1 7 2.500C19 15.600 12 20 12 20z"/></svg></span><span class="lab-ui__meta">Specialty coffee · Buenos Aires</span><span class="lab-ui__tags"><span class="lab-ui__chip">✓ Checked</span><span class="lab-ui__tag">Own roaster</span><span class="lab-ui__tag">Take away</span></span></div>' },
    { name: 'Open Seat', tag: 'Job board', short: 'Remote jobs you can actually apply to from Argentina, shown first.', text: 'Half the remote job postings never say if you can apply from Argentina. This board shows the ones you can take first, and sends you to the original posting.', href: 'https://open-seat.github.io/', cta: 'Visit Open Seat',
      art: '<div class="lab-ui"><span class="lab-ui__toggle"><span>Open from Argentina</span><i class="lab-ui__switch"></i></span><span class="lab-ui__job"><i class="lab-ui__avatar">F</i><span class="lab-ui__col"><b>Sr. AI Engineer</b><em>Remote · Full time</em></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 16 16 8M9 8h7v7"/></svg></span><span class="lab-ui__tags"><span class="lab-ui__chip">You can apply</span><span class="lab-ui__tag">Original posting</span></span><span class="lab-ui__job lab-ui__job--faint"><i class="lab-ui__avatar">G</i><span class="lab-ui__col"><b>Staff Software Engineer</b><em>Remote · Full time</em></span></span></div>' },
    { name: 'REPS', tag: 'Gym log', short: 'My gym notebook, replaced: last session’s weight and reps already filled in.', text: 'The replacement for my gym notebook. Last session’s weight and reps are already filled in, and the rest timer starts on its own when you save a set.', href: 'https://lalapicoroso.com/reps/prototype/', cta: 'Open the prototype',
      art: '<div class="lab-ui"><span class="lab-ui__head"><b>Hip Thrust</b><em class="lab-ui__meta">Set 2 of 4</em></span><span class="lab-ui__set lab-ui__set--done"><i>1</i><b>60 kg</b><b>× 10</b><em>✓</em></span><span class="lab-ui__set"><i>2</i><b>60 kg</b><b>× 10</b><em></em></span><span class="lab-ui__rest"><span class="lab-ui__timer"><i></i></span><em>rest 01:30</em></span><span class="lab-ui__btn">Save set</span></div>' }
  ];
  function buildLabNotes(main) {
    var decisions = main.querySelector('#decisions');
    [decisions, main.querySelector('#next')].forEach(function (node) { if (node && !node.classList.contains('lp-off')) node.classList.add('lp-off'); });
    if (!decisions || main.querySelector('.lp-lab-notes')) return;
    var section = element('section', 'lp-lab-notes');
    var wrap = element('div', 'cs-wrap');
    section.setAttribute('aria-label', 'What shaped each experiment');
    wrap.appendChild(element('p', 'lab-label', 'Notes · what shaped each one'));
    labNotes.forEach(function (note) {
      var entry = element('article', 'lab-note');
      var figure = element('figure', 'lab-note__shot');
      var image = document.createElement('img');
      var body = element('div', 'lab-note__body');
      var list = element('div', 'lab-note__decisions');
      var link = element('a', 'lab-card__link', note.cta);
      image.src = note.image; image.alt = note.alt; image.loading = 'lazy'; image.width = 390; image.height = 780;
      figure.appendChild(image);
      body.appendChild(element('p', 'lab-note__kind', note.kind));
      body.appendChild(element('h3', 'lab-note__name', note.name));
      body.appendChild(element('p', 'lab-note__label', note.startLabel));
      body.appendChild(element('p', note.prompt ? 'lab-note__start lab-note__start--prompt' : 'lab-note__start', note.start));
      note.decisions.forEach(function (decision) {
        var item = element('div', 'lab-note__decision');
        item.appendChild(element('h4', 'lab-note__title', decision[0]));
        item.appendChild(element('p', 'lab-note__text', decision[1]));
        list.appendChild(item);
      });
      body.appendChild(list);
      body.appendChild(element('p', 'lab-note__label', 'Not finished'));
      body.appendChild(element('p', 'lab-note__text', note.open));
      link.href = note.href; link.target = '_blank'; link.rel = 'noopener';
      body.appendChild(link);
      entry.appendChild(figure);
      entry.appendChild(body);
      wrap.appendChild(entry);
    });
    section.appendChild(wrap);
    decisions.before(section);
  }
  /* LAB has its own identity (black and white, mono type, one accent); the logo and cards are shared by its home access and its page. */
  function labLogo() {
    var logo = element('p', 'lab-logo');
    logo.innerHTML = '<span class="lab-logo__box">LAB</span><span class="lab-logo__caret" aria-hidden="true"></span>';
    return logo;
  }
  function labCards(onHome) {
    var list = element('ol', 'lab-cards');
    labItems.forEach(function (item) {
      var row = element('li', 'lab-card');
      var art = element(onHome ? 'a' : 'div', 'lab-card__art');
      var link = element('a', 'lab-card__link', onHome ? 'Read more' : item.cta);
      art.innerHTML = '<span class="lab-card__tag">' + item.tag + '</span>' + item.art;
      if (onHome) { art.href = labRoute; art.setAttribute('aria-label', item.name + ' in the Lab'); link.href = labRoute; }
      else { art.setAttribute('aria-hidden', 'true'); link.href = item.href; link.target = '_blank'; link.rel = 'noopener'; }
      row.appendChild(art);
      row.appendChild(element('h3', 'lab-card__name', item.name));
      row.appendChild(element('p', 'lab-card__text', onHome ? item.short : item.text));
      if (!onHome) row.appendChild(link);
      list.appendChild(row);
    });
    return list;
  }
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
      /* On the home page the scroll tracker owns the Lab link's state (it follows the #lab section). */
      if (onLab) {
        if (!link.classList.contains('lp-nav-active')) link.classList.add('lp-nav-active');
        if (link.getAttribute('aria-current') !== 'page') link.setAttribute('aria-current', 'page');
        Array.prototype.forEach.call(nav.querySelectorAll('a:not(.lp-nav-lab)[aria-current]'), function (other) { other.removeAttribute('aria-current'); });
      } else if (document.querySelector('main.pj')) {
        if (link.classList.contains('lp-nav-active')) link.classList.remove('lp-nav-active');
        if (link.hasAttribute('aria-current')) link.removeAttribute('aria-current');
      }
    }
    buildLabTeaser();
    var main = document.querySelector('main.pj');
    var hero = main && main.querySelector('.ed-hero');
    if (!onLab || !hero) return;
    if (main.getAttribute('data-lp-case') !== 'lab') main.setAttribute('data-lp-case', 'lab');
    /* The page is an index of experiments, not a client case: the case summary, chip, cover and decision recap stay hidden. */
    [hero.querySelector('.cs-eyebrow'), hero.querySelector('.ed-hero__grid'), main.querySelector('.ed-cover'), main.querySelector('.lp-decisions')].forEach(function (node) {
      if (node && !node.classList.contains('lp-off')) node.classList.add('lp-off');
    });
    var title = hero.querySelector('.ed-title');
    if (title && !hero.querySelector('.lab-logo')) {
      title.before(labLogo());
      title.after(element('p', 'lab-lede', 'Small products I design, code and ship myself. Each one started from something I needed.'));
    }
    buildLabNotes(main);
    if (main.querySelector('.lp-lab')) return;
    var section = element('section', 'lp-lab');
    var wrap = element('div', 'cs-wrap');
    section.setAttribute('aria-label', 'The experiments');
    wrap.appendChild(element('p', 'lab-label', 'Experiments · ' + labItems.length));
    wrap.appendChild(labCards(false));
    section.appendChild(wrap);
    var cover = main.querySelector('.ed-cover');
    (cover || hero).after(section);
  }
  /* Home access to LAB: a short section after Work, so scrolling passes through Lab in menu order. */
  function buildLabTeaser() {
    var work = document.querySelector('#root main:not(.pj) > #work');
    if (!work || document.getElementById('lab')) return;
    var section = element('section', 'section lab-home');
    var wrap = element('div', 'wrap');
    var head = element('h2', 'lab-home__title');
    var cta = element('a', 'lab-home__cta', 'Enter the Lab');
    section.id = 'lab';
    head.innerHTML = 'A free space for experiments I design, code and <span class="lab-mark">ship myself.</span>';
    cta.href = labRoute;
    wrap.appendChild(labLogo());
    wrap.appendChild(head);
    wrap.appendChild(element('p', 'lab-home__text', 'Small products built with AI, to try the ideas a client brief would never ask for.'));
    wrap.appendChild(labCards(true));
    wrap.appendChild(cta);
    section.appendChild(wrap);
    work.after(section);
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
    if (!decisions || projectOrder.indexOf(match[1]) !== -1) return;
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
      var id = link.classList.contains('lp-nav-lab') ? 'lab' : link.getAttribute('href').split('/').pop().replace(/^#/, '');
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
  /* Case rewrites hide the bundled app's nodes and add their own beside them; the app's nodes are never moved or removed. Every sentence restates the case's own text. */
  var plazoCase = {
    status: 'Proof of concept · not shipped',
    problem: [
      'The brief, from one of Argentina’s largest banks: “We want to explore new ways to encourage people to open a term deposit (<em>plazo fijo</em>) through our digital channels. Right now they can already do it, but we want to design an experience that goes beyond simply showing the product and builds more interest or intent to sign up.”',
      'A term deposit is simple on paper: you leave money in the bank for a fixed time and get it back with interest you know in advance. Still, many people keep their savings elsewhere, and in digital banking it competes against more agile options, like money market funds or interest-bearing accounts.',
      'There was no research, so I started with four hypotheses that could later be tested and proven wrong.'
    ],
    shift: [
      ['Findability', false, 'No need to look for it: the suggestion shows up on the home screen, when it matters.'],
      ['Value', true, 'Every suggestion says how much you earn in pesos and why it’s a good time.'],
      ['Triggers', false, 'It spots idle money, incoming paychecks, and upcoming maturities.'],
      ['Liquidity', true, 'It never touches a reserve you set, and shows where to get money if you need it.']
    ],
    decisions: [
      { title: '“Suggest” as the default trust level', image: 0,
        text: 'People choose how much the agent can do: notify them, suggest, or set up and renew within their rules. The rules are plain language: a reserve that is never touched, a preferred term, and what happens at maturity. “Suggest” is the default, so it had to earn trust without asking for it blindly.',
        not: 'A notify-only agent, which adds no value, or one that moves money without explicit consent.' },
      { title: 'A color, not a persona', image: 2,
        text: 'No avatar, no name: the agent speaks like the app. If something is aqua, the agent is saying or suggesting it; violet is for what the person confirms. This is a tool for serious financial decisions, not a companion.',
        not: 'A fake personality, which would erode exactly the trust the product needs.' },
      { title: 'The model talks, the bank owns the numbers',
        text: 'The model handles language: understanding what the person asks and explaining suggestions in plain words. Balances, rates, interest and dates always come from the bank’s systems. When an amount is missing or a request could mean two things, it asks one short question, with up to three quick answers.',
        not: 'A model that writes numbers, or one that guesses.' }
    ],
    flow: [
      { title: 'A suggestion that leads to action', image: 1,
        text: '“Set aside $300,000 for 30 days”: the title says what to do, and underneath come the interest, the payout date, what stays in the account and why it’s a good time. Amount and term can be changed with live numbers, before confirming with Face ID.' },
      { title: 'After setting it up', image: 3,
        text: 'When a deposit matures, the agent suggests renewing it and offers other options. “I need my money” shows what’s available first, then what’s being released, and only then early withdrawal. Everything the agent did lives in an activity log, with a switch to pause it.' }
    ],
    closing: 'The project ended at the proof of concept: nothing was shipped or measured. This is how I would validate it.'
  };
  function copyFigure(source, className) {
    var figure = element('figure', className);
    var image = document.createElement('img');
    image.src = source.src;
    image.alt = source.alt || '';
    image.loading = 'lazy';
    if (source.naturalWidth) { image.width = source.naturalWidth; image.height = source.naturalHeight; }
    figure.appendChild(image);
    return figure;
  }
  function off(node) { if (node) node.classList.add('lp-off'); }
  function caseBlock(item, index, images) {
    var block = element('div', 'lp-dec');
    if (index !== null) block.appendChild(element('span', 'lp-dec__num', '0' + (index + 1)));
    block.appendChild(element('h3', 'lp-dec__title', item.title));
    block.appendChild(element('p', 'lp-dec__text', item.text));
    if (item.not) {
      var instead = element('p', 'lp-dec__not');
      instead.appendChild(element('b', '', 'Instead of'));
      instead.appendChild(element('span', '', item.not));
      block.appendChild(instead);
    }
    if (item.image !== undefined && images[item.image]) block.appendChild(copyFigure(images[item.image], 'ed-shot ed-shot--bare ed-shot--strip lp-strip'));
    return block;
  }
  function refinePlazoCase() {
    var main = document.querySelector('main.pj');
    if (!main || !/^#\/work\/plazo-fijo/.test(window.location.hash)) return;
    if (main.getAttribute('data-lp-case') === 'plazo-fijo') return;
    var hero = main.querySelector('.ed-hero');
    var problem = main.querySelector('#problem');
    var pivot = main.querySelector('#pivot');
    var decisions = main.querySelector('#decisions');
    var outcomes = main.querySelector('#outcomes');
    var brief = hero && hero.querySelector('.lp-case-brief');
    if (!problem || !pivot || !decisions || !outcomes || !brief) return;
    main.setAttribute('data-lp-case', 'plazo-fijo');

    var cover = main.querySelector('.ed-cover img');
    var title = hero.querySelector('.ed-title');
    if (cover && title) {
      var coverFigure = copyFigure(cover, 'lp-cover');
      coverFigure.querySelector('img').loading = 'eager';
      coverFigure.querySelector('img').fetchPriority = 'high';
      title.after(coverFigure);
      off(main.querySelector('.ed-cover'));
    }
    Array.prototype.forEach.call(hero.querySelectorAll('.ed-meta > div'), function (row) {
      var term = row.querySelector('dt').textContent.trim();
      if (term === 'Role') off(row);
      if (term === 'Status') { row.querySelector('dd').textContent = plazoCase.status; row.classList.add('lp-meta-wide'); }
    });
    var prototype = main.querySelector('#prototype');
    if (prototype) {
      var jump = element('button', 'lp-jump', 'Try the prototype ↓');
      jump.type = 'button';
      jump.setAttribute('aria-label', 'Try the prototype');
      jump.addEventListener('click', function () { prototype.scrollIntoView({ behavior: 'smooth', block: 'start' }); });
      brief.after(jump);
    }

    ['#role', '#agent-decides', '#tradeoffs', '#design-system'].forEach(function (id) { off(main.querySelector(id)); });

    var oldLead = problem.querySelector('.ed-lead');
    if (oldLead) {
      var lead = element('div', 'ed-lead');
      plazoCase.problem.forEach(function (text) { var p = document.createElement('p'); p.innerHTML = text; lead.appendChild(p); });
      oldLead.after(lead);
      off(oldLead);
    }

    var shots = main.querySelectorAll('#exploration figure.ed-shot');
    if (shots.length === 2) {
      var pair = element('div', 'lp-pair');
      Array.prototype.forEach.call(shots, function (shot) {
        var copy = copyFigure(shot.querySelector('img'), 'lp-pair__item');
        copy.appendChild(element('figcaption', '', shot.querySelector('figcaption').textContent));
        pair.appendChild(copy);
        off(shot);
      });
      shots[0].before(pair);
    }

    var cards = pivot.querySelector('.ed-methods');
    if (cards) {
      var table = element('div', 'lp-shift');
      table.setAttribute('role', 'table');
      table.setAttribute('aria-label', 'What each approach answered');
      var head = element('div', 'lp-shift__row lp-shift__row--head');
      head.setAttribute('role', 'row');
      ['Hypothesis', 'Guided flow', 'Agent'].forEach(function (label) { var cell = element('span', '', label); cell.setAttribute('role', 'columnheader'); head.appendChild(cell); });
      table.appendChild(head);
      plazoCase.shift.forEach(function (row) {
        var line = element('div', 'lp-shift__row');
        line.setAttribute('role', 'row');
        var name = element('b', 'lp-shift__name', row[0]);
        var before = element('span', 'lp-shift__before' + (row[1] ? ' lp-shift__before--yes' : ''), row[1] ? 'Answered' : 'Not answered');
        var after = element('span', 'lp-shift__after', row[2]);
        [name, before, after].forEach(function (cell) { cell.setAttribute('role', 'cell'); line.appendChild(cell); });
        table.appendChild(line);
      });
      cards.after(table);
      off(cards);
    }

    var blocks = decisions.querySelectorAll('.ed-sub-block');
    if (blocks.length) {
      var images = Array.prototype.map.call(blocks, function (block) { return block.querySelector('img'); });
      var list = element('div', 'lp-dec-list');
      plazoCase.decisions.forEach(function (item, index) { list.appendChild(caseBlock(item, index, images)); });
      list.appendChild(element('p', 'lp-dec-list__label', 'How it plays out'));
      plazoCase.flow.forEach(function (item) { list.appendChild(caseBlock(item, null, images)); });
      blocks[blocks.length - 1].after(list);
      Array.prototype.forEach.call(blocks, off);
    }

    if (prototype) {
      var heading = prototype.querySelector('.ed-h2');
      if (heading) {
        var newHeading = element('h2', 'ed-h2');
        newHeading.innerHTML = 'Try the <span class="accent">prototype.</span>';
        heading.after(newHeading);
        off(heading);
      }
      var systemLink = main.querySelector('#design-system .cs-proto__open');
      var open = prototype.querySelector('.cs-proto__open');
      if (systemLink && open) open.after(systemLink.cloneNode(true));
    }

    var intro = outcomes.querySelector('.ed-band__intro');
    if (intro) intro.textContent = plazoCase.closing;
    var states = main.querySelector('#states');
    if (states) {
      var detail = element('details', 'lp-state-detail');
      detail.appendChild(element('summary', '', 'Explore the states and edge cases'));
      var stateBody = states.querySelector('.cs-wrap');
      if (stateBody) detail.appendChild(stateBody.cloneNode(true));
      decisions.querySelector('.cs-wrap').appendChild(detail);
      off(states);
    }
  }
  function refineDialpadCase() {
    var main = document.querySelector('main.pj');
    if (!main || !/^#\/work\/dialpad/.test(window.location.hash)) return;
    if (main.getAttribute('data-lp-case') === 'dialpad') return;
    var hero = main.querySelector('.ed-hero');
    var cover = main.querySelector('.ed-cover');
    var problem = main.querySelector('#problem');
    var research = main.querySelector('#research');
    var dives = main.querySelectorAll('#deep-dive .ed-dive');
    var prototype = main.querySelector('#prototype');
    var principles = main.querySelector('#principles');
    var results = main.querySelector('#results');
    var learnings = main.querySelector('#learnings');
    if (!hero || !cover || !problem || !research || dives.length !== 3 || !prototype || !principles || !results || !learnings) return;
    main.setAttribute('data-lp-case', 'dialpad');

    /* The opening asks the product question; scope stays scannable and the launched status is explicit. */
    var brief = hero.querySelector('.lp-case-brief');
    if (brief) {
      var opening = element('div', 'lp-case-opening');
      opening.appendChild(element('p', 'lp-case-opening__label', 'The question behind the work'));
      opening.appendChild(element('p', 'lp-case-opening__question', 'How can AI help people stay present in a conversation—and still leave with clarity?'));
      opening.appendChild(element('p', 'lp-case-opening__role', 'I led end-to-end product design for transcripts, call-purpose badges and AI summaries across desktop, iPad and mobile, within a cross-functional team.'));
      brief.after(opening);
      off(brief);
    }
    var outcome = hero.querySelector('.ed-outcome');
    if (outcome) off(outcome);
    var heroGrid = hero.querySelector('.ed-hero__grid');
    if (heroGrid) {
      var status = element('p', 'lp-case-status');
      status.appendChild(element('span', 'lp-case-status__dot', ''));
      status.appendChild(document.createTextNode('Launched product · desktop, iPad and mobile'));
      heroGrid.after(status);
    }

    function storySection(className, label, title) {
      var section = element('section', className);
      var wrap = element('div', 'cs-wrap');
      wrap.appendChild(element('p', 'lp-dp-label', label));
      wrap.appendChild(element('h2', 'lp-dp-title', title));
      section.appendChild(wrap);
      return { section: section, wrap: wrap };
    }

    /* Context and research now answer one question together instead of opening two disconnected sections. */
    var context = storySection('lp-dp-context', '01 · The tension', 'A conversation needs your attention. The workflow asks for more.');
    var contextGrid = element('div', 'lp-dp-context__grid');
    var problemCopy = problem.querySelector('.ed-lead');
    var researchCopy = research.querySelector('.ed-lead > p');
    if (problemCopy) contextGrid.appendChild(element('p', 'lp-dp-context__lead', problemCopy.textContent.trim()));
    if (researchCopy) contextGrid.appendChild(element('p', 'lp-dp-context__research', researchCopy.textContent.trim()));
    context.wrap.appendChild(contextGrid);
    var methods = research.querySelector('.ed-methods');
    if (methods) {
      var methodList = methods.cloneNode(true);
      methodList.classList.add('lp-dp-methods');
      context.wrap.appendChild(methodList);
    }
    context.wrap.appendChild(element('p', 'lp-dp-bridge', 'That framing led to three connected design decisions.'));

    var chapterCopy = [
      {
        title: 'Make room for the conversation.',
        bridge: 'Once people could stay with the call, they also needed to understand how the AI interpreted it.'
      },
      {
        title: 'Make the AI’s reading understandable at a glance.',
        bridge: 'Understanding the call was only half the job. The output also had to help with what came next.'
      },
      {
        title: 'Turn the call into a useful next step.',
        bridge: 'The interactions stayed familiar because the decisions extended the same underlying system.'
      }
    ];
    var chapters = Array.prototype.map.call(dives, function (dive, index) {
      var originalTitle = dive.querySelector('.ed-h2');
      var feature = originalTitle ? originalTitle.textContent.trim().replace(/\.$/, '') : '';
      var chapter = storySection('lp-dp-decision lp-dp-decision--' + (index + 1), '0' + (index + 2) + ' · ' + feature, chapterCopy[index].title);
      var grid = dive.querySelector('.ed-dive__grid');
      var rows = grid ? grid.querySelectorAll('.ed-gcd > div') : [];
      if (rows.length === 3) {
        var reasoning = element('div', 'lp-dp-reasoning');
        [[rows[1], 'The tension', 'lp-dp-reasoning__challenge'], [rows[2], 'The decision', 'lp-dp-reasoning__decision']].forEach(function (pair) {
          var block = element('div', pair[2]);
          block.appendChild(element('p', 'lp-dp-reasoning__label', pair[1]));
          var copy = pair[0].querySelector('dd');
          block.appendChild(element('p', 'lp-dp-reasoning__text', copy ? copy.textContent.trim() : ''));
          reasoning.appendChild(block);
        });
        chapter.wrap.appendChild(reasoning);
      }
      var figure = dive.querySelector('figure');
      if (figure) {
        var evidence = figure.cloneNode(true);
        evidence.classList.add('lp-dp-evidence');
        evidence.querySelectorAll('[id]').forEach(function (node) { node.removeAttribute('id'); });
        chapter.wrap.appendChild(evidence);
      }
      chapter.wrap.appendChild(element('p', 'lp-dp-bridge', chapterCopy[index].bridge));
      return chapter.section;
    });

    /* Only presentation siblings move into the story; every bundled node stays mounted and is hidden in place. */
    var anchor = cover;
    [context.section].concat(chapters).forEach(function (section) {
      anchor.after(section);
      anchor = section;
    });

    var prototypeLabel = prototype.querySelector('.ed-label');
    if (prototypeLabel) prototypeLabel.textContent = 'The flow';
    var prototypeTitle = prototype.querySelector('.ed-h2');
    if (prototypeTitle) prototypeTitle.textContent = 'From the call to a clear next step.';

    /* Principles and contributions explain the same consequence: the work became reusable beyond one feature. */
    var system = storySection('lp-dp-system', '05 · The system behind the decisions', 'The patterns had to outlive the feature.');
    var systemIntro = element('p', 'lp-dp-system__intro', 'Five principles guided the interactions. Extending the Design System made those decisions recognizable, reusable and easier for other teams to ship.');
    system.wrap.appendChild(systemIntro);
    var principleItems = principles.querySelectorAll('.ed-band__list > li');
    var principleList = element('ol', 'lp-dp-principles');
    Array.prototype.forEach.call(principleItems, function (item, index) {
      var row = element('li');
      var title = item.querySelector('b span');
      var reason = item.querySelector(':scope > span');
      row.appendChild(element('span', 'lp-dp-principles__num', '0' + (index + 1)));
      row.appendChild(element('p', 'lp-dp-principles__text', title ? title.textContent.trim() : item.textContent.trim()));
      if (reason) row.appendChild(element('p', 'lp-dp-principles__reason', reason.textContent.trim()));
      principleList.appendChild(row);
    });
    system.wrap.appendChild(principleList);
    var contributions = element('div', 'lp-dp-contributions');
    [
      ['Human-AI interaction guidelines', 'I contributed to guidance adopted across the product org.'],
      ['Reusable AI patterns', 'My Design System contributions helped other teams ship AI features with consistent patterns.']
    ].forEach(function (item) {
      var block = element('div');
      block.appendChild(element('h3', '', item[0]));
      block.appendChild(element('p', '', item[1]));
      contributions.appendChild(block);
    });
    system.wrap.appendChild(contributions);

    var result = storySection('lp-dp-results', '06 · Launched product · team outcome', 'The design reached everyday conversations.');
    var resultRow = element('div', 'lp-dp-result');
    resultRow.appendChild(element('strong', 'lp-dp-result__number', '100K+'));
    resultRow.appendChild(element('p', 'lp-dp-result__text', 'users with real-time transcription and AI summaries, across web and mobile.'));
    result.wrap.appendChild(resultRow);
    prototype.after(system.section);
    system.section.after(result.section);

    [problem, research, main.querySelector('#journey'), main.querySelector('#deep-dive'), principles, results].forEach(function (node) { if (node) off(node); });
    ['.ed-label', '.ed-h2', '.ed-learn'].forEach(function (selector) { off(learnings.querySelector(selector)); });
  }
  function refineYudaCase() {
    var main = document.querySelector('main.pj');
    if (!main || !/^#\/work\/yuda/.test(window.location.hash)) return;
    if (main.getAttribute('data-lp-case') === 'yuda') return;
    var problem = main.querySelector('#problem');
    var research = main.querySelector('#research');
    var design = main.querySelector('#design');
    var system = main.querySelector('#system .yd');
    var prototype = main.querySelector('#prototype');
    var results = main.querySelectorAll('#testing .ed-result');
    var outcomes = main.querySelector('#outcomes');
    var nextSteps = main.querySelector('#next-steps');
    if (!problem || !research || !design || !system || !prototype || !results.length || !outcomes || !nextSteps) return;
    main.setAttribute('data-lp-case', 'yuda');
    main.removeAttribute('data-lp-system');

    /* The same people moved from interviews to prototype tests, each group on its own app. */
    var researchLead = research.querySelector('.ed-lead > p');
    if (researchLead) {
      var revisedResearchLead = element('p', researchLead.className, 'We started by understanding both sides of the marketplace in Asunción, then returned to the same people to test the flows designed for them.');
      researchLead.after(revisedResearchLead);
      off(researchLead);
    }
    var testingLead = main.querySelector('#testing .ed-lead');
    if (testingLead) {
      var originalTestingLead = testingLead.querySelector('p');
      if (originalTestingLead) {
        var revisedTestingLead = element('p', originalTestingLead.className, 'The same twelve people we interviewed tested the high-fidelity prototypes, each group on its own app. The numbers come from the professional app, where the riskiest task lived: quoting.');
        originalTestingLead.after(revisedTestingLead);
        off(originalTestingLead);
      }
      testingLead.appendChild(element('p', 'lp-outcomes__group', 'Twelve people took part: 6 users tested the user app and 6 professionals tested the professional app. The figures below come from the 6 professionals and are rounded.'));
    }
    var testedLabel = main.querySelector('#testing .ed-testmeta dt');
    if (testedLabel) testedLabel.textContent = 'Professional app: what we tested';

    /* Describe the design requirement, not an unmeasured response-rate effect. */
    Array.prototype.forEach.call(design.querySelectorAll('p'), function (paragraph) {
      if (paragraph.textContent.indexOf('hurt response rates') === -1) return;
      var revised = element('p', paragraph.className, 'Professionals needed to switch between new requests and ongoing jobs. The dashboard needed to make the next action clear. I designed it to surface urgent actions first, with a streamlined quoting flow and visit scheduling.');
      paragraph.after(revised);
      off(paragraph);
    });

    /* All three test results sit beside the headline, with their real evidence and launch status. */
    var outcome = main.querySelector('.ed-hero .ed-outcome');
    var first = outcome && outcome.querySelector('.ed-outcome__v');
    if (first) {
      var list = element('div', 'lp-outcomes');
      list.appendChild(element('p', 'lp-outcomes__group', '12 participants (6 users, 6 professionals) · quoted results from the 6 professionals · rounded percentages'));
      Array.prototype.forEach.call(results, function (result) {
        var row = element('p', 'ed-outcome__v');
        row.appendChild(element('span', 'ed-outcome__num', result.querySelector('.ed-result__num').textContent));
        row.appendChild(document.createTextNode(' ' + result.querySelector('.ed-result__what').textContent));
        list.appendChild(row);
      });
      first.after(list);
      off(first);
      var label = outcome.querySelector('.ed-outcome__k');
      if (label) label.textContent = 'Usability tests · unlaunched';
    }

    /* The goals restate the research findings; keep only what was designed. */
    var goals = problem.querySelectorAll('.ed-goals > div');
    if (goals.length === 2) off(goals[0]);

    /* Keep the observed research needs; drop-off and activation were never measured after launch. */
    var findings = research.querySelector('.ed-valid__list');
    if (findings) {
      var observed = element('ul', 'ed-list ed-valid__list');
      Array.prototype.slice.call(findings.children, 0, 2).forEach(function (finding) {
        observed.appendChild(finding.cloneNode(true));
      });
      findings.after(observed);
      off(findings);
    }

    /* These three chips repeat the key decisions listed above the section. */
    off(design.querySelector('.ed-sub-block .ed-list--3'));

    /* The videos now introduce the evidence, and their section participates in the same numbering. */
    var prototypeWrap = prototype.querySelector('.cs-wrap');
    if (prototypeWrap && !prototypeWrap.querySelector(':scope > .ed-label')) prototypeWrap.prepend(element('p', 'ed-label', ''));

    /* Keep preference descriptive; a prototype test is not evidence of adoption. */
    Array.prototype.forEach.call(results, function (result) {
      var why = result.querySelector('.ed-result__why');
      if (!why || why.textContent.indexOf('A strong signal') === -1) return;
      var revisedWhy = element('p', why.className, 'This reflects stated preference during a prototype test, not adoption or product-market fit.');
      why.after(revisedWhy);
      off(why);
    });
    var stuck = main.querySelector('#testing .ed-after-test p');
    if (stuck) {
      var revisedStuck = element('p', stuck.className, 'Research had already shown that professionals work through real-time back-and-forth, WhatsApp style. The first version shipped to testing without a chat: time was short and it wasn’t technically feasible yet. Testing showed the cost of that decision. Professionals needed more job details to quote accurately, and a direct way to ask for them. The next iteration needs a conversation before quoting, without leaving the app.');
      stuck.after(revisedStuck);
      off(stuck);
    }

    /* Keep the later system proposal separate from the built system and the tested narrative. */
    var proposal = element('section', 'lp-yuda-proposal lp-narrative-section');
    proposal.id = 'system-proposal';
    var proposalWrap = element('div', 'cs-wrap');
    proposalWrap.appendChild(element('p', 'ed-label', '09 · Planned refinement, completed later'));
    proposalWrap.appendChild(element('h2', 'ed-h2', 'A proposed refinement, separate from the tested version.'));
    proposalWrap.appendChild(element('p', 'ed-lead', 'This direction was already planned and underway during the project, but we did not get to complete it then. I finished the refinement afterwards. It is presented here separately from the version tested with participants.'));
    var proposalBody = system.cloneNode(true);
    proposalBody.classList.add('lp-yuda-proposal__body');
    Array.prototype.forEach.call(proposalBody.querySelectorAll('[id]'), function (node) { node.removeAttribute('id'); });
    proposalWrap.appendChild(proposalBody);
    proposal.appendChild(proposalWrap);
    nextSteps.after(proposal);
    off(system);
    if (proposalBody.querySelectorAll('.yd-block').length > 1) {
      var more = element('button', 'lp-more', 'See the full system proposal');
      more.type = 'button';
      more.setAttribute('aria-expanded', 'false');
      more.addEventListener('click', function () {
        var open = proposal.getAttribute('data-lp-proposal') === 'open';
        if (open) proposal.removeAttribute('data-lp-proposal'); else proposal.setAttribute('data-lp-proposal', 'open');
        more.setAttribute('aria-expanded', String(!open));
        more.textContent = open ? 'See the full system proposal' : 'Show less';
        if (open) more.scrollIntoView({ block: 'center' });
      });
      proposalBody.after(more);
    }

    /* Do not present designed trust signals as a measured effect. */
    var intro = outcomes.querySelector('.ed-band__intro');
    if (intro) {
      var refinedIntro = element('p', 'ed-band__intro', 'Yuda was never launched. The prototype tests covered usability and perceived value; they did not establish whether verified profiles, reviews or fair ratings increased trust.');
      intro.after(refinedIntro);
      off(intro);
    }
    off(outcomes.querySelector('.ed-band__cols'));

    /* Activation remains a future measure, not a result or a promised launch. */
    var learn = nextSteps.querySelector('.ed-learn');
    if (learn) {
      var future = learn.cloneNode(true);
      var activation = future.querySelector('li b span');
      if (activation) activation.textContent = 'Measure activation if the product launches.';
      learn.after(future);
      off(learn);
    }
  }
  function refineKavakCase() {
    var main = document.querySelector('main.pj');
    if (!main || !/^#\/work\/kavak/.test(window.location.hash)) return;
    if (main.getAttribute('data-lp-case') === 'kavak') return;
    var problem = main.querySelector('#problem');
    var design = main.querySelector('#design');
    var outcomes = main.querySelector('#outcomes');
    var results = main.querySelectorAll('#research .ed-result');
    if (!problem || !design || !outcomes || !results.length) return;
    main.setAttribute('data-lp-case', 'kavak');

    /* Test results and the post-launch signal sit beside the headline, each labelled as what it is. */
    var outcome = main.querySelector('.ed-hero .ed-outcome');
    var first = outcome && outcome.querySelector('.ed-outcome__v');
    var signal = outcomes.querySelector('.ed-band__list li > span');
    if (first) {
      var list = element('div', 'lp-outcomes');
      list.appendChild(element('p', 'lp-outcomes__group', '16 interviews and usability tests · percentages rounded'));
      Array.prototype.forEach.call(results, function (result) {
        var row = element('p', 'ed-outcome__v');
        row.appendChild(element('span', 'ed-outcome__num', result.querySelector('.ed-result__num').textContent));
        row.appendChild(document.createTextNode(' ' + result.querySelector('.ed-result__what').textContent));
        list.appendChild(row);
      });
      if (signal) {
        list.appendChild(element('p', 'lp-outcomes__group', 'After launch · September 2022'));
        list.appendChild(element('p', 'lp-outcomes__plain', signal.textContent));
      }
      first.after(list);
      off(first);
      var label = outcome.querySelector('.ed-outcome__k');
      if (label) label.textContent = 'Usability research · CDMX';
    }

    var researchLead = main.querySelector('#research .ed-valid .ed-lead p');
    if (researchLead) {
      researchLead.appendChild(document.createTextNode(' Percentages are rounded; the 16 participants formed the general research base.'));
    }

    /* The goals restate the brief; keep only what was designed. */
    var goals = problem.querySelectorAll('.ed-goals > div');
    if (goals.length === 2) off(goals[0]);

    /* The third block repeats a key decision word for word and has no image. */
    var blocks = design.querySelectorAll('.ed-sub-block');
    var heading = design.querySelector('.ed-h2');
    if (blocks.length === 3 && heading) {
      off(blocks[2]);
      heading.after(element('h2', 'ed-h2', 'How the section took shape.'));
      off(heading);
    }

    /* The closing lists what changed; it holds no learnings. */
    var closing = outcomes.querySelector('.ed-h2');
    if (closing) {
      var title = element('h2', 'ed-h2');
      title.innerHTML = 'What <span class="accent">changed.</span>';
      closing.after(title);
      off(closing);
    }
  }
  function refineShiftmedCase() {
    var main = document.querySelector('main.pj');
    if (!main || !/^#\/work\/shiftmed/.test(window.location.hash)) return;
    if (main.getAttribute('data-lp-case') === 'shiftmed') return;
    var problem = main.querySelector('#problem');
    if (!problem || !main.querySelector('#decisions')) return;
    main.setAttribute('data-lp-case', 'shiftmed');

    /* The industry already shows in the chip above the title; make the engagement precise. */
    Array.prototype.forEach.call(main.querySelectorAll('.ed-hero .ed-meta > div'), function (row) {
      var term = row.querySelector('dt');
      if (!term) return;
      if (term.textContent.trim() === 'Industry') off(row);
      if (term.textContent.trim() === 'Context') {
        var value = row.querySelector('dd');
        if (value) value.textContent = 'Freelance · via staffing agency';
      }
    });

    /* Keep the verified metric precise and separate post-launch results from prototype feedback. */
    var heroOutcome = main.querySelector('.ed-hero .ed-outcome__v');
    if (heroOutcome) {
      heroOutcome.textContent = '';
      heroOutcome.appendChild(element('span', 'ed-outcome__num', '30%'));
      heroOutcome.appendChild(document.createTextNode(' relative increase in credentialing completion after the redesign.'));
    }
    var outcomeCopy = {
      'Higher credentialing completion': ['Higher credentialing completion', '30% relative increase in credentialing completion after the redesign.'],
      'More engagement': ['Clearer prototype interactions', 'Usability tests informed changes to interaction and navigation before launch.'],
      'User satisfaction': ['Positive qualitative signals', 'Heavy users and caregivers responded positively in interviews; internal users gave prototype feedback.']
    };
    Array.prototype.forEach.call(main.querySelectorAll('#outcomes .ed-band__list li'), function (item) {
      var heading = item.querySelector('b span');
      var copy = item.querySelector('b + span');
      if (!heading || !copy || !outcomeCopy[heading.textContent.trim()]) return;
      var replacement = outcomeCopy[heading.textContent.trim()];
      heading.textContent = replacement[0];
      copy.textContent = replacement[1];
    });

    /* The goals restate the brief; keep only what was designed. */
    var goals = problem.querySelectorAll('.ed-goals > div');
    if (goals.length === 2) off(goals[0]);

    /* The three generic steps repeat the research paragraph above them. */
    off(main.querySelector('#process'));
  }
  function refinePleiCase() {
    var main = document.querySelector('main.pj');
    if (!main || !/^#\/work\/plei/.test(window.location.hash)) return;
    if (main.getAttribute('data-lp-case') === 'plei') return;
    var problem = main.querySelector('#problem');
    var design = main.querySelector('#design');
    var outcomes = main.querySelector('#outcomes');
    var heroGrid = main.querySelector('.ed-hero__grid');
    if (!problem || !design || !outcomes || !heroGrid) return;
    main.setAttribute('data-lp-case', 'plei');

    /* Plei has no precise metrics: lead with its own qualitative signals, clearly labelled. */
    var outcome = element('div', 'ed-outcome');
    outcome.appendChild(element('p', 'ed-outcome__k', 'Outcome'));
    var summary = element('div', 'lp-outcomes');
    summary.appendChild(element('p', 'lp-outcomes__group', 'Qualitative signals · no precise metrics'));
    summary.appendChild(element('p', 'lp-outcomes__plain', 'Less manual tracking, faster check-in, and positive feedback on clarity and ease of use.'));
    outcome.appendChild(summary);
    heroGrid.after(outcome);

    /* The goals restate the bet and the key decisions; keep what was designed. */
    var goals = problem.querySelectorAll('.ed-goals > div');
    if (goals.length === 2) off(goals[0]);

    /* The generic process repeats the research and implementation story. */
    off(main.querySelector('#process'));

    /* These three bullets repeat the second key decision at the top of the case. */
    var responsive = design.querySelector('.ed-sub-block');
    off(responsive && responsive.querySelector('.ed-list--3'));

    /* The closing has two different kinds of content; name each column. */
    var lists = outcomes.querySelectorAll('.ed-band__list');
    if (lists.length === 2) {
      lists[0].classList.add('lp-outcome-list');
      lists[1].classList.add('lp-learning-list');
    }
  }
  function refineIunigoCase() {
    if (!/^#\/work\/iunigo(?:$|\/)/.test(window.location.hash)) return;
    var main = document.querySelector('main.pj');
    if (!main || main.getAttribute('data-lp-iunigo') === 'ready') return;
    main.setAttribute('data-lp-case', 'iunigo');
    main.setAttribute('data-lp-iunigo', 'ready');
    var title = main.querySelector('.ed-title');
    if (title) {
      var revisedTitle = element('h1', 'ed-title lp-iunigo-title', 'iúnigo: four launches, ');
      revisedTitle.appendChild(element('span', 'accent', 'revisited six years later.'));
      title.after(revisedTitle);
      off(title);
    }
    function replaceLead(sectionId, index, text) {
      var section = main.querySelector('#' + sectionId);
      var leads = section && section.querySelectorAll('.ed-lead:not(.lp-iunigo-copy)');
      var original = leads && leads[index];
      if (!original) return;
      var copy = element('p', 'ed-lead lp-iunigo-copy', text);
      original.after(copy);
      off(original);
    }
    replaceLead('setting', 0, 'From June 2019 to October 2020, I worked as a Senior Product Designer at iúnigo in Argentina. This retrospective connects four shipped initiatives through three chapters: car quoting; surety and home insurance; and in-app statements and payments. The surviving material shows the decisions and delivered designs, not a complete record of every shipped implementation.');
    replaceLead('workshop', 1, 'The team moved the mandatory phone-number step until after customers had seen the plans. Drop-off fell, and we could see it in Amplitude at the time. I no longer have the figure or a baseline export, so this remains a qualitative result, not a quantified or isolated causal claim.');
    replaceLead('caucion', 0, 'I redesigned Seguro de Caución, the surety-insurance flow for renting a home, and explored Home insurance as a separate new-product opportunity. Both reached launch. The surviving Caución material includes a landing page and a five-screen quote flow. For Home insurance, I worked on a landing across five breakpoints, from 320 to 1680 pixels; I do not have a surviving capture to show here.');
    replaceLead('statement', 0, 'Clients called the contact centre because they did not know when to pay or how much, and paying required leaving the app. I worked from call themes and research, ran usability tests and redesigned the statement and payment flow. The initiative launched, but the final implementation differed from the designs I handed over.');
    replaceLead('payments', 0, 'These are the eight screens I delivered, not screenshots of the final app. The design connects the next instalment, history, receipt, methods, preferences, review, status and an overdue state. The shipped statement used accordions and kept overdue and current instalments in the same list. I also worked on the state labels and Argentine money formatting; the wording itself was not separately tested.');
    var wrap = main.querySelector('#setting .cs-wrap');
    if (wrap) {
      var note = element('aside', 'lp-iunigo-evidence');
      note.appendChild(element('h3', '', 'What shipped — and what this case can show.'));
      note.appendChild(element('p', '', 'Car quotation, surety insurance, Home insurance, and statements and payments all launched. The quote-flow result is qualitative; the payment screens below document my delivered design; Home insurance has no surviving capture in this case.'));
      wrap.appendChild(note);
    }
    var cover = main.querySelector('.iu-hero');
    if (cover) {
      var caption = element('figcaption', 'lp-iunigo-cover-caption', 'Delivered payment designs · the final app used a different structure.');
      cover.after(caption);
    }
  }
  function refinePedidosyaCase() {
    if (!/^#\/work\/pedidosya(?:$|\/)/.test(window.location.hash)) return;
    var main = document.querySelector('main.pj');
    if (!main || main.getAttribute('data-lp-pedidosya') === 'ready') return;
    main.setAttribute('data-lp-case', 'pedidosya');

    /* Match the other retrospectives: working context and team are more useful than container labels. */
    var metaChanges = {
      Platform: ['Context', 'Full-time'],
      Format: ['Team', 'Product Owner · Content Designer · Back-end and Front-end Developers']
    };
    main.querySelectorAll('.ed-hero .ed-meta > div').forEach(function (row) {
      var label = row.querySelector('dt');
      var value = row.querySelector('dd');
      var change = label && metaChanges[label.textContent.trim()];
      if (!change || !value) return;
      label.textContent = change[0];
      value.textContent = change[1];
    });

    /* Name the evidence without reconstructing findings or assigning outcomes to individual screens. */
    var evidence = main.querySelector('#setting .lp-iunigo-evidence');
    if (evidence) {
      var evidenceTitle = evidence.querySelector('h3');
      var evidenceCopy = evidence.querySelector('p');
      if (evidenceTitle) evidenceTitle.textContent = 'Evidence, decisions and limits.';
      if (evidenceCopy) evidenceCopy.textContent = 'Product data and usability testing informed the cart, checkout and coupon decisions. The original metrics, test samples and detailed findings are not in the surviving material, so this account does not assign a result to any one screen. The cart redesign, payment options and coupon system shipped, although the live app may have differed in details. No impact measurements survive; the amounts in these design files are sample values and do not add up to the total shown.';
    }

    /* Close on a transferable design principle, distinct from the descriptive recap above it. */
    var retrospective = main.querySelector('#retrospective .cs-wrap');
    if (retrospective) {
      var learning = element('aside', 'lp-iunigo-evidence lp-py-learning');
      learning.appendChild(element('h3', '', 'The principle I would carry forward.'));
      learning.appendChild(element('p', '', 'A short checkout is not necessarily a clear one. Show the cost, surface constraints early and let people change their choices without starting over.'));
      retrospective.appendChild(learning);
    }
    main.setAttribute('data-lp-pedidosya', 'ready');
  }
  var narrativeCases = {
    pedidosya: {
      question: 'How could the cost of an order be clear, and still editable, before the last tap?',
      status: 'Shipped · retrospective with no surviving impact metrics',
      sections: {}
    },
    iunigo: {
      question: 'How could insurance feel clearer before buying — and when it was time to pay?',
      status: 'Four initiatives shipped · retrospective with partial surviving evidence',
      sections: {
        setting: ['01 · Scope and evidence', 'Four launches. Three connected stories.'],
        quote: ['02 · Car quotation', 'People were asked for a phone number before seeing a price.'],
        workshop: ['From evidence to alignment', 'One workshop. A smaller change worth shipping.'],
        caucion: ['03 · Surety and home insurance', 'Two new products, with different surviving evidence.'],
        statement: ['04 · Statements and payments', 'Make the amount, the due date and the next action clear.'],
        payments: ['05 · The delivered design', 'Eight screens. One payment journey.'],
        retrospective: ['06 · Looking back', 'What I would carry into the next project.']
      }
    },
    'plazo-fijo': {
      question: 'How might a bank help people set money aside without making them feel they lose control?',
      status: 'Proof of concept · not shipped or measured',
      sections: {
        problem: ['01 · The brief', 'The product was available. The motivation wasn’t.'],
        exploration: ['02 · First exploration', 'Start with what people could afford to set aside.'],
        pivot: ['03 · The pivot', 'The flow worked. The math still belonged to the user.'],
        decisions: ['04 · Designing trust', 'The agent could suggest. The person would decide.'],
        prototype: ['05 · The working concept', 'See how the agent earns trust.'],
        whatsapp: ['06 · Another channel', 'The same rules, inside WhatsApp’s constraints.'],
        outcomes: ['07 · What remains to learn', 'A proof of concept, ready to test.']
      }
    },
    yuda: {
      question: 'How do you design trust on both sides of a marketplace?',
      status: 'Unlaunched · high-fidelity prototype tests with 12 participants',
      sections: {
        problem: ['01 · Two sides, one trust problem', 'People needed confidence. Professionals needed credibility.'],
        research: ['02 · Research', 'Different needs. The same uncertainty.'],
        design: ['03 · Two apps, one marketplace', 'Design the action each side needs next.'],
        system: ['04 · The shared foundation', 'One system for the two tested apps.'],
        prototype: ['05 · The tested flows', 'See what each group put to the test.'],
        testing: ['06 · Prototype evidence', 'The value landed. Quoting exposed the gap.'],
        outcomes: ['07 · Where this leaves the product', 'Trust was designed, not measured.'],
        'next-steps': ['08 · Next steps', 'What I would improve next.']
      },
      chapters: ['Make trust visible before booking.', 'Put the next urgent action first.'],
      bridge: ['research', 'The answer had to work on both sides, without becoming two disconnected products.']
    },
    kavak: {
      question: 'What would it take to manage a car loan without calling?',
      status: 'Launched September 2022 · research with 16 participants',
      sections: {
        problem: ['01 · The problem behind the calls', 'The app was missing the answers people called for.'],
        research: ['02 · From calls to a shared direction', 'Listen first. Decide together. Test with users.'],
        design: ['03 · The section takes shape', 'Sketch in the open, then refine what tested well.'],
        prototype: ['04 · The self-service experience', 'Payments, insurance and account details in one place.'],
        outcomes: ['05 · After launch', 'Fewer reasons to call. More control in the app.']
      },
      bridge: ['research', 'The tested flows became the backbone of the new section.']
    },
    shiftmed: {
      question: 'What stops a caregiver from getting to their first shift—and coming back?',
      status: 'Launched redesign · 30% relative increase in credentialing completion',
      sections: {
        problem: ['01 · Two leaks in the journey', 'Getting cleared to work—and getting paid—were harder than they should be.'],
        research: ['02 · Listening to heavy users', 'The friction was practical, not theoretical.'],
        design: ['03 · A clearer starting point', 'Make progress and earnings visible from the home feed.'],
        decisions: ['04 · Three product decisions', 'Remove the steps that made people stop.'],
        prototype: ['05 · End to end', 'Credentialing and Instant Pay, connected.'],
        outcomes: ['06 · Results & learning', 'Completion improved. The biggest gains came from removing friction.']
      },
      chapters: ['Make the next document obvious.', 'Make the whole app easier to navigate.', 'Make pay feel as familiar as the apps people already use.'],
      bridge: ['research', 'The redesign focused on the two moments where people dropped off.']
    },
    plei: {
      question: 'How do you make match-day operations clear when everything is happening at once?',
      status: 'Implemented dashboard · qualitative feedback, no precise metrics',
      sections: {
        problem: ['01 · Match day, before the dashboard', 'The operation lived in too many places at once.'],
        research: ['02 · Designing under pressure', 'Prioritize what staff need when there’s no time to think.'],
        design: ['03 · One operational picture', 'Games, players and fields—readable at a glance.'],
        prototype: ['04 · The working flow', 'From choosing a facility to handling a cancellation.'],
        outcomes: ['05 · What changed', 'Less manual coordination. Clearer match days.']
      },
      bridge: ['research', 'Five flows survived prioritization. Everything else could wait.']
    }
  };
  function refineNarrativeCases() {
    var main = document.querySelector('main.pj[data-lp-case]');
    var id = main && main.getAttribute('data-lp-case');
    var config = narrativeCases[id];
    if (!main || !config || main.getAttribute('data-lp-narrative') === id) return;
    var hero = main.querySelector('.ed-hero');
    var brief = hero && hero.querySelector('.lp-case-brief');
    var heroGrid = hero && hero.querySelector('.ed-hero__grid');
    if (!hero || !brief || !heroGrid) return;
    main.setAttribute('data-lp-narrative', id);

    var opening = element('div', 'lp-case-opening');
    opening.appendChild(element('p', 'lp-case-opening__label', 'The question behind the work'));
    opening.appendChild(element('p', 'lp-case-opening__question', config.question));
    opening.appendChild(element('p', 'lp-case-opening__role', caseBriefs[id].role));
    brief.after(opening);
    off(brief);
    off(hero.querySelector('.ed-outcome'));
    var status = element('p', 'lp-case-status');
    status.appendChild(element('span', 'lp-case-status__dot', ''));
    status.appendChild(document.createTextNode(config.status));
    heroGrid.after(status);

    Object.keys(config.sections).forEach(function (sectionId) {
      var section = main.querySelector('#' + sectionId);
      if (!section) return;
      section.classList.add('lp-narrative-section');
      var copy = config.sections[sectionId];
      var label = section.querySelector('.ed-label');
      var heading = section.querySelector('.ed-h2:not(.lp-off)');
      if (label) label.textContent = copy[0];
      if (heading) heading.textContent = copy[1];
    });
    if (config.chapters) {
      var chapterSection = main.querySelector(id === 'shiftmed' ? '#decisions' : '#design');
      var blocks = chapterSection ? chapterSection.querySelectorAll('.ed-sub-block') : [];
      Array.prototype.forEach.call(blocks, function (block, index) {
        var heading = block.querySelector('h2, h3');
        if (heading && config.chapters[index]) heading.textContent = config.chapters[index];
      });
    }
    if (config.bridge) {
      var source = main.querySelector('#' + config.bridge[0] + ' .cs-wrap');
      if (source) source.appendChild(element('p', 'lp-story-bridge', config.bridge[1]));
    }
    if (id === 'kavak') {
      var designWrap = main.querySelector('#design .cs-wrap');
      if (designWrap) {
        var note = element('div', 'lp-system-note');
        note.appendChild(element('h3', '', 'The Design System stayed shared.'));
        note.appendChild(element('p', '', 'Weekly check-ins with the Design System team kept the new section coherent with the app; its new components supported other teams in their own projects.'));
        designWrap.appendChild(note);
      }
    }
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
    var contactTitle = document.querySelector('#contacto .ct7__title');
    if (contactTitle && contactTitle.textContent !== 'Say hi!') contactTitle.textContent = 'Say hi!';
    document.querySelectorAll('.lp-companies').forEach(function (companies) { companies.remove(); });
    arrangeCards();
    groupCards();
    refineRetrospectiveThumbnails();
    buildCaseBrief();
    buildCaseDecisions();
    refinePlazoCase();
    refineDialpadCase();
    refineYudaCase();
    refineKavakCase();
    refineShiftmedCase();
    refinePleiCase();
    refineIunigoCase();
    refinePedidosyaCase();
    refineNarrativeCases();
    buildLab();
    buildPrinciples();
    refineAbout();
    var experience = document.querySelector('#experience .xp');
    if (experience && !experience.classList.contains('lp-timeline')) experience.classList.add('lp-timeline');
    updateNextProject();
    updateDividers();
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
  function solidBackground(node) {
    for (var el = node; el && el.nodeType === 1; el = el.parentElement) {
      var color = getComputedStyle(el).backgroundColor;
      if (color && color !== 'transparent' && !/rgba\(\s*\d+,\s*\d+,\s*\d+,\s*0\s*\)/.test(color)) return color;
    }
    return 'rgb(251, 243, 225)';
  }
  function updateDividers() {
    var main = document.querySelector('#root main');
    if (!main) return;
    var nodes = Array.prototype.filter.call(main.children, function (node) { return node.tagName === 'SECTION' && node.getBoundingClientRect().height > 0; });
    /* CSS reorders the home sections, so neighbours are decided by where each one is drawn, not by DOM order. */
    nodes = nodes.map(function (node, index) { return { node: node, top: node.getBoundingClientRect().top, index: index }; })
      .sort(function (a, b) { return a.top - b.top || a.index - b.index; })
      .map(function (entry) { return entry.node; });
    ['#contacto', '.site-footer'].forEach(function (selector) {
      var extra = document.querySelector(selector);
      if (extra && !main.contains(extra) && extra.getBoundingClientRect().height > 0) nodes.push(extra);
    });
    var reference = main.querySelector(':scope > section > .cs-wrap, :scope > section > .wrap');
    if (!reference || !nodes.length) return;
    var style = getComputedStyle(reference);
    var box = reference.getBoundingClientRect();
    var left = box.left + parseFloat(style.paddingLeft);
    var width = box.width - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
    var info = nodes.map(function (node) {
      return { bg: solidBackground(node), attached: node.matches('.ed-cover, .lp-decisions, .lp-lab, .lp-dp-context, .lp-dp-decision, .lp-dp-system, .lp-dp-results') };
    });
    dividerPlan(info).forEach(function (divided, index) {
      var node = nodes[index];
      var channels = info[index].bg.match(/\d+/g) || [255, 255, 255];
      var dark = (+channels[0] + +channels[1] + +channels[2]) / 3 < 110;
      if (node.classList.contains('lp-divided') !== divided) node.classList.toggle('lp-divided', divided);
      if (node.classList.contains('lp-divided--dark') !== (divided && dark)) node.classList.toggle('lp-divided--dark', divided && dark);
      if (!divided) return;
      var offset = Math.round(left - node.getBoundingClientRect().left) + 'px';
      var size = Math.round(width) + 'px';
      if (node.style.getPropertyValue('--lp-div-left') !== offset) node.style.setProperty('--lp-div-left', offset);
      if (node.style.getPropertyValue('--lp-div-width') !== size) node.style.setProperty('--lp-div-width', size);
    });
  }
  function schedule() {
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () { pending = false; fixPresentation(); openGate(false); });
  }
  function openGate(force) {
    var page = document.documentElement;
    if (page.classList.contains('lp-ready')) return;
    if (force || canReveal(location.hash, !!document.querySelector('.lh__h[data-hw="1"]'), !!document.querySelector('main.pj'))) page.classList.add('lp-ready');
  }
  function playIntro() {
    var seen = true;
    try { seen = sessionStorage.getItem('lp-wink') === '1'; } catch (error) { return; }
    if (!shouldPlayIntro(location.hash, seen, window.matchMedia('(prefers-reduced-motion: reduce)').matches)) return;
    try { sessionStorage.setItem('lp-wink', '1'); } catch (error) { return; }
    var intro = document.createElement('div');
    intro.className = 'lp-intro';
    intro.setAttribute('aria-hidden', 'true');
    intro.innerHTML = '<svg class="lp-intro__heart" viewBox="0 0 24 24" width="96" height="96">' +
      '<path pathLength="1" d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>';
    document.body.appendChild(intro);
    intro.addEventListener('animationend', function (event) { if (event.target === intro) intro.remove(); });
    intro.addEventListener('click', function () { intro.remove(); });
    setTimeout(function () { intro.remove(); }, 2400);
  }
  function boot() {
    fixPresentation();
    openGate(false);
    setTimeout(function () { openGate(true); }, 2500);
    var root = document.getElementById('root');
    if (root) new MutationObserver(schedule).observe(root, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-current'] });
  }
  document.addEventListener('scroll', schedule, { capture: true, passive: true });
  window.addEventListener('resize', schedule);
  window.addEventListener('hashchange', schedule);
  window.addEventListener('load', schedule);
  if (document.body) playIntro();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot); else boot();
})();
