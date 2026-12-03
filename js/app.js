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
    if (!btn) return;
    btn.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem(THEME_KEY, next); } catch (e) {  }
      applyTheme(next);
    });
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

    syncNav();
  }

  function initLanguage() {
    i18n.init();
    applyStaticTranslations();

    $$('.lang-switch button').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang === i18n.lang) return;
        i18n.set(lang);
        applyStaticTranslations();
        initClockLabel();
        Router.resolveAgain();
      });
    });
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

  function viewHome() {
    var profile = DATA.profile;
    var projects = realProjects();
    var featured = projects.filter(function (p) { return p.featured; });

    var highlights = [
      { icon: ICONS.code, key: 'highlights.code' },
      { icon: ICONS.layers, key: 'highlights.architecture' },
      { icon: ICONS.chat, key: 'highlights.team' }
    ];

    return '' +
      '<section class="hero">' +
        '<div class="container hero-inner">' +
          '<div class="hero-text reveal">' +
            '<p class="eyebrow">' + t('hero.greeting') + '</p>' +
            '<h1 class="hero-name">' + profile.name + '</h1>' +
            '<p class="hero-role">' + t('hero.role') + '</p>' +
            '<p class="hero-intro">' + t('hero.intro') + '</p>' +
            '<ul class="hero-meta">' +
              '<li>' + ICONS.pin + '<span>' + t('hero.location') + '</span></li>' +
              '<li>' + ICONS.globe + '<span>' + t('hero.availability') + '</span></li>' +
            '</ul>' +
            '<div class="hero-actions">' +
              (projects.length
                ? '<a class="btn btn-primary" href="#/projects">' + t('hero.ctaProjects') + '</a>'
                : '<a class="btn btn-primary" href="#/contact">' + t('hero.ctaContact') + '</a>') +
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
          '<aside class="hero-card reveal" style="--d:140ms">' +
            '<figure class="hero-portrait">' +
              picture(profile.photos.portrait, t('a11y.portraitAlt'), { eager: true, fallback: true }) +
            '</figure>' +
            '<p class="hero-card-label">' + t('hero.stackLabel') + '</p>' +
            chips(DATA.heroTech) +
          '</aside>' +
        '</div>' +
      '</section>' +

      '<section class="section section-alt">' +
        '<div class="container">' +
          '<div class="section-head reveal"><h2>' + t('highlights.title') + '</h2></div>' +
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
              '<div class="section-head reveal"><h2>' + t('featured.title') + '</h2></div>' +
              '<div class="project-grid">' +
                featured.map(function (p, i) { return projectCard(p, i * 80); }).join('') +
              '</div>' +
              '<div class="hero-actions reveal" style="--d:120ms">' +
                '<a class="btn btn-outline" href="#/projects">' + t('featured.all') + ICONS.arrow + '</a>' +
              '</div>' +
            '</div>' +
          '</section>'
        : '');
  }

  function viewAbout() {
    var experience = realExperience()
      .sort(function (a, b) { return parseISODate(b.start) - parseISODate(a.start); })
      .map(function (job, index) {
        var d = jobDuration(job);
        var period = formatMonthYear(d.start) + ' — ' +
                     (d.closed ? formatMonthYear(d.end) : t('experience.present'));
        var context = maybe('experience.' + job.id + '.context');

        var body =
          '<div class="timeline-head">' +
            '<h3 class="timeline-role">' + job.role + '</h3>' +
            '<span class="timeline-company">' + job.company + '</span>' +
            '<span class="timeline-period">' + period + '</span>' +
          '</div>' +
          '<p class="timeline-location">' +
            maybe('experience.' + job.id + '.location') +
            (context ? ' · ' + context : '') +
          '</p>' +
          '<p class="timeline-duration' + (d.closed ? '' : ' is-live') + '">' +
            durationText(d) +
          '</p>' +
          bullets(cleanList('experience.' + job.id + '.bullets')) +
          (job.stack && job.stack.length
            ? '<p class="modal-label" style="margin-top:16px">' + t('experience.stackLabel') + '</p>' + chips(job.stack)
            : '');

        return '<article class="timeline-item reveal" style="--d:' + (index * 90) + 'ms">' +
                 (d.frozen ? staleWrap(body, d) : body) +
               '</article>';
      }).join('');

    var education = realEducation().map(function (item, index) {
      return '<article class="timeline-item reveal" style="--d:' + (index * 90) + 'ms">' +
               '<div class="timeline-head">' +
                 '<h3 class="timeline-role">' + t('education.' + item.id + '.school') + '</h3>' +
                 (item.years ? '<span class="timeline-period">' + item.years + '</span>' : '') +
               '</div>' +
               (maybe('education.' + item.id + '.degree')
                 ? '<p class="timeline-location">' + t('education.' + item.id + '.degree') + '</p>'
                 : '') +
             '</article>';
    }).join('');

    var languages = (DATA.spokenLanguages || []).map(function (item, index) {
      var level = item.level === 'native' ? t('level.native') : item.level;
      return '<li class="lang-row reveal" style="--d:' + (index * 70) + 'ms">' +
               '<span>' + t('lang.' + item.id) + '</span>' +
               '<span class="lang-level">' + level + '</span>' +
             '</li>';
    }).join('');

    return '' +
      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head reveal">' +
            '<p class="eyebrow">' + t('nav.about') + '</p>' +
            '<h2>' + t('about.title') + '</h2>' +
          '</div>' +
          '<div class="about-intro">' +
            '<div class="reveal" style="--d:60ms">' +
              '<p class="about-lead">' + t('about.lead') + '</p>' +
              '<p class="about-body">' + t('about.body') + '</p>' +
            '</div>' +
            '<figure class="about-media reveal" style="--d:140ms">' +
              picture(DATA.profile.photos.about, t('a11y.aboutAlt'), { fallback: false }) +
            '</figure>' +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section section-alt">' +
        '<div class="container">' +
          '<div class="section-head reveal"><h2>' + t('about.skillsTitle') + '</h2></div>' +
          '<div class="grid-3">' +
            DATA.skills.map(function (group, index) {
              return '<article class="card skill-group spotlight reveal" style="--d:' + (index * 70) + 'ms">' +
                       '<h3>' + t('skills.' + group.id) + '</h3>' +
                       chips(group.items) +
                     '</article>';
            }).join('') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head reveal"><h2>' + t('about.experienceTitle') + '</h2></div>' +
          '<div class="timeline">' + experience + '</div>' +
        '</div>' +
      '</section>' +

      (education
        ? '<section class="section section-alt">' +
            '<div class="container">' +
              '<div class="section-head reveal"><h2>' + t('about.educationTitle') + '</h2></div>' +
              '<div class="timeline">' + education + '</div>' +
            '</div>' +
          '</section>'
        : '') +

      '<section class="section">' +
        '<div class="container">' +
          '<div class="section-head reveal"><h2>' + t('about.languagesTitle') + '</h2></div>' +
          '<ul class="lang-list">' + languages + '</ul>' +
        '</div>' +
      '</section>';
  }

  function viewProjects() {
    var projects = realProjects();

    if (!projects.length) {
      return '' +
        '<section class="section">' +
          '<div class="container">' +
            '<div class="section-head reveal">' +
              '<p class="eyebrow">' + t('nav.projects') + '</p>' +
              '<h2>' + t('projects.soonTitle') + '</h2>' +
              '<p>' + t('projects.soonText') + '</p>' +
            '</div>' +
            '<div class="hero-actions reveal" style="--d:80ms">' +
              (link('github')
                ? '<a class="btn btn-primary" href="' + link('github') + '" target="_blank" rel="noopener noreferrer">' + ICONS.github + 'GitHub</a>'
                : '') +
              '<a class="btn btn-outline" href="#/contact">' + t('hero.ctaContact') + '</a>' +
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
            '<p class="eyebrow">' + t('nav.projects') + '</p>' +
            '<h2>' + t('projects.title') + '</h2>' +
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
    var profile = DATA.profile;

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
            '<p class="eyebrow">' + t('nav.contact') + '</p>' +
            '<h2>' + t('contact.title') + '</h2>' +
            '<p>' + t('contact.description') + '</p>' +
          '</div>' +

          '<div class="contact-layout">' +
            '<form class="card form-grid reveal" id="contact-form" novalidate>' +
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
        '<p class="eyebrow">404</p>' +
        '<h1>' + t('notfound.title') + '</h1>' +
        '<p>' + t('notfound.text') + '</p>' +
        '<a class="btn btn-primary" href="#/">' + t('notfound.back') + '</a>' +
      '</section>';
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
    initRouter();
    checkCv();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
