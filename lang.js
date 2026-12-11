(function () {
  const STORAGE_KEY = "wordkeep_legal_lang";

  function normalizeLang(value) {
    if (!value) return null;
    const v = String(value).toLowerCase();
    if (v === "en" || v.indexOf("en-") === 0) return "en";
    if (v === "zh" || v.indexOf("zh-") === 0) return "zh";
    return null;
  }

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const fromQuery = normalizeLang(params.get("lang"));
      if (fromQuery) return fromQuery;
    } catch {
      // Ignore URLSearchParams errors on older browsers
    }

    try {
      const fromStorage = normalizeLang(window.localStorage.getItem(STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch {
      // Ignore storage access errors
    }

    return "zh";
  }

  function applyLang(lang) {
    const safeLang = lang === "en" ? "en" : "zh";
    const root = document.documentElement;
    root.setAttribute("data-active-lang", safeLang);
    root.setAttribute("lang", safeLang === "en" ? "en" : "zh-Hant");

    const buttons = document.querySelectorAll("[data-set-lang]");
    for (let i = 0; i < buttons.length; i += 1) {
      const btn = buttons[i];
      const isMatch = btn.getAttribute("data-set-lang") === safeLang;
      if (isMatch) {
        btn.classList.add("active");
        btn.setAttribute("aria-pressed", "true");
      } else {
        btn.classList.remove("active");
        btn.setAttribute("aria-pressed", "false");
      }
    }

    const pageTitle = root.getAttribute("data-title-" + safeLang);
    if (pageTitle) {
      document.title = pageTitle;
    }

    try {
      window.localStorage.setItem(STORAGE_KEY, safeLang);
    } catch {
      // Ignore storage errors
    }
  }

  applyLang(detectInitialLang());

  document.addEventListener("DOMContentLoaded", function () {
    applyLang(detectInitialLang());
    const buttons = document.querySelectorAll("[data-set-lang]");
    for (let i = 0; i < buttons.length; i += 1) {
      buttons[i].addEventListener("click", function () {
        const targetLang = this.getAttribute("data-set-lang");
        applyLang(targetLang);
      });
    }
  });
})();
