/* AI Model Explorer — light / dark theme switch.
   The saved choice wins. With no saved choice, the page follows the device setting. */

(function () {
  var KEY = "ame-theme";
  var root = document.documentElement;
  var media = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

  function stored() {
    try {
      return localStorage.getItem(KEY);
    } catch (e) {
      return null;
    }
  }

  function preferred() {
    var s = stored();
    if (s === "light" || s === "dark") return s;
    return media && media.matches ? "dark" : "light";
  }

  function apply(theme) {
    root.dataset.theme = theme;
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var T = window.tr;
    var next = theme === "dark"
      ? (T ? T("themeToLight") : "Switch to light theme")
      : (T ? T("themeToDark") : "Switch to dark theme");
    btn.setAttribute("aria-label", next);
    btn.setAttribute("title", next);
    btn.setAttribute("aria-pressed", String(theme === "dark"));
  }

  // Set the theme before the page paints, so there is no flash of the wrong colours.
  apply(preferred());

  if (media) {
    var onChange = function () {
      if (!stored()) apply(media.matches ? "dark" : "light");
    };
    if (media.addEventListener) media.addEventListener("change", onChange);
    else if (media.addListener) media.addListener(onChange);
  }

  window.ameThemeLabels = function () { apply(root.dataset.theme || preferred()); };

  document.addEventListener("DOMContentLoaded", function () {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    apply(root.dataset.theme || preferred());
    btn.addEventListener("click", function () {
      var next = root.dataset.theme === "dark" ? "light" : "dark";
      try {
        localStorage.setItem(KEY, next);
      } catch (e) {}
      apply(next);
    });
  });
})();
