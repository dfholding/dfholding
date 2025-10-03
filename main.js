/* Language handling */
const SUPPORTED_LOCALES = ["fr", "en"];
let currentLocale = localStorage.getItem("dfh-locale") || (navigator.language?.startsWith("fr") ? "fr" : "en");

function applyTranslations(locale) {
  const dict = window.TRANSLATIONS?.[locale] || {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const text = key?.split(".").reduce((acc, k) => (acc ? acc[k] : undefined), dict);
    if (typeof text === "string") {
      el.textContent = text;
    }
  });
  document.documentElement.lang = locale;
  localStorage.setItem("dfh-locale", locale);
}

function toggleLocale() {
  const next = currentLocale === "fr" ? "en" : "fr";
  currentLocale = next;
  applyTranslations(currentLocale);
  const toggles = document.querySelectorAll(".lang-toggle");
  toggles.forEach(btn => btn.textContent = currentLocale.toUpperCase());
}

document.addEventListener("DOMContentLoaded", () => {
  // Init language
  applyTranslations(currentLocale);
  document.querySelectorAll(".lang-toggle").forEach((btn) => btn.addEventListener("click", toggleLocale));

  // Search handling
  const searchInputs = document.querySelectorAll("#search-input");
  const resultsBox = document.querySelector(".search-results");
  searchInputs.forEach((input) => {
    input.addEventListener("input", (e) => {
      const q = String(e.target.value || "").trim();
      if (!q) { if (resultsBox) resultsBox.classList.remove("active"); return; }
      const results = window.searchIndex ? window.searchIndex(q) : [];
      if (!resultsBox) return;
      resultsBox.innerHTML = results.slice(0, 10).map(r => `<a href="${r.href}"><strong>${r.title}</strong><br><span class=\"muted\">${r.snippet}</span></a>`).join("");
      resultsBox.classList.toggle("active", results.length > 0);
    });
    input.addEventListener("focus", () => { if (resultsBox && resultsBox.innerHTML) resultsBox.classList.add("active"); });
  });
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search")) {
      const box = document.querySelector(".search-results");
      if (box) box.classList.remove("active");
    }
  });

  // Generic form handlers
  document.querySelectorAll("form[data-success]").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const successMsg = form.getAttribute("data-success") || "Submitted";
      alert(successMsg);
      form.reset();
    });
  });
});

