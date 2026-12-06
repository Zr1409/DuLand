/*
 * WebVault export runtime: copied to <export>/assets/system/runtime.js and loaded first in
 * every exported page (right after assets/system/paths.js, which defines window.__WV).
 *
 * Static rewriting cannot reach URLs that the site's own scripts assemble at runtime, e.g.
 *   getDirect = location.protocol + "//" + location.host + "/";
 *   script.src = getDirect + "template/js/slide.js";
 * Those assume the site sits at the server root under its original paths. This script
 * finds where the export actually lives (server root, a sub-folder such as
 * /exports/site/ under VS Code Live Server, or file://) and redirects such requests to the
 * exported files, using the original-path map. Only URL sinks are wrapped (src/href/srcset
 * setters, setAttribute, fetch, XMLHttpRequest, inline background images); nothing else is
 * changed, and URLs that are not part of the export are left untouched.
 */
(function () {
  'use strict';
  var me = document.currentScript;
  if (!me || window.__WV_RUNTIME) return;
  window.__WV_RUNTIME = true;
  var data = window.__WV || {};
  var map = data.paths || {};
  var selfOrigins = data.origins || [];
  var base;
  try {
    base = new URL('../../', me.src); // <export>/assets/system/runtime.js -> <export>/
  } catch (e) {
    return;
  }
  var basePath = dec(base.pathname);

  // Single-page apps (React/Vue/Vite...) pick what to render from location.pathname. Opened as
  // /exports/site/pages/township.html they find no route and show their "not found" screen.
  // Put the original route back in the address bar (no reload) before the app starts, and pin
  // the document base to the real file so the page's relative URLs keep resolving correctly.
  var route = me.getAttribute('data-wv-route');
  if (route && location.protocol !== 'file:' && location.pathname + location.search !== route) {
    try {
      var real = location.href.split('#')[0];
      var b = document.createElement('base');
      b.href = real;
      var head = document.head || document.documentElement;
      head.insertBefore(b, head.firstChild);
      history.replaceState(history.state, '', route + location.hash);
      window.__WV_REAL_URL = real;
    } catch (e) {}
  }

  function dec(p) {
    try {
      return decodeURIComponent(p);
    } catch (e) {
      return p;
    }
  }
  function hasKey(k) {
    return Object.prototype.hasOwnProperty.call(map, k);
  }
  var dests = null;
  function isDest(p) {
    if (!dests) {
      dests = {};
      for (var key in map) if (hasKey(key)) dests[map[key]] = 1;
    }
    return dests[p] === 1 || /^assets\/system\//.test(p);
  }
  function to(rel, abs) {
    return new URL(rel, base).href + abs.hash;
  }

  function fix(value) {
    if (value === null || value === undefined) return value;
    var s = String(value);
    if (!s || /^(data:|blob:|javascript:|mailto:|tel:|about:|#)/i.test(s)) return value;
    var abs;
    try {
      abs = new URL(s, document.baseURI);
    } catch (e) {
      return value;
    }
    var sameHost = abs.origin === base.origin && abs.protocol === base.protocol;
    if (sameHost || selfOrigins.indexOf(abs.origin) !== -1) {
      var p = dec(abs.pathname);
      var inside = sameHost && p.indexOf(basePath) === 0;
      var rel = inside ? p.slice(basePath.length - 1) : p; // "/template/js/slide.js"
      var tries = [rel + abs.search, rel];
      if (rel.indexOf('/pages/') === 0) tries.push(rel.slice(6) + abs.search, rel.slice(6));
      for (var i = 0; i < tries.length; i++) {
        if (Object.prototype.hasOwnProperty.call(map, tries[i])) return to(map[tries[i]], abs);
      }
      // Scripts that work out the site root from their own location (src minus "js/x.js") land
      // on a wrong prefix once the file sits in assets/js/: ".../assets/template/js/slide.js".
      // Drop leading folders until an archived path matches, unless the URL is a real export file.
      if (inside && !isDest(rel.slice(1))) {
        var segs = rel.split('/').slice(1);
        for (var k = 1; k < segs.length; k++) {
          var cand = '/' + segs.slice(k).join('/');
          if (hasKey(cand + abs.search)) return to(map[cand + abs.search], abs);
          if (hasKey(cand)) return to(map[cand], abs);
        }
      }
      // same server but outside the export folder (site assumed it was at the root)
      if (sameHost && !inside) return to(rel.slice(1) + abs.search, abs);
      return value;
    }
    var ext = map[abs.origin + dec(abs.pathname) + abs.search] || map[abs.origin + dec(abs.pathname)];
    return ext ? to(ext, abs) : value;
  }

  function fixSrcset(v) {
    if (v === null || v === undefined) return v;
    return String(v)
      .split(',')
      .map(function (part) {
        var m = /^(\s*)(\S+)(.*)$/.exec(part);
        return m ? m[1] + fix(m[2]) + m[3] : part;
      })
      .join(',');
  }
  function fixCssUrls(v) {
    if (typeof v !== 'string' || v.indexOf('url(') === -1) return v;
    return v.replace(/url\(\s*(['"]?)([^'")]+)\1\s*\)/g, function (all, q, u) {
      return 'url(' + q + fix(u) + q + ')';
    });
  }

  function wrapSetter(Ctor, prop, fn) {
    if (!Ctor || !Ctor.prototype) return;
    var d = Object.getOwnPropertyDescriptor(Ctor.prototype, prop);
    if (!d || !d.set || !d.configurable) return;
    Object.defineProperty(Ctor.prototype, prop, {
      configurable: true,
      enumerable: d.enumerable,
      get: d.get,
      set: function (v) {
        d.set.call(this, fn(v));
      },
    });
  }

  var w = window;
  [
    [w.HTMLScriptElement, 'src'],
    [w.HTMLLinkElement, 'href'],
    [w.HTMLAnchorElement, 'href'],
    [w.HTMLImageElement, 'src'],
    [w.HTMLSourceElement, 'src'],
    [w.HTMLMediaElement, 'src'],
    [w.HTMLVideoElement, 'poster'],
    [w.HTMLIFrameElement, 'src'],
    [w.HTMLEmbedElement, 'src'],
    [w.HTMLObjectElement, 'data'],
    [w.HTMLTrackElement, 'src'],
  ].forEach(function (x) {
    wrapSetter(x[0], x[1], fix);
  });
  wrapSetter(w.HTMLImageElement, 'srcset', fixSrcset);
  wrapSetter(w.HTMLSourceElement, 'srcset', fixSrcset);

  var URL_ATTRS = { src: fix, href: fix, poster: fix, data: fix, action: fix, srcset: fixSrcset };
  var setAttribute = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, value) {
    var f = URL_ATTRS[String(name).toLowerCase()];
    if (f && !(this instanceof SVGElement && String(name).toLowerCase() === 'href' && /^#/.test(value))) value = f(value);
    else if (String(name).toLowerCase() === 'style') value = fixCssUrls(value);
    return setAttribute.call(this, name, value);
  };

  var css = w.CSSStyleDeclaration && CSSStyleDeclaration.prototype;
  if (css) {
    // Newer Chrome keeps the property accessors on a sub-interface (CSSStyleProperties), not on
    // CSSStyleDeclaration itself: wrap whichever prototype in the chain actually owns them.
    ['background', 'backgroundImage', 'cssText'].forEach(function (p) {
      var o = document.documentElement && document.documentElement.style;
      while (o && !Object.getOwnPropertyDescriptor(o, p)) o = Object.getPrototypeOf(o);
      if (o) wrapSetter({ prototype: o }, p, fixCssUrls);
    });
    var setProperty = css.setProperty;
    css.setProperty = function (name, value, prio) {
      return setProperty.call(this, name, fixCssUrls(value), prio);
    };
  }
  // Some Chrome builds expose el.style.backgroundImage as a per-object property with no setter to
  // wrap. Catch those writes from the style attribute they update; the observer runs as a
  // microtask, before the browser's next style pass fetches the image.
  if (w.MutationObserver && document.documentElement) {
    new MutationObserver(function (list) {
      for (var i = 0; i < list.length; i++) {
        var el = list[i].target;
        var v = el.getAttribute && el.getAttribute('style');
        if (!v || v.indexOf('url(') === -1) continue;
        var out = fixCssUrls(v);
        if (out !== v) setAttribute.call(el, 'style', out);
      }
    }).observe(document.documentElement, { attributes: true, attributeFilter: ['style'], subtree: true });
  }

  // HTML strings inserted at runtime (article bodies from a JSON API, jQuery .html(), ...)
  var HTML_URL_ATTR = /(\s(src|href|poster|srcset|data-src|data-srcset)\s*=\s*)(["'])([^"']*)\3/gi;
  function fixHtml(html) {
    if (typeof html !== 'string' || html.indexOf('=') === -1) return html;
    return html.replace(HTML_URL_ATTR, function (all, pre, name, q, v) {
      var raw = v.replace(/&amp;/g, '&');
      var out = (/srcset/i.test(name) ? fixSrcset : fix)(raw);
      return out === raw ? all : pre + q + String(out).replace(/&/g, '&amp;') + q;
    });
  }
  wrapSetter(w.Element, 'innerHTML', fixHtml);
  wrapSetter(w.Element, 'outerHTML', fixHtml);
  var insertAdjacentHTML = Element.prototype.insertAdjacentHTML;
  Element.prototype.insertAdjacentHTML = function (pos, html) {
    return insertAdjacentHTML.call(this, pos, fixHtml(html));
  };

  // Pages the site loads by AJAX (X-Requested-With) were archived as a separate fragment:
  // <page>.xhr.html. Return that file's URL for a request to an exported page, else null.
  var xhrMap = data.xhr || {};
  function xhrVariant(url) {
    try {
      var abs = new URL(url, document.baseURI);
      if (abs.origin !== base.origin) return null;
      var p = dec(abs.pathname);
      if (p.indexOf(basePath) !== 0) return null;
      var dest = xhrMap[p.slice(basePath.length)];
      return dest ? new URL(dest, base).href : null;
    } catch (e) {
      return null;
    }
  }
  function isAjaxHeader(name) {
    return String(name).toLowerCase() === 'x-requested-with';
  }

  if (w.fetch) {
    var fetch0 = w.fetch;
    w.fetch = function (input, init) {
      if (typeof input === 'string' || input instanceof URL) {
        input = fix(String(input));
        var h = init && init.headers;
        var ajax = false;
        if (h) {
          if (typeof h.forEach === 'function' && !Array.isArray(h)) h.forEach(function (v, k) { if (isAjaxHeader(k)) ajax = true; });
          else if (Array.isArray(h)) h.forEach(function (kv) { if (kv && isAjaxHeader(kv[0])) ajax = true; });
          else Object.keys(h).forEach(function (k) { if (isAjaxHeader(k)) ajax = true; });
        }
        var variant = ajax && xhrVariant(input);
        if (variant) input = variant;
      }
      return fetch0.call(this, input, init);
    };
  }
  if (w.XMLHttpRequest) {
    var XP = XMLHttpRequest.prototype;
    var open0 = XP.open;
    var setHeader0 = XP.setRequestHeader;
    var send0 = XP.send;
    XP.open = function (method, url) {
      var args = Array.prototype.slice.call(arguments);
      args[1] = fix(url);
      this.__wv = { args: args, headers: [] };
      return open0.apply(this, args);
    };
    XP.setRequestHeader = function (name, value) {
      if (this.__wv) this.__wv.headers.push([name, value]);
      return setHeader0.call(this, name, value);
    };
    XP.send = function (body) {
      var s = this.__wv;
      if (s && !s.done && s.headers.some(function (kv) { return isAjaxHeader(kv[0]); })) {
        var variant = xhrVariant(s.args[1]);
        if (variant) {
          s.done = true;
          var args = s.args.slice();
          args[1] = variant;
          open0.apply(this, args);
          for (var i = 0; i < s.headers.length; i++) setHeader0.call(this, s.headers[i][0], s.headers[i][1]);
        }
      }
      return send0.call(this, body);
    };
  }

  window.__WV_FIX = fix; // for debugging in the console: __WV_FIX('/template/js/slide.js')
})();
