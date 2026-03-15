const translations = {}

let currentLang = navigator.language || 'en-US';

function t(key, params = {}) {
  let translation = translations[currentLang] && translations[currentLang][key] ? translations[currentLang][key] : key;
  Object.keys(params).forEach(param => {
    translation = translation.replace(`{${param}}`, params[param]);
  });
  return translation;
}

function hasTranslation(key) {
  return translations[currentLang] && translations[currentLang][key];
}

function translatePage() {
  document.documentElement.lang = currentLang;
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    el.textContent = t(key);
  });
}

function setLanguage(lang) {
  if (Object.keys(translations).includes(lang)) {
    currentLang = lang;
    localStorage.setItem('preferredLanguage', lang);
    translatePage();
  }
}

function bindLanguageSelector() {
  const langSelect = document.getElementById('language-selector');
  langSelect.value = currentLang;
  langSelect.addEventListener('change', (e) => {
    setLanguage(e.target.value);
  });
}

function initI18n() {
  const savedLang = localStorage.getItem('preferredLanguage');
  setLanguage(savedLang ?? navigator.language ?? 'en-US');
  bindLanguageSelector();
}

document.addEventListener('DOMContentLoaded', initI18n);
