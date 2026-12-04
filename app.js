// =====================================================================
// 1. SUPABASE KONFIGURĀCIJA — IELĪMĒ SAVAS ATSLĒGAS ŠEIT
// =====================================================================
const const SUPABASE_URL = "https://gcgbzqrhgtdvshttcovp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_czug7JnGiNbOt9a5P5G8_A_tX6JUnYF";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// =====================================================================
// 2. TULKOJUMI (LV / EN)
// =====================================================================
const I18N = {
  lv: {
    filter: "Filtrēt",
    filterTitle: "Filtrēt pēc kategorijas",
    allCategories: "Visas kategorijas",
    searchPlaceholder: "Meklēt vārdu, uzvārdu vai prasmi...",
    colName: "Vārds Uzvārds",
    colSkills: "Prasmes",
    colContacts: "Kontakti",
    colActions: "Darbības",
    loading: "Ielādē datus...",
    noResults: "Neviens ieraksts netika atrasts.",
    createTitle: "Pievienot savas prasmes",
    createSubtitle: "Aizpildi anketu, lai citi OVĢ skolēni un absolventi varētu tevi atrast.",
    firstName: "Vārds",
    firstNamePh: "Piem., Jānis",
    lastName: "Uzvārds",
    lastNamePh: "Piem., Bērziņš",
    contactLabel: "Kontakti (telefons vai e-pasts)",
    contactPh: "+371 20000000 vai vards@gmail.com",
    detectedPhone: "Atpazīts: Telefons",
    detectedEmail: "Atpazīts: E-pasts",
    skillsLabel: "Prasmes",
    chooseSkills: "Izvēlēties prasmes",
    submitBtn: "Iesniegt apstiprināšanai",
    submitting: "Nosūta...",
    back: "Atpakaļ",
    addCustomSkill: "Pievienot savu prasmi",
    customSkillPh: "Ieraksti savu prasmi...",
    add: "Pievienot",
    done: "Gatavs",
    navHome: "Sākums",
    navCreate: "Pievienot",
    navProfile: "Profils",
    profileTitle: "Mans profils",
    profileSubtitle: "Tava iesūtītā informācija šajā ierīcē",
    profileEmpty: "Tu vēl neesi pievienojis savas prasmes šajā ierīcē.",
    profileGoCreate: "Pievienot prasmes tagad",
    profileClear: "Dzēst lokālo profilu",
    statusLabel: "Statuss",
    statusPending: "Gaida administratora apstiprinājumu",
    statusApproved: "Apstiprināts un redzams lapā",
    errFillAll: "Lūdzu, aizpildi vārdu, uzvārdu, kontaktus un izvēlies vismaz vienu prasmi.",
    errInvalidContact: "Lūdzu, ievadi derīgu telefona numuru vai e-pasta adresi.",
    errSubmit: "Radās kļūda saglabājot. Pārbaudi interneta savienojumu vai Supabase atslēgas.",
    successSubmit: "Paldies! Tavs pieteikums ir saņemts un parādīsies publiskajā lapā pēc administratora apstiprināšanas.",
    backToSite: "Lapa",
    adminPanel: "OVĢ Admin",
    logout: "Iziet",
    adminLoginTitle: "Administratora pieslēgšanās",
    adminLoginSubtitle: "Pieslēdzies ar savu Supabase administratora kontu.",
    email: "E-pasts",
    password: "Parole",
    loginBtn: "Pieslēgties",
    loginError: "Nepareizs e-pasts vai parole.",
    tabPending: "Gaidošie",
    tabApproved: "Apstiprinātie",
    tabAll: "Visi",
    confirmDelete: "Vai tiešām vēlies dzēst šo ierakstu?",
    customCategory: "Citas prasmes"
  },
  en: {
    filter: "Filter",
    filterTitle: "Filter by category",
    allCategories: "All categories",
    searchPlaceholder: "Search name, surname, or skill...",
    colName: "Name Surname",
    colSkills: "Skills",
    colContacts: "Contacts",
    colActions: "Actions",
    loading: "Loading data...",
    noResults: "No entries found.",
    createTitle: "Add your skills",
    createSubtitle: "Fill out the form so other OVĢ students and alumni can find you.",
    firstName: "First Name",
    firstNamePh: "e.g., Janis",
    lastName: "Last Name",
    lastNamePh: "e.g., Berzins",
    contactLabel: "Contacts (phone or email)",
    contactPh: "+371 20000000 or name@gmail.com",
    detectedPhone: "Detected: Phone",
    detectedEmail: "Detected: Email",
    skillsLabel: "Skills",
    chooseSkills: "Choose skills",
    submitBtn: "Submit for approval",
    submitting: "Submitting...",
    back: "Back",
    addCustomSkill: "Add custom skill",
    customSkillPh: "Type your skill...",
    add: "Add",
    done: "Done",
    navHome: "Home",
    navCreate: "Add",
    navProfile: "Profile",
    profileTitle: "My Profile",
    profileSubtitle: "Your submitted information on this device",
    profileEmpty: "You haven't added your skills on this device yet.",
    profileGoCreate: "Add skills now",
    profileClear: "Clear local profile",
    statusLabel: "Status",
    statusPending: "Pending admin approval",
    statusApproved: "Approved & live on site",
    errFillAll: "Please fill in first name, last name, contact, and select at least one skill.",
    errInvalidContact: "Please enter a valid phone number or email address.",
    errSubmit: "Error saving data. Check your internet connection or Supabase keys.",
    successSubmit: "Thank you! Your submission has been received and will appear publicly once approved by an admin.",
    backToSite: "Site",
    adminPanel: "OVĢ Admin",
    logout: "Logout",
    adminLoginTitle: "Admin Login",
    adminLoginSubtitle: "Sign in with your Supabase administrator account.",
    email: "Email",
    password: "Password",
    loginBtn: "Sign In",
    loginError: "Invalid email or password.",
    tabPending: "Pending",
    tabApproved: "Approved",
    tabAll: "All",
    confirmDelete: "Are you sure you want to delete this entry?",
    customCategory: "Other Skills"
  }
};

// =====================================================================
// 3. DAUDZLĪMEŅU PRASMJU KATALOGS (Kategorija -> Apakškategorija -> Prasmes)
// =====================================================================
const SKILL_TREE = [
  {
    id: "it",
    lv: "IT & Tehnoloģijas",
    en: "IT & Technology",
    subcategories: [
      {
        id: "it_dev",
        lv: "Programmatūras izstrāde",
        en: "Software Development",
        skills: [
          { id: "it_web", lv: "Mājaslapu izstrāde (HTML/CSS/JS)", en: "Web Development (HTML/CSS/JS)" },
          { id: "it_python", lv: "Python programmēšana", en: "Python Programming" },
          { id: "it_mobile", lv: "Mobilo lietotņu izstrāde", en: "Mobile App Development" },
          { id: "it_games", lv: "Spēļu izstrāde", en: "Game Development" }
        ]
      },
      {
        id: "it_support",
        lv: "Datori un tehnika",
        en: "Computers & Hardware",
        skills: [
          { id: "it_pc_repair", lv: "Datoru remonts un komplektēšana", en: "PC Repair & Building" },
          { id: "it_3dprint", lv: "3D modelēšana un drukāšana", en: "3D Modeling & Printing" },
          { id: "it_ai", lv: "MI (AI) rīki un automatizācija", en: "AI Tools & Automation" }
        ]
      }
    ]
  },
  {
    id: "study",
    lv: "Mācības & Zinātne",
    en: "Studies & Science",
    subcategories: [
      {
        id: "study_stem",
        lv: "Eksaktie priekšmeti",
        en: "STEM Subjects",
        skills: [
          { id: "study_math", lv: "Matemātikas privātstundas", en: "Math Tutoring" },
          { id: "study_physics", lv: "Fizikas palīdzība", en: "Physics Tutoring" },
          { id: "study_chem", lv: "Ķīmijas palīdzība", en: "Chemistry Tutoring" },
          { id: "study_bio", lv: "Bioloģijas palīdzība", en: "Biology Tutoring" }
        ]
      },
      {
        id: "study_lang",
        lv: "Valodas un teksti",
        en: "Languages & Writing",
        skills: [
          { id: "study_en", lv: "Angļu valodas konsultācijas", en: "English Tutoring" },
          { id: "study_de", lv: "Vācu valodas konsultācijas", en: "German Tutoring" },
          { id: "study_essay", lv: "Eseju un ZPD rediģēšana", en: "Essay & Research Paper Editing" }
        ]
      }
    ]
  },
  {
    id: "creative",
    lv: "Radošais & Dizains",
    en: "Creative & Design",
    subcategories: [
      {
        id: "creative_visual",
        lv: "Grafika un foto",
        en: "Graphics & Photo",
        skills: [
          { id: "cr_graphic", lv: "Grafiskais dizains / Logo", en: "Graphic Design / Logos" },
          { id: "cr_photo", lv: "Fotografēšana", en: "Photography" },
          { id: "cr_video", lv: "Video filmēšana un montāža", en: "Videography & Editing" },
          { id: "cr_draw", lv: "Zīmēšana un ilustrācijas", en: "Drawing & Illustration" }
        ]
      },
      {
        id: "creative_social",
        lv: "Sociālie tīkli",
        en: "Social Media",
        skills: [
          { id: "cr_smm", lv: "Sociālo tīklu saturs (SMM)", en: "Social Media Content (SMM)" },
          { id: "cr_pres", lv: "Prezentāciju dizains", en: "Presentation Design" }
        ]
      }
    ]
  },
  {
    id: "sports",
    lv: "Sports",
    en: "Sports",
    subcategories: [
      {
        id: "sports_team",
        lv: "Komandu un individuālie sporta veidi",
        en: "Team & Individual Sports",
        skills: [
          { id: "sp_basket", lv: "Basketbola treniņi", en: "Basketball Coaching" },
          { id: "sp_volley", lv: "Volejbola treniņi", en: "Volleyball Coaching" },
          { id: "sp_fitness", lv: "Fitnesa un spēka treniņi", en: "Fitness & Strength Training" },
          { id: "sp_run", lv: "Skriešanas treniņi", en: "Running Coaching" },
          { id: "sp_chess", lv: "Šaha apmācība", en: "Chess Coaching" }
        ]
      }
    ]
  },
  {
    id: "practical",
    lv: "Remonts & Praktiskie darbi",
    en: "Repair & Practical Work",
    subcategories: [
      {
        id: "prac_home",
        lv: "Māja un tehnika",
        en: "Home & Mechanics",
        skills: [
          { id: "pr_bike", lv: "Velosipēdu remonts", en: "Bicycle Repair" },
          { id: "pr_wood", lv: "Galdniecība un kokapstrāde", en: "Woodworking" },
          { id: "pr_auto", lv: "Auto apkope un diagnostika", en: "Car Maintenance" },
          { id: "pr_garden", lv: "Dārza un pagalma darbi", en: "Gardening & Yard Work" }
        ]
      }
    ]
  },
  {
    id: "music",
    lv: "Mūzika & Pasākumi",
    en: "Music & Events",
    subcategories: [
      {
        id: "music_play",
        lv: "Mūzika un skaņa",
        en: "Music & Audio",
        skills: [
          { id: "mu_guitar", lv: "Ģitāras spēle / apmācība", en: "Guitar Playing / Lessons" },
          { id: "mu_piano", lv: "Klavierspēle / apmācība", en: "Piano Playing / Lessons" },
          { id: "mu_dj", lv: "DJ un pasākumu apskaņošana", en: "DJ & Event Sound" },
          { id: "mu_host", lv: "Pasākumu vadīšana", en: "Event Hosting / MC" }
        ]
      }
    ]
  }
];

// Palīgkarte ātrai prasmju tulkošanai un kategorijas noteikšanai
const SKILL_LOOKUP = {};
SKILL_TREE.forEach((cat) => {
  cat.subcategories.forEach((sub) => {
    sub.skills.forEach((sk) => {
      SKILL_LOOKUP[sk.id] = { lv: sk.lv, en: sk.en, categoryId: cat.id };
    });
  });
});

// =====================================================================
// 4. STĀVOKLIS UN PALĪGFUNKCIJAS
// =====================================================================
let currentLang = localStorage.getItem("ovg_lang") || "lv";
let approvedEntries = [];
let adminEntries = [];
let activeCategoryFilter = "all";
let adminStatusFilter = "pending";
let selectedSkills = []; // Masīvs ar prasmju ID vai "custom:Teksts"
let modalNavState = { level: 0, catId: null, subId: null };

function t(key) {
  return (I18N[currentLang] && I18N[currentLang][key]) || key;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function formatSkillLabel(skillToken) {
  if (skillToken.startsWith("custom:")) {
    return skillToken.slice(7);
  }
  const found = SKILL_LOOKUP[skillToken];
  return found ? found[currentLang] : skillToken;
}

function getCategoryLabel(catId) {
  if (catId === "custom") return t("customCategory");
  const cat = SKILL_TREE.find((c) => c.id === catId);
  return cat ? cat[currentLang] : catId;
}

function detectContactType(value) {
  const clean = value.trim();
  if (!clean) return null;
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) return "email";
  const digits = clean.replace(/[\s\-()]/g, "");
  if (/^\+?\d{7,15}$/.test(digits)) return "phone";
  return null;
}

function renderContactLink(contact) {
  const clean = String(contact || "").trim();
  const safeText = escapeHtml(clean);
  if (clean.includes("@")) {
    return `<a href="mailto:${encodeURIComponent(clean)}" class="contact-link">✉ ${safeText}</a>`;
  }
  const telHref = clean.replace(/[^\d+]/g, "");
  return `<a href="tel:${escapeHtml(telHref)}" class="contact-link">☎ ${safeText}</a>`;
}

function applyTranslations() {
  document.documentElement.lang = currentLang;
  const langLabel = document.getElementById("lang-label");
  if (langLabel) langLabel.textContent = currentLang.toUpperCase();

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPlaceholder);
  });

  if (document.body.dataset.page === "public") {
    renderPublicTable();
    renderSelectedSkillChips();
    renderProfileView();
    updateActiveFilterBar();
    updateContactHint();
  } else if (document.body.dataset.page === "admin") {
    renderAdminTable();
  }
}

function toggleLanguage() {
  currentLang = currentLang === "lv" ? "en" : "lv";
  localStorage.setItem("ovg_lang", currentLang);
  applyTranslations();
}

// =====================================================================
// 5. PUBLISKĀ LAPA (index.html)
// =====================================================================
function initPublicPage() {
  // Hide-on-scroll logo animācija
  const header = document.getElementById("main-header");
  let lastScrollY = window.scrollY;
  window.addEventListener("scroll", () => {
    const currentY = window.scrollY;
    if (currentY > lastScrollY && currentY > 45) {
      header.classList.add("header-hidden");
    } else {
      header.classList.remove("header-hidden");
    }
    lastScrollY = currentY;
  }, { passive: true });

  // Apakšējā navigācija
  document.querySelectorAll(".bottom-nav .nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchView(btn.dataset.target);
    });
  });

  // Valodas pārslēdzējs
  document.getElementById("btn-lang-toggle").addEventListener("click", toggleLanguage);

  // Dzīvā meklēšana
  document.getElementById("home-search").addEventListener("input", renderPublicTable);

  // Filtra modālais logs
  document.getElementById("btn-open-filter").addEventListener("click", openFilterModal);
  document.getElementById("btn-clear-filter").addEventListener("click", () => {
    activeCategoryFilter = "all";
    updateActiveFilterBar();
    renderPublicTable();
  });

  // Modālo logu aizvēršana
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(btn.dataset.closeModal).classList.add("hidden");
    });
  });
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (e) => {
      if (e.target === overlay) overlay.classList.add("hidden");
    });
  });

  // Prasmju daudzlīmeņu modālais logs
  document.getElementById("btn-open-skills-modal").addEventListener("click", openSkillsModal);
  document.getElementById("btn-skills-back").addEventListener("click", handleSkillsModalBack);
  document.getElementById("btn-done-skills").addEventListener("click", () => {
    document.getElementById("skills-modal").classList.add("hidden");
  });
  document.getElementById("btn-toggle-custom-skill").addEventListener("click", () => {
    const row = document.getElementById("custom-skill-input-row");
    row.classList.toggle("hidden");
    if (!row.classList.contains("hidden")) {
      document.getElementById("input-custom-skill").focus();
    }
  });
  document.getElementById("btn-save-custom-skill").addEventListener("click", addCustomSkill);
  document.getElementById("input-custom-skill").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addCustomSkill();
    }
  });

  // Kontaktu automātiskā atpazīšana
  document.getElementById("input-contact").addEventListener("input", updateContactHint);

  // Formas iesniegšana
  document.getElementById("create-skill-form").addEventListener("submit", handleFormSubmit);

  applyTranslations();
  loadApprovedEntries();
}

function switchView(targetId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(targetId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".bottom-nav .nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === targetId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (targetId === "view-profile") {
    renderProfileView();
  }
}

async function loadApprovedEntries() {
  const tbody = document.getElementById("public-table-body");
  tbody.innerHTML = `<tr><td colspan="3" class="table-state">${escapeHtml(t("loading"))}</td></tr>`;

  const { data, error } = await sb
    .from("ovg_skills")
    .select("id, first_name, last_name, contact, skills, categories, status, created_at")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) {
    tbody.innerHTML = `<tr><td colspan="3" class="table-state">${escapeHtml(t("errSubmit"))}</td></tr>`;
    return;
  }

  approvedEntries = data || [];
  renderPublicTable();
  renderProfileView();
}

function renderPublicTable() {
  const tbody = document.getElementById("public-table-body");
  if (!tbody) return;

  const query = (document.getElementById("home-search")?.value || "").trim().toLowerCase();

  const filtered = approvedEntries.filter((row) => {
    if (activeCategoryFilter !== "all") {
      const cats = Array.isArray(row.categories) ? row.categories : [];
      if (!cats.includes(activeCategoryFilter)) return false;
    }

    if (!query) return true;

    const fullName = `${row.first_name} ${row.last_name}`.toLowerCase();
    const skillText = (row.skills || [])
      .map((sk) => {
        if (sk.startsWith("custom:")) return sk.slice(7);
        const item = SKILL_LOOKUP[sk];
        return item ? `${item.lv} ${item.en}` : sk;
      })
      .join(" ")
      .toLowerCase();

    return fullName.includes(query) || skillText.includes(query);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="3" class="table-state">${escapeHtml(t("noResults"))}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((row) => {
      const skillsHtml = (row.skills || [])
        .map((sk) => `<span class="skill-tag">${escapeHtml(formatSkillLabel(sk))}</span>`)
        .join("");

      return `
        <tr>
          <td class="person-name">${escapeHtml(row.first_name)} ${escapeHtml(row.last_name)}</td>
          <td><div class="skill-tags">${skillsHtml}</div></td>
          <td>${renderContactLink(row.contact)}</td>
        </tr>
      `;
    })
    .join("");
}

function openFilterModal() {
  const list = document.getElementById("filter-categories-list");
  const allBtn = `
    <button type="button" class="modal-option ${activeCategoryFilter === "all" ? "selected" : ""}" data-cat="all">
      <span>${escapeHtml(t("allCategories"))}</span>
      <span>${activeCategoryFilter === "all" ? "✓" : ""}</span>
    </button>
  `;

  const catBtns = SKILL_TREE.map((cat) => `
    <button type="button" class="modal-option ${activeCategoryFilter === cat.id ? "selected" : ""}" data-cat="${cat.id}">
      <span>${escapeHtml(cat[currentLang])}</span>
      <span>${activeCategoryFilter === cat.id ? "✓" : ""}</span>
    </button>
  `).join("");

  const customBtn = `
    <button type="button" class="modal-option ${activeCategoryFilter === "custom" ? "selected" : ""}" data-cat="custom">
      <span>${escapeHtml(t("customCategory"))}</span>
      <span>${activeCategoryFilter === "custom" ? "✓" : ""}</span>
    </button>
  `;

  list.innerHTML = allBtn + catBtns + customBtn;
  list.querySelectorAll(".modal-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategoryFilter = btn.dataset.cat;
      updateActiveFilterBar();
      renderPublicTable();
      document.getElementById("filter-modal").classList.add("hidden");
    });
  });

  document.getElementById("filter-modal").classList.remove("hidden");
}

function updateActiveFilterBar() {
  const bar = document.getElementById("active-filter-bar");
  const badge = document.getElementById("filter-badge");
  const text = document.getElementById("active-filter-text");
  if (!bar) return;

  if (activeCategoryFilter === "all") {
    bar.classList.add("hidden");
    badge.classList.add("hidden");
  } else {
    text.textContent = `${t("filter")}: ${getCategoryLabel(activeCategoryFilter)}`;
    bar.classList.remove("hidden");
    badge.classList.remove("hidden");
  }
}

// =====================================================================
// 6. DAUDZLĪMEŅU PRASMJU IZVĒLNE
// =====================================================================
function openSkillsModal() {
  modalNavState = { level: 0, catId: null, subId: null };
  document.getElementById("custom-skill-input-row").classList.add("hidden");
  renderSkillsModalStep();
  document.getElementById("skills-modal").classList.remove("hidden");
}

function handleSkillsModalBack() {
  if (modalNavState.level === 2) {
    modalNavState.level = 1;
    modalNavState.subId = null;
  } else if (modalNavState.level === 1) {
    modalNavState.level = 0;
    modalNavState.catId = null;
  }
  renderSkillsModalStep();
}

function renderSkillsModalStep() {
  const body = document.getElementById("skills-modal-body");
  const backBtn = document.getElementById("btn-skills-back");
  const breadcrumb = document.getElementById("skills-breadcrumb");

  backBtn.classList.toggle("hidden", modalNavState.level === 0);

  if (modalNavState.level === 0) {
    breadcrumb.textContent = "";
    body.innerHTML = SKILL_TREE.map((cat) => `
      <button type="button" class="modal-option" data-cat-id="${cat.id}">
        <span>${escapeHtml(cat[currentLang])}</span>
        <span>→</span>
      </button>
    `).join("");

    body.querySelectorAll("[data-cat-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalNavState = { level: 1, catId: btn.dataset.catId, subId: null };
        renderSkillsModalStep();
      });
    });
    return;
  }

  const category = SKILL_TREE.find((c) => c.id === modalNavState.catId);
  if (!category) return;

  if (modalNavState.level === 1) {
    breadcrumb.textContent = category[currentLang];
    body.innerHTML = category.subcategories.map((sub) => `
      <button type="button" class="modal-option" data-sub-id="${sub.id}">
        <span>${escapeHtml(sub[currentLang])}</span>
        <span>→</span>
      </button>
    `).join("");

    body.querySelectorAll("[data-sub-id]").forEach((btn) => {
      btn.addEventListener("click", () => {
        modalNavState.level = 2;
        modalNavState.subId = btn.dataset.subId;
        renderSkillsModalStep();
      });
    });
    return;
  }

  const sub = category.subcategories.find((s) => s.id === modalNavState.subId);
  if (!sub) return;

  breadcrumb.textContent = `${category[currentLang]} › ${sub[currentLang]}`;
  body.innerHTML = sub.skills.map((sk) => {
    const isSelected = selectedSkills.includes(sk.id);
    return `
      <button type="button" class="modal-option ${isSelected ? "selected" : ""}" data-skill-id="${sk.id}">
        <span>${escapeHtml(sk[currentLang])}</span>
        <span>${isSelected ? "✓" : "+"}</span>
      </button>
    `;
  }).join("");

  body.querySelectorAll("[data-skill-id]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = btn.dataset.skillId;
      if (selectedSkills.includes(id)) {
        selectedSkills = selectedSkills.filter((item) => item !== id);
      } else {
        selectedSkills.push(id);
      }
      renderSkillsModalStep();
      renderSelectedSkillChips();
    });
  });
}

function addCustomSkill() {
  const input = document.getElementById("input-custom-skill");
  const raw = input.value.trim();
  if (!raw) return;

  const token = `custom:${raw}`;
  if (!selectedSkills.includes(token)) {
    selectedSkills.push(token);
  }
  input.value = "";
  renderSelectedSkillChips();
}

function renderSelectedSkillChips() {
  const container = document.getElementById("selected-skills-preview");
  const countEl = document.getElementById("selected-skills-count");
  if (!container || !countEl) return;

  countEl.textContent = String(selectedSkills.length);
  container.innerHTML = selectedSkills
    .map((token) => `
      <span class="skill-chip">
        ${escapeHtml(formatSkillLabel(token))}
        <button type="button" data-remove-skill="${escapeHtml(token)}" aria-label="Noņemt">✕</button>
      </span>
    `)
    .join("");

  container.querySelectorAll("[data-remove-skill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const token = btn.dataset.removeSkill;
      selectedSkills = selectedSkills.filter((item) => item !== token);
      renderSelectedSkillChips();
    });
  });
}

function updateContactHint() {
  const input = document.getElementById("input-contact");
  const hint = document.getElementById("contact-type-hint");
  if (!input || !hint) return;

  const type = detectContactType(input.value);
  if (type === "phone") hint.textContent = t("detectedPhone");
  else if (type === "email") hint.textContent = t("detectedEmail");
  else hint.textContent = "";
}

async function handleFormSubmit(e) {
  e.preventDefault();
  const feedback = document.getElementById("form-feedback");
  feedback.classList.add("hidden");
  feedback.classList.remove("error");

  // Spama aizsardzība (honeypot)
  const hpVal = document.getElementById("hp-website").value;
  if (hpVal) {
    feedback.textContent = t("successSubmit");
    feedback.classList.remove("hidden");
    e.target.reset();
    return;
  }

  const firstName = document.getElementById("input-first-name").value.trim();
  const lastName = document.getElementById("input-last-name").value.trim();
  const contact = document.getElementById("input-contact").value.trim();

  if (!firstName || !lastName || !contact || selectedSkills.length === 0) {
    feedback.textContent = t("errFillAll");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    return;
  }

  if (!detectContactType(contact)) {
    feedback.textContent = t("errInvalidContact");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    return;
  }

  const categoriesSet = new Set();
  selectedSkills.forEach((sk) => {
    if (sk.startsWith("custom:")) {
      categoriesSet.add("custom");
    } else if (SKILL_LOOKUP[sk]) {
      categoriesSet.add(SKILL_LOOKUP[sk].categoryId);
    }
  });

  const recordId = typeof crypto !== "undefined" && crypto.randomUUID
    ? crypto.randomUUID()
    : `${Date.now()}-${Math.random().toString(16).slice(2)}`;

  const payload = {
    id: recordId,
    first_name: firstName,
    last_name: lastName,
    contact: contact,
    skills: [...selectedSkills],
    categories: Array.from(categoriesSet),
    status: "pending"
  };

  const submitBtn = document.getElementById("btn-submit-form");
  submitBtn.disabled = true;
  submitBtn.textContent = t("submitting");

  const { error } = await sb.from("ovg_skills").insert([payload]);

  submitBtn.disabled = false;
  submitBtn.textContent = t("submitBtn");

  if (error) {
    feedback.textContent = t("errSubmit");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    return;
  }

  // Saglabājam lietotāja profilu localStorage
  localStorage.setItem("ovg_user_profile", JSON.stringify(payload));

  e.target.reset();
  selectedSkills = [];
  renderSelectedSkillChips();
  updateContactHint();

  feedback.textContent = t("successSubmit");
  feedback.classList.remove("hidden");
}

// =====================================================================
// 7. PROFILA SKATS (localStorage + reālā statusa pārbaude)
// =====================================================================
function renderProfileView() {
  const container = document.getElementById("profile-content");
  const avatar = document.getElementById("profile-avatar");
  if (!container || !avatar) return;

  const savedRaw = localStorage.getItem("ovg_user_profile");
  if (!savedRaw) {
    avatar.textContent = "OV";
    container.innerHTML = `
      <p class="section-subtitle">${escapeHtml(t("profileEmpty"))}</p>
      <button type="button" id="btn-profile-go-create" class="glass-btn primary-btn">${escapeHtml(t("profileGoCreate"))}</button>
    `;
    document.getElementById("btn-profile-go-create").addEventListener("click", () => {
      switchView("view-create");
    });
    return;
  }

  let profile;
  try {
    profile = JSON.parse(savedRaw);
  } catch {
    localStorage.removeItem("ovg_user_profile");
    renderProfileView();
    return;
  }

  const initials = `${(profile.first_name || "O")[0]}${(profile.last_name || "V")[0]}`.toUpperCase();
  avatar.textContent = initials;

  const isApproved = approvedEntries.some((entry) => entry.id === profile.id);
  const statusClass = isApproved ? "approved" : "pending";
  const statusText = isApproved ? t("statusApproved") : t("statusPending");

  const skillsHtml = (profile.skills || [])
    .map((sk) => `<span class="skill-tag">${escapeHtml(formatSkillLabel(sk))}</span>`)
    .join("");

  container.innerHTML = `
    <div class="profile-row">
      <div class="profile-label">${escapeHtml(t("colName"))}</div>
      <div class="profile-value">${escapeHtml(profile.first_name)} ${escapeHtml(profile.last_name)}</div>
    </div>
    <div class="profile-row">
      <div class="profile-label">${escapeHtml(t("colContacts"))}</div>
      <div class="profile-value">${renderContactLink(profile.contact)}</div>
    </div>
    <div class="profile-row">
      <div class="profile-label">${escapeHtml(t("colSkills"))}</div>
      <div class="skill-tags" style="margin-top: 6px;">${skillsHtml}</div>
    </div>
    <div class="profile-row">
      <div class="profile-label">${escapeHtml(t("statusLabel"))}</div>
      <span class="status-pill ${statusClass}">${escapeHtml(statusText)}</span>
    </div>
    <div class="profile-actions">
      <button type="button" id="btn-clear-local-profile" class="glass-btn small-btn danger-btn">${escapeHtml(t("profileClear"))}</button>
    </div>
  `;

  document.getElementById("btn-clear-local-profile").addEventListener("click", () => {
    localStorage.removeItem("ovg_user_profile");
    renderProfileView();
  });
}

// =====================================================================
// 8. ADMINISTRATORA PANELIS (admin.html)
// =====================================================================
async function initAdminPage() {
  document.getElementById("btn-lang-toggle").addEventListener("click", toggleLanguage);
  document.getElementById("admin-login-form").addEventListener("submit", handleAdminLogin);
  document.getElementById("btn-admin-logout").addEventListener("click", handleAdminLogout);
  document.getElementById("admin-search").addEventListener("input", renderAdminTable);

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      adminStatusFilter = btn.dataset.statusFilter;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderAdminTable();
    });
  });

  applyTranslations();

  const { data: { session } } = await sb.auth.getSession();
  updateAdminAuthUI(Boolean(session));
  if (session) {
    loadAdminEntries();
  }
}

function updateAdminAuthUI(isLoggedIn) {
  document.getElementById("admin-login-section").classList.toggle("hidden", isLoggedIn);
  document.getElementById("admin-dashboard-section").classList.toggle("hidden", !isLoggedIn);
  document.getElementById("btn-admin-logout").classList.toggle("hidden", !isLoggedIn);
}

async function handleAdminLogin(e) {
  e.preventDefault();
  const errBox = document.getElementById("admin-login-error");
  errBox.classList.add("hidden");

  const email = document.getElementById("admin-email").value.trim();
  const password = document.getElementById("admin-password").value;

  const { error } = await sb.auth.signInWithPassword({ email, password });
  if (error) {
    errBox.textContent = t("loginError");
    errBox.classList.remove("hidden");
    return;
  }

  updateAdminAuthUI(true);
  loadAdminEntries();
}

async function handleAdminLogout() {
  await sb.auth.signOut();
  adminEntries = [];
  updateAdminAuthUI(false);
}

async function loadAdminEntries() {
  const tbody = document.getElementById("admin-table-body");
  tbody.innerHTML = `<tr><td colspan="4" class="table-state">${escapeHtml(t("loading"))}</td></tr>`;

  const { data, error } = await sb
    .from("ovg_skills")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    tbody.innerHTML = `<tr><td colspan="4" class="table-state">${escapeHtml(t("errSubmit"))}</td></tr>`;
    return;
  }

  adminEntries = data || [];
  updateAdminCounts();
  renderAdminTable();
}

function updateAdminCounts() {
  const pendingCount = adminEntries.filter((r) => r.status === "pending").length;
  const approvedCount = adminEntries.filter((r) => r.status === "approved").length;

  document.getElementById("count-pending").textContent = String(pendingCount);
  document.getElementById("count-approved").textContent = String(approvedCount);
  document.getElementById("count-all").textContent = String(adminEntries.length);
}

function renderAdminTable() {
  const tbody = document.getElementById("admin-table-body");
  if (!tbody) return;

  const query = (document.getElementById("admin-search")?.value || "").trim().toLowerCase();

  const filtered = adminEntries.filter((row) => {
    if (adminStatusFilter !== "all" && row.status !== adminStatusFilter) return false;
    if (!query) return true;

    const fullName = `${row.first_name} ${row.last_name}`.toLowerCase();
    const skillText = (row.skills || [])
      .map((sk) => formatSkillLabel(sk))
      .join(" ")
      .toLowerCase();

    return fullName.includes(query) || skillText.includes(query) || (row.contact || "").toLowerCase().includes(query);
  });

  if (filtered.length === 0) {
    tbody.innerHTML = `<tr><td colspan="4" class="table-state">${escapeHtml(t("noResults"))}</td></tr>`;
    return;
  }

  tbody.innerHTML = filtered
    .map((row) => {
      const skillsHtml = (row.skills || [])
        .map((sk) => `<span class="skill-tag">${escapeHtml(formatSkillLabel(sk))}</span>`)
        .join("");

      const approveBtn = row.status === "pending"
        ? `<button type="button" class="btn-approve" data-approve-id="${row.id}" title="Apstiprināt">✓</button>`
        : "";

      return `
        <tr>
          <td class="person-name">
            ${escapeHtml(row.first_name)} ${escapeHtml(row.last_name)}
            <div style="margin-top: 4px;">
              <span class="status-pill ${row.status}">${row.status === "approved" ? "✓" : "⏳"}</span>
            </div>
          </td>
          <td><div class="skill-tags">${skillsHtml}</div></td>
          <td>${renderContactLink(row.contact)}</td>
          <td>
            <div class="action-btns">
              ${approveBtn}
              <button type="button" class="btn-delete" data-delete-id="${row.id}" title="Dzēst">✕</button>
            </div>
          </td>
        </tr>
      `;
    })
    .join("");

  tbody.querySelectorAll("[data-approve-id]").forEach((btn) => {
    btn.addEventListener("click", () => approveEntry(btn.dataset.approveId));
  });

  tbody.querySelectorAll("[data-delete-id]").forEach((btn) => {
    btn.addEventListener("click", () => deleteEntry(btn.dataset.deleteId));
  });
}

async function approveEntry(id) {
  const { error } = await sb
    .from("ovg_skills")
    .update({ status: "approved" })
    .eq("id", id);

  if (!error) {
    await loadAdminEntries();
  }
}

async function deleteEntry(id) {
  if (!window.confirm(t("confirmDelete"))) return;

  const { error } = await sb
    .from("ovg_skills")
    .delete()
    .eq("id", id);

  if (!error) {
    await loadAdminEntries();
  }
}

// =====================================================================
// 9. LIETOTNES PALAIŠANA
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page === "admin") {
    initAdminPage();
  } else {
    initPublicPage();
  }
});
