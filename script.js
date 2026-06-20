/* ============================================================
   UTO-Heuried GmbH — script.js
   Language switcher + UI helpers
   ============================================================ */

(function () {
  'use strict';

  /* ── Translations ─────────────────────────────────────────
     Keys map to [data-i18n] attribute values in the HTML.
     Multi-line strings use \n for <br> injection where needed.
  ──────────────────────────────────────────────────────────── */
  const TRANSLATIONS = {
    de: {
      /* NAV */
      'nav.home':       'Home',
      'nav.tax':        'Steuererklärung',
      'nav.retirement': 'Vorsorgeberatung',
      'nav.privacy':    'Datenschutzerklärung',
      'nav.agb':        'AGB',
      'nav.contact':    'Kontakt',
      'nav.brand-sub':  'Steuer- und Finanzberatung',

      /* HERO */
      'hero.badge':     'Zürich · Gegründet 2004',
      'hero.h1':        'Steuer- und Finanzberatung',
      'hero.h1-span':   'UTO-Heuried GmbH',
      'hero.sub':       'Wir erbringen umfassende Leistungen für Private, Selbständige sowie kleinere Unternehmen in der gesamten Schweiz.',
      'hero.intro':     'Herzlich Willkommen bei der Steuer- und Finanzberatung UTO-Heuried GmbH. Wir, ein kleines Treuhandbüro in Zürich, bieten Ihnen sorgfältige und kompetente Steuererklärungen, Buchhaltungen als auch optimierte Jahresabschlüsse sowie Beratungen bei Versicherungen, Vorsorgen, Firmenneugründungen und Finanzen. Um Ihnen eine optimale und individuelle Beratung zu garantieren, legen wir grossen Wert auf die enge Zusammenarbeit mit dem Kunden. Einfach, effizient und zu fairen Preisen!',
      'hero.cta1':      'Unsere Preisliste',
      'hero.cta2':      'Kontaktieren Sie uns',
      'hero.stat1':     '20+ Jahre Erfahrung',
      'hero.stat2':     'Ganz Schweiz',
      'hero.stat3':     'Faire Preise',

      /* SERVICES OVERVIEW */
      'svc.label':      'Leistungen',
      'svc.title':      'Was wir für Sie tun',
      'svc.subtitle':   'Von der Steuererklärung bis zur Vorsorgeplanung – alles aus einer Hand.',
      'svc.tax.title':  'Steuererklärung',
      'svc.tax.text':   'Kompetente und sorgfältige Bearbeitung Ihrer Steuererklärung – für Private, Selbständige und KMU in der ganzen Schweiz.',
      'svc.tax.more':   'Mehr erfahren →',
      'svc.ret.title':  'Vorsorgeberatung',
      'svc.ret.text':   'Individuelle Planung Ihrer Altersvorsorge – 1., 2. und 3. Säule – zugeschnitten auf Ihre persönliche Situation.',
      'svc.ret.more':   'Mehr erfahren →',
      'svc.book.title': 'Buchhaltung',
      'svc.book.text':  'Professionelle Buchführung und optimierte Jahresabschlüsse für Einzelfirmen und kleinere Unternehmen.',
      'svc.book.more':  'Mehr erfahren →',

      /* TAX RETURNS */
      'tax.label':    'Leistung',
      'tax.title':    'Steuererklärung',
      'tax.text':     'Zerbrechen Sie sich nicht weiterhin den Kopf über Ihre komplizierte Steuererklärung und lassen Sie uns Ihre Steuerangelegenheiten effizient erledigen. Unser Steuerspezialist informiert Sie ausführlich darüber, worauf Sie achten müssen, um Ihre Steuerbelastung optimieren zu können. Aufgrund dessen legen wir hohen Wert auf unsere individuelle Kundenberatung. Falls Sie nun Ihre Steuererklärung von uns erledigen lassen wollen, kontaktieren Sie uns doch oder schicken Sie uns Ihre Steuerunterlagen per Post. Bitte vergessen Sie nicht, die entsprechenden Unterlagen beizulegen.',
      'tax.aside':    'Typische Unterlagen',
      'tax.doc1':     'Lohnausweis / Rentenbescheid',
      'tax.doc2':     'Bankbelege & Vermögensauszüge',
      'tax.doc3':     'Versicherungspolicen',
      'tax.doc4':     'Belege für Abzüge (Berufskosten, Krankheit etc.)',
      'tax.doc5':     'Vorjährige Steuererklärung',
      'tax.doc6':     'Belege für Liegenschaftskosten (falls zutreffend)',
      'tax.cta':      'Jetzt Kontakt aufnehmen',

      /* RETIREMENT */
      'ret.label':    'Leistung',
      'ret.title':    'Vorsorgeberatung',
      'ret.text1':    'Man kann nie früh genug anfangen seine Zukunft zu planen. Daher denken sie rechtzeitig an Ihr Leben nach der Pensionierung. Durch einen Vorsorge können Sie unbeschwert Ihre Zeit nach der Pensionierung geniessen und müssen sich keine Gedanken mehr über Ihre Finanzsituation machen.',
      'ret.text2':    'Wir begleiten Sie durch individuelle, genaue, optimale Kundenberatung auf der Suche nach einer massgeschneiderten Vorsorge nur für Sie. Egal ob nun eine gebundene, freie Vorsorge, Lebensversicherung oder eine 2. Säule etc. wir bieten Ihnen alles aus dem Vorsorgesystem der Schweiz.',
      'ret.text3':    'Die 3. Säule ist zwar freiwillig, dennoch eine sehr wichtige Ergänzung zu den Leistungen der 1. (AHV/IV) und der 2. (Pensionskasse, BVG) Säule.',
      'ret.benefits': 'Wichtige Versicherungsleistungen',
      'ret.b1':       'Altersleistungen ab Pensionierungsalter',
      'ret.b2':       'Todesfallleistungen für Hinterbliebene',
      'ret.b3':       'Erwerbsunfähigkeitsrente bei Invalidität',
      'ret.b4':       'Kapitalauszahlung bei Erreichen des Rentenalters',
      'ret.withdraw': 'Vorbezugsmöglichkeiten (Strukturelle Bedingungen)',
      'ret.w1':       'Erreichen des ordentlichen AHV-Rentenalters',
      'ret.w2':       'Erwerb von selbst genutztem Wohneigentum (WEF)',
      'ret.w3':       'Aufnahme einer selbständigen Erwerbstätigkeit',
      'ret.w4':       'Definitive Ausreise aus der Schweiz',
      'ret.w5':       'Invalidität ab einem Invaliditätsgrad von 70%',
      'ret.w6':       'Todesfall – Leistung an Begünstigte',
      'ret.w7':       'Freizügigkeitsfall (Austritt aus der Pensionskasse)',
      'ret.w8':       'Rückzahlung eines WEF-Vorbezugs',
      'ret.p1.num':   '1. Säule',
      'ret.p1.name':  'AHV / IV',
      'ret.p2.num':   '2. Säule',
      'ret.p2.name':  'Pensionskasse BVG',
      'ret.p3.num':   '3. Säule',
      'ret.p3.name':  'Privat & freiwillig',
      'ret.cta':      'Jetzt Kontakt aufnehmen',

      /* PRIVACY */
      'priv.label':   'Rechtliches',
      'priv.title':   'Datenschutzerklärung',
      'priv.h1':      '1. Verantwortliche Stelle',
      'priv.p1':      'Verantwortlich für die Datenbearbeitung auf dieser Website ist die UTO-Heuried GmbH, Birmensdorferstrasse 280, 8055 Zürich (nachfolgend «wir» oder «Unternehmen»). Diese Datenschutzerklärung gilt gemäss dem Schweizer Bundesgesetz über den Datenschutz (DSG, revidierte Fassung ab 1. September 2023).',
      'priv.h2':      '2. Erhobene Daten über das Kontaktformular',
      'priv.p2':      'Wenn Sie unser Kontaktformular verwenden, erheben wir folgende personenbezogene Daten: Name, E-Mail-Adresse, Telefonnummer (fakultativ), Betreff und Nachrichteninhalt. Diese Daten werden ausschliesslich zur Beantwortung Ihrer Anfrage verwendet und nicht an Dritte weitergegeben.',
      'priv.h3':      '3. Zweck und Rechtsgrundlage der Bearbeitung',
      'priv.p3':      'Die Daten werden auf Grundlage eines überwiegenden berechtigten Interesses (Art. 31 Abs. 1 DSG) bzw. zur Vertragserfüllung (Art. 31 Abs. 2 lit. a DSG) bearbeitet. Ihr Interesse an einer Beratungsanfrage begründet die Notwendigkeit der Datenerhebung.',
      'priv.h4':      '4. Aufbewahrungsdauer',
      'priv.p4':      'Ihre Kontaktdaten werden so lange aufbewahrt, wie dies für die Bearbeitung Ihres Anliegens erforderlich ist, höchstens jedoch 10 Jahre gemäss Schweizer Aufbewahrungspflichten. Danach werden die Daten sicher gelöscht.',
      'priv.h5':      '5. Ihre Rechte',
      'priv.p5':      'Sie haben das Recht auf Auskunft, Berichtigung, Löschung und Einschränkung der Bearbeitung Ihrer personenbezogenen Daten. Bitte richten Sie entsprechende Anfragen schriftlich an uto-heuried@bluewin.ch. Bei Streitigkeiten können Sie sich an den Eidgenössischen Datenschutz- und Öffentlichkeitsbeauftragten (EDÖB) wenden.',
      'priv.h6':      '6. Cookies & Tracking',
      'priv.p6':      'Diese Website verwendet keine Tracking-Cookies und keine Analyse-Tools von Drittanbietern. Es findet keine Auswertung Ihres Nutzerverhaltens statt.',

      /* AGB */
      'agb.label':    'Rechtliches',
      'agb.title':    'Allgemeine Geschäftsbedingungen',
      'agb.h1':       '1. Geltungsbereich',
      'agb.p1':       'Diese Allgemeinen Geschäftsbedingungen gelten für alle Mandats- und Beratungsleistungen der UTO-Heuried GmbH (nachfolgend «Treuhandbüro») gegenüber ihren Klienten.',
      'agb.h2':       '2. Leistungsumfang',
      'agb.p2':       'Das Treuhandbüro erbringt Dienstleistungen in den Bereichen Steuererklärungen, Buchhaltung, Jahresabschlüsse, Vorsorgeberatung sowie Unternehmensberatung. Der genaue Leistungsumfang wird im Mandatsvertrag schriftlich festgehalten.',
      'agb.h3':       '3. Vertraulichkeit',
      'agb.p3':       'Das Treuhandbüro verpflichtet sich zur strikten Vertraulichkeit aller Klientendaten und Geschäftsinformationen. Die Berufsgeheimnisverpflichtung gilt unbefristet, auch nach Beendigung des Mandatsverhältnisses. Daten werden nicht an Dritte weitergegeben, ausser wenn dies gesetzlich vorgeschrieben ist.',
      'agb.h4':       '4. Mitwirkungspflicht des Klienten',
      'agb.p4':       'Der Klient ist verpflichtet, alle erforderlichen Unterlagen vollständig, richtig und rechtzeitig zur Verfügung zu stellen. Das Treuhandbüro haftet nicht für Nachteile, die aus unvollständigen oder unrichtigen Angaben des Klienten entstehen.',
      'agb.h5':       '5. Honorar und Zahlungsbedingungen',
      'agb.p5':       'Die Honorare richten sich nach dem vereinbarten Stundenansatz oder nach einem Pauschalhonorar gemäss Offerte. Rechnungen sind innert 30 Tagen ab Rechnungsdatum zahlbar. Bei Zahlungsverzug werden Verzugszinsen von 5% p.a. erhoben.',
      'agb.h6':       '6. Haftungsbeschränkung',
      'agb.p6':       'Die Haftung des Treuhandbüros ist auf Fälle grober Fahrlässigkeit und vorsätzlicher Pflichtverletzung beschränkt. Eine weitergehende Haftung, insbesondere für mittelbare Schäden, ist ausgeschlossen.',
      'agb.h7':       '7. Anzuwendendes Recht und Gerichtsstand',
      'agb.p7':       'Es gilt Schweizer Recht. Gerichtsstand ist Zürich.',

      /* CONTACT */
      'con.label':    'Kontakt',
      'con.title':    'Sprechen Sie uns an',
      'con.subtitle': 'Wir freuen uns auf Ihre Nachricht. Kontaktieren Sie uns telefonisch, per E-Mail oder nutzen Sie das Formular.',
      'con.addr':     'Adresse',
      'con.phone':    'Telefon',
      'con.mobile':   'Mobile',
      'con.email':    'E-Mail',
      'form.name':    'Name',
      'form.email':   'E-Mail',
      'form.phone':   'Telefon',
      'form.subject': 'Betreff',
      'form.message': 'Nachricht',
      'form.submit':  'Nachricht senden',
      'form.success': 'Vielen Dank! Ihre Nachricht wurde gesendet. Wir melden uns bald.',

      /* FOOTER */
      'foot.copy':    '© 2024 UTO-Heuried GmbH · Alle Rechte vorbehalten',
      'foot.privacy': 'Datenschutzerklärung',
      'foot.agb':     'AGB',
      'foot.contact': 'Kontakt',
    },

    en: {
      /* NAV */
      'nav.home':       'Home',
      'nav.tax':        'Tax Returns',
      'nav.retirement': 'Retirement Planning',
      'nav.privacy':    'Privacy Policy',
      'nav.agb':        'Terms & Conditions',
      'nav.contact':    'Contact',
      'nav.brand-sub':  'Tax and Financial Consulting',

      /* HERO */
      'hero.badge':     'Zurich · Founded 2004',
      'hero.h1':        'Tax and Financial Consulting',
      'hero.h1-span':   'UTO-Heuried GmbH',
      'hero.sub':       'We provide comprehensive services for private individuals, self-employed persons, and smaller businesses throughout Switzerland.',
      'hero.intro':     'A warm welcome to Tax and Financial Consulting UTO-Heuried GmbH. We, a small fiduciary office (Treuhandbüro) in Zurich, offer you meticulous and competent tax returns, bookkeeping, and optimized annual financial statements, as well as consultations regarding insurance, retirement planning, new business formations, and finances. In order to guarantee you optimal and individualized consulting, we place great value on working closely with our clients. Simple, efficient, and at fair prices!',
      'hero.cta1':      'Our Price List',
      'hero.cta2':      'Contact Us',
      'hero.stat1':     '20+ Years Experience',
      'hero.stat2':     'All of Switzerland',
      'hero.stat3':     'Fair Prices',

      /* SERVICES OVERVIEW */
      'svc.label':      'Services',
      'svc.title':      'What We Do For You',
      'svc.subtitle':   'From tax returns to retirement planning – everything from a single source.',
      'svc.tax.title':  'Tax Returns',
      'svc.tax.text':   'Competent and meticulous preparation of your tax return – for private individuals, the self-employed, and SMEs throughout Switzerland.',
      'svc.tax.more':   'Learn more →',
      'svc.ret.title':  'Retirement Planning',
      'svc.ret.text':   'Individual planning of your retirement provision – 1st, 2nd, and 3rd pillars – tailored to your personal situation.',
      'svc.ret.more':   'Learn more →',
      'svc.book.title': 'Bookkeeping',
      'svc.book.text':  'Professional bookkeeping and optimized annual financial statements for sole proprietors and smaller businesses.',
      'svc.book.more':  'Learn more →',

      /* TAX RETURNS */
      'tax.label':    'Service',
      'tax.title':    'Tax Returns',
      'tax.text':     'Stop racking your brain over your complicated tax return and let us handle your tax matters efficiently. Our tax specialist will inform you in detail about what you need to look out for in order to optimize your tax burden. For this reason, we place a high value on our individualized client consultation. If you would now like us to handle your tax return, please contact us or send us your tax documents by mail. Please do not forget to enclose or bring along your relevant tax documents.',
      'tax.aside':    'Typical Documents',
      'tax.doc1':     'Salary statement / pension notice',
      'tax.doc2':     'Bank statements & asset extracts',
      'tax.doc3':     'Insurance policies',
      'tax.doc4':     'Receipts for deductions (professional expenses, medical costs, etc.)',
      'tax.doc5':     'Previous year\'s tax return',
      'tax.doc6':     'Property expense receipts (if applicable)',
      'tax.cta':      'Get in touch now',

      /* RETIREMENT */
      'ret.label':    'Service',
      'ret.title':    'Retirement Planning',
      'ret.text1':    'You can never start planning your future too early. Therefore, think about your life after retirement in good time. Through retirement planning, you can enjoy your time after retirement care-free and no longer have to worry about your financial situation.',
      'ret.text2':    'We guide you through individualized, precise, and optimal client consulting in the search for a tailored retirement plan just for you. Whether it is a restricted or unrestricted retirement plan, life insurance, or a 2nd pillar etc., we offer you everything from the Swiss pension system.',
      'ret.text3':    'Although the 3rd pillar is voluntary, it is nevertheless a very important supplement to the benefits of the 1st (AHV/IV) and 2nd (Pensionskasse, BVG) pillars.',
      'ret.benefits': 'Key Insurance Benefits',
      'ret.b1':       'Retirement benefits from pensionable age',
      'ret.b2':       'Death benefits for surviving dependants',
      'ret.b3':       'Disability pension in case of incapacity',
      'ret.b4':       'Lump-sum payout upon reaching retirement age',
      'ret.withdraw': 'Early Withdrawal Conditions (Structural)',
      'ret.w1':       'Reaching the ordinary AHV retirement age',
      'ret.w2':       'Purchase of owner-occupied residential property (WEF)',
      'ret.w3':       'Taking up self-employed activity',
      'ret.w4':       'Permanently leaving Switzerland',
      'ret.w5':       'Disability of at least 70% degree of invalidity',
      'ret.w6':       'Death – benefit paid to designated beneficiaries',
      'ret.w7':       'Vesting event (leaving the pension fund)',
      'ret.w8':       'Repayment of a WEF advance withdrawal',
      'ret.p1.num':   '1st Pillar',
      'ret.p1.name':  'AHV / IV',
      'ret.p2.num':   '2nd Pillar',
      'ret.p2.name':  'Pension Fund BVG',
      'ret.p3.num':   '3rd Pillar',
      'ret.p3.name':  'Private & voluntary',
      'ret.cta':      'Get in touch now',

      /* PRIVACY */
      'priv.label':   'Legal',
      'priv.title':   'Privacy Policy',
      'priv.h1':      '1. Data Controller',
      'priv.p1':      'Responsible for data processing on this website is UTO-Heuried GmbH, Birmensdorferstrasse 280, 8055 Zurich (hereinafter "we" or "Company"). This privacy policy applies in accordance with the Swiss Federal Act on Data Protection (FADP, revised version as of 1 September 2023).',
      'priv.h2':      '2. Data Collected via the Contact Form',
      'priv.p2':      'When you use our contact form, we collect the following personal data: name, email address, telephone number (optional), subject, and message content. This data is used exclusively to respond to your enquiry and is not passed on to third parties.',
      'priv.h3':      '3. Purpose and Legal Basis for Processing',
      'priv.p3':      'Data is processed on the basis of a predominantly legitimate interest (Art. 31 para. 1 FADP) or for the performance of a contract (Art. 31 para. 2 lit. a FADP). Your interest in a consulting enquiry justifies the necessity of data collection.',
      'priv.h4':      '4. Retention Period',
      'priv.p4':      'Your contact data will be retained for as long as necessary to process your matter, but for no longer than 10 years in accordance with Swiss retention obligations. After this period, the data will be securely deleted.',
      'priv.h5':      '5. Your Rights',
      'priv.p5':      'You have the right to access, rectify, erase, and restrict the processing of your personal data. Please address relevant requests in writing to uto-heuried@bluewin.ch. In the event of a dispute, you may contact the Federal Data Protection and Information Commissioner (FDPIC).',
      'priv.h6':      '6. Cookies & Tracking',
      'priv.p6':      'This website does not use tracking cookies or third-party analytics tools. No analysis of your user behaviour takes place.',

      /* AGB */
      'agb.label':    'Legal',
      'agb.title':    'Terms & Conditions',
      'agb.h1':       '1. Scope',
      'agb.p1':       'These General Terms and Conditions apply to all mandate and consulting services provided by UTO-Heuried GmbH (hereinafter "fiduciary office") to its clients.',
      'agb.h2':       '2. Scope of Services',
      'agb.p2':       'The fiduciary office provides services in the areas of tax returns, bookkeeping, annual financial statements, retirement planning, and business consulting. The exact scope of services is set out in writing in the mandate agreement.',
      'agb.h3':       '3. Confidentiality',
      'agb.p3':       'The fiduciary office undertakes to maintain strict confidentiality of all client data and business information. The professional secrecy obligation applies indefinitely, including after termination of the mandate relationship. Data is not shared with third parties unless required by law.',
      'agb.h4':       '4. Client\'s Duty to Cooperate',
      'agb.p4':       'The client is obliged to make all required documents available completely, accurately, and in a timely manner. The fiduciary office is not liable for any disadvantages arising from incomplete or inaccurate information provided by the client.',
      'agb.h5':       '5. Fees and Payment Terms',
      'agb.p5':       'Fees are based on the agreed hourly rate or a flat fee as per the quotation. Invoices are payable within 30 days of the invoice date. In the event of late payment, default interest of 5% p.a. will be charged.',
      'agb.h6':       '6. Limitation of Liability',
      'agb.p6':       'The liability of the fiduciary office is limited to cases of gross negligence and wilful breach of duty. Any further liability, in particular for indirect damages, is excluded.',
      'agb.h7':       '7. Governing Law and Jurisdiction',
      'agb.p7':       'Swiss law applies. The place of jurisdiction is Zurich.',

      /* CONTACT */
      'con.label':    'Contact',
      'con.title':    'Get In Touch',
      'con.subtitle': 'We look forward to your message. Contact us by phone, email, or use the form.',
      'con.addr':     'Address',
      'con.phone':    'Phone',
      'con.mobile':   'Mobile',
      'con.email':    'Email',
      'form.name':    'Name',
      'form.email':   'Email',
      'form.phone':   'Phone',
      'form.subject': 'Subject',
      'form.message': 'Message',
      'form.submit':  'Send Message',
      'form.success': 'Thank you! Your message has been sent. We will be in touch shortly.',

      /* FOOTER */
      'foot.copy':    '© 2024 UTO-Heuried GmbH · All rights reserved',
      'foot.privacy': 'Privacy Policy',
      'foot.agb':     'Terms & Conditions',
      'foot.contact': 'Contact',
    }
  };

  /* ── State ────────────────────────────────────────────────── */
  let currentLang = localStorage.getItem('uto-lang') || 'de';

  /* ── Apply translations ───────────────────────────────────── */
  function applyLang(lang) {
    const t = TRANSLATIONS[lang];
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (t[key] !== undefined) el.textContent = t[key];
    });

    /* Update placeholders */
    document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (t[key] !== undefined) el.placeholder = t[key];
    });

    /* Update lang-btn active state */
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    /* Update <html lang> attribute */
    document.documentElement.lang = lang;

    currentLang = lang;
    localStorage.setItem('uto-lang', lang);
  }

  /* ── Language buttons ─────────────────────────────────────── */
  function initLangSwitcher() {
    document.querySelectorAll('.lang-btn').forEach(btn => {
      btn.addEventListener('click', () => applyLang(btn.dataset.lang));
    });
  }

  /* ── Sticky nav / active link highlighting ────────────────── */
  function initScrollSpy() {
    const sections = document.querySelectorAll('section[id]');
    const links    = document.querySelectorAll('.nav-links a[href^="#"]');

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = entry.target.id;
          links.forEach(a => {
            a.classList.toggle('active', a.getAttribute('href') === '#' + id);
          });
        }
      });
    }, { rootMargin: '-40% 0px -55% 0px' });

    sections.forEach(s => observer.observe(s));
  }

  /* ── Mobile menu ──────────────────────────────────────────── */
  function initMobileMenu() {
    const toggle = document.getElementById('nav-toggle');
    const links  = document.querySelector('.nav-links');
    if (!toggle || !links) return;

    toggle.addEventListener('click', () => {
      const open = links.classList.toggle('open');
      toggle.classList.toggle('open', open);
      toggle.setAttribute('aria-expanded', open);
    });

    /* Close on link click */
    links.querySelectorAll('a').forEach(a => {
      a.addEventListener('click', () => {
        links.classList.remove('open');
        toggle.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ── Back-to-top ──────────────────────────────────────────── */
  function initBackTop() {
    const btn = document.getElementById('back-top');
    if (!btn) return;
    window.addEventListener('scroll', () => {
      btn.classList.toggle('visible', window.scrollY > 400);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
  }

  /* ── Smooth scroll for anchor links ──────────────────────── */
  function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
      a.addEventListener('click', e => {
        const target = document.querySelector(a.getAttribute('href'));
        if (!target) return;
        e.preventDefault();
        const offset = 80;
        const top = target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });
      });
    });
  }

  /* ── Contact form (demo submit) ───────────────────────────── */
  function initForm() {
    const form    = document.getElementById('contact-form');
    const success = document.getElementById('form-success');
    if (!form) return;

    form.addEventListener('submit', e => {
      e.preventDefault();
      /* In production: replace this block with a fetch() to your backend. */
      form.style.display = 'none';
      success.style.display = 'block';
      success.textContent = TRANSLATIONS[currentLang]['form.success'];
    });
  }

  /* ── Init ─────────────────────────────────────────────────── */
  document.addEventListener('DOMContentLoaded', () => {
    initLangSwitcher();
    applyLang(currentLang);
    initScrollSpy();
    initMobileMenu();
    initBackTop();
    initSmoothScroll();
    initForm();
  });
})();
