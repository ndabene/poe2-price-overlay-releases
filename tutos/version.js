(function () {
  var CACHE_KEY = "poe2_pl_latest_tag";
  var CACHE_TS_KEY = "poe2_pl_latest_ts";
  var TTL_MS = 10 * 60 * 1000;

  function applyTag(tag) {
    if (!tag) return;
    document.querySelectorAll("[data-ver]").forEach(function (el) {
      el.textContent = tag;
    });
  }

  try {
    var cached = sessionStorage.getItem(CACHE_KEY);
    var ts = Number(sessionStorage.getItem(CACHE_TS_KEY) || "0");
    if (cached && Date.now() - ts < TTL_MS) {
      applyTag(cached);
      return;
    }
  } catch (_) {}

  fetch("https://api.github.com/repos/ndabene/poe2-price-overlay-releases/releases/latest")
    .then(function (r) {
      return r.ok ? r.json() : null;
    })
    .then(function (d) {
      if (!d || !d.tag_name) return;
      applyTag(d.tag_name);
      try {
        sessionStorage.setItem(CACHE_KEY, d.tag_name);
        sessionStorage.setItem(CACHE_TS_KEY, String(Date.now()));
      } catch (_) {}
    })
    .catch(function () {});
})();
