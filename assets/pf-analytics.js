(() => {
  const GA_ID = 'G-WT4PB83M44';
  const PAGE_START = Date.now();

  const PLANS = {
    'plan-personal.html': { id: 'personal', name: 'Personal', price: 99.99 },
    'plan-personal-app.html': { id: 'personal_app', name: 'Personal + App', price: 149.99 },
    'plan-professional.html': { id: 'professional', name: 'Professional', price: 199.99 },
    'plan-company.html': { id: 'company', name: 'Company Oriented', price: 449.99 },
  };

  const STRIPE_MAP = {
    cNi00j5qJ3Zf7fp9Lpbwk09: PLANS['plan-personal.html'],
    '00w3cv5qJ9jz0R15v9bwk0i': PLANS['plan-personal-app.html'],
    '28EbJ1f1j0N38jt4r5bwk0a': PLANS['plan-professional.html'],
    cNi5kD3iB8fvczJg9Nbwk0b: PLANS['plan-company.html'],
    test_eVqcN57yR67nfLV5v9bwk00: { id: 'professional_sandbox', name: 'Professional (Sandbox)', price: 10.0 },
  };

  const VERTICALS = ['pilates', 'academias', 'servicios', 'creadores', 'landing-incluida'];

  function getLang() {
    try {
      const qLang = (new URLSearchParams(window.location.search).get('lang') || '').toLowerCase();
      if (qLang === 'en' || qLang === 'es') return qLang;
    } catch (_) {}
    const htmlLang = (document.documentElement.getAttribute('lang') || '').toLowerCase();
    if (htmlLang.startsWith('en')) return 'en';
    if (htmlLang.startsWith('es')) return 'es';
    try {
      const saved = (localStorage.getItem('pf_lang') || '').toLowerCase();
      if (saved === 'en' || saved === 'es') return saved;
    } catch (_) {}
    return 'es';
  }

  function getPageInfo() {
    const path = (window.location.pathname || '/').replace(/\/+$/, '') || '/';
    const file = path.split('/').pop() || 'index.html';
    if (PLANS[file]) {
      return { page_type: 'plan_detail', plan: PLANS[file], vertical: '' };
    }
    if (file === 'welcome.html') {
      return { page_type: 'welcome', plan: null, vertical: '' };
    }
    if (file === 'landing-incluida.html') {
      return { page_type: 'included_landing', plan: null, vertical: 'landing-incluida' };
    }
    for (const v of VERTICALS) {
      if (path === '/' + v || path.startsWith('/' + v + '/')) {
        return { page_type: 'vertical', plan: null, vertical: v };
      }
    }
    if (/^\/(en\/)?(terminos|terms|privacidad|privacy|dpa|subprocessors|eliminacion-de-datos|data-deletion)/.test(path)) {
      return { page_type: 'legal', plan: null, vertical: '' };
    }
    if (path === '/' || file === 'index.html') {
      return { page_type: 'home', plan: null, vertical: '' };
    }
    return { page_type: 'other', plan: null, vertical: '' };
  }

  function cleanText(el) {
    if (!el) return '';
    return (el.getAttribute('aria-label') || el.textContent || '')
      .replace(/\s+/g, ' ')
      .trim()
      .slice(0, 100);
  }

  function detectLocation(el) {
    if (!el) return 'page';
    if (el.closest('.sticky, .sticky-bar, .mobile-bar')) return 'sticky_bar';
    if (el.closest('header nav, .nav, .topbar')) return 'header_nav';
    if (el.closest('.hero, header.top, #inicio')) return 'hero';
    if (el.closest('footer')) return 'footer';
    if (el.closest('[role="dialog"], .modal, .modal-backdrop')) return 'modal';
    const sec = el.closest('section[id], div[id]');
    if (sec && sec.id) return 'section_' + sec.id;
    return 'page_body';
  }

  function ensureGtag() {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }
    if (!window.__pfGaConfigured) {
      window.__pfGaConfigured = true;
      window.gtag('js', new Date());
      window.gtag('config', GA_ID, {
        send_page_view: false,
        anonymize_ip: true,
      });
    }
  }

  function track(eventName, params) {
    ensureGtag();
    const info = getPageInfo();
    const payload = Object.assign(
      {
        site_language: getLang(),
        page_type: info.page_type,
        plan_name: info.plan ? info.plan.id : undefined,
        industry_vertical: info.vertical || undefined,
      },
      params || {}
    );
    Object.keys(payload).forEach((k) => {
      if (payload[k] === undefined || payload[k] === '') delete payload[k];
    });
    try {
      window.gtag('event', eventName, payload);
    } catch (_) {}
  }

  window.pfTrack = track;

  function boot() {
    ensureGtag();
    const info = getPageInfo();

    // Enriched initial page_view
    track('page_view', {
      page_title: document.title,
      page_location: window.location.href,
      page_path: window.location.pathname + window.location.search,
    });

    // Standard GA4 e-commerce view_item on Plan detail pages
    if (info.plan) {
      track('view_item', {
        currency: 'USD',
        value: info.plan.price,
        plan_name: info.plan.id,
        plan_label: info.plan.name,
        items: [
          {
            item_id: info.plan.id,
            item_name: 'PerfectFlow ' + info.plan.name,
            item_category: 'subscription_plan',
            price: info.plan.price,
            quantity: 1,
          },
        ],
      });
    }

    // Track visible sections (once per section per page load)
    if ('IntersectionObserver' in window) {
      const seenSections = new Set();
      const secObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            if (!id || seenSections.has(id)) return;
            seenSections.add(id);
            const secTime = Math.round((Date.now() - PAGE_START) / 1000);
            track('section_view', {
              section_name: id,
              time_to_section_sec: secTime,
            });
            if (id === 'planes' || id === 'comparar') {
              track('view_pricing_section', {
                section_name: id,
                time_to_pricing_sec: secTime,
              });
            }
          });
        },
        { threshold: 0.25 }
      );
      document.querySelectorAll('section[id], header[id]').forEach((el) => secObserver.observe(el));
    }

    // Scroll depth milestones (25%, 50%, 75%, 90%)
    const scrollMilestones = [25, 50, 75, 90];
    const hitMilestones = new Set();
    let scrollTicking = false;
    window.addEventListener(
      'scroll',
      () => {
        if (scrollTicking) return;
        scrollTicking = true;
        window.requestAnimationFrame(() => {
          scrollTicking = false;
          const docH = Math.max(document.documentElement.scrollHeight - window.innerHeight, 1);
          const pct = Math.min(100, Math.round((window.scrollY / docH) * 100));
          scrollMilestones.forEach((m) => {
            if (pct >= m && !hitMilestones.has(m)) {
              hitMilestones.add(m);
              track('scroll_milestone', {
                percent_scrolled: m,
                time_on_page_sec: Math.round((Date.now() - PAGE_START) / 1000),
              });
            }
          });
        });
      },
      { passive: true }
    );

    // Unified click delegation across the entire landing & plan pages
    document.addEventListener(
      'click',
      (e) => {
        const target = e.target && e.target.closest ? e.target.closest('a, button, summary') : null;
        if (!target) return;

        const location = detectLocation(target);
        const label = cleanText(target);
        const href = (target.getAttribute('href') || '').trim();

        // 1. Language switch
        if (target.hasAttribute('data-lang-choice')) {
          const toLang = target.getAttribute('data-lang-choice');
          const fromLang = getLang();
          if (toLang && toLang !== fromLang) {
            track('language_switch', {
              from_language: fromLang,
              to_language: toLang,
              cta_location: location,
            });
          }
          return;
        }

        // 2. Stripe Checkout clicks ("ir a pagar") — Key Event!
        if (/^https:\/\/buy\.stripe\.com\//i.test(href)) {
          const slug = href.split('buy.stripe.com/')[1].split(/[?#]/)[0];
          const matchedPlan = STRIPE_MAP[slug] || info.plan || { id: 'unknown', name: 'Unknown', price: 0 };
          track('begin_checkout', {
            currency: 'USD',
            value: matchedPlan.price,
            plan_name: matchedPlan.id,
            plan_label: matchedPlan.name,
            payment_link_id: slug,
            cta_location: location,
            cta_label: label,
            transport_type: 'beacon',
            items: [
              {
                item_id: matchedPlan.id,
                item_name: 'PerfectFlow ' + matchedPlan.name,
                item_category: 'subscription_plan',
                price: matchedPlan.price,
                quantity: 1,
              },
            ],
          });
          return;
        }

        // 3. Plan card / plan link clicks
        const planFileMatch = href.match(/(plan-[a-z-]+\.html)/i);
        if (planFileMatch && PLANS[planFileMatch[1].toLowerCase()]) {
          const plan = PLANS[planFileMatch[1].toLowerCase()];
          const planParams = {
            plan_name: plan.id,
            plan_label: plan.name,
            plan_price: plan.price,
            currency: 'USD',
            value: plan.price,
            cta_location: location,
            cta_label: label,
            transport_type: 'beacon',
            items: [
              {
                item_id: plan.id,
                item_name: 'PerfectFlow ' + plan.name,
                item_category: 'subscription_plan',
                price: plan.price,
                quantity: 1,
              },
            ],
          };
          track('plan_select', planParams);
          track('select_item', planParams);
          return;
        }

        // 4. Calendly / Demo booking clicks — Key Event!
        if (/calendly\.com/i.test(href)) {
          track('demo_click', {
            cta_location: location,
            cta_label: label,
            destination_url: href,
            transport_type: 'beacon',
          });
          return;
        }

        // 5. WhatsApp clicks
        if (/wa\.me|api\.whatsapp\.com|whatsapp\.com/i.test(href)) {
          track('whatsapp_click', {
            cta_location: location,
            cta_label: label,
            destination_url: href,
            transport_type: 'beacon',
          });
          return;
        }

        // 6. Mailto / Custom quote / Contact clicks
        if (/^mailto:/i.test(href)) {
          const subjectMatch = href.match(/subject=([^&]+)/i);
          const subject = subjectMatch ? decodeURIComponent(subjectMatch[1]) : 'general';
          const isCustomQuote = /plan a medida|custom/i.test(subject);
          track('contact_email_click', {
            email_subject: subject,
            cta_location: location,
            cta_label: label,
            transport_type: 'beacon',
          });
          if (isCustomQuote) {
            track('plan_select', {
              plan_name: 'custom',
              plan_label: 'Custom Plan',
              cta_location: location,
              cta_label: label,
              transport_type: 'beacon',
            });
          }
          return;
        }

        // 7. Mobile App Store clicks
        if (/apps\.apple\.com|play\.google\.com/i.test(href)) {
          track('app_store_click', {
            store: /apps\.apple\.com/i.test(href) ? 'apple_app_store' : 'google_play',
            cta_location: location,
            cta_label: label,
            transport_type: 'beacon',
          });
          return;
        }

        // 8. Industry vertical / Landing incluida clicks
        for (const v of VERTICALS) {
          if (href === '/' + v + '/' || href === v + '/' || href === v + '.html' || href.endsWith('/' + v + '.html')) {
            track('vertical_click', {
              industry_vertical: v,
              cta_location: location,
              cta_label: label,
              transport_type: 'beacon',
            });
            return;
          }
        }

        // 9. Modals (Login / Intelligence)
        if (target.hasAttribute('data-modal')) {
          const modalName = target.getAttribute('data-modal');
          if (modalName === 'access') {
            track('login_modal_open', { cta_location: location, cta_label: label });
          } else if (modalName === 'intelligence') {
            track('intelligence_demo_interact', {
              action_type: 'open_modal',
              cta_location: location,
              cta_label: label,
            });
          } else {
            track('cta_click', { cta_location: location, cta_label: label, modal_name: modalName });
          }
          return;
        }

        // 10. PerfectFlow Intelligence interactive demo controls
        if (target.hasAttribute('data-case') || target.id === 'deck-prev' || target.id === 'deck-next' || target.id === 'deck-pause') {
          track('intelligence_demo_interact', {
            action_type: target.hasAttribute('data-case') ? 'select_case' : target.id,
            demo_case: target.getAttribute('data-case') || label,
            cta_location: location,
          });
          return;
        }

        // 11. Customer stories / testimonials
        if (/^story-(tab-|prev|next)/.test(target.id || '')) {
          track('testimonial_interact', {
            action_type: target.id.startsWith('story-tab-') ? 'select_tab' : target.id,
            customer_name: label,
            cta_location: location,
          });
          return;
        }

        // 12. Role chips on plan pages
        if (target.hasAttribute('data-role')) {
          track('role_chip_click', {
            role_name: target.getAttribute('data-role'),
            cta_label: label,
            cta_location: location,
          });
          return;
        }

        // 13. Anchor / Nav / General CTA buttons
        if (target.tagName === 'A' && (location === 'header_nav' || location === 'footer')) {
          track('nav_click', {
            link_text: label,
            link_url: href,
            cta_location: location,
          });
          return;
        }

        if (target.classList.contains('btn') || (target.tagName === 'A' && href)) {
          track('cta_click', {
            cta_location: location,
            cta_label: label,
            link_url: href || undefined,
          });
        }
      },
      true
    );

    // Track FAQ & Full-story <details> expansions
    document.addEventListener(
      'toggle',
      (e) => {
        const el = e.target;
        if (!el || el.tagName !== 'DETAILS' || !el.open) return;
        const summary = el.querySelector('summary');
        const text = cleanText(summary);
        if (el.classList.contains('story-full')) {
          const panel = el.closest('.story-panel');
          const labelEl = panel ? panel.querySelector('.story-photo-label') : null;
          track('testimonial_interact', {
            action_type: 'expand_full_story',
            customer_name: cleanText(labelEl) || text,
            cta_location: 'section_clientes',
          });
        } else {
          track('faq_expand', {
            question_text: text,
            cta_location: detectLocation(el),
          });
        }
      },
      true
    );

    // Track workspace login form submit (no PII)
    const tenantForm = document.getElementById('tenant-access');
    if (tenantForm) {
      tenantForm.addEventListener('submit', () => {
        const input = document.getElementById('tenant-slug');
        const slug = input ? input.value.trim().toLowerCase() : '';
        const valid = /^[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?$/.test(slug);
        track('workspace_login_submit', {
          has_valid_slug: valid ? 'yes' : 'no',
          cta_location: 'modal',
          transport_type: 'beacon',
        });
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
