// Share the selected language across the homepage and student guides.
(() => {
  const key = 'python4data-26fall.language';
  const buttons = document.querySelectorAll('.language [data-lang]');
  const labels = [];
  for (const [selector, attr] of [['data-zh', null], ['data-zh-aria', 'aria-label'], ['data-zh-content', 'content'], ['data-zh-alt', 'alt']]) {
    for (const element of document.querySelectorAll('[' + selector + ']')) {
      const en = attr ? element.getAttribute(attr) : element.textContent;
      const zh = element.getAttribute(selector);
      labels.push({element, attr, en, zh});
    }
  }

  function setLanguage(language) {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    for (const label of labels) {
      if (label.attr) label.element.setAttribute(label.attr, label[language]);
      else label.element.textContent = label[language];
    }
    // Explicit links also work if browser storage is unavailable or a tab is shared.
    for (const link of document.querySelectorAll('a[data-language-link]')) {
      const url = new URL(link.href);
      url.searchParams.set('lang', language);
      link.href = url.href;
    }
    for (const button of buttons) {
      button.setAttribute('aria-pressed', button.dataset.lang === language);
    }
    try { localStorage.setItem(key, language); } catch {}
  }

  for (const button of buttons) {
    button.addEventListener('click', () => {
      const language = button.dataset.lang;
      setLanguage(language);
      const url = new URL(location.href);
      url.searchParams.set('lang', language);
      try { history.replaceState(history.state, '', url); } catch {}
    });
  }
  let language = new URL(location.href).searchParams.get('lang');
  if (language !== 'en' && language !== 'zh') {
    try { language = localStorage.getItem(key); } catch {}
  }
  setLanguage(language === 'zh' ? 'zh' : 'en');
})();
