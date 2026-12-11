/* XEVEXS Unified Theme v1 — theme switch only; does not touch cart/checkout actions */
(function () {
  'use strict';
  var KEY = 'xevexs-theme', root = document.documentElement;
  var allowed = { light: true, dark: true };
  function readTheme() {
    try { var saved = localStorage.getItem(KEY); return allowed[saved] ? saved : 'light'; }
    catch (e) { return 'light'; }
  }
  function applyTheme(theme) {
    theme = allowed[theme] ? theme : 'light';
    root.setAttribute('data-xevexs-theme', theme);
    try { localStorage.setItem(KEY, theme); } catch (e) {}
    var button = document.querySelector('.xevexs-theme-toggle');
    if (button) {
      var dark = theme === 'dark';
      button.setAttribute('aria-pressed', dark ? 'true' : 'false');
      button.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
      button.title = dark ? 'الوضع الفاتح' : 'الوضع الداكن';
      button.innerHTML = '<span class="xevexs-theme-toggle__icon" aria-hidden="true">' + (dark ? '☀' : '☾') + '</span><span class="xevexs-theme-toggle__text">' + (dark ? 'فاتح' : 'داكن') + '</span>';
    }
  }
  function installButton() {
    if (document.querySelector('.xevexs-theme-toggle')) return;
    var header = document.querySelector('header') || document.querySelector('.header') || document.querySelector('[class*="header"]');
    if (!header) return;
    var button = document.createElement('button');
    button.type = 'button'; button.className = 'xevexs-theme-toggle';
    button.addEventListener('click', function () {
      var current = root.getAttribute('data-xevexs-theme') || 'light';
      applyTheme(current === 'dark' ? 'light' : 'dark');
    });
    header.appendChild(button); applyTheme(readTheme());
  }
  applyTheme(readTheme());
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', installButton, { once: true });
  else installButton();
  var attempts = 0;
  var retry = setInterval(function () {
    attempts++; installButton();
    if (document.querySelector('.xevexs-theme-toggle') || attempts >= 12) clearInterval(retry);
  }, 500);
})();
