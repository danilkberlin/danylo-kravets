window.Router = (function () {
  var routes = [];
  var notFoundHandler = null;
  var started = false;

  function compile(pattern) {
    var keys = [];
    var regexStr = pattern
      .replace(/\/$/, '')
      .replace(/[.+*?^$()[\]{}|\\]/g, '\\$&')
      .replace(/:(\w+)/g, function (_, key) {
        keys.push(key);
        return '([^/]+)';
      });
    return { regex: new RegExp('^' + (regexStr || '') + '/?$'), keys: keys };
  }

  function currentPath() {
    var hash = window.location.hash.replace(/^#/, '');
    if (!hash || hash === '/') return '/';
    return hash.replace(/\/+$/, '') || '/';
  }

  function resolve() {
    var path = currentPath();

    for (var i = 0; i < routes.length; i++) {
      var match = path.match(routes[i].regex);
      if (!match) continue;

      var params = {};
      routes[i].keys.forEach(function (key, index) {
        params[key] = decodeURIComponent(match[index + 1]);
      });

      routes[i].handler({ path: path, pattern: routes[i].pattern, params: params });
      return;
    }

    if (notFoundHandler) notFoundHandler({ path: path, pattern: null, params: {} });
  }

  return {
    add: function (pattern, handler) {
      var compiled = compile(pattern);
      routes.push({
        pattern: pattern,
        regex: compiled.regex,
        keys: compiled.keys,
        handler: handler
      });
      return this;
    },

    notFound: function (handler) {
      notFoundHandler = handler;
      return this;
    },

    navigate: function (path, replace) {
      var hash = '#' + path;
      if (replace) {
        window.history.replaceState(null, '', hash);
        resolve();
      } else {
        window.location.hash = hash;
      }
    },

    current: currentPath,

    start: function () {
      if (started) return this;
      started = true;
      window.addEventListener('hashchange', resolve);
      if (!window.location.hash) {
        window.history.replaceState(null, '', '#/');
      }
      resolve();
      return this;
    }
  };
})();
