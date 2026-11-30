/* SP Siam Ahmed Projects — portfolio app: render, search, filter, live-only toggle. */
'use strict';

(function () {
  var ICONS = {
    education: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v15H6.5A2.5 2.5 0 0 0 4 20.5z"/><path d="M4 20.5V5.5"/><path d="M20 18v3H6.5"/></svg>',
    tools: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M14.5 6.5a4 4 0 0 0-5.6 5L4 16.4V20h3.6l4.9-4.9a4 4 0 0 0 5-5.6L14 13l-3-3z"/></svg>',
    business: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13h18"/></svg>',
    technology: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="m8 8-4 4 4 4M16 8l4 4-4 4M13 5l-2 14"/></svg>'
  };

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function cardHtml(p) {
    var live = liveUrl(p);
    var badge = p.live
      ? '<span class="badge badge-live">Live</span>'
      : '<span class="badge badge-soon">Coming soon</span>';
    var links = '';
    if (live) {
      links += '<a class="btn btn-live" href="' + esc(live) + '">Open live demo</a>';
    } else {
      links += '<span class="soon-note">Built — publishing shortly.</span>';
    }
    links += '<a class="btn btn-ghost" href="' + esc(repoUrl(p)) + '">GitHub</a>';
    return '<article class="card' + (p.live ? ' card-live' : ' card-soon') + '">' +
      '<div class="card-top"><span class="cat"><span class="cat-icon" aria-hidden="true">' + (ICONS[p.cat] || '') + '</span>' + esc(CATEGORIES[p.cat] || p.cat) + '</span>' + badge + '</div>' +
      '<h3><span class="card-num" aria-hidden="true">' + String(p.n).padStart(2, '0') + '</span> ' + esc(p.name) + '</h3>' +
      '<p class="card-desc">' + esc(p.desc) + '</p>' +
      '<p class="tech">HTML · CSS · JavaScript</p>' +
      '<div class="card-links">' + links + '</div>' +
      '</article>';
  }

  function init() {
    var grid = document.getElementById('cardGrid');
    if (!grid || typeof PROJECTS === 'undefined') return;
    var search = document.getElementById('searchInput');
    var count = document.getElementById('resultCount');
    var empty = document.getElementById('emptyState');
    var liveToggle = document.getElementById('liveOnly');
    var clearBtn = document.getElementById('clearFilters');
    var state = { query: '', category: 'all', liveOnly: false };

    function render() {
      var shown = filterProjects(PROJECTS, state);
      grid.innerHTML = shown.map(cardHtml).join('');
      if (count) {
        count.textContent = 'Showing ' + shown.length + ' of ' + PROJECTS.length + ' projects' +
          (state.liveOnly ? ' (live only)' : '');
      }
      if (empty) empty.hidden = shown.length !== 0;
    }

    function setCategory(cat) {
      state.category = cat;
      var btns = document.querySelectorAll('.filter-btn');
      for (var i = 0; i < btns.length; i++) {
        var active = btns[i].getAttribute('data-cat') === cat;
        btns[i].classList.toggle('is-active', active);
        btns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
      }
      render();
    }

    function clearAll() {
      state = { query: '', category: 'all', liveOnly: false };
      if (search) search.value = '';
      if (liveToggle) liveToggle.checked = false;
      setCategory('all');
    }

    if (search) {
      search.addEventListener('input', function () {
        state.query = search.value;
        render();
      });
    }
    if (liveToggle) {
      liveToggle.addEventListener('change', function () {
        state.liveOnly = liveToggle.checked;
        render();
      });
    }
    var btns = document.querySelectorAll('.filter-btn');
    for (var j = 0; j < btns.length; j++) {
      btns[j].addEventListener('click', function () {
        setCategory(this.getAttribute('data-cat'));
      });
    }
    if (clearBtn) clearBtn.addEventListener('click', clearAll);

    render();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
