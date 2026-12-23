/* ==========================================================================
   AgriVision — Interactive Portal Engine (Vanilla ES6+)
   Handles: EN/MR i18n, Dark/Light Theme, Crop Filters & Modals, Profit
   Estimator, 12-Month Calendar, Keyless Open-Meteo Weather + Fallback,
   SVG Mandi Sparklines, Govt Schemes Filter, Symptom Checker & localStorage
   ========================================================================== */

(() => {
  const DATA = window.AGRIVISION_DATA;
  const I18N = window.AGRIVISION_I18N;

  const STORAGE_KEYS = {
    theme: 'agrivision_theme',
    lang: 'agrivision_lang',
    savedCrops: 'agrivision_saved_crops',
    savedSchemes: 'agrivision_saved_schemes',
    queries: 'agrivision_queries'
  };

  const state = {
    lang: localStorage.getItem(STORAGE_KEYS.lang) || 'en',
    theme: localStorage.getItem(STORAGE_KEYS.theme) || 'light',
    seasonFilter: 'All',
    cropQuery: '',
    mandiFilter: 'All',
    schemeFilter: 'all',
    selectedMonthIdx: new Date().getMonth(),
    selectedSuggestionId: 'onion',
    latestWeather: null,
    mandiSourceLabel: '● Reference Rates',
    mandiIsLive: false,
    savedCrops: loadArray(STORAGE_KEYS.savedCrops),
    savedSchemes: loadArray(STORAGE_KEYS.savedSchemes)
  };

  // ---------- Utility Helpers ----------
  function loadArray(key) {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || '[]');
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  }

  function saveArray(key, arr) {
    localStorage.setItem(key, JSON.stringify(arr));
  }

  function formatINR(value) {
    return '₹' + Math.round(value).toLocaleString('en-IN');
  }

  function seasonTagClass(season) {
    const map = { Kharif: 'tag-kharif', Rabi: 'tag-rabi', Zaid: 'tag-zaid', Perennial: 'tag-perennial' };
    return map[season] || 'tag-neutral';
  }

  let toastTimer;
  function showToast(msg) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
  }

  // Inline SVG fallback generator so cards never break even without external images
  function makeFallbackSvg(title, season) {
    const palettes = {
      Kharif: ['#1E4D36', '#4DA474', '#E8F3E8'],
      Rabi: ['#6A4414', '#D48224', '#FDF0DC'],
      Zaid: ['#1C4B68', '#3F8DB5', '#E3F0F7'],
      Perennial: ['#23442E', '#7AA658', '#ECF2E4']
    };
    const [c1, c2, c3] = palettes[season] || palettes.Kharif;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600">
      <defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="${c1}"/><stop offset="100%" stop-color="${c2}"/></linearGradient></defs>
      <rect width="800" height="600" fill="url(#g)"/>
      <circle cx="650" cy="140" r="95" fill="${c3}" opacity="0.22"/>
      <path d="M0 440 Q220 360 440 430 T800 410 L800 600 L0 600 Z" fill="#0E2117" opacity="0.32"/>
      <path d="M0 500 Q260 430 520 500 T800 480 L800 600 L0 600 Z" fill="#0E2117" opacity="0.44"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#FFFFFF" font-family="Georgia, serif" font-size="52" font-weight="600">${title}</text>
      <text x="50%" y="58%" dominant-baseline="middle" text-anchor="middle" fill="${c3}" font-family="system-ui, sans-serif" font-size="22" letter-spacing="3">${season.toUpperCase()} CROP</text>
    </svg>`;
    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // ---------- Theme & Language ----------
  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEYS.theme, theme);
    const icon = document.getElementById('themeIcon');
    if (icon) icon.textContent = theme === 'dark' ? '☀️' : '🌙';
  }

  function applyLanguage(lang) {
    state.lang = lang;
    localStorage.setItem(STORAGE_KEYS.lang, lang);
    document.documentElement.lang = lang;
    const dict = I18N[lang] || I18N.en;

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) {
        if (key === 'heroTitle') {
          el.innerHTML = dict[key];
        } else {
          el.textContent = dict[key];
        }
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const key = el.getAttribute('data-i18n-placeholder');
      if (dict[key]) el.setAttribute('placeholder', dict[key]);
    });

    const toggleLabel = document.getElementById('langLabel');
    if (toggleLabel) toggleLabel.textContent = lang === 'en' ? 'मराठी' : 'English';
    renderCrops();
  }

  // ---------- Crop Guides Explorer ----------
  function renderCrops() {
    const grid = document.getElementById('cropGrid');
    if (!grid) return;

    const query = state.cropQuery.trim().toLowerCase();
    const list = DATA.crops.filter((c) => {
      const seasonOk = state.seasonFilter === 'All' || c.season === state.seasonFilter;
      const textOk =
        !query ||
        c.name.toLowerCase().includes(query) ||
        c.localName.toLowerCase().includes(query) ||
        c.season.toLowerCase().includes(query) ||
        c.shortDesc.toLowerCase().includes(query);
      return seasonOk && textOk;
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state"><strong>No crops match your filter.</strong><p>Try clearing your search or selecting "All Seasons".</p></div>`;
      return;
    }

    const viewText = (I18N[state.lang] && I18N[state.lang].viewGuide) || 'View Playbook';
    grid.innerHTML = list.map((crop) => {
      const isSaved = state.savedCrops.includes(crop.id);
      return `
        <article class="crop-card">
          <div class="crop-media">
            <img src="${crop.image}" alt="${crop.name} farm crop" loading="lazy" data-fallback-name="${crop.name}" data-fallback-season="${crop.season}" />
            <div class="crop-media-badges">
              <span class="tag ${seasonTagClass(crop.season)}">${crop.season}</span>
            </div>
            <button type="button" class="save-btn ${isSaved ? 'saved' : ''}" data-save-crop="${crop.id}" aria-label="${isSaved ? 'Remove' : 'Save'} ${crop.name} to farm plan" title="${isSaved ? 'Saved' : 'Save to plan'}">
              ${isSaved ? '★' : '☆'}
            </button>
          </div>
          <div class="crop-body">
            <div class="crop-title-row">
              <h3>${crop.name}</h3>
              <span class="crop-price">₹${crop.marketPriceQ.toLocaleString('en-IN')}/qtl</span>
            </div>
            <div class="crop-local">${crop.localName}</div>
            <p class="crop-desc">${crop.shortDesc}</p>
            <div class="crop-specs">
              <div><span>Duration</span><strong>${crop.durationDays.replace(' days/bahar', ' d').replace(' days after pruning', ' d').replace(' days', ' d').replace(' months', ' mo')}</strong></div>
              <div><span>Soil pH</span><strong>${crop.ph}</strong></div>
              <div><span>Water</span><strong>${crop.waterNeed.split(' ')[0]}</strong></div>
            </div>
            <div class="crop-footer">
              <button type="button" class="btn btn-primary btn-sm" data-open-crop="${crop.id}">${viewText}</button>
              <button type="button" class="btn btn-ghost btn-sm" data-plan-crop="${crop.id}">Plan Profit →</button>
            </div>
          </div>
        </article>`;
    }).join('');

    // Wire image error fallback safely without inline JS handlers
    grid.querySelectorAll('img[data-fallback-name]').forEach((img) => {
      img.addEventListener('error', () => {
        if (!img.dataset.fallbackApplied) {
          img.dataset.fallbackApplied = '1';
          img.src = makeFallbackSvg(img.dataset.fallbackName, img.dataset.fallbackSeason);
        }
      });
    });
  }

  function openCropModal(cropId) {
    const crop = DATA.crops.find((c) => c.id === cropId);
    if (!crop) return;

    const backdrop = document.getElementById('cropModalBackdrop');
    const content = document.getElementById('cropModalContent');
    content.innerHTML = `
      <div class="modal-hero">
        <img src="${crop.image}" alt="${crop.name}" id="modalCropImg" />
        <div class="modal-hero-overlay">
          <span class="tag ${seasonTagClass(crop.season)}" style="align-self:flex-start">${crop.season}</span>
          <h3 id="cropModalTitle">${crop.name}</h3>
          <span style="opacity:0.9;font-size:0.92rem">${crop.localName} • Indicative Mandi Rate: ₹${crop.marketPriceQ.toLocaleString('en-IN')}/quintal</span>
        </div>
      </div>
      <div class="modal-body">
        <div class="modal-kpis">
          <div class="modal-kpi"><span>Sowing</span><strong>${crop.sowingWindow.split('/')[0].trim()}</strong></div>
          <div class="modal-kpi"><span>Duration</span><strong>${crop.durationDays}</strong></div>
          <div class="modal-kpi"><span>Spacing</span><strong>${crop.spacing}</strong></div>
          <div class="modal-kpi"><span>Avg Yield/Acre</span><strong>${crop.yieldPerAcreQ} qtl</strong></div>
        </div>
        <div class="modal-section">
          <h4>Soil &amp; Nutrient Plan</h4>
          <p><strong>Ideal Soil:</strong> ${crop.soil} (pH ${crop.ph}).</p>
          <p><strong>NPK Guide:</strong> ${crop.npk}</p>
        </div>
        <div class="modal-section">
          <h4>Irrigation Guidance</h4>
          <p>${crop.irrigation}</p>
        </div>
        <div class="modal-section">
          <h4>Common Pests &amp; Management</h4>
          <ul>${crop.pests.map((p) => `<li>${p}</li>`).join('')}</ul>
        </div>
        <div class="modal-section">
          <h4>Harvest &amp; Storage Tip</h4>
          <p>${crop.harvestTip}</p>
        </div>
        <div style="display:flex;flex-wrap:wrap;gap:10px;margin-top:20px">
          <button type="button" class="btn btn-primary" id="modalPlanBtn">Estimate Profit for ${crop.name}</button>
          <button type="button" class="btn btn-accent" id="modalSuggestBtn">View Full Advisory</button>
          <button type="button" class="btn btn-outline" id="modalSaveBtn">
            ${state.savedCrops.includes(crop.id) ? '★ Saved in Farm Plan' : '☆ Save to Farm Plan'}
          </button>
        </div>
      </div>
    `;

    const modalImg = document.getElementById('modalCropImg');
    modalImg.addEventListener('error', () => {
      modalImg.src = makeFallbackSvg(crop.name, crop.season);
    });

    document.getElementById('modalPlanBtn').addEventListener('click', () => {
      closeModal();
      document.getElementById('plannerCrop').value = crop.id;
      updatePlanner();
      document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
    });

    const modalSugBtn = document.getElementById('modalSuggestBtn');
    if (modalSugBtn) {
      modalSugBtn.addEventListener('click', () => {
        closeModal();
        selectSuggestionCrop(crop.id, true);
      });
    }

    document.getElementById('modalSaveBtn').addEventListener('click', (e) => {
      toggleSavedCrop(crop.id);
      e.target.textContent = state.savedCrops.includes(crop.id) ? '★ Saved in Farm Plan' : '☆ Save to Farm Plan';
    });

    backdrop.classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeModal() {
    document.getElementById('cropModalBackdrop').classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  // ---------- Smart Profit Planner ----------
  function initPlanner() {
    const sel = document.getElementById('plannerCrop');
    if (!sel) return;
    sel.innerHTML = DATA.crops.map((c) => `<option value="${c.id}">${c.name} — ${c.localName}</option>`).join('');
    ['plannerCrop', 'plannerArea', 'plannerUnit', 'plannerSoil', 'plannerIrrigation'].forEach((id) => {
      document.getElementById(id).addEventListener('input', updatePlanner);
      document.getElementById(id).addEventListener('change', updatePlanner);
    });
    updatePlanner();
  }

  function updatePlanner() {
    const crop = DATA.crops.find((c) => c.id === document.getElementById('plannerCrop').value) || DATA.crops[0];
    const rawArea = Math.max(0.1, parseFloat(document.getElementById('plannerArea').value) || 1);
    const unit = document.getElementById('plannerUnit').value;
    const soil = document.getElementById('plannerSoil').value;
    const irrig = document.getElementById('plannerIrrigation').value;

    const unitToAcre = { acre: 1, hectare: 2.471, guntha: 0.025 };
    const acres = rawArea * (unitToAcre[unit] || 1);

    const isSoilMatch = crop.soilMatch.includes(soil);
    const soilFactor = isSoilMatch ? 1.0 : 0.88;
    const irrigYieldMap = { drip: 1.15, sprinkler: 1.08, flood: 1.0, rainfed: 0.85 };
    const irrigCostMap = { drip: 1.06, sprinkler: 1.03, flood: 1.0, rainfed: 0.88 };

    const estYield = crop.yieldPerAcreQ * acres * soilFactor * (irrigYieldMap[irrig] || 1);
    const estCost = crop.costPerAcre * acres * (irrigCostMap[irrig] || 1);
    const estRevenue = estYield * crop.marketPriceQ;
    const estProfit = estRevenue - estCost;
    const roi = estCost > 0 ? (estProfit / estCost) * 100 : 0;
    const seedQty = crop.seedPerAcreKg * acres;

    document.getElementById('outProfit').textContent = formatINR(estProfit);
    document.getElementById('outRoi').textContent = `ROI ${roi.toFixed(0)}%`;
    document.getElementById('outCost').textContent = formatINR(estCost);
    document.getElementById('outRevenue').textContent = formatINR(estRevenue);
    document.getElementById('outYield').textContent = `${estYield.toFixed(1)} qtl`;
    document.getElementById('outSeed').textContent = seedQty < 1 ? `${(seedQty * 1000).toFixed(0)} g` : `${seedQty.toFixed(1)} kg`;

    const costShare = estRevenue > 0 ? Math.min(100, Math.max(8, (estCost / estRevenue) * 100)) : 50;
    const profitShare = Math.max(0, 100 - costShare);
    document.getElementById('barCost').style.width = `${costShare.toFixed(1)}%`;
    document.getElementById('barProfit').style.width = `${profitShare.toFixed(1)}%`;
    document.getElementById('barCostLabel').textContent = `Input Cost: ${costShare.toFixed(0)}% of revenue`;
    document.getElementById('barProfitLabel').textContent = `Net Margin: ${profitShare.toFixed(0)}%`;

    const note = document.getElementById('outCompatibility');
    note.textContent = isSoilMatch
      ? `✅ Great soil match for ${crop.name} (${crop.soil}). Indicative estimate for ${acres.toFixed(2)} acres using ₹${crop.marketPriceQ.toLocaleString('en-IN')}/qtl reference rate.`
      : `⚠️ Sub-optimal soil match (preferred: ${crop.soil}). Consider organic compost or soil testing at KVK Rahuri before sowing. Yield adjusted by -12%.`;
  }

  // ---------- 12-Month Seasonal Calendar ----------
  function renderCalendar() {
    const monthsEl = document.getElementById('calendarMonths');
    if (!monthsEl) return;

    monthsEl.innerHTML = DATA.calendar.map((m, idx) => `
      <button type="button" class="month-pill ${m.season.toLowerCase()} ${idx === state.selectedMonthIdx ? 'active' : ''}" data-month-idx="${idx}" role="tab" aria-selected="${idx === state.selectedMonthIdx}">
        <strong>${m.month}</strong>
        <span>${m.season}</span>
      </button>
    `).join('');

    renderCalendarPanel(state.selectedMonthIdx);
  }

  function renderCalendarPanel(idx) {
    const m = DATA.calendar[idx];
    const panel = document.getElementById('calendarPanel');
    panel.innerHTML = `
      <div class="cal-overview">
        <span class="tag ${seasonTagClass(m.season)}">${m.season} Season</span>
        <h3>${m.month} Farm Focus</h3>
        <p>${m.focus}</p>
        <div class="cal-weather-chip">🌡️ Typical Temp: <strong>${m.temp}</strong></div>
      </div>
      <div class="cal-tasks">
        <div class="cal-task-box">
          <h4>🌱 Sowing / Prep</h4>
          <ul>${m.sow.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>
        <div class="cal-task-box">
          <h4>💧 Irrigation</h4>
          <ul>${m.irrigate.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>
        <div class="cal-task-box">
          <h4>🐛 Pest Watch</h4>
          <ul>${m.watch.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>
        <div class="cal-task-box">
          <h4>🧺 Harvest &amp; Care</h4>
          <ul>${m.harvest.map((t) => `<li>${t}</li>`).join('')}</ul>
        </div>
      </div>
    `;
  }

  // ---------- Weather (Open-Meteo Keyless Live + Offline Fallback) ----------
  function weatherCodeInfo(code) {
    if (code === 0) return { icon: '☀️', label: 'Clear Sky' };
    if (code <= 3) return { icon: '⛅', label: 'Partly Cloudy' };
    if (code <= 48) return { icon: '🌫️', label: 'Morning Fog' };
    if (code <= 67) return { icon: '🌦️', label: 'Light Rain' };
    if (code <= 82) return { icon: '🌧️', label: 'Rain Showers' };
    return { icon: '⛈️', label: 'Thunderstorm' };
  }

  function renderWeatherUI(w) {
    document.getElementById('heroWeatherSource').textContent = w.source;
    document.getElementById('heroWeatherTemp').textContent = `${Math.round(w.currentTemp)}°`;
    document.getElementById('heroWeatherCond').textContent = w.condition;
    document.getElementById('heroWeatherHumidity').textContent = `${Math.round(w.humidity)}%`;
    document.getElementById('heroWeatherWind').textContent = `${Math.round(w.wind)} km/h`;
    document.getElementById('heroWeatherRain').textContent = `${Math.round(w.rainChance)}%`;
    document.getElementById('heroWeatherAdvisory').textContent = w.advisory;

    document.getElementById('forecastStatus').textContent = `Sangamner (Ahilyanagar) • ${w.source}`;
    document.getElementById('forecastAdvisory').textContent = w.advisory;
    document.getElementById('forecastList').innerHTML = w.forecast.map((d) => `
      <div class="forecast-row">
        <span class="forecast-day">${d.day}</span>
        <span class="forecast-icon" aria-hidden="true">${d.icon}</span>
        <span class="forecast-desc">${d.desc}</span>
        <span class="forecast-temp">${Math.round(d.high)}° / <span style="opacity:0.6;font-weight:500">${Math.round(d.low)}°</span></span>
      </div>
    `).join('');
  }

  async function fetchLiveWeather() {
    const url = 'https://api.open-meteo.com/v1/forecast?latitude=19.57&longitude=74.21&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=Asia%2FKolkata&forecast_days=5';
    showToast('Fetching live Sangamner weather...');
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error('HTTP error');
      const json = await res.json();
      const cur = json.current;
      const daily = json.daily;
      const curInfo = weatherCodeInfo(cur.weather_code);
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
      const forecast = daily.time.map((dateStr, i) => {
        const info = weatherCodeInfo(daily.weather_code[i]);
        const dObj = new Date(dateStr + 'T00:00:00');
        return {
          day: i === 0 ? 'Today' : dayNames[dObj.getDay()],
          icon: info.icon,
          desc: info.label,
          high: daily.temperature_2m_max[i],
          low: daily.temperature_2m_min[i]
        };
      });
      const rainProb = daily.precipitation_probability_max[0] ?? 0;
      const wind = cur.wind_speed_10m ?? 0;
      const advisory = rainProb >= 40
        ? 'Moderate rain chance ahead — postpone foliar spraying and ensure drainage channels are clear.'
        : wind >= 20
          ? 'Gusty wind detected — avoid pesticide spraying to prevent drift loss; check vineyard staking.'
          : 'Dry conditions and manageable wind offer a favorable morning window (7–10 AM) for spraying or harvesting.';

      renderWeatherUI({
        source: 'Live · Open-Meteo',
        currentTemp: cur.temperature_2m,
        condition: curInfo.label,
        humidity: cur.relative_humidity_2m,
        wind,
        rainChance: rainProb,
        advisory,
        forecast
      });
      state.latestWeather = {
        temp: cur.temperature_2m,
        humidity: cur.relative_humidity_2m,
        wind,
        rainProb,
        condition: curInfo.label,
        source: 'Live · Open-Meteo'
      };
      renderSuggestionDetail();
      showToast('✅ Updated with live Sangamner weather!');
    } catch {
      renderWeatherUI(DATA.weatherFallback);
      showToast('Offline/blocked — showing indicative Sangamner averages.');
    }
  }

  // ---------- Crop Suggestion & Smart Advisory Section ----------
  function findMandiMatch(mandiKey) {
    if (!mandiKey) return null;
    const key = mandiKey.toLowerCase();
    return DATA.mandiRates.find((r) => r.crop.toLowerCase().includes(key)) || null;
  }

  function renderSuggestionPicker() {
    const pills = document.getElementById('sugCropPills');
    const sel = document.getElementById('sugCropSelect');
    if (!pills || !sel) return;
    const nowMonth = new Date().getMonth();
    const suggestions = DATA.cropSuggestions || {};

    pills.innerHTML = DATA.crops.map((c) => {
      const sug = suggestions[c.id];
      const isNow = sug && Array.isArray(sug.idealMonths) && sug.idealMonths.includes(nowMonth);
      const isActive = c.id === state.selectedSuggestionId;
      return `
        <button type="button" role="tab" aria-selected="${isActive}" class="sug-pill ${isActive ? 'active' : ''}" data-sug-crop="${c.id}">
          ${isNow ? '<span class="sug-pill-star" aria-label="Good to sow this month">★</span>' : ''}
          <span>${c.name.replace(' (Red)', '').replace('Pearl Millet (Bajra)', 'Bajra')}</span>
        </button>`;
    }).join('');

    sel.innerHTML = DATA.crops.map((c) => {
      const sug = suggestions[c.id];
      const isNow = sug && Array.isArray(sug.idealMonths) && sug.idealMonths.includes(nowMonth);
      return `<option value="${c.id}" ${c.id === state.selectedSuggestionId ? 'selected' : ''}>${isNow ? '★ ' : ''}${c.name} — ${c.localName}</option>`;
    }).join('');
  }

  function renderSuggestionDetail() {
    const container = document.getElementById('suggestionContent');
    if (!container) return;
    const crop = DATA.crops.find((c) => c.id === state.selectedSuggestionId) || DATA.crops[0];
    const sug = (DATA.cropSuggestions && DATA.cropSuggestions[crop.id]) || null;
    if (!sug) return;

    const statusBadge = document.getElementById('sugMandiStatus');
    if (statusBadge) {
      statusBadge.textContent = state.mandiSourceLabel;
      statusBadge.classList.toggle('live', state.mandiIsLive);
    }

    const nowMonth = new Date().getMonth();
    const monthName = (DATA.calendar[nowMonth] && DATA.calendar[nowMonth].month) || 'Now';
    const isBestNow = Array.isArray(sug.idealMonths) && sug.idealMonths.includes(nowMonth);
    const isSaved = state.savedCrops.includes(crop.id);

    // Live temperature comparison against Sangamner weather (Open-Meteo or fallback)
    const curTemp = state.latestWeather ? Math.round(state.latestWeather.temp) : DATA.weatherFallback.currentTemp;
    const tempSource = state.latestWeather ? 'Live Open-Meteo' : 'Indicative avg';
    let tempClass = 'ok';
    let tempVerdict = `✅ Current Sangamner temp (${curTemp}°C, ${tempSource}) is inside the ideal ${sug.tempMinC}°–${sug.tempMaxC}°C range for ${crop.name}.`;
    if (curTemp > sug.tempMaxC) {
      tempClass = 'warm';
      tempVerdict = `⚠️ Current Sangamner temp (${curTemp}°C, ${tempSource}) is above ${crop.name}'s ideal ${sug.tempMaxC}°C peak — apply morning drip & mulching to reduce heat stress.`;
    } else if (curTemp < sug.tempMinC) {
      tempClass = 'cool';
      tempVerdict = `❄️ Current Sangamner temp (${curTemp}°C, ${tempSource}) is below ${crop.name}'s ideal ${sug.tempMinC}°C — monitor dew/cold nights and avoid evening watering.`;
    }

    // Live mandi lookup
    const mandi = findMandiMatch(sug.mandiKey);
    let mandiSignalCls = 'flat';
    let mandiSignalText = '• Steady Market';
    if (mandi) {
      if (mandi.change > 0.5) {
        mandiSignalCls = 'up';
        mandiSignalText = `▲ +${mandi.change.toFixed(1)}% Rising — Good to Sell`;
      } else if (mandi.change < -0.5) {
        mandiSignalCls = 'down';
        mandiSignalText = `▼ ${mandi.change.toFixed(1)}% Soft — Hold/Grade if Storable`;
      } else {
        mandiSignalCls = 'flat';
        mandiSignalText = `• ${mandi.change >= 0 ? '+' : ''}${mandi.change.toFixed(1)}% Stable`;
      }
    }

    const mandiBlockHtml = mandi ? `
      <div class="sug-mandi-box">
        <div class="sug-mandi-price">
          <span>${state.mandiIsLive ? 'Live DB Modal Price' : 'Reference Modal Price'}</span>
          <strong>₹${Number(mandi.price).toLocaleString('en-IN')} <small style="font-size:0.86rem;font-weight:600;color:var(--ink-muted)">/ qtl</small></strong>
          <div class="sug-mandi-market">📍 ${mandi.market}</div>
        </div>
        <div class="sug-mandi-trend">
          ${makeSparkline(mandi.trend, mandi.change)}
          <span class="sug-signal ${mandiSignalCls}">${mandiSignalText}</span>
        </div>
      </div>` : `
      <div class="sug-mandi-box">
        <div class="sug-mandi-price">
          <span>Indicative Mill / FRP Rate</span>
          <strong>₹${Number(crop.marketPriceQ).toLocaleString('en-IN')} <small style="font-size:0.86rem;font-weight:600;color:var(--ink-muted)">/ qtl</small></strong>
          <div class="sug-mandi-market">${sug.marketPriceNote || 'Cooperative mill / contract pricing.'}</div>
        </div>
        <span class="sug-signal flat">• Mill FRP</span>
      </div>`;

    container.innerHTML = `
      <div class="sug-hero">
        <div class="sug-hero-media">
          <img src="${crop.image}" alt="${crop.name} field advisory" id="sugHeroImg" />
          <div class="sug-hero-badges">
            <span class="tag ${seasonTagClass(crop.season)}">${crop.season}</span>
            ${isBestNow ? `<span class="sug-now-badge">★ Ideal in ${monthName}</span>` : ''}
          </div>
        </div>
        <div class="sug-hero-body">
          <div class="sug-hero-top">
            <div>
              <h3>${crop.name}</h3>
              <div class="sug-hero-local">${crop.localName} • ${crop.shortDesc}</div>
            </div>
            <div class="sug-hero-actions">
              <button type="button" class="btn btn-primary btn-sm" id="sugPlanProfitBtn">Plan Profit →</button>
              <button type="button" class="btn btn-outline btn-sm" id="sugPrintBtn">🖨️ Print</button>
              <button type="button" class="btn btn-outline btn-sm" id="sugSaveCropBtn">${isSaved ? '★ Saved' : '☆ Save'}</button>
            </div>
          </div>

          <div class="sug-season-box">
            <strong>Best Season &amp; Sowing Window:</strong> ${sug.bestSeason}
          </div>

          <div class="sug-quick-specs">
            <div class="sug-spec">
              <span>When to Sow</span>
              <strong>${crop.sowingWindow}</strong>
            </div>
            <div class="sug-spec">
              <span>Crop Duration</span>
              <strong>${crop.durationDays}</strong>
            </div>
            <div class="sug-spec">
              <span>Ideal Temp</span>
              <strong>${sug.idealTempLabel}</strong>
            </div>
            <div class="sug-spec">
              <span>Soil &amp; Water</span>
              <strong>${crop.soil} • ${crop.waterNeed.split(' ')[0]}</strong>
            </div>
          </div>
        </div>
      </div>

      <div class="sug-grid">
        <article class="sug-card">
          <div class="sug-card-head">
            <div>
              <h4>🌱 How to Grow (Step-by-Step)</h4>
              <p>Spacing: ${crop.spacing} • Seed rate: ${crop.seedPerAcreKg} kg/acre</p>
            </div>
          </div>
          <ol class="sug-steps">
            ${sug.howToGrow.map((step, i) => `
              <li>
                <span class="sug-step-num">${i + 1}</span>
                <span>${step}</span>
              </li>`).join('')}
          </ol>
        </article>

        <article class="sug-card">
          <div class="sug-card-head">
            <div>
              <h4>🧪 Recommended Fertilizers &amp; Schedule</h4>
              <p>Baseline NPK: ${crop.npk}</p>
            </div>
            <a href="#fertilizers" class="btn btn-ghost btn-sm">Full NPK Guide →</a>
          </div>
          <div class="sug-fert-list">
            ${sug.fertilizerSchedule.map((row) => `
              <div class="sug-fert-row">
                <span class="sug-fert-stage">${row.stage}</span>
                <strong>${row.product}</strong>
                <span>${row.dose}</span>
              </div>`).join('')}
          </div>
        </article>

        <article class="sug-card">
          <div class="sug-card-head">
            <div>
              <h4>🌡️ How to Control Temperature &amp; Climate</h4>
              <p>Target range: ${sug.tempMinC}° – ${sug.tempMaxC}°C</p>
            </div>
          </div>
          <div class="sug-temp-status ${tempClass}">${tempVerdict}</div>
          <ul class="sug-tips-list">
            ${sug.tempControl.map((tip) => `<li>${tip}</li>`).join('')}
          </ul>
        </article>

        <article class="sug-card">
          <div class="sug-card-head">
            <div>
              <h4>📈 Current Market Conditions &amp; Live Mandi</h4>
              <p>${sug.demandTag}</p>
            </div>
            <span class="tag tag-perennial">APMC</span>
          </div>
          ${mandiBlockHtml}
          <p class="sug-market-insight">${sug.marketInsight}</p>
          <div class="sug-mandi-links">
            <button type="button" class="btn btn-primary btn-sm" id="sugInlineRefreshMandi">↻ Live Mandi Refresh</button>
            <a href="https://enam.gov.in/web/dashboard/trade-data" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">e-NAM Live Rates ↗</a>
            <a href="https://agmarknet.gov.in/" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Agmarknet ↗</a>
            <a href="#market" class="btn btn-ghost btn-sm">All Rates ↓</a>
          </div>
          <p class="sug-honest-note">“Live Mandi Refresh” syncs real-time rows from AgriVision’s Supabase <code>mandi_rates</code> table (updated by Admin). Always verify final auction prices on official e-NAM / Agmarknet portals before selling.</p>
        </article>
      </div>
    `;

    const sugImg = document.getElementById('sugHeroImg');
    if (sugImg) {
      sugImg.addEventListener('error', () => {
        sugImg.src = makeFallbackSvg(crop.name, crop.season);
      });
    }

    const planBtn = document.getElementById('sugPlanProfitBtn');
    if (planBtn) {
      planBtn.addEventListener('click', () => {
        document.getElementById('plannerCrop').value = crop.id;
        updatePlanner();
        document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
      });
    }

    const printSugBtn = document.getElementById('sugPrintBtn');
    if (printSugBtn) {
      printSugBtn.addEventListener('click', () => {
        window.print();
      });
    }

    const saveBtn = document.getElementById('sugSaveCropBtn');
    if (saveBtn) {
      saveBtn.addEventListener('click', () => {
        toggleSavedCrop(crop.id);
        renderSuggestionDetail();
      });
    }

    const inlineRefresh = document.getElementById('sugInlineRefreshMandi');
    if (inlineRefresh) {
      inlineRefresh.addEventListener('click', () => {
        if (window.AGRIVISION_FETCH_LIVE_MANDI) {
          window.AGRIVISION_FETCH_LIVE_MANDI();
        } else {
          renderMandi();
          renderSuggestionDetail();
          showToast('Showing local reference mandi rates (Supabase offline).');
        }
      });
    }
  }

  function selectSuggestionCrop(cropId, shouldScroll = false) {
    state.selectedSuggestionId = cropId;
    renderSuggestionPicker();
    renderSuggestionDetail();
    const content = document.getElementById('suggestionContent');
    if (content) {
      content.classList.remove('is-switching');
      void content.offsetWidth;
      content.classList.add('is-switching');
    }
    if (shouldScroll) {
      const sec = document.getElementById('suggestions');
      if (sec) sec.scrollIntoView({ behavior: 'smooth' });
    }
  }

  // ---------- Mandi Table + Inline SVG Sparklines ----------
  function makeSparkline(values, change) {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const pts = values.map((v, i) => {
      const x = (i / (values.length - 1)) * 74 + 2;
      const y = 20 - ((v - min) / span) * 16 + 2;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    }).join(' ');
    const stroke = change > 0 ? '#246A46' : change < 0 ? '#B33B2E' : '#6B7C70';
    return `<svg class="sparkline" viewBox="0 0 78 24" aria-hidden="true">
      <polyline fill="none" stroke="${stroke}" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" points="${pts}" />
    </svg>`;
  }

  function renderMandi() {
    const tbody = document.getElementById('mandiTableBody');
    if (!tbody) return;
    const rows = DATA.mandiRates.filter((r) => state.mandiFilter === 'All' || r.category === state.mandiFilter);
    tbody.innerHTML = rows.map((r) => {
      const cls = r.change > 0 ? 'trend-up' : r.change < 0 ? 'trend-down' : 'trend-flat';
      const arrow = r.change > 0 ? '▲' : r.change < 0 ? '▼' : '•';
      return `
        <tr>
          <td>
            <strong style="display:block">${r.crop}</strong>
            <span style="font-size:0.76rem;color:var(--ink-subtle)">${r.market}</span>
          </td>
          <td><strong>₹${r.price.toLocaleString('en-IN')}</strong></td>
          <td>${makeSparkline(r.trend, r.change)}</td>
          <td class="${cls}">${arrow} ${Math.abs(r.change).toFixed(1)}%</td>
        </tr>`;
    }).join('');
  }

  // ---------- Government Schemes ----------
  function renderSchemes() {
    const grid = document.getElementById('schemesGrid');
    if (!grid) return;
    const list = DATA.schemes.filter((s) => state.schemeFilter === 'all' || s.category.includes(state.schemeFilter));
    grid.innerHTML = list.map((s) => {
      const isSaved = state.savedSchemes.includes(s.id);
      return `
        <article class="scheme-card">
          <div class="scheme-top">
            <span class="tag ${s.scope === 'Maharashtra' ? 'tag-rabi' : 'tag-perennial'}">${s.scope}</span>
            <button type="button" class="bookmark-pill ${isSaved ? 'saved' : ''}" data-save-scheme="${s.id}">
              ${isSaved ? '★ Saved' : '☆ Save'}
            </button>
          </div>
          <h3>${s.name}</h3>
          <div class="scheme-benefit">${s.benefit}</div>
          <p>${s.summary}</p>
          <div class="scheme-docs"><strong>Documents:</strong> ${s.docs}</div>
          <div class="scheme-actions">
            <a href="${s.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">Official Portal ↗</a>
          </div>
        </article>`;
    }).join('');
  }

  // ---------- Symptom Checker & Support ----------
  const symptomLabels = {
    yellow: 'Yellowing Leaves (पिवळी पाने)',
    silver: 'Silvery Streaks / Curling Tips',
    spots: 'Dark / Brown / Purple Spots',
    curl: 'Leaf Curling / Stunted Growth',
    cracks: 'Fruit Cracking (फळ तडकणे)'
  };

  function populateSymptomSigns() {
    const crop = document.getElementById('symCrop').value;
    const signSel = document.getElementById('symSign');
    const signs = Object.keys(DATA.symptomChecker[crop] || {});
    signSel.innerHTML = signs.map((k) => `<option value="${k}">${symptomLabels[k] || k}</option>`).join('');
    renderDiagnosis();
  }

  function renderDiagnosis() {
    const crop = document.getElementById('symCrop').value;
    const sign = document.getElementById('symSign').value;
    const info = (DATA.symptomChecker[crop] && DATA.symptomChecker[crop][sign]) || null;
    const box = document.getElementById('diagnosisResult');
    if (!info) return;
    const badgeCls = info.severity.includes('High') ? 'background:var(--danger-bg);color:var(--danger)' : 'background:var(--warning-bg);color:var(--warning)';
    box.innerHTML = `
      <span class="tag" style="${badgeCls}">Severity: ${info.severity}</span>
      <h4>Possible Issue: ${info.issue}</h4>
      <strong style="font-size:0.82rem">Recommended Next Steps:</strong>
      <ul>${info.steps.map((st) => `<li>${st}</li>`).join('')}</ul>
    `;
  }

  function renderSupport() {
    const helplinesEl = document.getElementById('helplineList');
    helplinesEl.innerHTML = DATA.helplines.map((h) => `
      <div class="helpline-item">
        <div>
          <strong>${h.name}</strong>
          <span>${h.detail}</span>
        </div>
        <a href="tel:${h.phone.replace(/[^0-9]/g, '')}" class="call-badge">📞 ${h.phone}</a>
      </div>
    `).join('');

    const faqEl = document.getElementById('faqList');
    faqEl.innerHTML = DATA.faqs.map((f, i) => `
      <div class="accordion-item ${i === 0 ? 'open' : ''}">
        <button type="button" class="accordion-trigger" aria-expanded="${i === 0}">
          <span>${f.q}</span>
          <span class="plus" aria-hidden="true">+</span>
        </button>
        <div class="accordion-body">${f.a}</div>
      </div>
    `).join('');

    faqEl.querySelectorAll('.accordion-trigger').forEach((btn) => {
      btn.addEventListener('click', () => {
        const item = btn.parentElement;
        const isOpen = item.classList.toggle('open');
        btn.setAttribute('aria-expanded', isOpen);
      });
    });
  }

  // ---------- Saved Farm Plan (Bookmarks Drawer) ----------
  function updateSavedCount() {
    const total = state.savedCrops.length + state.savedSchemes.length;
    document.getElementById('savedCount').textContent = total;
  }

  function toggleSavedCrop(id) {
    if (state.savedCrops.includes(id)) {
      state.savedCrops = state.savedCrops.filter((x) => x !== id);
      showToast('Removed crop from My Farm Plan');
    } else {
      state.savedCrops.push(id);
      showToast('★ Saved crop to My Farm Plan');
    }
    saveArray(STORAGE_KEYS.savedCrops, state.savedCrops);
    updateSavedCount();
    renderCrops();
    renderSuggestionDetail();
  }

  function toggleSavedScheme(id) {
    if (state.savedSchemes.includes(id)) {
      state.savedSchemes = state.savedSchemes.filter((x) => x !== id);
      showToast('Removed scheme from My Farm Plan');
    } else {
      state.savedSchemes.push(id);
      showToast('★ Saved scheme to My Farm Plan');
    }
    saveArray(STORAGE_KEYS.savedSchemes, state.savedSchemes);
    updateSavedCount();
    renderSchemes();
  }

  function renderSavedDrawer() {
    const box = document.getElementById('savedDrawerContent');
    const savedCrops = DATA.crops.filter((c) => state.savedCrops.includes(c.id));
    const savedSchemes = DATA.schemes.filter((s) => state.savedSchemes.includes(s.id));

    if (!savedCrops.length && !savedSchemes.length) {
      box.innerHTML = `<p style="color:var(--ink-muted)">Your farm plan is empty right now. Tap the ☆ button on any crop guide or government scheme to bookmark it here for offline reference.</p>`;
      return;
    }

    box.innerHTML = `
      ${savedCrops.length ? `<div class="saved-group">
        <h4>Saved Crops (${savedCrops.length})</h4>
        ${savedCrops.map((c) => `
          <div class="saved-item">
            <div><strong>${c.name}</strong><span>${c.season} • ${c.sowingWindow.split('/')[0]}</span></div>
            <button type="button" class="btn btn-ghost btn-sm" data-remove-crop="${c.id}">Remove</button>
          </div>`).join('')}
      </div>` : ''}
      ${savedSchemes.length ? `<div class="saved-group">
        <h4>Saved Schemes (${savedSchemes.length})</h4>
        ${savedSchemes.map((s) => `
          <div class="saved-item">
            <div><strong>${s.name}</strong><span>${s.benefit}</span></div>
            <button type="button" class="btn btn-ghost btn-sm" data-remove-scheme="${s.id}">Remove</button>
          </div>`).join('')}
      </div>` : ''}
    `;
  }

  // ---------- Event Wiring ----------
  function bindEvents() {
    // Sticky header shadow, scroll progress hairline, back-to-top & ScrollSpy
    const progressEl = document.getElementById('scrollProgress');
    const backToTopBtn = document.getElementById('backToTopBtn');
    const spySections = ['crops', 'suggestions', 'fertilizers', 'planner', 'calendar', 'market', 'schemes', 'support'];
    const updateScrollUI = () => {
      const sy = window.scrollY;
      document.getElementById('siteHeader').classList.toggle('scrolled', sy > 12);
      if (progressEl) {
        const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
        progressEl.style.transform = `scaleX(${Math.min(1, Math.max(0, sy / maxScroll)).toFixed(4)})`;
      }
      if (backToTopBtn) {
        backToTopBtn.classList.toggle('show', sy > 520);
      }
      let currentId = '';
      for (const id of spySections) {
        const sec = document.getElementById(id);
        if (sec && sec.getBoundingClientRect().top <= 160) {
          currentId = id;
        }
      }
      document.querySelectorAll('.nav-links a').forEach((a) => {
        a.classList.toggle('active', currentId && a.getAttribute('href') === `#${currentId}`);
      });
      document.querySelectorAll('.mobile-bottom-nav a').forEach((a) => {
        a.classList.toggle('active', currentId && a.dataset.bnav === currentId);
      });
    };
    window.addEventListener('scroll', updateScrollUI, { passive: true });
    updateScrollUI();

    if (backToTopBtn) {
      backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }

    // Hero Quick Search & Popular Crop Chips
    const heroInput = document.getElementById('heroQuickSearch');
    const heroResults = document.getElementById('heroSearchResults');
    const renderHeroResults = (raw) => {
      if (!heroResults) return;
      const q = (raw || '').trim().toLowerCase();
      if (!q) {
        heroResults.classList.remove('open');
        heroResults.innerHTML = '';
        return;
      }
      const matches = DATA.crops.filter((c) =>
        c.name.toLowerCase().includes(q) ||
        c.localName.toLowerCase().includes(q) ||
        c.season.toLowerCase().includes(q)
      );
      if (!matches.length) {
        heroResults.innerHTML = `<div class="hsr-item"><div><strong>No matching crop</strong><span>Try Onion, Wheat, Tomato, Grapes, Bajra...</span></div></div>`;
      } else {
        heroResults.innerHTML = matches.map((c) => `
          <button type="button" class="hsr-item" data-jump-crop="${c.id}">
            <div>
              <strong>${c.name}</strong>
              <span style="display:block">${c.localName} • ${c.season}</span>
            </div>
            <span class="cmd-item-badge">Open Advisory →</span>
          </button>`).join('');
      }
      heroResults.classList.add('open');
    };
    if (heroInput && heroResults) {
      heroInput.addEventListener('input', (e) => renderHeroResults(e.target.value));
      heroInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
          const first = heroResults.querySelector('[data-jump-crop]');
          if (first) {
            e.preventDefault();
            selectSuggestionCrop(first.dataset.jumpCrop, true);
            heroResults.classList.remove('open');
            heroInput.value = '';
          }
        } else if (e.key === 'Escape') {
          heroResults.classList.remove('open');
        }
      });
      heroResults.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-jump-crop]');
        if (!btn) return;
        selectSuggestionCrop(btn.dataset.jumpCrop, true);
        heroResults.classList.remove('open');
        heroInput.value = '';
      });
      document.addEventListener('click', (e) => {
        if (!e.target.closest('.hero-search-wrap')) heroResults.classList.remove('open');
      });
    }
    document.querySelectorAll('[data-hero-crop]').forEach((btn) => {
      btn.addEventListener('click', () => selectSuggestionCrop(btn.dataset.heroCrop, true));
    });

    // Profit Planner: Copy WhatsApp-ready estimate & jump to advisory
    const copyPlanBtn = document.getElementById('copyPlanBtn');
    if (copyPlanBtn) {
      copyPlanBtn.addEventListener('click', async () => {
        const crop = DATA.crops.find((c) => c.id === document.getElementById('plannerCrop').value) || DATA.crops[0];
        const area = document.getElementById('plannerArea').value;
        const unit = document.getElementById('plannerUnit').value;
        const soil = document.getElementById('plannerSoil').selectedOptions[0].text;
        const irrig = document.getElementById('plannerIrrigation').selectedOptions[0].text;
        const summary = [
          `AgriVision Profit Estimate — ${crop.name}`,
          `Plot: ${area} ${unit} | ${soil}`,
          `Irrigation: ${irrig}`,
          `Expected Yield: ${document.getElementById('outYield').textContent}`,
          `Seed Needed: ${document.getElementById('outSeed').textContent}`,
          `Input Cost: ${document.getElementById('outCost').textContent}`,
          `Gross Revenue: ${document.getElementById('outRevenue').textContent}`,
          `Projected Net Profit: ${document.getElementById('outProfit').textContent} (${document.getElementById('outRoi').textContent})`,
          `(Indicative estimate from AgriVision — verify local APMC rates before selling.)`
        ].join('\n');
        try {
          await navigator.clipboard.writeText(summary);
          showToast('✅ Profit estimate copied to clipboard!');
        } catch {
          showToast('Copy blocked — please select and copy from screen.');
        }
      });
    }
    const plannerSugBtn = document.getElementById('plannerSuggestBtn');
    if (plannerSugBtn) {
      plannerSugBtn.addEventListener('click', () => {
        selectSuggestionCrop(document.getElementById('plannerCrop').value, true);
      });
    }

    // Quick Finder Command Palette (Ctrl+K / Cmd+K)
    const cmdBackdrop = document.getElementById('cmdModalBackdrop');
    const cmdInput = document.getElementById('cmdInput');
    const cmdResults = document.getElementById('cmdResults');
    const cmdSections = [
      { label: 'Crop Guides', desc: 'Filter all 9 regional crops', href: '#crops' },
      { label: 'Crop Suggestion & Growing Guide', desc: 'How to grow, sowing, fertilizers, temp & live mandi', href: '#suggestions' },
      { label: 'Fertilizer & Manure Guide', desc: 'NPK doses, organic inputs & prices', href: '#fertilizers' },
      { label: 'Profit Estimator', desc: 'Calculate seed, input cost & net profit', href: '#planner' },
      { label: '12-Month Farming Calendar', desc: 'Season-by-season monthly farm tasks', href: '#calendar' },
      { label: 'Weather & Mandi Rates', desc: 'Live Open-Meteo & APMC sparklines', href: '#market' },
      { label: 'Government Schemes', desc: 'PM-KISAN, PMFBY, MahaDBT & subsidies', href: '#schemes' },
      { label: 'Support & Symptom Checker', desc: 'Diagnose issues & toll-free helplines', href: '#support' }
    ];
    const renderCmdResults = (raw) => {
      if (!cmdResults) return;
      const q = (raw || '').trim().toLowerCase();
      const crops = DATA.crops.filter((c) => !q || c.name.toLowerCase().includes(q) || c.localName.toLowerCase().includes(q) || c.season.toLowerCase().includes(q));
      const secs = cmdSections.filter((s) => !q || s.label.toLowerCase().includes(q) || s.desc.toLowerCase().includes(q));
      const schemes = DATA.schemes.filter((s) => !q || s.name.toLowerCase().includes(q) || s.benefit.toLowerCase().includes(q));
      let html = '';
      if (crops.length) {
        html += `<div class="cmd-group-label">Crop Advisories</div>` + crops.slice(0, 6).map((c) => `
          <button type="button" class="cmd-item" data-cmd-crop="${c.id}">
            <div><strong>${c.name}</strong><small>${c.localName} • ${c.sowingWindow.split('/')[0].trim()}</small></div>
            <span class="cmd-item-badge">${c.season}</span>
          </button>`).join('');
      }
      if (secs.length) {
        html += `<div class="cmd-group-label">Portal Sections</div>` + secs.map((s) => `
          <button type="button" class="cmd-item" data-cmd-href="${s.href}">
            <div><strong>${s.label}</strong><small>${s.desc}</small></div>
            <span class="cmd-item-badge">Jump →</span>
          </button>`).join('');
      }
      if (schemes.length) {
        html += `<div class="cmd-group-label">Govt Schemes</div>` + schemes.slice(0, 4).map((s) => `
          <button type="button" class="cmd-item" data-cmd-href="#schemes">
            <div><strong>${s.name}</strong><small>${s.benefit}</small></div>
            <span class="cmd-item-badge">${s.scope}</span>
          </button>`).join('');
      }
      const safeRaw = raw.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      cmdResults.innerHTML = html || `<div class="cmd-group-label">No results found for “${safeRaw}”.</div>`;
    };
    const openCmd = () => {
      if (!cmdBackdrop) return;
      cmdBackdrop.classList.add('open');
      document.body.classList.add('modal-open');
      renderCmdResults('');
      if (cmdInput) {
        cmdInput.value = '';
        setTimeout(() => cmdInput.focus(), 40);
      }
    };
    const closeCmd = () => {
      if (!cmdBackdrop) return;
      cmdBackdrop.classList.remove('open');
      document.body.classList.remove('modal-open');
    };
    const openCmdBtn = document.getElementById('openCmdBtn');
    const closeCmdBtn = document.getElementById('closeCmdBtn');
    if (openCmdBtn) openCmdBtn.addEventListener('click', openCmd);
    if (closeCmdBtn) closeCmdBtn.addEventListener('click', closeCmd);
    if (cmdBackdrop) {
      cmdBackdrop.addEventListener('click', (e) => {
        if (e.target === cmdBackdrop) closeCmd();
      });
    }
    if (cmdInput) {
      cmdInput.addEventListener('input', (e) => renderCmdResults(e.target.value));
    }
    if (cmdResults) {
      cmdResults.addEventListener('click', (e) => {
        const cropBtn = e.target.closest('[data-cmd-crop]');
        if (cropBtn) {
          closeCmd();
          selectSuggestionCrop(cropBtn.dataset.cmdCrop, true);
          return;
        }
        const hrefBtn = e.target.closest('[data-cmd-href]');
        if (hrefBtn) {
          closeCmd();
          const target = document.querySelector(hrefBtn.dataset.cmdHref);
          if (target) target.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (cmdBackdrop && cmdBackdrop.classList.contains('open')) closeCmd();
        else openCmd();
      } else if (e.key === 'Escape' && cmdBackdrop && cmdBackdrop.classList.contains('open')) {
        closeCmd();
      }
    });

    // Theme & Language toggles
    document.getElementById('themeToggle').addEventListener('click', () => {
      applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    });
    document.getElementById('langToggle').addEventListener('click', () => {
      applyLanguage(state.lang === 'en' ? 'mr' : 'en');
    });

    // Mobile nav toggle
    const menuBtn = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    menuBtn.addEventListener('click', () => {
      const open = mobileNav.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open);
      document.getElementById('menuIcon').textContent = open ? '✕' : '☰';
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', false);
        document.getElementById('menuIcon').textContent = '☰';
      });
    });

    // Crop season chips & search
    document.getElementById('seasonFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      document.querySelectorAll('#seasonFilters .chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      state.seasonFilter = btn.dataset.season;
      renderCrops();
    });
    document.getElementById('cropSearch').addEventListener('input', (e) => {
      state.cropQuery = e.target.value;
      renderCrops();
    });

    // Delegated clicks inside Crop Grid
    document.getElementById('cropGrid').addEventListener('click', (e) => {
      const openBtn = e.target.closest('[data-open-crop]');
      if (openBtn) return openCropModal(openBtn.dataset.openCrop);
      const saveBtn = e.target.closest('[data-save-crop]');
      if (saveBtn) return toggleSavedCrop(saveBtn.dataset.saveCrop);
      const planBtn = e.target.closest('[data-plan-crop]');
      if (planBtn) {
        document.getElementById('plannerCrop').value = planBtn.dataset.planCrop;
        updatePlanner();
        document.getElementById('planner').scrollIntoView({ behavior: 'smooth' });
      }
    });

    // Modal close
    document.getElementById('closeCropModal').addEventListener('click', closeModal);
    document.getElementById('cropModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'cropModalBackdrop') closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeModal();
        document.getElementById('savedDrawerBackdrop').classList.remove('open');
      }
    });

    // Calendar month selection
    document.getElementById('calendarMonths').addEventListener('click', (e) => {
      const btn = e.target.closest('.month-pill');
      if (!btn) return;
      state.selectedMonthIdx = Number(btn.dataset.monthIdx);
      renderCalendar();
    });

    // Weather refresh
    document.getElementById('heroRefreshWeather').addEventListener('click', fetchLiveWeather);
    document.getElementById('marketRefreshWeather').addEventListener('click', fetchLiveWeather);

    // Suggestion section crop picker & live action buttons
    const sugPills = document.getElementById('sugCropPills');
    if (sugPills) {
      sugPills.addEventListener('click', (e) => {
        const btn = e.target.closest('[data-sug-crop]');
        if (!btn) return;
        selectSuggestionCrop(btn.dataset.sugCrop, false);
      });
    }
    const sugSelect = document.getElementById('sugCropSelect');
    if (sugSelect) {
      sugSelect.addEventListener('change', (e) => {
        selectSuggestionCrop(e.target.value, false);
      });
    }
    const sugWeatherBtn = document.getElementById('sugLiveWeatherBtn');
    if (sugWeatherBtn) {
      sugWeatherBtn.addEventListener('click', fetchLiveWeather);
    }
    const sugMandiBtn = document.getElementById('sugLiveMandiBtn');
    if (sugMandiBtn) {
      sugMandiBtn.addEventListener('click', () => {
        if (window.AGRIVISION_FETCH_LIVE_MANDI) {
          window.AGRIVISION_FETCH_LIVE_MANDI();
        } else {
          renderMandi();
          renderSuggestionDetail();
          showToast('Showing local reference mandi rates (Supabase offline).');
        }
      });
    }

    // Mandi filter chips
    document.getElementById('mandiFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      document.querySelectorAll('#mandiFilters .chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      state.mandiFilter = btn.dataset.cat;
      renderMandi();
    });

    // Schemes filter & save
    document.getElementById('schemeFilters').addEventListener('click', (e) => {
      const btn = e.target.closest('.chip');
      if (!btn) return;
      document.querySelectorAll('#schemeFilters .chip').forEach((c) => c.classList.remove('active'));
      btn.classList.add('active');
      state.schemeFilter = btn.dataset.eligibility;
      renderSchemes();
    });
    document.getElementById('schemesGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-save-scheme]');
      if (btn) toggleSavedScheme(btn.dataset.saveScheme);
    });

    // Symptom Checker
    document.getElementById('symCrop').addEventListener('change', populateSymptomSigns);
    document.getElementById('symSign').addEventListener('change', renderDiagnosis);

    // Ask Query Form (localStorage only)
    document.getElementById('queryForm').addEventListener('submit', (e) => {
      e.preventDefault();
      const entry = {
        name: document.getElementById('qName').value.trim(),
        village: document.getElementById('qVillage').value.trim(),
        topic: document.getElementById('qTopic').value.trim(),
        details: document.getElementById('qDetails').value.trim(),
        savedAt: new Date().toLocaleString('en-IN')
      };
      const existing = loadArray(STORAGE_KEYS.queries);
      existing.unshift(entry);
      saveArray(STORAGE_KEYS.queries, existing);
      const toast = document.getElementById('queryToast');
      toast.textContent = `✅ Saved locally! Query #${existing.length} logged for "${entry.topic}" (${entry.village}).`;
      toast.classList.add('show');
      e.target.reset();
    });

    // Saved Farm Plan Drawer
    document.getElementById('openSavedBtn').addEventListener('click', () => {
      renderSavedDrawer();
      document.getElementById('savedDrawerBackdrop').classList.add('open');
    });
    document.getElementById('closeSavedDrawer').addEventListener('click', () => {
      document.getElementById('savedDrawerBackdrop').classList.remove('open');
    });
    document.getElementById('savedDrawerBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'savedDrawerBackdrop') e.target.classList.remove('open');
    });
    document.getElementById('savedDrawerContent').addEventListener('click', (e) => {
      const rmCrop = e.target.closest('[data-remove-crop]');
      if (rmCrop) {
        toggleSavedCrop(rmCrop.dataset.removeCrop);
        renderSavedDrawer();
      }
      const rmScheme = e.target.closest('[data-remove-scheme]');
      if (rmScheme) {
        toggleSavedScheme(rmScheme.dataset.removeScheme);
        renderSavedDrawer();
      }
    });
    document.getElementById('printPlanBtn').addEventListener('click', () => window.print());
    document.getElementById('clearSavedBtn').addEventListener('click', () => {
      state.savedCrops = [];
      state.savedSchemes = [];
      saveArray(STORAGE_KEYS.savedCrops, []);
      saveArray(STORAGE_KEYS.savedSchemes, []);
      updateSavedCount();
      renderCrops();
      renderSchemes();
      renderSavedDrawer();
      showToast('Cleared saved farm plan.');
    });

    // Scroll reveal animations (immediately reveal elements already inside/near viewport)
    const revealEls = document.querySelectorAll('.reveal');
    const revealInView = () => {
      revealEls.forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight + 160) {
          el.classList.add('visible');
        }
      });
    };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.05 });
    revealEls.forEach((el) => observer.observe(el));
    revealInView();
    requestAnimationFrame(revealInView);
    window.addEventListener('hashchange', () => setTimeout(revealInView, 80));
    window.addEventListener('scroll', revealInView, { passive: true });

    // Hero fallback safety
    const heroImg = document.getElementById('heroImg');
    if (heroImg) {
      heroImg.addEventListener('error', () => {
        heroImg.style.display = 'none';
      });
    }
  }

  // ---------- Progressive Web App (Install Prompt + Offline SW) ----------
  let deferredInstallPrompt = null;
  function initPWA() {
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
    const installBtn = document.getElementById('installAppBtn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstallPrompt = e;
      if (installBtn) installBtn.style.display = 'inline-flex';
    });
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredInstallPrompt) return;
        deferredInstallPrompt.prompt();
        const choice = await deferredInstallPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          showToast('📲 Installing AgriVision App...');
          installBtn.style.display = 'none';
        }
        deferredInstallPrompt = null;
      });
    }
    window.addEventListener('appinstalled', () => {
      if (installBtn) installBtn.style.display = 'none';
      showToast('✅ AgriVision App installed!');
    });
  }

  // ---------- Initialize Portal ----------
  function init() {
    window.AGRIVISION_REFRESH_MANDI = renderMandi;
    window.AGRIVISION_REFRESH_SUGGESTIONS = (meta) => {
      if (meta && typeof meta.label === 'string') state.mandiSourceLabel = meta.label;
      if (meta && typeof meta.isLive === 'boolean') state.mandiIsLive = meta.isLive;
      renderSuggestionPicker();
      renderSuggestionDetail();
    };
    window.AGRIVISION_TOAST = showToast;
    applyTheme(state.theme);
    renderCrops();
    renderSuggestionPicker();
    renderSuggestionDetail();
    initPlanner();
    renderCalendar();
    renderWeatherUI(DATA.weatherFallback);
    renderMandi();
    renderSchemes();
    populateSymptomSigns();
    renderSupport();
    updateSavedCount();
    applyLanguage(state.lang);
    bindEvents();
    initPWA();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
