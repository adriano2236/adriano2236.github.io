const root = document.documentElement;
const language = document.querySelector('#language');
const theme = document.querySelector('#theme');
const themeColor = document.querySelector('meta[name="theme-color"]');

function preference(key, fallback) {
  try {
    return localStorage.getItem(key) ?? fallback;
  } catch {
    return fallback;
  }
}

function savePreference(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    // Preferences still work for the current page when storage is unavailable.
  }
}

const translations = [...document.querySelectorAll('[data-en], [data-label-en]')].map(element => {
  const isLabel = element.hasAttribute('data-label-en');
  return {
    element,
    isLabel,
    pt: isLabel ? element.getAttribute('aria-label') : element.textContent,
    en: isLabel ? element.dataset.labelEn : element.dataset.en,
  };
});

function updateThemeLabel() {
  const light = root.dataset.theme === 'light';
  const english = root.lang === 'en';
  const label = english
    ? (light ? 'Switch to dark theme' : 'Switch to light theme')
    : (light ? 'Ativar tema escuro' : 'Ativar tema claro');
  theme.setAttribute('aria-label', label);
  theme.title = label;
}

function applyLanguage(value) {
  const english = value === 'en';
  root.lang = english ? 'en' : 'pt-BR';
  document.title = english
    ? 'Adriano Almeida · Front-end Developer'
    : 'Adriano Almeida · Desenvolvedor front-end';
  language.setAttribute('aria-label', english ? 'Mudar para português' : 'Switch to English');
  language.title = language.getAttribute('aria-label');

  for (const { element, isLabel, pt, en } of translations) {
    const text = english ? en : pt;
    if (isLabel) element.setAttribute('aria-label', text);
    else element.textContent = text;
  }

  updateThemeLabel();
}

function applyTheme(value) {
  root.dataset.theme = value === 'light' ? 'light' : 'dark';
  themeColor.content = root.dataset.theme === 'light' ? '#f4f5ef' : '#101211';
  updateThemeLabel();
}

applyLanguage(preference('portfolio-language', 'pt-BR'));
applyTheme(preference('portfolio-theme', 'dark'));

language.addEventListener('click', () => {
  applyLanguage(root.lang === 'en' ? 'pt-BR' : 'en');
  savePreference('portfolio-language', root.lang);
});

theme.addEventListener('click', () => {
  applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark');
  savePreference('portfolio-theme', root.dataset.theme);
});

language.hidden = false;
theme.hidden = false;
