(function () {
  'use strict';

  var DATA = window.DATA;
  var Router = window.Router;
  var i18n = window.i18n;
  var t = function (key, vars) { return i18n.t(key, vars); };
  var list = function (key) { return i18n.list(key); };

  var $ = function (sel, ctx) { return (ctx || document).querySelector(sel); };
  var $$ = function (sel, ctx) {
    return Array.prototype.slice.call((ctx || document).querySelectorAll(sel));
  };

  var THEME_KEY = 'dk.theme';

  var state = {
    view: null,
    filter: 'all',
    modalOpen: false,
    returnFocusProject: null
  };

  var ICONS = {
    pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 1 1 16 0z"/><circle cx="12" cy="10" r="3"/></svg>',
    globe: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18"/></svg>',
    download: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12m0 0 4-4m-4 4-4-4M4 19h16"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 18-6-6 6-6m6 0 6 6-6 6"/></svg>',
    layers: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 9 5-9 5-9-5 9-5z"/><path d="m3 13 9 5 9-5"/></svg>',
    chat: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H7l-4 3V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8z"/></svg>',
    mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></svg>',
    github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48l-.01-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.56-1.11-4.56-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.5 9.5 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.68-4.57 4.93.36.31.68.92.68 1.85l-.01 2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z"/></svg>',
    linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.98 3.5A2.5 2.5 0 1 1 5 8.5a2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.05c.53-1 1.82-2.05 3.75-2.05C20.4 8.65 21 11 21 14.1V21h-4v-6.1c0-1.45-.03-3.32-2.02-3.32-2.02 0-2.33 1.58-2.33 3.21V21H9z"/></svg>',
    telegram: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M21.9 4.3 18.8 19c-.23 1.03-.85 1.28-1.72.8l-4.76-3.5-2.3 2.21c-.25.25-.47.47-.96.47l.34-4.85 8.82-7.97c.38-.34-.08-.53-.6-.19l-10.9 6.87-4.7-1.47c-1.02-.32-1.04-1.02.21-1.51l18.4-7.09c.85-.31 1.6.2 1.27 1.5z"/></svg>',
    file: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5"/></svg>',
    clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg>',
    search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg>',
    home: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-7 9 7"/><path d="M5 10v10h14V10"/></svg>',
    user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/></svg>',
    folder: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>',
    contrast: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 3v18" /><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>',
    copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/></svg>',
    external: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/></svg>'
  };

  function storedTheme() {
    try { return localStorage.getItem(THEME_KEY); } catch (e) { return null; }
  }

  // Dark-first: light only when the system explicitly asks for it.
  function systemTheme() {
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light' : 'dark';
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    var btn = $('[data-theme-toggle]');
    if (btn) {
      btn.setAttribute('aria-label', theme === 'dark' ? t('a11y.themeToLight') : t('a11y.themeToDark'));
    }
  }

  function initTheme() {
    applyTheme(storedTheme() || systemTheme());

    if (window.matchMedia) {
      window.matchMedia('(prefers-color-scheme: light)').addEventListener('change', function (e) {
        if (!storedTheme()) applyTheme(e.matches ? 'light' : 'dark');
      });
    }

    var btn = $('[data-theme-toggle]');
    if (btn) btn.addEventListener('click', toggleTheme);
  }

  function toggleTheme() {
    var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {  }
    applyTheme(next);
  }

  function applyStaticTranslations() {
    document.documentElement.lang = i18n.lang;
    document.title = t('meta.title');

    var desc = $('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.description'));

    $$('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });

    $$('.lang-switch button').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-lang') === i18n.lang));
    });

    var themeBtn = $('[data-theme-toggle]');
    if (themeBtn) {
      var isDark = document.documentElement.getAttribute('data-theme') === 'dark';
      themeBtn.setAttribute('aria-label', isDark ? t('a11y.themeToLight') : t('a11y.themeToDark'));
    }

    var menuBtn = $('#menu-btn');
    if (menuBtn) menuBtn.setAttribute('aria-label', t('a11y.menu'));

    $$('[data-cmdk-open]').forEach(function (btn) {
      btn.setAttribute('aria-label', t('cmdk.open'));
    });

    syncNav();
  }

  function initLanguage() {
    i18n.init();
    applyStaticTranslations();

    $$('.lang-switch button').forEach(function (btn) {
      btn.addEventListener('click', function () { setLanguage(btn.getAttribute('data-lang')); });
    });
  }

  function setLanguage(lang) {
    if (!lang || lang === i18n.lang) return;
    i18n.set(lang);
    applyStaticTranslations();
    initClockLabel();
    Router.resolveAgain();
  }

  function chips(items) {
    if (!items || !items.length) return '';
    return '<ul class="chip-list">' +
      items.map(function (item) { return '<li class="chip">' + item + '</li>'; }).join('') +
      '</ul>';
  }

  function bullets(items) {
    if (!items || !items.length) return '';
    return '<ul class="bullets">' +
      items.map(function (item) {
        if (typeof item === 'string') return '<li>' + item + '</li>';
        return '<li>' +
                 (item.label ? '<strong>' + item.label + '</strong> — ' : '') +
                 item.text +
               '</li>';
      }).join('') +
      '</ul>';
  }

  /* ------------------------------------------------------------------
   * Unfinished content stays invisible.
   * An entry is shown only when it is not flagged `placeholder: true`
   * in data.js AND its texts in i18n.js are not "TODO …" stubs.
   * data.js is synced from portfolio-data, so nothing has to be
   * deleted there — flip `placeholder` to false once it is filled.
   * ------------------------------------------------------------------ */
  var TODO_RE = /^\s*TODO\b/i;

  function isTodo(value) {
    return typeof value === 'string' && TODO_RE.test(value);
  }

  function hasText(key) {
    return i18n.has(key) && !isTodo(t(key));
  }

  function maybe(key) {
    return hasText(key) ? t(key) : '';
  }

  function cleanList(key) {
    return list(key).filter(function (item) {
      return !isTodo(typeof item === 'string' ? item : (item.label || '') + (item.text || ''));
    });
  }

  function isFilled(item, keys) {
    if (!item || item.placeholder) return false;
    return keys.every(hasText);
  }

  function projectKey(id, field) {
    return 'projects.items.' + id + '.' + field;
  }

  function realProjects() {
    return (DATA.projects || []).filter(function (p) {
      return isFilled(p, [projectKey(p.id, 'title'), projectKey(p.id, 'summary')]);
    });
  }

  function realExperience() {
    return (DATA.experience || []).filter(function (job) {
      return isFilled(job, []) && job.role && job.company;
    });
  }

  function realEducation() {
    return (DATA.education || []).filter(function (item) {
      return isFilled(item, ['education.' + item.id + '.school']);
    });
  }

  function link(name) {
    var links = (DATA.profile && DATA.profile.links) || {};
    return isTodo(links[name]) ? '' : (links[name] || '');
  }

  /* The CV button appears only once assets/cv.pdf really exists. */
  var cvAvailable = false;

  function checkCv() {
    var cv = link('cv');
    if (!cv || !window.fetch) return;
    fetch(cv, { method: 'HEAD', cache: 'no-store' })
      .then(function (response) {
        cvAvailable = response.ok;
        $$('[data-cv]').forEach(function (el) { el.hidden = !cvAvailable; });
      })
      .catch(function () {  });
  }

  function cvAttr() {
    return ' data-cv' + (cvAvailable ? '' : ' hidden');
  }

  function syncNav() {
    var projectsLink = $('.site-nav [data-route="/projects"]');
    if (projectsLink) projectsLink.hidden = realProjects().length === 0;
  }

  var DAY_MS = 86400000;

  var TODAY_OVERRIDE = (function () {
    var match = /[?&]today=(\d{4}-\d{2}-\d{2})/.exec(window.location.search);
    return match ? match[1] : null;
  })();

  function parseISODate(value) {
    var parts = String(value).split('-');
    return new Date(Date.UTC(+parts[0], +parts[1] - 1, +parts[2]));
  }

  function startOfTodayUTC() {
    if (TODAY_OVERRIDE) return parseISODate(TODAY_OVERRIDE);
    var now = new Date();
    return new Date(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  }

  function formatFullDate(date) {
    var day = String(date.getUTCDate());
    var month = String(date.getUTCMonth() + 1);
    if (day.length < 2) day = '0' + day;
    if (month.length < 2) month = '0' + month;
    return day + '.' + month + '.' + date.getUTCFullYear();
  }

  function formatMonthYear(date) {
    var month = String(date.getUTCMonth() + 1);
    if (month.length < 2) month = '0' + month;
    return month + '.' + date.getUTCFullYear();
  }

  function plural(count, unit) {
    return count + ' ' + t('duration.' + unit + '.' + (count === 1 ? 'one' : 'other'));
  }

  function jobDuration(job) {
    var start = parseISODate(job.start);
    var limitValue = job.end || job.freezeAt || null;
    var limit = limitValue ? parseISODate(limitValue) : null;
    var today = startOfTodayUTC();

    var frozen = Boolean(limit) && today >= limit;
    var end = frozen ? limit : today;

    var months = (end.getUTCFullYear() - start.getUTCFullYear()) * 12 +
                 (end.getUTCMonth() - start.getUTCMonth());
    if (end.getUTCDate() < start.getUTCDate()) months--;
    if (months < 0) months = 0;

    return {
      frozen: frozen,
      closed: frozen || Boolean(job.end),
      start: start,
      end: end,
      days: Math.max(0, Math.round((end - start) / DAY_MS)),
      years: Math.floor(months / 12),
      months: months % 12
    };
  }

  function staleWrap(inner, d) {
    return '<div class="stale" data-stale>' +
             '<div class="stale-body" aria-hidden="true">' + inner + '</div>' +
             '<div class="stale-veil">' +
               '<span class="stale-icon">' + ICONS.clock + '</span>' +
               '<p class="stale-title">' + t('stale.title') + '</p>' +
               '<p class="stale-text">' + t('stale.text', { date: formatFullDate(d.end) }) + '</p>' +
               '<button type="button" class="btn btn-outline stale-toggle" ' +
                       'data-stale-toggle aria-expanded="false">' + t('stale.reveal') + '</button>' +
             '</div>' +
           '</div>';
  }

  function durationText(d) {
    var coarse = [];
    if (d.years) coarse.push(plural(d.years, 'year'));
    if (d.months) coarse.push(plural(d.months, 'month'));
    var days = plural(d.days, 'day');
    return coarse.length ? coarse.join(' ') + ' · ' + days : days;
  }

  function picture(photo, alt, options) {
    var opts = options || {};
    return '<picture>' +
             '<source srcset="' + photo.webp + '" type="image/webp" />' +
             '<img src="' + photo.jpg + '" alt="' + alt + '" ' +
                  'width="' + photo.w + '" height="' + photo.h + '" ' +
                  'decoding="async" ' +
                  (opts.eager ? 'fetchpriority="high"' : 'loading="lazy"') +
                  (opts.fallback ? ' data-fallback' : '') + ' />' +
           '</picture>';
  }

  function projectCard(project, delay) {
    return '' +
      '<button type="button" class="card project-card spotlight reveal" style="--d:' + delay + 'ms" ' +
              'data-project="' + project.id + '" data-tags="' + (project.tags || []).join(' ') + '">' +
        '<div class="project-card-top">' +
          '<h3 class="project-title">' + t(projectKey(project.id, 'title')) + '</h3>' +
        '</div>' +
        '<p class="project-summary">' + t(projectKey(project.id, 'summary')) + '</p>' +
        chips(project.tech && project.tech.length ? project.tech : (project.tags || []).map(function (tag) { return t('tags.' + tag); })) +
        '<span class="project-card-foot">' + t('projects.open') + ICONS.arrow + '</span>' +
      '</button>';
  }

  /* ------------------------------------------------------------------
   * Home: hero, stack marquee, "whoami" terminal, stats, values, CTA
   * ------------------------------------------------------------------ */

  var DOTS = '<span class="window-dots" aria-hidden="true"><i></i><i></i><i></i></span>';
  var WHOAMI_CMD = 'curl -s localhost:8080/api/whoami | jq';

  function reducedMotion() {
    return Boolean(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }

  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  function formatNumber(value) {
    try {
      return Number(value).toLocaleString(i18n.lang === 'de' ? 'de-DE' : 'en-US');
    } catch (e) {
      return String(value);
    }
  }

  function currentJob() {
    return realExperience().slice().sort(function (a, b) {
      return parseISODate(b.start) - parseISODate(a.start);
    })[0] || null;
  }

  function uniqueSkills() {
    var seen = {};
    var out = [];
    (DATA.skills || []).forEach(function (group) {
      (group.items || []).forEach(function (item) {
        if (!seen[item]) { seen[item] = true; out.push(item); }
      });
    });
    return out;
  }

  function nameHtml(name) {
    var parts = String(name || '').split(' ');
    if (parts.length < 2) return escapeHtml(name || '');
    var last = parts.pop();
    return escapeHtml(parts.join(' ')) + ' <span class="grad">' + escapeHtml(last) + '</span>';
  }

  /* The profile as a JSON document — built from data.js, never hand-written. */
  function whoami() {
    var profile = DATA.profile || {};
    var job = currentJob();
    var doc = {
      name: profile.name,
      role: t('hero.role'),
      location: t('hero.location'),
      status: 'open_to_work',
      work_mode: ['remote', 'on-site']
    };
    if (job) {
      doc.current = {
        company: job.company,
        position: job.role,
        since: String(job.start).slice(0, 7),
        uptime_days: jobDuration(job).days
      };
    }
    if (DATA.heroTech && DATA.heroTech.length) doc.stack = DATA.heroTech;
    if (DATA.spokenLanguages && DATA.spokenLanguages.length) {
      doc.spoken = {};
      DATA.spokenLanguages.forEach(function (item) { doc.spoken[item.id] = item.level; });
    }
    if (link('email')) doc.contact = link('email');
    return doc;
  }

  function jsonLines(value) {
    var lines = [];
    var punc = function (s) { return '<span class="syn-punc">' + s + '</span>'; };
    var key = function (k) { return '<span class="syn-key">"' + escapeHtml(k) + '"</span>' + punc(': '); };
    var prim = function (v) {
      if (typeof v === 'string') return '<span class="syn-str">"' + escapeHtml(v) + '"</span>';
      if (typeof v === 'number') return '<span class="syn-num">' + v + '</span>';
      return '<span class="syn-bool">' + String(v) + '</span>';
    };
    var isInline = function (v) {
      return Array.isArray(v) &&
             v.every(function (x) { return x === null || typeof x !== 'object'; }) &&
             JSON.stringify(v).length <= 64;
    };

    (function walk(v, depth, prefix, comma) {
      var pad = new Array(depth + 1).join('  ');
      var tail = comma ? punc(',') : '';
      if (isInline(v)) {
        lines.push(pad + prefix + punc('[') + v.map(prim).join(punc(', ')) + punc(']') + tail);
      } else if (v && typeof v === 'object') {
        var isArr = Array.isArray(v);
        var keys = isArr ? v.map(function (_, i) { return i; }) : Object.keys(v);
        lines.push(pad + prefix + punc(isArr ? '[' : '{'));
        keys.forEach(function (k, i) {
          walk(v[k], depth + 1, isArr ? '' : key(k), i < keys.length - 1);
        });
        lines.push(pad + punc(isArr ? ']' : '}') + tail);
      } else {
        lines.push(pad + prefix + prim(v) + tail);
      }
    })(value, 0, '', false);

    return lines;
  }

  function whoamiTerminal() {
    var out = [
      '<span class="t-muted">HTTP/1.1</span> <span class="syn-num">200</span> <span class="syn-str">OK</span>',
      '<span class="t-muted">content-type: application/json; charset=utf-8</span>',
      ''
    ].concat(jsonLines(whoami()));

    return '' +
      '<div class="window terminal reveal" style="--d:120ms" data-terminal>' +
        '<div class="window-bar">' +
          DOTS +
          '<span class="window-title">zsh — danylo@berlin: ~</span>' +
          '<button type="button" class="term-copy" data-copy-json>' + ICONS.copy + '<span>' + t('api.copy') + '</span></button>' +
        '</div>' +
        '<pre class="terminal-body"><code>' +
          '<span class="t-line t-cmd"><span class="t-prompt">❯</span> ' +
            '<span data-term-cmd data-text="' + escapeHtml(WHOAMI_CMD) + '">' + escapeHtml(WHOAMI_CMD) + '</span>' +
            '<span class="t-caret" aria-hidden="true"></span>' +
          '</span>' +
          out.map(function (line, i) {
            return '<span class="t-line t-out" style="--i:' + i + '">' + (line || ' ') + '</span>';
          }).join('') +
          '<span class="t-line t-out t-cmd" style="--i:' + out.length + '">' +
            '<span class="t-prompt">❯</span> <span class="t-caret" aria-hidden="true"></span>' +
          '</span>' +
        '</code></pre>' +
      '</div>';
  }

  function statsHtml() {
    var job = currentJob();
    var stats = [];
    if (job) stats.push({ value: jobDuration(job).days, label: t('stats.days', { company: job.company }) });
    var skills = uniqueSkills();
    if (skills.length) stats.push({ value: skills.length, label: t('stats.tech') });
    if (DATA.spokenLanguages && DATA.spokenLanguages.length) {
      stats.push({ value: DATA.spokenLanguages.length, label: t('stats.languages') });
    }
    if (!stats.length) return '';

    return '<div class="stats">' +
      stats.map(function (stat, i) {
        return '<div class="card stat spotlight reveal" style="--d:' + (i * 90) + 'ms">' +
                 '<span class="stat-value" data-count="' + stat.value + '">' + formatNumber(stat.value) + '</span>' +
                 '<span class="stat-label">' + stat.label + '</span>' +
               '</div>';
      }).join('') +
    '</div>';
  }

  function marqueeHtml() {
    var items = uniqueSkills();
    if (!items.length) return '';
    var row = function (hidden) {
      return '<ul class="marquee-row"' + (hidden ? ' aria-hidden="true"' : '') + '>' +
        items.map(function (item) { return '<li>' + escapeHtml(item) + '</li>'; }).join('') +
      '</ul>';
    };
    return '<section class="marquee" aria-label="' + t('about.skillsTitle') + '">' +
             '<div class="marquee-track">' + row(false) + row(true) + '</div>' +
           '</section>';
  }

  function viewHome() {
    var profile = DATA.profile || {};
    var projects = realProjects();
    var featured = projects.filter(function (p) { return p.featured; });
    var tech = DATA.heroTech || [];
    var job = currentJob();
    var photo = profile.photos && profile.photos.portrait;

    var highlights = [
      { icon: ICONS.code, key: 'highlights.code' },
      { icon: ICONS.layers, key: 'highlights.architecture' },
      { icon: ICONS.chat, key: 'highlights.team' }
    ];

    return '' +
      '<section class="hero">' +
        '<div class="container hero-inner">' +
          '<div class="hero-text reveal">' +
            '<p class="status-pill">' +
              '<span class="status-dot" aria-hidden="true"></span>' +
              '<span class="mono">200 OK</span>' +
              '<span>' + t('hero.status') + '</span>' +
            '</p>' +
            '<p class="prompt" aria-hidden="true">' +
              '<span class="prompt-path">~/berlin</span> <span class="prompt-sign">$</span> whoami' +
            '</p>' +
            '<h1 class="hero-name"><span class="sr-only">' + t('hero.greeting') + ' </span>' + nameHtml(profile.name) + '</h1>' +
            '<p class="hero-role">' +
              t('hero.role') +
              (tech.length
                ? '<span class="hero-role-sep" aria-hidden="true">/</span>' +
                  '<span class="sr-only">' + escapeHtml(tech.join(', ')) + '</span>' +
                  '<span class="typed" aria-hidden="true" data-typed="' + escapeHtml(JSON.stringify(tech)) + '">' + escapeHtml(tech[0]) + '</span>' +
                  '<span class="t-caret" aria-hidden="true"></span>'
                : '') +
            '</p>' +
            '<p class="hero-intro">' + t('hero.intro') + '</p>' +
            '<ul class="hero-meta">' +
              '<li>' + ICONS.pin + '<span>' + t('hero.location') + '</span></li>' +
              '<li>' + ICONS.globe + '<span>' + t('hero.availability') + '</span></li>' +
            '</ul>' +
            '<div class="hero-actions">' +
              (projects.length
                ? '<a class="btn btn-primary" href="#/projects">' + t('hero.ctaProjects') + '<span class="arrow">' + ICONS.arrow + '</span></a>'
                : '<a class="btn btn-primary" href="#/contact">' + t('hero.ctaContact') + '<span class="arrow">' + ICONS.arrow + '</span></a>') +
              (projects.length
                ? '<a class="btn btn-outline" href="#/contact">' + t('hero.ctaContact') + '</a>'
                : (link('github')
                    ? '<a class="btn btn-outline" href="' + link('github') + '" target="_blank" rel="noopener noreferrer">' + ICONS.github + 'GitHub</a>'
                    : '')) +
              (link('cv')
                ? '<a class="btn btn-ghost" href="' + link('cv') + '" download' + cvAttr() + '>' + ICONS.download + t('hero.ctaCv') + '</a>'
                : '') +
            '</div>' +
          '</div>' +

          (photo
            ? '<aside class="hero-visual reveal" style="--d:140ms">' +
                '<div class="window hero-window">' +
                  '<div class="window-bar">' + DOTS +
                    '<span class="window-title">portrait.webp — ' + photo.w + '×' + photo.h + '</span>' +
                  '</div>' +
                  '<figure class="hero-portrait">' +
                    picture(photo, t('a11y.portraitAlt'), { eager: true, fallback: true }) +
                  '</figure>' +
                '</div>' +
                (job
                  ? '<div class="float-badge float-uptime">' +
                      '<span class="status-dot" aria-hidden="true"></span>' +
                      '<span class="mono">uptime</span>' +
                      '<b>' + formatNumber(jobDuration(job).days) + ' ' + t('duration.day.other') + '</b>' +
                    '</div>'
                  : '') +
                (tech.length
                  ? '<div class="float-badge float-stack mono" aria-hidden="true">' +
                      '<span class="syn-punc">{</span> ' + escapeHtml(tech.slice(0, 3).join(', ')) + ' <span class="syn-punc">}</span>' +
                    '</div>'
                  : '') +
              '</aside>'
            : '') +
        '</div>' +
      '</section>' +

      marqueeHtml() +

      '<section class="section">' +
        '<div class="container api-layout">' +
          '<div class="api-copy">' +
            '<div class="section-head reveal">' +
              '<p class="eyebrow">// GET /whoami</p>' +
              '<h2>' + t('api.title') + '</h2>' +
              '<p>' + t('api.text') + '</p>' +
            '</div>' +
            statsHtml() +
          '</div>' +
          whoamiTerminal() +
        '</div>' +
      '</section>' +

      '<section class="section section-alt">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="eyebrow">// values</p>' +
            '<h2>' + t('highlights.title') + '</h2>' +
          '</div>' +
          '<div class="grid-3">' +
            highlights.map(function (item, index) {
              return '<article class="card highlight-card spotlight reveal" style="--d:' + (index * 90) + 'ms">' +
                       '<div class="highlight-top">' +
                         '<span class="highlight-icon">' + item.icon + '</span>' +
                         '<span class="highlight-index">0' + (index + 1) + ' / 0' + highlights.length + '</span>' +
                       '</div>' +
                       '<p>' + t(item.key) + '</p>' +
                     '</article>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      (featured.length
        ? '<section class="section">' +
            '<div class="container">' +
              '<div class="section-head reveal">' +
                '<p class="eyebrow">// featured</p>' +
                '<h2>' + t('featured.title') + '</h2>' +
              '</div>' +
              '<div class="project-grid">' +
                featured.map(function (p, i) { return projectCard(p, i * 80); }).join('') +
              '</div>' +
              '<div class="hero-actions reveal" style="--d:120ms">' +
                '<a class="btn btn-outline" href="#/projects">' + t('featured.all') + '<span class="arrow">' + ICONS.arrow + '</span></a>' +
              '</div>' +
            '</div>' +
          '</section>'
        : '') +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="cta-card reveal">' +
            '<p class="eyebrow">$ git checkout -b lets-talk</p>' +
            '<h2>' + t('cta.title') + '</h2>' +
            '<p>' + t('cta.text') + '</p>' +
            '<div class="hero-actions">' +
              '<a class="btn btn-primary" href="#/contact">' + t('hero.ctaContact') + '<span class="arrow">' + ICONS.arrow + '</span></a>' +
              (link('email')
                ? '<button type="button" class="btn btn-outline" data-copy="' + escapeHtml(link('email')) + '">' +
                    ICONS.copy + '<span>' + t('cta.copyEmail') + '</span>' +
                  '</button>'
                : '') +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  /* Rotating tech word next to the role. */
  function runTyped() {
    var el = $('[data-typed]');
    if (!el || reducedMotion()) return;
    var words;
    try { words = JSON.parse(el.getAttribute('data-typed')); } catch (e) { return; }
    if (!words || words.length < 2) return;

    var w = 0;
    var i = words[0].length;
    var deleting = true;
    setTimeout(function step() {
      if (!el.isConnected) return;
      var word = words[w];
      i += deleting ? -1 : 1;
      el.textContent = word.slice(0, i);
      var delay = deleting ? 45 : 95;
      if (!deleting && i >= word.length) { deleting = true; delay = 1800; }
      else if (deleting && i <= 0) { deleting = false; w = (w + 1) % words.length; delay = 280; }
      setTimeout(step, delay);
    }, 1800);
  }

  /* Types the curl command, then streams the response in. */
  function runTerminals() {
    $$('[data-terminal]').forEach(function (term) {
      var cmd = $('[data-term-cmd]', term);
      var text = cmd ? cmd.getAttribute('data-text') : '';
      var finish = function () {
        if (cmd) cmd.textContent = text;
        term.classList.add('is-run');
      };

      if (!cmd || reducedMotion() || !('IntersectionObserver' in window)) {
        finish();
        return;
      }

      cmd.textContent = '';
      var io = new IntersectionObserver(function (entries) {
        if (!entries[0].isIntersecting) return;
        io.disconnect();
        var i = 0;
        (function type() {
          if (!term.isConnected) return;
          i++;
          cmd.textContent = text.slice(0, i);
          if (i < text.length) setTimeout(type, 26 + Math.random() * 46);
          else setTimeout(finish, 260);
        })();
      }, { threshold: 0.35 });
      io.observe(term);
    });
  }

  /* Numbers count up when they scroll into view. */
  function runCounters() {
    var nodes = $$('[data-count]');
    if (!nodes.length || reducedMotion() || !('IntersectionObserver' in window)) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        io.unobserve(entry.target);
        var el = entry.target;
        var target = Number(el.getAttribute('data-count')) || 0;
        var start = null;
        var duration = 1400;
        (function frame(now) {
          if (start === null) start = now;
          var p = Math.min(1, (now - start) / duration);
          var eased = 1 - Math.pow(1 - p, 3);
          el.textContent = formatNumber(Math.round(target * eased));
          if (p < 1) requestAnimationFrame(frame);
        })(performance.now());
      });
    }, { threshold: 0.5 });

    nodes.forEach(function (el) {
      el.textContent = formatNumber(0);
      io.observe(el);
    });
  }

  function copyText(text, button) {
    var label = button ? $('span', button) : null;
    var done = function () {
      if (!label) {
        showToast(t('common.copied'));
        return;
      }
      var original = label.getAttribute('data-label') || label.textContent;
      label.setAttribute('data-label', original);
      label.textContent = t('common.copied');
      button.classList.add('is-copied');
      clearTimeout(button._copyTimer);
      button._copyTimer = setTimeout(function () {
        label.textContent = original;
        button.classList.remove('is-copied');
      }, 1600);
    };

    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () {});
      return;
    }
    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    try { document.execCommand('copy'); done(); } catch (e) {  }
    document.body.removeChild(area);
  }

  function initCopy() {
    document.addEventListener('click', function (event) {
      var target = event.target.closest ? event.target.closest('[data-copy], [data-copy-json]') : null;
      if (!target) return;
      var text = target.hasAttribute('data-copy-json')
        ? JSON.stringify(whoami(), null, 2)
        : target.getAttribute('data-copy');
      copyText(text, target);
    });
  }

  /* ------------------------------------------------------------------
   * About: intro, skills bento, experience as `git log`, CEFR meters
   * ------------------------------------------------------------------ */

  var CEFR = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

  /* Stable 7-char "commit hash" (FNV-1a) so the log looks the same on every visit. */
  function shortHash(text) {
    var h = 2166136261;
    for (var i = 0; i < text.length; i++) {
      h ^= text.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ('0000000' + (h >>> 0).toString(16)).slice(-7);
  }

  function commitLog(items, live) {
    if (!items.length) return '';
    var newestFirst = items.slice().reverse();
    return '<ol class="commit-log">' +
      newestFirst.map(function (item, i) {
        var label = typeof item === 'string' ? '' : (item.label || '');
        var text = typeof item === 'string' ? item : (item.text || '');
        return '<li class="commit">' +
                 '<div class="commit-meta">' +
                   '<span class="commit-hash">' + shortHash(label + text) + '</span>' +
                   (i === 0 && live ? '<span class="commit-ref">HEAD → main</span>' : '') +
                 '</div>' +
                 (label ? '<p class="commit-title">' + label + '</p>' : '') +
                 '<p class="commit-text">' + text + '</p>' +
               '</li>';
      }).join('') +
    '</ol>';
  }

  function viewAbout() {
    var photo = DATA.profile && DATA.profile.photos && DATA.profile.photos.about;

    var experience = realExperience()
      .sort(function (a, b) { return parseISODate(b.start) - parseISODate(a.start); })
      .map(function (job, index) {
        var d = jobDuration(job);
        var period = formatMonthYear(d.start) + ' — ' +
                     (d.closed ? formatMonthYear(d.end) : t('experience.present'));
        var where = [maybe('experience.' + job.id + '.location'), maybe('experience.' + job.id + '.context')]
          .filter(Boolean).join(' · ');

        var body =
          '<header class="job-head">' +
            '<div>' +
              '<h3 class="timeline-role">' + job.role + '</h3>' +
              '<p class="job-company">' +
                '<span class="timeline-company">@ ' + job.company + '</span>' +
                (where ? '<span class="job-where"> · ' + where + '</span>' : '') +
              '</p>' +
            '</div>' +
            '<div class="job-meta">' +
              '<span class="timeline-period">' + period + '</span>' +
              '<span class="timeline-duration' + (d.closed ? '' : ' is-live') + '">' + durationText(d) + '</span>' +
            '</div>' +
          '</header>' +
          commitLog(cleanList('experience.' + job.id + '.bullets'), !d.closed) +
          (job.stack && job.stack.length
            ? '<div class="job-stack"><p class="modal-label">' + t('experience.stackLabel') + '</p>' + chips(job.stack) + '</div>'
            : '');

        return '<article class="card job reveal" style="--d:' + (index * 90) + 'ms">' +
                 (d.frozen ? staleWrap(body, d) : body) +
               '</article>';
      }).join('');

    var education = realEducation().map(function (item, index) {
      var degree = maybe('education.' + item.id + '.degree');
      return '<article class="card job reveal" style="--d:' + (index * 90) + 'ms">' +
               '<div class="timeline-head">' +
                 '<h3 class="timeline-role">' + t('education.' + item.id + '.school') + '</h3>' +
                 (item.years ? '<span class="timeline-period">' + item.years + '</span>' : '') +
               '</div>' +
               (degree ? '<p class="timeline-location">' + degree + '</p>' : '') +
             '</article>';
    }).join('');

    var languages = (DATA.spokenLanguages || []).map(function (item, index) {
      var native = item.level === 'native';
      var rank = native ? CEFR.length : CEFR.indexOf(String(item.level).toUpperCase()) + 1;
      var level = native ? t('level.native') : item.level;
      return '<li class="card lang-card reveal" style="--d:' + (index * 70) + 'ms">' +
               '<div class="lang-top">' +
                 '<span class="lang-name">' + t('lang.' + item.id) + '</span>' +
                 '<span class="lang-level">' + level + '</span>' +
               '</div>' +
               (rank > 0
                 ? '<div class="meter" role="img" aria-label="' + t('lang.' + item.id) + ': ' + level + '">' +
                     CEFR.map(function (c, i) { return '<i' + (i < rank ? ' class="on"' : '') + '></i>'; }).join('') +
                   '</div>' +
                   '<div class="meter-scale" aria-hidden="true">' +
                     CEFR.map(function (c) { return '<span>' + c + '</span>'; }).join('') +
                   '</div>'
                 : '') +
             '</li>';
    }).join('');

    return '' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="about-intro">' +
            '<div class="reveal">' +
              '<p class="eyebrow">// about</p>' +
              '<h1 class="page-title">' + t('about.title') + '</h1>' +
              '<p class="about-lead">' + t('about.lead') + '</p>' +
              '<p class="about-body">' + t('about.body') + '</p>' +
            '</div>' +
            (photo
              ? '<figure class="window about-media reveal" style="--d:140ms">' +
                  '<div class="window-bar">' + DOTS + '<span class="window-title">hackathon.jpg</span></div>' +
                  picture(photo, t('a11y.aboutAlt'), { fallback: false }) +
                '</figure>'
              : '') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section-alt">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="eyebrow">// stack</p>' +
            '<h2>' + t('about.skillsTitle') + '</h2>' +
          '</div>' +
          '<div class="grid-3">' +
            (DATA.skills || []).map(function (group, index) {
              return '<article class="card skill-group spotlight reveal" style="--d:' + (index * 70) + 'ms">' +
                       '<div class="skill-head">' +
                         '<h3><span aria-hidden="true">// </span>' + t('skills.' + group.id) + '</h3>' +
                         '<span class="skill-count">' + (group.items || []).length + '</span>' +
                       '</div>' +
                       chips(group.items) +
                     '</article>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      (experience
        ? '<section class="section">' +
            '<div class="container">' +
              '<div class="section-head reveal">' +
                '<p class="eyebrow">$ git log --author="' + escapeHtml((DATA.profile && DATA.profile.name) || '') + '"</p>' +
                '<h2>' + t('about.experienceTitle') + '</h2>' +
              '</div>' +
              '<div class="timeline">' + experience + '</div>' +
            '</div>' +
          '</section>'
        : '') +

      (education
        ? '<section class="section section-alt">' +
            '<div class="container">' +
              '<div class="section-head reveal">' +
                '<p class="eyebrow">// education</p>' +
                '<h2>' + t('about.educationTitle') + '</h2>' +
              '</div>' +
              '<div class="timeline">' + education + '</div>' +
            '</div>' +
          '</section>'
        : '') +

      (languages
        ? '<section class="section">' +
            '<div class="container">' +
              '<div class="section-head reveal">' +
                '<p class="eyebrow">// i18n</p>' +
                '<h2>' + t('about.languagesTitle') + '</h2>' +
              '</div>' +
              '<ul class="lang-list">' + languages + '</ul>' +
            '</div>' +
          '</section>'
        : '');
  }

  function viewProjects() {
    var projects = realProjects();

    if (!projects.length) {
      var line = function (html) { return '<span class="t-line">' + (html || ' ') + '</span>'; };
      return '' +
        '<section class="section">' +
          '<div class="container split-layout">' +
            '<div class="reveal">' +
              '<p class="eyebrow">// projects</p>' +
              '<h1 class="page-title">' + t('projects.soonTitle') + '</h1>' +
              '<p class="section-lead">' + t('projects.soonText') + '</p>' +
              '<div class="hero-actions">' +
                (link('github')
                  ? '<a class="btn btn-primary" href="' + link('github') + '" target="_blank" rel="noopener noreferrer">' + ICONS.github + 'GitHub</a>'
                  : '') +
                '<a class="btn btn-outline" href="#/contact">' + t('hero.ctaContact') + '<span class="arrow">' + ICONS.arrow + '</span></a>' +
              '</div>' +
            '</div>' +
            '<div class="window terminal is-run reveal" style="--d:120ms" aria-hidden="true">' +
              '<div class="window-bar">' + DOTS + '<span class="window-title">zsh — ~/portfolio</span></div>' +
              '<pre class="terminal-body"><code>' +
                line('<span class="t-prompt">❯</span> ls case-studies/') +
                line('<span class="t-muted">total 0</span>') +
                line('<span class="t-prompt">❯</span> git status --short') +
                line('<span class="syn-bool">??</span> case-studies/   <span class="t-muted"># writing in progress</span>') +
                line('<span class="t-prompt">❯</span> git log --oneline -1') +
                line('<span class="syn-num">' + shortHash('case-studies') + '</span> <span class="syn-key">(HEAD → main)</span> docs: draft first case study') +
                line('') +
                line('<span class="t-prompt">❯</span> <span class="t-caret"></span>') +
              '</code></pre>' +
            '</div>' +
          '</div>' +
        '</section>';
    }

    var usedTags = (DATA.projectTags || []).filter(function (tag) {
      return projects.some(function (p) { return (p.tags || []).indexOf(tag) !== -1; });
    });
    if (usedTags.indexOf(state.filter) === -1) state.filter = 'all';
    var filters = ['all'].concat(usedTags);

    return '' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="eyebrow">// projects</p>' +
            '<h1 class="page-title">' + t('projects.title') + '</h1>' +
            '<p>' + t('projects.description') + '</p>' +
          '</div>' +

          (usedTags.length > 1
            ? '<div class="filter-bar reveal" role="group" aria-label="' + t('filter.label') + '">' +
                filters.map(function (tag) {
                  var label = tag === 'all' ? t('filter.all') : t('tags.' + tag);
                  return '<button type="button" class="filter-btn" data-filter="' + tag + '" ' +
                         'aria-pressed="' + (state.filter === tag) + '">' + label + '</button>';
                }).join('') +
              '</div>'
            : '') +

          '<div class="project-grid" id="project-grid">' +
            projects.map(function (p, i) { return projectCard(p, i * 80); }).join('') +
          '</div>' +

          '<p class="empty-state" id="projects-empty" hidden>' + t('projects.empty') + '</p>' +
        '</div>' +
      '</section>';
  }

  function viewContact() {
    var strip = function (url) { return url.replace(/^https?:\/\/(www\.)?/, ''); };
    var links = [
      { icon: ICONS.mail, label: t('contact.emailLabel'), value: link('email'), href: 'mailto:' + link('email'), show: link('email') },
      { icon: ICONS.github, label: t('contact.githubLabel'), value: strip(link('github')), href: link('github'), show: link('github') },
      { icon: ICONS.linkedin, label: t('contact.linkedinLabel'), value: strip(link('linkedin')), href: link('linkedin'), show: link('linkedin') },
      { icon: ICONS.telegram, label: t('contact.telegramLabel'), value: strip(link('telegram')), href: link('telegram'), show: link('telegram') },
      { icon: ICONS.file, label: t('contact.cvLabel'), value: link('cv'), href: link('cv'), show: link('cv'), cv: true }
    ].filter(function (item) { return item.show; });

    return '' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="eyebrow">// contact</p>' +
            '<h1 class="page-title">' + t('contact.title') + '</h1>' +
            '<p>' + t('contact.description') + '</p>' +
          '</div>' +

          '<div class="contact-layout">' +
            '<form class="window contact-form reveal" id="contact-form" novalidate>' +
              '<div class="window-bar">' + DOTS +
                '<span class="window-title">POST /api/contact · application/json</span>' +
              '</div>' +
              '<div class="form-grid">' +
              '<div class="field" data-field="name">' +
                '<label for="field-name">' + t('form.name') + '</label>' +
                '<input id="field-name" name="name" type="text" autocomplete="name" placeholder="' + t('form.namePlaceholder') + '" required />' +
                '<span class="field-error" data-error-for="name"></span>' +
              '</div>' +
              '<div class="field" data-field="email">' +
                '<label for="field-email">' + t('form.email') + '</label>' +
                '<input id="field-email" name="email" type="email" autocomplete="email" placeholder="' + t('form.emailPlaceholder') + '" required />' +
                '<span class="field-error" data-error-for="email"></span>' +
              '</div>' +
              '<div class="field" data-field="message">' +
                '<label for="field-message">' + t('form.message') + '</label>' +
                '<textarea id="field-message" name="message" placeholder="' + t('form.messagePlaceholder') + '" required></textarea>' +
                '<span class="field-error" data-error-for="message"></span>' +
              '</div>' +
              '<input type="checkbox" name="botcheck" tabindex="-1" autocomplete="off" aria-hidden="true" style="display:none" />' +
              '<p class="form-status" id="form-status" role="status" hidden></p>' +
              '<button type="submit" class="btn btn-primary" id="form-submit">' + t('form.submit') + '</button>' +
              '</div>' +
            '</form>' +

            '<aside class="reveal" style="--d:120ms">' +
              '<p class="modal-label">' + t('contact.directTitle') + '</p>' +
              '<ul class="contact-links">' +
                links.map(function (link) {
                  var isExternal = /^https?:/.test(link.href);
                  return '<li' + (link.cv ? cvAttr() : '') + '><a class="contact-link" href="' + link.href + '"' +
                         (isExternal ? ' target="_blank" rel="noopener noreferrer"' : '') + '>' +
                           link.icon +
                           '<span class="contact-link-text">' +
                             '<span class="contact-link-label">' + link.label + '</span>' +
                             '<span class="contact-link-value">' + link.value + '</span>' +
                           '</span>' +
                         '</a></li>';
                }).join('') +
              '</ul>' +
            '</aside>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function viewNotFound() {
    return '' +
      '<section class="notfound container">' +
        '<p class="notfound-code" aria-hidden="true">404</p>' +
        '<p class="notfound-req">GET ' + escapeHtml('#' + Router.current()) + ' → <span>404 Not Found</span></p>' +
        '<h1>' + t('notfound.title') + '</h1>' +
        '<p>' + t('notfound.text') + '</p>' +
        '<a class="btn btn-primary" href="#/">' + t('notfound.back') + '</a>' +
      '</section>';
  }

  /* ------------------------------------------------------------------
   * Command palette — ⌘K / Ctrl+K / "/"
   * ------------------------------------------------------------------ */

  var cmdk = { open: false, items: [], filtered: [], active: 0, returnFocus: null };

  function isMac() {
    return /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent || '');
  }

  function cmdkCommands() {
    var other = i18n.lang === 'de' ? 'en' : 'de';
    var go = function (path) { return function () { Router.navigate(path); }; };
    var strip = function (url) { return url.replace(/^https?:\/\/(www\.)?/, ''); };

    var items = [
      { group: 'nav', icon: ICONS.home, label: t('nav.home'), hint: '#/', run: go('/') },
      { group: 'nav', icon: ICONS.user, label: t('nav.about'), hint: '#/about', run: go('/about') }
    ];
    if (realProjects().length) {
      items.push({ group: 'nav', icon: ICONS.folder, label: t('nav.projects'), hint: '#/projects', run: go('/projects') });
    }
    items.push({ group: 'nav', icon: ICONS.mail, label: t('nav.contact'), hint: '#/contact', run: go('/contact') });

    items.push({ group: 'actions', icon: ICONS.contrast, label: t('cmdk.theme'), hint: 'theme', run: toggleTheme });
    items.push({ group: 'actions', icon: ICONS.globe, label: t('cmdk.lang', { lang: other.toUpperCase() }), hint: other, run: function () { setLanguage(other); } });
    if (link('email')) {
      items.push({ group: 'actions', icon: ICONS.copy, label: t('cmdk.copyEmail'), hint: link('email'), run: function () { copyText(link('email')); } });
    }
    items.push({ group: 'actions', icon: ICONS.code, label: t('cmdk.copyJson'), hint: 'whoami.json', run: function () { copyText(JSON.stringify(whoami(), null, 2)); } });
    if (cvAvailable) {
      items.push({ group: 'actions', icon: ICONS.download, label: t('hero.ctaCv'), hint: 'cv.pdf', run: function () { window.open(link('cv'), '_blank', 'noopener'); } });
    }

    [['github', 'GitHub'], ['linkedin', 'LinkedIn'], ['telegram', 'Telegram']].forEach(function (entry) {
      var url = link(entry[0]);
      if (!url) return;
      items.push({ group: 'links', icon: ICONS[entry[0]], label: entry[1], hint: strip(url), run: function () { window.open(url, '_blank', 'noopener'); } });
    });

    return items;
  }

  function renderCmdkList() {
    var list = $('#cmdk-list');
    var input = $('.cmdk-input');
    if (!list || !input) return;

    if (!cmdk.filtered.length) {
      list.innerHTML = '<li class="cmdk-empty" role="presentation">' + t('cmdk.empty') + '</li>';
      input.removeAttribute('aria-activedescendant');
      return;
    }

    var html = '';
    var lastGroup = null;
    cmdk.filtered.forEach(function (item, i) {
      if (item.group !== lastGroup) {
        html += '<li class="cmdk-group" role="presentation">' + t('cmdk.groups.' + item.group) + '</li>';
        lastGroup = item.group;
      }
      html += '<li class="cmdk-item' + (i === cmdk.active ? ' is-active' : '') + '" id="cmdk-opt-' + i + '" ' +
                'role="option" aria-selected="' + (i === cmdk.active) + '" data-index="' + i + '">' +
                '<span class="cmdk-icon">' + (item.icon || ICONS.arrow) + '</span>' +
                '<span class="cmdk-label">' + item.label + '</span>' +
                (item.hint ? '<span class="cmdk-hint">' + escapeHtml(item.hint) + '</span>' : '') +
              '</li>';
    });
    list.innerHTML = html;
    input.setAttribute('aria-activedescendant', 'cmdk-opt-' + cmdk.active);
  }

  function setCmdkActive(index) {
    if (!cmdk.filtered.length) return;
    cmdk.active = (index + cmdk.filtered.length) % cmdk.filtered.length;
    $$('.cmdk-item').forEach(function (el) {
      var on = Number(el.getAttribute('data-index')) === cmdk.active;
      el.classList.toggle('is-active', on);
      el.setAttribute('aria-selected', String(on));
      if (on && el.scrollIntoView) el.scrollIntoView({ block: 'nearest' });
    });
    var input = $('.cmdk-input');
    if (input) input.setAttribute('aria-activedescendant', 'cmdk-opt-' + cmdk.active);
  }

  function filterCmdk(query) {
    var q = String(query || '').trim().toLowerCase();
    cmdk.filtered = cmdk.items.filter(function (item) {
      if (!q) return true;
      var haystack = (item.label + ' ' + (item.hint || '') + ' ' + t('cmdk.groups.' + item.group)).toLowerCase();
      return q.split(/\s+/).every(function (part) { return haystack.indexOf(part) !== -1; });
    });
    cmdk.active = 0;
    renderCmdkList();
  }

  function runCmdk(index) {
    var item = cmdk.filtered[index];
    if (!item) return;
    closeCmdk(true);
    item.run();
  }

  function onCmdkKey(event) {
    if (event.key === 'ArrowDown') { event.preventDefault(); setCmdkActive(cmdk.active + 1); }
    else if (event.key === 'ArrowUp') { event.preventDefault(); setCmdkActive(cmdk.active - 1); }
    else if (event.key === 'Home') { event.preventDefault(); setCmdkActive(0); }
    else if (event.key === 'End') { event.preventDefault(); setCmdkActive(cmdk.filtered.length - 1); }
    else if (event.key === 'Enter') { event.preventDefault(); runCmdk(cmdk.active); }
    else if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeCmdk(); }
    else if (event.key === 'Tab') { event.preventDefault(); }
  }

  function openCmdk() {
    var root = $('#cmdk-root');
    if (!root || cmdk.open) return;

    cmdk.open = true;
    cmdk.returnFocus = document.activeElement;
    cmdk.items = cmdkCommands();

    root.innerHTML =
      '<div class="cmdk-backdrop" data-cmdk-close></div>' +
      '<div class="cmdk" role="dialog" aria-modal="true" aria-label="' + t('cmdk.title') + '">' +
        '<div class="cmdk-search">' +
          ICONS.search +
          '<input class="cmdk-input" type="text" role="combobox" aria-expanded="true" aria-controls="cmdk-list" ' +
                 'aria-autocomplete="list" autocomplete="off" spellcheck="false" ' +
                 'aria-label="' + t('cmdk.title') + '" placeholder="' + t('cmdk.placeholder') + '" />' +
          '<kbd class="cmdk-kbd">esc</kbd>' +
        '</div>' +
        '<ul class="cmdk-list" id="cmdk-list" role="listbox" aria-label="' + t('cmdk.title') + '"></ul>' +
        '<div class="cmdk-foot" aria-hidden="true">' +
          '<span><kbd>↑</kbd><kbd>↓</kbd> ' + t('cmdk.navigate') + '</span>' +
          '<span><kbd>↵</kbd> ' + t('cmdk.select') + '</span>' +
          '<span><kbd>esc</kbd> ' + t('cmdk.close') + '</span>' +
        '</div>' +
      '</div>';

    root.hidden = false;
    document.body.classList.add('modal-open');

    var input = $('.cmdk-input', root);
    var list = $('#cmdk-list', root);
    input.addEventListener('input', function () { filterCmdk(input.value); });
    input.addEventListener('keydown', onCmdkKey);
    $$('[data-cmdk-close]', root).forEach(function (el) {
      el.addEventListener('click', function () { closeCmdk(); });
    });
    list.addEventListener('click', function (event) {
      var option = event.target.closest('[data-index]');
      if (option) runCmdk(Number(option.getAttribute('data-index')));
    });
    list.addEventListener('mousemove', function (event) {
      var option = event.target.closest('[data-index]');
      if (option && Number(option.getAttribute('data-index')) !== cmdk.active) {
        setCmdkActive(Number(option.getAttribute('data-index')));
      }
    });

    filterCmdk('');
    input.focus();
  }

  function closeCmdk(keepFocus) {
    var root = $('#cmdk-root');
    if (!root || !cmdk.open) return;
    cmdk.open = false;
    root.hidden = true;
    root.innerHTML = '';
    if (!state.modalOpen) document.body.classList.remove('modal-open');
    if (!keepFocus && cmdk.returnFocus && cmdk.returnFocus.focus) cmdk.returnFocus.focus();
    cmdk.returnFocus = null;
  }

  function isTypingTarget(el) {
    if (!el) return false;
    var tag = el.tagName;
    return tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || el.isContentEditable;
  }

  function initCommandPalette() {
    $$('.cmdk-trigger .cmdk-kbd').forEach(function (kbd) {
      kbd.textContent = isMac() ? '⌘K' : 'Ctrl K';
    });

    $$('[data-cmdk-open]').forEach(function (btn) {
      btn.addEventListener('click', function () { openCmdk(); });
    });

    document.addEventListener('keydown', function (event) {
      var key = (event.key || '').toLowerCase();
      if ((event.metaKey || event.ctrlKey) && key === 'k') {
        event.preventDefault();
        if (cmdk.open) closeCmdk(); else openCmdk();
        return;
      }
      if (key === '/' && !cmdk.open && !event.metaKey && !event.ctrlKey && !event.altKey &&
          !isTypingTarget(event.target)) {
        event.preventDefault();
        openCmdk();
      }
    });
  }

  var toastTimer = null;

  function showToast(message) {
    var toast = $('#toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      document.body.appendChild(toast);
    }
    toast.innerHTML = ICONS.check + '<span>' + message + '</span>';
    // force reflow so the transition replays
    void toast.offsetWidth;
    toast.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove('is-visible'); }, 1800);
  }

  function bindImageFallbacks() {
    $$('img[data-fallback]').forEach(function (img) {
      var degrade = function () {
        var figure = img.closest('figure');
        if (!figure || figure.classList.contains('is-fallback')) return;
        figure.classList.add('is-fallback');
        figure.innerHTML = '<div class="avatar avatar-lg" role="img" aria-label="' +
                           img.getAttribute('alt') + '">' + DATA.profile.initials + '</div>';
      };
      img.addEventListener('error', degrade);
      if (img.complete && img.naturalWidth === 0) degrade();
    });
  }

  function bindStaleToggles() {
    $$('[data-stale-toggle]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var box = btn.closest('[data-stale]');
        if (!box) return;

        var revealed = box.classList.toggle('is-revealed');
        var body = $('.stale-body', box);
        if (body) {
          if (revealed) body.removeAttribute('aria-hidden');
          else body.setAttribute('aria-hidden', 'true');
        }
        btn.textContent = t(revealed ? 'stale.hide' : 'stale.reveal');
        btn.setAttribute('aria-expanded', String(revealed));
      });
    });
  }

  var revealObserver = null;

  function observeReveals() {
    var nodes = $$('.reveal');

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(function (node) { node.classList.add('is-visible'); });
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
    }

    nodes.forEach(function (node) { revealObserver.observe(node); });
  }

  function setActiveNav(path) {
    var base = path.indexOf('/project/') === 0 ? '/projects' : path;
    $$('.site-nav a').forEach(function (link) {
      link.classList.toggle('is-active', link.getAttribute('data-route') === base);
      if (link.classList.contains('is-active')) {
        link.setAttribute('aria-current', 'page');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  function render(viewName, html, options) {
    var main = $('#main');
    state.view = viewName;
    main.innerHTML = html;
    syncNav();

    if (!options || !options.keepScroll) {
      try {
        window.scrollTo({ top: 0, behavior: 'instant' });
      } catch (e) {
        window.scrollTo(0, 0);
      }
    }

    observeReveals();
    bindImageFallbacks();
    bindStaleToggles();
    runTyped();
    runTerminals();
    runCounters();

    if (viewName === 'projects') {
      bindProjects();
      restoreProjectFocus();
    }
    if (viewName === 'contact') bindForm();
  }

  function applyFilter(tag) {
    state.filter = tag;

    var visible = 0;
    $$('.project-card').forEach(function (card) {
      var tags = (card.getAttribute('data-tags') || '').split(' ');
      var show = tag === 'all' || tags.indexOf(tag) !== -1;
      card.classList.toggle('is-hidden', !show);
      if (show) visible++;
    });

    $$('.filter-btn').forEach(function (btn) {
      btn.setAttribute('aria-pressed', String(btn.getAttribute('data-filter') === tag));
    });

    var empty = $('#projects-empty');
    if (empty) empty.hidden = visible > 0;
  }

  function bindProjects() {
    $$('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        applyFilter(btn.getAttribute('data-filter'));
      });
    });
    applyFilter(state.filter);
  }

  function restoreProjectFocus() {
    if (!state.returnFocusProject) return;
    var card = $('.project-card[data-project="' + state.returnFocusProject + '"]');
    state.returnFocusProject = null;
    if (card) card.focus();
  }

  function openProjectModal(id) {
    var project = realProjects().filter(function (p) { return p.id === id; })[0];
    if (!project) {
      Router.navigate('/projects', true);
      return;
    }

    var root = $('#modal-root');
    var details = cleanList(projectKey(id, 'details'));
    var links = [];

    var projectLinks = project.links || {};
    if (projectLinks.repo) {
      links.push('<a class="btn btn-outline" href="' + projectLinks.repo + '" target="_blank" rel="noopener noreferrer">' +
                 ICONS.github + t('projects.repo') + '</a>');
    }
    if (projectLinks.demo) {
      links.push('<a class="btn btn-primary" href="' + projectLinks.demo + '" target="_blank" rel="noopener noreferrer">' +
                 ICONS.external + t('projects.demo') + '</a>');
    }

    root.innerHTML = '' +
      '<div class="modal-backdrop" data-close-modal></div>' +
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">' +
        '<button type="button" class="modal-close" data-close-modal aria-label="' + t('a11y.close') + '">' + ICONS.close + '</button>' +
        '<p class="eyebrow">' + project.tags.map(function (tag) { return t('tags.' + tag); }).join(' · ') + '</p>' +
        '<h2 id="modal-title">' + t(projectKey(id, 'title')) + '</h2>' +
        '<p class="about-body" style="margin-top:10px">' + t(projectKey(id, 'summary')) + '</p>' +

        (details.length
          ? '<div class="modal-section">' +
              '<p class="modal-label">' + t('projects.details') + '</p>' +
              bullets(details) +
            '</div>'
          : '') +

        (project.tech && project.tech.length
          ? '<div class="modal-section"><p class="modal-label">' + t('projects.stack') + '</p>' + chips(project.tech) + '</div>'
          : '') +

        (maybe(projectKey(id, 'role'))
          ? '<div class="modal-section">' +
              '<p class="modal-label">' + t('projects.roleLabel') + '</p>' +
              '<p class="about-body">' + t(projectKey(id, 'role')) + '</p>' +
            '</div>'
          : '') +

        (links.length ? '<div class="modal-links">' + links.join('') + '</div>' : '') +
      '</div>';

    root.hidden = false;
    document.body.classList.add('modal-open');
    state.modalOpen = true;

    var closeBtn = $('.modal-close', root);
    if (closeBtn) closeBtn.focus();

    $$('[data-close-modal]', root).forEach(function (el) {
      el.addEventListener('click', function () { Router.navigate('/projects'); });
    });
  }

  function closeModal() {
    if (!state.modalOpen) return;
    var root = $('#modal-root');
    root.hidden = true;
    root.innerHTML = '';
    document.body.classList.remove('modal-open');
    state.modalOpen = false;
  }

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(name, message) {
    var field = $('[data-field="' + name + '"]');
    var slot = $('[data-error-for="' + name + '"]');
    if (field) field.classList.toggle('has-error', Boolean(message));
    if (slot) slot.textContent = message || '';
  }

  function showStatus(message, kind) {
    var status = $('#form-status');
    if (!status) return;
    status.textContent = message;
    status.className = 'form-status ' + (kind === 'success' ? 'is-success' : 'is-error');
    status.hidden = false;
  }

  function validate(values) {
    var errors = {};
    if (!values.name.trim()) errors.name = t('form.errName');
    if (!EMAIL_RE.test(values.email.trim())) errors.email = t('form.errEmail');
    if (values.message.trim().length < 10) errors.message = t('form.errMessage');
    return errors;
  }

  function bindForm() {
    var form = $('#contact-form');
    if (!form) return;

    ['name', 'email', 'message'].forEach(function (name) {
      var input = form.elements[name];
      if (input) input.addEventListener('input', function () { setFieldError(name, ''); });
    });

    form.addEventListener('submit', function (event) {
      event.preventDefault();

      var values = {
        name: form.elements.name.value,
        email: form.elements.email.value,
        message: form.elements.message.value
      };

      var honeypot = form.elements.botcheck;
      if (honeypot && honeypot.checked) {
        showStatus(t('form.success'), 'success');
        form.reset();
        return;
      }

      var errors = validate(values);
      ['name', 'email', 'message'].forEach(function (name) {
        setFieldError(name, errors[name]);
      });

      if (Object.keys(errors).length) {
        var first = form.elements[Object.keys(errors)[0]];
        if (first) first.focus();
        return;
      }

      var key = DATA.profile.web3formsKey;
      if (!key || key === 'YOUR_ACCESS_KEY') {
        showStatus(t('form.keyMissing'), 'error');
        console.warn('[contact form] Web3Forms access key is not configured (js/data.js → profile.web3formsKey).');
        return;
      }

      var submit = $('#form-submit');
      submit.disabled = true;
      submit.textContent = t('form.sending');

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: key,
          subject: 'Portfolio contact — ' + values.name,
          from_name: values.name,
          name: values.name,
          email: values.email,
          replyto: values.email,
          message: values.message,
          botcheck: false
        })
      })
        .then(function (response) { return response.json(); })
        .then(function (result) {
          if (result && result.success) {
            showStatus(t('form.success'), 'success');
            form.reset();
          } else {
            showStatus(t('form.error'), 'error');
          }
        })
        .catch(function () {
          showStatus(t('form.error'), 'error');
        })
        .finally(function () {
          submit.disabled = false;
          submit.textContent = t('form.submit');
        });
    });
  }

  function initHeader() {
    var header = $('#site-header');
    var menuBtn = $('#menu-btn');

    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
      var max = document.documentElement.scrollHeight - window.innerHeight;
      header.style.setProperty('--progress', max > 0 ? Math.min(1, window.scrollY / max).toFixed(4) : '0');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    menuBtn.addEventListener('click', function () {
      var open = header.classList.toggle('menu-open');
      menuBtn.setAttribute('aria-expanded', String(open));
    });

    $$('.site-nav a, .brand').forEach(function (link) {
      link.addEventListener('click', function () {
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      if (state.modalOpen) {
        Router.navigate('/projects');
      } else if (header.classList.contains('menu-open')) {
        header.classList.remove('menu-open');
        menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    document.addEventListener('click', function (event) {
      var card = event.target.closest ? event.target.closest('.project-card') : null;
      if (!card) return;
      state.returnFocusProject = card.getAttribute('data-project');
      Router.navigate('/project/' + card.getAttribute('data-project'));
    });

    var year = $('#footer-year');
    if (year) year.textContent = String(new Date().getFullYear());
  }

  /* Footer status bar: local time in Berlin. */
  var clockTick = function () {};

  function initClockLabel() { clockTick(); }

  function initClock() {
    var clock = $('#footer-clock');
    if (!clock || !window.Intl) return;
    var tick = clockTick = function () {
      try {
        clock.textContent = new Intl.DateTimeFormat(i18n.lang === 'de' ? 'de-DE' : 'en-GB', {
          timeZone: 'Europe/Berlin', hour: '2-digit', minute: '2-digit', timeZoneName: 'short'
        }).format(new Date());
      } catch (e) {
        clock.textContent = '';
      }
    };
    tick();
    setInterval(tick, 30000);
  }

  /* Cards with .spotlight get a glow that follows the pointer. */
  function initSpotlight() {
    if (!window.matchMedia || !window.matchMedia('(hover: hover)').matches) return;
    document.addEventListener('pointermove', function (event) {
      var el = event.target.closest ? event.target.closest('.spotlight') : null;
      if (!el) return;
      var rect = el.getBoundingClientRect();
      el.style.setProperty('--mx', (event.clientX - rect.left) + 'px');
      el.style.setProperty('--my', (event.clientY - rect.top) + 'px');
    }, { passive: true });
  }

  function routeTo(viewName, builder) {
    return function (ctx) {
      closeModal();
      setActiveNav(ctx.path);
      render(viewName, builder());
    };
  }

  function initRouter() {
    Router
      .add('/', routeTo('home', viewHome))
      .add('/about', routeTo('about', viewAbout))
      .add('/projects', routeTo('projects', viewProjects))
      .add('/contact', routeTo('contact', viewContact))
      .add('/project/:id', function (ctx) {
        setActiveNav(ctx.path);
        if (state.view !== 'projects') {
          render('projects', viewProjects());
        }
        closeModal();
        openProjectModal(ctx.params.id);
      })
      .notFound(routeTo('notfound', viewNotFound))
      .start();
  }

  Router.resolveAgain = function () {
    var path = Router.current();
    state.view = null;
    Router.navigate(path, true);
  };

  function boot() {
    initTheme();
    initLanguage();
    initHeader();
    initClock();
    initSpotlight();
    initCopy();
    initCommandPalette();
    initRouter();
    checkCv();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
