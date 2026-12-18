/* ==========================================================================
   ConvertX Application Logic
   12 conversion categories, dedicated temperature formulas, live unit search,
   quick conversion shortcuts, favorites & conversion history (localStorage),
   recent activity feed, keyboard shortcuts, scroll animations, & contact form.
   ========================================================================== */

(function () {
  'use strict';

  // --------------------------------------------------------------------------
  // 1. Unit Conversion Definitions (12 Categories)
  // --------------------------------------------------------------------------
  const CATEGORIES = {
    length: {
      name: 'Length',
      icon: 'bi-rulers',
      hint: 'Metric & Imperial distance units',
      summary: 'm, km, cm, mm, mi, yd, ft, in',
      allowNegative: false,
      defaultFrom: 'm',
      defaultTo: 'cm',
      units: {
        m: { label: 'Meter', symbol: 'm', factor: 1 },
        km: { label: 'Kilometer', symbol: 'km', factor: 1000 },
        cm: { label: 'Centimeter', symbol: 'cm', factor: 0.01 },
        mm: { label: 'Millimeter', symbol: 'mm', factor: 0.001 },
        um: { label: 'Micrometer', symbol: 'µm', factor: 1e-6 },
        mi: { label: 'Mile', symbol: 'mi', factor: 1609.344 },
        yd: { label: 'Yard', symbol: 'yd', factor: 0.9144 },
        ft: { label: 'Foot', symbol: 'ft', factor: 0.3048 },
        in: { label: 'Inch', symbol: 'in', factor: 0.0254 },
        nmi: { label: 'Nautical Mile', symbol: 'nmi', factor: 1852 }
      }
    },
    weight: {
      name: 'Weight',
      icon: 'bi-speedometer2',
      hint: 'Mass & weight measurements',
      summary: 'kg, g, mg, lb, oz, t, st',
      allowNegative: false,
      defaultFrom: 'kg',
      defaultTo: 'lb',
      units: {
        kg: { label: 'Kilogram', symbol: 'kg', factor: 1 },
        g: { label: 'Gram', symbol: 'g', factor: 0.001 },
        mg: { label: 'Milligram', symbol: 'mg', factor: 1e-6 },
        lb: { label: 'Pound', symbol: 'lb', factor: 0.45359237 },
        oz: { label: 'Ounce', symbol: 'oz', factor: 0.028349523125 },
        t: { label: 'Tonne', symbol: 't', factor: 1000 },
        st: { label: 'Stone', symbol: 'st', factor: 6.35029318 }
      }
    },
    temperature: {
      name: 'Temperature',
      icon: 'bi-thermometer-half',
      hint: 'Dedicated formulas for °C, °F, and K',
      summary: '°C, °F, K',
      allowNegative: true,
      defaultFrom: 'c',
      defaultTo: 'f',
      units: {
        c: { label: 'Celsius', symbol: '°C' },
        f: { label: 'Fahrenheit', symbol: '°F' },
        k: { label: 'Kelvin', symbol: 'K' }
      }
    },
    area: {
      name: 'Area',
      icon: 'bi-bounding-box',
      hint: 'Surface & land area units',
      summary: 'm², km², ft², ac, ha',
      allowNegative: false,
      defaultFrom: 'm2',
      defaultTo: 'ft2',
      units: {
        m2: { label: 'Square Meter', symbol: 'm²', factor: 1 },
        km2: { label: 'Square Kilometer', symbol: 'km²', factor: 1e6 },
        cm2: { label: 'Square Centimeter', symbol: 'cm²', factor: 1e-4 },
        ft2: { label: 'Square Foot', symbol: 'ft²', factor: 0.09290304 },
        ac: { label: 'Acre', symbol: 'ac', factor: 4046.8564224 },
        ha: { label: 'Hectare', symbol: 'ha', factor: 10000 },
        mi2: { label: 'Square Mile', symbol: 'mi²', factor: 2589988.110336 },
        yd2: { label: 'Square Yard', symbol: 'yd²', factor: 0.83612736 },
        in2: { label: 'Square Inch', symbol: 'in²', factor: 0.00064516 }
      }
    },
    volume: {
      name: 'Volume',
      icon: 'bi-cup-straw',
      hint: 'Liquid & cubic capacity units',
      summary: 'L, mL, gal, m³, cup',
      allowNegative: false,
      defaultFrom: 'l',
      defaultTo: 'gal',
      units: {
        l: { label: 'Liter', symbol: 'L', factor: 1 },
        ml: { label: 'Milliliter', symbol: 'mL', factor: 0.001 },
        gal: { label: 'Gallon (US)', symbol: 'gal', factor: 3.785411784 },
        m3: { label: 'Cubic Meter', symbol: 'm³', factor: 1000 },
        cup: { label: 'Cup (US)', symbol: 'cup', factor: 0.2365882365 },
        cm3: { label: 'Cubic Centimeter', symbol: 'cm³', factor: 0.001 },
        qt: { label: 'Quart (US)', symbol: 'qt', factor: 0.946352946 },
        pt: { label: 'Pint (US)', symbol: 'pt', factor: 0.473176473 },
        floz: { label: 'Fluid Ounce (US)', symbol: 'fl oz', factor: 0.0295735295625 }
      }
    },
    speed: {
      name: 'Speed',
      icon: 'bi-speedometer',
      hint: 'Velocity across land, air & sea',
      summary: 'km/h, m/s, mph, kn',
      allowNegative: false,
      defaultFrom: 'kmh',
      defaultTo: 'mph',
      units: {
        kmh: { label: 'Kilometers per hour', symbol: 'km/h', factor: 1 / 3.6 },
        mps: { label: 'Meters per second', symbol: 'm/s', factor: 1 },
        mph: { label: 'Miles per hour', symbol: 'mph', factor: 0.44704 },
        kn: { label: 'Knot', symbol: 'kn', factor: 1852 / 3600 },
        fps: { label: 'Feet per second', symbol: 'ft/s', factor: 0.3048 }
      }
    },
    time: {
      name: 'Time',
      icon: 'bi-hourglass-split',
      hint: 'Durations from milliseconds to years',
      summary: 's, min, hr, d, wk, mo, yr',
      allowNegative: false,
      defaultFrom: 'hr',
      defaultTo: 'min',
      units: {
        s: { label: 'Second', symbol: 's', factor: 1 },
        ms: { label: 'Millisecond', symbol: 'ms', factor: 0.001 },
        min: { label: 'Minute', symbol: 'min', factor: 60 },
        hr: { label: 'Hour', symbol: 'hr', factor: 3600 },
        d: { label: 'Day', symbol: 'd', factor: 86400 },
        wk: { label: 'Week', symbol: 'wk', factor: 604800 },
        mo: { label: 'Month (Avg)', symbol: 'mo', factor: 2629800 },
        yr: { label: 'Year (Julian)', symbol: 'yr', factor: 31557600 }
      }
    },
    data: {
      name: 'Data Storage',
      icon: 'bi-hdd-stack',
      hint: 'Binary digital storage (1 KB = 1,024 B)',
      summary: 'bit, B, KB, MB, GB, TB',
      allowNegative: false,
      defaultFrom: 'gb',
      defaultTo: 'mb',
      units: {
        bit: { label: 'Bit', symbol: 'bit', factor: 0.125 },
        b: { label: 'Byte', symbol: 'B', factor: 1 },
        kb: { label: 'Kilobyte', symbol: 'KB', factor: 1024 },
        mb: { label: 'Megabyte', symbol: 'MB', factor: 1024 ** 2 },
        gb: { label: 'Gigabyte', symbol: 'GB', factor: 1024 ** 3 },
        tb: { label: 'Terabyte', symbol: 'TB', factor: 1024 ** 4 },
        pb: { label: 'Petabyte', symbol: 'PB', factor: 1024 ** 5 }
      }
    },
    pressure: {
      name: 'Pressure',
      icon: 'bi-wind',
      hint: 'Atmospheric & mechanical pressure',
      summary: 'Pa, bar, PSI, atm',
      allowNegative: false,
      defaultFrom: 'bar',
      defaultTo: 'psi',
      units: {
        pa: { label: 'Pascal', symbol: 'Pa', factor: 1 },
        kpa: { label: 'Kilopascal', symbol: 'kPa', factor: 1000 },
        bar: { label: 'Bar', symbol: 'bar', factor: 100000 },
        psi: { label: 'PSI', symbol: 'psi', factor: 6894.757293168361 },
        atm: { label: 'Atmosphere', symbol: 'atm', factor: 101325 }
      }
    },
    energy: {
      name: 'Energy',
      icon: 'bi-lightning-charge',
      hint: 'Work, heat & electrical energy',
      summary: 'J, kJ, cal, kWh',
      allowNegative: false,
      defaultFrom: 'kj',
      defaultTo: 'cal',
      units: {
        j: { label: 'Joule', symbol: 'J', factor: 1 },
        kj: { label: 'Kilojoule', symbol: 'kJ', factor: 1000 },
        cal: { label: 'Calorie', symbol: 'cal', factor: 4.184 },
        kcal: { label: 'Kilocalorie', symbol: 'kcal', factor: 4184 },
        kwh: { label: 'Kilowatt-hour', symbol: 'kWh', factor: 3600000 }
      }
    },
    power: {
      name: 'Power',
      icon: 'bi-plug',
      hint: 'Mechanical & electrical power output',
      summary: 'W, kW, hp',
      allowNegative: false,
      defaultFrom: 'kw',
      defaultTo: 'hp',
      units: {
        w: { label: 'Watt', symbol: 'W', factor: 1 },
        kw: { label: 'Kilowatt', symbol: 'kW', factor: 1000 },
        hp: { label: 'Horsepower', symbol: 'hp', factor: 745.6998715822702 }
      }
    },
    angle: {
      name: 'Angle',
      icon: 'bi-compass',
      hint: 'Geometry, trigonometry & rotation',
      summary: 'deg (°), rad, grad',
      allowNegative: true,
      defaultFrom: 'deg',
      defaultTo: 'rad',
      units: {
        deg: { label: 'Degree', symbol: '°', factor: 1 },
        rad: { label: 'Radian', symbol: 'rad', factor: 180 / Math.PI },
        grad: { label: 'Gradian', symbol: 'grad', factor: 0.9 },
        turn: { label: 'Turn', symbol: 'turn', factor: 360 }
      }
    }
  };

  const QUICK_SHORTCUTS = [
    { label: 'km → mi', category: 'length', from: 'km', to: 'mi', value: '10' },
    { label: 'kg → lb', category: 'weight', from: 'kg', to: 'lb', value: '5' },
    { label: '°C → °F', category: 'temperature', from: 'c', to: 'f', value: '25' },
    { label: 'L → gal', category: 'volume', from: 'l', to: 'gal', value: '10' },
    { label: 'GB → MB', category: 'data', from: 'gb', to: 'mb', value: '1' },
    { label: 'bar → psi', category: 'pressure', from: 'bar', to: 'psi', value: '2' },
    { label: 'kW → hp', category: 'power', from: 'kw', to: 'hp', value: '100' },
    { label: 'deg → rad', category: 'angle', from: 'deg', to: 'rad', value: '180' }
  ];

  // --------------------------------------------------------------------------
  // 2. Conversion Engine (Separate Temperature Formulas + Linear Ratios)
  // --------------------------------------------------------------------------
  function convertTemperature(value, fromUnit, toUnit) {
    if (fromUnit === toUnit) {
      return {
        result: value,
        formula: `${value} ${CATEGORIES.temperature.units[fromUnit].symbol} = ${value} ${CATEGORIES.temperature.units[toUnit].symbol}`
      };
    }

    let result;
    let formula;

    if (fromUnit === 'c' && toUnit === 'f') {
      result = (value * 9) / 5 + 32;
      formula = '(°C × 9/5) + 32 = °F';
    } else if (fromUnit === 'f' && toUnit === 'c') {
      result = ((value - 32) * 5) / 9;
      formula = '(°F − 32) × 5/9 = °C';
    } else if (fromUnit === 'c' && toUnit === 'k') {
      result = value + 273.15;
      formula = '°C + 273.15 = K';
    } else if (fromUnit === 'k' && toUnit === 'c') {
      result = value - 273.15;
      formula = 'K − 273.15 = °C';
    } else if (fromUnit === 'f' && toUnit === 'k') {
      result = ((value - 32) * 5) / 9 + 273.15;
      formula = '(°F − 32) × 5/9 + 273.15 = K';
    } else if (fromUnit === 'k' && toUnit === 'f') {
      result = ((value - 273.15) * 9) / 5 + 32;
      formula = '(K − 273.15) × 9/5 + 32 = °F';
    }

    return { result, formula };
  }

  function isBelowAbsoluteZero(value, unit) {
    if (unit === 'c') return value < -273.15;
    if (unit === 'f') return value < -459.67;
    if (unit === 'k') return value < 0;
    return false;
  }

  function convertLinear(value, categoryKey, fromUnit, toUnit) {
    const units = CATEGORIES[categoryKey].units;
    const fromFactor = units[fromUnit].factor;
    const toFactor = units[toUnit].factor;
    const ratio = fromFactor / toFactor;
    const result = value * ratio;

    const formula =
      fromUnit === toUnit
        ? `1 ${units[fromUnit].symbol} = 1 ${units[toUnit].symbol}`
        : `1 ${units[fromUnit].symbol} = ${formatNumber(ratio, 6)} ${units[toUnit].symbol}`;

    return { result, formula };
  }

  function formatNumber(num, maxDecimals) {
    if (!Number.isFinite(num)) return '—';
    if (Object.is(num, -0) || Math.abs(num) === 0) return '0';

    const absVal = Math.abs(num);
    if (absVal > 0 && (absVal < 1e-8 || absVal >= 1e12)) {
      return Number(num.toPrecision(Math.min(maxDecimals + 2, 10))).toExponential();
    }

    const rounded = Number(num.toFixed(maxDecimals));
    return rounded.toLocaleString('en-US', {
      maximumFractionDigits: maxDecimals
    });
  }

  // --------------------------------------------------------------------------
  // 3. State & DOM References
  // --------------------------------------------------------------------------
  const HISTORY_STORAGE_KEY = 'convertx-history';
  const FAVORITES_STORAGE_KEY = 'convertx-favorites';
  const THEME_STORAGE_KEY = 'convertx-theme';
  const MAX_HISTORY_ITEMS = 20;
  const MAX_RECENT_SIDEBAR = 5;

  let activeCategory = 'length';
  let lastValidConversion = null;
  let feedbackTimer = null;
  let autoHistoryTimer = null;

  const dom = {
    categoryCardsGrid: document.getElementById('categoryCardsGrid'),
    allCategoriesGrid: document.getElementById('allCategoriesGrid'),
    footerCategoriesList: document.getElementById('footerCategoriesList'),
    quickShortcuts: document.getElementById('quickShortcuts'),
    unitSearchInput: document.getElementById('unitSearchInput'),
    unitSearchResults: document.getElementById('unitSearchResults'),
    categoryTabs: document.getElementById('categoryTabs'),
    converterCard: document.querySelector('.converter-card'),
    activeCategoryIcon: document.getElementById('activeCategoryIcon'),
    activeCategoryTitle: document.getElementById('activeCategoryTitle'),
    activeCategoryHint: document.getElementById('activeCategoryHint'),
    precisionSelect: document.getElementById('precisionSelect'),
    inputValue: document.getElementById('inputValue'),
    inputValidationMessage: document.getElementById('inputValidationMessage'),
    fromUnit: document.getElementById('fromUnit'),
    toUnit: document.getElementById('toUnit'),
    swapBtn: document.getElementById('swapBtn'),
    clearBtn: document.getElementById('clearBtn'),
    copyBtn: document.getElementById('copyBtn'),
    copyIcon: document.getElementById('copyIcon'),
    copyBtnText: document.getElementById('copyBtnText'),
    favoriteBtn: document.getElementById('favoriteBtn'),
    favoriteIcon: document.getElementById('favoriteIcon'),
    favoriteBtnText: document.getElementById('favoriteBtnText'),
    saveHistoryBtn: document.getElementById('saveHistoryBtn'),
    resultValue: document.getElementById('resultValue'),
    resultUnitLabel: document.getElementById('resultUnitLabel'),
    formulaDisplay: document.getElementById('formulaDisplay'),
    actionFeedback: document.getElementById('actionFeedback'),
    recentActivityList: document.getElementById('recentActivityList'),
    historyList: document.getElementById('historyList'),
    clearHistoryBtn: document.getElementById('clearHistoryBtn'),
    favoritesGrid: document.getElementById('favoritesGrid'),
    clearFavoritesBtn: document.getElementById('clearFavoritesBtn'),
    themeToggleBtn: document.getElementById('themeToggleBtn'),
    contactForm: document.getElementById('contactForm'),
    contactFeedback: document.getElementById('contactFeedback'),
    currentYear: document.getElementById('currentYear')
  };

  // --------------------------------------------------------------------------
  // 4. Storage Helpers (localStorage)
  // --------------------------------------------------------------------------
  function readStorageArray(key) {
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function writeStorageArray(key, items) {
    try {
      localStorage.setItem(key, JSON.stringify(items));
    } catch (e) {}
  }

  // --------------------------------------------------------------------------
  // 5. Render Static & Dynamic Category / Shortcut UI
  // --------------------------------------------------------------------------
  function renderCategoryUI() {
    const keys = Object.keys(CATEGORIES);

    // Hero Quick Launch cards
    dom.categoryCardsGrid.innerHTML = keys
      .map((key) => {
        const cat = CATEGORIES[key];
        return `
          <div class="col-6 col-sm-4">
            <button type="button" class="category-hero-card d-flex align-items-center gap-2" data-select-category="${key}">
              <span class="category-hero-icon" aria-hidden="true"><i class="bi ${cat.icon}"></i></span>
              <span class="min-w-0 flex-grow-1">
                <span class="d-block fw-semibold small text-truncate">${cat.name}</span>
                <span class="d-block text-truncate category-hero-summary">${Object.keys(cat.units).length} units</span>
              </span>
            </button>
          </div>
        `;
      })
      .join('');

    // Converter Category Tabs
    dom.categoryTabs.innerHTML = keys
      .map((key) => {
        const cat = CATEGORIES[key];
        const isActive = key === activeCategory;
        return `
          <button
            type="button"
            role="tab"
            class="category-tab-btn ${isActive ? 'active' : ''}"
            aria-selected="${isActive}"
            data-category-tab="${key}"
          >
            <i class="bi ${cat.icon}" aria-hidden="true"></i>
            <span>${cat.name}</span>
          </button>
        `;
      })
      .join('');

    // Categories Showcase Section
    dom.allCategoriesGrid.innerHTML = keys
      .map((key) => {
        const cat = CATEGORIES[key];
        const preview =
          key === 'temperature'
            ? convertTemperature(100, cat.defaultFrom, cat.defaultTo)
            : convertLinear(1, key, cat.defaultFrom, cat.defaultTo);
        const fromSym = cat.units[cat.defaultFrom].symbol;
        const toSym = cat.units[cat.defaultTo].symbol;
        const sampleInput = key === 'temperature' ? 100 : 1;

        return `
          <div class="col-sm-6 col-lg-4 col-xl-3">
            <button type="button" class="about-category-card glass-panel d-flex flex-column gap-2 h-100" data-select-category="${key}">
              <div class="d-flex align-items-center justify-content-between w-100">
                <span class="d-flex align-items-center gap-2">
                  <span class="category-icon-badge" aria-hidden="true"><i class="bi ${cat.icon}"></i></span>
                  <span class="fw-bold">${cat.name}</span>
                </span>
                <i class="bi bi-arrow-up-right cx-muted-text" aria-hidden="true"></i>
              </div>
              <span class="small cx-muted-text">${cat.summary}</span>
              <span class="small mono-input mt-auto pt-1 fw-semibold">
                ${sampleInput} ${fromSym} = ${formatNumber(preview.result, 4)} ${toSym}
              </span>
            </button>
          </div>
        `;
      })
      .join('');

    // Quick Conversion Shortcuts
    dom.quickShortcuts.innerHTML = QUICK_SHORTCUTS.map(
      (sc, idx) => `
        <button type="button" class="shortcut-chip" data-shortcut-index="${idx}">
          ${sc.label}
        </button>
      `
    ).join('');

    // Footer Categories
    dom.footerCategoriesList.innerHTML = keys
      .map((key) => {
        const cat = CATEGORIES[key];
        return `
          <button type="button" class="footer-cat-pill" data-select-category="${key}">
            ${cat.name}
          </button>
        `;
      })
      .join('');
  }

  function populateUnitSelects(categoryKey, selectedFrom, selectedTo) {
    const cat = CATEGORIES[categoryKey];
    const unitKeys = Object.keys(cat.units);

    const optionsHtml = unitKeys
      .map((uKey) => {
        const u = cat.units[uKey];
        return `<option value="${uKey}">${u.label} (${u.symbol})</option>`;
      })
      .join('');

    dom.fromUnit.innerHTML = optionsHtml;
    dom.toUnit.innerHTML = optionsHtml;

    dom.fromUnit.value = selectedFrom && cat.units[selectedFrom] ? selectedFrom : cat.defaultFrom;
    dom.toUnit.value = selectedTo && cat.units[selectedTo] ? selectedTo : cat.defaultTo;
  }

  function triggerCategoryAnimation() {
    if (!dom.converterCard) return;
    dom.converterCard.classList.remove('category-switching');
    void dom.converterCard.offsetWidth;
    dom.converterCard.classList.add('category-switching');
  }

  function triggerResultAnimation() {
    dom.resultValue.classList.remove('result-pop');
    void dom.resultValue.offsetWidth;
    dom.resultValue.classList.add('result-pop');
  }

  function selectCategory(categoryKey, options = {}) {
    if (!CATEGORIES[categoryKey]) return;
    const isChangingCategory = activeCategory !== categoryKey;
    activeCategory = categoryKey;

    const cat = CATEGORIES[categoryKey];
    dom.activeCategoryIcon.innerHTML = `<i class="bi ${cat.icon}"></i>`;
    dom.activeCategoryTitle.textContent = cat.name;
    dom.activeCategoryHint.textContent = cat.hint;

    dom.categoryTabs.querySelectorAll('.category-tab-btn').forEach((btn) => {
      const isSelected = btn.dataset.categoryTab === categoryKey;
      btn.classList.toggle('active', isSelected);
      btn.setAttribute('aria-selected', String(isSelected));
    });

    if (isChangingCategory) {
      triggerCategoryAnimation();
    }

    populateUnitSelects(categoryKey, options.fromUnit, options.toUnit);
    runConversion(false, { skipRecentSchedule: options.skipRecentSchedule });
    updateFavoriteButtonState();
  }

  // --------------------------------------------------------------------------
  // 6. Search Units Across All Categories
  // --------------------------------------------------------------------------
  function getAllSearchableUnits() {
    const items = [];
    Object.keys(CATEGORIES).forEach((catKey) => {
      const cat = CATEGORIES[catKey];
      Object.keys(cat.units).forEach((unitKey) => {
        const unit = cat.units[unitKey];
        items.push({
          categoryKey: catKey,
          categoryName: cat.name,
          categoryIcon: cat.icon,
          unitKey,
          label: unit.label,
          symbol: unit.symbol,
          searchText: `${unit.label} ${unit.symbol} ${cat.name}`.toLowerCase()
        });
      });
    });
    return items;
  }

  const ALL_SEARCHABLE_UNITS = getAllSearchableUnits();

  function hideUnitSearchResults() {
    dom.unitSearchResults.hidden = true;
    dom.unitSearchInput.setAttribute('aria-expanded', 'false');
  }

  function renderUnitSearchResults(query) {
    const q = query.trim().toLowerCase();
    if (!q) {
      hideUnitSearchResults();
      return;
    }

    const matches = ALL_SEARCHABLE_UNITS.filter((item) => item.searchText.includes(q)).slice(0, 10);

    if (matches.length === 0) {
      dom.unitSearchResults.innerHTML = `
        <div class="px-3 py-2 small cx-muted-text">No matching units found for "${query.replace(/[<>&"]/g, '')}".</div>
      `;
    } else {
      dom.unitSearchResults.innerHTML = matches
        .map(
          (item) => `
            <button
              type="button"
              class="unit-search-item"
              role="option"
              data-search-cat="${item.categoryKey}"
              data-search-unit="${item.unitKey}"
            >
              <span>
                <i class="bi ${item.categoryIcon} me-2 cx-muted-text" aria-hidden="true"></i>
                <strong>${item.label}</strong>
                <span class="cx-muted-text ms-1">(${item.symbol})</span>
              </span>
              <span class="badge rounded-pill cx-pill-badge">${item.categoryName}</span>
            </button>
          `
        )
        .join('');
    }

    dom.unitSearchResults.hidden = false;
    dom.unitSearchInput.setAttribute('aria-expanded', 'true');
  }

  // --------------------------------------------------------------------------
  // 7. Validation & Live Conversion
  // --------------------------------------------------------------------------
  function setValidationError(message) {
    if (message) {
      dom.inputValue.classList.add('is-invalid');
      dom.inputValue.setAttribute('aria-invalid', 'true');
      dom.inputValue.setAttribute('aria-describedby', 'inputValidationMessage');
      dom.inputValidationMessage.innerHTML = `<i class="bi bi-exclamation-circle-fill" aria-hidden="true"></i><span>${message}</span>`;
      dom.inputValidationMessage.hidden = false;
    } else {
      dom.inputValue.classList.remove('is-invalid');
      dom.inputValue.setAttribute('aria-invalid', 'false');
      dom.inputValue.removeAttribute('aria-describedby');
      dom.inputValidationMessage.textContent = '';
      dom.inputValidationMessage.hidden = true;
    }
  }

  function parseNumericInput(raw) {
    const trimmed = raw.trim();
    if (trimmed === '') {
      return { status: 'empty' };
    }
    const validNumberPattern = /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/;
    if (!validNumberPattern.test(trimmed)) {
      return { status: 'invalid', reason: 'Please enter a valid numeric value (e.g. 12.5).' };
    }
    const num = Number(trimmed);
    if (!Number.isFinite(num)) {
      return { status: 'invalid', reason: 'The entered number is too large to convert.' };
    }
    return { status: 'ok', value: num };
  }

  function scheduleRecentRecord() {
    clearTimeout(autoHistoryTimer);
    autoHistoryTimer = setTimeout(() => {
      if (lastValidConversion) {
        saveCurrentToHistory(true);
      }
    }, 900);
  }

  function runConversion(showEmptyError = false, options = {}) {
    const raw = dom.inputValue.value;
    const fromKey = dom.fromUnit.value;
    const toKey = dom.toUnit.value;
    const cat = CATEGORIES[activeCategory];
    const precision = Number(dom.precisionSelect.value) || 6;

    const toUnitObj = cat.units[toKey];
    dom.resultUnitLabel.textContent = `${toUnitObj.label} (${toUnitObj.symbol})`;

    const parsed = parseNumericInput(raw);

    if (parsed.status === 'empty') {
      lastValidConversion = null;
      dom.resultValue.textContent = '—';
      dom.formulaDisplay.textContent = 'Enter a number above to view the converted value.';
      setValidationError(showEmptyError ? 'Please enter a value to convert.' : '');
      return;
    }

    if (parsed.status === 'invalid') {
      lastValidConversion = null;
      dom.resultValue.textContent = '—';
      dom.formulaDisplay.textContent = 'Waiting for a valid number...';
      setValidationError(parsed.reason);
      return;
    }

    const numValue = parsed.value;

    if (activeCategory === 'temperature' && isBelowAbsoluteZero(numValue, fromKey)) {
      lastValidConversion = null;
      dom.resultValue.textContent = '—';
      dom.formulaDisplay.textContent = 'Physical limit: absolute zero is -273.15 °C / -459.67 °F / 0 K.';
      setValidationError('Temperature cannot be below absolute zero.');
      return;
    }

    if (!cat.allowNegative && numValue < 0) {
      lastValidConversion = null;
      dom.resultValue.textContent = '—';
      dom.formulaDisplay.textContent = `${cat.name} measurements must be zero or positive.`;
      setValidationError(`Please enter a non-negative value for ${cat.name}.`);
      return;
    }

    setValidationError('');

    const conversion =
      activeCategory === 'temperature'
        ? convertTemperature(numValue, fromKey, toKey)
        : convertLinear(numValue, activeCategory, fromKey, toKey);

    const formattedResult = formatNumber(conversion.result, precision);

    if (dom.resultValue.textContent !== formattedResult) {
      dom.resultValue.textContent = formattedResult;
      triggerResultAnimation();
    } else {
      dom.resultValue.textContent = formattedResult;
    }
    dom.formulaDisplay.textContent = `Formula: ${conversion.formula}`;

    lastValidConversion = {
      categoryKey: activeCategory,
      categoryName: cat.name,
      inputRaw: raw.trim(),
      inputNum: numValue,
      fromUnit: fromKey,
      fromSymbol: cat.units[fromKey].symbol,
      fromLabel: cat.units[fromKey].label,
      toUnit: toKey,
      toSymbol: cat.units[toKey].symbol,
      toLabel: cat.units[toKey].label,
      formattedResult
    };

    if (!options.skipRecentSchedule) {
      scheduleRecentRecord();
    }
  }

  // --------------------------------------------------------------------------
  // 8. Interactive Actions (Swap, Reset, Copy)
  // --------------------------------------------------------------------------
  function showFeedback(message, isError = false) {
    clearTimeout(feedbackTimer);
    dom.actionFeedback.textContent = message;
    dom.actionFeedback.classList.toggle('is-error', isError);
    feedbackTimer = setTimeout(() => {
      dom.actionFeedback.textContent = '';
      dom.actionFeedback.classList.remove('is-error');
    }, 2600);
  }

  function swapUnits() {
    const prevFrom = dom.fromUnit.value;
    const prevTo = dom.toUnit.value;
    dom.fromUnit.value = prevTo;
    dom.toUnit.value = prevFrom;

    dom.swapBtn.classList.add('swapping');
    setTimeout(() => dom.swapBtn.classList.remove('swapping'), 300);

    runConversion();
    updateFavoriteButtonState();
  }

  function resetConverter() {
    clearTimeout(autoHistoryTimer);
    dom.inputValue.value = '';
    dom.unitSearchInput.value = '';
    hideUnitSearchResults();
    setValidationError('');
    runConversion(false, { skipRecentSchedule: true });
    dom.inputValue.focus();
    showFeedback('All input fields cleared.');
  }

  async function copyResult() {
    if (!lastValidConversion) {
      runConversion(true, { skipRecentSchedule: true });
      showFeedback('Enter a valid number before copying.', true);
      dom.inputValue.focus();
      return;
    }

    const textToCopy = `${lastValidConversion.formattedResult} ${lastValidConversion.toSymbol}`;

    let copied = false;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(textToCopy);
        copied = true;
      } catch (err) {
        copied = false;
      }
    }

    if (!copied) {
      const tempArea = document.createElement('textarea');
      tempArea.value = textToCopy;
      tempArea.setAttribute('readonly', '');
      tempArea.style.position = 'fixed';
      tempArea.style.opacity = '0';
      document.body.appendChild(tempArea);
      tempArea.select();
      try {
        copied = document.execCommand('copy');
      } catch (err) {
        copied = false;
      }
      document.body.removeChild(tempArea);
    }

    if (copied) {
      dom.copyIcon.className = 'bi bi-check2';
      dom.copyBtnText.textContent = 'Copied!';
      showFeedback(`Copied "${textToCopy}" to clipboard.`);
      saveCurrentToHistory(true);
      setTimeout(() => {
        dom.copyIcon.className = 'bi bi-clipboard';
        dom.copyBtnText.textContent = 'Copy Result';
      }, 1800);
    } else {
      showFeedback('Could not access clipboard. Please copy the result manually.', true);
    }
  }

  // --------------------------------------------------------------------------
  // 9. Favorites Management (localStorage)
  // --------------------------------------------------------------------------
  function getFavoriteId(categoryKey, fromUnit, toUnit) {
    return `${categoryKey}:${fromUnit}:${toUnit}`;
  }

  function isCurrentPairFavorited() {
    const favorites = readStorageArray(FAVORITES_STORAGE_KEY);
    const id = getFavoriteId(activeCategory, dom.fromUnit.value, dom.toUnit.value);
    return favorites.some((fav) => fav.id === id);
  }

  function updateFavoriteButtonState() {
    const favActive = isCurrentPairFavorited();
    dom.favoriteBtn.classList.toggle('is-favorited', favActive);
    dom.favoriteBtn.setAttribute('aria-pressed', String(favActive));
    dom.favoriteIcon.className = favActive ? 'bi bi-star-fill' : 'bi bi-star';
    dom.favoriteBtnText.textContent = favActive ? 'Favorited' : 'Favorite';
  }

  function toggleFavorite() {
    const fromKey = dom.fromUnit.value;
    const toKey = dom.toUnit.value;
    const cat = CATEGORIES[activeCategory];
    const id = getFavoriteId(activeCategory, fromKey, toKey);

    const favorites = readStorageArray(FAVORITES_STORAGE_KEY);
    const existingIdx = favorites.findIndex((fav) => fav.id === id);

    if (existingIdx >= 0) {
      favorites.splice(existingIdx, 1);
      writeStorageArray(FAVORITES_STORAGE_KEY, favorites);
      showFeedback('Removed from favorites.');
    } else {
      favorites.unshift({
        id,
        categoryKey: activeCategory,
        categoryName: cat.name,
        categoryIcon: cat.icon,
        fromUnit: fromKey,
        fromLabel: cat.units[fromKey].label,
        fromSymbol: cat.units[fromKey].symbol,
        toUnit: toKey,
        toLabel: cat.units[toKey].label,
        toSymbol: cat.units[toKey].symbol,
        sampleInput: dom.inputValue.value.trim() || '1'
      });
      writeStorageArray(FAVORITES_STORAGE_KEY, favorites);
      showFeedback('Added to favorites!');
    }

    updateFavoriteButtonState();
    renderFavorites();
  }

  function removeFavoriteById(id) {
    const favorites = readStorageArray(FAVORITES_STORAGE_KEY).filter((fav) => fav.id !== id);
    writeStorageArray(FAVORITES_STORAGE_KEY, favorites);
    updateFavoriteButtonState();
    renderFavorites();
  }

  function clearAllFavorites() {
    writeStorageArray(FAVORITES_STORAGE_KEY, []);
    updateFavoriteButtonState();
    renderFavorites();
  }

  function renderFavorites() {
    const favorites = readStorageArray(FAVORITES_STORAGE_KEY);
    dom.clearFavoritesBtn.disabled = favorites.length === 0;

    if (favorites.length === 0) {
      dom.favoritesGrid.innerHTML = `
        <div class="col-12">
          <div class="empty-history text-center py-5 px-3 rounded-4">
            <i class="bi bi-star fs-2 d-block mb-2 opacity-50" aria-hidden="true"></i>
            <p class="mb-0 cx-muted-text">No favorite conversions yet. Click <strong>Favorite</strong> in the converter to pin a unit pair here.</p>
          </div>
        </div>
      `;
      return;
    }

    dom.favoritesGrid.innerHTML = favorites
      .map((fav) => {
        const sampleVal = fav.categoryKey === 'temperature' ? 25 : 1;
        const preview =
          fav.categoryKey === 'temperature'
            ? convertTemperature(sampleVal, fav.fromUnit, fav.toUnit)
            : convertLinear(sampleVal, fav.categoryKey, fav.fromUnit, fav.toUnit);

        return `
          <div class="col-sm-6 col-lg-4">
            <div class="saved-entry-card glass-panel h-100 d-flex flex-column justify-content-between gap-2">
              <div class="d-flex justify-content-between align-items-start gap-2">
                <span class="history-item-category">
                  <i class="bi ${fav.categoryIcon || 'bi-star-fill'} me-1" aria-hidden="true"></i>${fav.categoryName}
                </span>
                <button
                  type="button"
                  class="btn btn-sm btn-link cx-link-muted p-0"
                  data-remove-favorite="${fav.id}"
                  aria-label="Remove ${fav.fromLabel} to ${fav.toLabel} from favorites"
                >
                  <i class="bi bi-x-lg" aria-hidden="true"></i>
                </button>
              </div>
              <div class="fw-bold">${fav.fromLabel} (${fav.fromSymbol}) → ${fav.toLabel} (${fav.toSymbol})</div>
              <div class="small mono-input cx-muted-text">
                ${sampleVal} ${fav.fromSymbol} = ${formatNumber(preview.result, 4)} ${fav.toSymbol}
              </div>
              <button
                type="button"
                class="btn btn-cx-secondary btn-sm mt-2 align-self-start"
                data-load-favorite="${fav.id}"
              >
                Use Pair
              </button>
            </div>
          </div>
        `;
      })
      .join('');
  }

  // --------------------------------------------------------------------------
  // 10. Conversion History & Recent Activity (localStorage)
  // --------------------------------------------------------------------------
  function saveCurrentToHistory(silentDuplicate = false) {
    if (!lastValidConversion) {
      if (!silentDuplicate) {
        runConversion(true, { skipRecentSchedule: true });
        showFeedback('Enter a valid conversion to save.', true);
      }
      return;
    }

    const history = readStorageArray(HISTORY_STORAGE_KEY);
    const entry = {
      id: Date.now(),
      categoryKey: lastValidConversion.categoryKey,
      categoryName: lastValidConversion.categoryName,
      inputRaw: lastValidConversion.inputRaw,
      fromUnit: lastValidConversion.fromUnit,
      fromSymbol: lastValidConversion.fromSymbol,
      toUnit: lastValidConversion.toUnit,
      toSymbol: lastValidConversion.toSymbol,
      formattedResult: lastValidConversion.formattedResult
    };

    const top = history[0];
    const isSameAsTop =
      top &&
      top.categoryKey === entry.categoryKey &&
      top.inputRaw === entry.inputRaw &&
      top.fromUnit === entry.fromUnit &&
      top.toUnit === entry.toUnit;

    if (!isSameAsTop) {
      history.unshift(entry);
      if (history.length > MAX_HISTORY_ITEMS) {
        history.length = MAX_HISTORY_ITEMS;
      }
      writeStorageArray(HISTORY_STORAGE_KEY, history);
      renderHistory();
    }

    if (!silentDuplicate) {
      showFeedback('Conversion saved to history.');
    }
  }

  function removeHistoryItem(index) {
    const history = readStorageArray(HISTORY_STORAGE_KEY);
    history.splice(index, 1);
    writeStorageArray(HISTORY_STORAGE_KEY, history);
    renderHistory();
  }

  function clearHistory() {
    writeStorageArray(HISTORY_STORAGE_KEY, []);
    renderHistory();
    showFeedback('Conversion history cleared.');
  }

  function renderHistory() {
    const history = readStorageArray(HISTORY_STORAGE_KEY);
    dom.clearHistoryBtn.disabled = history.length === 0;

    // Sidebar: Recent Conversions (top 5)
    const recent = history.slice(0, MAX_RECENT_SIDEBAR);
    if (recent.length === 0) {
      dom.recentActivityList.innerHTML = `
        <div class="empty-history text-center py-4 px-2 rounded-3">
          <i class="bi bi-clock fs-3 d-block mb-2 opacity-50" aria-hidden="true"></i>
          <p class="small mb-0 cx-muted-text">Start converting to see your recent activity here.</p>
        </div>
      `;
    } else {
      dom.recentActivityList.innerHTML = recent
        .map(
          (item, index) => `
            <button type="button" class="history-item" data-history-index="${index}">
              <span class="history-item-category d-block mb-1">${item.categoryName}</span>
              <span class="history-item-expr d-block">
                ${item.inputRaw} ${item.fromSymbol} = <strong>${item.formattedResult} ${item.toSymbol}</strong>
              </span>
            </button>
          `
        )
        .join('');
    }

    // Full Conversion History Section
    if (history.length === 0) {
      dom.historyList.innerHTML = `
        <div class="col-12">
          <div class="empty-history text-center py-5 px-3 rounded-4">
            <i class="bi bi-journal-text fs-2 d-block mb-2 opacity-50" aria-hidden="true"></i>
            <p class="mb-0 cx-muted-text">No conversion history yet. Convert any value or click <strong>Save</strong> to record it.</p>
          </div>
        </div>
      `;
    } else {
      dom.historyList.innerHTML = history
        .map(
          (item, index) => `
            <div class="col-sm-6 col-lg-4">
              <div class="saved-entry-card glass-panel h-100 d-flex flex-column justify-content-between gap-2">
                <div class="d-flex justify-content-between align-items-start gap-2">
                  <span class="history-item-category">${item.categoryName}</span>
                  <button
                    type="button"
                    class="btn btn-sm btn-link cx-link-muted p-0"
                    data-delete-history="${index}"
                    aria-label="Delete history entry"
                  >
                    <i class="bi bi-x-lg" aria-hidden="true"></i>
                  </button>
                </div>
                <div class="history-item-expr">
                  ${item.inputRaw} ${item.fromSymbol} = <strong>${item.formattedResult} ${item.toSymbol}</strong>
                </div>
                <button
                  type="button"
                  class="btn btn-cx-secondary btn-sm mt-1 align-self-start"
                  data-history-index="${index}"
                >
                  Reload
                </button>
              </div>
            </div>
          `
        )
        .join('');
    }
  }

  // --------------------------------------------------------------------------
  // 11. Light / Dark Mode Toggle
  // --------------------------------------------------------------------------
  const darkMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  function getStoredTheme() {
    try {
      const val = localStorage.getItem(THEME_STORAGE_KEY);
      return val === 'light' || val === 'dark' ? val : null;
    } catch (e) {
      return null;
    }
  }

  function applyTheme(storedTheme) {
    const meta = document.querySelector('meta[name="color-scheme"]');
    if (meta) {
      meta.content = storedTheme ?? 'light dark';
    }
    const resolved = storedTheme ?? (darkMediaQuery.matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-bs-theme', resolved);
    dom.themeToggleBtn.setAttribute('aria-pressed', String(resolved === 'dark'));
    dom.themeToggleBtn.setAttribute(
      'aria-label',
      resolved === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'
    );
  }

  function toggleTheme() {
    const currentStored = getStoredTheme();
    const currentlyRendered = currentStored ?? (darkMediaQuery.matches ? 'dark' : 'light');
    const target = currentlyRendered === 'dark' ? 'light' : 'dark';
    const systemScheme = darkMediaQuery.matches ? 'dark' : 'light';

    try {
      if (target === systemScheme) {
        localStorage.removeItem(THEME_STORAGE_KEY);
        applyTheme(null);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, target);
        applyTheme(target);
      }
    } catch (e) {
      applyTheme(target);
    }
  }

  darkMediaQuery.addEventListener('change', () => {
    if (!getStoredTheme()) {
      applyTheme(null);
    }
  });

  window.addEventListener('storage', (event) => {
    if (event.key === THEME_STORAGE_KEY) {
      applyTheme(getStoredTheme());
    } else if (event.key === HISTORY_STORAGE_KEY) {
      renderHistory();
    } else if (event.key === FAVORITES_STORAGE_KEY) {
      renderFavorites();
      updateFavoriteButtonState();
    }
  });

  // --------------------------------------------------------------------------
  // 12. Scroll Reveal & Contact Form Validation
  // --------------------------------------------------------------------------
  function initScrollReveal() {
    const sections = document.querySelectorAll('.reveal-section');
    if (!('IntersectionObserver' in window)) {
      sections.forEach((sec) => sec.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function syncContactFieldAria(field, forceShow = false) {
    const errorId = field.dataset.error;
    if (!errorId) return true;
    const errorEl = document.getElementById(errorId);
    const shouldShow = forceShow ? !field.validity.valid : field.matches(':user-invalid');

    field.classList.toggle('is-invalid', shouldShow);
    field.setAttribute('aria-invalid', String(shouldShow));
    if (errorEl) {
      errorEl.hidden = !shouldShow;
    }
    if (shouldShow) {
      field.setAttribute('aria-describedby', errorId);
    } else {
      field.removeAttribute('aria-describedby');
    }
    return field.validity.valid;
  }

  function initContactForm() {
    if (!dom.contactForm) return;
    const fields = [...dom.contactForm.querySelectorAll('input, textarea')];

    fields.forEach((field) => {
      field.addEventListener('blur', () => syncContactFieldAria(field));
      field.addEventListener('input', () => {
        if (field.getAttribute('aria-invalid') === 'true') {
          syncContactFieldAria(field, true);
        }
      });
    });

    dom.contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      let allValid = true;
      let firstInvalid = null;

      fields.forEach((field) => {
        const valid = syncContactFieldAria(field, true);
        if (!valid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!allValid) {
        dom.contactFeedback.textContent = 'Please fix the highlighted fields above.';
        dom.contactFeedback.classList.add('is-error');
        firstInvalid?.focus();
        return;
      }

      const name = document.getElementById('contactName').value.trim();
      const topic = document.getElementById('contactTopic').value;
      dom.contactFeedback.classList.remove('is-error');
      dom.contactFeedback.textContent = `Thanks, ${name}! Your "${topic}" message has been recorded locally.`;
      dom.contactForm.reset();
      fields.forEach((field) => {
        field.classList.remove('is-invalid');
        field.setAttribute('aria-invalid', 'false');
        field.removeAttribute('aria-describedby');
        const err = document.getElementById(field.dataset.error);
        if (err) err.hidden = true;
      });
    });

    dom.contactForm.addEventListener('reset', () => {
      dom.contactFeedback.textContent = '';
      dom.contactFeedback.classList.remove('is-error');
      setTimeout(() => {
        fields.forEach((field) => {
          field.classList.remove('is-invalid');
          field.setAttribute('aria-invalid', 'false');
          field.removeAttribute('aria-describedby');
          const err = document.getElementById(field.dataset.error);
          if (err) err.hidden = true;
        });
      });
    });
  }

  // --------------------------------------------------------------------------
  // 13. Event Wiring, Keyboard Shortcuts & Initialization
  // --------------------------------------------------------------------------
  function bindEvents() {
    dom.themeToggleBtn.addEventListener('click', toggleTheme);

    document.addEventListener('click', (e) => {
      // Category card or footer pill click
      const cardBtn = e.target.closest('[data-select-category]');
      if (cardBtn) {
        selectCategory(cardBtn.dataset.selectCategory);
        document.getElementById('converter').scrollIntoView({ behavior: 'smooth' });
        return;
      }

      // Category tab click
      const tabBtn = e.target.closest('[data-category-tab]');
      if (tabBtn) {
        selectCategory(tabBtn.dataset.categoryTab);
        return;
      }

      // Quick conversion shortcut click
      const shortcutBtn = e.target.closest('[data-shortcut-index]');
      if (shortcutBtn) {
        const sc = QUICK_SHORTCUTS[Number(shortcutBtn.dataset.shortcutIndex)];
        if (sc) {
          dom.inputValue.value = sc.value;
          selectCategory(sc.category, { fromUnit: sc.from, toUnit: sc.to });
          showFeedback(`Loaded shortcut: ${sc.label}`);
        }
        return;
      }

      // Unit search result selection
      const searchItem = e.target.closest('[data-search-cat]');
      if (searchItem) {
        const catKey = searchItem.dataset.searchCat;
        const unitKey = searchItem.dataset.searchUnit;
        const cat = CATEGORIES[catKey];
        const fallbackTo =
          unitKey !== cat.defaultTo
            ? cat.defaultTo
            : Object.keys(cat.units).find((k) => k !== unitKey) || unitKey;
        selectCategory(catKey, { fromUnit: unitKey, toUnit: fallbackTo });
        dom.unitSearchInput.value = '';
        hideUnitSearchResults();
        dom.inputValue.focus();
        showFeedback(`Selected ${cat.units[unitKey].label} (${cat.name})`);
        return;
      }

      // History item reload
      const historyBtn = e.target.closest('[data-history-index]');
      if (historyBtn) {
        const idx = Number(historyBtn.dataset.historyIndex);
        const items = readStorageArray(HISTORY_STORAGE_KEY);
        const entry = items[idx];
        if (entry) {
          dom.inputValue.value = entry.inputRaw;
          selectCategory(entry.categoryKey, {
            fromUnit: entry.fromUnit,
            toUnit: entry.toUnit,
            skipRecentSchedule: true
          });
          document.getElementById('converter').scrollIntoView({ behavior: 'smooth' });
          showFeedback('Loaded conversion from history.');
        }
        return;
      }

      // History item delete
      const delHistBtn = e.target.closest('[data-delete-history]');
      if (delHistBtn) {
        removeHistoryItem(Number(delHistBtn.dataset.deleteHistory));
        return;
      }

      // Favorite load
      const loadFavBtn = e.target.closest('[data-load-favorite]');
      if (loadFavBtn) {
        const favId = loadFavBtn.dataset.loadFavorite;
        const fav = readStorageArray(FAVORITES_STORAGE_KEY).find((f) => f.id === favId);
        if (fav) {
          dom.inputValue.value = fav.sampleInput || '1';
          selectCategory(fav.categoryKey, {
            fromUnit: fav.fromUnit,
            toUnit: fav.toUnit
          });
          document.getElementById('converter').scrollIntoView({ behavior: 'smooth' });
          showFeedback(`Loaded favorite: ${fav.fromSymbol} → ${fav.toSymbol}`);
        }
        return;
      }

      // Favorite remove
      const remFavBtn = e.target.closest('[data-remove-favorite]');
      if (remFavBtn) {
        removeFavoriteById(remFavBtn.dataset.removeFavorite);
        return;
      }

      // Close search dropdown when clicking outside
      if (!e.target.closest('#unitSearchInput') && !e.target.closest('#unitSearchResults')) {
        hideUnitSearchResults();
      }
    });

    // Unit search input
    dom.unitSearchInput.addEventListener('input', (e) => {
      renderUnitSearchResults(e.target.value);
    });
    dom.unitSearchInput.addEventListener('focus', (e) => {
      if (e.target.value.trim()) {
        renderUnitSearchResults(e.target.value);
      }
    });

    // Value input & unit selectors
    dom.inputValue.addEventListener('input', () => runConversion(false));
    dom.inputValue.addEventListener('blur', () => {
      if (dom.inputValue.value.trim() !== '' && lastValidConversion) {
        saveCurrentToHistory(true);
      }
    });

    document.getElementById('converterForm').addEventListener('submit', (e) => {
      e.preventDefault();
      runConversion(true, { skipRecentSchedule: true });
      if (lastValidConversion) {
        saveCurrentToHistory(false);
      }
    });

    dom.fromUnit.addEventListener('change', () => {
      runConversion(false);
      updateFavoriteButtonState();
    });
    dom.toUnit.addEventListener('change', () => {
      runConversion(false);
      updateFavoriteButtonState();
    });
    dom.precisionSelect.addEventListener('change', () => runConversion(false));

    // Action buttons
    dom.swapBtn.addEventListener('click', swapUnits);
    dom.clearBtn.addEventListener('click', resetConverter);
    dom.copyBtn.addEventListener('click', copyResult);
    dom.favoriteBtn.addEventListener('click', toggleFavorite);
    dom.saveHistoryBtn.addEventListener('click', () => saveCurrentToHistory(false));
    dom.clearHistoryBtn.addEventListener('click', clearHistory);
    dom.clearFavoritesBtn.addEventListener('click', clearAllFavorites);

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
      const tag = document.activeElement?.tagName;
      const isEditing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';

      if (e.key === '/' && !isEditing) {
        e.preventDefault();
        dom.unitSearchInput.focus();
        return;
      }

      if (e.key === 'Escape') {
        if (!dom.unitSearchResults.hidden) {
          hideUnitSearchResults();
          return;
        }
        if (document.activeElement === dom.inputValue) {
          resetConverter();
          return;
        }
      }

      if (e.altKey && !e.ctrlKey && !e.metaKey) {
        const k = e.key.toLowerCase();
        if (k === 's') {
          e.preventDefault();
          swapUnits();
        } else if (k === 'c') {
          e.preventDefault();
          copyResult();
        } else if (k === 'r') {
          e.preventDefault();
          resetConverter();
        }
      }
    });

    // Navbar active link & mobile collapse
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    const navCollapseEl = document.getElementById('mainNavbar');
    navLinks.forEach((link) => {
      link.addEventListener('click', () => {
        navLinks.forEach((l) => l.classList.remove('active'));
        link.classList.add('active');
        if (navCollapseEl.classList.contains('show') && window.bootstrap?.Collapse) {
          window.bootstrap.Collapse.getOrCreateInstance(navCollapseEl).hide();
        }
      });
    });
  }

  function init() {
    if (dom.currentYear) {
      dom.currentYear.textContent = String(new Date().getFullYear());
    }
    applyTheme(getStoredTheme());
    renderCategoryUI();
    selectCategory(activeCategory, { skipRecentSchedule: true });
    renderFavorites();
    renderHistory();
    bindEvents();
    initContactForm();
    initScrollReveal();
    document.body.classList.remove('cx-page-loading');
  }

  init();
})();
