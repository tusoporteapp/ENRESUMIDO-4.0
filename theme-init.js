(function () {
  var THEMES = {
    paper: { bg: '#ffffff', ink: '#1c1c1e' },
    sepia: { bg: '#faf3e4', ink: '#32261a' },
    night: { bg: '#121214', ink: '#f5f5f7' },
  };
  var theme = 'paper';
  try {
    var raw = window.localStorage.getItem('enresumido:theme');
    if (raw) {
      var parsed = raw;
      try {
        parsed = JSON.parse(raw);
      } catch (e) {
        parsed = raw.replace(/^"|"$/g, '');
      }
      if (parsed === 'night' || parsed === 'sepia' || parsed === 'paper') {
        theme = parsed;
      }
    }
  } catch (e) {
    theme = 'paper';
  }

  var palette = THEMES[theme] || THEMES.paper;
  var root = document.documentElement;
  root.dataset.theme = theme;
  if (theme === 'night') {
    root.classList.add('dark');
  } else {
    root.classList.remove('dark');
  }
  root.style.backgroundColor = palette.bg;
  root.style.color = palette.ink;
  root.style.colorScheme = theme === 'night' ? 'dark' : 'light';

  var applyBodyBg = function () {
    if (document.body) {
      document.body.style.backgroundColor = palette.bg;
      document.body.style.color = palette.ink;
    }
  };
  applyBodyBg();
  if (!document.body && typeof document.addEventListener === 'function') {
    document.addEventListener('DOMContentLoaded', applyBodyBg, { once: true });
  }

  var meta = document.getElementById('er-theme-color');
  if (meta) {
    meta.setAttribute('content', palette.bg);
  }

  // Capture Chrome/Android install prompt before React mounts so fast devices never miss it
  window.__erDeferredInstallPrompt = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault();
    window.__erDeferredInstallPrompt = e;
    window.dispatchEvent(new Event('er-install-prompt-ready'));
  });
})();
