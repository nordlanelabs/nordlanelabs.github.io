// The pages hold both languages; this only picks one (Slovak / Czech readers get Slovak, everybody else English).
(function () {
  function pick() {
    try { var saved = localStorage.getItem('lang'); if (saved === 'sk' || saved === 'en') return saved; } catch (e) {}
    var n = (navigator.language || '').toLowerCase();
    return n.indexOf('sk') === 0 || n.indexOf('cs') === 0 ? 'sk' : 'en';
  }
  function set(l) {
    document.documentElement.setAttribute('data-l', l);
    document.documentElement.lang = l;
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll('select.lang').forEach(function (s) { s.value = l; });
  }
  set(pick());
  document.addEventListener('DOMContentLoaded', function () {
    set(document.documentElement.getAttribute('data-l'));
    document.querySelectorAll('select.lang').forEach(function (s) {
      s.addEventListener('change', function () {
        try { localStorage.setItem('lang', s.value); } catch (e) {}
        set(s.value);
      });
    });
  });
})();
