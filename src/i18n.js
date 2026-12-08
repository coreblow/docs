/**
 * Multi-locale foundation for CoreBlow Docs (docs.coreblow.com).
 * Starts with English ("/") and Bahasa Indonesia ("/id"), designed to scale cleanly
 * to additional locales by adding a locale entry + docs/<locale>/ folder.
 */

export const SUPPORTED_LOCALES = [
  { code: "en", label: "English", shortLabel: "EN", prefix: "", htmlLang: "en" },
  { code: "id", label: "Bahasa Indonesia", shortLabel: "ID", prefix: "/id", htmlLang: "id" },
];

export const LOCALE_CODES = new Set(SUPPORTED_LOCALES.map((item) => item.code));
export const NON_DEFAULT_LOCALE_CODES = new Set(
  SUPPORTED_LOCALES.filter((item) => item.code !== "en").map((item) => item.code),
);

export function getLocaleMeta(code) {
  return SUPPORTED_LOCALES.find((item) => item.code === code) ?? SUPPORTED_LOCALES[0];
}

/**
 * Splits an incoming URL pathname into `{ locale, canonicalRoute }`.
 * Example: "/id/getting-started/quickstart" -> { locale: "id", canonicalRoute: "/getting-started/quickstart" }
 * Example: "/id" -> { locale: "id", canonicalRoute: "/" }
 * Example: "/cli/setup" -> { locale: "en", canonicalRoute: "/cli/setup" }
 */
export function parseLocalePath(pathname) {
  const cleaned = String(pathname ?? "/").replace(/\/+$/, "") || "/";
  for (const loc of SUPPORTED_LOCALES) {
    if (!loc.prefix) continue;
    if (cleaned === loc.prefix) {
      return { locale: loc.code, canonicalRoute: "/" };
    }
    if (cleaned.startsWith(`${loc.prefix}/`)) {
      const rest = cleaned.slice(loc.prefix.length);
      return { locale: loc.code, canonicalRoute: rest === "/index" ? "/" : rest || "/" };
    }
  }
  return { locale: "en", canonicalRoute: cleaned === "/index" ? "/" : cleaned };
}

/**
 * Prefixes an internal canonical route with the active locale prefix.
 * External URLs, hash links, and static/system endpoints stay untouched.
 */
export function localizeRoute(href, locale = "en") {
  const raw = String(href ?? "/").trim();
  if (!raw) return locale === "en" ? "/" : `/${locale}`;
  if (
    /^https?:\/\//i.test(raw) ||
    raw.startsWith("#") ||
    raw.startsWith("mailto:") ||
    raw.startsWith("/assets/") ||
    raw.startsWith("/raw") ||
    raw === "/llms.txt" ||
    raw === "/llms-full.txt" ||
    raw === "/health" ||
    raw === "/docs.json" ||
    raw === "/search-index.json"
  ) {
    return raw;
  }
  const meta = getLocaleMeta(locale);
  if (!meta.prefix) {
    return raw;
  }
  if (raw === meta.prefix || raw.startsWith(`${meta.prefix}/`)) {
    return raw;
  }
  if (raw === "/") {
    return meta.prefix;
  }
  if (raw.startsWith("/")) {
    return `${meta.prefix}${raw}`;
  }
  return raw;
}

const TAB_LABELS_ID = {
  "Getting Started": "Mulai",
  "User Guide": "Panduan Pengguna",
  Guides: "Panduan Lanjutan",
  Integrations: "Integrasi",
  CLI: "CLI",
  "Developer Guide": "Panduan Pengembang",
  Reference: "Referensi",
};

const GROUP_LABELS_ID = {
  // Getting Started
  "Start Here": "Mulai Di Sini",
  "Platform Installation": "Instalasi Platform",
  "Upgrades & Help": "Upgrade & Bantuan",
  // CLI functional groups
  "CLI Overview": "Ringkasan CLI",
  "Setup & Configuration": "Penyiapan & Konfigurasi",
  "Chat, TUI & Models": "Chat, TUI & Model",
  "Gateway & Operations": "Gateway & Operasi",
  "Agents, Automation & Tools": "Agen, Otomasi & Alat",
  "Channels & Messaging": "Saluran & Pesan",
  "Security & Diagnostics": "Keamanan & Diagnostik",
  "CLI Reference & Commands": "Referensi & Perintah CLI",
  // Other tabs
  "Core Concepts": "Konsep Inti",
  "Gateway & Control UI": "Gateway & Control UI",
  "Providers & Channels": "Provider & Saluran",
  "Plugins & Skills": "Plugin & Skills",
  "Security & Operations": "Keamanan & Operasi",
  "Contributing, UI Builds & Fleet": "Kontribusi, Build UI & Fleet",
  "API & Schemas": "API & Skema",
};

export function translateTabLabel(label, locale = "en") {
  if (locale === "id" && TAB_LABELS_ID[label]) {
    return TAB_LABELS_ID[label];
  }
  return label;
}

export function translateGroupLabel(label, locale = "en") {
  if (locale === "id" && GROUP_LABELS_ID[label]) {
    return GROUP_LABELS_ID[label];
  }
  return label;
}

export const UI_STRINGS = {
  en: {
    siteName: "CoreBlow Docs",
    versionBadge: "v2.6",
    menu: "Menu",
    close: "Close",
    navigation: "Navigation",
    sections: "Sections",
    searchDocs: "Search docs",
    searchPlaceholder: "Search CoreBlow docs...",
    searchLoading: "Loading documentation index...",
    searchFetching: "Fetching /search-index.json",
    searchSuggested: "Suggested",
    searchPopular: "Popular docs",
    searchNoResults: "No results",
    searchTryAgain: "Try a different query.",
    searchTitle: "Search",
    searchButton: "Search",
    searchResultsCount: (n) => `${n} results`,
    searchEmpty: "No documents matched the query.",
    themeDark: "Dark",
    themeLight: "Light",
    toggleThemeAria: "Toggle color theme",
    languageLabel: "Language",
    website: "Website",
    corehub: "CoreHub",
    github: "GitHub",
    onThisPage: "On this page",
    overview: "Overview",
    breadcrumbsDocs: "Docs",
    copyPage: "Copy page",
    copiedMarkdown: "Copied Markdown!",
    morePageActions: "More page actions",
    viewAsMarkdown: "View as Markdown",
    openInChatGPT: "Open in ChatGPT",
    openInClaude: "Open in Claude",
    copyLlmsTxt: "Copy llms.txt URL",
    copied: "Copied!",
    copy: "Copy",
    copySectionLink: "Copy link to section",
    wasHelpful: "Was this page helpful?",
    yes: "Yes",
    no: "No",
    feedbackYes: "Thanks for the feedback!",
    feedbackNo: "Thanks — feel free to raise an issue on GitHub.",
    editSource: "Edit source",
    raiseIssue: "Raise issue",
    previous: "Previous",
    next: "Next",
    notFoundTitle: "Document not found",
    notFoundBody: (route) => `No CoreBlow document exists at <code>${route}</code>.`,
    notFoundReturn: "Return to the documentation index",
    fallbackNotice: "",
    footerLeft: "CoreBlow Documentation · Released under Apache-2.0",
    footerRight: "Maintained in github.com/coreblow/docs",
    // Homepage
    homeReleasePill: "New release · v2.6.1-beta.3 · What's new in CoreBlow",
    homeTitle: "CoreBlow Docs",
    homeLead:
      "Guides, CLI reference, 43+ model providers, messaging channels, and local-first Gateway operations for running CoreBlow on your own hardware.",
    homeCtaStart: "Get Started",
    homeCtaInstall: "Install",
    homeCtaCli: "CLI Reference",
    homeQuickstartTitle: "Quickstart in 3 steps",
    homeStep1Title: "Install CoreBlow",
    homeStep1Desc: "One-line bootstrapper checks Node.js 22+ and installs the CoreBlow CLI.",
    homeStep2Title: "Run the interactive Setup Wizard",
    homeStep2Desc: "Pick from 43+ LLM providers or Ollama, auto-sync live /models, and set reasoning effort.",
    homeStep3Title: "Start chatting or connect channels",
    homeStep3Desc: "Launch the Ink TUI, open CoreBlow Studio Desktop, or bridge Telegram, Discord, Slack & WhatsApp.",
    homeStartHere: "Start here",
    homeIntegrationsTitle: "Messaging Channels",
    homeIntegrationsDesc:
      "Connect CoreBlow directly to your messaging platforms with DM pairing, allowlists, and per-channel session isolation.",
    homeChannelsAll: "All 22 channels",
    homeArchTitle: "How CoreBlow works",
    homeArchExpand: "Expand diagram",
    homeArchClose: "Close",
    homeExploreArea: "Explore by area",
    homeTabUnix: "macOS / Linux",
    homeTabWin: "Windows PowerShell",
    homeTabNpm: "npm / pnpm",
    homeAreaIntegrations: "Integrations Overview",
    homeAreaChannels: "Messaging Channels",
    homeAreaProviders: "Model Providers (43+)",
    homeAreaPlugins: "Plugins & CoreHub",
    homeAreaApi: "API Reference",
    homeAreaLlms: "llms.txt (AI Index)",
  },
  id: {
    siteName: "CoreBlow Docs",
    versionBadge: "v2.6",
    menu: "Menu",
    close: "Tutup",
    navigation: "Navigasi",
    sections: "Bagian",
    searchDocs: "Cari dokumentasi",
    searchPlaceholder: "Cari dokumentasi CoreBlow...",
    searchLoading: "Memuat indeks dokumentasi...",
    searchFetching: "Mengambil /search-index.json",
    searchSuggested: "Disarankan",
    searchPopular: "Dokumen populer",
    searchNoResults: "Tidak ada hasil",
    searchTryAgain: "Coba kata kunci lain.",
    searchTitle: "Pencarian",
    searchButton: "Cari",
    searchResultsCount: (n) => `${n} hasil`,
    searchEmpty: "Tidak ada dokumen yang cocok dengan pencarian.",
    themeDark: "Gelap",
    themeLight: "Terang",
    toggleThemeAria: "Ganti tema warna",
    languageLabel: "Bahasa",
    website: "Situs Web",
    corehub: "CoreHub",
    github: "GitHub",
    onThisPage: "Di halaman ini",
    overview: "Ringkasan",
    breadcrumbsDocs: "Dokumentasi",
    copyPage: "Salin halaman",
    copiedMarkdown: "Markdown tersalin!",
    morePageActions: "Aksi halaman lainnya",
    viewAsMarkdown: "Lihat sebagai Markdown",
    openInChatGPT: "Buka di ChatGPT",
    openInClaude: "Buka di Claude",
    copyLlmsTxt: "Salin URL llms.txt",
    copied: "Tersalin!",
    copy: "Salin",
    copySectionLink: "Salin tautan bagian",
    wasHelpful: "Apakah halaman ini membantu?",
    yes: "Ya",
    no: "Tidak",
    feedbackYes: "Terima kasih atas masukannya!",
    feedbackNo: "Terima kasih — silakan laporkan kendala di GitHub.",
    editSource: "Edit sumber",
    raiseIssue: "Laporkan masalah",
    previous: "Sebelumnya",
    next: "Berikutnya",
    notFoundTitle: "Dokumen tidak ditemukan",
    notFoundBody: (route) => `Tidak ada dokumen CoreBlow di alamat <code>${route}</code>.`,
    notFoundReturn: "Kembali ke beranda dokumentasi",
    fallbackNotice:
      "Halaman ini belum diterjemahkan ke Bahasa Indonesia — menampilkan versi English dengan navigasi Bahasa Indonesia.",
    footerLeft: "Dokumentasi CoreBlow · Lisensi Apache-2.0",
    footerRight: "Dikelola di github.com/coreblow/docs",
    // Homepage
    homeReleasePill: "Rilis baru · v2.6.1-beta.3 · Lihat perubahan terbaru CoreBlow",
    homeTitle: "Dokumentasi CoreBlow",
    homeLead:
      "Panduan instalasi, referensi CLI, 43+ provider AI, saluran pesan, dan operasional Gateway local-first untuk menjalankan CoreBlow di perangkat Anda sendiri.",
    homeCtaStart: "Mulai Cepat",
    homeCtaInstall: "Instalasi",
    homeCtaCli: "Referensi CLI",
    homeQuickstartTitle: "Mulai cepat dalam 3 langkah",
    homeStep1Title: "Instal CoreBlow",
    homeStep1Desc: "Installer satu baris memverifikasi Node.js 22+ dan memasang CoreBlow CLI.",
    homeStep2Title: "Jalankan Setup Wizard interaktif",
    homeStep2Desc:
      "Pilih dari 43+ provider LLM atau Ollama lokal, auto-sync live /models, dan atur tingkat reasoning.",
    homeStep3Title: "Mulai chat atau hubungkan saluran",
    homeStep3Desc:
      "Buka Ink TUI, CoreBlow Studio Desktop, atau hubungkan Telegram, Discord, Slack & WhatsApp.",
    homeStartHere: "Mulai di sini",
    homeIntegrationsTitle: "Saluran Pesan",
    homeIntegrationsDesc:
      "Hubungkan CoreBlow langsung ke platform chat Anda dengan DM pairing, allowlist, dan isolasi sesi per saluran.",
    homeChannelsAll: "Semua 22 saluran",
    homeArchTitle: "Cara kerja CoreBlow",
    homeArchExpand: "Perbesar diagram",
    homeArchClose: "Tutup",
    homeExploreArea: "Jelajahi per area",
    homeTabUnix: "macOS / Linux",
    homeTabWin: "Windows PowerShell",
    homeTabNpm: "npm / pnpm",
    homeAreaIntegrations: "Ringkasan Integrasi",
    homeAreaChannels: "Saluran Pesan",
    homeAreaProviders: "Provider Model (43+)",
    homeAreaPlugins: "Plugin & CoreHub",
    homeAreaApi: "Referensi API",
    homeAreaLlms: "llms.txt (Indeks AI)",
  },
};

export function tUi(locale) {
  return UI_STRINGS[locale] ?? UI_STRINGS.en;
}
