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
  if (menuButton && nav) {
    const closeMenu = () => {
      nav.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
      menuButton.textContent = '☰';
    };
    menuButton.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
      menuButton.textContent = isOpen ? '×' : '☰';
    });
    nav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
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
  if (!eventGrid) return;

  const events = [
    { start: '2026-01-19', date: '19 Jan 2026', title: 'JICA Quest Demo Day', venue: 'Tokyo Innovation Base' },
    { start: '2026-01-23', date: '23 Jan 2026', title: 'Executive AI Recruitment Summit 2026 by Workingna', venue: 'Techo Startup Center (TSC)' },
    { start: '2026-01-23', date: '23 Jan 2026', title: 'Innovation Technology Competition Season 3', venue: 'CamTech University' },
    { start: '2026-01-28', date: '28 Jan 2026', title: 'Founders Connect ft Neak Sokkim of Chalatex', venue: 'KY iCenter' },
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
    { start: '2026-03-26', date: '26–28 Mar 2026', title: '4th National STI Day', venue: 'Koh Pich Exhibition & Convention Center' },
    { start: '2026-03-29', date: '29 Mar 2026', title: 'ACTSmart Showcase', venue: 'AUPP Technology Center' },
    { start: '2026-03-30', date: '30 Mar 2026', title: 'API Launch Event 2026: Connecting for Local Impact through Innovation & Partnership', venue: 'Novotel Phnom Penh BKK1' },
    { start: '2026-04-24', date: '24 Apr 2026', title: 'Startup Innovation Weekend', venue: 'Raintree' },
    { date: 'Date not listed', title: 'SparkMeet 5: Aligning Your Value Proposition', venue: 'Techo Startup Center (TSC)', unspecified: true },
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
    { start: '2026-08-10', date: '10–14 Aug 2026', title: 'Indonesia Exposure Trip', venue: 'Jakarta, Indonesia' },
    { start: '2026-08-11', date: '11 Aug 2026', title: 'Launch Ceremony of the National Strategy on Startup Development 2026–2030', venue: 'Sokha Phnom Penh Hotel' },
    { start: '2026-08-15', date: '15 Aug 2026', title: 'Cambodia Tech Summit', venue: 'AUPP' },
    { start: '2026-08-16', date: '16 Aug 2026', title: 'Firstwave AI Hackathon', venue: 'Ministry of Post & Telecommunications' },
    { start: '2026-08-21', date: '21 Aug 2026', title: 'GSG Structuring & Managing Blended Finance', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-08-21', date: '21 Aug 2026', title: 'Khmer Coders Meetup v7', venue: 'Raintree' },
    { start: '2026-08-28', date: '28 Aug 2026', title: 'Sparkmeet Season 5 X Founders Connect: AI-First Startups', venue: 'Raintree' },
    { start: '2026-08-29', date: '29 Aug 2026', title: 'Cambodia Data Trust Lab', venue: 'Novotel Phnom Penh BKK1' },
    { start: '2026-09-11', date: '11–13 Sep 2026', title: '3rd Digital Trade Forum and Online Expo', venue: 'Koh Pich, Halls G–L' },
    { start: '2026-09-15', date: '15–21 Sep 2026', title: 'Cambodia Clean Energy Week & Summit', venue: 'Raffles Hotel Le Royal' },
    { start: '2026-09-23', date: '23 Sep 2026', title: '35th Give A Day Event', venue: 'Hotel Cambodiana' },
    { start: '2026-09-28', date: '28 Sep 2026', title: 'GSG Building & Scaling Impact Startups', venue: 'Khmer Enterprise (KE)' },
    { start: '2026-09-30', date: '30 Sep–2 Oct 2026', title: 'Cambodia Circular Economy Forum', venue: 'Sun & Moon Riverside Hotel, Phnom Penh' },
    { start: '2026-10-21', date: '21–22 Oct 2026', title: 'CODE-C 2026', venue: 'CADT Innovation Center, Phnom Penh', summary: 'The fifth-anniversary developer conference announcement listed Agentic AI, AI computing infrastructure, Physical AI, AI for software development, AI for development and open models as focus areas.' },
    { start: '2026-10-25', date: '25 Oct 2026', title: 'Young Founders Summit Cambodia 2026', venue: 'Wavesparks' },
    { start: '2026-11-15', date: '15 Nov 2026', title: 'FrancoTech Innovation Competition', venue: 'Koh Pich Exhibition & Convention Center' },
    { start: '2026-11-16', date: '16–18 Nov 2026', title: 'ASEAN Startup Connect', venue: 'Koh Pich Exhibition Center & Sunway Hotel' },
    { start: '2026-11-19', date: '19 Nov 2026', title: 'CAMESCO 2026', venue: 'Shangri-La Hotel Phnom Penh' },
    { start: '2025-03-29', date: '29 Mar 2025', title: '15th Annual Business Model Competition Cambodia', venue: 'Raintree', summary: 'Twelve university teams pitched business and social venture ideas; WESYNC won gold.', sourceUrl: 'https://kiripost.com/stories/university-teams-compete-in-15th-annual-business-model-competition-bmc-cambodia', sourceLabel: 'Read coverage on Kiripost' },
    { start: '2025-11-25', date: '2025 edition', title: 'CAMESCO25: From Collaboration to Catalyzing Systemic Impact', venue: 'Shangri-La Phnom Penh', summary: 'Coverage published 25 Nov 2025 reports that over 260 participants from 190 organizations gathered to discuss collaboration across Cambodia’s entrepreneurial ecosystem.', sourceUrl: 'https://cambodiainvestmentreview.com/2025/11/25/camesco25-from-collaboration-to-catalyzing-systemic-impact-in-cambodias-entrepreneurial-ecosystem/', sourceLabel: 'Read coverage at Cambodia Investment Review', archive: true }
  ];

  const stockPhotos = {
    conference: {
      url: 'https://images.unsplash.com/photo-1769798643237-8642a3fbe5bc?auto=format&fit=crop&w=720&q=78',
      alt: 'conference audience listening to a speaker'
    },
    networking: {
      url: 'https://images.unsplash.com/photo-1775163560631-6ff15eb2fa1f?auto=format&fit=crop&w=720&q=78',
      alt: 'people networking at a technology event'
    },
    founders: {
      url: 'https://images.unsplash.com/photo-1779896411967-c35d5dade32f?auto=format&fit=crop&w=720&q=78',
      alt: 'two people collaborating on a laptop'
    },
    technology: {
      url: 'https://images.unsplash.com/photo-1774901128281-a884cd447af5?auto=format&fit=crop&w=720&q=78',
      alt: 'code on a computer screen'
    },
    sustainability: {
      url: 'https://images.unsplash.com/photo-1545209575-704d1434f9cd?auto=format&fit=crop&w=720&q=78',
      alt: 'solar panels in a renewable energy field'
    },
    delivery: {
      url: 'https://images.unsplash.com/photo-1792587043431-801ba07d0c6d?auto=format&fit=crop&w=720&q=78',
      alt: 'delivery worker on a scooter in an Asian city'
    }
  };
  const photoForEvent = event => {
    const context = `${event.title} ${event.venue} ${event.summary || ''}`.toLowerCase();
    if (/clean energy|green|eco|waste|circular|sustainab/.test(context)) return stockPhotos.sustainability;
    if (/delivery|e-commerce|logistics/.test(context)) return stockPhotos.delivery;
    if (/artificial intelligence|\bai\b|digital|technology|\btech\b|data|coding|blockchain|developer/.test(context)) return stockPhotos.technology;
    if (/founder|startup|entrepreneur|business model|pitch|demo|showcase|connect|network|meetup/.test(context)) return stockPhotos.founders;
    if (/summit|forum|conference|festival|competition|ceremony|workshop|expo|exhibition/.test(context)) return stockPhotos.conference;
    return stockPhotos.networking;
  };

  const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, character => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[character]);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const statusFor = event => {
    if (event.unspecified) return 'unspecified';
    if (event.archive || !event.start) return 'past';
    return new Date(`${event.start}T00:00:00`) >= today ? 'upcoming' : 'past';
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

  eventGrid.innerHTML = events.map(event => {
    const status = statusFor(event);
    const monthKey = event.unspecified ? 'unspecified' : (event.archive || event.start.startsWith('2025')) ? '2025' : event.start.slice(0, 7);
    const statusLabel = status === 'upcoming' ? 'Upcoming' : status === 'past' ? 'Past event' : 'Date to confirm';
    const statusClass = status === 'upcoming' ? 'event-date-upcoming' : status === 'unspecified' ? 'event-date-unspecified' : 'event-date-past';
    const details = event.summary ? `<p class="event-description">${escapeHtml(event.summary)}</p>` : '';
    const source = event.sourceUrl ? `<a class="event-source-link" href="${escapeHtml(event.sourceUrl)}" target="_blank" rel="noopener noreferrer">${escapeHtml(event.sourceLabel)} <span aria-hidden="true">↗</span></a>` : '';
    const photo = photoForEvent(event);
    const searchText = `${event.title} ${event.venue} ${event.date} ${event.summary || ''}`.toLowerCase();
    return `<article class="event-card event-listing" data-event-card data-month="${monthKey}" data-status="${status}" data-search="${escapeHtml(searchText)}">
      <div class="event-thumbnail"><img src="${photo.url}" alt="Stock photo: ${escapeHtml(photo.alt)}" loading="lazy"><span>Stock photo</span></div>
      <div class="event-date ${statusClass}"><span>${escapeHtml(event.date)}</span></div>
      <div class="event-card-body"><p class="event-kicker">${statusLabel}${event.archive ? ' · 2025 coverage' : ''}</p><h3>${escapeHtml(event.title)}</h3><p class="event-location">${escapeHtml(event.venue)}</p>${details}${source}</div>
    </article>`;
  }).join('');

  const searchInput = document.getElementById('eventSearch');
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
})();
