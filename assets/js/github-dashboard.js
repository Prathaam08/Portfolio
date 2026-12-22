/* Developer Dashboard — live data from the public GitHub REST API.
   No token is used or needed. Responses are cached in localStorage for
   1 hour; on failure we fall back to the stale cache, then to a static
   link card. Contribution counts are not exposed by GitHub's public
   REST API, so they are deliberately not faked here. */
(function () {
  var USERNAME = "Prathaam08";
  var CACHE_KEY = "pratham.gh-dashboard.v1";
  var TTL = 60 * 60 * 1000;
  var root = document.getElementById("dashboard-body");
  if (!root) return;

  var LANG_COLORS = {
    Python: "#3572A5", JavaScript: "#f1e05a", HTML: "#e34c26", CSS: "#663399",
    Jupyter: "#DA5B0B", Solidity: "#8e8e93", TypeScript: "#3178c6"
  };

  function renderSkeletons() {
    root.innerHTML =
      '<div class="gh-skeleton-grid" aria-hidden="true">' +
      '<div class="gh-skel"></div><div class="gh-skel"></div><div class="gh-skel"></div><div class="gh-skel"></div>' +
      "</div><p class=\"gh-status\" role=\"status\">Loading live GitHub data…</p>";
  }

  function renderError(onRetry) {
    root.innerHTML = "";
    var div = document.createElement("div");
    div.className = "gh-fallback";
    div.innerHTML =
      "<p class=\"gh-status\">Live GitHub data is unavailable right now (API rate limit or network issue).</p>" +
      "<p><a class=\"btn btn-ghost btn-sm\" href=\"https://github.com/" + USERNAME + "\" target=\"_blank\" rel=\"noopener\">View profile on GitHub</a> " +
      "<button type=\"button\" class=\"btn btn-ghost btn-sm\" id=\"gh-retry\">Retry</button></p>";
    root.appendChild(div);
    var btn = div.querySelector("#gh-retry");
    if (btn && onRetry) btn.addEventListener("click", onRetry);
  }

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function timeAgo(iso) {
    var days = Math.floor((Date.now() - new Date(iso).getTime()) / 86400000);
    if (days <= 0) return "today";
    if (days === 1) return "yesterday";
    if (days < 30) return days + " days ago";
    var months = Math.floor(days / 30);
    return months + (months === 1 ? " month ago" : " months ago");
  }

  function render(data, stale) {
    var user = data.user, repos = data.repos;
    var totalStars = repos.reduce(function (a, r) { return a + (r.stargazers_count || 0); }, 0);
    var langs = {};
    repos.forEach(function (r) { if (r.language) langs[r.language] = (langs[r.language] || 0) + 1; });
    var langEntries = Object.entries(langs).sort(function (a, b) { return b[1] - a[1]; }).slice(0, 6);
    var langTotal = langEntries.reduce(function (a, e) { return a + e[1]; }, 0) || 1;
    var recent = repos.slice(0, 6);

    var stats = [
      { label: "Public repositories", value: user.public_repos },
      { label: "Followers", value: user.followers },
      { label: "Following", value: user.following },
      { label: "Stars earned", value: totalStars }
    ];

    var html = '<div class="gh-profile">';
    html += '<img class="gh-avatar" src="' + esc(user.avatar_url) + '" alt="" width="72" height="72" loading="lazy">';
    html += "<div><h3>" + esc(user.name || user.login) +
      ' <a class="gh-login" href="' + esc(user.html_url) + '" target="_blank" rel="noopener">@' + esc(user.login) + "</a></h3>";
    if (user.bio) html += '<p class="gh-bio">' + esc(user.bio) + "</p>";
    html += '<p class="gh-meta">On GitHub since ' +
      new Date(user.created_at).getFullYear() + "</p></div></div>";

    html += '<div class="gh-stats">';
    stats.forEach(function (s) {
      html += '<div class="gh-stat"><span class="gh-stat-value">' + esc(s.value) +
        '</span><span class="gh-stat-label">' + esc(s.label) + "</span></div>";
    });
    html += "</div>";

    html += '<div class="gh-columns"><div>';
    html += '<h4 class="gh-sub">Recently updated repositories</h4><ul class="gh-repos">';
    recent.forEach(function (r) {
      var color = LANG_COLORS[r.language] || "#8b98b8";
      html += '<li><a href="' + esc(r.html_url) + '" target="_blank" rel="noopener">' + esc(r.name) + "</a>";
      if (r.description) html += '<span class="gh-repo-desc">' + esc(r.description) + "</span>";
      html += '<span class="gh-repo-meta">';
      if (r.language) html += '<span class="gh-dot" style="background:' + color + '"></span>' + esc(r.language) + " · ";
      html += "★ " + (r.stargazers_count || 0) + " · updated " + timeAgo(r.updated_at) + "</span></li>";
    });
    html += "</ul></div><div>";
    html += '<h4 class="gh-sub">Languages across public repos</h4><ul class="gh-langs">';
    langEntries.forEach(function (e) {
      var pct = Math.round((e[1] / langTotal) * 100);
      html += '<li><span class="gh-lang-name"><span class="gh-dot" style="background:' +
        (LANG_COLORS[e[0]] || "#8b98b8") + '"></span>' + esc(e[0]) +
        '</span><span class="gh-bar"><span style="width:' + pct + '%"></span></span><span class="gh-lang-pct">' + pct + "%</span></li>";
    });
    html += "</ul>";
    html += '<p class="gh-note">Contribution graphs are not exposed by GitHub\'s public API, so recent '
      + "activity is shown via recently updated repositories instead.</p>";
    html += "</div></div>";
    if (stale) html += '<p class="gh-status">Showing cached data — live refresh failed.</p>';
    root.innerHTML = html;
  }

  function fetchAll() {
    renderSkeletons();
    var headers = { "User-Agent": "pratham-portfolio" };
    return Promise.all([
      fetch("https://api.github.com/users/" + USERNAME, { headers: headers }).then(function (r) {
        if (!r.ok) throw new Error("user HTTP " + r.status); return r.json();
      }),
      fetch("https://api.github.com/users/" + USERNAME + "/repos?per_page=100&sort=updated", { headers: headers }).then(function (r) {
        if (!r.ok) throw new Error("repos HTTP " + r.status); return r.json();
      })
    ]).then(function (res) {
      var data = { user: res[0], repos: res[1], fetchedAt: Date.now() };
      try { localStorage.setItem(CACHE_KEY, JSON.stringify(data)); } catch (e) { /* private mode */ }
      render(data, false);
    }).catch(function () {
      var cached = null;
      try { cached = JSON.parse(localStorage.getItem(CACHE_KEY)); } catch (e) { /* ignore */ }
      if (cached && cached.user && cached.repos) render(cached, true);
      else renderError(fetchAll);
    });
  }

  /* Load lazily when the section scrolls into view; use fresh cache instantly. */
  var cachedFresh = null;
  try {
    var raw = JSON.parse(localStorage.getItem(CACHE_KEY));
    if (raw && raw.user && Date.now() - raw.fetchedAt < TTL) cachedFresh = raw;
  } catch (e) { /* ignore */ }

  if (cachedFresh) { render(cachedFresh, false); }
  else if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { io.disconnect(); fetchAll(); }
      });
    }, { rootMargin: "200px" });
    io.observe(root);
    /* Safety net: never leave skeletons spinning forever. */
    setTimeout(function () { io.disconnect(); if (root.querySelector(".gh-skeleton-grid")) fetchAll(); }, 4000);
  } else { fetchAll(); }

  /* Background refresh for cached data, once tab is visible again. */
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && !cachedFresh && !root.querySelector(".gh-skeleton-grid")) fetchAll();
  });
})();
