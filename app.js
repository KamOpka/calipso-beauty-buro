/* ==========================================================================
   Калипсо Бьюти Бюро — Interactive Behavior & Mercury Editorial Motion
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------------------
     1. Adaptive Navigation Polarity (dark over charcoal, light over lavender)
     ------------------------------------------------------------------------ */
  const siteNav = document.getElementById('siteNav');
  const navBurger = document.getElementById('navBurger');
  const mobileMenu = document.getElementById('mobileMenu');
  const themedSections = Array.prototype.slice.call(document.querySelectorAll('[data-nav-theme]'));

  function updateNavTheme() {
    if (!siteNav || themedSections.length === 0) return;
    const probeY = 40;
    let theme = 'dark';
    for (let i = 0; i < themedSections.length; i++) {
      const rect = themedSections[i].getBoundingClientRect();
      if (rect.top <= probeY && rect.bottom > probeY) {
        theme = themedSections[i].dataset.navTheme || 'dark';
        break;
      }
    }
    siteNav.classList.toggle('is-light', theme === 'light' && !siteNav.classList.contains('is-menu-open'));
  }

  window.addEventListener('scroll', updateNavTheme, { passive: true });
  window.addEventListener('resize', updateNavTheme, { passive: true });
  updateNavTheme();

  function setMobileMenu(open) {
    if (!siteNav || !navBurger || !mobileMenu) return;
    siteNav.classList.toggle('is-menu-open', open);
    mobileMenu.classList.toggle('is-open', open);
    navBurger.setAttribute('aria-expanded', String(open));
    mobileMenu.setAttribute('aria-hidden', String(!open));
    updateNavTheme();
  }

  if (navBurger) {
    navBurger.addEventListener('click', function () {
      setMobileMenu(!siteNav.classList.contains('is-menu-open'));
    });
  }

  document.querySelectorAll('.mobile-menu-link').forEach(function (link) {
    link.addEventListener('click', function () {
      setMobileMenu(false);
    });
  });

  /* ------------------------------------------------------------------------
     2. Interactive Mercury Service Tabs (Section 2)
     ------------------------------------------------------------------------ */
  const TAB_DATA = {
    hair: {
      label: 'Окрашивание и стрижки',
      kpis: [
        { label: 'Стоимость от', value: '750 ₽' },
        { label: 'Длительность', value: '40–180 мин' },
        { label: 'Запись', value: 'Онлайн 24/7' }
      ],
      rows: [
        { badge: 'Air', name: 'Окрашивание AirTouch', sub: 'Колорист Кристина (опыт 12+ лет) · система Эплекс', price: 'от 8 000 ₽', service: 'Окрашивание AirTouch', master: 'Кристина' },
        { badge: 'Цвет', name: 'Сложное окрашивание (балаяж / омбре)', sub: 'Мелирование и мягкие переходы цвета', price: 'от 4 000 ₽', service: 'Сложное окрашивание (балаяж / мелирование)', master: 'Кристина' },
        { badge: 'Тон', name: 'Окрашивание в один тон', sub: '2 ч · короткие / средние / длинные волосы', price: 'от 2 200 ₽', service: 'Окрашивание в один тон', master: 'Юлия Лисовская' },
        { badge: 'Стриж', name: 'Стрижка женская', sub: '1 ч · короткие 900 ₽ · средние 1 050 ₽ · длинные 1 200 ₽', price: 'от 900 ₽', service: 'Стрижка женская', master: 'Ольга Щеглова' },
        { badge: 'Муж', name: 'Стрижка мужская', sub: '40 мин · оформление бороды и усов +350 ₽', price: '750 ₽', service: 'Стрижка мужская', master: 'Любой мастер' }
      ]
    },
    nails: {
      label: 'Ногтевой сервис',
      kpis: [
        { label: 'Стоимость от', value: '750 ₽' },
        { label: 'Мастер', value: 'Юлия З. (5.0)' },
        { label: 'Длительность', value: '1–2 часа' }
      ],
      rows: [
        { badge: 'Гель', name: 'Маникюр с покрытием гель-лак', sub: 'Без снятия 1 500 ₽ · со снятием 1 700 ₽', price: 'от 1 500 ₽', service: 'Маникюр с покрытием гель-лак (со снятием)', master: 'Юлия Захаренкова' },
        { badge: 'Френч', name: 'Маникюр Френч со снятием', sub: 'Ровная линия улыбки и стойкое покрытие', price: '2 000 ₽', service: 'Маникюр с покрытием гель-лак (со снятием)', master: 'Юлия Захаренкова' },
        { badge: 'Комби', name: 'Маникюр комбинированный / мужской', sub: '1 ч · гигиенический уход', price: '750 ₽', service: 'Маникюр комбинированный / мужской', master: 'Юлия Захаренкова' },
        { badge: 'Педик', name: 'Полный педикюр с покрытием', sub: '2 ч · обработка пяток + покрытие + снятие', price: '2 500 ₽', service: 'Педикюр гигиенический / полный с покрытием', master: 'Юлия Захаренкова' }
      ]
    },
    care: {
      label: 'Кератин и уход',
      kpis: [
        { label: 'СПА от', value: '600 ₽' },
        { label: 'Кератин от', value: '3 500 ₽' },
        { label: 'Эффект', value: 'Блеск и гладкость' }
      ],
      rows: [
        { badge: 'Кера', name: 'Кератиновое выпрямление / Ботокс', sub: '30 см — 3 500 ₽ · 50 см — 5 000 ₽ · 70 см — 7 000 ₽', price: 'от 3 500 ₽', service: 'Кератиновое выпрямление / Ботокс', master: 'Любой мастер' },
        { badge: 'Холод', name: 'Холодный ботокс (длинные волосы)', sub: 'Глубокое питание без термического воздействия', price: 'от 4 500 ₽', service: 'Холодный ботокс и СПА для волос', master: 'Любой мастер' },
        { badge: 'СПА', name: 'СПА-процедура для волос', sub: 'Восстановление мягкости и блеска', price: '600–1 100 ₽', service: 'Холодный ботокс и СПА для волос', master: 'Любой мастер' },
        { badge: 'Пил', name: 'Витаминный пилинг кожи головы', sub: 'Очищение и свежесть корней', price: 'от 1 000 ₽', service: 'Холодный ботокс и СПА для волос', master: 'Любой мастер' }
      ]
    },
    makeup: {
      label: 'Брови и макияж',
      kpis: [
        { label: 'Брови', value: '600 ₽' },
        { label: 'Визаж от', value: '1 700 ₽' },
        { label: 'Образ', value: 'За 1 визит' }
      ],
      rows: [
        { badge: 'Бров', name: 'Оформление и окрашивание бровей', sub: '30 мин · аккуратная форма и стойкий цвет', price: '600 ₽', service: 'Оформление и окрашивание бровей', master: 'Юлия Лисовская' },
        { badge: 'Локон', name: 'Локоны и праздничная укладка', sub: 'Короткие 850 ₽ · средние 1 200 ₽ · длинные 1 750 ₽', price: 'от 850 ₽', service: 'Локоны и праздничная укладка', master: 'Юлия Лисовская' },
        { badge: 'Визаж', name: 'Вечерний / свадебный макияж', sub: 'Визаж 1 700 ₽ · с пучками 2 000 ₽ · свадебный 3 500 ₽', price: 'от 1 700 ₽', service: 'Макияж / визаж', master: 'Юлия Лисовская' },
        { badge: 'Перм', name: 'Перманентный макияж глаз (стрелка)', sub: '2 ч · аккуратная стойкая стрелка', price: '7 500 ₽', service: 'Перманентный макияж глаз (стрелка)', master: 'Юлия Лисовская' }
      ]
    }
  };

  const tabBtns = document.querySelectorAll('.mercury-tab');
  const panelTabLabel = document.getElementById('panelTabLabel');
  const panelKpi1Label = document.getElementById('panelKpi1Label');
  const panelKpi1Val = document.getElementById('panelKpi1Val');
  const panelKpi2Label = document.getElementById('panelKpi2Label');
  const panelKpi2Val = document.getElementById('panelKpi2Val');
  const panelKpi3Label = document.getElementById('panelKpi3Label');
  const panelKpi3Val = document.getElementById('panelKpi3Val');
  const panelRows = document.getElementById('panelRows');

  function renderServiceTab(key) {
    const data = TAB_DATA[key];
    if (!data || !panelRows) return;

    tabBtns.forEach(function (btn) {
      const active = btn.dataset.tab === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    if (panelTabLabel) panelTabLabel.textContent = data.label;
    if (panelKpi1Label) panelKpi1Label.textContent = data.kpis[0].label;
    if (panelKpi1Val) panelKpi1Val.textContent = data.kpis[0].value;
    if (panelKpi2Label) panelKpi2Label.textContent = data.kpis[1].label;
    if (panelKpi2Val) panelKpi2Val.textContent = data.kpis[1].value;
    if (panelKpi3Label) panelKpi3Label.textContent = data.kpis[2].label;
    if (panelKpi3Val) panelKpi3Val.textContent = data.kpis[2].value;

    panelRows.innerHTML = '';
    data.rows.forEach(function (item) {
      const row = document.createElement('div');
      row.className = 'panel-row';
      row.setAttribute('role', 'button');
      row.setAttribute('tabindex', '0');

      row.innerHTML =
        '<div class="panel-row-left">' +
          '<span class="panel-row-icon">' + item.badge + '</span>' +
          '<div>' +
            '<div class="panel-row-name">' + item.name + '</div>' +
            '<div class="panel-row-sub">' + item.sub + '</div>' +
          '</div>' +
        '</div>' +
        '<span class="panel-row-price">' + item.price + '</span>';

      function openRow() {
        openBookingModal({
          service: item.service,
          master: item.master || 'Любой мастер'
        });
      }

      row.addEventListener('click', openRow);
      row.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openRow();
        }
      });

      panelRows.appendChild(row);
    });
  }

  tabBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      renderServiceTab(btn.dataset.tab);
    });
  });

  renderServiceTab('hair');

  /* ------------------------------------------------------------------------
     3. Price Catalog Filtering
     ------------------------------------------------------------------------ */
  const filterPills = document.querySelectorAll('.filter-pill');
  const catalogRows = document.querySelectorAll('.catalog-row');

  function applyFilter(category) {
    filterPills.forEach(function (pill) {
      const active = pill.dataset.filter === category;
      pill.classList.toggle('is-active', active);
      pill.setAttribute('aria-selected', String(active));
    });

    catalogRows.forEach(function (row) {
      const match = category === 'all' || row.dataset.category === category;
      row.classList.toggle('is-hidden', !match);
    });
  }

  filterPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      applyFilter(pill.dataset.filter || 'all');
    });
  });

  document.querySelectorAll('[data-jump-filter]').forEach(function (link) {
    link.addEventListener('click', function () {
      if (link.dataset.jumpFilter) {
        applyFilter(link.dataset.jumpFilter);
      }
    });
  });

  /* ------------------------------------------------------------------------
     4. FAQ Accordion
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.faq-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      const item = btn.closest('.faq-item');
      if (!item) return;
      const isOpen = item.classList.toggle('is-open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  /* ------------------------------------------------------------------------
     5. Interactive Booking Modal & Hero Capsule
     ------------------------------------------------------------------------ */
  const modal = document.getElementById('bookingModal');
  const modalClose = document.getElementById('bookingModalClose');
  const serviceSelect = document.getElementById('bookingService');
  const formatPills = document.querySelectorAll('.format-pill');
  const summaryTitle = document.getElementById('summaryTitle');
  const summaryDetails = document.getElementById('summaryDetails');
  const heroQuickForm = document.getElementById('heroQuickForm');
  const heroQuickInput = document.getElementById('heroQuickInput');

  let selectedMaster = 'Любой мастер';

  function updateSummary() {
    if (!serviceSelect || !summaryTitle || !summaryDetails) return;
    const opt = serviceSelect.options[serviceSelect.selectedIndex];
    const name = opt ? opt.value : 'Стрижка женская';
    const price = opt ? opt.dataset.price : 'от 900 ₽';
    summaryTitle.textContent = name;
    summaryDetails.textContent = selectedMaster + ' · ' + price + ' · Пн–Сб 10:00–20:00';
  }

  function setMaster(master) {
    selectedMaster = master || 'Любой мастер';
    formatPills.forEach(function (pill) {
      pill.classList.toggle('is-active', pill.dataset.formatOpt === selectedMaster);
    });
    updateSummary();
  }

  function openBookingModal(opts) {
    if (!modal) return;
    setMobileMenu(false);

    if (opts && opts.service && serviceSelect) {
      for (let i = 0; i < serviceSelect.options.length; i++) {
        if (serviceSelect.options[i].value === opts.service) {
          serviceSelect.selectedIndex = i;
          break;
        }
      }
    }
    setMaster(opts && opts.master ? opts.master : 'Любой мастер');

    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (modalClose) modalClose.focus();
  }

  function closeBookingModal() {
    if (!modal) return;
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
  }

  document.querySelectorAll('[data-open-booking]').forEach(function (el) {
    el.addEventListener('click', function () {
      openBookingModal({
        service: el.dataset.service || null,
        master: el.dataset.master || null
      });
    });
  });

  catalogRows.forEach(function (row) {
    function openCat() {
      openBookingModal({
        service: row.dataset.service || null
      });
    }
    row.addEventListener('click', openCat);
    row.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openCat();
      }
    });
  });

  if (heroQuickForm) {
    heroQuickForm.addEventListener('submit', function (e) {
      e.preventDefault();
      const val = heroQuickInput ? heroQuickInput.value.trim().toLowerCase() : '';
      let matched = null;
      if (val.indexOf('air') !== -1 || val.indexOf('аир') !== -1) {
        matched = 'Окрашивание AirTouch';
      } else if (val.indexOf('маник') !== -1 || val.indexOf('ногт') !== -1) {
        matched = 'Маникюр с покрытием гель-лак (со снятием)';
      } else if (val.indexOf('педик') !== -1) {
        matched = 'Педикюр гигиенический / полный с покрытием';
      } else if (val.indexOf('керат') !== -1 || val.indexOf('ботокс') !== -1) {
        matched = 'Кератиновое выпрямление / Ботокс';
      } else if (val.indexOf('бров') !== -1) {
        matched = 'Оформление и окрашивание бровей';
      } else if (val.indexOf('макияж') !== -1 || val.indexOf('визаж') !== -1) {
        matched = 'Макияж / визаж';
      }
      openBookingModal({ service: matched });
    });
  }

  if (serviceSelect) serviceSelect.addEventListener('change', updateSummary);
  formatPills.forEach(function (pill) {
    pill.addEventListener('click', function () {
      setMaster(pill.dataset.formatOpt);
    });
  });
  if (modalClose) modalClose.addEventListener('click', closeBookingModal);
  if (modal) {
    modal.addEventListener('click', function (e) {
      if (e.target === modal) closeBookingModal();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') {
      closeBookingModal();
      setMobileMenu(false);
    }
  });

  /* ------------------------------------------------------------------------
     6. Luxury Editorial Typography & Scroll Motion
     ------------------------------------------------------------------------ */
  function splitWords(el, baseDelay, step) {
    if (!el || el.dataset.splitDone === 'true') return;
    const text = (el.textContent || '').trim();
    if (!text) return;
    el.setAttribute('aria-label', text);

    const words = text.split(/\s+/);
    const frag = document.createDocumentFragment();
    words.forEach(function (word, idx) {
      const mask = document.createElement('span');
      mask.className = 'word-mask';
      mask.setAttribute('aria-hidden', 'true');

      const inner = document.createElement('span');
      inner.className = 'word-inner';
      inner.textContent = word;
      inner.style.setProperty('--word-delay', baseDelay + idx * step + 'ms');

      mask.appendChild(inner);
      frag.appendChild(mask);
      if (idx < words.length - 1) frag.appendChild(document.createTextNode(' '));
    });

    el.textContent = '';
    el.appendChild(frag);
    el.dataset.splitDone = 'true';
  }

  document.querySelectorAll('.split-heading').forEach(function (heading) {
    const isHero = !!heading.closest('.hero');
    splitWords(heading, isHero ? 80 : 60, isHero ? 55 : 42);
  });

  document.querySelectorAll('.capability-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', (idx % 2) * 110 + 'ms');
  });

  document.querySelectorAll('.proof-cell').forEach(function (cell, idx) {
    cell.style.setProperty('--stagger-delay', idx * 90 + 'ms');
  });

  document.querySelectorAll('.dark-card').forEach(function (card, idx) {
    card.style.setProperty('--stagger-delay', idx * 120 + 'ms');
  });

  document.documentElement.classList.add('js-motion-ready');
  requestAnimationFrame(function () {
    requestAnimationFrame(function () {
      document.documentElement.classList.add('is-hero-loaded');
    });
  });

  const revealEls = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
  if (revealEls.length > 0 && 'IntersectionObserver' in window) {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    const pending = [];

    revealEls.forEach(function (el) {
      if (el.getBoundingClientRect().top <= vh * 0.9) {
        el.classList.add('is-visible');
      } else {
        el.classList.add('is-pending');
        pending.push(el);
      }
    });

    if (pending.length > 0) {
      const obs = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.remove('is-pending');
              entry.target.classList.add('is-visible');
              obs.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -48px 0px' }
      );

      pending.forEach(function (el) { obs.observe(el); });

      function revealFallback() {
        const curH = window.innerHeight || document.documentElement.clientHeight;
        pending.forEach(function (el) {
          if (!el.classList.contains('is-pending')) return;
          if (el.getBoundingClientRect().top <= curH * 0.94) {
            el.classList.remove('is-pending');
            el.classList.add('is-visible');
            obs.unobserve(el);
          }
        });
      }

      window.addEventListener('scroll', revealFallback, { passive: true });
      window.addEventListener('resize', revealFallback, { passive: true });
    }
  }
})();
