/* PerfectFlow — Homepage i18n (ES / EN)
 * Priority: ?lang=en|es -> localStorage('pf_lang') -> browser navigator.language.
 * English browsers default to EN automatically on the new homepage.
 */
(() => {
  'use strict';

  const detectLang = () => {
    const q = (new URLSearchParams(location.search).get('lang') || '').toLowerCase();
    if (q === 'en' || q === 'es') return q;
    try {
      const saved = localStorage.getItem('pf_lang');
      if (saved === 'en' || saved === 'es') return saved;
    } catch (_) {}
    const nav = (navigator.language || 'es').toLowerCase();
    return nav.startsWith('es') ? 'es' : 'en';
  };

  const setText = (sel, text, root = document) => {
    const el = root.querySelector(sel);
    if (el) el.textContent = text;
  };
  const setHTML = (sel, html, root = document) => {
    const el = root.querySelector(sel);
    if (el) el.innerHTML = html;
  };

  const applyEnglish = () => {
    document.documentElement.lang = 'en';
    document.title = 'PerfectFlow — The All-in-One CRM That Adapts to Your Business';
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'PerfectFlow: organize, automate, and grow your business with an all-in-one CRM & ERP that adapts to the way you work.'
      );
    }

    // 1. All built-in [data-en] elements (plans, testimonial authors, etc.)
    document.querySelectorAll('[data-en]').forEach((el) => {
      el.innerHTML = el.dataset.en;
    });

    // 2. Navigation (desktop + mobile)
    const navMap = {
      '#intelligence': 'Why PerfectFlow?',
      '#soluciones': 'Solutions',
      '#app': 'Mobile app',
      '#clientes': 'Customers',
      '#planes': 'Pricing',
    };
    document.querySelectorAll('.navlinks a, #mobile-links a').forEach((a) => {
      const href = a.getAttribute('href');
      if (href && navMap[href]) {
        const icon = a.querySelector('svg');
        a.textContent = navMap[href] + (icon ? ' ' : '');
        if (icon) a.appendChild(icon);
      }
    });
    document.querySelectorAll('[data-modal="access"]').forEach((b) => {
      b.textContent = 'Sign in';
    });
    const navDemo = document.querySelector('.navcta a.btn');
    if (navDemo) {
      const icon = navDemo.querySelector('svg');
      navDemo.textContent = 'Book a demo ';
      if (icon) navDemo.appendChild(icon);
    }

    // 3. Hero
    setHTML(
      '#inicio h1',
      'Manage, automate<br class="desktop-break"/> and grow your business<br class="desktop-break"/> with <span class="gradient">PerfectFlow.</span>'
    );
    setText(
      '#inicio > div > p',
      'An all-in-one business CRM that adapts to the way you work and scales with you.'
    );
    const heroBtns = document.querySelectorAll('#inicio .hero-actions a.btn');
    if (heroBtns[0]) {
      const icon = heroBtns[0].querySelector('svg');
      heroBtns[0].textContent = 'Get started ';
      heroBtns[0].setAttribute('href', '#planes');
      heroBtns[0].removeAttribute('target');
      if (icon) heroBtns[0].appendChild(icon);
    }
    if (heroBtns[1]) {
      const icon = heroBtns[1].querySelector('svg');
      heroBtns[1].textContent = '';
      if (icon) heroBtns[1].appendChild(icon);
      heroBtns[1].appendChild(document.createTextNode(' See how it works'));
    }

    // 3b. Hero dashboard illustration (.hero-art)
    const heroArt = document.querySelector('#inicio .hero-art');
    if (heroArt) {
      heroArt.setAttribute('aria-label', 'PerfectFlow dashboard preview');
      const setLabelKeepingSvg = (el, text) => {
        if (!el) return;
        const icon = el.querySelector('svg');
        el.textContent = '';
        if (icon) el.appendChild(icon);
        el.appendChild(document.createTextNode(text));
      };
      const navItems = heroArt.querySelectorAll('.sidenav .item');
      setLabelKeepingSvg(navItems[0], 'Home');
      const aiNavBtn = navItems[1] && navItems[1].querySelector('button');
      if (aiNavBtn) aiNavBtn.setAttribute('aria-label', 'Learn about PerfectFlow Intelligence');
      setLabelKeepingSvg(navItems[2], 'Clients');
      setLabelKeepingSvg(navItems[3], 'Sales');
      setLabelKeepingSvg(navItems[4], 'Operations');
      setLabelKeepingSvg(navItems[5], 'Automations');
      setLabelKeepingSvg(navItems[6], 'Reports');

      setText('.screen-main > h2', 'Hi, Freddy 👋', heroArt);
      setText('.screen-main > p', "Here's how your business looks today.", heroArt);
      const kpiLabels = ['Classes this week', 'Active members', 'Monthly sales'];
      heroArt.querySelectorAll('.kpis .kpi .kpi-label').forEach((el, i) => {
        if (kpiLabels[i]) setLabelKeepingSvg(el, kpiLabels[i]);
      });

      const miniAiBtn = heroArt.querySelector('.mini-ai .ai-title button');
      if (miniAiBtn) miniAiBtn.setAttribute('aria-label', 'Learn about PerfectFlow Intelligence');
      setText('.mini-ai > p', 'I found 3 opportunities for your business.', heroArt);
      const aiTasks = [
        ['✓', ' Follow up with leads'],
        ['✓', ' Class reminders'],
        ['↗', ' Review renewals'],
      ];
      heroArt.querySelectorAll('.mini-ai .ai-task').forEach((el, i) => {
        if (!aiTasks[i]) return;
        el.innerHTML = `<span>${aiTasks[i][0]}</span>${aiTasks[i][1]}`;
      });
      setHTML('.mini-ai .ai-input', 'What do you need today? <b>↑</b>', heroArt);

      setText('.mini-chart .chart-head strong', 'Revenue', heroArt);
      setText('.mini-chart .chart-head span', 'This week⌄', heroArt);
      const chartSvg = heroArt.querySelector('.mini-chart svg');
      if (chartSvg) chartSvg.setAttribute('aria-label', 'Illustrative revenue chart');
      const chartDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      heroArt.querySelectorAll('.mini-chart .chart-labels span').forEach((el, i) => {
        if (chartDays[i]) el.textContent = chartDays[i];
      });

      setText('.mini-calendar .chart-head strong', 'Calendar', heroArt);
      setText('.mini-calendar .chart-head span', 'November 2026', heroArt);
      const calDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
      heroArt.querySelectorAll('.mini-calendar .cal-days span').forEach((el, i) => {
        if (calDays[i]) el.textContent = calDays[i];
      });
      const calItems = [
        ['10:00 · Group Pilates', '5 confirmed bookings'],
        ['16:00 · Private class', '1 pending appointment'],
      ];
      heroArt.querySelectorAll('.mini-calendar .cal-item').forEach((el, i) => {
        if (!calItems[i]) return;
        setText('strong', calItems[i][0], el);
        setText('small', calItems[i][1], el);
      });
      setText('.demo-note', 'Intelligence preview · Sample data', heroArt);
    }

    // 4. Customer stories
    setText('#clientes .story-heading .eyebrow', 'CUSTOMER STORIES');
    setHTML('#stories-title', 'Real businesses.<br>Real stories.');
    setText(
      '#clientes .story-heading > p',
      'Every business is different. See how our customers run their operations on PerfectFlow.'
    );
    const storyQuotes = [
      'What we value most is how the team adapted the CRM to the way we actually work — especially from mobile, which is what we use most.',
      'Now we can share and look up patient history across all our branches without asking around on WhatsApp. The system has evolved right alongside us.',
      'We started with PerfectFlow from day one, and it let us launch completely organized. Clients buy their packages and book classes seamlessly.',
      'Before PerfectFlow, we handled communication, feedback, and lead capture manually. Now everything flows cleanly in one place.',
    ];
    document.querySelectorAll('#clientes .story-panel').forEach((panel, i) => {
      const idx = panel.querySelector('.story-index');
      if (idx) idx.textContent = `STORY 0${i + 1} / 04`;
      const hl = panel.querySelector('.story-highlight');
      if (hl && storyQuotes[i]) hl.textContent = storyQuotes[i];
      const sum = panel.querySelector('.story-full summary');
      if (sum) sum.innerHTML = 'Read full story (ES) <span aria-hidden="true">↗</span>';
    });

    // 5. Features (#producto)
    setText('#producto .eyebrow', 'EVERYTHING YOUR BUSINESS NEEDS, IN ONE PLACE');
    const feats = [
      ['Organize your operation', 'Clients, sales, services, and bookings. One platform that adapts to how you work.'],
      ['Automate workflows', 'Save hours every week with automations that work for you in the background.'],
      ['Make better decisions', 'See your key metrics in real time and stay in control of your business.'],
      ['Connect your channels', 'Instagram and WhatsApp integrated right into your CRM. Turn chats into deals.'],
    ];
    document.querySelectorAll('#producto .feature').forEach((card, i) => {
      if (!feats[i]) return;
      setText('h3', feats[i][0], card);
      setText('p', feats[i][1], card);
    });

    // 6. Intelligence showcase (#intelligence)
    setText('#intelligence .section-intro .eyebrow', 'WHY PERFECTFLOW?');
    setHTML('#intelligence .section-intro h2', 'Software that adapts to you.<br/><span class="gradient">Not the other way around.</span>');
    setHTML(
      '#intelligence .section-intro p',
      'Customers message you on Instagram, WhatsApp, and comments. With <button aria-label="Learn about PerfectFlow Intelligence" class="intelligence-link" data-modal="intelligence" type="button"><span aria-hidden="true" class="ai-mark">✦</span> <span class="ai-word">PerfectFlow Intelligence</span></button>, every message gets answered in your brand voice, tagged automatically, and logged straight to that contact\'s profile.'
    );
    setHTML('#intelligence .stage-copy h3', 'Every message answered.<br/>In your voice.');
    setText(
      '#intelligence .stage-copy p',
      'It knows your pricing, schedule, and tone. It replies just like you would, tags the conversation (lead, client, support, partnership), and hands off to a human whenever needed.'
    );
    setText('#intelligence .release-note', 'Product preview · Simulated examples');
    const tabLabels = ['Instagram DM', 'WhatsApp', 'Comment', 'Auto-tag', 'Escalation', 'After hours'];
    document.querySelectorAll('#intelligence [data-case]').forEach((btn, i) => {
      if (tabLabels[i]) btn.textContent = tabLabels[i];
    });

    // 7. Industries (#soluciones)
    setText('#soluciones .eyebrow', 'ONE SYSTEM. EVERY KIND OF BUSINESS.');
    setText('#soluciones h2', 'PerfectFlow works for all kinds of companies.');
    setText('#soluciones .industry-sub', 'One flexible engine, configured around the way you work.');
    const industries = [
      ['Wellness & Fitness', 'Classes, bookings, packages, and active communities.'],
      ['Academies & Coaching', 'Enrollments, students, programs, and follow-ups.'],
      ['Professional Services', 'Clients, appointments, projects, and operations.'],
      ['Creators & Influencers', 'Brand deals, campaigns, leads, and your community.'],
    ];
    document.querySelectorAll('#soluciones .industry').forEach((card, i) => {
      if (!industries[i]) return;
      setText('strong', industries[i][0], card);
      const spans = card.querySelectorAll('.industry-copy span');
      if (spans[0]) spans[0].textContent = industries[i][1];
    });

    // 8. Creator section
    setText('.creator-section .eyebrow', 'FOR CONTENT CREATORS');
    setHTML('.creator-section h2', 'Your audience.<br/>Your brand.<br/><span class="gradient">Your business.</span>');
    setText(
      '.creator-section .creator-copy > p',
      'Turn social conversations into opportunities. Organize brand partnerships, leads, campaigns, and your community in one platform built around you.'
    );
    const cPoints = [
      '✓ Brand deals & proposals',
      '✓ Leads from Instagram & WhatsApp',
      '✓ Campaign & contact tracking',
    ];
    document.querySelectorAll('.creator-points span').forEach((el, i) => {
      if (cPoints[i]) el.textContent = cPoints[i];
    });
    setText('.creator-copy a.btn', 'Explore PerfectFlow for creators →');
    setText('.creator-board .board-head b', 'My creative business');
    setText('.creator-board .illustrative', 'Dynamic model example · Sample data');

    // 9. Mobile App (#app)
    setText('#app .eyebrow', 'PERFECTFLOW APP');
    setHTML('#app h2', 'Your business.<br/><span class="gradient">Always with you.</span>');
    const appPs = document.querySelectorAll('#app .app-copy p');
    if (appPs[0]) {
      appPs[0].textContent =
        'Check your schedule, manage clients, review bookings, and get instant alerts from your phone. Your clients also get their own experience to check packages and book services.';
    }
    if (appPs[1]) {
      appPs[1].textContent = 'One app that adapts to your business — not a separate app for every industry.';
    }
    document.querySelectorAll('.store-badges').forEach((el) => {
      el.setAttribute('aria-label', 'Download the PerfectFlow app');
    });
    document.querySelectorAll('.store-badge[data-store="apple"]').forEach((el) => {
      el.setAttribute('aria-label', 'Download on the App Store');
      const sm = el.querySelector('small');
      if (sm) sm.textContent = 'Download on the';
    });
    document.querySelectorAll('.store-badge[data-store="google"]').forEach((el) => {
      el.setAttribute('aria-label', 'Get it on Google Play');
      const sm = el.querySelector('small');
      if (sm) sm.textContent = 'Get it on';
    });
    setText('#app .phone-note', 'Preview of the mobile experience');
    const secPhone = document.querySelector('#app .phone-secondary');
    if (secPhone) {
      setText('.phone-content > small', 'My space', secPhone);
      setText('.phone-content > h3', 'My classes', secPhone);
      const cardSmalls = secPhone.querySelectorAll('.phone-card small');
      if (cardSmalls[0]) cardSmalls[0].textContent = 'My package';
      setText('.phone-card strong', '4 sessions', secPhone);
      if (cardSmalls[1]) cardSmalls[1].textContent = '2 remaining';
      setText('h4', 'Next booking', secPhone);
      setText('.phone-row b', 'Thursday, 10:00', secPhone);
      setText('.phone-row small', 'Group Pilates', secPhone);
      setText('.phone-button', 'Book class', secPhone);
    }
    const priPhone = document.querySelector('#app .phone-primary');
    if (priPhone) {
      setText('.phone-content > small', 'Your business today', priPhone);
      setText('.phone-content > h3', 'Hi, Freddy.', priPhone);
      const cardSmalls = priPhone.querySelectorAll('.phone-card small');
      if (cardSmalls[0]) cardSmalls[0].textContent = 'Next activity';
      if (cardSmalls[1]) cardSmalls[1].textContent = '5 confirmed attendees';
      setText('h4', 'Your day', priPhone);
      const rows = priPhone.querySelectorAll('.phone-row');
      if (rows[0]) {
        setText('b', '10:00 · Group class', rows[0]);
        setText('small', '5 attendees', rows[0]);
      }
      if (rows[1]) {
        setText('b', '16:00 · Follow-up', rows[1]);
        setText('small', '2 pending tasks', rows[1]);
      }
      const pAiBtn = priPhone.querySelector('.phone-ai button');
      if (pAiBtn) pAiBtn.setAttribute('aria-label', 'Learn about PerfectFlow Intelligence');
      setText('.phone-ai p', 'What do you need today?', priPhone);
      setText('.phone-ai > span', 'Ask me… ↑', priPhone);
    }

    // 10. Connections (#integraciones)
    setText('#integraciones .eyebrow', 'ALL CONNECTED');
    setHTML('#integraciones h2', 'In your channels.<br/>With your tools.');
    setText(
      '#integraciones .section-intro p',
      'Centralize your operations without leaving behind the tools you already rely on.'
    );
    const connCards = document.querySelectorAll('#integraciones .connection-card');
    if (connCards[0]) {
      setHTML('h3', 'Instagram & WhatsApp,<br/>connected to your CRM.', connCards[0]);
      setText(
        'p',
        'Turn messages into deals, organize conversations, and automate follow-ups. Your sales channels and customer data in one place.',
        connCards[0]
      );
      setText('small.illustrative', 'Integrations subject to Meta account permissions and availability.', connCards[0]);
    }
    if (connCards[1]) {
      setHTML('h3', 'Your favorite AI.<br/>Connected to your business.', connCards[1]);
      setText(
        'p',
        'Connect PerfectFlow to MCP-compatible assistants like ChatGPT, Claude, or Gemini to query live data and run authorized actions.',
        connCards[1]
      );
      setText('small.illustrative', 'Availability depends on your AI client, permissions, and connection.', connCards[1]);
    }

    // 11. Plans (#planes) — ensure plan links preserve ?lang=en and translate custom CTA
    document.querySelectorAll('#planes a[href^="plan-"]').forEach((a) => {
      const base = a.getAttribute('href').split('?')[0];
      a.setAttribute('href', `${base}?lang=en`);
    });
    const customCta = document.querySelector('#planes .plan.custom a.btn');
    if (customCta) customCta.textContent = 'Request a custom quote';

    // 12. Bottom CTA (#empresa)
    setText('#empresa h2', 'Take your business to the next level');
    setText('#empresa p', 'With flexible, powerful software tailored to how you work.');
    const bottomBtn = document.querySelector('#empresa a.btn');
    if (bottomBtn) bottomBtn.textContent = 'Book a demo →';

    // 13. Footer (#recursos)
    setText('#recursos > span', 'A real team behind the software.');
    const footerNav = {
      '#producto': 'Product',
      '#soluciones': 'Solutions',
      '#planes': 'Pricing',
      'landing-incluida.html': 'Included landing',
      'terminos/': 'Terms of Service',
      'privacidad/': 'Privacy Policy',
      'dpa/': 'Data Processing (DPA)',
      'subprocessors/': 'Subprocessors',
      'eliminacion-de-datos/': 'Data Deletion',
    };
    const legalEnHref = {
      'terminos/': 'terms/',
      'privacidad/': 'privacy/',
      'dpa/': 'en/dpa/',
      'subprocessors/': 'en/subprocessors/',
      'eliminacion-de-datos/': 'data-deletion/',
    };
    document.querySelectorAll('#recursos a').forEach((a) => {
      const h = a.getAttribute('href');
      if (h && footerNav[h]) a.textContent = footerNav[h];
      if (h && legalEnHref[h]) a.setAttribute('href', legalEnHref[h]);
      if (h && h.startsWith('mailto:')) a.textContent = 'Contact';
    });
    setText(
      '.footer-legal-note',
      'PerfectFlow is built and operated by Code Flakes LLC · perfectflow.cloud · Instagram, TikTok, WhatsApp, Gmail and others are trademarks of their respective owners; each integration runs with the customer\'s own account.'
    );

    // 14. Modal (#modal)
    setText('#tenant-access label', 'Your company subdomain');
    const slugInput = document.getElementById('tenant-slug');
    if (slugInput) slugInput.placeholder = 'my-business';
    setText('#tenant-access button[type="submit"]', 'Open my workspace →');
    setText('#tenant-access a', 'I need help signing in');
    setText('#modal-ok', 'Got it');
  };

  const lang = detectLang();
  if (lang === 'en') applyEnglish();

  // Wire up in-page ES / EN switcher buttons
  document.querySelectorAll('[data-lang-toggle]').forEach((el) => {
    const target = lang === 'en' ? 'es' : 'en';
    el.textContent = target === 'es' ? (el.dataset.labelEs || 'ES') : (el.dataset.labelEn || 'EN');
    el.setAttribute('aria-label', target === 'es' ? 'Ver en español' : 'View in English');
    el.addEventListener('click', (e) => {
      e.preventDefault();
      try { localStorage.setItem('pf_lang', target); } catch (_) {}
      const url = new URL(location.href);
      url.searchParams.set('lang', target);
      location.href = url.toString();
    });
  });
})();
