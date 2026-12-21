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

  const translateTextNodes = (root, map) => {
    if (!root) return;
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      const trimmed = node.nodeValue.trim();
      if (trimmed && Object.prototype.hasOwnProperty.call(map, trimmed)) {
        node.nodeValue = node.nodeValue.replace(trimmed, map[trimmed]);
      }
    }
  };

  const MODAL_EN = {
    intelligence: [
      'PerfectFlow Intelligence',
      'Helps you reply to messages across Instagram, WhatsApp, and post comments in your brand voice — using your pricing, hours, and tone. It tags every conversation, logs it to the contact profile, and hands off to your team whenever a human is needed. Examples on this page are simulated.',
    ],
    demo: [
      'Meet PerfectFlow',
      'Email us at info@perfectflow.cloud and we will walk you through how to tailor PerfectFlow to your business.',
    ],
    access: [
      'Sign in to your workspace',
      'Enter your company subdomain to open your PerfectFlow workspace. If you forgot it, our team is happy to help.',
    ],
    wellness: [
      'Wellness & Fitness',
      'Organize classes, bookings, packages, members, and instructors from one place.',
    ],
    academy: [
      'Academies & Coaching',
      'Manage leads, enrollments, coaching sessions, and student follow-ups.',
    ],
    sales: [
      'Sales Teams',
      'Centralize contacts, conversations, deals, and automations.',
    ],
    services: [
      'Professional Services',
      'Organize clients, appointments, and operations around your workflow.',
    ],
    creator: [
      'Creators & Influencers',
      'Organize brand deals, contacts, and campaigns. Turn conversations into revenue.',
    ],
    app: [
      'PerfectFlow App',
      'One mobile app that adapts its views and features to every business.',
    ],
  };

  const DEMOS_EN = [
    {
      prompt: 'Hi! How much is the 8-class pack? 🙏',
      reply: 'Hi Andrea! The 8-class pack is $96 and valid for 30 days. Want me to send the link to book your first session?',
      title: 'Replied in your voice',
      rows: [
        ['Channel', 'Instagram · Direct message'],
        ['Tag', 'Lead · Pricing question'],
        ['Profile', 'Andrea R. · created without duplicates'],
      ],
      foot: 'Visible in Conversations →',
    },
    {
      prompt: 'Hey, do you have a spot open tomorrow at 7 am?',
      reply: 'Hi Carlos! We have 2 spots left for Group Pilates tomorrow at 7:00 AM. I can book it using your active pack if you like.',
      title: 'Replied on WhatsApp',
      rows: [
        ['Channel', 'WhatsApp'],
        ['Tag', 'Active client · Booking'],
        ['Context', '3 classes remaining in pack'],
      ],
      foot: 'Visible in Conversations & profile →',
    },
    {
      prompt: '😍😍 where are you located? I want to visit!',
      reply: 'Thanks for reaching out! We are in Downtown Miami. Just sent you our hours and location via DM 💜',
      title: 'Comment answered',
      rows: [
        ['Channel', 'Instagram · Post comment'],
        ['Tag', 'Interested · Location'],
        ['Follow-up', 'Automatic DM sent'],
      ],
      foot: 'Visible in Conversations →',
    },
    {
      prompt: 'Hi, I represent a wellness brand and would love to collab',
      reply: 'Hi! Thanks for reaching out. I tagged your message for our partnerships team so they can reply with our media kit today.',
      title: 'Tagged automatically',
      rows: [
        ['Channel', 'Instagram · Direct message'],
        ['Tag', 'Partnership · Brand'],
        ['Action', 'Added to Partnerships pipeline'],
      ],
      foot: 'Visible in Conversations →',
    },
    {
      prompt: 'I was charged twice for my monthly renewal, please help',
      reply: 'I am sorry about that! I just flagged this as urgent and notified Daniela from billing — she is reviewing your payment right now.',
      title: 'Handed off to a human',
      rows: [
        ['Channel', 'WhatsApp'],
        ['Tag', 'Support · Billing'],
        ['Alert', 'Daniela received the conversation'],
      ],
      foot: 'Visible in Conversations →',
    },
    {
      prompt: 'Hi, what time do you open on Saturday? (11:48 pm)',
      reply: 'Hi there! On Saturdays we are open from 8:00 AM to 1:00 PM. You can book online anytime via our link — see you then!',
      title: 'Answered after hours',
      rows: [
        ['Channel', 'Instagram · Direct message'],
        ['Tag', 'Question · Hours'],
        ['Time', '11:48 PM · no waiting until morning'],
      ],
      foot: 'Visible in Conversations →',
    },
  ];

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

    // 3. Hero + Hero Dashboard Mockup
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

    translateTextNodes(document.querySelector('#inicio .hero-art'), {
      Inicio: 'Home',
      Clientes: 'Clients',
      Ventas: 'Sales',
      Operaciones: 'Operations',
      Automatizaciones: 'Automations',
      Reportes: 'Reports',
      'Hola, Freddy 👋': 'Hi, Freddy 👋',
      'Así se ve tu negocio hoy.': 'Here is your business today.',
      'Clases esta semana': 'Classes this week',
      'Alumnas activas': 'Active members',
      'Ventas del mes': 'Monthly sales',
      'He encontrado 3 oportunidades para tu negocio.': 'Found 3 opportunities for your business.',
      'Seguimiento de prospectos': 'Follow up with leads',
      'Recordatorios de clases': 'Class reminders',
      'Revisar renovaciones': 'Review renewals',
      '¿Qué necesitas hoy?': 'What do you need today?',
      Ingresos: 'Revenue',
      'Esta semana⌄': 'This week⌄',
      'Esta semana': 'This week',
      Lun: 'Mon',
      Mar: 'Tue',
      'Mié': 'Wed',
      Jue: 'Thu',
      Vie: 'Fri',
      'Sáb': 'Sat',
      Calendario: 'Calendar',
      'Noviembre 2026': 'November 2026',
      '10:00 · Pilates grupal': '10:00 · Group Pilates',
      '5 reservas confirmadas': '5 confirmed bookings',
      '16:00 · Clase privada': '16:00 · Private session',
      '1 cita pendiente': '1 pending appointment',
      'Vista conceptual de Intelligence · Datos ilustrativos': 'Intelligence preview · Sample data',
    });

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
    const storyFull = [
      `<p>Before using PerfectFlow, we didn't have a CRM and we were losing our sales-cycle databases. We couldn't follow up on leads or keep a clear view of won and lost opportunities.</p><p>What we value most is how the team adapted the CRM to the way we actually work — especially from mobile, which is what we use most. They added tags and built features like automated birthday emails for our students, tailored to our business model.</p><p>The team has been remarkably patient and proactive with our requests, and we've had plenty. They also guided us in adapting our workflows for our European Union operations, always with the best attitude toward our questions and suggestions.</p><p>Best of all is the response time — it's outstanding. In past experiences with other tech companies and developers, delivery delays hurt our goals. With PerfectFlow we've gotten fast answers and support we truly value.</p>`,
      `<p>Before PerfectFlow (Hitech), at Feet&amp;Shoes we tracked everything manually and each branch worked differently: some used Excel, others kept handwritten records. That made it hard to find studies, orthotic insoles, and patient history, especially when someone visited a different city.</p><p>With the system, we can share and look up records across all our branches and partners. If a patient has a new study, an adjustment, or a new insole, we can see it right away without messaging other branches. It has made day-to-day management dramatically easier.</p><p>The email marketing module has also been huge for us — now we can edit campaigns ourselves for birthdays, promotions, and new launches. The system has evolved alongside us and adapts to what we need as we grow.</p><p>Working with the team has been rewarding from day one. They listened to our ideas and needs, guided us through development and rollout, and stay on top of every update. They are reliable, professional, and explain everything clearly. That trust makes us excited to keep building new features together. We recommend them 100%.</p>`,
      `<p>At Lumavitae we started with PerfectFlow from day one, which let us launch completely organized. What helps us most is that clients can buy packages, book, and cancel classes on their own — without waiting for us to reply on WhatsApp. They can even buy while we're asleep! That frees up so much time, and we can check sales summaries anytime.</p><p>The team's support has been outstanding. The platform has adapted to our needs as the studio grows, and we've loved the visual improvements.</p>`,
      `<p>Before PerfectFlow, at Oldtape we managed communication, feedback, and lead capture manually, without clear structure or direction. The project started organically and that's how we handled our processes early on.</p><p>What has been most useful in PerfectFlow so far is connecting our website with email and our payment platform. That integration has streamlined payment options, replies, and follow-ups.</p><p>Throughout implementation, my experience with the team has been very positive: they are professional, skilled, and inspire me to keep refining and optimizing my workflows.</p>`,
    ];
    document.querySelectorAll('#clientes .story-panel').forEach((panel, i) => {
      const idx = panel.querySelector('.story-index');
      if (idx) idx.textContent = `STORY 0${i + 1} / 04`;
      const hl = panel.querySelector('.story-highlight');
      if (hl && storyQuotes[i]) hl.textContent = storyQuotes[i];
      const sum = panel.querySelector('.story-full summary');
      if (sum) sum.innerHTML = 'Read full story <span aria-hidden="true">↗</span>';
      const bq = panel.querySelector('.story-full blockquote');
      if (bq && storyFull[i]) bq.innerHTML = storyFull[i];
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

    // 6. Intelligence showcase (#intelligence) + live English demo switcher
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

    translateTextNodes(document.querySelector('#intelligence'), {
      'Habla como tu negocio.': 'Speaks like your business.',
      'Tu tono, tus precios y tus respuestas de siempre, en cada canal.':
        'Your tone, your pricing, and your answers — across every channel.',
      'Etiqueta cada conversación.': 'Tags every conversation.',
      'Prospecto, cliente, reclamo o colaboración, sin hacerlo a mano.':
        'Lead, client, support, or partnership — zero manual sorting.',
      'Acompañamiento humano.': 'Real human support.',
      'Un equipo real a tu lado, desde la configuración hasta cada nueva etapa de tu negocio.':
        'A real team by your side, from setup to every new stage of your growth.',
    });
    translateTextNodes(document.querySelector('#clientes'), {
      'Experiencias compartidas por nuestros clientes.': 'Stories shared by our customers.',
    });
    translateTextNodes(document.body, {
      'Descárgalo en el': 'Download on the',
      'Disponible en': 'Get it on',
    });
    const calDays = document.querySelectorAll('#inicio .hero-art .cal-days span, #inicio .hero-art .week span');
    const enDays = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    if (calDays.length === 7) calDays.forEach((el, i) => { el.textContent = enDays[i]; });

    translateTextNodes(document.querySelector('#intelligence .stage-demo'), {
      'SIMULACIÓN DE RESULTADO': 'SIMULATED RESULT',
      'Revisa, ajusta o envía tal cual…': 'Review, tweak, or send as-is…',
    });

    const paintEnglishDemo = (idx) => {
      const d = DEMOS_EN[((idx % DEMOS_EN.length) + DEMOS_EN.length) % DEMOS_EN.length];
      if (!d) return;
      setText('#demo-prompt', d.prompt);
      setText('#demo-reply', d.reply);
      setText('#demo-title', d.title);
      const parent = document.querySelector('#demo-details');
      if (parent) {
        parent.replaceChildren(
          ...d.rows.map(([k, v]) => {
            const row = document.createElement('div');
            const key = document.createElement('span');
            const val = document.createElement('b');
            key.textContent = k;
            val.textContent = v;
            row.append(key, val);
            return row;
          })
        );
      }
      setText('.result-foot', d.foot);
    };

    // Sync on initial load, on button clicks, and whenever the inline 5.5s timer rotates cases
    const deckCount = document.querySelector('#deck-count');
    const demoPrompt = document.querySelector('#demo-prompt');
    if (deckCount) {
      let painting = false;
      const syncFromCount = () => {
        if (painting) return;
        const num = parseInt((deckCount.textContent || '1').split('/')[0], 10);
        if (!Number.isNaN(num) && num >= 1) {
          painting = true;
          paintEnglishDemo(num - 1);
          painting = false;
        }
      };
      syncFromCount();
      new MutationObserver(syncFromCount).observe(deckCount, { childList: true, characterData: true, subtree: true });
      if (demoPrompt) {
        new MutationObserver(syncFromCount).observe(demoPrompt, { childList: true, characterData: true, subtree: true });
      }
      document.querySelectorAll('#intelligence [data-case], #deck-prev, #deck-next').forEach((btn) => {
        btn.addEventListener('click', () => setTimeout(syncFromCount, 0));
      });
    }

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

    // 8. Creator section + board mockup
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
    translateTextNodes(document.querySelector('.creator-board'), {
      'Mi negocio creativo': 'My creative business',
      Colaboraciones: 'Brand deals',
      'En seguimiento': 'In progress',
      Oportunidades: 'Opportunities',
      'Este mes': 'This month',
      'Colaboraciones con marcas': 'Brand partnerships',
      'Propuesta de campaña': 'Campaign proposal',
      'En conversación': 'In talks',
      'Contenido y UGC': 'Content & UGC',
      'Por responder': 'Awaiting reply',
      'Colaboración mensual': 'Monthly partnership',
      Confirmada: 'Confirmed',
      'Ejemplo de modelo dinámico · Datos ficticios': 'Dynamic model example · Sample data',
    });

    // 9. Mobile App (#app) + phone mockups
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
    setText('#app .app-copy a.btn', 'Download on the App Store →');
    translateTextNodes(document.querySelector('#app .phone-stage'), {
      'Mi espacio': 'My space',
      'Mis clases': 'My classes',
      'Mi paquete': 'My pack',
      '4 sesiones': '4 sessions',
      '2 disponibles': '2 remaining',
      'Próxima reserva': 'Next booking',
      'Jueves, 10:00': 'Thursday, 10:00 AM',
      'Pilates grupal': 'Group Pilates',
      'Reservar clase': 'Book a class',
      'Tu negocio hoy': 'Your business today',
      'Hola, Freddy.': 'Hi, Freddy.',
      'Próxima actividad': 'Next session',
      '5 asistentes confirmados': '5 confirmed attendees',
      'Tu jornada': 'Today',
      '10:00 · Clase grupal': '10:00 · Group class',
      '5 asistentes': '5 attendees',
      '16:00 · Seguimiento': '16:00 · Follow-up',
      '2 tareas pendientes': '2 tasks due',
      '¿Qué necesitas hoy?': 'What do you need today?',
      'Pregúntame… ↑': 'Ask me… ↑',
      'Vista conceptual de la próxima experiencia móvil': 'Preview of the mobile experience',
    });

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

    // 11. Plans (#planes)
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

    // 14. Modal (#modal) — translate static form + override dynamic title/text on click
    setText('#tenant-access label', 'Your company subdomain');
    const slugInput = document.getElementById('tenant-slug');
    if (slugInput) slugInput.placeholder = 'my-business';
    setText('#tenant-access button[type="submit"]', 'Open my workspace →');
    const helpLink = document.querySelector('#tenant-access a');
    if (helpLink) {
      helpLink.textContent = 'I need help signing in';
      helpLink.setAttribute('href', 'mailto:info@perfectflow.cloud?subject=PerfectFlow%20Sign-In%20Help');
    }
    setText('#modal-ok', 'Got it');
    document.querySelectorAll('[data-modal]').forEach((el) => {
      el.addEventListener('click', () => {
        const entry = MODAL_EN[el.dataset.modal];
        if (!entry) return;
        setText('#modal-title', entry[0]);
        setText('#modal-text', entry[1]);
      });
    });
  };

  const lang = detectLang();
  if (lang === 'en') applyEnglish();

  // Wire up pill ES / EN switcher buttons (header + mobile)
  document.querySelectorAll('[data-lang-choice]').forEach((btn) => {
    const choice = btn.dataset.langChoice;
    const active = choice === lang;
    btn.classList.toggle('is-active', active);
    btn.setAttribute('aria-pressed', String(active));
    btn.addEventListener('click', () => {
      if (choice === lang) return;
      try { localStorage.setItem('pf_lang', choice); } catch (_) {}
      const url = new URL(location.href);
      url.searchParams.set('lang', choice);
      location.href = url.toString();
    });
  });

  // Wire up footer text toggle link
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
