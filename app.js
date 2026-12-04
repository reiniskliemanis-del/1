// =====================================================================
// 1. SUPABASE KONFIGURĀCIJA
// =====================================================================
const SUPABASE_URL = "https://gcgbzqrhgtdvshttcovp.supabase.co";
const SUPABASE_ANON_KEY = "sb_publishable_czug7JnGiNbOt9a5P5G8_A_tX6JUnYF";

const sb = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// =====================================================================
// 2. TULKOJUMI (LV / EN)
// =====================================================================
const I18N = {
  lv: {
    filter: "Nozares",
    filterTitle: "Filtrēt pēc nozares",
    allCategories: "Visas nozares",
    searchPlaceholder: "Meklēt pakalpojumu, vārdu vai nozari...",
    loading: "Ielādē datus...",
    noResults: "Neviens sludinājums netika atrasts.",
    createTitle: "Pievienot sludinājumu",
    createSubtitle: "Aizpildi anketu, lai citi OVĢ skolēni un absolventi varētu tevi atrast.",
    adTypeLabel: "Sludinājuma veids",
    adTypeOffer: "Piedāvāju pakalpojumu",
    adTypeCollab: "Meklēju sadarbību",
    priceLabel: "Cena",
    pricePh: "Piem., 10 EUR / Bezmaksas",
    serviceTitleLabel: "Pakalpojuma nosaukums",
    serviceTitlePh: "Piemēram, palīdzība ģeometrijā",
    categoryLabel: "Nozare",
    chooseCategory: "Izvēlies nozari",
    topicLabel: "Tēma (pēc izvēles)",
    chooseCategoryFirst: "Vispirms izvēlies nozari",
    noTopic: "Bez tēmas",
    customTopicOption: "+ Cita tēma (ierakstīt savu)",
    customTopicLabel: "Tava tēma",
    customTopicPh: "Ieraksti savu tēmu...",
    profileTypeLabel: "Profila tips",
    chooseProfileType: "Izvēlies profilu",
    profileStudent: "Skolēns",
    profileAlumni: "Absolvents",
    authorNameLabel: "Vārds vai segvārds",
    authorNamePh: "Piem., Reinis B.",
    emailLabel: "E-pasta adrese",
    emailPh: "vards@gmail.com",
    phoneLabel: "Tālruņa numurs",
    contactNote: "Norādi vismaz vienu kontaktu, pa kuru ar tevi var sazināties.",
    descriptionLabel: "Apraksts",
    descriptionPh: "Ko piedāvā un kā pakalpojums notiek?",
    imageLabel: "Attēls (pēc izvēles)",
    imageHint: "JPG, PNG vai WebP, līdz 10 MB.",
    submitBtn: "Publicēt sludinājumu",
    submitting: "Publicē...",
    navHome: "Sākums",
    navCreate: "Pievienot",
    navProfile: "Profils",
    profileTitle: "Mans profils",
    profileSubtitle: "Saglabāts automātiski šajā ierīcē",
    profileEmptyTitle: "Tev vēl nav izveidots profils šajā ierīcē",
    profileEmptyDesc: "Izveido profilu vienreiz — tas automātiski saglabāsies šajā ierīcē un aizpildīs tavus datus jaunajos sludinājumos.",
    createProfileBtn: "Izveidot profilu",
    saveProfileBtn: "Saglabāt profilu",
    editProfileBtn: "Rediģēt profilu",
    cancelBtn: "Atcelt",
    deleteProfileBtn: "Dzēst profilu",
    profileBioLabel: "Par mani / prasmes (pēc izvēles)",
    profileBioPh: "Īss apraksts par taviem hobijiem vai prasmēm...",
    mySubmissionsTitle: "Mani iesūtītie sludinājumi",
    statusPending: "Gaida apstiprinājumu",
    statusApproved: "Apstiprināts",
    errRequiredFields: "Lūdzu, aizpildi pakalpojuma nosaukumu, nozari, profila tipu un vārdu/segvārdu.",
    errNoContact: "Lūdzu, norādi vismaz vienu kontaktu (e-pastu vai tālruņa numuru).",
    errInvalidEmail: "Lūdzu, ievadi derīgu e-pasta adresi.",
    errImageSize: "Attēls ir pārāk liels (maksimums 10 MB).",
    errImageType: "Atbalstītie formāti: JPG, PNG vai WebP.",
    errSubmit: "Radās kļūda saglabājot",
    successSubmit: "Paldies! Tavs sludinājums ir nosūtīts un parādīsies publiskajā lapā pēc administratora apstiprināšanas.",
    backToSite: "Lapa",
    adminPanel: "OVĢ Admin",
    adminModeActive: "Administratora režīms aktīvs",
    deleteFromHomeBtn: "✕ Dzēst no lapas",
    logout: "Iziet",
    adminLoginTitle: "Administratora pieslēgšanās",
    adminLoginSubtitle: "Pieslēdzies ar savu Supabase administratora kontu.",
    password: "Parole",
    loginBtn: "Pieslēgties",
    loginError: "Nepareizs e-pasts vai parole.",
    tabPending: "Gaidošie",
    tabApproved: "Apstiprinātie",
    tabAll: "Visi",
    approveBtn: "Apstiprināt",
    deleteBtn: "Dzēst",
    confirmDelete: "Vai tiešām vēlies neatgriezeniski dzēst šo sludinājumu no lapas?",
    confirmDeleteProfile: "Vai tiešām vēlies dzēst saglabāto profilu no šīs ierīces?"
  },
  en: {
    filter: "Industries",
    filterTitle: "Filter by industry",
    allCategories: "All industries",
    searchPlaceholder: "Search service, name, or industry...",
    loading: "Loading data...",
    noResults: "No listings found.",
    createTitle: "Add a listing",
    createSubtitle: "Fill out the form so other OVĢ students and alumni can find you.",
    adTypeLabel: "Listing type",
    adTypeOffer: "Offering a service",
    adTypeCollab: "Looking for collaboration",
    priceLabel: "Price",
    pricePh: "e.g., 10 EUR / Free",
    serviceTitleLabel: "Service title",
    serviceTitlePh: "e.g., Geometry tutoring",
    categoryLabel: "Industry",
    chooseCategory: "Choose industry",
    topicLabel: "Topic (optional)",
    chooseCategoryFirst: "Choose an industry first",
    noTopic: "No topic",
    customTopicOption: "+ Other topic (type your own)",
    customTopicLabel: "Your topic",
    customTopicPh: "Type your topic...",
    profileTypeLabel: "Profile type",
    chooseProfileType: "Choose profile",
    profileStudent: "Student",
    profileAlumni: "Alumni",
    authorNameLabel: "Name or nickname",
    authorNamePh: "e.g., Reinis B.",
    emailLabel: "Email address",
    emailPh: "name@gmail.com",
    phoneLabel: "Phone number",
    contactNote: "Provide at least one contact method so people can reach you.",
    descriptionLabel: "Description",
    descriptionPh: "What do you offer and how does it work?",
    imageLabel: "Image (optional)",
    imageHint: "JPG, PNG, or WebP, up to 10 MB.",
    submitBtn: "Publish listing",
    submitting: "Publishing...",
    navHome: "Home",
    navCreate: "Add",
    navProfile: "Profile",
    profileTitle: "My Profile",
    profileSubtitle: "Saved automatically on this device",
    profileEmptyTitle: "You don't have a profile on this device yet",
    profileEmptyDesc: "Create your profile once — it stays saved on this device and auto-fills your info in new listings.",
    createProfileBtn: "Create profile",
    saveProfileBtn: "Save profile",
    editProfileBtn: "Edit profile",
    cancelBtn: "Cancel",
    deleteProfileBtn: "Delete profile",
    profileBioLabel: "About me / skills (optional)",
    profileBioPh: "Short description of your hobbies or skills...",
    mySubmissionsTitle: "My submitted listings",
    statusPending: "Pending approval",
    statusApproved: "Approved",
    errRequiredFields: "Please fill in the title, industry, profile type, and your name/nickname.",
    errNoContact: "Please provide at least one contact method (email or phone number).",
    errInvalidEmail: "Please enter a valid email address.",
    errImageSize: "Image is too large (max 10 MB).",
    errImageType: "Supported formats: JPG, PNG, or WebP.",
    errSubmit: "Error saving data",
    successSubmit: "Thank you! Your listing has been submitted and will appear publicly once approved by an admin.",
    backToSite: "Site",
    adminPanel: "OVĢ Admin",
    adminModeActive: "Admin mode active",
    deleteFromHomeBtn: "✕ Delete from site",
    logout: "Logout",
    adminLoginTitle: "Admin Login",
    adminLoginSubtitle: "Sign in with your Supabase administrator account.",
    password: "Password",
    loginBtn: "Sign In",
    loginError: "Invalid email or password.",
    tabPending: "Pending",
    tabApproved: "Approved",
    tabAll: "All",
    approveBtn: "Approve",
    deleteBtn: "Delete",
    confirmDelete: "Are you sure you want to permanently delete this listing from the site?",
    confirmDeleteProfile: "Are you sure you want to delete your saved profile from this device?"
  }
};

// =====================================================================
// 3. NOZARES UN TĒMAS
// =====================================================================
const CATEGORIES = [
  {
    id: "gifts",
    lv: "Dāvanas un svētki",
    en: "Gifts & Celebrations",
    topics: [
      { id: "handmade", lv: "Rokdarbi un personalizētas dāvanas", en: "Handmade & Personalized Gifts" },
      { id: "decor", lv: "Svētku noformējums", en: "Event Decorations" },
      { id: "baking", lv: "Kūkas un saldumi", en: "Cakes & Sweets" },
      { id: "cards", lv: "Apsveikuma kartītes un iesaiņošana", en: "Greeting Cards & Wrapping" }
    ]
  },
  {
    id: "career",
    lv: "Karjera",
    en: "Career",
    topics: [
      { id: "cv", lv: "CV un motivācijas vēstules", en: "CV & Cover Letters" },
      { id: "mentoring", lv: "Studiju un profesijas izvēles konsultācijas", en: "Study & Career Mentoring" },
      { id: "interviews", lv: "Gatavošanās intervijām", en: "Interview Prep" }
    ]
  },
  {
    id: "studies",
    lv: "Mācības",
    en: "Studies",
    topics: [
      { id: "math", lv: "Matemātika un ģeometrija", en: "Math & Geometry" },
      { id: "physics", lv: "Fizika", en: "Physics" },
      { id: "chemistry", lv: "Ķīmija un bioloģija", en: "Chemistry & Biology" },
      { id: "languages", lv: "Valodas (LV, EN, DE)", en: "Languages (LV, EN, DE)" },
      { id: "zpd", lv: "ZPD, esejas un prezentācijas", en: "Research Papers & Presentations" }
    ]
  },
  {
    id: "practical",
    lv: "Praktiskā palīdzība",
    en: "Practical Help",
    topics: [
      { id: "repair", lv: "Tehnikas un velo remonts", en: "Tech & Bike Repair" },
      { id: "yard", lv: "Mājas un pagalma darbi", en: "Home & Yard Work" },
      { id: "pets", lv: "Dzīvnieku pieskatīšana", en: "Pet Sitting" },
      { id: "events_help", lv: "Palīdzība pasākumos", en: "Event Assistance" }
    ]
  },
  {
    id: "creative",
    lv: "Radošie",
    en: "Creative",
    topics: [
      { id: "photo_video", lv: "Foto un video filmēšana / montāža", en: "Photo & Video / Editing" },
      { id: "design", lv: "Grafiskais dizains un ilustrācijas", en: "Graphic Design & Illustration" },
      { id: "music", lv: "Mūzika, DJ un apskaņošana", en: "Music, DJ & Sound" },
      { id: "smm", lv: "Sociālo tīklu saturs", en: "Social Media Content" }
    ]
  },
  {
    id: "beauty",
    lv: "Skaistumkopšana",
    en: "Beauty",
    topics: [
      { id: "makeup", lv: "Grims un frizūras", en: "Makeup & Hair" },
      { id: "nails", lv: "Manikīrs un nagu kopšana", en: "Manicure & Nails" },
      { id: "style", lv: "Stila konsultācijas", en: "Styling Consultations" }
    ]
  },
  {
    id: "sports",
    lv: "Sports",
    en: "Sports",
    topics: [
      { id: "fitness", lv: "Fitnesa un spēka treniņi", en: "Fitness & Strength" },
      { id: "running", lv: "Skriešanas un izturības treniņi", en: "Running & Endurance" },
      { id: "team_sports", lv: "Basketbols, volejbols, futbols", en: "Basketball, Volleyball, Football" },
      { id: "chess", lv: "Šahs un prāta spēles", en: "Chess & Mind Sports" }
    ]
  },
  {
    id: "tech",
    lv: "Tehnoloģijas",
    en: "Technology",
    topics: [
      { id: "web", lv: "Mājaslapu izstrāde un programmēšana", en: "Web Development & Coding" },
      { id: "pc", lv: "Datoru salikšana un remonts", en: "PC Building & Repair" },
      { id: "3d", lv: "3D modelēšana un 3D druka", en: "3D Modeling & Printing" },
      { id: "ai", lv: "MI (AI) rīki un automatizācija", en: "AI Tools & Automation" }
    ]
  }
];

// =====================================================================
// 4. STĀVOKLIS UN PALĪGFUNKCIJAS
// =====================================================================
let currentLang = localStorage.getItem("ovg_lang") || "lv";
let approvedEntries = [];
let adminEntries = [];
let activeCategoryFilter = "all";
let adminStatusFilter = "pending";
let selectedImageDataUrl = "";
let isEditingProfile = false;
let isPublicAdmin = false;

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

function generateUUID() {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function formatPriceDisplay(rawPrice) {
  const clean = String(rawPrice || "").trim();
  if (!clean) return "";
  if (/\d/.test(clean) && !/(eur|€)/i.test(clean)) {
    return `${clean} EUR`;
  }
  return clean;
}

function buildPhoneHref(rawPhone) {
  let digits = String(rawPhone || "").replace(/[^\d+]/g, "");
  if (/^\d+\+/.test(digits)) {
    digits = "+" + digits.replace(/\+/g, "");
  }
  return `tel:${digits}`;
}

function isMobileDevice() {
  return /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent || "");
}

function renderContactsHtml(email, phone) {
  const parts = [];
  if (phone && phone.trim()) {
    const cleanPhone = phone.trim();
    const telHref = buildPhoneHref(cleanPhone);
    parts.push(`<a href="${escapeHtml(telHref)}" class="contact-link">☎ ${escapeHtml(cleanPhone)}</a>`);
  }
  if (email && email.trim()) {
    const cleanEmail = email.trim();
    const isGmail = /@gmail\.com$/i.test(cleanEmail);
    if (isGmail && !isMobileDevice()) {
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(cleanEmail)}`;
      parts.push(`<a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" class="contact-link">✉ ${escapeHtml(cleanEmail)}</a>`);
    } else {
      parts.push(`<a href="mailto:${encodeURIComponent(cleanEmail)}" class="contact-link">✉ ${escapeHtml(cleanEmail)}</a>`);
    }
  }
  return parts.join("");
}

function getCategoryLabel(catId) {
  const found = CATEGORIES.find((c) => c.id === catId);
  return found ? found[currentLang] : catId;
}

function getTopicLabel(catId, topicVal) {
  if (!topicVal) return "";
  if (topicVal.startsWith("custom:")) return topicVal.slice(7);
  const cat = CATEGORIES.find((c) => c.id === catId);
  if (cat) {
    const topic = cat.topics.find((tp) => tp.id === topicVal);
    if (topic) return topic[currentLang];
  }
  return topicVal;
}

function getProfileTypeLabel(type) {
  if (type === "student") return t("profileStudent");
  if (type === "alumni") return t("profileAlumni");
  return "";
}

function getAdTypeLabel(type) {
  return type === "collab" ? t("adTypeCollab") : t("adTypeOffer");
}

function getSavedProfile() {
  try {
    const raw = localStorage.getItem("ovg_saved_profile");
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveLocalProfile(profileObj) {
  localStorage.setItem("ovg_saved_profile", JSON.stringify(profileObj));
}

function getLocalSubmissions() {
  try {
    const raw = localStorage.getItem("ovg_my_submissions");
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function addLocalSubmission(item) {
  const list = getLocalSubmissions();
  list.unshift(item);
  localStorage.setItem("ovg_my_submissions", JSON.stringify(list.slice(0, 30)));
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
    populateCategorySelect(true);
    renderQuickCategoryPills();
    renderPublicListings();
    renderProfileView();
    updateActiveFilterBar();
  } else if (document.body.dataset.page === "admin") {
    renderAdminListings();
  }
}

function toggleLanguage() {
  currentLang = currentLang === "lv" ? "en" : "lv";
  localStorage.setItem("ovg_lang", currentLang);
  applyTranslations();
}

// =====================================================================
// Automātiska fona noņemšana logo.png attēlam (bez kvadrāta Dark Mode režīmā)
// =====================================================================
function initTransparentLogo() {
  const img = document.getElementById("ovg-logo-img");
  if (!img) return;

  const process = () => {
    if (!img.naturalWidth || !img.naturalHeight || img.dataset.processed === "1") return;
    if (img.src.startsWith("data:image/svg+xml")) return;

    try {
      const w = img.naturalWidth;
      const h = img.naturalHeight;
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0);

      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;

      const bgR = d[0];
      const bgG = d[1];
      const bgB = d[2];
      const bgA = d[3];

      if (bgA < 250) {
        img.dataset.processed = "1";
        return;
      }

      const fgR = 239;
      const fgG = 229;
      const fgB = 224;
      const dx = fgR - bgR;
      const dy = fgG - bgG;
      const dz = fgB - bgB;
      const lenSq = dx * dx + dy * dy + dz * dz;

      if (lenSq < 500) {
        img.dataset.processed = "1";
        return;
      }

      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      let hasVisible = false;

      for (let y = 0; y < h; y++) {
        for (let x = 0; x < w; x++) {
          const idx = (y * w + x) * 4;
          const r = d[idx];
          const g = d[idx + 1];
          const b = d[idx + 2];

          const dot = (r - bgR) * dx + (g - bgG) * dy + (b - bgB) * dz;
          const tVal = dot / lenSq;

          let alpha = 0;
          if (tVal > 0.1) {
            alpha = tVal >= 0.9 ? 255 : Math.round(((tVal - 0.1) / 0.8) * 255);
          }

          d[idx] = fgR;
          d[idx + 1] = fgG;
          d[idx + 2] = fgB;
          d[idx + 3] = alpha;

          if (alpha > 20) {
            hasVisible = true;
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            if (y < minY) minY = y;
            if (y > maxY) maxY = y;
          }
        }
      }

      ctx.putImageData(imgData, 0, 0);

      if (hasVisible && maxX > minX && maxY > minY) {
        const pad = 4;
        const cropX = Math.max(0, minX - pad);
        const cropY = Math.max(0, minY - pad);
        const cropW = Math.min(w - cropX, maxX - minX + pad * 2);
        const cropH = Math.min(h - cropY, maxY - minY + pad * 2);

        const outCanvas = document.createElement("canvas");
        outCanvas.width = cropW;
        outCanvas.height = cropH;
        const outCtx = outCanvas.getContext("2d");
        outCtx.drawImage(canvas, cropX, cropY, cropW, cropH, 0, 0, cropW, cropH);

        img.dataset.processed = "1";
        img.src = outCanvas.toDataURL("image/png");
      } else {
        img.dataset.processed = "1";
        img.src = canvas.toDataURL("image/png");
      }
    } catch {
      // Atstājam oriģinālo attēlu, ja pārlūks ierobežo canvas
    }
  };

  if (img.complete) {
    process();
  } else {
    img.addEventListener("load", process, { once: true });
  }
}

// =====================================================================
// 5. PUBLISKĀ LAPA (index.html)
// =====================================================================
async function initPublicPage() {
  initTransparentLogo();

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

  const brandLink = document.getElementById("brand-home-link");
  if (brandLink) {
    brandLink.addEventListener("click", (e) => {
      e.preventDefault();
      switchView("view-home");
    });
  }

  document.querySelectorAll(".bottom-nav .nav-item").forEach((btn) => {
    btn.addEventListener("click", () => {
      switchView(btn.dataset.target);
    });
  });

  document.getElementById("btn-lang-toggle").addEventListener("click", toggleLanguage);
  document.getElementById("home-search").addEventListener("input", renderPublicListings);

  document.getElementById("btn-open-filter").addEventListener("click", openFilterModal);
  document.getElementById("btn-clear-filter").addEventListener("click", () => {
    activeCategoryFilter = "all";
    updateActiveFilterBar();
    renderQuickCategoryPills();
    renderPublicListings();
  });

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

  document.getElementById("input-category").addEventListener("change", () => {
    populateTopicSelect(false);
  });
  document.getElementById("input-topic").addEventListener("change", () => {
    const val = document.getElementById("input-topic").value;
    document.getElementById("custom-topic-wrap").classList.toggle("hidden", val !== "__custom__");
  });

  document.getElementById("input-image").addEventListener("change", handleImageSelect);
  document.getElementById("btn-remove-image").addEventListener("click", clearSelectedImage);
  document.getElementById("create-ad-form").addEventListener("submit", handleAdSubmit);

  const logoutBtn = document.getElementById("btn-public-admin-logout");
  if (logoutBtn) {
    logoutBtn.addEventListener("click", async () => {
      await sb.auth.signOut();
      isPublicAdmin = false;
      document.getElementById("public-admin-bar").classList.add("hidden");
      renderPublicListings();
    });
  }

  const { data: { session } } = await sb.auth.getSession();
  isPublicAdmin = Boolean(session);
  const adminBar = document.getElementById("public-admin-bar");
  if (adminBar) {
    adminBar.classList.toggle("hidden", !isPublicAdmin);
  }

  applyTranslations();
  prefillFormFromProfile();
  loadApprovedEntries();
}

function renderQuickCategoryPills() {
  const row = document.getElementById("quick-category-pills");
  if (!row) return;

  const items = [
    { id: "all", label: t("allCategories") },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c[currentLang] }))
  ];

  row.innerHTML = items
    .map((item) => `
      <button type="button" class="quick-pill ${activeCategoryFilter === item.id ? "active" : ""}" data-quick-cat="${item.id}">
        ${escapeHtml(item.label)}
      </button>
    `)
    .join("");

  row.querySelectorAll("[data-quick-cat]").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategoryFilter = btn.dataset.quickCat;
      updateActiveFilterBar();
      renderQuickCategoryPills();
      renderPublicListings();
    });
  });
}

function switchView(targetId) {
  document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
  const target = document.getElementById(targetId);
  if (target) target.classList.add("active");

  document.querySelectorAll(".bottom-nav .nav-item").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.target === targetId);
  });

  window.scrollTo({ top: 0, behavior: "smooth" });
  if (targetId === "view-create") {
    prefillFormFromProfile();
  } else if (targetId === "view-profile") {
    renderProfileView();
  }
}

function populateCategorySelect(preserveSelection) {
  const select = document.getElementById("input-category");
  if (!select) return;
  const prev = preserveSelection ? select.value : "";

  select.innerHTML = `<option value="">${escapeHtml(t("chooseCategory"))}</option>` +
    CATEGORIES.map((c) => `<option value="${c.id}">${escapeHtml(c[currentLang])}</option>`).join("");

  if (prev) select.value = prev;
  populateTopicSelect(preserveSelection);
}

function populateTopicSelect(preserveSelection) {
  const catId = document.getElementById("input-category").value;
  const topicSelect = document.getElementById("input-topic");
  const customWrap = document.getElementById("custom-topic-wrap");
  if (!topicSelect) return;

  const prev = preserveSelection ? topicSelect.value : "";

  if (!catId) {
    topicSelect.disabled = true;
    topicSelect.innerHTML = `<option value="">${escapeHtml(t("chooseCategoryFirst"))}</option>`;
    customWrap.classList.add("hidden");
    return;
  }

  const cat = CATEGORIES.find((c) => c.id === catId);
  topicSelect.disabled = false;
  topicSelect.innerHTML =
    `<option value="">${escapeHtml(t("noTopic"))}</option>` +
    (cat ? cat.topics.map((tp) => `<option value="${tp.id}">${escapeHtml(tp[currentLang])}</option>`).join("") : "") +
    `<option value="__custom__">${escapeHtml(t("customTopicOption"))}</option>`;

  if (prev) topicSelect.value = prev;
  customWrap.classList.toggle("hidden", topicSelect.value !== "__custom__");
}

function prefillFormFromProfile() {
  const profile = getSavedProfile();
  if (!profile) return;

  const pType = document.getElementById("input-profile-type");
  const aName = document.getElementById("input-author-name");
  const email = document.getElementById("input-email");
  const phone = document.getElementById("input-phone");

  if (pType && !pType.value && profile.profile_type) pType.value = profile.profile_type;
  if (aName && !aName.value && profile.author_name) aName.value = profile.author_name;
  if (email && !email.value && profile.email) email.value = profile.email;
  if (phone && !phone.value && profile.phone) phone.value = profile.phone;
}

function handleImageSelect(e) {
  const file = e.target.files && e.target.files[0];
  const feedback = document.getElementById("form-feedback");
  if (!file) {
    clearSelectedImage();
    return;
  }

  const validTypes = ["image/jpeg", "image/png", "image/webp"];
  if (!validTypes.includes(file.type)) {
    feedback.textContent = t("errImageType");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    clearSelectedImage();
    return;
  }

  if (file.size > 10 * 1024 * 1024) {
    feedback.textContent = t("errImageSize");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    clearSelectedImage();
    return;
  }

  feedback.classList.add("hidden");

  const reader = new FileReader();
  reader.onload = (ev) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 900;
      let { width, height } = img;
      if (width > maxDim || height > maxDim) {
        if (width > height) {
          height = Math.round((height * maxDim) / width);
          width = maxDim;
        } else {
          width = Math.round((width * maxDim) / height);
          height = maxDim;
        }
      }
      const canvas = document.createElement("canvas");
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, width, height);
      selectedImageDataUrl = canvas.toDataURL("image/jpeg", 0.78);

      document.getElementById("image-preview-img").src = selectedImageDataUrl;
      document.getElementById("image-preview-wrap").classList.remove("hidden");
    };
    img.src = ev.target.result;
  };
  reader.readAsDataURL(file);
}

function clearSelectedImage() {
  selectedImageDataUrl = "";
  const input = document.getElementById("input-image");
  if (input) input.value = "";
  const wrap = document.getElementById("image-preview-wrap");
  if (wrap) wrap.classList.add("hidden");
}

async function loadApprovedEntries() {
  const container = document.getElementById("public-listings-container");
  container.innerHTML = `<div class="glass-card empty-state">${escapeHtml(t("loading"))}</div>`;

  const { data, error } = await sb
    .from("ovg_skills")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false });

  if (error) {
    container.innerHTML = `<div class="glass-card empty-state">${escapeHtml(t("errSubmit"))}: ${escapeHtml(error.message)}</div>`;
    return;
  }

  approvedEntries = data || [];
  renderPublicListings();
  renderProfileView();
}

function renderAdCardHtml(row, extraFooterHtml = "") {
  const typeClass = row.ad_type === "collab" ? "pill-collab" : "pill-offer";
  const topicText = getTopicLabel(row.category, row.topic);
  const catLabel = getCategoryLabel(row.category);
  const profileLabel = getProfileTypeLabel(row.profile_type);
  const formattedPrice = formatPriceDisplay(row.price);

  return `
    <article class="glass-card ad-card">
      <div class="ad-top-row">
        <div class="ad-badges">
          <span class="pill ${typeClass}">${escapeHtml(getAdTypeLabel(row.ad_type))}</span>
          <span class="pill">${escapeHtml(catLabel)}${topicText ? ` · ${escapeHtml(topicText)}` : ""}</span>
        </div>
        ${formattedPrice ? `<span class="pill pill-price">${escapeHtml(formattedPrice)}</span>` : ""}
      </div>

      <h2 class="ad-title">${escapeHtml(row.title)}</h2>
      ${row.description ? `<p class="ad-desc">${escapeHtml(row.description)}</p>` : ""}
      ${row.image_url ? `<img src="${escapeHtml(row.image_url)}" alt="${escapeHtml(row.title)}" class="ad-image" loading="lazy" />` : ""}

      <div class="ad-footer">
        <div class="ad-author">
          <span>${escapeHtml(row.author_name)}</span>
          ${profileLabel ? `<span class="pill">${escapeHtml(profileLabel)}</span>` : ""}
        </div>
        <div class="ad-contacts">
          ${renderContactsHtml(row.email, row.phone)}
        </div>
      </div>
      ${extraFooterHtml}
    </article>
  `;
}

function renderPublicListings() {
  const container = document.getElementById("public-listings-container");
  if (!container) return;

  const query = (document.getElementById("home-search")?.value || "").trim().toLowerCase();

  const filtered = approvedEntries.filter((row) => {
    if (activeCategoryFilter !== "all" && row.category !== activeCategoryFilter) {
      return false;
    }

    if (!query) return true;

    const searchable = [
      row.title,
      row.author_name,
      row.description,
      formatPriceDisplay(row.price),
      getCategoryLabel(row.category),
      getTopicLabel(row.category, row.topic),
      getProfileTypeLabel(row.profile_type)
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query);
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="glass-card empty-state">${escapeHtml(t("noResults"))}</div>`;
    return;
  }

  container.innerHTML = filtered
    .map((row) => {
      const adminDeleteFooter = isPublicAdmin
        ? `
          <div class="ad-footer" style="justify-content: flex-end;">
            <button type="button" class="btn-delete" data-public-delete-id="${row.id}">
              ${escapeHtml(t("deleteFromHomeBtn"))}
            </button>
          </div>
        `
        : "";
      return renderAdCardHtml(row, adminDeleteFooter);
    })
    .join("");

  if (isPublicAdmin) {
    container.querySelectorAll("[data-public-delete-id]").forEach((btn) => {
      btn.addEventListener("click", () => deleteFromPublicPage(btn.dataset.publicDeleteId));
    });
  }
}

async function deleteFromPublicPage(id) {
  if (!window.confirm(t("confirmDelete"))) return;

  const { error } = await sb
    .from("ovg_skills")
    .delete()
    .eq("id", id);

  if (error) {
    alert(`${t("errSubmit")}: ${error.message}`);
    return;
  }

  approvedEntries = approvedEntries.filter((item) => item.id !== id);
  renderPublicListings();
  renderProfileView();
}

function openFilterModal() {
  const list = document.getElementById("filter-categories-list");

  const options = [
    { id: "all", label: t("allCategories") },
    ...CATEGORIES.map((c) => ({ id: c.id, label: c[currentLang] }))
  ];

  list.innerHTML = options
    .map((opt) => `
      <button type="button" class="modal-option ${activeCategoryFilter === opt.id ? "selected" : ""}" data-cat="${opt.id}">
        <span>${escapeHtml(opt.label)}</span>
        <span>${activeCategoryFilter === opt.id ? "✓" : ""}</span>
      </button>
    `)
    .join("");

  list.querySelectorAll(".modal-option").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategoryFilter = btn.dataset.cat;
      updateActiveFilterBar();
      renderQuickCategoryPills();
      renderPublicListings();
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

async function handleAdSubmit(e) {
  e.preventDefault();
  const feedback = document.getElementById("form-feedback");
  feedback.classList.add("hidden");
  feedback.classList.remove("error");

  if (document.getElementById("hp-website").value) {
    feedback.textContent = t("successSubmit");
    feedback.classList.remove("hidden");
    e.target.reset();
    return;
  }

  const adType = document.getElementById("input-ad-type").value;
  const price = formatPriceDisplay(document.getElementById("input-price").value);
  const title = document.getElementById("input-title").value.trim();
  const category = document.getElementById("input-category").value;
  const rawTopic = document.getElementById("input-topic").value;
  const customTopic = document.getElementById("input-custom-topic").value.trim();
  const topic = rawTopic === "__custom__" ? (customTopic ? `custom:${customTopic}` : "") : rawTopic;
  const profileType = document.getElementById("input-profile-type").value;
  const authorName = document.getElementById("input-author-name").value.trim();
  const email = document.getElementById("input-email").value.trim();
  const phone = document.getElementById("input-phone").value.trim();
  const description = document.getElementById("input-description").value.trim();

  if (!title || !category || !profileType || !authorName) {
    feedback.textContent = t("errRequiredFields");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    return;
  }

  if (!email && !phone) {
    feedback.textContent = t("errNoContact");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    return;
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    feedback.textContent = t("errInvalidEmail");
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    return;
  }

  const payload = {
    id: generateUUID(),
    ad_type: adType,
    price: price,
    title: title,
    category: category,
    topic: topic,
    profile_type: profileType,
    author_name: authorName,
    email: email,
    phone: phone,
    description: description,
    gift_suitable: false,
    image_url: selectedImageDataUrl || "",
    status: "pending"
  };

  const submitBtn = document.getElementById("btn-submit-form");
  submitBtn.disabled = true;
  submitBtn.textContent = t("submitting");

  const { error } = await sb.from("ovg_skills").insert([payload]);

  submitBtn.disabled = false;
  submitBtn.textContent = t("submitBtn");

  if (error) {
    feedback.textContent = `${t("errSubmit")}: ${error.message}`;
    feedback.classList.add("error");
    feedback.classList.remove("hidden");
    return;
  }

  const existingProfile = getSavedProfile();
  saveLocalProfile({
    profile_type: profileType,
    author_name: authorName,
    email: email || (existingProfile ? existingProfile.email : ""),
    phone: phone || (existingProfile ? existingProfile.phone : ""),
    bio: existingProfile ? existingProfile.bio : ""
  });

  addLocalSubmission(payload);

  e.target.reset();
  clearSelectedImage();
  populateCategorySelect(false);
  prefillFormFromProfile();

  feedback.textContent = t("successSubmit");
  feedback.classList.remove("hidden");
}

// =====================================================================
// 6. PROFILS (Izveide, labošana un automātiska saglabāšana ierīcē)
// =====================================================================
function renderProfileView() {
  const container = document.getElementById("profile-content");
  const avatar = document.getElementById("profile-avatar");
  const subSection = document.getElementById("my-submissions-section");
  const subList = document.getElementById("my-submissions-list");
  if (!container || !avatar) return;

  const profile = getSavedProfile();

  if (!profile && !isEditingProfile) {
    avatar.textContent = "OV";
    container.innerHTML = `
      <p class="profile-value" style="margin-bottom: 6px;">${escapeHtml(t("profileEmptyTitle"))}</p>
      <p class="section-subtitle">${escapeHtml(t("profileEmptyDesc"))}</p>
      <button type="button" id="btn-start-create-profile" class="glass-btn primary-btn full-width">
        ${escapeHtml(t("createProfileBtn"))}
      </button>
    `;
    document.getElementById("btn-start-create-profile").addEventListener("click", () => {
      isEditingProfile = true;
      renderProfileView();
    });
  } else if (isEditingProfile) {
    const p = profile || { profile_type: "", author_name: "", email: "", phone: "", bio: "" };
    avatar.textContent = p.author_name ? p.author_name.slice(0, 2).toUpperCase() : "OV";

    container.innerHTML = `
      <form id="local-profile-form">
        <div class="form-group">
          <label for="prof-type">${escapeHtml(t("profileTypeLabel"))}</label>
          <select id="prof-type" class="glass-input glass-select" required>
            <option value="">${escapeHtml(t("chooseProfileType"))}</option>
            <option value="student" ${p.profile_type === "student" ? "selected" : ""}>${escapeHtml(t("profileStudent"))}</option>
            <option value="alumni" ${p.profile_type === "alumni" ? "selected" : ""}>${escapeHtml(t("profileAlumni"))}</option>
          </select>
        </div>

        <div class="form-group">
          <label for="prof-name">${escapeHtml(t("authorNameLabel"))}</label>
          <input type="text" id="prof-name" class="glass-input" required maxlength="80" value="${escapeHtml(p.author_name)}" placeholder="${escapeHtml(t("authorNamePh"))}" />
        </div>

        <div class="form-group">
          <label for="prof-email">${escapeHtml(t("emailLabel"))}</label>
          <input type="email" id="prof-email" class="glass-input" maxlength="100" value="${escapeHtml(p.email)}" placeholder="${escapeHtml(t("emailPh"))}" />
        </div>

        <div class="form-group">
          <label for="prof-phone">${escapeHtml(t("phoneLabel"))}</label>
          <input type="tel" id="prof-phone" class="glass-input" maxlength="30" value="${escapeHtml(p.phone)}" placeholder="+371 20000000" />
        </div>

        <div class="form-group">
          <label for="prof-bio">${escapeHtml(t("profileBioLabel"))}</label>
          <textarea id="prof-bio" class="glass-input glass-textarea" rows="3" maxlength="300" placeholder="${escapeHtml(t("profileBioPh"))}">${escapeHtml(p.bio || "")}</textarea>
        </div>

        <div class="profile-actions">
          <button type="submit" class="glass-btn primary-btn">${escapeHtml(t("saveProfileBtn"))}</button>
          <button type="button" id="btn-cancel-profile" class="glass-btn">${escapeHtml(t("cancelBtn"))}</button>
        </div>
      </form>
    `;

    document.getElementById("btn-cancel-profile").addEventListener("click", () => {
      isEditingProfile = false;
      renderProfileView();
    });

    document.getElementById("local-profile-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const updated = {
        profile_type: document.getElementById("prof-type").value,
        author_name: document.getElementById("prof-name").value.trim(),
        email: document.getElementById("prof-email").value.trim(),
        phone: document.getElementById("prof-phone").value.trim(),
        bio: document.getElementById("prof-bio").value.trim()
      };
      if (!updated.profile_type || !updated.author_name) return;

      saveLocalProfile(updated);
      isEditingProfile = false;
      prefillFormFromProfile();
      renderProfileView();
    });
  } else {
    const initials = profile.author_name
      .split(/\s+/)
      .map((w) => w[0])
      .join("")
      .slice(0, 2)
      .toUpperCase();
    avatar.textContent = initials || "OV";

    container.innerHTML = `
      <div class="profile-row">
        <div class="profile-label">${escapeHtml(t("authorNameLabel"))}</div>
        <div class="profile-value">${escapeHtml(profile.author_name)} <span class="pill" style="margin-left: 6px;">${escapeHtml(getProfileTypeLabel(profile.profile_type))}</span></div>
      </div>
      ${profile.email ? `
        <div class="profile-row">
          <div class="profile-label">${escapeHtml(t("emailLabel"))}</div>
          <div class="profile-value">${escapeHtml(profile.email)}</div>
        </div>` : ""}
      ${profile.phone ? `
        <div class="profile-row">
          <div class="profile-label">${escapeHtml(t("phoneLabel"))}</div>
          <div class="profile-value">${escapeHtml(profile.phone)}</div>
        </div>` : ""}
      ${profile.bio ? `
        <div class="profile-row">
          <div class="profile-label">${escapeHtml(t("profileBioLabel"))}</div>
          <div class="ad-desc">${escapeHtml(profile.bio)}</div>
        </div>` : ""}

      <div class="profile-actions">
        <button type="button" id="btn-edit-profile" class="glass-btn primary-btn small-btn">${escapeHtml(t("editProfileBtn"))}</button>
        <button type="button" id="btn-delete-profile" class="glass-btn danger-btn small-btn">${escapeHtml(t("deleteProfileBtn"))}</button>
      </div>
    `;

    document.getElementById("btn-edit-profile").addEventListener("click", () => {
      isEditingProfile = true;
      renderProfileView();
    });

    document.getElementById("btn-delete-profile").addEventListener("click", () => {
      if (!window.confirm(t("confirmDeleteProfile"))) return;
      localStorage.removeItem("ovg_saved_profile");
      isEditingProfile = false;
      renderProfileView();
    });
  }

  const submissions = getLocalSubmissions();
  if (submissions.length === 0) {
    subSection.classList.add("hidden");
  } else {
    subSection.classList.remove("hidden");
    subList.innerHTML = submissions
      .map((item) => {
        const isLive = approvedEntries.some((live) => live.id === item.id);
        const statusHtml = `
          <div style="margin-top: 4px;">
            <span class="status-pill ${isLive ? "approved" : "pending"}">
              ${isLive ? `✓ ${escapeHtml(t("statusApproved"))}` : `⏳ ${escapeHtml(t("statusPending"))}`}
            </span>
          </div>
        `;
        return renderAdCardHtml(item, statusHtml);
      })
      .join("");
  }
}

// =====================================================================
// 7. ADMINISTRATORA PANELIS (admin.html)
// =====================================================================
async function initAdminPage() {
  document.getElementById("btn-lang-toggle").addEventListener("click", toggleLanguage);
  document.getElementById("admin-login-form").addEventListener("submit", handleAdminLogin);
  document.getElementById("btn-admin-logout").addEventListener("click", handleAdminLogout);
  document.getElementById("admin-search").addEventListener("input", renderAdminListings);

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      adminStatusFilter = btn.dataset.statusFilter;
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderAdminListings();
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
    errBox.textContent = `${t("loginError")} (${error.message})`;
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
  const container = document.getElementById("admin-listings-container");
  container.innerHTML = `<div class="glass-card empty-state">${escapeHtml(t("loading"))}</div>`;

  const { data, error } = await sb
    .from("ovg_skills")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    container.innerHTML = `<div class="glass-card empty-state">${escapeHtml(t("errSubmit"))}: ${escapeHtml(error.message)}</div>`;
    return;
  }

  adminEntries = data || [];
  updateAdminCounts();
  renderAdminListings();
}

function updateAdminCounts() {
  const pendingCount = adminEntries.filter((r) => r.status === "pending").length;
  const approvedCount = adminEntries.filter((r) => r.status === "approved").length;

  document.getElementById("count-pending").textContent = String(pendingCount);
  document.getElementById("count-approved").textContent = String(approvedCount);
  document.getElementById("count-all").textContent = String(adminEntries.length);
}

function renderAdminListings() {
  const container = document.getElementById("admin-listings-container");
  if (!container) return;

  const query = (document.getElementById("admin-search")?.value || "").trim().toLowerCase();

  const filtered = adminEntries.filter((row) => {
    if (adminStatusFilter !== "all" && row.status !== adminStatusFilter) return false;
    if (!query) return true;

    const searchable = [
      row.title,
      row.author_name,
      row.email,
      row.phone,
      row.description,
      formatPriceDisplay(row.price),
      getCategoryLabel(row.category),
      getTopicLabel(row.category, row.topic)
    ]
      .join(" ")
      .toLowerCase();

    return searchable.includes(query);
  });

  if (filtered.length === 0) {
    container.innerHTML = `<div class="glass-card empty-state">${escapeHtml(t("noResults"))}</div>`;
    return;
  }

  container.innerHTML = filtered
    .map((row) => {
      const approveBtn = row.status === "pending"
        ? `<button type="button" class="btn-approve" data-approve-id="${row.id}">✓ ${escapeHtml(t("approveBtn"))}</button>`
        : "";

      const adminControls = `
        <div class="ad-footer">
          <span class="status-pill ${row.status}">
            ${row.status === "approved" ? `✓ ${escapeHtml(t("statusApproved"))}` : `⏳ ${escapeHtml(t("statusPending"))}`}
          </span>
          <div class="action-btns">
            ${approveBtn}
            <button type="button" class="btn-delete" data-delete-id="${row.id}">✕ ${escapeHtml(t("deleteBtn"))}</button>
          </div>
        </div>
      `;

      return renderAdCardHtml(row, adminControls);
    })
    .join("");

  container.querySelectorAll("[data-approve-id]").forEach((btn) => {
    btn.addEventListener("click", () => approveEntry(btn.dataset.approveId));
  });

  container.querySelectorAll("[data-delete-id]").forEach((btn) => {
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
// 8. LIETOTNES PALAIŠANA
// =====================================================================
document.addEventListener("DOMContentLoaded", () => {
  if (document.body.dataset.page === "admin") {
    initAdminPage();
  } else {
    initPublicPage();
  }
});
