(() => {
  const storageKey = 'campustown-color-theme';
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const root = document.documentElement;
  let preference;
  try {
    const saved = window.localStorage.getItem(storageKey);
    if (saved === 'light' || saved === 'dark') preference = saved;
  } catch {
    // Storage restrictions should leave the theme controls usable.
  }

  function updateTheme() {
    const theme = preference ?? (system.matches ? 'dark' : 'light');
    const changed = root.dataset.theme !== theme;
    root.dataset.theme = theme;
    for (const button of document.querySelectorAll('#theme-controls [data-mode]')) {
      button.setAttribute('aria-pressed', String(button.dataset.mode === theme));
    }
    if (changed) window.dispatchEvent(new Event('campustown-themechange'));
  }

  updateTheme();
  system.addEventListener('change', updateTheme);
  document.addEventListener('DOMContentLoaded', () => {
    document.getElementById('theme-controls').addEventListener('click', event => {
      const button = event.target.closest('button[data-mode]');
      if (!button) return;
      preference = button.dataset.mode;
      try {
        window.localStorage.setItem(storageKey, preference);
      } catch {
        // Keep the visitor's choice for the current page when storage is unavailable.
      }
      updateTheme();
    });
    updateTheme();
  });
})();
