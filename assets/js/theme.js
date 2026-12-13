(() => {
  const key = 'learn-with-ajinkya-theme';
  try {
    const theme = localStorage.getItem(key);
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.dataset.theme = theme;
    }
  } catch {
    // The system color preference still applies when storage is unavailable.
  }
})();
