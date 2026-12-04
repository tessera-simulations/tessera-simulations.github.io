(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('site-nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    var open = nav.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Tabbed figures: the buttons pick a panel; tapping the image steps to the next.
document.querySelectorAll('.fig-tabs').forEach(function (fig) {
  var tabs = fig.querySelectorAll('.fig-tab-bar button'), panels = fig.querySelectorAll('.fig-tab-panel'), cur = 0;
  function show(i) {
    cur = (i + panels.length) % panels.length;
    panels.forEach(function (p, k) { p.hidden = k !== cur; });
    tabs.forEach(function (t, k) { t.setAttribute('aria-selected', k === cur ? 'true' : 'false'); });
  }
  tabs.forEach(function (t, k) { t.addEventListener('click', function () { show(k); }); });
  panels.forEach(function (p) { p.querySelector('img').addEventListener('click', function () { show(cur + 1); }); });
});
