/* ==========================================================================
   AgriVision — Supabase Cloud Integration, Fertilizers, Climate Zones,
   Farmer Auth/Portal & Admin Management Dashboard
   Security: Uses ONLY sb_publishable_* key; all write authorization is
   enforced server-side by Postgres Row Level Security (RLS).
   ========================================================================== */

(() => {
  const sb = window.supabaseClient;
  const DATA = window.AGRIVISION_DATA;

  const cloud = {
    connected: false,
    user: null,
    profile: null,
    authTab: 'farmer-in',
    fertFilter: 'All',
    fertQuery: '',
    adminTab: 'queries',
    fertilizers: [...(DATA.fertilizers || [])],
    climateZones: [...(DATA.climateZones || [])],
    mandiRows: []
  };

  // ---------- Helpers ----------
  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showAuthAlert(msg, type = 'error') {
    const el = document.getElementById('authAlert');
    if (!el) return;
    el.textContent = msg;
    el.className = `auth-alert show ${type}`;
  }

  function clearAuthAlert() {
    const el = document.getElementById('authAlert');
    if (el) el.className = 'auth-alert';
  }

  function setStatusPill(online, label) {
    const pill = document.getElementById('dbStatusPill');
    if (!pill) return;
    pill.textContent = label || (online ? '● Supabase Live' : '● Local Fallback');
    pill.classList.toggle('offline', !online);
  }

  function updateAuthHeaderUI() {
    const btn = document.getElementById('authHeaderBtn');
    const mobileBtn = document.getElementById('mobileAuthBtn');
    if (!cloud.user) {
      btn.textContent = 'Login';
      btn.classList.remove('admin');
      if (mobileBtn) mobileBtn.textContent = 'Farmer / Admin Login';
      return;
    }
    const isAdmin = cloud.profile && cloud.profile.role === 'admin';
    const shortName = ((cloud.profile && cloud.profile.full_name) || cloud.user.email || 'Account').split(' ')[0];
    btn.textContent = isAdmin ? `🛡️ Admin` : `👤 ${shortName}`;
    btn.classList.toggle('admin', isAdmin);
    if (mobileBtn) mobileBtn.textContent = isAdmin ? 'Open Admin Dashboard' : `My Farm Account (${shortName})`;
  }

  // ---------- Fertilizers & Climate Renderers ----------
  function renderFertilizers() {
    const grid = document.getElementById('fertGrid');
    if (!grid) return;
    const q = cloud.fertQuery.trim().toLowerCase();
    const list = cloud.fertilizers.filter((f) => {
      const catOk = cloud.fertFilter === 'All' || f.category === cloud.fertFilter;
      const qOk =
        !q ||
        f.name.toLowerCase().includes(q) ||
        f.localName.toLowerCase().includes(q) ||
        f.category.toLowerCase().includes(q) ||
        f.bestCrops.toLowerCase().includes(q);
      return catOk && qOk;
    });

    if (!list.length) {
      grid.innerHTML = `<div class="empty-state"><strong>No fertilizers match your filter.</strong></div>`;
      return;
    }

    grid.innerHTML = list.map((f) => `
      <article class="fert-card">
        <div class="fert-top">
          <span class="tag tag-perennial">${esc(f.category)}</span>
          <span class="npk-badge">${esc(f.npkRatio)}</span>
        </div>
        <h3>${esc(f.name)}</h3>
        <div class="fert-local">${esc(f.localName)}</div>
        <div class="fert-meta">
          <div><strong>Dose:</strong> ${esc(f.dosePerAcre)}</div>
          <div><strong>Best for:</strong> ${esc(f.bestCrops)}</div>
          <div><strong>Timing:</strong> ${esc(f.applicationTiming)}</div>
        </div>
        <div class="fert-tip">💡 ${esc(f.safetyTip)}</div>
        <div class="fert-price">
          <span>Indicative Price</span>
          <span>₹${Number(f.approxPriceBag).toLocaleString('en-IN')} / unit</span>
        </div>
      </article>
    `).join('');
  }

  function renderClimateZones() {
    const grid = document.getElementById('climateGrid');
    if (!grid) return;
    grid.innerHTML = cloud.climateZones.map((z) => `
      <article class="climate-card">
        <span class="tag tag-zaid" style="align-self:flex-start">${esc(z.season)}</span>
        <h4>${esc(z.region)}</h4>
        <div class="climate-metrics">
          <div><span>Temp</span><strong>${esc(z.avgTempC)}</strong></div>
          <div><span>Rainfall</span><strong>${esc(z.rainfallMm)}</strong></div>
          <div><span>Humidity</span><strong>${esc(z.humidityRange)}</strong></div>
        </div>
        <p><strong>Soils:</strong> ${esc(z.soilType)}</p>
        <p><strong>Best Crops:</strong> ${esc(z.bestCrops)}</p>
        <p style="font-size:0.78rem;color:var(--primary)">${esc(z.advisory)}</p>
      </article>
    `).join('');
  }

  // ---------- Load Live Catalog from Supabase ----------
  async function loadCatalogFromSupabase() {
    if (!sb) {
      setStatusPill(false);
      return;
    }
    try {
      const [fertRes, climRes, mandiRes, cropRes] = await Promise.all([
        sb.from('fertilizers').select('*').order('name'),
        sb.from('climate_zones').select('*'),
        sb.from('mandi_rates').select('*').order('id'),
        sb.from('crops').select('*').order('name')
      ]);

      if (!fertRes.error && fertRes.data && fertRes.data.length) {
        cloud.fertilizers = fertRes.data.map((r) => ({
          id: r.id,
          name: r.name,
          localName: r.local_name,
          category: r.category,
          npkRatio: r.npk_ratio,
          dosePerAcre: r.dose_per_acre,
          bestCrops: r.best_crops,
          applicationTiming: r.application_timing,
          approxPriceBag: r.approx_price_bag,
          safetyTip: r.safety_tip
        }));
      }

      if (!climRes.error && climRes.data && climRes.data.length) {
        cloud.climateZones = climRes.data.map((r) => ({
          id: r.id,
          region: r.region,
          season: r.season,
          avgTempC: r.avg_temp_c,
          rainfallMm: r.rainfall_mm,
          humidityRange: r.humidity_range,
          soilType: r.soil_type,
          bestCrops: r.best_crops,
          advisory: r.advisory
        }));
      }

      if (!mandiRes.error && mandiRes.data && mandiRes.data.length) {
        cloud.mandiRows = mandiRes.data;
        DATA.mandiRates = mandiRes.data.map((r) => ({
          id: r.id,
          crop: r.crop_name,
          market: r.market,
          category: r.category,
          price: r.modal_price,
          change: Number(r.change_pct),
          trend: Array.isArray(r.trend) && r.trend.length >= 2 ? r.trend : [r.modal_price, r.modal_price]
        }));
        if (window.AGRIVISION_REFRESH_MANDI) window.AGRIVISION_REFRESH_MANDI();
        const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
        if (window.AGRIVISION_REFRESH_SUGGESTIONS) {
          window.AGRIVISION_REFRESH_SUGGESTIONS({ isLive: true, label: `● Live Supabase · ${timeStr}` });
        }
      }

      if (!cropRes.error && cropRes.data && cropRes.data.length) {
        cloud.connected = true;
        setStatusPill(true, '● Supabase Live');
      } else {
        setStatusPill(false, '● Local Fallback');
      }

      renderFertilizers();
      renderClimateZones();
    } catch (err) {
      console.warn('AgriVision: Cloud catalog fetch fell back to local data.', err);
      setStatusPill(false);
    }
  }

  // ---------- Auth Session Management ----------
  async function refreshUserProfile() {
    if (!sb || !cloud.user) {
      cloud.profile = null;
      updateAuthHeaderUI();
      return;
    }
    const { data, error } = await sb
      .from('profiles')
      .select('id, full_name, village, phone, role')
      .eq('id', cloud.user.id)
      .single();
    if (!error && data) cloud.profile = data;
    updateAuthHeaderUI();
  }

  function openAuthModal(defaultTab = 'farmer-in') {
    if (cloud.user) {
      openDashboardModal();
      return;
    }
    switchAuthTab(defaultTab);
    clearAuthAlert();
    document.getElementById('authModalBackdrop').classList.add('open');
    document.body.classList.add('modal-open');
  }

  function closeAuthModal() {
    document.getElementById('authModalBackdrop').classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  function switchAuthTab(tab) {
    cloud.authTab = tab;
    document.querySelectorAll('[data-auth-tab]').forEach((b) => {
      b.classList.toggle('active', b.dataset.authTab === tab);
    });
    const loginForm = document.getElementById('authLoginForm');
    const signupForm = document.getElementById('authSignupForm');
    const btn = document.getElementById('loginSubmitBtn');
    clearAuthAlert();
    if (tab === 'farmer-up') {
      loginForm.style.display = 'none';
      signupForm.style.display = 'block';
    } else {
      loginForm.style.display = 'block';
      signupForm.style.display = 'none';
      btn.textContent = tab === 'admin-in' ? 'Sign In as Admin' : 'Sign In as Farmer';
    }
  }

  // ---------- Role-Aware Dashboard Modal ----------
  async function openDashboardModal() {
    if (!cloud.user) return openAuthModal();
    await refreshUserProfile();
    const isAdmin = cloud.profile && cloud.profile.role === 'admin';
    const box = document.getElementById('dashboardContent');
    document.getElementById('dashboardModalBackdrop').classList.add('open');
    document.body.classList.add('modal-open');

    if (isAdmin) {
      await renderAdminDashboard(box);
    } else {
      await renderFarmerDashboard(box);
    }
  }

  function closeDashboardModal() {
    document.getElementById('dashboardModalBackdrop').classList.remove('open');
    document.body.classList.remove('modal-open');
  }

  async function renderFarmerDashboard(box) {
    const p = cloud.profile || {};
    const { data: queries } = await sb
      .from('farmer_queries')
      .select('id, topic, village, details, status, admin_reply, created_at')
      .eq('user_id', cloud.user.id)
      .order('created_at', { ascending: false });

    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:20px">
        <div>
          <span class="tag tag-kharif">Farmer Account</span>
          <h3 style="font-family:var(--font-display);font-size:1.75rem;margin:6px 0 2px">${esc(p.full_name || cloud.user.email)}</h3>
          <p style="margin:0;color:var(--ink-subtle);font-size:0.86rem">${esc(cloud.user.email)} • ${esc(p.village || 'Sangamner Region')}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="logoutBtn">Sign Out</button>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px">
        <div class="panel-card" style="padding:18px">
          <h4 style="margin:0 0 12px;font-size:1rem">My Profile</h4>
          <form id="profileUpdateForm">
            <div class="auth-alert" id="profileAlert" role="status" aria-live="polite"></div>
            <div class="field"><label>Full Name</label><input type="text" id="profName" value="${esc(p.full_name || '')}" required /></div>
            <div class="field"><label>Village / Taluka</label><input type="text" id="profVillage" value="${esc(p.village || '')}" /></div>
            <div class="field"><label>Phone (optional)</label><input type="tel" id="profPhone" value="${esc(p.phone || '')}" placeholder="10-digit mobile" /></div>
            <button type="submit" class="btn btn-primary btn-sm" id="saveProfileBtn">Save Profile</button>
          </form>
        </div>

        <div class="panel-card" style="padding:18px">
          <h4 style="margin:0 0 12px;font-size:1rem">My Questions &amp; Expert Replies (${(queries || []).length})</h4>
          <div style="max-height:300px;overflow-y:auto">
            ${(queries && queries.length)
              ? queries.map((q) => `
                <div class="query-card">
                  <div class="query-head">
                    <strong>${esc(q.topic)}</strong>
                    <span class="tag ${q.status === 'answered' ? 'tag-kharif' : 'tag-rabi'}">${esc(q.status)}</span>
                  </div>
                  <p style="margin:0;font-size:0.84rem;color:var(--ink-muted)">${esc(q.details)}</p>
                  ${q.admin_reply ? `<div class="query-reply-box"><strong>Expert Reply:</strong> ${esc(q.admin_reply)}</div>` : `<div style="font-size:0.76rem;color:var(--ink-subtle);margin-top:6px">Awaiting reply from AgriVision Admin.</div>`}
                </div>`).join('')
              : `<p style="color:var(--ink-muted);font-size:0.86rem">You haven't submitted any questions yet. Use the "Ask AgriVision Expert" form in the Support section while signed in to track replies here.</p>`
            }
          </div>
        </div>
      </div>
    `;

    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    document.getElementById('profileUpdateForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const btn = document.getElementById('saveProfileBtn');
      const alertBox = document.getElementById('profileAlert');
      const newName = document.getElementById('profName').value.trim();
      const newVillage = document.getElementById('profVillage').value.trim();
      const newPhone = document.getElementById('profPhone').value.trim();

      btn.disabled = true;
      btn.textContent = 'Saving...';
      alertBox.className = 'auth-alert';

      const { error } = await sb.from('profiles').update({
        full_name: newName,
        village: newVillage,
        phone: newPhone
      }).eq('id', cloud.user.id);

      btn.disabled = false;
      if (error) {
        btn.textContent = 'Save Profile';
        alertBox.textContent = 'Could not update profile: ' + error.message;
        alertBox.className = 'auth-alert show error';
        return;
      }

      await refreshUserProfile();
      await renderFarmerDashboard(box);
      const freshAlert = document.getElementById('profileAlert');
      if (freshAlert) {
        freshAlert.textContent = '✅ Profile saved successfully!';
        freshAlert.className = 'auth-alert show success';
      }
      const freshBtn = document.getElementById('saveProfileBtn');
      if (freshBtn) {
        freshBtn.textContent = '✓ Saved';
        setTimeout(() => { if (document.getElementById('saveProfileBtn')) document.getElementById('saveProfileBtn').textContent = 'Save Profile'; }, 2400);
      }
      if (window.AGRIVISION_TOAST) window.AGRIVISION_TOAST('✅ Profile saved successfully!');
    });
  }

  async function renderAdminDashboard(box) {
    box.innerHTML = `
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap;margin-bottom:18px">
        <div>
          <span class="tag tag-rabi">🛡️ Administrator</span>
          <h3 style="font-family:var(--font-display);font-size:1.75rem;margin:6px 0 2px">AgriVision Admin Panel</h3>
          <p style="margin:0;color:var(--ink-subtle);font-size:0.86rem">Live Supabase management • ${esc(cloud.user.email)}</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="logoutBtn">Sign Out</button>
      </div>

      <div class="tab-bar">
        <button type="button" class="tab-btn ${cloud.adminTab === 'queries' ? 'active' : ''}" data-admin-tab="queries">Farmer Queries</button>
        <button type="button" class="tab-btn ${cloud.adminTab === 'mandi' ? 'active' : ''}" data-admin-tab="mandi">Mandi Rates</button>
        <button type="button" class="tab-btn ${cloud.adminTab === 'fert' ? 'active' : ''}" data-admin-tab="fert">Add Fertilizer</button>
      </div>
      <div id="adminTabBody">Loading...</div>
    `;

    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    box.querySelectorAll('[data-admin-tab]').forEach((b) => {
      b.addEventListener('click', () => {
        cloud.adminTab = b.dataset.adminTab;
        renderAdminDashboard(box);
      });
    });

    const body = document.getElementById('adminTabBody');
    if (cloud.adminTab === 'queries') {
      const { data: queries, error } = await sb.from('farmer_queries').select('*').order('created_at', { ascending: false });
      if (error) {
        body.innerHTML = `<p style="color:var(--danger)">Error: ${esc(error.message)}</p>`;
        return;
      }
      body.innerHTML = (queries && queries.length) ? queries.map((q) => `
        <div class="query-card" data-qid="${q.id}">
          <div class="query-head">
            <div><strong>${esc(q.topic)}</strong> <span style="font-size:0.78rem;color:var(--ink-subtle)">by ${esc(q.farmer_name)} (${esc(q.village)})</span></div>
            <span class="tag ${q.status === 'answered' ? 'tag-kharif' : 'tag-rabi'}">${esc(q.status)}</span>
          </div>
          <p style="margin:0 0 10px;font-size:0.86rem;color:var(--ink-muted)">${esc(q.details)}</p>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <input type="text" class="reply-input" value="${esc(q.admin_reply || '')}" placeholder="Write expert advice / reply..." style="flex:1;min-width:200px;padding:8px 12px;border-radius:var(--r-xs);border:1px solid var(--border-strong);background:var(--surface)" />
            <button type="button" class="btn btn-primary btn-sm" data-reply-id="${q.id}">Send Reply</button>
          </div>
        </div>
      `).join('') : `<p style="color:var(--ink-muted)">No farmer queries submitted yet.</p>`;

      body.querySelectorAll('[data-reply-id]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const card = btn.closest('[data-qid]');
          const reply = card.querySelector('.reply-input').value.trim();
          if (!reply) return;
          const { error: uErr } = await sb.from('farmer_queries').update({
            admin_reply: reply,
            status: 'answered',
            replied_at: new Date().toISOString()
          }).eq('id', Number(btn.dataset.replyId));
          if (uErr) return alert('Reply failed: ' + uErr.message);
          renderAdminDashboard(box);
        });
      });
    } else if (cloud.adminTab === 'mandi') {
      const { data: rows } = await sb.from('mandi_rates').select('*').order('id');
      body.innerHTML = (rows || []).map((r) => `
        <div class="admin-row" data-mid="${r.id}">
          <div><strong>${esc(r.crop_name)}</strong><div style="font-size:0.74rem;color:var(--ink-subtle)">${esc(r.market)}</div></div>
          <input type="number" class="m-price" value="${r.modal_price}" min="0" aria-label="Price" />
          <input type="number" class="m-chg" value="${r.change_pct}" step="0.1" aria-label="Change percent" />
          <button type="button" class="btn btn-primary btn-sm" data-save-mandi="${r.id}">Update</button>
        </div>
      `).join('');

      body.querySelectorAll('[data-save-mandi]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const row = btn.closest('[data-mid]');
          const newPrice = Number(row.querySelector('.m-price').value);
          const newChg = Number(row.querySelector('.m-chg').value);
          const existing = (rows || []).find((x) => x.id === Number(btn.dataset.saveMandi));
          const updatedTrend = [...((existing && existing.trend) || []).slice(-6), newPrice];
          const { error: mErr } = await sb.from('mandi_rates').update({
            modal_price: newPrice,
            change_pct: newChg,
            trend: updatedTrend,
            updated_at: new Date().toISOString()
          }).eq('id', Number(btn.dataset.saveMandi));
          if (mErr) return alert('Update failed: ' + mErr.message);
          btn.textContent = '✓ Saved';
          await loadCatalogFromSupabase();
          setTimeout(() => { btn.textContent = 'Update'; }, 1400);
        });
      });
    } else {
      body.innerHTML = `
        <form id="addFertForm" class="panel-card" style="padding:18px">
          <div class="field-row">
            <div class="field"><label>Fertilizer Name</label><input type="text" id="afName" required placeholder="e.g. Calcium Nitrate" /></div>
            <div class="field"><label>Marathi Name</label><input type="text" id="afLocal" required placeholder="e.g. कॅल्शियम नायट्रेट" /></div>
          </div>
          <div class="field-row">
            <div class="field"><label>Category</label>
              <select id="afCat">
                <option>Nitrogen</option><option>Phosphorus</option><option>Potassium</option>
                <option>Complex NPK</option><option>Organic</option><option>Micronutrient</option>
              </select>
            </div>
            <div class="field"><label>NPK Ratio</label><input type="text" id="afNpk" required placeholder="e.g. 15.5-0-0 + 18.8% Ca" /></div>
          </div>
          <div class="field-row">
            <div class="field"><label>Dose / Acre</label><input type="text" id="afDose" required placeholder="e.g. 10–15 kg / acre" /></div>
            <div class="field"><label>Approx Price (₹/bag)</label><input type="number" id="afPrice" required min="0" value="1200" /></div>
          </div>
          <div class="field"><label>Best Crops</label><input type="text" id="afCrops" required placeholder="Tomato, Grapes, Pomegranate" /></div>
          <div class="field"><label>Application Timing</label><input type="text" id="afTiming" required placeholder="Drip fertigation during fruit setting" /></div>
          <div class="field"><label>Safety Tip</label><input type="text" id="afTip" required placeholder="Do not mix with phosphate fertilizers in same tank." /></div>
          <button type="submit" class="btn btn-primary">Add to Supabase Catalog</button>
        </form>
      `;
      document.getElementById('addFertForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('afName').value.trim();
        const id = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString(36).slice(-3);
        const { error: fErr } = await sb.from('fertilizers').insert({
          id,
          name,
          local_name: document.getElementById('afLocal').value.trim(),
          category: document.getElementById('afCat').value,
          npk_ratio: document.getElementById('afNpk').value.trim(),
          dose_per_acre: document.getElementById('afDose').value.trim(),
          approx_price_bag: Number(document.getElementById('afPrice').value),
          best_crops: document.getElementById('afCrops').value.trim(),
          application_timing: document.getElementById('afTiming').value.trim(),
          safety_tip: document.getElementById('afTip').value.trim()
        });
        if (fErr) return alert('Insert failed: ' + fErr.message);
        await loadCatalogFromSupabase();
        e.target.reset();
        alert('✅ Fertilizer added live to AgriVision!');
      });
    }
  }

  async function handleLogout() {
    if (sb) await sb.auth.signOut();
    cloud.user = null;
    cloud.profile = null;
    updateAuthHeaderUI();
    closeDashboardModal();
  }

  // ---------- Bind Events ----------
  function bindCloudEvents() {
    // Fertilizer filter & search
    const ff = document.getElementById('fertFilters');
    if (ff) {
      ff.addEventListener('click', (e) => {
        const btn = e.target.closest('.chip');
        if (!btn) return;
        ff.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        btn.classList.add('active');
        cloud.fertFilter = btn.dataset.fcat;
        renderFertilizers();
      });
    }
    const fs = document.getElementById('fertSearch');
    if (fs) {
      fs.addEventListener('input', (e) => {
        cloud.fertQuery = e.target.value;
        renderFertilizers();
      });
    }

    // Auth header & modal controls
    document.getElementById('authHeaderBtn').addEventListener('click', () => openAuthModal('farmer-in'));
    const mobileAuth = document.getElementById('mobileAuthBtn');
    if (mobileAuth) mobileAuth.addEventListener('click', () => {
      document.getElementById('mobileNav').classList.remove('open');
      openAuthModal('farmer-in');
    });
    document.getElementById('closeAuthModal').addEventListener('click', closeAuthModal);
    document.getElementById('authModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'authModalBackdrop') closeAuthModal();
    });
    document.getElementById('closeDashboardModal').addEventListener('click', closeDashboardModal);
    document.getElementById('dashboardModalBackdrop').addEventListener('click', (e) => {
      if (e.target.id === 'dashboardModalBackdrop') closeDashboardModal();
    });
    document.querySelectorAll('[data-auth-tab]').forEach((b) => {
      b.addEventListener('click', () => switchAuthTab(b.dataset.authTab));
    });

    // Login Form Submit
    document.getElementById('authLoginForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sb) return showAuthAlert('Supabase is offline — please check your internet connection.');
      const email = document.getElementById('loginEmail').value.trim();
      const password = document.getElementById('loginPassword').value;
      const { data, error } = await sb.auth.signInWithPassword({ email, password });
      if (error) return showAuthAlert(error.message);
      cloud.user = data.user;
      await refreshUserProfile();
      if (cloud.authTab === 'admin-in' && (!cloud.profile || cloud.profile.role !== 'admin')) {
        await sb.auth.signOut();
        cloud.user = null;
        cloud.profile = null;
        updateAuthHeaderUI();
        return showAuthAlert('This account does not have Administrator privileges. Please use Farmer Login.');
      }
      closeAuthModal();
      openDashboardModal();
    });

    // Farmer Sign Up Form Submit
    document.getElementById('authSignupForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      if (!sb) return showAuthAlert('Supabase is offline — please check your internet connection.');
      const fullName = document.getElementById('signupName').value.trim();
      const village = document.getElementById('signupVillage').value.trim();
      const email = document.getElementById('signupEmail').value.trim();
      const password = document.getElementById('signupPassword').value;
      const { data, error } = await sb.auth.signUp({
        email,
        password,
        options: { data: { full_name: fullName, village } }
      });
      if (error) return showAuthAlert(error.message);
      if (data.session) {
        cloud.user = data.user;
        await refreshUserProfile();
        closeAuthModal();
        openDashboardModal();
      } else {
        showAuthAlert('✅ Account created! Check your email to verify, then sign in.', 'success');
      }
    });

    // Mirror Ask AgriVision form submission to Supabase cloud table
    const queryForm = document.getElementById('queryForm');
    if (queryForm && sb) {
      queryForm.addEventListener('submit', async () => {
        const name = document.getElementById('qName').value.trim();
        const village = document.getElementById('qVillage').value.trim();
        const topic = document.getElementById('qTopic').value.trim();
        const details = document.getElementById('qDetails').value.trim();
        if (!name || !village || !topic || !details) return;
        const payload = {
          user_id: cloud.user ? cloud.user.id : null,
          farmer_name: name,
          village,
          topic,
          details,
          status: 'open'
        };
        const { error } = await sb.from('farmer_queries').insert(payload);
        const toast = document.getElementById('queryToast');
        if (!error && toast) {
          toast.textContent = cloud.user
            ? `✅ Sent to Supabase! Track admin replies inside your Farmer Dashboard.`
            : `✅ Sent to AgriVision Cloud! Sign in as a farmer next time to track replies.`;
          toast.classList.add('show');
        }
      }, true); // capture phase reads field values before app.js resets form!
    }

    // Escape key closes auth/dashboard modals
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeAuthModal();
        closeDashboardModal();
      }
    });
  }

  // ---------- Live Mandi Refresh (for Suggestions & Market sections) ----------
  async function fetchLiveMandiRates() {
    const headerBtn = document.getElementById('sugLiveMandiBtn');
    const inlineBtn = document.getElementById('sugInlineRefreshMandi');
    const setBtnsLoading = (loading) => {
      [headerBtn, inlineBtn].forEach((b) => {
        if (!b) return;
        b.disabled = loading;
        if (loading) {
          b.dataset.origText = b.textContent;
          b.textContent = 'Refreshing...';
        } else if (b.dataset.origText) {
          b.textContent = b.dataset.origText;
        }
      });
    };

    if (!sb) {
      if (window.AGRIVISION_REFRESH_SUGGESTIONS) {
        window.AGRIVISION_REFRESH_SUGGESTIONS({ isLive: false, label: '● Reference Rates (Offline)' });
      }
      if (window.AGRIVISION_TOAST) window.AGRIVISION_TOAST('Supabase offline — showing local reference mandi rates.');
      return;
    }

    setBtnsLoading(true);
    try {
      const { data, error } = await sb.from('mandi_rates').select('*').order('id');
      if (error || !data || !data.length) throw error || new Error('Empty mandi response');

      cloud.mandiRows = data;
      DATA.mandiRates = data.map((r) => ({
        id: r.id,
        crop: r.crop_name,
        market: r.market,
        category: r.category,
        price: r.modal_price,
        change: Number(r.change_pct),
        trend: Array.isArray(r.trend) && r.trend.length >= 2 ? r.trend : [r.modal_price, r.modal_price]
      }));
      const timeStr = new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
      if (window.AGRIVISION_REFRESH_MANDI) window.AGRIVISION_REFRESH_MANDI();
      if (window.AGRIVISION_REFRESH_SUGGESTIONS) {
        window.AGRIVISION_REFRESH_SUGGESTIONS({ isLive: true, label: `● Live Supabase · ${timeStr}` });
      }
      if (window.AGRIVISION_TOAST) window.AGRIVISION_TOAST(`✅ Live Mandi refreshed at ${timeStr}!`);
    } catch (err) {
      console.warn('AgriVision: Live mandi refresh failed.', err);
      if (window.AGRIVISION_REFRESH_SUGGESTIONS) {
        window.AGRIVISION_REFRESH_SUGGESTIONS({ isLive: false, label: '● Reference Rates (Fallback)' });
      }
      if (window.AGRIVISION_TOAST) window.AGRIVISION_TOAST('Could not reach live DB — showing reference rates.');
    } finally {
      setBtnsLoading(false);
    }
  }

  // ---------- Initialize ----------
  async function initCloud() {
    window.AGRIVISION_FETCH_LIVE_MANDI = fetchLiveMandiRates;
    renderFertilizers();
    renderClimateZones();
    bindCloudEvents();
    await loadCatalogFromSupabase();
    if (sb) {
      const { data } = await sb.auth.getSession();
      if (data && data.session) {
        cloud.user = data.session.user;
        await refreshUserProfile();
      }
      sb.auth.onAuthStateChange(async (_event, session) => {
        cloud.user = session ? session.user : null;
        await refreshUserProfile();
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initCloud);
  } else {
    initCloud();
  }
})();
