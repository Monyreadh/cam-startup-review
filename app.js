(() => {
  const vantaTarget = document.getElementById('homeVanta');
  const prefersReducedMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
  if (vantaTarget && !prefersReducedMotion && window.THREE && window.VANTA?.GLOBE) {
    try {
      window.csrVantaEffect = window.VANTA.GLOBE({
        el: vantaTarget,
        THREE: window.THREE,
        color: 0x1a522b,
        color2: 0xffca26,
        backgroundColor: 0xf7f7f1,
        backgroundAlpha: 1,
        size: 0.8,
        points: 9,
        maxDistance: 22,
        spacing: 18,
        showDots: true,
        mouseControls: false,
        touchControls: false,
        gyroControls: false,
        scale: 1,
        scaleMobile: 1.25
      });
    } catch {
      vantaTarget.classList.add('vanta-unavailable');
    }
  }

  const menuButton = document.getElementById('mobileMenu');
  const nav = document.getElementById('nav');
  const menuBackdrop = document.getElementById('menuBackdrop');
  const closeMenuButton = document.getElementById('closeMenu');
  const stakeholderToggle = document.getElementById('stakeholderToggle');
  const stakeholderNavLinks = document.getElementById('stakeholderNavLinks');
  if (nav) {
    const categories = window.CSR_STAKEHOLDER_CATEGORIES || [];
    categories.forEach(category => {
      const link = document.createElement('a');
      link.className = 'stakeholder-nav-link';
      link.href = `stakeholders.html?tab=${encodeURIComponent(category.slug)}`;
      link.dataset.stakeholderSlug = category.slug;
      link.textContent = category.title;
      stakeholderNavLinks?.append(link);
    });

    const currentFile = window.location.pathname.split('/').pop() || 'index.html';
    nav.querySelectorAll('[data-nav-page]').forEach(link => {
      if (link.getAttribute('href') === currentFile) link.setAttribute('aria-current', 'page');
    });
    const selectedStakeholderTab = new URLSearchParams(window.location.search).get('tab');
    stakeholderNavLinks?.querySelectorAll('[data-stakeholder-slug]').forEach(link => {
      if (link.dataset.stakeholderSlug === selectedStakeholderTab) link.setAttribute('aria-current', 'page');
    });

    const setStakeholderMenuOpen = open => {
      if (!stakeholderToggle || !stakeholderNavLinks) return;
      stakeholderToggle.setAttribute('aria-expanded', String(open));
      stakeholderNavLinks.hidden = !open;
      stakeholderToggle.classList.toggle('expanded', open);
    };
    const isStakeholderPage = currentFile === 'stakeholders.html';
    setStakeholderMenuOpen(isStakeholderPage);
    stakeholderToggle?.addEventListener('click', () => {
      setStakeholderMenuOpen(stakeholderToggle.getAttribute('aria-expanded') !== 'true');
    });

    const openMenu = () => {
      nav.classList.add('open');
      nav.setAttribute('aria-hidden', 'false');
      nav.inert = false;
      menuButton?.setAttribute('aria-expanded', 'true');
      menuButton?.setAttribute('aria-label', 'Close navigation');
      if (menuBackdrop) menuBackdrop.hidden = false;
      document.body.classList.add('menu-open');
      closeMenuButton?.focus();
    };
    const closeMenu = () => {
      nav.classList.remove('open');
      nav.setAttribute('aria-hidden', 'true');
      nav.inert = true;
      menuButton?.setAttribute('aria-expanded', 'false');
      menuButton?.setAttribute('aria-label', 'Open navigation');
      if (menuBackdrop) menuBackdrop.hidden = true;
      document.body.classList.remove('menu-open');
      menuButton?.focus();
    };

    menuButton?.addEventListener('click', () => {
      if (nav.classList.contains('open')) closeMenu();
      else openMenu();
    });
    closeMenuButton?.addEventListener('click', closeMenu);
    menuBackdrop?.addEventListener('click', closeMenu);
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && nav.classList.contains('open')) closeMenu();
    });
  }

  const spotlight = document.getElementById('eventSpotlight');
  if (spotlight) {
    const slides = [...spotlight.querySelectorAll('.spotlight-slide')];
    const dots = [...spotlight.querySelectorAll('.spotlight-dot')];
    const currentCount = document.getElementById('spotlightCurrent');
    const previous = document.getElementById('spotlightPrev');
    const next = document.getElementById('spotlightNext');
    let activeIndex = 0;

    const showSlide = index => {
      activeIndex = (index + slides.length) % slides.length;
      slides.forEach((slide, slideIndex) => {
        const active = slideIndex === activeIndex;
        slide.hidden = !active;
        slide.setAttribute('aria-hidden', String(!active));
      });
      dots.forEach((dot, dotIndex) => {
        const active = dotIndex === activeIndex;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-pressed', String(active));
      });
      if (currentCount) currentCount.textContent = String(activeIndex + 1).padStart(2, '0');
    };

    previous?.addEventListener('click', () => showSlide(activeIndex - 1));
    next?.addEventListener('click', () => showSlide(activeIndex + 1));
    dots.forEach((dot, index) => dot.addEventListener('click', () => showSlide(index)));
    spotlight.addEventListener('keydown', event => {
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        showSlide(activeIndex - 1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        showSlide(activeIndex + 1);
      }
    });
    let touchStartX = null;
    spotlight.addEventListener('touchstart', event => { touchStartX = event.changedTouches[0].clientX; }, { passive: true });
    spotlight.addEventListener('touchend', event => {
      if (touchStartX === null) return;
      const delta = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(delta) > 50) showSlide(activeIndex + (delta < 0 ? 1 : -1));
      touchStartX = null;
    }, { passive: true });
  }

  const eventGrid = document.getElementById('eventGrid');

  const events = [
    { start: '2026-01-19', date: '19 Jan 2026', title: 'JICA Quest Demo Day', venue: 'Tokyo Innovation Base' },
    { start: '2026-01-23', date: '23 Jan 2026', title: 'Executive AI Recruitment Summit 2026 by Workingna', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-01-23', date: '23 Jan 2026', title: 'Innovation Technology Competition Season 3', venue: 'CamTech University' },
    { start: '2026-01-28', date: '28 Jan 2026', title: 'GCIP Cohort 3 Award Ceremony', venue: 'Shangri-La Hotel Phnom Penh' },
    { start: '2026-01-29', date: '29 Jan 2026', title: 'Launch Event of Digital Insights', venue: 'Innovation Center, CADT' },
    { start: '2026-01-29', date: '29 Jan 2026', title: 'JCI Founders Connect with CEO of Brown Coffee', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-02-04', date: '4 Feb 2026', title: 'IBC Inaugural Startup Stories Luncheon', venue: 'Hyatt Regency Phnom Penh' },
    { start: '2026-02-05', date: '5 Feb 2026', title: 'Siem Reap EcoHub Networking Event', venue: 'EHT Paul Dubrule' },
    { start: '2026-02-07', date: '7 Feb 2026', title: 'Cambodia STEM Festival 2026', venue: 'Premier Center Sen Sok' },
    { start: '2026-02-13', date: '13 Feb 2026', title: 'SBA Blended Finance Event', venue: 'Hyatt Regency Phnom Penh', summary: 'Forum: Blended Finance for Inclusive and Sustainable Growth. The announcement listed a 13:30–19:00 program with a keynote, panel, breakout session and networking.' },
    { start: '2026-02-15', date: '15 Feb 2026', title: 'Bamnang Open House', venue: 'Bamnang Campus 5' },
    { start: '2026-02-24', date: '24 Feb 2026', title: 'DGIA Scaling Green X Digital Solutions', venue: 'Connexion, Koh Pich' },
    { start: '2026-02-25', date: '25 Feb 2026', title: '33rd Give A Day Event', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-03-05', date: '5 Mar 2026', title: 'Cambodia Entrepreneur Showcase', venue: 'Hyatt Regency Phnom Penh' },
    { start: '2026-03-07', date: '7 Mar 2026', title: 'Junlen Next Photoshoot Campaign', venue: 'Rose Apple Square Siem Reap' },
    { start: '2026-03-11', date: '11 Mar 2026', title: 'National Strategy of Ecosystem Development Workshop', venue: 'Sokha Phnom Penh Hotel & Residence' },
    { start: '2026-03-17', date: '17 Mar 2026', title: 'CJAP Cohort 8 Demo Day', venue: 'CJCC Room 9 & Zoom' },
    { start: '2026-03-26', end: '2026-03-28', date: '26–28 Mar 2026', title: '4th National STI Day', venue: 'Koh Pich Exhibition & Convention Center' },
    { start: '2026-03-29', date: '29 Mar 2026', title: 'ACTSmart Showcase', venue: 'AUPP Technology Center' },
    { start: '2026-03-30', date: '30 Mar 2026', title: 'API Launch Event 2026: Connecting for Local Impact through Innovation & Partnership', venue: 'Novotel Phnom Penh BKK1' },
    { start: '2026-04-24', date: '24 Apr 2026', title: 'Startup Innovation Weekend', venue: 'Raintree' },
    { start: '2026-04-29', date: '29 Apr 2026', title: 'SparkMeet 5: Aligning Your Value Proposition', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-05-24', date: '24 May 2026', title: 'Blockchain Community Pizza Day', venue: 'Polo Food Siem Reap' },
    { start: '2026-05-28', date: '28 May 2026', title: 'SparkMeet 5: E-Commerce & Logistics', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-06-03', date: '3 Jun 2026', title: 'CJAP Cohort 9 Pitching & Promotional Event', venue: 'CJCC (Angkor Kizuna Hall)' },
    { start: '2026-06-16', date: '16 Jun 2026', title: 'La French Tech Tech Talk: Apps for Emerging Markets', venue: 'Aquation Theater, Koh Pich' },
    { start: '2026-06-25', date: '25 Jun 2026', title: 'Technopreneur Bootcamp 2.0 Launch Ceremony', venue: 'AUPP Technology Center' },
    { start: '2026-06-30', date: '30 Jun 2026', title: 'AmCham Tech Tuesday', venue: 'Raintree' },
    { start: '2026-07-01', date: '1 Jul 2026', title: '34th Give A Day Event', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-07-11', date: '11 Jul 2026', title: 'Waste Summit Cambodia', venue: 'Siem Reap House' },
    { start: '2026-07-30', date: '30 Jul 2026', title: 'National Business Financing Forum 2026', venue: 'Sokha Phnom Penh Hotel & Residence' },
    { start: '2026-07-31', date: '31 Jul 2026', title: 'Cambodia Tech Sprint Day', venue: 'The Factory Phnom Penh' },
    { start: '2026-08-05', date: '5 Aug 2026', title: 'Plug N Play Empowering Innovation', venue: 'AUPP Technology Center' },
    { start: '2026-08-10', end: '2026-08-14', date: '10–14 Aug 2026', title: 'Indonesia Exposure Trip', venue: 'Jakarta, Indonesia' },
    { start: '2026-08-11', date: '11 Aug 2026', title: 'Launch Ceremony of the National Strategy on Startup Development 2026–2030', venue: 'Sokha Phnom Penh Hotel' },
    { start: '2026-08-15', date: '15 Aug 2026', title: 'Cambodia Tech Summit', venue: 'AUPP' },
    { start: '2026-08-16', date: '16 Aug 2026', title: 'Firstwave AI Hackathon', venue: 'Ministry of Post & Telecommunications' },
    { start: '2026-08-21', date: '21 Aug 2026', title: 'GSG Structuring & Managing Blended Finance', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-08-21', date: '21 Aug 2026', title: 'Khmer Coders Meetup v7', venue: 'Raintree' },
    { start: '2026-08-28', date: '28 Aug 2026', title: 'Sparkmeet Season 5 X Founders Connect: AI-First Startups', venue: 'Raintree' },
    { start: '2026-08-29', date: '29 Aug 2026', title: 'Cambodia Data Trust Lab', venue: 'Novotel Phnom Penh BKK1' },
    { start: '2026-09-11', end: '2026-09-13', date: '11–13 Sep 2026', title: '3rd Digital Trade Forum and Online Expo', venue: 'Koh Pich, Halls G–L' },
    { start: '2026-09-15', end: '2026-09-21', date: '15–21 Sep 2026', title: 'Cambodia Clean Energy Week & Summit', venue: 'Raffles Hotel Le Royal' },
    { start: '2026-09-23', date: '23 Sep 2026', title: '35th Give A Day Event', venue: 'Hotel Cambodiana' },
    { start: '2026-09-28', date: '28 Sep 2026', title: 'GSG Building & Scaling Impact Startups', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-09-30', end: '2026-10-02', date: '30 Sep–2 Oct 2026', title: 'Cambodia Circular Economy Forum', venue: 'Sun & Moon Riverside Hotel, Phnom Penh' },
    { start: '2026-10-21', end: '2026-10-22', date: '21–22 Oct 2026', title: 'CODE-C 2026', venue: 'CADT Innovation Center, Phnom Penh', summary: 'The fifth-anniversary developer conference announcement listed Agentic AI, AI computing infrastructure, Physical AI, AI for software development, AI for development and open models as focus areas.' },
    { start: '2026-10-25', date: '25 Oct 2026', title: 'Young Founders Summit Cambodia 2026', venue: 'Wavesparks' },
    { start: '2026-11-15', date: '15 Nov 2026', title: 'FrancoTech Innovation Competition', venue: 'Koh Pich Exhibition & Convention Center' },
    { start: '2026-11-16', end: '2026-11-18', date: '16–18 Nov 2026', title: 'ASEAN Startup Connect', venue: 'Koh Pich Exhibition Center & Sunway Hotel' },
    { start: '2026-11-19', date: '19 Nov 2026', title: 'CAMESCO 2026', venue: 'Shangri-La Hotel Phnom Penh' },
    { start: '2026-01-18', date: '18 Jan 2026', title: 'Startup Expo', venue: 'Phum Impact, Battambang' },
    { start: '2026-01-18', date: '18 Jan 2026', title: 'Elevate', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-01-28', date: '28 Jan 2026', title: 'Founder Connect: Agriculture & Food Innovation in Cambodia', venue: 'KY iCenter', summary: 'Speakers included Neak Sokkim, founder and CEO of Chalatex.' },
    { start: '2026-01-31', date: '31 Jan 2026', title: 'Startup Expo', venue: 'Phum Impact, Battambang' },
    { start: '2026-02-01', date: '1 Feb 2026', title: 'Elevate', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-02-12', date: '12 Feb 2026', title: 'Entrepreneur Investment Support Information Session', venue: 'Online' },
    { start: '2026-02-13', date: '13 Feb 2026', title: 'ACTSmart Networking Night', venue: 'Smart Startup Space, Koh Pich' },
    { start: '2026-02-15', date: '15 Feb 2026', title: 'Elevate', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-02-18', date: '18 Feb 2026', title: 'Venture Spark 2026', venue: 'Institute of Technology of Cambodia (ITC)' },
    { start: '2026-03-20', date: '20 Mar 2026', title: 'SparkMeet Season 5: Investor Storytelling & Pitch Deck Design', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-03-20', date: '20 Mar 2026', title: 'Digital Platform Accelerator Cohort 5: Launch Ceremony', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-04-04', date: '4 Apr 2026', title: 'Elevate', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-04-20', date: '20 Apr 2026', title: 'GSG Workshop: Understanding Impact Investment', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-04-25', date: '25 Apr 2026', title: 'Startup Ecosystem Forum 2026', venue: 'Chew & Bash Cambodia' },
    { start: '2026-05-12', date: '12 May 2026', title: 'Training Session: AI Immersion Day', venue: 'Zoom Online' },
    { start: '2026-05-12', date: '12 May 2026', title: 'Plug and Play VC Academy Info Session', venue: 'To be confirmed' },
    { start: '2026-05-20', date: '20 May 2026', title: 'Impact Talk: How to Build a More Sustainable Future?', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-05-23', date: '23 May 2026', title: 'Women Innovator Bootcamp: Enhancing Problem-Solving Skills with Technology', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-05-30', date: '30 May 2026', title: 'Women Innovator Bootcamp: Plan, Sketch, Design: Foundation of Digital Product Design', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-06-04', date: '4 Jun 2026', title: 'GSG Understanding Blended Finance Sharing Session', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-06-06', date: '6 Jun 2026', title: 'Women Innovator Bootcamp: Pitching with Confidence', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-06-09', date: '9 Jun 2026', title: 'Entrepreneur Investment Support Information Session', venue: 'Online' },
    { start: '2026-06-10', date: '10 Jun 2026', title: 'Manulife Training Session: Financial Resilience Program', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-06-13', date: '13 Jun 2026', title: 'Women Innovator Bootcamp: Innovation Showcase', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-06-17', date: '17 Jun 2026', title: 'AgriTech & Green Innovation Connect', venue: 'Jupiter Room, Innovation Center, CADT' },
    { start: '2026-06-17', date: '17 Jun 2026', title: 'DPA 5 Training Session: Legal Guide for Startups and SMEs', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-06-23', date: '23 Jun 2026', title: 'Manulife Training Session: Financial Resilience Program', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-06-26', date: '26 Jun 2026', title: 'Dynamic EntreVenture Talk', venue: 'National Incubation Center of Cambodia (NICC), RUPP' },
    { start: '2026-06-27', date: '27 Jun 2026', title: 'DGI Event: Gen Z Entrepreneurship Awareness', venue: 'Tribe Phnom Penh' },
    { start: '2026-06-27', date: '27 Jun 2026', title: 'National MSME Day 2026', venue: 'Shangri-La Hotel Phnom Penh' },
    { start: '2026-06-27', date: '27 Jun 2026', title: 'Panel: Navigating Financial Decisions for Entrepreneurs', venue: 'National Incubation Center of Cambodia (NICC), RUPP' },
    { start: '2026-06-28', date: '28 Jun 2026', title: 'Turing Hackathon Cycle 10 Demo Day', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-06-29', date: '29 Jun 2026', title: 'Ducker Workshop: Level Up Your ESO', venue: 'To be confirmed' },
    { start: '2026-06-30', date: '30 Jun 2026', title: 'Ducker Workshop: Idea to Traction: PMF to Proactive Validation', venue: 'Smart Startup Space, Koh Pich' },
    { start: '2026-07-01', date: '1 Jul 2026', title: 'Energy Flow: Clean Energy Transition & Digital Transformation', venue: 'CADT Innovation Center, Phnom Penh' },
    { start: '2026-07-02', date: '2 Jul 2026', title: 'SparkMeet Season 5: Founder Growth Journey', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-07-03', date: '3 Jul 2026', title: 'Khmer Enterprise Startup Awards 2026 Information Session', venue: 'Online via Google Meet' },
    { start: '2026-07-04', date: '4 Jul 2026', title: 'Firstwave AI Hackathon', venue: 'Institute of Technology of Cambodia (ITC)' },
    { start: '2026-07-07', date: '7 Jul 2026', title: 'CJCC BDS Mastery Program Networking & Launch Event', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-07-10', date: '10 Jul 2026', title: 'Khmer Enterprise Startup Awards 2026 Information Session', venue: 'Online via Google Meet' },
    { start: '2026-07-11', date: '11 Jul 2026', title: 'Workshop: Why Should Businesses Invest in Technology Systems', venue: 'Oakwood Premier Phnom Penh' },
    { start: '2026-07-14', end: '2026-07-16', date: '14–16 Jul 2026', title: 'ANDE Pan-Asia Convening 2026', venue: 'Online Zoom' },
    { start: '2026-07-17', date: '17 Jul 2026', title: 'GSG Sharing Session: Operationalizing Impact Financing', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-07-22', date: '22 Jul 2026', title: 'Digital Platform Accelerator 5 Demo Day', venue: 'Oakwood Premier Phnom Penh' },
    { start: '2026-07-25', date: '25 Jul 2026', title: 'Neaty Food Solution Training: Guide SMEs to Success in Cambodia Market', venue: 'Smart Startup Space, Koh Pich' },
    { start: '2026-07-25', end: '2026-07-26', date: '25–26 Jul 2026', title: 'Tech For Kids RISE Week 2026', venue: 'AUPP' },
    { start: '2026-07-30', date: '30 Jul 2026', title: 'La French Tech: Apero Tech Networking & After Work', venue: 'Penh House Hotel, Rooftop' },
    { start: '2026-08-05', date: '5 Aug 2026', title: 'NEXTGEN Enterprise 2.0 Launch Ceremony', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-08-06', date: '6 Aug 2026', title: 'SparkMeet Season 5 Workshop: From Maybe to Money', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-08-14', date: '14 Aug 2026', title: 'Reverse Innovation Cohort 6: Reverse Pitch Day', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-08-15', end: '2026-08-16', date: '15–16 Aug 2026', title: 'Mekong Tech Festival', venue: 'National Technical Training Institute (NTTI)' },
    { start: '2026-08-20', date: '20 Aug 2026', title: 'EDF Startup Investment Package Program 2 Launch Workshop', venue: 'Hyatt Regency Phnom Penh' },
    { start: '2026-09-15', date: '15 Sep 2026', title: 'NEXTGEN Enterprise 2.0 Master Class: Leveraging Technology to Help SMEs Improve Productivity', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-09-16', date: '16 Sep 2026', title: 'AmCham Funding Product Growth Sharing Session', venue: 'AmCham Exchange, Exchange Square Mall' },
    { start: '2026-09-22', end: '2026-09-25', date: '22–25 Sep 2026', title: 'Next Gen Day: Young Innovators Batch 3', venue: 'CADT Innovation Center, Phnom Penh' },
    { start: '2026-09-26', date: '26 Sep 2026', title: 'NASA Space Apps Challenge Online Sharing Session', venue: 'Online Zoom organized by Tech For Kids' },
    { start: '2026-09-28', date: '28 Sep 2026', title: 'GSG Panel: Corporations Adopting to Startup Solutions', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-10-17', end: '2026-10-18', date: '17–18 Oct 2026', title: 'My Cambodia Digital Experience Day', venue: 'AEON Mall Sen Sok' },
    { start: '2026-10-19', date: '19 Oct 2026', title: 'Reverse Innovation Online Training: PMF to Scale', venue: 'Online Zoom organized by TSC' },
    { start: '2026-10-22', date: '22 Oct 2026', title: 'EuroCham Cambodia Health Innovation Forum 2026', venue: 'Sun & Moon Riverside Hotel, Phnom Penh' },
    { start: '2026-10-27', date: '27 Oct 2026', title: 'BANDOS Startup Competition 2026 by NICC', venue: 'Online Information Session' },
    { start: '2026-10-29', date: '29 Oct 2026', title: 'Impact Talk', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-10-30', date: '30 Oct 2026', title: 'Reverse Innovation: The Fundraising Roadmap', venue: 'Online Zoom' },
    { start: '2026-10-30', date: '30 Oct 2026', title: 'Forest Ecopreneurs Networking Event', venue: 'Maloop Garden' },
    { start: '2026-10-31', date: '31 Oct 2026', title: 'Saharka Cyber Safety Summit', venue: 'AUPP Liger Leadership Academy' },
    { start: '2026-10-31', date: '31 Oct 2026', title: 'EntreVenture Talk', venue: 'Phum Impact, Battambang' },
    { start: '2026-11-05', date: '5 Nov 2026', title: 'Above & Beyond School: AI Harness Seminar', venue: 'Connexion, Koh Pich' },
    { start: '2026-11-08', date: '8 Nov 2026', title: 'Turing Hackathon Cycle 11 Demo Day', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-11-13', date: '13 Nov 2026', title: 'New Gen: Web3 & AI Panel', venue: 'Connexion, Koh Pich' },
    { start: '2026-11-14', date: '14 Nov 2026', title: 'Cambodia Blockchain Summit 2026', venue: 'The Last Stage Aquation Theatre' },
    { start: '2026-11-15', end: '2026-11-16', date: '15–16 Nov 2026', title: 'Black Swan Summit', venue: 'National Bank of Cambodia' },
    { start: '2026-11-17', date: '17 Nov 2026', title: 'CNAI Accelerator 4 Closing Ceremony', venue: 'Novotel Phnom Penh BKK1' },
    { start: '2026-11-18', date: '18 Nov 2026', title: 'CJAP Cohort 9 Demo Day', venue: 'CJCC Hall, Cambodia-Japan Cooperation Center' },
    { start: '2026-11-20', date: '20 Nov 2026', title: 'GSG: Unlocking Impact Capital in Cambodia', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-11-15', date: '15 Nov 2026', title: 'Cambodia Entrepreneurship Day (CED) 2026', venue: 'AUPP' },
    { start: '2026-11-15', date: '15 Nov 2026', title: 'NASA Space Apps Challenge Phnom Penh 2026', venue: 'AUPP Technology Center' },
    { start: '2026-11-16', date: '16 Nov 2026', title: 'Impact Talk', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-11-20', date: '20 Nov 2026', title: 'Cybersecurity Summit 2026', venue: 'Sokha Phnom Penh Hotel' },
    { start: '2026-11-30', date: '30 Nov 2026', title: 'Impact Talk', venue: 'Impact Hub Phnom Penh' },
    { start: '2026-12-03', date: '3 Dec 2026', title: 'Reverse Innovation Demo Day', venue: 'Oakwood Premier Phnom Penh' },
    { start: '2026-12-03', date: '3 Dec 2026', title: 'EuroCham Digital Economy Forum', venue: 'Novotel Phnom Penh BKK1' },
    { start: '2026-12-05', date: '5 Dec 2026', title: 'Khmer Coders Gathering v2', venue: 'Auditorium, Rose Apple Square Siem Reap' },
    { start: '2026-12-06', date: '6 Dec 2026', title: 'Closing Ceremony BANDOS DYNAMIC Startup Competition 2026', venue: 'National Incubation Center of Cambodia (NICC)' },
    { start: '2026-12-10', date: '10 Dec 2026', title: 'AI in Motion Demo Day', venue: 'Fairfield by Marriott Phnom Penh' },
    { start: '2026-12-12', end: '2026-12-13', date: '12–13 Dec 2026', title: 'Makers Festival', venue: 'Koh Norea Night Market' },
    { start: '2026-12-12', end: '2026-12-13', date: '12–13 Dec 2026', title: 'CamDX Hackathon: AI & Vibe Coding', venue: 'Sokha Phnom Penh Hotel' },
    { start: '2025-03-29', date: '29 Mar 2025', title: '15th Annual Business Model Competition Cambodia', venue: 'Raintree', summary: 'Twelve university teams pitched business and social venture ideas; WESYNC won gold.', sourceUrl: 'https://kiripost.com/stories/university-teams-compete-in-15th-annual-business-model-competition-bmc-cambodia', sourceLabel: 'Read coverage on Kiripost' },
    { start: '2025-11-25', date: '2025 edition', title: 'CAMESCO25: From Collaboration to Catalyzing Systemic Impact', venue: 'Shangri-La Phnom Penh', summary: 'Coverage published 25 Nov 2025 reports that over 260 participants from 190 organizations gathered to discuss collaboration across Cambodia’s entrepreneurial ecosystem.', sourceUrl: 'https://cambodiainvestmentreview.com/2025/11/25/camesco25-from-collaboration-to-catalyzing-systemic-impact-in-cambodias-entrepreneurial-ecosystem/', sourceLabel: 'Read coverage at Cambodia Investment Review', archive: true }
  ];

  const eventPhotos = {
    "2026-01-28|Founder Connect: Agriculture & Food Innovation in Cambodia": {
      "url": "images/events/2026-founder-connect.jpg",
      "alt": "Speakers at the agriculture and food innovation discussion",
      "credit": "Cambodia Investment Review",
      "source": "https://cambodiainvestmentreview.com/2026/02/09/startup-grind-cambodia-highlights-agriculture-and-food-innovation-at-founder-connect-event/"
    },
    "2026-02-07|Cambodia STEM Festival 2026": {
      "url": "images/events/2026-stem-festival.jpg",
      "alt": "Attendees gathered at the Cambodia STEM Festival",
      "credit": "Kiripost",
      "source": "https://kiripost.com/stories/cambodia-stem-festival-fruitful-day-innovation"
    },
    "2026-02-24|DGIA Scaling Green X Digital Solutions": {
      "url": "images/events/2026-green-digital.jpg",
      "alt": "Participants visiting the green technology exhibits",
      "credit": "Vann Chanthada / Kiripost",
      "source": "https://www.kiripost.com/stories/six-green-digital-startups-showcase-impact-at-dgix-finale"
    },
    "2026-02-25|33rd Give A Day Event": {
      "url": "images/events/2026-give-a-day-33.jpg",
      "alt": "Participants at the 33rd Give a Day",
      "credit": "Cambodia Investment Review",
      "source": "https://cambodiainvestmentreview.com/2026/03/04/give-a-day-33-connecting-entrepreneurial-support-organizations-and-financial-actors-through-practical-exchange/"
    },
    "2026-03-05|Cambodia Entrepreneur Showcase": {
      "url": "images/events/2026-entrepreneur-showcase.jpg",
      "alt": "Founders and partners at the Cambodia Entrepreneur Showcase",
      "credit": "2080 Ventures",
      "source": "https://www.2080.ventures/insights/2080-co-hosts-the-cambodia-entrepreneur-showcase"
    },
    "2026-03-26|4th National STI Day": {
      "url": "images/events/2026-sti-day.jpg",
      "alt": "Visitors exploring the Daikin exhibit at National STI Day",
      "credit": "Daikin Cambodia",
      "source": "https://daikin-airconditioning.com.kh/information/daikin-cambodia-showcases-latest-innovations-at-the-4th-national-sti-day"
    },
    "2026-03-29|ACTSmart Showcase": {
      "url": "images/events/2026-actsmart.jpg",
      "alt": "Startup teams on stage at the ACTSmart Showcase",
      "credit": "Cambodia Investment Review",
      "source": "https://cambodiainvestmentreview.com/2026/04/03/actsmart-unveils-six-high-potential-startups-as-cambodias-next-generation-of-founders-takes-shape/"
    },
    "2026-06-25|Technopreneur Bootcamp 2.0 Launch Ceremony": {
      "url": "images/events/2026-techpreneur.jpg",
      "alt": "Speakers launching Techpreneur Bootcamp 2.0",
      "credit": "B2B Asia News",
      "source": "https://b2b-asianews.com/news/techpreneur-bootcamp-20-officially-launches-in-cambodia-welcoming-60-future-tech-talent-in-full-stack-development-and-ai-data-science/"
    },
    "2026-07-01|34th Give A Day Event": {
      "url": "images/events/2026-give-a-day-34.jpg",
      "alt": "Group portrait at the 34th Give a Day",
      "credit": "Swisscontact",
      "source": "https://www.swisscontact.org/en/news/give-a-day-34-aligning-funding-diversification-with-organisational-purpose-and-strategy"
    },
    "2026-07-30|National Business Financing Forum 2026": {
      "url": "images/events/2026-financing-forum.jpg",
      "alt": "Speaker addressing the National Business Financing Forum",
      "credit": "Cambodianess",
      "source": "https://cambodianess.com/article/national-business-financing-forum-highlights-government-support-for-msmes"
    },
    "2026-07-31|Cambodia Tech Sprint Day": {
      "url": "images/events/2026-tech-sprint.jpg",
      "alt": "Participants at Cambodia Tech Sprint Day",
      "credit": "The Khmer Daily Network",
      "source": "https://www.thekhmerdailynetwork.com/news/cambodia-tech-sprint-day-successfully-kicks-off-national-powered-by-cambodia-campaign-467"
    },
    "2026-08-11|Launch Ceremony of the National Strategy on Startup Development 2026–2030": {
      "url": "images/events/2026-startup-strategy.jpg",
      "alt": "Officials launching the national startup strategy",
      "credit": "Kiripost",
      "source": "https://kiripost.com/stories/cambodia-workshop-national-strategy-startup-development-2026-2030"
    },
    "2026-08-15|Mekong Tech Festival": {
      "url": "images/events/2026-mekong-tech.jpg",
      "alt": "Robotics demonstration at the 2026 Mekong Tech Festival",
      "credit": "Kiripost",
      "source": "https://kiripost.com/stories/mekong-tech-festival-promotes-innovation-and-collaboration-among-cambodian-youth"
    },
    "2026-09-11|3rd Digital Trade Forum and Online Expo": {
      "url": "images/events/2026-digital-trade.jpg",
      "alt": "Delegates at the third Cambodia Digital Trade Forum",
      "credit": "Ministry of Foreign Affairs, Malaysia",
      "source": "https://www.kln.gov.my/web/khm_phnom-penh/post/opening-ceremony-of-the-3rd-cambodia-digital-trade-forum-and-online-expo"
    },
    "2026-09-15|Cambodia Clean Energy Week & Summit": {
      "url": "images/events/2026-clean-energy.jpg",
      "alt": "Clean Energy Week panel on careers",
      "credit": "Heang Tong / Cambodianess",
      "source": "https://cambodianess.com/article/cambodias-clean-energy-shift-creates-jobs-but-skills-gap-remains"
    },
    "2026-09-30|Cambodia Circular Economy Forum": {
      "url": "images/events/2026-circular-economy.jpg",
      "alt": "Panel on circular agriculture at the Cambodia Circular Economy Forum",
      "credit": "Lach Socheata / Kiripost",
      "source": "https://www.kiripost.com/stories/circular-agriculture-needs-market-demand-to-scale-minister-says"
    },
    "2026-10-21|CODE-C 2026": {
      "url": "images/events/2026-code-c.jpg",
      "alt": "Virtual reality demonstration at CODE-C",
      "credit": "SIMPLE Project",
      "source": "https://project-simple.eu/simple-project-at-code-c-2026-bringing-vr-to-cambodias-largest-developer-conference/"
    },
    "2026-10-22|EuroCham Cambodia Health Innovation Forum 2026": {
      "url": "images/events/2026-health-innovation.jpg",
      "alt": "Health Innovation Forum panel on insurance coverage",
      "credit": "EuroCham Cambodia",
      "source": "https://eurocham-cambodia.org/eurocham-health-innovation-forum-2026-champions-stronger-healthcare-coordination-in-cambodia/"
    },
    "2026-10-31|Saharka Cyber Safety Summit": {
      "url": "images/events/2026-saharka.png",
      "alt": "Students and guests at the Saharka Cyber Safety Summit",
      "credit": "Kiripost",
      "source": "https://kiripost.com/stories/aupp-liger-grade-10-students-lead-saharka-cyber-safety-summit-2026-bringing-schools-and-cambodias-digital-community-together/%5C"
    },
    "2026-11-15|Cambodia Entrepreneurship Day (CED) 2026": {
      "url": "images/events/2026-entrepreneurship-day.jpg",
      "alt": "Cambodia Entrepreneurship Day participants at AUPP",
      "credit": "AUPP",
      "source": "https://www.aupp.edu.kh/fostering-future-innovators-cambodia-entrepreneurship-day-ced-2026-at-aupp/"
    },
    "2026-11-15|FrancoTech Innovation Competition": {
      "url": "images/events/2026-francotech.jpg",
      "alt": "AlProtein on stage at the FrancoTech Innovation Competition",
      "credit": "Egyptian Ministry of Communications and Information Technology",
      "source": "https://mcit.gov.eg/en/Media_Center/Press_Room/Photo_Gallery/51860"
    },
    "2026-11-15|Black Swan Summit": {
      "url": "images/events/2026-black-swan.jpg",
      "alt": "Delegates at the Black Swan Summit in Phnom Penh",
      "credit": "Agence Kampuchea Presse",
      "source": "https://akp.gov.kh/index.php/post/detail/386826"
    },
    "2026-11-16|ASEAN Startup Connect": {
      "url": "images/events/2026-asean-connect.jpg",
      "alt": "Summit delegates and speakers on stage",
      "credit": "ASEAN Startup Connect",
      "source": "https://aseanstartupconnect.org/en/summit"
    },
    "2026-11-19|CAMESCO 2026": {
      "url": "images/events/2026-camesco.png",
      "alt": "Attendees at CAMESCO 2026",
      "credit": "Fresh News",
      "source": "https://plus.freshnews.com.kh/freshnewsplus/448551-2026-11-20-18-11-48-563"
    },
    "2026-11-20|Cybersecurity Summit 2026": {
      "url": "images/events/2026-cybersecurity.jpg",
      "alt": "Audience at the Cybersecurity Summit in Phnom Penh",
      "credit": "AMS",
      "source": "https://ams.com.kh/news/society/national/1339672"
    },
    "2026-12-03|Reverse Innovation Demo Day": {
      "url": "images/events/2026-reverse-innovation.jpg",
      "alt": "Award presentation at Reverse Innovation Demo Day",
      "credit": "Techo Startup Center via Riel Media",
      "source": "https://riel-media.com/en/economy/cambodian-startups-reverse-innovation-2026/"
    },
    "2026-12-03|EuroCham Digital Economy Forum": {
      "url": "images/events/2026-digital-economy.jpg",
      "alt": "Digital Economy Forum panel on scaling smart agriculture",
      "credit": "EuroCham Cambodia",
      "source": "https://eurocham-cambodia.org/eurocham-digital-economy-forum-examines-the-next-frontier-of-cambodias-digital-transformation/"
    },
    "2026-12-10|AI in Motion Demo Day": {
      "url": "images/events/2026-ai-in-motion.jpg",
      "alt": "Three winning founders at AI in Motion Demo Day",
      "credit": "Keng Sotherng / Kiripost",
      "source": "https://kiripost.com/stories/three-homegrown-ai-startups-win-top-spots-in-digital-solutions-contest"
    },
    "2026-12-12|CamDX Hackathon: AI & Vibe Coding": {
      "url": "images/events/2026-camdx.jpg",
      "alt": "Team Neko celebrating first place at the CamDX Hackathon",
      "credit": "Kiripost",
      "source": "https://kiripost.com/stories/innovating-for-the-public-good-inside-the-inaugural-camdx-hackathon-2026"
    }
  };

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const statusFor = event => {
    if (event.unspecified) return 'unspecified';
    if (event.archive || !event.start) return 'past';
    return new Date(`${event.end || event.start}T00:00:00`) >= today ? 'upcoming' : 'past';
  };
  const statusRank = { upcoming: 0, past: 1, unspecified: 2 };
  events.sort((left, right) => {
    const leftStatus = statusFor(left);
    const rightStatus = statusFor(right);
    if (statusRank[leftStatus] !== statusRank[rightStatus]) return statusRank[leftStatus] - statusRank[rightStatus];
    if (leftStatus === 'upcoming') return left.start.localeCompare(right.start);
    if (left.start && right.start) return right.start.localeCompare(left.start);
    return left.title.localeCompare(right.title);
  });

  const parseDate = isoDate => new Date(`${isoDate}T00:00:00`);
  const toISODate = date => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  const shiftDate = (date, amount) => {
    const shifted = new Date(date);
    shifted.setDate(shifted.getDate() + amount);
    return shifted;
  };
  const dateLabel = (date, options = { month: 'short', day: 'numeric' }) => new Intl.DateTimeFormat('en', options).format(date);
  const isEventOnDate = (event, isoDate) => Boolean(event.start && !event.unspecified && event.start <= isoDate && (event.end || event.start) >= isoDate);
  const todayISO = toISODate(today);
  const upcomingEvents = events.filter(event => statusFor(event) === 'upcoming' && event.start);
  const nextEvent = upcomingEvents[0];

  const tickerTrack = document.getElementById('eventTickerTrack');
  const tickerAccessible = document.getElementById('eventTickerAccessible');
  if (tickerTrack) {
    const todayTime = parseDate(todayISO).getTime();
    const nearEvents = upcomingEvents.filter(event => {
      const daysAway = Math.floor((parseDate(event.start).getTime() - todayTime) / 86400000);
      return daysAway <= 14 && (event.end || event.start) >= todayISO;
    });
    const tickerEvents = nearEvents.length ? nearEvents : upcomingEvents.slice(0, 3);
    const tickerItems = tickerEvents.length ? tickerEvents.map(event => {
      const startTime = parseDate(event.start).getTime();
      const daysAway = Math.floor((startTime - todayTime) / 86400000);
      const isHappening = event.start <= todayISO && (event.end || event.start) >= todayISO;
      const timing = isHappening ? 'Happening now' : daysAway === 0 ? 'Today' : daysAway === 1 ? 'Tomorrow' : `In ${daysAway} days`;
      return `${timing} · ${event.title} · ${event.date}`;
    }) : ['No upcoming events listed yet · Check the event page for updates'];
    if (tickerAccessible) tickerAccessible.textContent = tickerItems.join(' · ');
    const tickerMarkup = tickerItems.map(item => `<span class="event-ticker-item"><span class="event-ticker-star" aria-hidden="true">✳</span>${escapeHtml(item)}</span>`).join('');
    tickerTrack.innerHTML = `<div class="event-ticker-copy">${tickerMarkup}</div><div class="event-ticker-copy" aria-hidden="true">${tickerMarkup}</div>`;
  }

  const calendarGrid = document.getElementById('homeCalendarGrid');
  if (calendarGrid) {
    const periodLabel = document.getElementById('calendarPeriodLabel');
    const previousButton = document.getElementById('calendarPrev');
    const nextButton = document.getElementById('calendarNext');
    const viewButtons = [...document.querySelectorAll('[data-calendar-view]')];
    const busyLabel = document.getElementById('calendarBusyLabel');
    const busyDate = document.getElementById('calendarBusyDate');
    const busyCount = document.getElementById('calendarBusyCount');
    const selectedLabel = document.getElementById('calendarSelectedLabel');
    const selectedDateLabel = document.getElementById('calendarSelectedDate');
    const selectedEvents = document.getElementById('calendarSelectedEvents');
    let calendarView = 'week';
    let calendarAnchor = new Date(today);
    let selectedISO = nextEvent && nextEvent.start >= todayISO ? nextEvent.start : todayISO;

    const startOfWeek = date => shiftDate(date, -((date.getDay() + 6) % 7));
    const visibleCalendarDates = () => {
      if (calendarView === 'week') {
        const first = startOfWeek(calendarAnchor);
        return Array.from({ length: 7 }, (_, index) => shiftDate(first, index));
      }
      const monthStart = new Date(calendarAnchor.getFullYear(), calendarAnchor.getMonth(), 1);
      const offset = (monthStart.getDay() + 6) % 7;
      const cellCount = Math.ceil((offset + new Date(calendarAnchor.getFullYear(), calendarAnchor.getMonth() + 1, 0).getDate()) / 7) * 7;
      const first = shiftDate(monthStart, -offset);
      return Array.from({ length: cellCount }, (_, index) => shiftDate(first, index));
    };

    const renderCalendar = () => {
      const dates = visibleCalendarDates();
      const first = dates[0];
      const last = dates[dates.length - 1];
      calendarGrid.classList.toggle('is-week-view', calendarView === 'week');
      calendarGrid.classList.toggle('is-month-view', calendarView === 'month');
      if (calendarView === 'week') {
        const firstMonth = dateLabel(first, { month: 'long', year: 'numeric' });
        const lastMonth = dateLabel(last, { month: 'long', year: 'numeric' });
        periodLabel.textContent = firstMonth === lastMonth ? `${dateLabel(first, { month: 'short', day: 'numeric' })} – ${dateLabel(last, { month: 'short', day: 'numeric', year: 'numeric' })}` : `${dateLabel(first, { month: 'short', day: 'numeric' })} – ${dateLabel(last, { month: 'short', day: 'numeric', year: 'numeric' })}`;
      } else {
        periodLabel.textContent = dateLabel(calendarAnchor, { month: 'long', year: 'numeric' });
      }
      previousButton.setAttribute('aria-label', `Previous ${calendarView}`);
      nextButton.setAttribute('aria-label', `Next ${calendarView}`);
      busyLabel.textContent = `Busiest day this ${calendarView}`;
      const currentMonth = calendarAnchor.getMonth();
      calendarGrid.innerHTML = dates.map(date => {
        const isoDate = toISODate(date);
        const dayEvents = events.filter(event => isEventOnDate(event, isoDate));
        const count = dayEvents.length;
        const outsideMonth = calendarView === 'month' && date.getMonth() !== currentMonth;
        const isToday = isoDate === todayISO;
        const selected = isoDate === selectedISO;
        const density = count >= 3 ? 'busy' : count === 2 ? 'active' : count === 1 ? 'has-events' : 'quiet';
        const dateAria = dateLabel(date, { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
        const eventDescription = count ? `${count} ${count === 1 ? 'event' : 'events'}: ${dayEvents.map(event => event.title).join(', ')}` : 'No events listed';
        const eventLine = calendarView === 'week' && count ? `<span class="calendar-day-event">${escapeHtml(dayEvents[0].title)}${count > 1 ? ` +${count - 1}` : ''}</span>` : '';
        const countBadge = count ? `<span class="calendar-event-count"><span>${count}</span><span>${count === 1 ? 'event' : 'events'}</span></span>` : '';
        return `<button type="button" role="gridcell" class="calendar-day calendar-density-${density}${outsideMonth ? ' outside-month' : ''}${isToday ? ' is-today' : ''}${selected ? ' is-selected' : ''}" data-calendar-date="${isoDate}" aria-label="${escapeHtml(`${dateAria}. ${eventDescription}`)}" aria-pressed="${selected}"${isToday ? ' aria-current="date"' : ''}><span class="calendar-day-number">${date.getDate()}</span>${countBadge}${eventLine}</button>`;
      }).join('');

      const datedCounts = dates.map(date => ({ date, count: events.filter(event => isEventOnDate(event, toISODate(date))).length }));
      const maximum = Math.max(0, ...datedCounts.map(day => day.count));
      const busiest = datedCounts.find(day => day.count === maximum && maximum > 0);
      busyDate.textContent = busiest ? dateLabel(busiest.date, { weekday: 'long', month: 'short', day: 'numeric' }) : 'No events listed';
      busyCount.textContent = busiest ? `${maximum} ${maximum === 1 ? 'event' : 'events'} scheduled` : `There are no events listed for this ${calendarView}.`;
      selectedLabel.textContent = calendarView === 'week' ? 'Events on this day' : 'Selected day';
      const selectedDate = parseDate(selectedISO);
      selectedDateLabel.textContent = dateLabel(selectedDate, { weekday: 'long', month: 'long', day: 'numeric' });
      const selectedDayEvents = events.filter(event => isEventOnDate(event, selectedISO));
      selectedEvents.innerHTML = selectedDayEvents.length ? selectedDayEvents.map(event => `<li><strong>${escapeHtml(event.title)}</strong><span>${escapeHtml(event.venue)}</span></li>`).join('') : '<li class="calendar-no-events">No events listed for this day.</li>';
    };

    const adjustView = view => {
      calendarView = view;
      viewButtons.forEach(button => button.setAttribute('aria-pressed', String(button.dataset.calendarView === view)));
      const dates = visibleCalendarDates().map(toISODate);
      if (!dates.includes(selectedISO)) {
        const nextVisibleEvent = upcomingEvents.find(event => dates.includes(event.start));
        selectedISO = nextVisibleEvent?.start || dates.find(date => date === todayISO) || dates[Math.min(3, dates.length - 1)];
      }
      renderCalendar();
    };

    calendarGrid.addEventListener('click', event => {
      const dayButton = event.target.closest('[data-calendar-date]');
      if (!dayButton) return;
      selectedISO = dayButton.dataset.calendarDate;
      const selectedDate = parseDate(selectedISO);
      if (calendarView === 'month' && selectedDate.getMonth() !== calendarAnchor.getMonth()) calendarAnchor = selectedDate;
      renderCalendar();
    });
    viewButtons.forEach(button => button.addEventListener('click', () => adjustView(button.dataset.calendarView)));
    previousButton.addEventListener('click', () => {
      calendarAnchor = calendarView === 'week' ? shiftDate(calendarAnchor, -7) : new Date(calendarAnchor.getFullYear(), calendarAnchor.getMonth() - 1, 1);
      renderCalendar();
    });
    nextButton.addEventListener('click', () => {
      calendarAnchor = calendarView === 'week' ? shiftDate(calendarAnchor, 7) : new Date(calendarAnchor.getFullYear(), calendarAnchor.getMonth() + 1, 1);
      renderCalendar();
    });
    renderCalendar();
  }

  const countdownValue = document.getElementById('calendarCountdownValue');
  const nextTitle = document.getElementById('calendarNextTitle');
  const nextMeta = document.getElementById('calendarNextMeta');
  if (countdownValue && nextTitle && nextMeta) {
    if (nextEvent) {
      const isHappening = nextEvent.start <= todayISO && (nextEvent.end || nextEvent.start) >= todayISO;
      const daysAway = Math.floor((parseDate(nextEvent.start).getTime() - parseDate(todayISO).getTime()) / 86400000);
      countdownValue.textContent = isHappening ? 'Happening now' : daysAway === 0 ? 'Today' : daysAway === 1 ? 'Tomorrow' : `In ${daysAway} days`;
      nextTitle.textContent = nextEvent.title;
      nextMeta.textContent = `${nextEvent.date} · ${nextEvent.venue}`;
    } else {
      countdownValue.textContent = 'Coming up';
      nextTitle.textContent = 'No upcoming event listed';
      nextMeta.textContent = 'Check back for new dates from Cambodia’s startup community.';
    }
  }

  if (eventGrid) {
  eventGrid.innerHTML = events.map(event => {
    const status = statusFor(event);
    const monthKey = event.unspecified ? 'unspecified' : (event.archive || event.start.startsWith('2025')) ? '2025' : event.start.slice(0, 7);
    const statusLabel = status === 'upcoming' ? 'Upcoming' : status === 'past' ? 'Past event' : 'Date to confirm';
    const statusClass = status === 'upcoming' ? 'event-date-upcoming' : status === 'unspecified' ? 'event-date-unspecified' : 'event-date-past';
    const details = event.summary ? `<p class="event-description">${escapeHtml(event.summary)}</p>` : '';
    const source = event.sourceUrl ? `<a class="event-source-link" href="${escapeHtml(event.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(event.sourceLabel)} <span aria-hidden="true">↗</span></a>` : '';
    const eventKey = event.start + '|' + event.title;
    const photo = eventPhotos[eventKey];
    const gallery = photo?.source;
    const thumbnail = photo ? `<button type="button" class="event-thumbnail" aria-haspopup="dialog" aria-label="View full photo for ${escapeHtml(event.title)}"><img src="${escapeHtml(photo.url)}" alt="${escapeHtml(photo.alt)}" loading="lazy" decoding="async"><span aria-hidden="true">&#x2922;</span></button>` : '';
    const galleryLabel = photo ? `Photo: ${photo.credit}` : 'View event coverage';
    const searchText = `${event.title} ${event.venue} ${event.date} ${event.summary || ''}`.toLowerCase();
    return `<article class="event-card event-listing" data-event-card data-month="${monthKey}" data-status="${status}" data-search="${escapeHtml(searchText)}">
      <div class="event-date ${statusClass}"><span>${escapeHtml(event.date)}</span></div>
      <div class="event-card-body"><p class="event-kicker">${statusLabel}${event.archive ? ' · 2025 coverage' : ''}</p><h3>${escapeHtml(event.title)}</h3><p class="event-location">${escapeHtml(event.venue)}</p>${details}${source}${gallery ? `<a class="event-source-link" href="${escapeHtml(gallery)}" target="_blank" rel="noopener noreferrer">${escapeHtml(galleryLabel)} <span aria-hidden="true">↗</span></a>` : ''}</div>
      ${thumbnail}
    </article>`;
  }).join('');

  const searchInput = document.getElementById('eventSearch');
  const viewer = document.getElementById('eventViewer');
  eventGrid.addEventListener('click', e => {
    const button = e.target.closest('.event-thumbnail');
    if (!button || !viewer) return;
    const preview = button.querySelector('img');
    const full = viewer.querySelector('img');
    full.src = preview.src;
    full.alt = preview.alt;
    viewer.querySelector('p').textContent = button.closest('article').querySelector('h3').textContent;
    viewer.showModal();
  });
  viewer?.addEventListener('click', e => {
    if (e.target === viewer) viewer.close();
  });
  eventGrid.querySelectorAll('.event-thumbnail img').forEach(img => {
    const removeThumbnail = () => img.closest('.event-thumbnail')?.remove();
    img.addEventListener('error', removeThumbnail, { once: true });
    if (img.complete && !img.naturalWidth) removeThumbnail();
  });
  const monthFilter = document.getElementById('eventMonth');
  const resultCount = document.getElementById('eventResultCount');
  const emptyState = document.getElementById('eventEmpty');
  const filterButtons = [...document.querySelectorAll('[data-event-filter]')];
  const cards = [...eventGrid.querySelectorAll('[data-event-card]')];
  let activeStatus = 'all';

  const applyEventFilters = () => {
    const term = (searchInput?.value || '').trim().toLowerCase();
    const month = monthFilter?.value || 'all';
    let visibleCount = 0;
    cards.forEach(card => {
      const matchesStatus = activeStatus === 'all' || card.dataset.status === activeStatus;
      const matchesMonth = month === 'all' || card.dataset.month === month;
      const matchesSearch = !term || card.dataset.search.includes(term);
      const visible = matchesStatus && matchesMonth && matchesSearch;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    });
    if (resultCount) resultCount.textContent = `Showing ${visibleCount} of ${cards.length} event listings`;
    if (emptyState) emptyState.hidden = visibleCount !== 0;
  };

  filterButtons.forEach(button => button.addEventListener('click', () => {
    activeStatus = button.dataset.eventFilter;
    filterButtons.forEach(item => {
      const active = item === button;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    applyEventFilters();
  }));
  searchInput?.addEventListener('input', applyEventFilters);
  monthFilter?.addEventListener('change', applyEventFilters);
  applyEventFilters();
  }
})();
