(function () {
  const DEFAULT_DATA = window.PORTAL_DATA || {};
  const {
    departmentUnits = [],
    orgRoleOptions = [],
    staffStatusOptions = [],
    avatarGradients = [],
    statsData: defaultStatsData = [],
    modulesSummary = [],
    initialStaffDirectory = [],
    policiesData: defaultPoliciesData = [],
    programsData: defaultProgramsData = [],
    coursesData: defaultCoursesData = [],
    galleryData: defaultGalleryData = [],
    departmentInfo: defaultDeptInfo = {},
    cloudSync: defaultCloudSync = {}
  } = DEFAULT_DATA;

  // ==========================================================================
  // Persistent Storage Keys (localStorage) + Cloud/GitHub Sync
  // ==========================================================================
  const STATE_STORAGE_KEY = "portal_jkt_state_v1";
  const STAFF_STORAGE_KEY = "portal_jkt_staff_v1";
  const CMS_STORAGE_KEY = "portal_jkt_cms_v1";
  const ADMIN_AUTH_KEY = "portal_jkt_admin_cred_v1";
  const ADMIN_SESSION_KEY = "portal_jkt_admin_session_v1";
  const SYNC_CONFIG_KEY = "portal_jkt_sync_cfg_v1";
  const LAST_SYNC_KEY = "portal_jkt_last_updated_v1";

  function clone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return clone(fallback);
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch (_) {}
  }

  // User interactions state (policy acks, program RSVPs, course enrollments)
  const appState = loadJson(STATE_STORAGE_KEY, {
    ackedPolicies: [],
    rsvpPrograms: [],
    enrolledCourses: []
  });

  // Registered staff (zero demo accounts by default)
  let staffDirectory = loadJson(STAFF_STORAGE_KEY, initialStaffDirectory);
  if (!Array.isArray(staffDirectory)) staffDirectory = [];

  // Editable CMS content across the entire site (defensive merge)
  const defaultCms = {
    departmentInfo: defaultDeptInfo,
    statsData: defaultStatsData,
    policiesData: defaultPoliciesData,
    programsData: defaultProgramsData,
    coursesData: defaultCoursesData,
    galleryData: defaultGalleryData
  };
  const loadedCms = loadJson(CMS_STORAGE_KEY, defaultCms);
  let cmsData = {
    departmentInfo: { ...defaultDeptInfo, ...(loadedCms.departmentInfo || {}) },
    statsData: Array.isArray(loadedCms.statsData) && loadedCms.statsData.length ? loadedCms.statsData : clone(defaultStatsData),
    policiesData: Array.isArray(loadedCms.policiesData) ? loadedCms.policiesData : clone(defaultPoliciesData),
    programsData: Array.isArray(loadedCms.programsData) ? loadedCms.programsData : clone(defaultProgramsData),
    coursesData: Array.isArray(loadedCms.coursesData) ? loadedCms.coursesData : clone(defaultCoursesData),
    galleryData: Array.isArray(loadedCms.galleryData) ? loadedCms.galleryData : clone(defaultGalleryData)
  };

  // Admin credentials & session (hashed default password so it is not exposed in UI)
  function simpleHash(str) {
    let h = 5381;
    for (let i = 0; i < str.length; i++) {
      h = ((h << 5) + h) ^ str.charCodeAt(i);
    }
    return (h >>> 0).toString(16);
  }

  const DEFAULT_ADMIN_USERNAME = "admin";
  const DEFAULT_ADMIN_PASS_HASH = simpleHash("jktbaling2026");

  const storedCreds = loadJson(ADMIN_AUTH_KEY, null);
  let adminCreds = storedCreds && storedCreds.username && storedCreds.passHash
    ? storedCreds
    : {
        username: DEFAULT_ADMIN_USERNAME,
        passHash: storedCreds && storedCreds.password ? simpleHash(storedCreds.password) : DEFAULT_ADMIN_PASS_HASH
      };

  let isAdmin = false;
  try {
    isAdmin = localStorage.getItem(ADMIN_SESSION_KEY) === "1";
  } catch (_) {}

  let syncConfig = {
    supabaseUrl: "",
    supabaseAnonKey: "",
    supabaseTable: "portal_store",
    supabaseRowId: "jkt_hbaling",
    githubDbUrl: "data/portal-db.json",
    githubRepo: "",
    githubBranch: "main",
    githubDbPath: "data/portal-db.json",
    githubToken: "",
    ...defaultCloudSync,
    ...loadJson(SYNC_CONFIG_KEY, {})
  };

  let syncModeLabel = syncConfig.supabaseUrl && syncConfig.supabaseAnonKey
    ? "Awan Supabase (Masa Nyata)"
    : window.location.protocol !== "file:"
      ? "GitHub JSON + Pelayar Setempat"
      : "Pelayar Setempat";

  function updateSyncBadgeUI() {
    const badge = document.getElementById("adminSyncBadge");
    if (badge) badge.textContent = `Storan: ${syncModeLabel}`;
  }

  function hasSupabaseConfig() {
    return Boolean(syncConfig.supabaseUrl && syncConfig.supabaseAnonKey);
  }

  function buildSnapshotPayload() {
    return {
      version: 1,
      updatedAt: new Date().toISOString(),
      staffDirectory,
      cmsData,
      adminCreds
    };
  }

  function applyRemoteSnapshot(snapshot, sourceLabel) {
    if (!snapshot || typeof snapshot !== "object") return false;
    const remoteTime = snapshot.updatedAt ? Date.parse(snapshot.updatedAt) : 0;
    let localTime = 0;
    try {
      const rawT = localStorage.getItem(LAST_SYNC_KEY);
      if (rawT) localTime = Date.parse(rawT) || 0;
    } catch (_) {}

    if (localTime > 0 && remoteTime > 0 && remoteTime <= localTime) {
      return false;
    }

    if (Array.isArray(snapshot.staffDirectory)) {
      staffDirectory = snapshot.staffDirectory;
      saveJson(STAFF_STORAGE_KEY, staffDirectory);
    }

    if (snapshot.cmsData && typeof snapshot.cmsData === "object") {
      cmsData = {
        departmentInfo: { ...defaultDeptInfo, ...(snapshot.cmsData.departmentInfo || {}) },
        statsData: Array.isArray(snapshot.cmsData.statsData) && snapshot.cmsData.statsData.length ? snapshot.cmsData.statsData : clone(defaultStatsData),
        policiesData: Array.isArray(snapshot.cmsData.policiesData) ? snapshot.cmsData.policiesData : clone(defaultPoliciesData),
        programsData: Array.isArray(snapshot.cmsData.programsData) ? snapshot.cmsData.programsData : clone(defaultProgramsData),
        coursesData: Array.isArray(snapshot.cmsData.coursesData) ? snapshot.cmsData.coursesData : clone(defaultCoursesData),
        galleryData: Array.isArray(snapshot.cmsData.galleryData) ? snapshot.cmsData.galleryData : clone(defaultGalleryData)
      };
      saveJson(CMS_STORAGE_KEY, cmsData);
    }

    if (snapshot.adminCreds && snapshot.adminCreds.username && snapshot.adminCreds.passHash) {
      adminCreds = snapshot.adminCreds;
      saveJson(ADMIN_AUTH_KEY, adminCreds);
    }

    if (snapshot.updatedAt) {
      try {
        localStorage.setItem(LAST_SYNC_KEY, snapshot.updatedAt);
      } catch (_) {}
    }

    syncModeLabel = sourceLabel || syncModeLabel;
    updateSyncBadgeUI();
    return true;
  }

  async function pullLatestPortalData(forceRemote = false) {
    if (hasSupabaseConfig()) {
      try {
        const base = syncConfig.supabaseUrl.replace(/\/+$/, "");
        const table = encodeURIComponent(syncConfig.supabaseTable || "portal_store");
        const rowId = encodeURIComponent(syncConfig.supabaseRowId || "jkt_hbaling");
        const res = await fetch(`${base}/rest/v1/${table}?id=eq.${rowId}&select=payload,updated_at`, {
          headers: {
            apikey: syncConfig.supabaseAnonKey,
            Authorization: `Bearer ${syncConfig.supabaseAnonKey}`
          }
        });
        if (res.ok) {
          const rows = await res.json();
          if (Array.isArray(rows) && rows[0] && rows[0].payload) {
            if (forceRemote) {
              try { localStorage.removeItem(LAST_SYNC_KEY); } catch (_) {}
            }
            const applied = applyRemoteSnapshot(
              { ...rows[0].payload, updatedAt: rows[0].updated_at || rows[0].payload.updatedAt },
              "Awan Supabase (Terselaras)"
            );
            if (applied) {
              renderAll();
              syncAdminUI();
            }
            return true;
          }
        }
      } catch (_) {}
    }

    if (window.location.protocol !== "file:") {
      try {
        const dbUrl = syncConfig.githubDbUrl || "data/portal-db.json";
        const res = await fetch(`${dbUrl}?t=${Date.now()}`, { cache: "no-store" });
        if (res.ok) {
          const snapshot = await res.json();
          if (forceRemote) {
            try { localStorage.removeItem(LAST_SYNC_KEY); } catch (_) {}
          }
          const applied = applyRemoteSnapshot(snapshot, "GitHub JSON (Terselaras)");
          if (applied) {
            renderAll();
            syncAdminUI();
          }
          return true;
        }
      } catch (_) {}
    }
    return false;
  }

  async function pushPortalDataToCloud(silent = true) {
    const snapshot = buildSnapshotPayload();
    try {
      localStorage.setItem(LAST_SYNC_KEY, snapshot.updatedAt);
    } catch (_) {}

    if (!hasSupabaseConfig()) return false;

    try {
      const base = syncConfig.supabaseUrl.replace(/\/+$/, "");
      const table = encodeURIComponent(syncConfig.supabaseTable || "portal_store");
      const rowId = syncConfig.supabaseRowId || "jkt_hbaling";
      const res = await fetch(`${base}/rest/v1/${table}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: syncConfig.supabaseAnonKey,
          Authorization: `Bearer ${syncConfig.supabaseAnonKey}`,
          Prefer: "resolution=merge-duplicates"
        },
        body: JSON.stringify({
          id: rowId,
          payload: snapshot,
          updated_at: snapshot.updatedAt
        })
      });
      if (res.ok) {
        syncModeLabel = "Awan Supabase (Terselaras)";
        updateSyncBadgeUI();
        if (!silent) showToast("Semua data & akaun berjaya diselaraskan ke Awan Supabase!");
        return true;
      }
      if (!silent) showToast("Gagal menyambung ke jadual Supabase. Semak URL, Key & skrip SQL.");
    } catch (_) {
      if (!silent) showToast("Ralat rangkaian semasa menyelaraskan ke Awan Supabase.");
    }
    return false;
  }

  function saveStaffAndSync() {
    saveJson(STAFF_STORAGE_KEY, staffDirectory);
    pushPortalDataToCloud(true);
  }

  function saveCmsAndSync() {
    saveJson(CMS_STORAGE_KEY, cmsData);
    pushPortalDataToCloud(true);
  }

  function saveAdminCredsAndSync() {
    saveJson(ADMIN_AUTH_KEY, adminCreds);
    pushPortalDataToCloud(true);
  }

  function setAdminSession(active) {
    isAdmin = Boolean(active);
    try {
      if (isAdmin) {
        localStorage.setItem(ADMIN_SESSION_KEY, "1");
      } else {
        localStorage.removeItem(ADMIN_SESSION_KEY);
      }
    } catch (_) {}
    syncAdminUI();
    renderAll();
  }

  // UI Filter States
  const filters = {
    staffUnit: "Semua",
    staffQuery: "",
    staffView: "grid",
    policyCategory: "Semua",
    policyQuery: "",
    programStatus: "Semua",
    courseCategory: "Semua",
    galleryCategory: "Semua",
    orgQuery: "",
    orgShowMembers: true,
    orgZoom: 1
  };

  let currentLightboxIndex = 0;
  let currentGalleryList = [];

  // ==========================================================================
  // SVG Icon Library & Helpers
  // ==========================================================================
  const icons = {
    users: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    shield: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/></svg>`,
    rocket: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/></svg>`,
    star: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
    calendar: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>`,
    academic: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 10v6M2 10l10-5 10 5-10 5z"/><path d="M6 12v5c3 3 9 3 12 0v-5"/></svg>`,
    camera: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"/><circle cx="12" cy="13" r="3"/></svg>`,
    sitemap: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="2" width="6" height="5" rx="1"/><rect x="2" y="17" width="6" height="5" rx="1"/><rect x="9" y="17" width="6" height="5" rx="1"/><rect x="16" y="17" width="6" height="5" rx="1"/><path d="M12 7v5M5 17v-3a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v3M12 12v5"/></svg>`,
    chevronRight: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m9 18 6-6-6-6"/></svg>`,
    chevronLeft: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>`,
    clock: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    pin: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    userCheck: `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><polyline points="16 11 18 13 22 9"/></svg>`,
    check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
  };

  function escapeHtml(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function computeInitials(name = "") {
    const honorifics = new Set([
      "dato", "datuk", "tan", "sri", "dr", "encik", "en", "puan", "pn",
      "cik", "tuan", "tn", "hj", "haji", "hjh", "hajjah", "bin", "binti", "bt", "al", "ap"
    ]);
    const parts = name
      .replace(/[.,']/g, " ")
      .replace(/a\/[lp]/gi, " ")
      .split(/\s+/)
      .filter((w) => w && !honorifics.has(w.toLowerCase()));
    if (parts.length >= 2) {
      return (parts[0][0] + parts[1][0]).toUpperCase();
    }
    const single = parts[0] || "";
    return (single.slice(0, 2) || "ST").toUpperCase();
  }

  function getStatusTone(statusValue) {
    const found = staffStatusOptions.find((st) => st.value === statusValue);
    return found ? found.tone : "green";
  }

  // ==========================================================================
  // Toast & Modal Utilities
  // ==========================================================================
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toastNotice");
    if (!toast) return;
    toast.innerHTML = `${icons.check} <span>${escapeHtml(message)}</span>`;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("show"), 3200);
  }

  const detailModal = document.getElementById("detailModal");
  const detailModalBody = document.getElementById("detailModalBody");
  const lightboxModal = document.getElementById("lightboxModal");
  const lightboxBody = document.getElementById("lightboxBody");

  function openDetailModal(html) {
    detailModalBody.innerHTML = html;
    detailModal.classList.add("open");
    detailModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDetailModal() {
    detailModal.classList.remove("open");
    detailModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function closeLightbox() {
    lightboxModal.classList.remove("open");
    lightboxModal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.getElementById("closeDetailModal").addEventListener("click", closeDetailModal);
  document.getElementById("closeLightboxModal").addEventListener("click", closeLightbox);
  detailModal.addEventListener("click", (e) => {
    if (e.target === detailModal) closeDetailModal();
  });
  lightboxModal.addEventListener("click", (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeDetailModal();
      closeLightbox();
    } else if (lightboxModal.classList.contains("open")) {
      if (e.key === "ArrowRight") navigateLightbox(1);
      if (e.key === "ArrowLeft") navigateLightbox(-1);
    }
  });

  // ==========================================================================
  // Apply Department Branding & Admin Mode Bar
  // ==========================================================================
  function renderDepartmentBranding() {
    const info = cmsData.departmentInfo || defaultDeptInfo;
    document.title = `Portal Rasmi — ${info.name} ${info.subtitle}`;
    const set = (id, val) => {
      const el = document.getElementById(id);
      if (el && val !== undefined) el.textContent = val;
    };
    set("brandMarkEl", (info.shortCode || "JK").slice(0, 2));
    set("brandTitleEl", info.name);
    set("brandSubEl", info.subtitle);
    set("ctaEmailText", info.email);
    set("footerAddressEl", info.address);
    set("footerPhoneEl", `${info.phone} (Samb. 4501)`);
    set("footerEmailEl", info.email);
    set("footerWebEl", info.website);

    const heroTitleEl = document.getElementById("heroTitleEl");
    if (heroTitleEl) {
      heroTitleEl.innerHTML = `${escapeHtml(info.heroTitleTop || "Visi Anda")} <span>${escapeHtml(info.heroTitleHighlight || "Portal Jabatan Kita")}</span>`;
    }
    const heroDescEl = document.getElementById("heroDescEl");
    if (heroDescEl) {
      heroDescEl.textContent = info.heroDesc || "";
    }
    const footerTaglineEl = document.getElementById("footerTaglineEl");
    if (footerTaglineEl) {
      footerTaglineEl.innerHTML = `<strong style="color:#ffffff;">${escapeHtml(info.name)} ${escapeHtml(info.subtitle)}</strong> &nbsp;|&nbsp; ${escapeHtml((info.tagline || "").split("|").slice(1).join("|").trim() || "Pantas. Tepat. Penyayang.")}`;
    }
  }

  function syncAdminUI() {
    document.body.classList.toggle("admin-mode", isAdmin);
    const bar = document.getElementById("adminControlBar");
    if (bar) bar.hidden = !isAdmin;

    const headerLabel = document.getElementById("adminHeaderBtnLabel");
    if (headerLabel) headerLabel.textContent = isAdmin ? "Panel Admin" : "Daftar Masuk Admin";

    const headerBtn = document.getElementById("adminAuthHeaderBtn");
    if (headerBtn) {
      headerBtn.className = isAdmin ? "btn btn-primary btn-sm" : "btn btn-outline btn-sm";
      headerBtn.setAttribute("title", isAdmin ? "Buka Panel Kawalan Pentadbir" : "Daftar Masuk Pentadbir Laman Web");
    }

    const mobileAdminBtn = document.getElementById("mobileAdminAuthBtn");
    if (mobileAdminBtn) {
      mobileAdminBtn.textContent = isAdmin ? "Panel Admin (Aktif)" : "Daftar Masuk Admin";
    }

    syncModeLabel = syncConfig.supabaseUrl && syncConfig.supabaseAnonKey
      ? "Awan Supabase (Terselaras)"
      : window.location.protocol !== "file:"
        ? "GitHub JSON + Pelayar Setempat"
        : "Pelayar Setempat";
    updateSyncBadgeUI();

    const setSlot = (id, btnId, label) => {
      const slot = document.getElementById(id);
      if (!slot) return;
      slot.innerHTML = isAdmin
        ? `<button type="button" class="btn btn-primary btn-sm" id="${btnId}">${label}</button>`
        : "";
    };
    setSlot("policyAdminActionSlot", "adminAddPolicyBtn", "+ Tambah Polisi");
    setSlot("programAdminActionSlot", "adminAddProgramBtn", "+ Tambah Program");
    setSlot("courseAdminActionSlot", "adminAddCourseBtn", "+ Tambah Kursus");
    setSlot("galleryAdminActionSlot", "adminAddGalleryBtn", "+ Tambah Album");

    if (isAdmin) {
      const bPol = document.getElementById("adminAddPolicyBtn");
      const bProg = document.getElementById("adminAddProgramBtn");
      const bCour = document.getElementById("adminAddCourseBtn");
      const bGal = document.getElementById("adminAddGalleryBtn");
      if (bPol) bPol.addEventListener("click", () => openPolicyEditorModal());
      if (bProg) bProg.addEventListener("click", () => openProgramEditorModal());
      if (bCour) bCour.addEventListener("click", () => openCourseEditorModal());
      if (bGal) bGal.addEventListener("click", () => openGalleryEditorModal());
    }
  }

  // ==========================================================================
  // POP-UP TAB DAFTAR & LOG MASUK ADMIN (Unified Tabbed Modal)
  // ==========================================================================
  function openAuthRegisterModal(activeTab = "register", preset = {}, editStaffId = null) {
    const existing = editStaffId ? staffDirectory.find((s) => s.id === editStaffId) : null;
    const isEdit = Boolean(existing);

    const defaultUnit = existing?.unit || preset.unit || departmentUnits[1];
    const defaultOrgRole = existing?.orgRole || preset.orgRole || "Ahli Unit";
    const defaultStatus = existing?.status || staffStatusOptions[0].value;

    openDetailModal(`
      <div class="modal-tabs" role="tablist" aria-label="Pilihan Tab Pendaftaran dan Pentadbir">
        <button type="button" class="modal-tab-btn ${activeTab === "register" ? "active" : ""}" data-modal-tab="register">
          ${isEdit ? "Kemaskini Staff" : "Daftar Masuk Staff"}
        </button>
        <button type="button" class="modal-tab-btn ${activeTab === "admin" ? "active" : ""}" data-modal-tab="admin">
          ${isAdmin ? "Panel Pentadbir (Aktif)" : "Daftar Masuk Admin"}
        </button>
      </div>

      <!-- TAB 1: Daftar Masuk Staff -->
      <div id="tabPaneRegister" ${activeTab === "register" ? "" : "hidden"}>
        <span class="eyebrow" style="margin-bottom:6px;">${isEdit ? "KEMASKINI REKOD STAFF" : "PENDAFTARAN STAFF JABATAN"}</span>
        <h2 style="font-size:1.38rem; margin-bottom:6px;">${isEdit ? "Kemaskini Profil Staff" : "Daftar Masuk Staff Jabatan"}</h2>
        <p style="color:var(--ink-secondary); font-size:0.86rem; margin-bottom:16px;">
          Isi maklumat staf Jabatan Kecemasan &amp; Trauma Hospital Baling. Rekod anda akan terus muncul dalam Direktori Staf dan Carta Organisasi.
        </p>

        <form id="staffRegisterForm">
          <div class="form-grid-2">
            <div class="form-group">
              <label for="stName">Nama Penuh Staf *</label>
              <input type="text" id="stName" class="form-control" placeholder="Contoh: Dr. Ahmad Firdaus Bin Ali" value="${escapeHtml(existing?.name || "")}" required />
            </div>
            <div class="form-group">
              <label for="stRole">Jawatan *</label>
              <input type="text" id="stRole" class="form-control" placeholder="Contoh: Pegawai Perubatan / Jururawat" value="${escapeHtml(existing?.role || "")}" required />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="stGrade">Gred Jawatan *</label>
              <input type="text" id="stGrade" class="form-control" placeholder="Contoh: UD48 / U32 / U29 / N22" value="${escapeHtml(existing?.grade || "")}" required />
            </div>
            <div class="form-group">
              <label for="stUnit">Unit / Zon Bertugas *</label>
              <select id="stUnit" class="form-control">
                ${departmentUnits
                  .map((u) => `<option value="${escapeHtml(u)}" ${u === defaultUnit ? "selected" : ""}>${escapeHtml(u)}</option>`)
                  .join("")}
              </select>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="stOrgRole">Peranan Dalam Carta Organisasi *</label>
              <select id="stOrgRole" class="form-control">
                ${orgRoleOptions
                  .map((r) => `<option value="${escapeHtml(r.value)}" ${r.value === defaultOrgRole ? "selected" : ""}>${escapeHtml(r.label)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="form-group">
              <label for="stStatus">Status Bertugas Semasa *</label>
              <select id="stStatus" class="form-control">
                ${staffStatusOptions
                  .map((st) => `<option value="${escapeHtml(st.value)}" ${st.value === defaultStatus ? "selected" : ""}>${escapeHtml(st.value)}</option>`)
                  .join("")}
              </select>
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="stEmail">Emel Rasmi</label>
              <input type="email" id="stEmail" class="form-control" placeholder="Contoh: nama@moh.gov.my" value="${escapeHtml(existing?.email || "")}" />
            </div>
            <div class="form-group">
              <label for="stExt">No. Sambungan / Telefon</label>
              <input type="text" id="stExt" class="form-control" placeholder="Contoh: 4510 atau 012-XXXXXXX" value="${escapeHtml(existing?.ext || "")}" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label for="stRoom">Lokasi / Bilik Bertugas</label>
              <input type="text" id="stRoom" class="form-control" placeholder="Contoh: Zon Merah / Kaunter Triage" value="${escapeHtml(existing?.room || "")}" />
            </div>
            <div class="form-group">
              <label for="stSkills">Kepakaran / Kemahiran (pisah dengan koma)</label>
              <input type="text" id="stSkills" class="form-control" placeholder="Contoh: Resusitasi Trauma, ALS, Triage" value="${escapeHtml((existing?.skills || []).join(", "))}" />
            </div>
          </div>

          <div class="form-group">
            <label for="stProject">Tugas / Fokus Semasa</label>
            <input type="text" id="stProject" class="form-control" placeholder="Contoh: Penyelaras Audit Kualiti Zon Merah" value="${escapeHtml(existing?.currentProject || "")}" />
          </div>

          <div class="form-group">
            <label for="stBio">Ringkasan Profil / Bio</label>
            <textarea id="stBio" rows="2" class="form-control" placeholder="Maklumat ringkas pengalaman atau peranan staf...">${escapeHtml(existing?.bio || "")}</textarea>
          </div>

          <div style="display:flex; gap:10px; justify-content:flex-end; flex-wrap:wrap; margin-top:8px;">
            <button type="button" class="btn btn-outline btn-sm" id="cancelStaffFormBtn">Batal</button>
            <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "Simpan Perubahan" : "Daftar Staf Sekarang"}</button>
          </div>
        </form>
      </div>

      <!-- TAB 2: Log Masuk Admin / Panel Pentadbir -->
      <div id="tabPaneAdmin" ${activeTab === "admin" ? "" : "hidden"}>
        ${renderAdminTabContent()}
      </div>
    `);

    // Switch Tabs inside Popup
    detailModalBody.querySelectorAll("[data-modal-tab]").forEach((tabBtn) => {
      tabBtn.addEventListener("click", () => {
        const target = tabBtn.dataset.modalTab;
        detailModalBody.querySelectorAll("[data-modal-tab]").forEach((b) => b.classList.toggle("active", b === tabBtn));
        document.getElementById("tabPaneRegister").hidden = target !== "register";
        document.getElementById("tabPaneAdmin").hidden = target !== "admin";
      });
    });

    // Staff Registration Submit
    document.getElementById("cancelStaffFormBtn").addEventListener("click", closeDetailModal);
    document.getElementById("staffRegisterForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const name = document.getElementById("stName").value.trim();
      const role = document.getElementById("stRole").value.trim();
      const grade = document.getElementById("stGrade").value.trim();
      const unit = document.getElementById("stUnit").value;
      const orgRole = document.getElementById("stOrgRole").value;
      const status = document.getElementById("stStatus").value;
      const email = document.getElementById("stEmail").value.trim();
      const ext = document.getElementById("stExt").value.trim();
      const room = document.getElementById("stRoom").value.trim() || unit;
      const skillsRaw = document.getElementById("stSkills").value.trim();
      const skills = skillsRaw
        ? skillsRaw.split(",").map((item) => item.trim()).filter(Boolean)
        : ["Perkhidmatan Klinikal"];
      const currentProject = document.getElementById("stProject").value.trim() || "Operasi Harian Jabatan";
      const bio =
        document.getElementById("stBio").value.trim() ||
        `Warga kerja ${unit}, ${cmsData.departmentInfo.name} ${cmsData.departmentInfo.subtitle}.`;

      const statusTone = getStatusTone(status);
      const initials = computeInitials(name);

      if (isEdit) {
        staffDirectory = staffDirectory.map((item) =>
          item.id === editStaffId
            ? { ...item, initials, name, role, grade, unit, orgRole, status, statusTone, email, ext, room, skills, currentProject, bio }
            : item
        );
        showToast(`Profil ${name} berjaya dikemaskini!`);
      } else {
        const color = avatarGradients[staffDirectory.length % avatarGradients.length];
        staffDirectory.push({
          id: `staf-${Date.now()}`,
          initials,
          color,
          name,
          role,
          grade,
          unit,
          orgRole,
          email,
          ext,
          room,
          status,
          statusTone,
          skills,
          bio,
          currentProject,
          officeHours: "Mengikut Jadual Syif / Waktu Pejabat"
        });
        showToast(`${name} berjaya didaftarkan ke portal jabatan!`);
      }

      saveStaffAndSync();
      closeDetailModal();
      renderStatsAndOverview();
      renderStaffList();
      renderOrgChart();
    });

    bindAdminTabEvents();
  }

  function renderAdminTabContent() {
    if (!isAdmin) {
      return `
        <span class="eyebrow" style="margin-bottom:6px;">AKSES PENTADBIR LAMAN WEB</span>
        <h2 style="font-size:1.38rem; margin-bottom:6px;">Daftar Masuk Admin</h2>
        <p style="color:var(--ink-secondary); font-size:0.86rem; margin-bottom:16px;">
          Ruangan ini terhad kepada Pentadbir Portal Jabatan Kecemasan &amp; Trauma Hospital Baling untuk menyunting maklumat, polisi, program, kursus, galeri dan rekod staf.
        </p>

        <form id="adminLoginForm">
          <div class="form-group">
            <label for="admUser">ID Pengguna Admin</label>
            <input type="text" id="admUser" class="form-control" placeholder="Masukkan ID pentadbir" autocomplete="username" required />
          </div>
          <div class="form-group">
            <label for="admPass">Kata Laluan</label>
            <input type="password" id="admPass" class="form-control" placeholder="Masukkan kata laluan pentadbir" autocomplete="current-password" required />
          </div>
          <div id="adminLoginError" style="color:#be123c; font-size:0.82rem; font-weight:600; margin-bottom:12px;" hidden></div>
          <button type="submit" class="btn btn-primary" style="width:100%;">Sahkan &amp; Buka Akses Admin</button>
        </form>
      `;
    }

    return `
      <span class="eyebrow" style="margin-bottom:6px;">MOD PENTADBIR AKTIF</span>
      <h2 style="font-size:1.38rem; margin-bottom:6px;">Panel Kawalan Admin</h2>
      <p style="color:var(--ink-secondary); font-size:0.86rem; margin-bottom:16px;">
        Anda kini dalam Mod Admin. Pilih mana-mana fungsi di bawah atau gunakan butang <strong>Sunting / Padam</strong> terus pada setiap kad modul di laman web.
      </p>

      <div style="display:grid; grid-template-columns:repeat(2, 1fr); gap:10px; margin-bottom:20px;">
        <button type="button" class="btn btn-outline btn-sm" id="admPanelSettings">Tetapan Umum &amp; Statistik</button>
        <button type="button" class="btn btn-outline btn-sm" id="admPanelCloudSync">Sinkronisasi Awan &amp; GitHub</button>
        <button type="button" class="btn btn-outline btn-sm" id="admPanelAddPolicy">+ Tambah Polisi Baharu</button>
        <button type="button" class="btn btn-outline btn-sm" id="admPanelAddProgram">+ Tambah Program Baharu</button>
        <button type="button" class="btn btn-outline btn-sm" id="admPanelAddCourse">+ Tambah Kursus Baharu</button>
        <button type="button" class="btn btn-outline btn-sm" id="admPanelAddGallery">+ Tambah Album Galeri</button>
      </div>

      <form id="adminChangePassForm" style="background:var(--bg-soft); padding:16px; border-radius:16px; border:1px solid var(--border-light); margin-bottom:16px;">
        <strong style="font-size:0.88rem; display:block; margin-bottom:10px;">Tukar ID / Kata Laluan Admin</strong>
        <div class="form-grid-2">
          <div class="form-group" style="margin-bottom:10px;">
            <label for="newAdmUser">ID Baru</label>
            <input type="text" id="newAdmUser" class="form-control" value="${escapeHtml(adminCreds.username)}" required />
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label for="newAdmPass">Kata Laluan Baru</label>
            <input type="password" id="newAdmPass" class="form-control" placeholder="Minimum 6 aksara" required minlength="6" />
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-sm">Kemaskini Akses Admin</button>
      </form>

      <div style="display:flex; justify-content:space-between; flex-wrap:wrap; gap:10px;">
        <button type="button" class="btn btn-danger-outline btn-sm" id="admResetContentBtn">Set Semula Kandungan Asal</button>
        <button type="button" class="btn btn-danger-outline btn-sm" id="admPanelLogoutBtn">Log Keluar Admin</button>
      </div>
    `;
  }

  function bindAdminTabEvents() {
    const loginForm = document.getElementById("adminLoginForm");
    if (loginForm) {
      loginForm.addEventListener("submit", async (e) => {
        e.preventDefault();
        const u = document.getElementById("admUser").value.trim().toLowerCase();
        const p = document.getElementById("admPass").value;
        const errEl = document.getElementById("adminLoginError");

        await pullLatestPortalData(false);

        const expectedUser = (adminCreds.username || "admin").trim().toLowerCase();
        const expectedHash = adminCreds.passHash || DEFAULT_ADMIN_PASS_HASH;
        if (u === expectedUser && simpleHash(p) === expectedHash) {
          setAdminSession(true);
          closeDetailModal();
          showToast("Log masuk berjaya! Mod Pentadbir kini aktif untuk semua modul.");
        } else {
          errEl.textContent = "ID pengguna atau kata laluan tidak sah. Akses pentadbir ditolak.";
          errEl.hidden = false;
        }
      });
    }

    const bind = (id, fn) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", fn);
    };

    bind("admPanelSettings", () => openPortalSettingsModal());
    bind("admPanelCloudSync", () => openCloudSyncModal());
    bind("admPanelAddPolicy", () => openPolicyEditorModal());
    bind("admPanelAddProgram", () => openProgramEditorModal());
    bind("admPanelAddCourse", () => openCourseEditorModal());
    bind("admPanelAddGallery", () => openGalleryEditorModal());
    bind("admPanelLogoutBtn", () => {
      setAdminSession(false);
      closeDetailModal();
      showToast("Anda telah log keluar daripada Mod Pentadbir.");
    });

    bind("admResetContentBtn", () => {
      cmsData = {
        departmentInfo: clone(defaultDeptInfo),
        statsData: clone(defaultStatsData),
        policiesData: clone(defaultPoliciesData),
        programsData: clone(defaultProgramsData),
        coursesData: clone(defaultCoursesData),
        galleryData: clone(defaultGalleryData)
      };
      saveCmsAndSync();
      closeDetailModal();
      renderAll();
      showToast("Semua tetapan, polisi, program, kursus & galeri dikembalikan ke tetapan asal.");
    });

    const passForm = document.getElementById("adminChangePassForm");
    if (passForm) {
      passForm.addEventListener("submit", (e) => {
        e.preventDefault();
        adminCreds = {
          username: document.getElementById("newAdmUser").value.trim() || "admin",
          passHash: simpleHash(document.getElementById("newAdmPass").value)
        };
        saveAdminCredsAndSync();
        showToast("ID & kata laluan Admin berjaya dikemaskini!");
        document.getElementById("newAdmPass").value = "";
      });
    }
  }

  // ==========================================================================
  // CLOUD & GITHUB SYNC MODAL (Supaya Data & Akaun Sentiasa Up-to-Date Di Mana-Mana)
  // ==========================================================================
  function openCloudSyncModal() {
    if (!isAdmin) return openAuthRegisterModal("admin");

    openDetailModal(`
      <span class="eyebrow" style="margin-bottom:6px;">ADMIN • SINKRONISASI ANTARA PERANTI</span>
      <h2 style="font-size:1.38rem; margin-bottom:6px;">Sinkronisasi Awan &amp; GitHub</h2>
      <p style="color:var(--ink-secondary); font-size:0.86rem; margin-bottom:16px;">
        Status semasa: <strong style="color:var(--teal-700);">${escapeHtml(syncModeLabel)}</strong>.
        Pilih salah satu kaedah di bawah supaya semua pendaftaran staf, kata laluan admin dan suntingan sentiasa seragam di mana-mana peranti.
      </p>

      <form id="supabaseConfigForm" style="background:var(--bg-soft); padding:16px; border-radius:16px; border:1px solid var(--border-light); margin-bottom:16px;">
        <strong style="font-size:0.9rem; display:block; margin-bottom:4px;">1. Sinkronisasi Masa Nyata (Supabase Cloud — Disyorkan)</strong>
        <p style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:10px;">
          Setiap staf yang mendaftar dari telefon atau komputer lain terus tersimpan ke pangkalan data awan.
        </p>
        <div class="form-grid-2">
          <div class="form-group" style="margin-bottom:10px;">
            <label for="sbUrl">Supabase Project URL</label>
            <input type="url" id="sbUrl" class="form-control" placeholder="https://xxxx.supabase.co" value="${escapeHtml(syncConfig.supabaseUrl || "")}" />
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label for="sbKey">Supabase Anon Public Key</label>
            <input type="text" id="sbKey" class="form-control" placeholder="eyJhbGci..." value="${escapeHtml(syncConfig.supabaseAnonKey || "")}" />
          </div>
        </div>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="submit" class="btn btn-primary btn-sm">Simpan &amp; Selaraskan Sekarang</button>
          <button type="button" class="btn btn-outline btn-sm" id="pullCloudNowBtn">Tarik Data Terkini</button>
        </div>
      </form>

      <form id="githubPublishForm" style="background:#ffffff; padding:16px; border-radius:16px; border:1px solid var(--border-light); margin-bottom:16px;">
        <strong style="font-size:0.9rem; display:block; margin-bottom:4px;">2. Terbitkan Terus ke Repository GitHub (<code>portal-db.json</code>)</strong>
        <p style="font-size:0.78rem; color:var(--ink-muted); margin-bottom:10px;">
          Menolak semua rekod staf, kata laluan admin dan suntingan anda terus ke fail <code>portal-db.json</code> di GitHub supaya laman GitHub Pages sentiasa terkini.
        </p>
        <div class="form-grid-2">
          <div class="form-group" style="margin-bottom:10px;">
            <label for="ghRepo">Repository (owner/nama-repo)</label>
            <input type="text" id="ghRepo" class="form-control" placeholder="contoh: azman/portal-jkt" value="${escapeHtml(syncConfig.githubRepo || "")}" required />
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label for="ghBranch">Branch</label>
            <input type="text" id="ghBranch" class="form-control" value="${escapeHtml(syncConfig.githubBranch || "main")}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group" style="margin-bottom:10px;">
            <label for="ghPath">Laluan Fail dalam Repo</label>
            <input type="text" id="ghPath" class="form-control" value="${escapeHtml(syncConfig.githubDbPath || "data/portal-db.json")}" required />
          </div>
          <div class="form-group" style="margin-bottom:10px;">
            <label for="ghToken">GitHub Personal Access Token (PAT)</label>
            <input type="password" id="ghToken" class="form-control" placeholder="ghp_xxxxxxxxxxxx" value="${escapeHtml(syncConfig.githubToken || "")}" required />
          </div>
        </div>
        <button type="submit" class="btn btn-primary btn-sm" id="ghPublishSubmitBtn">Terbitkan Data ke GitHub Sekarang</button>
      </form>

      <div style="display:flex; gap:10px; flex-wrap:wrap; align-items:center; justify-content:space-between;">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" class="btn btn-outline btn-sm" id="downloadPortalDbBtn">Muat Turun portal-db.json</button>
          <label class="btn btn-outline btn-sm" style="margin:0; cursor:pointer;">
            Import Fail JSON
            <input type="file" id="importPortalDbInput" accept=".json,application/json" hidden />
          </label>
        </div>
        <button type="button" class="btn btn-outline btn-sm" id="closeCloudSyncBtn">Tutup</button>
      </div>
    `);

    document.getElementById("closeCloudSyncBtn").addEventListener("click", closeDetailModal);

    document.getElementById("supabaseConfigForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      syncConfig.supabaseUrl = document.getElementById("sbUrl").value.trim();
      syncConfig.supabaseAnonKey = document.getElementById("sbKey").value.trim();
      saveJson(SYNC_CONFIG_KEY, syncConfig);
      if (hasSupabaseConfig()) {
        await pushPortalDataToCloud(false);
        updateSyncBadgeUI();
      } else {
        syncModeLabel = window.location.protocol !== "file:" ? "GitHub JSON + Pelayar Setempat" : "Pelayar Setempat";
        updateSyncBadgeUI();
        showToast("Tetapan Supabase dikosongkan.");
      }
    });

    document.getElementById("pullCloudNowBtn").addEventListener("click", async () => {
      const ok = await pullLatestPortalData(true);
      showToast(ok ? "Data terkini berjaya ditarik!" : "Tiada data jauh ditemui atau tetapan awan belum diisi.");
    });

    document.getElementById("githubPublishForm").addEventListener("submit", async (e) => {
      e.preventDefault();
      const repo = document.getElementById("ghRepo").value.trim();
      const branch = document.getElementById("ghBranch").value.trim() || "main";
      const filePath = document.getElementById("ghPath").value.trim().replace(/^\/+/, "");
      const token = document.getElementById("ghToken").value.trim();

      syncConfig.githubRepo = repo;
      syncConfig.githubBranch = branch;
      syncConfig.githubDbPath = filePath;
      syncConfig.githubToken = token;
      saveJson(SYNC_CONFIG_KEY, syncConfig);

      const submitBtn = document.getElementById("ghPublishSubmitBtn");
      submitBtn.disabled = true;
      submitBtn.textContent = "Sedang Menerbitkan...";

      try {
        const apiUrl = `https://api.github.com/repos/${repo}/contents/${filePath.split("/").map(encodeURIComponent).join("/")}`;
        let existingSha = null;
        const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json"
          }
        });
        if (getRes.ok) {
          const getData = await getRes.json();
          existingSha = getData.sha;
        }

        const jsonContent = JSON.stringify(buildSnapshotPayload(), null, 2);
        const encodedContent = btoa(unescape(encodeURIComponent(jsonContent)));
        const putRes = await fetch(apiUrl, {
          method: "PUT",
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json",
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: "Kemaskini data portal & akaun Jabatan Kecemasan Hospital Baling",
            content: encodedContent,
            branch,
            ...(existingSha ? { sha: existingSha } : {})
          })
        });

        if (putRes.ok) {
          showToast("Berjaya diterbitkan ke GitHub! Semua peranti akan menerima data terkini selepas GitHub Pages siap dibina.");
        } else {
          const errBody = await putRes.json().catch(() => ({}));
          showToast(`Gagal menerbitkan ke GitHub: ${errBody.message || putRes.status}`);
        }
      } catch (_) {
        showToast("Ralat sambungan ke GitHub API. Semak internet dan token anda.");
      } finally {
        submitBtn.disabled = false;
        submitBtn.textContent = "Terbitkan Data ke GitHub Sekarang";
      }
    });

    document.getElementById("downloadPortalDbBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(buildSnapshotPayload(), null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "portal-db.json";
      a.click();
      URL.revokeObjectURL(url);
      showToast("Fail portal-db.json dimuat turun. Muat naik ke folder data/ di GitHub untuk sebar ke semua peranti.");
    });

    document.getElementById("importPortalDbInput").addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result);
          applyRemoteSnapshot({ ...parsed, updatedAt: new Date().toISOString() }, syncModeLabel);
          renderAll();
          closeDetailModal();
          showToast("Fail sandaran JSON berjaya diimport!");
        } catch (_) {
          showToast("Format fail JSON tidak sah.");
        }
      };
      reader.readAsText(file);
    });
  }

  // ==========================================================================
  // ADMIN EDITOR MODALS (Edit All Functions Across Website)
  // ==========================================================================
  function openPortalSettingsModal() {
    if (!isAdmin) return openAuthRegisterModal("admin");
    const info = cmsData.departmentInfo;
    const stats = cmsData.statsData;

    openDetailModal(`
      <span class="eyebrow" style="margin-bottom:6px;">ADMIN • TETAPAN KESELURUHAN PORTAL</span>
      <h2 style="font-size:1.38rem; margin-bottom:14px;">Sunting Maklumat Jabatan, Hero &amp; Statistik</h2>
      <form id="portalSettingsForm">
        <div class="form-grid-2">
          <div class="form-group">
            <label for="setDeptName">Nama Jabatan</label>
            <input type="text" id="setDeptName" class="form-control" value="${escapeHtml(info.name)}" required />
          </div>
          <div class="form-group">
            <label for="setDeptSub">Subjudul / Hospital</label>
            <input type="text" id="setDeptSub" class="form-control" value="${escapeHtml(info.subtitle)}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="setHeroTop">Tajuk Utama Hero (Baris 1)</label>
            <input type="text" id="setHeroTop" class="form-control" value="${escapeHtml(info.heroTitleTop || "Visi Anda")}" required />
          </div>
          <div class="form-group">
            <label for="setHeroHigh">Tajuk Hero Berwarna Teal (Baris 2)</label>
            <input type="text" id="setHeroHigh" class="form-control" value="${escapeHtml(info.heroTitleHighlight || "Portal Jabatan Kita")}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="setHeroDesc">Penerangan Hero</label>
          <textarea id="setHeroDesc" rows="2" class="form-control" required>${escapeHtml(info.heroDesc || "")}</textarea>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="setPhone">No. Telefon</label>
            <input type="text" id="setPhone" class="form-control" value="${escapeHtml(info.phone)}" required />
          </div>
          <div class="form-group">
            <label for="setEmail">Emel Rasmi</label>
            <input type="email" id="setEmail" class="form-control" value="${escapeHtml(info.email)}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="setAddress">Alamat Jabatan</label>
            <input type="text" id="setAddress" class="form-control" value="${escapeHtml(info.address)}" required />
          </div>
          <div class="form-group">
            <label for="setWebsite">Laman Web</label>
            <input type="text" id="setWebsite" class="form-control" value="${escapeHtml(info.website)}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="setTagline">Slogan Footer</label>
          <input type="text" id="setTagline" class="form-control" value="${escapeHtml(info.tagline)}" required />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="setStatPolisi">Nilai Statistik Polisi</label>
            <input type="text" id="setStatPolisi" class="form-control" value="${escapeHtml(stats[1]?.value || "8+")}" />
          </div>
          <div class="form-group">
            <label for="setStatKepuasan">Indeks Kesejahteraan Staf</label>
            <input type="text" id="setStatKepuasan" class="form-control" value="${escapeHtml(stats[3]?.value || "98%")}" />
          </div>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="cancelSettingsBtn">Batal</button>
          <button type="submit" class="btn btn-primary btn-sm">Simpan Tetapan Portal</button>
        </div>
      </form>
    `);

    document.getElementById("cancelSettingsBtn").addEventListener("click", closeDetailModal);
    document.getElementById("portalSettingsForm").addEventListener("submit", (e) => {
      e.preventDefault();
      cmsData.departmentInfo = {
        ...cmsData.departmentInfo,
        name: document.getElementById("setDeptName").value.trim(),
        subtitle: document.getElementById("setDeptSub").value.trim(),
        heroTitleTop: document.getElementById("setHeroTop").value.trim(),
        heroTitleHighlight: document.getElementById("setHeroHigh").value.trim(),
        heroDesc: document.getElementById("setHeroDesc").value.trim(),
        phone: document.getElementById("setPhone").value.trim(),
        email: document.getElementById("setEmail").value.trim(),
        address: document.getElementById("setAddress").value.trim(),
        website: document.getElementById("setWebsite").value.trim(),
        tagline: document.getElementById("setTagline").value.trim()
      };
      if (cmsData.statsData[1]) cmsData.statsData[1].value = document.getElementById("setStatPolisi").value.trim() || "8+";
      if (cmsData.statsData[3]) cmsData.statsData[3].value = document.getElementById("setStatKepuasan").value.trim() || "98%";
      saveCmsAndSync();
      closeDetailModal();
      renderAll();
      showToast("Tetapan portal berjaya disimpan!");
    });
  }

  function openPolicyEditorModal(policyId = null) {
    if (!isAdmin) return openAuthRegisterModal("admin");
    const existing = policyId ? cmsData.policiesData.find((p) => p.id === policyId) : null;
    const isEdit = Boolean(existing);

    openDetailModal(`
      <span class="eyebrow" style="margin-bottom:6px;">ADMIN • ${isEdit ? "SUNTING POLISI" : "TAMBAH POLISI BAHARU"}</span>
      <h2 style="font-size:1.38rem; margin-bottom:14px;">${isEdit ? "Sunting Polisi Jabatan" : "Tambah Polisi & SOP Baharu"}</h2>
      <form id="policyEditorForm">
        <div class="form-grid-2">
          <div class="form-group">
            <label for="polCode">Kod Polisi *</label>
            <input type="text" id="polCode" class="form-control" placeholder="Contoh: POL-KLI-09" value="${escapeHtml(existing?.code || "")}" required />
          </div>
          <div class="form-group">
            <label for="polCategory">Kategori *</label>
            <input type="text" id="polCategory" class="form-control" placeholder="Sumber Manusia / Keselamatan ICT / Klinikal" value="${escapeHtml(existing?.category || "Sumber Manusia")}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="polTitle">Tajuk Polisi *</label>
          <input type="text" id="polTitle" class="form-control" value="${escapeHtml(existing?.title || "")}" required />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="polVersion">Versi &amp; Tarikh</label>
            <input type="text" id="polVersion" class="form-control" placeholder="v1.0" value="${escapeHtml(existing?.version || "v1.0")}" required />
          </div>
          <div class="form-group">
            <label for="polOwner">Penyelaras Polisi</label>
            <input type="text" id="polOwner" class="form-control" value="${escapeHtml(existing?.owner || "Pengurusan JKT Hospital Baling")}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="polMandatory">Status Pematuhan</label>
          <select id="polMandatory" class="form-control">
            <option value="true" ${existing?.mandatory ? "selected" : ""}>Wajib Baca &amp; Sahkan</option>
            <option value="false" ${!existing?.mandatory ? "selected" : ""}>Garis Panduan Umum</option>
          </select>
        </div>
        <div class="form-group">
          <label for="polSummary">Ringkasan Polisi *</label>
          <textarea id="polSummary" rows="2" class="form-control" required>${escapeHtml(existing?.summary || "")}</textarea>
        </div>
        <div class="form-group">
          <label for="polClauses">Senarai Fasal Utama (satu fasal setiap baris) *</label>
          <textarea id="polClauses" rows="4" class="form-control" required>${escapeHtml((existing?.clauses || []).join("\n"))}</textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="cancelPolBtn">Batal</button>
          <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "Simpan Polisi" : "Terbitkan Polisi"}</button>
        </div>
      </form>
    `);

    document.getElementById("cancelPolBtn").addEventListener("click", closeDetailModal);
    document.getElementById("policyEditorForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        id: existing?.id || `pol-${Date.now()}`,
        code: document.getElementById("polCode").value.trim(),
        category: document.getElementById("polCategory").value.trim(),
        title: document.getElementById("polTitle").value.trim(),
        version: document.getElementById("polVersion").value.trim(),
        updatedAt: new Date().toLocaleDateString("ms-MY", { day: "2-digit", month: "short", year: "numeric" }),
        mandatory: document.getElementById("polMandatory").value === "true",
        owner: document.getElementById("polOwner").value.trim(),
        summary: document.getElementById("polSummary").value.trim(),
        clauses: document.getElementById("polClauses").value.split("\n").map((s) => s.trim()).filter(Boolean)
      };

      if (isEdit) {
        cmsData.policiesData = cmsData.policiesData.map((p) => (p.id === policyId ? payload : p));
      } else {
        cmsData.policiesData.unshift(payload);
      }
      saveCmsAndSync();
      closeDetailModal();
      renderPolicyFilters();
      renderPoliciesList();
      renderStatsAndOverview();
      showToast(`Polisi "${payload.code}" berjaya disimpan.`);
    });
  }

  function openProgramEditorModal(programId = null) {
    if (!isAdmin) return openAuthRegisterModal("admin");
    const existing = programId ? cmsData.programsData.find((p) => p.id === programId) : null;
    const isEdit = Boolean(existing);

    openDetailModal(`
      <span class="eyebrow" style="margin-bottom:6px;">ADMIN • ${isEdit ? "SUNTING PROGRAM" : "TAMBAH PROGRAM BAHARU"}</span>
      <h2 style="font-size:1.38rem; margin-bottom:14px;">${isEdit ? "Sunting Program Jabatan" : "Tambah Program Jabatan Baharu"}</h2>
      <form id="programEditorForm">
        <div class="form-group">
          <label for="progTitle">Nama Program *</label>
          <input type="text" id="progTitle" class="form-control" value="${escapeHtml(existing?.title || "")}" required />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="progCat">Kategori *</label>
            <input type="text" id="progCat" class="form-control" placeholder="Inovasi / Strategik / Kebajikan / Komuniti" value="${escapeHtml(existing?.category || "Strategik")}" required />
          </div>
          <div class="form-group">
            <label for="progStatus">Status *</label>
            <select id="progStatus" class="form-control">
              <option value="Akan Datang" ${existing?.status === "Akan Datang" ? "selected" : ""}>Akan Datang</option>
              <option value="Sedang Berlangsung" ${existing?.status === "Sedang Berlangsung" ? "selected" : ""}>Sedang Berlangsung</option>
              <option value="Selesai" ${existing?.status === "Selesai" ? "selected" : ""}>Selesai</option>
            </select>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="progDay">Hari (Contoh: 25) *</label>
            <input type="text" id="progDay" class="form-control" value="${escapeHtml(existing?.day || "15")}" required />
          </div>
          <div class="form-group">
            <label for="progMonth">Bulan Singkatan (Contoh: JAN) *</label>
            <input type="text" id="progMonth" class="form-control" value="${escapeHtml(existing?.month || "JAN")}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="progDateFull">Tarikh Penuh *</label>
            <input type="text" id="progDateFull" class="form-control" value="${escapeHtml(existing?.dateFull || "15 Januari 2027")}" required />
          </div>
          <div class="form-group">
            <label for="progTime">Masa *</label>
            <input type="text" id="progTime" class="form-control" value="${escapeHtml(existing?.time || "8:30 PG – 1:00 PTG")}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="progLoc">Lokasi *</label>
            <input type="text" id="progLoc" class="form-control" value="${escapeHtml(existing?.location || "Dewan Hospital Baling")}" required />
          </div>
          <div class="form-group">
            <label for="progLead">Penyelaras *</label>
            <input type="text" id="progLead" class="form-control" value="${escapeHtml(existing?.lead || "Jawatankuasa JKT")}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="progSummary">Ringkasan Program *</label>
          <textarea id="progSummary" rows="2" class="form-control" required>${escapeHtml(existing?.summary || "")}</textarea>
        </div>
        <div class="form-group">
          <label for="progAgenda">Atur Cara (satu baris setiap aktiviti)</label>
          <textarea id="progAgenda" rows="3" class="form-control">${escapeHtml((existing?.agenda || []).join("\n"))}</textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="cancelProgBtn">Batal</button>
          <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "Simpan Program" : "Tambah Program"}</button>
        </div>
      </form>
    `);

    document.getElementById("cancelProgBtn").addEventListener("click", closeDetailModal);
    document.getElementById("programEditorForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const status = document.getElementById("progStatus").value;
      const statusTone = status === "Sedang Berlangsung" ? "green" : status === "Selesai" ? "blue" : "teal";
      const payload = {
        id: existing?.id || `prog-${Date.now()}`,
        title: document.getElementById("progTitle").value.trim(),
        category: document.getElementById("progCat").value.trim(),
        status,
        statusTone,
        day: document.getElementById("progDay").value.trim(),
        month: document.getElementById("progMonth").value.trim().toUpperCase(),
        dateFull: document.getElementById("progDateFull").value.trim(),
        time: document.getElementById("progTime").value.trim(),
        location: document.getElementById("progLoc").value.trim(),
        lead: document.getElementById("progLead").value.trim(),
        quota: existing?.quota || "Terbuka kepada Semua Staf",
        summary: document.getElementById("progSummary").value.trim(),
        objectives: existing?.objectives || ["Meningkatkan penglibatan dan semangat berpasukan warga jabatan."],
        agenda: document.getElementById("progAgenda").value.split("\n").map((s) => s.trim()).filter(Boolean)
      };

      if (isEdit) {
        cmsData.programsData = cmsData.programsData.map((p) => (p.id === programId ? payload : p));
      } else {
        cmsData.programsData.unshift(payload);
      }
      saveCmsAndSync();
      closeDetailModal();
      renderProgramsList();
      renderStatsAndOverview();
      showToast(`Program "${payload.title}" berjaya disimpan.`);
    });
  }

  function openCourseEditorModal(courseId = null) {
    if (!isAdmin) return openAuthRegisterModal("admin");
    const existing = courseId ? cmsData.coursesData.find((c) => c.id === courseId) : null;
    const isEdit = Boolean(existing);

    openDetailModal(`
      <span class="eyebrow" style="margin-bottom:6px;">ADMIN • ${isEdit ? "SUNTING KURSUS" : "TAMBAH KURSUS BAHARU"}</span>
      <h2 style="font-size:1.38rem; margin-bottom:14px;">${isEdit ? "Sunting Kursus Jabatan" : "Tambah Kursus / Latihan Baharu"}</h2>
      <form id="courseEditorForm">
        <div class="form-group">
          <label for="courTitle">Tajuk Kursus *</label>
          <input type="text" id="courTitle" class="form-control" value="${escapeHtml(existing?.title || "")}" required />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="courCat">Kategori *</label>
            <input type="text" id="courCat" class="form-control" placeholder="Klinikal & Trauma / Kepimpinan" value="${escapeHtml(existing?.category || "Klinikal & Trauma")}" required />
          </div>
          <div class="form-group">
            <label for="courMode">Mod Kursus *</label>
            <select id="courMode" class="form-control">
              <option value="Bersemuka" ${existing?.mode === "Bersemuka" ? "selected" : ""}>Bersemuka</option>
              <option value="Hibrid" ${existing?.mode === "Hibrid" ? "selected" : ""}>Hibrid</option>
              <option value="Dalam Talian" ${existing?.mode === "Dalam Talian" ? "selected" : ""}>Dalam Talian</option>
            </select>
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="courCpd">Jam Kredit CPD *</label>
            <input type="number" id="courCpd" class="form-control" min="1" value="${escapeHtml(existing?.cpd ?? 8)}" required />
          </div>
          <div class="form-group">
            <label for="courLevel">Tahap *</label>
            <input type="text" id="courLevel" class="form-control" value="${escapeHtml(existing?.level || "Asas – Pertengahan")}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="courDate">Tarikh Sesi *</label>
            <input type="text" id="courDate" class="form-control" value="${escapeHtml(existing?.nextDate || "25 Feb 2027")}" required />
          </div>
          <div class="form-group">
            <label for="courInstructor">Penceramah / Unit *</label>
            <input type="text" id="courInstructor" class="form-control" value="${escapeHtml(existing?.instructor || "Unit Latihan & CME JKT")}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="courSeatsLeft">Baki Tempat *</label>
            <input type="number" id="courSeatsLeft" class="form-control" min="0" value="${escapeHtml(existing?.seatsLeft ?? 15)}" required />
          </div>
          <div class="form-group">
            <label for="courTotalSeats">Jumlah Kapasiti *</label>
            <input type="number" id="courTotalSeats" class="form-control" min="1" value="${escapeHtml(existing?.totalSeats ?? 30)}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="courSummary">Ringkasan Kursus *</label>
          <textarea id="courSummary" rows="2" class="form-control" required>${escapeHtml(existing?.summary || "")}</textarea>
        </div>
        <div class="form-group">
          <label for="courModules">Modul Pembelajaran (satu modul setiap baris)</label>
          <textarea id="courModules" rows="3" class="form-control">${escapeHtml((existing?.modules || []).join("\n"))}</textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="cancelCourBtn">Batal</button>
          <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "Simpan Kursus" : "Tambah Kursus"}</button>
        </div>
      </form>
    `);

    document.getElementById("cancelCourBtn").addEventListener("click", closeDetailModal);
    document.getElementById("courseEditorForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        id: existing?.id || `kursus-${Date.now()}`,
        title: document.getElementById("courTitle").value.trim(),
        category: document.getElementById("courCat").value.trim(),
        mode: document.getElementById("courMode").value,
        cpd: Number(document.getElementById("courCpd").value) || 8,
        level: document.getElementById("courLevel").value.trim(),
        nextDate: document.getElementById("courDate").value.trim(),
        instructor: document.getElementById("courInstructor").value.trim(),
        seatsLeft: Number(document.getElementById("courSeatsLeft").value) || 0,
        totalSeats: Number(document.getElementById("courTotalSeats").value) || 30,
        summary: document.getElementById("courSummary").value.trim(),
        modules: document.getElementById("courModules").value.split("\n").map((s) => s.trim()).filter(Boolean)
      };

      if (isEdit) {
        cmsData.coursesData = cmsData.coursesData.map((c) => (c.id === courseId ? payload : c));
      } else {
        cmsData.coursesData.unshift(payload);
      }
      saveCmsAndSync();
      closeDetailModal();
      renderCourseFilters();
      renderCoursesList();
      renderStatsAndOverview();
      showToast(`Kursus "${payload.title}" berjaya disimpan.`);
    });
  }

  function openGalleryEditorModal(galleryId = null) {
    if (!isAdmin) return openAuthRegisterModal("admin");
    const existing = galleryId ? cmsData.galleryData.find((g) => g.id === galleryId) : null;
    const isEdit = Boolean(existing);

    openDetailModal(`
      <span class="eyebrow" style="margin-bottom:6px;">ADMIN • ${isEdit ? "SUNTING ALBUM GALERI" : "TAMBAH ALBUM GALERI"}</span>
      <h2 style="font-size:1.38rem; margin-bottom:14px;">${isEdit ? "Sunting Item Galeri" : "Tambah Foto / Album Baharu"}</h2>
      <form id="galleryEditorForm">
        <div class="form-group">
          <label for="galTitle">Tajuk Acara / Album *</label>
          <input type="text" id="galTitle" class="form-control" value="${escapeHtml(existing?.title || "")}" required />
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="galCat">Kategori *</label>
            <input type="text" id="galCat" class="form-control" placeholder="Hari Inovasi / Bengkel & Latihan / Team Building" value="${escapeHtml(existing?.category || "Hari Inovasi")}" required />
          </div>
          <div class="form-group">
            <label for="galDate">Tarikh *</label>
            <input type="text" id="galDate" class="form-control" value="${escapeHtml(existing?.date || "17 Disember 2026")}" required />
          </div>
        </div>
        <div class="form-grid-2">
          <div class="form-group">
            <label for="galPhotographer">Jurufoto / Unit</label>
            <input type="text" id="galPhotographer" class="form-control" value="${escapeHtml(existing?.photographer || "Unit Media JKT")}" required />
          </div>
          <div class="form-group">
            <label for="galCount">Bilangan Foto</label>
            <input type="text" id="galCount" class="form-control" value="${escapeHtml(existing?.photoCount || "12 Foto")}" required />
          </div>
        </div>
        <div class="form-group">
          <label for="galImageUrl">Pautan Gambar atau Muat Naik Dari Komputer</label>
          <input type="text" id="galImageUrl" class="form-control" value="${escapeHtml(existing?.image || "assets/images/gallery-innovation.jpg")}" required style="margin-bottom:8px;" />
          <input type="file" id="galImageFile" accept="image/*" class="form-control" />
        </div>
        <div class="form-group">
          <label for="galCaption">Kapsyen / Penerangan *</label>
          <textarea id="galCaption" rows="2" class="form-control" required>${escapeHtml(existing?.caption || "")}</textarea>
        </div>
        <div style="display:flex; justify-content:flex-end; gap:10px;">
          <button type="button" class="btn btn-outline btn-sm" id="cancelGalBtn">Batal</button>
          <button type="submit" class="btn btn-primary btn-sm">${isEdit ? "Simpan Album" : "Tambah ke Galeri"}</button>
        </div>
      </form>
    `);

    const fileInput = document.getElementById("galImageFile");
    fileInput.addEventListener("change", (e) => {
      const file = e.target.files && e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        document.getElementById("galImageUrl").value = reader.result;
        showToast("Gambar dimuatkan. Klik Simpan untuk menerbitkan.");
      };
      reader.readAsDataURL(file);
    });

    document.getElementById("cancelGalBtn").addEventListener("click", closeDetailModal);
    document.getElementById("galleryEditorForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const payload = {
        id: existing?.id || `gal-${Date.now()}`,
        title: document.getElementById("galTitle").value.trim(),
        category: document.getElementById("galCat").value.trim(),
        date: document.getElementById("galDate").value.trim(),
        photographer: document.getElementById("galPhotographer").value.trim(),
        photoCount: document.getElementById("galCount").value.trim(),
        image: document.getElementById("galImageUrl").value.trim(),
        featured: existing?.featured || false,
        caption: document.getElementById("galCaption").value.trim()
      };

      if (isEdit) {
        cmsData.galleryData = cmsData.galleryData.map((g) => (g.id === galleryId ? payload : g));
      } else {
        cmsData.galleryData.unshift(payload);
      }
      saveCmsAndSync();
      closeDetailModal();
      renderGalleryFilters();
      renderGalleryGrid();
      renderStatsAndOverview();
      showToast(`Album "${payload.title}" berjaya disimpan.`);
    });
  }

  // ==========================================================================
  // Render Stats & 6-Card Overview Grid (Live Counts)
  // ==========================================================================
  function renderStatsAndOverview() {
    const count = staffDirectory.length;
    const statsBar = document.getElementById("statsBar");
    statsBar.innerHTML = cmsData.statsData
      .map((s) => {
        const val = s.id === "staf" ? String(count) : s.value;
        return `
        <div class="stat-item">
          <div class="stat-badge">${icons[s.icon] || icons.star}</div>
          <div class="stat-info">
            <strong>${escapeHtml(val)}</strong>
            <span>${escapeHtml(s.label)}</span>
          </div>
        </div>`;
      })
      .join("");

    const modulesGrid = document.getElementById("modulesGrid");
    modulesGrid.innerHTML = modulesSummary
      .map((m) => {
        let meta = m.meta;
        if (m.id === "direktori-staf") meta = `${count} Staf Berdaftar`;
        if (m.id === "polisi-jabatan") meta = `${cmsData.policiesData.length} Dokumen Rasmi`;
        if (m.id === "program-jabatan") meta = `${cmsData.programsData.length} Program Utama`;
        if (m.id === "kursus-jabatan") meta = `${cmsData.coursesData.length} Modul Latihan`;
        if (m.id === "galeri-jabatan") meta = `${cmsData.galleryData.length} Album Terpilih`;
        return `
        <a href="#${m.id}" class="module-card">
          <div class="module-card-top">
            <div class="module-icon-box ${m.colorClass}">
              ${icons[m.icon]}
            </div>
            <div>
              <h3>${escapeHtml(m.title)}</h3>
              <p>${escapeHtml(m.desc)}</p>
            </div>
          </div>
          <div class="module-card-footer">
            <span class="module-meta">${escapeHtml(meta)}</span>
            <span class="module-arrow">${icons.chevronRight}</span>
          </div>
        </a>`;
      })
      .join("");
  }

  // ==========================================================================
  // MODUL 1: Senarai Nama Staf
  // ==========================================================================
  function renderStaffFilters() {
    const units = ["Semua", ...departmentUnits];
    const container = document.getElementById("staffUnitFilters");
    container.innerHTML = units
      .map(
        (u) => `
        <button type="button" class="filter-pill ${filters.staffUnit === u ? "active" : ""}" data-unit="${escapeHtml(u)}">
          ${escapeHtml(u)}
        </button>`
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.staffUnit = btn.dataset.unit;
        renderStaffFilters();
        renderStaffList();
      });
    });
  }

  function renderStaffList() {
    const container = document.getElementById("staffContainer");

    if (!staffDirectory.length) {
      container.innerHTML = `
        <div class="empty-state">
          <div style="width:56px; height:56px; border-radius:16px; background:var(--teal-50); color:var(--teal-600); display:grid; place-items:center; margin:0 auto 14px;">
            ${icons.users}
          </div>
          <h3 style="font-size:1.15rem; color:var(--ink-primary); margin-bottom:6px;">Belum Ada Staf Berdaftar</h3>
          <p style="max-width:480px; margin:0 auto 18px; font-size:0.9rem;">
            Semua akaun demo telah dipadamkan. Klik butang di bawah untuk membuka pop-up pendaftaran staf Jabatan Kecemasan &amp; Trauma Hospital Baling.
          </p>
          <button type="button" class="btn btn-primary btn-sm" id="emptyRegisterStaffBtn">+ Daftar Masuk Staff</button>
        </div>`;
      document.getElementById("emptyRegisterStaffBtn").addEventListener("click", () => openAuthRegisterModal("register"));
      return;
    }

    const q = filters.staffQuery.trim().toLowerCase();
    const list = staffDirectory.filter((s) => {
      const matchUnit = filters.staffUnit === "Semua" || s.unit === filters.staffUnit;
      const matchQuery =
        !q ||
        s.name.toLowerCase().includes(q) ||
        s.role.toLowerCase().includes(q) ||
        s.unit.toLowerCase().includes(q) ||
        s.grade.toLowerCase().includes(q) ||
        (s.skills || []).some((sk) => sk.toLowerCase().includes(q));
      return matchUnit && matchQuery;
    });

    if (!list.length) {
      container.innerHTML = `<div class="empty-state">Tiada rekod staf ditemui bagi tapisan atau carian semasa. Cuba kata kunci atau unit lain.</div>`;
      return;
    }

    if (filters.staffView === "grid") {
      container.innerHTML = `<div class="staff-grid">${list
        .map(
          (s) => `
          <article class="staff-card" data-staff-id="${escapeHtml(s.id)}" tabindex="0">
            <div class="staff-card-head">
              <div class="avatar-circle" style="background:${s.color};">${escapeHtml(s.initials)}</div>
              <span class="badge badge-${s.statusTone}">
                <span class="badge-dot"></span>${escapeHtml(s.status)}
              </span>
            </div>
            <h3 class="staff-name">${escapeHtml(s.name)}</h3>
            <div class="staff-role">${escapeHtml(s.role)} (${escapeHtml(s.grade)})</div>
            <div class="staff-unit">${escapeHtml(s.unit)} &bull; ${escapeHtml(s.orgRole || "Ahli Unit")}</div>
            <div class="staff-tags">
              ${(s.skills || []).map((sk) => `<span class="tag-chip">${escapeHtml(sk)}</span>`).join("")}
            </div>
            <div class="staff-contact-row">
              <span>${s.ext ? `Samb. <strong>${escapeHtml(s.ext)}</strong>` : "Tiada samb."}</span>
              <span style="color:var(--teal-600); font-weight:600;">${isAdmin ? "Lihat / Sunting" : "Lihat Profil"} &rarr;</span>
            </div>
          </article>`
        )
        .join("")}</div>`;
    } else {
      container.innerHTML = `
        <div class="staff-table-wrap">
          <table class="staff-table">
            <thead>
              <tr>
                <th>Nama &amp; Emel</th>
                <th>Jawatan &amp; Gred</th>
                <th>Unit / Zon</th>
                <th>Sambungan</th>
                <th>Status</th>
                <th>Tindakan</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map(
                  (s) => `
                <tr>
                  <td>
                    <div style="display:flex; align-items:center; gap:12px;">
                      <div class="avatar-circle" style="width:38px; height:38px; border-radius:11px; font-size:0.82rem; background:${s.color};">${escapeHtml(s.initials)}</div>
                      <div>
                        <strong style="display:block;">${escapeHtml(s.name)}</strong>
                        <span style="font-size:0.78rem; color:var(--ink-muted);">${escapeHtml(s.email || "Tiada emel")}</span>
                      </div>
                    </div>
                  </td>
                  <td>${escapeHtml(s.role)} <span class="tag-chip">${escapeHtml(s.grade)}</span></td>
                  <td>${escapeHtml(s.unit)}</td>
                  <td>${s.ext ? `Ext. ${escapeHtml(s.ext)}` : "—"}</td>
                  <td><span class="badge badge-${s.statusTone}"><span class="badge-dot"></span>${escapeHtml(s.status)}</span></td>
                  <td><button type="button" class="btn btn-outline btn-sm" data-staff-id="${escapeHtml(s.id)}">Profil</button></td>
                </tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>`;
    }

    container.querySelectorAll("[data-staff-id]").forEach((el) => {
      el.addEventListener("click", () => openStaffModal(el.dataset.staffId));
    });
  }

  function openStaffModal(staffId) {
    const s = staffDirectory.find((item) => item.id === staffId);
    if (!s) return;

    openDetailModal(`
      <div style="display:flex; align-items:center; gap:18px; margin-bottom:20px; flex-wrap:wrap;">
        <div class="avatar-circle" style="width:72px; height:72px; font-size:1.5rem; border-radius:20px; background:${s.color};">${escapeHtml(s.initials)}</div>
        <div>
          <span class="badge badge-${s.statusTone}" style="margin-bottom:8px;"><span class="badge-dot"></span>${escapeHtml(s.status)}</span>
          <h2 style="font-size:1.45rem; margin-bottom:4px;">${escapeHtml(s.name)}</h2>
          <p style="color:var(--teal-600); font-weight:600; font-size:0.95rem;">${escapeHtml(s.role)} &bull; Gred ${escapeHtml(s.grade)}</p>
        </div>
      </div>

      <p style="color:var(--ink-secondary); margin-bottom:20px; line-height:1.7;">${escapeHtml(s.bio)}</p>

      <div style="display:grid; grid-template-columns:repeat(auto-fit, minmax(210px, 1fr)); gap:12px; margin-bottom:20px;">
        <div style="background:var(--bg-soft); padding:14px; border-radius:14px; border:1px solid var(--border-light);">
          <span style="font-size:0.74rem; color:var(--ink-muted); display:block;">Unit / Zon &amp; Hierarki</span>
          <strong style="font-size:0.9rem;">${escapeHtml(s.unit)} (${escapeHtml(s.orgRole || "Ahli Unit")})</strong>
        </div>
        <div style="background:var(--bg-soft); padding:14px; border-radius:14px; border:1px solid var(--border-light);">
          <span style="font-size:0.74rem; color:var(--ink-muted); display:block;">Lokasi Bertugas</span>
          <strong style="font-size:0.9rem;">${escapeHtml(s.room || s.unit)}</strong>
        </div>
        <div style="background:var(--bg-soft); padding:14px; border-radius:14px; border:1px solid var(--border-light);">
          <span style="font-size:0.74rem; color:var(--ink-muted); display:block;">Sambungan / Telefon</span>
          <strong style="font-size:0.9rem;">${s.ext ? `Ext. ${escapeHtml(s.ext)}` : "Belum dinyatakan"}</strong>
        </div>
        <div style="background:var(--bg-soft); padding:14px; border-radius:14px; border:1px solid var(--border-light);">
          <span style="font-size:0.74rem; color:var(--ink-muted); display:block;">Fokus / Tugas Semasa</span>
          <strong style="font-size:0.9rem;">${escapeHtml(s.currentProject || "Operasi Harian Jabatan")}</strong>
        </div>
      </div>

      <div style="margin-bottom:22px;">
        <span style="font-size:0.8rem; font-weight:700; display:block; margin-bottom:8px;">Bidang Kepakaran</span>
        <div class="staff-tags" style="margin:0;">
          ${(s.skills || []).map((sk) => `<span class="tag-chip">${escapeHtml(sk)}</span>`).join("")}
        </div>
      </div>

      <div style="display:flex; flex-wrap:wrap; gap:10px; justify-content:space-between; padding-top:16px; border-top:1px solid var(--border-light);">
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          ${
            s.email
              ? `<button type="button" class="btn btn-primary btn-sm" id="copyStaffEmailBtn">Salin Emel</button>
                 <a href="mailto:${escapeHtml(s.email)}" class="btn btn-outline btn-sm">Hantar Emel</a>`
              : ""
          }
        </div>
        <div style="display:flex; flex-wrap:wrap; gap:10px;">
          ${
            isAdmin
              ? `<button type="button" class="btn btn-outline btn-sm" id="editStaffProfileBtn">Kemaskini (Admin)</button>
                 <button type="button" class="btn btn-danger-outline btn-sm" id="deleteStaffProfileBtn">Padam Staf</button>`
              : `<button type="button" class="btn btn-outline btn-sm" id="adminUnlockEditBtn">Log Masuk Admin Untuk Sunting</button>`
          }
        </div>
      </div>
    `);

    const copyBtn = document.getElementById("copyStaffEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(s.email);
          showToast(`Emel ${s.email} berjaya disalin.`);
        } catch (_) {
          showToast(`Emel: ${s.email}`);
        }
      });
    }

    const editBtn = document.getElementById("editStaffProfileBtn");
    if (editBtn) {
      editBtn.addEventListener("click", () => openAuthRegisterModal("register", {}, s.id));
    }

    const delBtn = document.getElementById("deleteStaffProfileBtn");
    if (delBtn) {
      delBtn.addEventListener("click", () => {
        staffDirectory = staffDirectory.filter((item) => item.id !== s.id);
        saveStaffAndSync();
        closeDetailModal();
        renderStatsAndOverview();
        renderStaffList();
        renderOrgChart();
        showToast(`Rekod ${s.name} telah dipadamkan.`);
      });
    }

    const unlockBtn = document.getElementById("adminUnlockEditBtn");
    if (unlockBtn) {
      unlockBtn.addEventListener("click", () => openAuthRegisterModal("admin"));
    }
  }

  // ==========================================================================
  // MODUL 2: Polisi Jabatan
  // ==========================================================================
  function updatePolicyProgressUI() {
    const total = cmsData.policiesData.length || 1;
    const acked = appState.ackedPolicies.filter((id) => cmsData.policiesData.some((p) => p.id === id)).length;
    const pct = Math.round((acked / total) * 100);
    document.getElementById("policyAckSummary").textContent = `${acked} daripada ${cmsData.policiesData.length} polisi telah disahkan dibaca`;
    document.getElementById("policyProgressBar").style.width = `${pct}%`;
    document.getElementById("policyPercentText").textContent = `${pct}%`;
    document.getElementById("heroReadProgressBadge").textContent = `${acked}/${cmsData.policiesData.length} Polisi Disahkan (${pct}%)`;
  }

  function renderPolicyFilters() {
    const cats = ["Semua", ...new Set(cmsData.policiesData.map((p) => p.category))];
    const container = document.getElementById("policyCategoryFilters");
    container.innerHTML = cats
      .map(
        (c) => `
        <button type="button" class="filter-pill ${filters.policyCategory === c ? "active" : ""}" data-cat="${escapeHtml(c)}">
          ${escapeHtml(c)}
        </button>`
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.policyCategory = btn.dataset.cat;
        renderPolicyFilters();
        renderPoliciesList();
      });
    });
  }

  function renderPoliciesList() {
    updatePolicyProgressUI();
    const q = filters.policyQuery.trim().toLowerCase();
    const list = cmsData.policiesData.filter((p) => {
      const matchCat = filters.policyCategory === "Semua" || p.category === filters.policyCategory;
      const matchQuery =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.code.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });

    const container = document.getElementById("policiesContainer");
    if (!list.length) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">Tiada polisi ditemui untuk tapisan ini.</div>`;
      return;
    }

    container.innerHTML = list
      .map((p) => {
        const isAcked = appState.ackedPolicies.includes(p.id);
        return `
        <article class="policy-card">
          <div class="policy-card-meta">
            <span class="policy-code">${escapeHtml(p.code)} &bull; ${escapeHtml(p.version)}</span>
            <div style="display:flex; gap:6px; flex-wrap:wrap;">
              ${p.mandatory ? `<span class="badge badge-amber">Wajib Baca</span>` : `<span class="badge badge-teal">${escapeHtml(p.category)}</span>`}
              ${isAcked ? `<span class="badge badge-green">${icons.check} Disahkan</span>` : ""}
            </div>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.summary)}</p>
          <div class="policy-footer">
            <span>Kemaskini: ${escapeHtml(p.updatedAt)}</span>
            <button type="button" class="btn btn-outline btn-sm" data-policy-id="${escapeHtml(p.id)}">Baca SOP Penuh &rarr;</button>
          </div>
          ${
            isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="admin-mini-btn" data-edit-policy="${escapeHtml(p.id)}">Sunting</button>
                  <button type="button" class="admin-mini-btn danger" data-del-policy="${escapeHtml(p.id)}">Padam</button>
                 </div>`
              : ""
          }
        </article>`;
      })
      .join("");

    container.querySelectorAll("[data-policy-id]").forEach((btn) => {
      btn.addEventListener("click", () => openPolicyModal(btn.dataset.policyId));
    });
    container.querySelectorAll("[data-edit-policy]").forEach((btn) => {
      btn.addEventListener("click", () => openPolicyEditorModal(btn.dataset.editPolicy));
    });
    container.querySelectorAll("[data-del-policy]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cmsData.policiesData = cmsData.policiesData.filter((p) => p.id !== btn.dataset.delPolicy);
        saveCmsAndSync();
        renderPolicyFilters();
        renderPoliciesList();
        renderStatsAndOverview();
        showToast("Polisi telah dipadamkan.");
      });
    });
  }

  function openPolicyModal(policyId) {
    const p = cmsData.policiesData.find((item) => item.id === policyId);
    if (!p) return;
    const isAcked = appState.ackedPolicies.includes(p.id);

    openDetailModal(`
      <div style="display:flex; align-items:center; gap:10px; margin-bottom:10px; flex-wrap:wrap;">
        <span class="policy-code">${escapeHtml(p.code)} &bull; ${escapeHtml(p.version)}</span>
        <span class="badge badge-teal">${escapeHtml(p.category)}</span>
        ${p.mandatory ? `<span class="badge badge-amber">Pematuhan Wajib</span>` : ""}
      </div>
      <h2 style="font-size:1.45rem; margin-bottom:8px;">${escapeHtml(p.title)}</h2>
      <p style="font-size:0.84rem; color:var(--ink-muted); margin-bottom:18px;">
        Penyelaras Polisi: <strong>${escapeHtml(p.owner)}</strong> &bull; Tarikh Kemaskini: ${escapeHtml(p.updatedAt)}
      </p>
      <div style="background:var(--bg-soft); padding:16px; border-radius:16px; border:1px solid var(--border-light); margin-bottom:20px;">
        <strong style="font-size:0.85rem; display:block; margin-bottom:4px; color:var(--teal-700);">Ringkasan Eksekutif</strong>
        <p style="font-size:0.9rem; color:var(--ink-secondary);">${escapeHtml(p.summary)}</p>
      </div>

      <h4 style="font-size:0.95rem; margin-bottom:12px;">Fasal &amp; Ketetapan Utama:</h4>
      <ol style="padding-left:20px; display:flex; flex-direction:column; gap:10px; margin-bottom:24px; color:var(--ink-secondary); font-size:0.9rem;">
        ${p.clauses.map((c) => `<li>${escapeHtml(c)}</li>`).join("")}
      </ol>

      <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:12px; padding-top:16px; border-top:1px solid var(--border-light);">
        <span style="font-size:0.82rem; color:var(--ink-muted);">
          ${isAcked ? "Anda telah mengesahkan pemahaman dokumen ini." : "Klik butang untuk merekodkan pengesahan pembacaan."}
        </span>
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          ${isAdmin ? `<button type="button" class="btn btn-outline btn-sm" id="modalEditPolicyBtn">Sunting SOP</button>` : ""}
          <button type="button" class="btn ${isAcked ? "btn-outline" : "btn-primary"} btn-sm" id="ackPolicyBtn">
            ${isAcked ? "Batalkan Pengesahan" : "Sahkan Telah Baca Polisi"}
          </button>
        </div>
      </div>
    `);

    if (isAdmin) {
      document.getElementById("modalEditPolicyBtn").addEventListener("click", () => openPolicyEditorModal(p.id));
    }

    document.getElementById("ackPolicyBtn").addEventListener("click", () => {
      if (appState.ackedPolicies.includes(p.id)) {
        appState.ackedPolicies = appState.ackedPolicies.filter((id) => id !== p.id);
        showToast(`Pengesahan ${p.code} dibatalkan.`);
      } else {
        appState.ackedPolicies.push(p.id);
        showToast(`Terima kasih! ${p.code} disahkan telah dibaca.`);
      }
      saveJson(STATE_STORAGE_KEY, appState);
      renderPoliciesList();
      openPolicyModal(p.id);
    });
  }

  // ==========================================================================
  // MODUL 3: Program Jabatan
  // ==========================================================================
  function renderProgramFilters() {
    const statuses = ["Semua", "Akan Datang", "Sedang Berlangsung", "Selesai"];
    const container = document.getElementById("programStatusFilters");
    container.innerHTML = statuses
      .map(
        (st) => `
        <button type="button" class="filter-pill ${filters.programStatus === st ? "active" : ""}" data-status="${st}">
          ${st}
        </button>`
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.programStatus = btn.dataset.status;
        renderProgramFilters();
        renderProgramsList();
      });
    });
  }

  function renderProgramsList() {
    document.getElementById("programRsvpCount").textContent = `${appState.rsvpPrograms.length} Program Disertai`;
    const list = cmsData.programsData.filter((p) => filters.programStatus === "Semua" || p.status === filters.programStatus);
    const container = document.getElementById("programsContainer");

    if (!list.length) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">Tiada program ditemui untuk status ini.</div>`;
      return;
    }

    container.innerHTML = list
      .map((p) => {
        const joined = appState.rsvpPrograms.includes(p.id);
        return `
        <article class="program-card">
          <div class="program-banner">
            <div class="date-pill">
              <span class="day">${escapeHtml(p.day)}</span>
              <span class="month">${escapeHtml(p.month)}</span>
            </div>
            <div style="display:flex; flex-direction:column; align-items:flex-end; gap:6px;">
              <span class="badge badge-${p.statusTone}">${escapeHtml(p.status)}</span>
              <span class="tag-chip">${escapeHtml(p.category)}</span>
            </div>
          </div>
          <div class="program-body">
            <h3>${escapeHtml(p.title)}</h3>
            <p>${escapeHtml(p.summary)}</p>
            <div class="program-details-list">
              <div class="program-detail-row">${icons.clock} <span>${escapeHtml(p.dateFull)} &bull; ${escapeHtml(p.time)}</span></div>
              <div class="program-detail-row">${icons.pin} <span>${escapeHtml(p.location)}</span></div>
              <div class="program-detail-row">${icons.userCheck} <span>Penyelaras: ${escapeHtml(p.lead)}</span></div>
            </div>
            <div style="margin-top:auto; display:flex; gap:10px; align-items:center;">
              <button type="button" class="btn ${joined ? "btn-outline" : "btn-primary"} btn-sm" style="flex:1;" data-program-rsvp="${escapeHtml(p.id)}">
                ${p.status === "Selesai" ? "Lihat Laporan" : joined ? "Berdaftar (RSVP)" : "Sertai Program"}
              </button>
              <button type="button" class="btn btn-outline btn-sm" data-program-detail="${escapeHtml(p.id)}">Atur Cara</button>
            </div>
            ${
              isAdmin
                ? `<div class="card-admin-actions">
                    <button type="button" class="admin-mini-btn" data-edit-program="${escapeHtml(p.id)}">Sunting</button>
                    <button type="button" class="admin-mini-btn danger" data-del-program="${escapeHtml(p.id)}">Padam</button>
                   </div>`
                : ""
            }
          </div>
        </article>`;
      })
      .join("");

    container.querySelectorAll("[data-program-detail]").forEach((btn) => {
      btn.addEventListener("click", () => openProgramModal(btn.dataset.programDetail));
    });

    container.querySelectorAll("[data-program-rsvp]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const prog = cmsData.programsData.find((item) => item.id === btn.dataset.programRsvp);
        if (!prog) return;
        if (prog.status === "Selesai") {
          openProgramModal(prog.id);
          return;
        }
        toggleProgramRsvp(prog.id);
      });
    });

    container.querySelectorAll("[data-edit-program]").forEach((btn) => {
      btn.addEventListener("click", () => openProgramEditorModal(btn.dataset.editProgram));
    });

    container.querySelectorAll("[data-del-program]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cmsData.programsData = cmsData.programsData.filter((p) => p.id !== btn.dataset.delProgram);
        saveCmsAndSync();
        renderProgramsList();
        renderStatsAndOverview();
        showToast("Program telah dipadamkan.");
      });
    });
  }

  function toggleProgramRsvp(programId) {
    const prog = cmsData.programsData.find((p) => p.id === programId);
    if (!prog) return;
    if (appState.rsvpPrograms.includes(programId)) {
      appState.rsvpPrograms = appState.rsvpPrograms.filter((id) => id !== programId);
      showToast(`Penyertaan untuk "${prog.title}" dibatalkan.`);
    } else {
      appState.rsvpPrograms.push(programId);
      showToast(`Kehadiran RSVP anda untuk "${prog.title}" disahkan!`);
    }
    saveJson(STATE_STORAGE_KEY, appState);
    renderProgramsList();
  }

  function openProgramModal(programId) {
    const p = cmsData.programsData.find((item) => item.id === programId);
    if (!p) return;
    const joined = appState.rsvpPrograms.includes(p.id);

    openDetailModal(`
      <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
        <span class="badge badge-${p.statusTone}">${escapeHtml(p.status)}</span>
        <span class="badge badge-teal">${escapeHtml(p.category)}</span>
        <span class="badge badge-purple">${escapeHtml(p.quota)}</span>
      </div>
      <h2 style="font-size:1.45rem; margin-bottom:10px;">${escapeHtml(p.title)}</h2>
      <p style="color:var(--ink-secondary); margin-bottom:18px;">${escapeHtml(p.summary)}</p>

      <div style="background:var(--bg-soft); padding:16px; border-radius:16px; border:1px solid var(--border-light); margin-bottom:20px; display:grid; gap:8px; font-size:0.88rem;">
        <div><strong>Tarikh &amp; Masa:</strong> ${escapeHtml(p.dateFull)} (${escapeHtml(p.time)})</div>
        <div><strong>Lokasi:</strong> ${escapeHtml(p.location)}</div>
        <div><strong>Penyelaras:</strong> ${escapeHtml(p.lead)}</div>
      </div>

      <h4 style="font-size:0.95rem; margin-bottom:8px;">Objektif Program</h4>
      <ul style="padding-left:18px; margin-bottom:18px; color:var(--ink-secondary); font-size:0.88rem; display:grid; gap:6px;">
        ${(p.objectives || []).map((o) => `<li>${escapeHtml(o)}</li>`).join("")}
      </ul>

      <h4 style="font-size:0.95rem; margin-bottom:8px;">Atur Cara Tentatif</h4>
      <ul style="padding-left:18px; margin-bottom:24px; color:var(--ink-secondary); font-size:0.88rem; display:grid; gap:6px;">
        ${(p.agenda || []).map((a) => `<li>${escapeHtml(a)}</li>`).join("")}
      </ul>

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        ${
          p.status !== "Selesai"
            ? `<button type="button" class="btn ${joined ? "btn-outline" : "btn-primary"} btn-sm" id="modalProgramRsvpBtn">
                ${joined ? "Batalkan RSVP Kehadiran" : "Sahkan Kehadiran (RSVP)"}
               </button>`
            : `<span class="badge badge-blue">Program telah selesai dilaksanakan dengan jayanya.</span>`
        }
        ${isAdmin ? `<button type="button" class="btn btn-outline btn-sm" id="modalEditProgBtn">Sunting Program</button>` : ""}
      </div>
    `);

    const modalBtn = document.getElementById("modalProgramRsvpBtn");
    if (modalBtn) {
      modalBtn.addEventListener("click", () => {
        toggleProgramRsvp(p.id);
        openProgramModal(p.id);
      });
    }
    if (isAdmin) {
      document.getElementById("modalEditProgBtn").addEventListener("click", () => openProgramEditorModal(p.id));
    }
  }

  // ==========================================================================
  // MODUL 4: Kursus di Jabatan
  // ==========================================================================
  function renderCourseFilters() {
    const cats = ["Semua", ...new Set(cmsData.coursesData.map((c) => c.category))];
    const container = document.getElementById("courseCategoryFilters");
    container.innerHTML = cats
      .map(
        (c) => `
        <button type="button" class="filter-pill ${filters.courseCategory === c ? "active" : ""}" data-cat="${escapeHtml(c)}">
          ${escapeHtml(c)}
        </button>`
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.courseCategory = btn.dataset.cat;
        renderCourseFilters();
        renderCoursesList();
      });
    });
  }

  function renderCoursesList() {
    const enrolledObjs = cmsData.coursesData.filter((c) => appState.enrolledCourses.includes(c.id));
    const totalCpd = enrolledObjs.reduce((sum, c) => sum + Number(c.cpd || 0), 0);
    document.getElementById("myCoursesBadge").textContent = `${enrolledObjs.length} Kursus Berdaftar • ${totalCpd} Jam CPD`;

    const list = cmsData.coursesData.filter((c) => filters.courseCategory === "Semua" || c.category === filters.courseCategory);
    const container = document.getElementById("coursesContainer");

    if (!list.length) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">Tiada kursus ditemui untuk kategori ini.</div>`;
      return;
    }

    container.innerHTML = list
      .map((c) => {
        const enrolled = appState.enrolledCourses.includes(c.id);
        const effectiveSeatsLeft = enrolled ? Math.max(0, c.seatsLeft - 1) : c.seatsLeft;
        const filledPct = Math.min(100, Math.round(((c.totalSeats - effectiveSeatsLeft) / Math.max(1, c.totalSeats)) * 100));

        return `
        <article class="course-card">
          <div class="course-top">
            <span class="badge badge-teal">${escapeHtml(c.category)}</span>
            <span class="cpd-pill">${escapeHtml(c.cpd)} Jam CPD</span>
          </div>
          <h3>${escapeHtml(c.title)}</h3>
          <p>${escapeHtml(c.summary)}</p>
          <div class="program-details-list">
            <div class="program-detail-row">${icons.clock} <span>${escapeHtml(c.nextDate)} &bull; ${escapeHtml(c.mode)}</span></div>
            <div class="program-detail-row">${icons.userCheck} <span>Penceramah: ${escapeHtml(c.instructor)}</span></div>
          </div>
          <div class="seat-meter">
            <div class="seat-labels">
              <span>Tahap: ${escapeHtml(c.level)}</span>
              <span>Baki ${effectiveSeatsLeft} / ${c.totalSeats} tempat</span>
            </div>
            <div class="seat-track"><div class="seat-fill" style="width:${filledPct}%"></div></div>
          </div>
          <div style="margin-top:auto; display:flex; gap:10px;">
            <button type="button" class="btn ${enrolled ? "btn-outline" : "btn-primary"} btn-sm" style="flex:1;" data-course-enroll="${escapeHtml(c.id)}">
              ${enrolled ? "Telah Didaftar" : "Daftar Kursus"}
            </button>
            <button type="button" class="btn btn-outline btn-sm" data-course-detail="${escapeHtml(c.id)}">Silibus</button>
          </div>
          ${
            isAdmin
              ? `<div class="card-admin-actions">
                  <button type="button" class="admin-mini-btn" data-edit-course="${escapeHtml(c.id)}">Sunting</button>
                  <button type="button" class="admin-mini-btn danger" data-del-course="${escapeHtml(c.id)}">Padam</button>
                 </div>`
              : ""
          }
        </article>`;
      })
      .join("");

    container.querySelectorAll("[data-course-enroll]").forEach((btn) => {
      btn.addEventListener("click", () => toggleCourseEnroll(btn.dataset.courseEnroll));
    });

    container.querySelectorAll("[data-course-detail]").forEach((btn) => {
      btn.addEventListener("click", () => openCourseModal(btn.dataset.courseDetail));
    });

    container.querySelectorAll("[data-edit-course]").forEach((btn) => {
      btn.addEventListener("click", () => openCourseEditorModal(btn.dataset.editCourse));
    });

    container.querySelectorAll("[data-del-course]").forEach((btn) => {
      btn.addEventListener("click", () => {
        cmsData.coursesData = cmsData.coursesData.filter((c) => c.id !== btn.dataset.delCourse);
        saveCmsAndSync();
        renderCourseFilters();
        renderCoursesList();
        renderStatsAndOverview();
        showToast("Kursus telah dipadamkan.");
      });
    });
  }

  function toggleCourseEnroll(courseId) {
    const c = cmsData.coursesData.find((item) => item.id === courseId);
    if (!c) return;
    if (appState.enrolledCourses.includes(courseId)) {
      appState.enrolledCourses = appState.enrolledCourses.filter((id) => id !== courseId);
      showToast(`Pendaftaran kursus "${c.title}" dibatalkan.`);
    } else {
      appState.enrolledCourses.push(courseId);
      showToast(`Berjaya mendaftar "${c.title}" (+${c.cpd} Jam CPD)!`);
    }
    saveJson(STATE_STORAGE_KEY, appState);
    renderCoursesList();
  }

  function openCourseModal(courseId) {
    const c = cmsData.coursesData.find((item) => item.id === courseId);
    if (!c) return;
    const enrolled = appState.enrolledCourses.includes(c.id);

    openDetailModal(`
      <div style="display:flex; gap:8px; margin-bottom:10px; flex-wrap:wrap;">
        <span class="badge badge-teal">${escapeHtml(c.category)}</span>
        <span class="cpd-pill">${escapeHtml(c.cpd)} Jam Kredit CPD</span>
        <span class="badge badge-purple">${escapeHtml(c.mode)}</span>
      </div>
      <h2 style="font-size:1.45rem; margin-bottom:8px;">${escapeHtml(c.title)}</h2>
      <p style="color:var(--ink-secondary); margin-bottom:18px;">${escapeHtml(c.summary)}</p>

      <div style="background:var(--bg-soft); padding:16px; border-radius:16px; border:1px solid var(--border-light); margin-bottom:20px; display:grid; gap:8px; font-size:0.88rem;">
        <div><strong>Tarikh Sesi Seterusnya:</strong> ${escapeHtml(c.nextDate)}</div>
        <div><strong>Fasilitator / Penceramah:</strong> ${escapeHtml(c.instructor)}</div>
        <div><strong>Tahap Kursus:</strong> ${escapeHtml(c.level)}</div>
      </div>

      <h4 style="font-size:0.95rem; margin-bottom:10px;">Silibus &amp; Modul Pembelajaran</h4>
      <ul style="padding-left:18px; margin-bottom:24px; color:var(--ink-secondary); font-size:0.88rem; display:grid; gap:8px;">
        ${(c.modules || []).map((m) => `<li>${escapeHtml(m)}</li>`).join("")}
      </ul>

      <div style="display:flex; gap:10px; flex-wrap:wrap;">
        <button type="button" class="btn ${enrolled ? "btn-outline" : "btn-primary"} btn-sm" id="modalCourseEnrollBtn">
          ${enrolled ? "Batalkan Pendaftaran Kursus" : "Sahkan Pendaftaran Kursus"}
        </button>
        ${isAdmin ? `<button type="button" class="btn btn-outline btn-sm" id="modalEditCourseBtn">Sunting Kursus</button>` : ""}
      </div>
    `);

    document.getElementById("modalCourseEnrollBtn").addEventListener("click", () => {
      toggleCourseEnroll(c.id);
      openCourseModal(c.id);
    });
    if (isAdmin) {
      document.getElementById("modalEditCourseBtn").addEventListener("click", () => openCourseEditorModal(c.id));
    }
  }

  // ==========================================================================
  // MODUL 5: Gallery Jabatan + Lightbox
  // ==========================================================================
  function renderGalleryFilters() {
    const cats = ["Semua", ...new Set(cmsData.galleryData.map((g) => g.category))];
    const container = document.getElementById("galleryCategoryFilters");
    container.innerHTML = cats
      .map(
        (c) => `
        <button type="button" class="filter-pill ${filters.galleryCategory === c ? "active" : ""}" data-cat="${escapeHtml(c)}">
          ${escapeHtml(c)}
        </button>`
      )
      .join("");

    container.querySelectorAll(".filter-pill").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.galleryCategory = btn.dataset.cat;
        renderGalleryFilters();
        renderGalleryGrid();
      });
    });
  }

  function renderGalleryGrid() {
    currentGalleryList = cmsData.galleryData.filter(
      (g) => filters.galleryCategory === "Semua" || g.category === filters.galleryCategory
    );
    document.getElementById("galleryCountLabel").textContent = `${currentGalleryList.length} Album Aktiviti`;

    const container = document.getElementById("galleryContainer");
    if (!currentGalleryList.length) {
      container.innerHTML = `<div class="empty-state" style="grid-column:1/-1;">Tiada album dalam kategori ini.</div>`;
      return;
    }

    container.innerHTML = currentGalleryList
      .map(
        (g, idx) => `
        <article class="gallery-item ${g.featured && filters.galleryCategory === "Semua" ? "featured" : ""}" data-gallery-idx="${idx}" tabindex="0">
          ${
            isAdmin
              ? `<div class="gallery-admin-bar">
                  <button type="button" class="admin-mini-btn" data-edit-gallery="${escapeHtml(g.id)}">Sunting</button>
                  <button type="button" class="admin-mini-btn danger" data-del-gallery="${escapeHtml(g.id)}">Padam</button>
                 </div>`
              : ""
          }
          <img src="${escapeHtml(g.image)}" alt="${escapeHtml(g.title)}" loading="lazy" />
          <div class="gallery-overlay">
            <span class="gallery-cat">${escapeHtml(g.category)}</span>
            <h4>${escapeHtml(g.title)}</h4>
            <span>${escapeHtml(g.date)} &bull; ${escapeHtml(g.photoCount)}</span>
          </div>
        </article>`
      )
      .join("");

    container.querySelectorAll("[data-gallery-idx]").forEach((el) => {
      el.addEventListener("click", (e) => {
        if (e.target.closest("[data-edit-gallery], [data-del-gallery]")) return;
        openLightbox(Number(el.dataset.galleryIdx));
      });
    });

    container.querySelectorAll("[data-edit-gallery]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        openGalleryEditorModal(btn.dataset.editGallery);
      });
    });

    container.querySelectorAll("[data-del-gallery]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        cmsData.galleryData = cmsData.galleryData.filter((g) => g.id !== btn.dataset.delGallery);
        saveCmsAndSync();
        renderGalleryFilters();
        renderGalleryGrid();
        renderStatsAndOverview();
        showToast("Album galeri telah dipadamkan.");
      });
    });
  }

  function openLightbox(idx) {
    currentLightboxIndex = idx;
    renderLightboxContent();
    lightboxModal.classList.add("open");
    lightboxModal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function navigateLightbox(step) {
    if (!currentGalleryList.length) return;
    currentLightboxIndex = (currentLightboxIndex + step + currentGalleryList.length) % currentGalleryList.length;
    renderLightboxContent();
  }

  function renderLightboxContent() {
    const item = currentGalleryList[currentLightboxIndex];
    if (!item) return;

    lightboxBody.innerHTML = `
      <div class="lightbox-img-wrap">
        <img src="${escapeHtml(item.image)}" alt="${escapeHtml(item.title)}" />
        <button type="button" class="lightbox-nav prev" id="lbPrev" aria-label="Gambar Sebelumnya">${icons.chevronLeft}</button>
        <button type="button" class="lightbox-nav next" id="lbNext" aria-label="Gambar Seterusnya">${icons.chevronRight}</button>
      </div>
      <div style="padding-top:16px;">
        <div style="display:flex; align-items:center; justify-content:space-between; flex-wrap:wrap; gap:10px; margin-bottom:8px;">
          <span class="gallery-cat" style="margin:0;">${escapeHtml(item.category)}</span>
          <span style="font-size:0.8rem; color:#9ec5ce;">${escapeHtml(item.date)} &bull; Jurufoto: ${escapeHtml(item.photographer)} &bull; ${escapeHtml(item.photoCount)}</span>
        </div>
        <h3 style="font-size:1.25rem; margin-bottom:6px; color:#ffffff;">${escapeHtml(item.title)}</h3>
        <p style="font-size:0.9rem; color:#cbe3e8;">${escapeHtml(item.caption)}</p>
      </div>
    `;

    document.getElementById("lbPrev").addEventListener("click", () => navigateLightbox(-1));
    document.getElementById("lbNext").addEventListener("click", () => navigateLightbox(1));
  }

  // ==========================================================================
  // MODUL 6: Carta Organisasi Dinamik
  // ==========================================================================
  function isHighlighted(staff) {
    const q = filters.orgQuery.trim().toLowerCase();
    if (!q || !staff) return false;
    return (
      staff.name.toLowerCase().includes(q) ||
      staff.role.toLowerCase().includes(q) ||
      staff.unit.toLowerCase().includes(q)
    );
  }

  function renderOrgChart() {
    const container = document.getElementById("orgTreeContainer");
    container.style.transform = `scale(${filters.orgZoom})`;

    const directors = staffDirectory.filter((s) => s.orgRole === "Ketua Jabatan");
    const deputies = staffDirectory.filter((s) => s.orgRole === "Timbalan Ketua Jabatan");
    const unitColumns = departmentUnits.filter((u) => u !== "Pengurusan Tertinggi");

    const directorHtml = directors.length
      ? directors
          .map(
            (d) => `
          <div class="org-node director ${isHighlighted(d) ? "highlighted" : ""}" data-org-staff="${escapeHtml(d.id)}">
            <div class="org-node-avatar">${escapeHtml(d.initials)}</div>
            <h4>${escapeHtml(d.name)}</h4>
            <div class="org-role">${escapeHtml(d.role)}</div>
            <span class="org-unit-tag">${escapeHtml(d.grade)} &bull; Ketua Jabatan</span>
          </div>`
          )
          .join("")
      : `<div class="org-node empty-placeholder" style="width:280px;" data-org-add-role="Ketua Jabatan" data-org-add-unit="Pengurusan Tertinggi">
          <div class="org-node-avatar" style="background:var(--teal-500);">+</div>
          <h4>Ketua Jabatan Belum Didaftar</h4>
          <div class="org-role">Klik untuk daftar Ketua Jabatan</div>
          <span class="org-unit-tag">Pengurusan Tertinggi</span>
        </div>`;

    const deputyHtml = deputies.length
      ? `<div class="org-connector-v"></div>
         <div class="org-level">
          ${deputies
            .map(
              (d) => `
            <div class="org-node deputy ${isHighlighted(d) ? "highlighted" : ""}" data-org-staff="${escapeHtml(d.id)}">
              <div class="org-node-avatar" style="background:${d.color};">${escapeHtml(d.initials)}</div>
              <h4>${escapeHtml(d.name)}</h4>
              <div class="org-role">${escapeHtml(d.role)}</div>
              <span class="org-unit-tag">${escapeHtml(d.grade)}</span>
            </div>`
            )
            .join("")}
        </div>`
      : "";

    container.innerHTML = `
      <div class="org-level">${directorHtml}</div>
      ${deputyHtml}
      <div class="org-connector-v"></div>
      <div class="org-branch-bar">
        ${unitColumns
          .map((unitName) => {
            const heads = staffDirectory.filter((s) => s.unit === unitName && s.orgRole === "Ketua Unit");
            const members = staffDirectory.filter(
              (s) => s.unit === unitName && s.orgRole !== "Ketua Unit" && s.orgRole !== "Ketua Jabatan" && s.orgRole !== "Timbalan Ketua Jabatan"
            );
            const primaryHead = heads[0];
            const allMembers = [...heads.slice(1), ...members];

            const headCard = primaryHead
              ? `<div class="org-node ${isHighlighted(primaryHead) ? "highlighted" : ""}" data-org-staff="${escapeHtml(primaryHead.id)}">
                  <div class="org-node-avatar" style="background:${primaryHead.color};">${escapeHtml(primaryHead.initials)}</div>
                  <h4>${escapeHtml(primaryHead.name)}</h4>
                  <div class="org-role">${escapeHtml(primaryHead.role)}</div>
                  <span class="org-unit-tag">${escapeHtml(unitName)}</span>
                </div>`
              : `<div class="org-node empty-placeholder" data-org-add-role="Ketua Unit" data-org-add-unit="${escapeHtml(unitName)}">
                  <div class="org-node-avatar" style="background:var(--teal-500);">+</div>
                  <h4>Ketua Unit Belum Didaftar</h4>
                  <div class="org-role">Klik untuk daftar penyelia</div>
                  <span class="org-unit-tag">${escapeHtml(unitName)}</span>
                </div>`;

            return `
            <div class="org-unit-col">
              ${headCard}
              ${
                filters.orgShowMembers
                  ? `<div class="org-submembers">
                      ${allMembers
                        .map(
                          (m) => `
                        <div class="org-mini-node ${isHighlighted(m) ? "highlighted" : ""}" data-org-staff="${escapeHtml(m.id)}">
                          <div class="org-mini-avatar" style="background:${m.color};">${escapeHtml(m.initials)}</div>
                          <div class="org-mini-info">
                            <strong>${escapeHtml(m.name)}</strong>
                            <span>${escapeHtml(m.role)} (${escapeHtml(m.grade)})</span>
                          </div>
                        </div>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>`;
          })
          .join("")}
      </div>
    `;

    container.querySelectorAll("[data-org-staff]").forEach((el) => {
      el.addEventListener("click", () => openStaffModal(el.dataset.orgStaff));
    });

    container.querySelectorAll("[data-org-add-role]").forEach((el) => {
      el.addEventListener("click", () =>
        openAuthRegisterModal("register", {
          orgRole: el.dataset.orgAddRole,
          unit: el.dataset.orgAddUnit
        })
      );
    });
  }

  // ==========================================================================
  // Feedback / Meja Bantuan Modal
  // ==========================================================================
  function openFeedbackModal() {
    openDetailModal(`
      <span class="eyebrow" style="margin-bottom:8px;">SALURAN TERUS WARGA JABATAN</span>
      <h2 style="font-size:1.5rem; margin-bottom:8px;">Meja Bantuan &amp; Cadangan Staf</h2>
      <p style="color:var(--ink-secondary); font-size:0.9rem; margin-bottom:20px;">
        Hantar pertanyaan polisi, permohonan sokongan ICT, atau cadangan program baharu terus kepada pentadbir jabatan.
      </p>
      <form id="feedbackForm">
        <div class="form-group">
          <label for="fbName">Nama Penuh Staf</label>
          <input type="text" id="fbName" class="form-control" placeholder="Masukkan nama penuh anda" required />
        </div>
        <div class="form-group">
          <label for="fbTopic">Kategori Urusan</label>
          <select id="fbTopic" class="form-control">
            <option>Pertanyaan Polisi &amp; Sumber Manusia</option>
            <option>Sokongan ICT &amp; Akses Sistem</option>
            <option>Cadangan Kursus / Program Jabatan</option>
            <option>Kemaskini Direktori / Carta Organisasi</option>
          </select>
        </div>
        <div class="form-group">
          <label for="fbMessage">Mesej / Butiran Terperinci</label>
          <textarea id="fbMessage" rows="4" class="form-control" placeholder="Nyatakan butiran pertanyaan atau cadangan anda..." required></textarea>
        </div>
        <button type="submit" class="btn btn-primary" style="width:100%;">Hantar Mesej ke Portal Jabatan</button>
      </form>
    `);

    document.getElementById("feedbackForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const sender = document.getElementById("fbName").value.trim();
      closeDetailModal();
      showToast(`Terima kasih ${sender}! Mesej anda telah direkodkan kepada pentadbir.`);
    });
  }

  // ==========================================================================
  // Event Bindings & Scroll Spy
  // ==========================================================================
  function initEventListeners() {
    // Delegated click handler so primary CTA/Admin buttons always respond reliably
    document.addEventListener("click", (e) => {
      if (e.target.closest("#heroRegisterStaffBtn, #staffAuthHeaderBtn, #addStaffToolbarBtn, #addStaffOrgBtn")) {
        openAuthRegisterModal("register");
        return;
      }
      if (e.target.closest("#mobileStaffAuthBtn")) {
        const drawer = document.getElementById("mobileNavDrawer");
        if (drawer) drawer.classList.remove("open");
        openAuthRegisterModal("register");
        return;
      }
      if (e.target.closest("#adminAuthHeaderBtn, #heroAdminLoginBtn")) {
        openAuthRegisterModal("admin");
        return;
      }
      if (e.target.closest("#mobileAdminAuthBtn")) {
        const drawer = document.getElementById("mobileNavDrawer");
        if (drawer) drawer.classList.remove("open");
        openAuthRegisterModal("admin");
        return;
      }
      if (e.target.closest("#openPortalBtn, #openFeedbackCtaBtn")) {
        openFeedbackModal();
        return;
      }
      const quickBtn = e.target.closest("[data-admin-quick]");
      if (quickBtn) {
        const action = quickBtn.dataset.adminQuick;
        if (action === "staff") openAuthRegisterModal("register");
        if (action === "policy") openPolicyEditorModal();
        if (action === "program") openProgramEditorModal();
        if (action === "course") openCourseEditorModal();
        if (action === "gallery") openGalleryEditorModal();
        if (action === "settings") openPortalSettingsModal();
        if (action === "sync") openCloudSyncModal();
        if (action === "logout") {
          setAdminSession(false);
          showToast("Anda telah log keluar daripada Mod Pentadbir.");
        }
      }
    });

    // Keyboard shortcut Ctrl+Shift+A / Cmd+Shift+A to open Admin Login
    document.addEventListener("keydown", (e) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === "a") {
        e.preventDefault();
        openAuthRegisterModal("admin");
      }
    });

    // Staff Search & View Toggle
    document.getElementById("staffSearchInput").addEventListener("input", (e) => {
      filters.staffQuery = e.target.value;
      renderStaffList();
    });

    document.querySelectorAll("[data-staff-view]").forEach((btn) => {
      btn.addEventListener("click", () => {
        filters.staffView = btn.dataset.staffView;
        document.querySelectorAll("[data-staff-view]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        renderStaffList();
      });
    });

    // Policy Search
    document.getElementById("policySearchInput").addEventListener("input", (e) => {
      filters.policyQuery = e.target.value;
      renderPoliciesList();
    });

    // Org Chart Controls
    document.getElementById("orgSearchInput").addEventListener("input", (e) => {
      filters.orgQuery = e.target.value;
      renderOrgChart();
    });

    document.getElementById("toggleUnitsBtn").addEventListener("click", (e) => {
      filters.orgShowMembers = !filters.orgShowMembers;
      e.target.textContent = filters.orgShowMembers ? "Sembunyikan Ahli Unit" : "Papar Semua Ahli Unit";
      renderOrgChart();
    });

    document.getElementById("zoomInBtn").addEventListener("click", () => {
      filters.orgZoom = Math.min(1.15, Number((filters.orgZoom + 0.1).toFixed(2)));
      document.getElementById("zoomLevelText").textContent = `${Math.round(filters.orgZoom * 100)}%`;
      renderOrgChart();
    });

    document.getElementById("zoomOutBtn").addEventListener("click", () => {
      filters.orgZoom = Math.max(0.75, Number((filters.orgZoom - 0.1).toFixed(2)));
      document.getElementById("zoomLevelText").textContent = `${Math.round(filters.orgZoom * 100)}%`;
      renderOrgChart();
    });

    // Mobile Menu Drawer
    const mobileDrawer = document.getElementById("mobileNavDrawer");
    const mobileMenuBtn = document.getElementById("mobileMenuBtn");
    if (mobileMenuBtn && mobileDrawer) {
      mobileMenuBtn.addEventListener("click", () => {
        mobileDrawer.classList.toggle("open");
      });
    }

    document.querySelectorAll("[data-nav-mobile]").forEach((link) => {
      link.addEventListener("click", () => {
        if (mobileDrawer) mobileDrawer.classList.remove("open");
      });
    });

    // Sticky Header Shadow & Scroll Spy
    const header = document.getElementById("siteHeader");
    const sections = ["utama", "direktori-staf", "polisi-jabatan", "program-jabatan", "kursus-jabatan", "galeri-jabatan", "carta-organisasi"];

    window.addEventListener("scroll", () => {
      header.classList.toggle("scrolled", window.scrollY > 18);

      let currentId = "utama";
      for (const id of sections) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) {
          currentId = id;
        }
      }

      document.querySelectorAll("[data-nav]").forEach((a) => {
        a.classList.toggle("active", a.dataset.nav === currentId);
      });
      document.querySelectorAll("[data-dock]").forEach((a) => {
        a.classList.toggle("active", a.dataset.dock === currentId);
      });
    });
  }

  function renderAll() {
    renderDepartmentBranding();
    renderStatsAndOverview();
    renderStaffFilters();
    renderStaffList();
    renderPolicyFilters();
    renderPoliciesList();
    renderProgramFilters();
    renderProgramsList();
    renderCourseFilters();
    renderCoursesList();
    renderGalleryFilters();
    renderGalleryGrid();
    renderOrgChart();
  }

  // Bootstrap Application (bind listeners first so buttons always respond)
  initEventListeners();
  syncAdminUI();
  renderAll();
  pullLatestPortalData(false);
  if (new URLSearchParams(window.location.search).get("admin") === "1") {
    openAuthRegisterModal("admin");
  }
})();
