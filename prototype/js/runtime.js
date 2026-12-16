/* Small runtime for the TaskMaster design-canvas prototype.
   Supports sc-if, sc-for, {{ path }} bindings, and click / input / wheel handlers. */
(function () {
  var SVG = "http://www.w3.org/2000/svg";

  function lookup(scope, path) {
    var cur = scope;
    var parts = path.split(".");
    for (var i = 0; i < parts.length; i++) {
      if (cur == null) return undefined;
      cur = cur[parts[i]];
    }
    return cur;
  }

  function purePath(raw) {
    var m = /^\{\{\s*([\w.]+)\s*\}\}$/.exec(raw || "");
    return m ? m[1] : null;
  }

  function fill(str, scope) {
    return String(str).replace(/\{\{\s*([\w.]+)\s*\}\}/g, function (_, path) {
      var v = lookup(scope, path);
      if (v == null || typeof v === "function") return "";
      return String(v);
    });
  }

  function pathOf(el, root) {
    var parts = [];
    var n = el;
    while (n && n !== root) {
      var p = n.parentElement;
      if (!p) break;
      parts.push(Array.prototype.indexOf.call(p.children, n));
      n = p;
    }
    return parts.reverse().join(".");
  }

  function byPath(root, path) {
    if (!path) return null;
    var n = root;
    var bits = path.split(".");
    for (var i = 0; i < bits.length; i++) {
      if (!n || !n.children) return null;
      n = n.children[bits[i]];
    }
    return n || null;
  }

  function snapshot(root) {
    var scrolls = [];
    var nodes = root.querySelectorAll("*");
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (el.scrollTop || el.scrollLeft) {
        scrolls.push({ path: pathOf(el, root), top: el.scrollTop, left: el.scrollLeft });
      }
    }
    var a = document.activeElement;
    var focus = null;
    if (a && a !== document.body && root.contains(a)) {
      focus = {
        path: pathOf(a, root),
        id: a.id || "",
        start: typeof a.selectionStart === "number" ? a.selectionStart : null,
        end: typeof a.selectionEnd === "number" ? a.selectionEnd : null
      };
    }
    return { scrolls: scrolls, focus: focus, win: window.scrollY };
  }

  function restore(root, snap) {
    for (var i = 0; i < snap.scrolls.length; i++) {
      var s = snap.scrolls[i];
      var el = byPath(root, s.path);
      if (!el) continue;
      el.scrollTop = s.top;
      el.scrollLeft = s.left;
    }
    if (snap.focus) {
      var target = snap.focus.id ? root.querySelector("#" + CSS.escape(snap.focus.id)) : null;
      if (!target) target = byPath(root, snap.focus.path);
      if (target && target.focus) {
        target.focus();
        if (snap.focus.start != null && target.setSelectionRange) {
          try { target.setSelectionRange(snap.focus.start, snap.focus.end); } catch (e) {}
        }
      }
    }
    if (snap.win) window.scrollTo(0, snap.win);
  }

  function bindEvent(el, attr, scope) {
    var path = purePath(el.getAttribute(attr));
    if (!path) return false;
    var type = attr === "onclick" ? "click" : attr === "onwheel" ? "wheel" : null;
    if (attr === "onchange") type = el.tagName === "SELECT" ? "change" : "input";
    if (!type) return false;
    el.addEventListener(type, function (e) {
      var fn = lookup(scope, path);
      if (typeof fn === "function") fn(e);
    }, type === "wheel" ? { passive: false } : undefined);
    el.removeAttribute(attr);
    return true;
  }

  function renderInto(parent, node, scope) {
    if (node.nodeType === 8) return;
    if (node.nodeType === 3) {
      var text = node.textContent.indexOf("{{") >= 0 ? fill(node.textContent, scope) : node.textContent;
      if (text) parent.appendChild(document.createTextNode(text));
      return;
    }
    if (node.nodeType !== 1) return;

    var tag = node.localName;
    if (tag === "sc-if") {
      var condPath = purePath(node.getAttribute("value"));
      if (condPath && lookup(scope, condPath)) {
        var kids = node.childNodes;
        for (var i = 0; i < kids.length; i++) renderInto(parent, kids[i], scope);
      }
      return;
    }
    if (tag === "sc-for") {
      var listPath = purePath(node.getAttribute("list"));
      var list = listPath ? lookup(scope, listPath) : [];
      var as = node.getAttribute("as");
      if (!list || !list.length) return;
      for (var j = 0; j < list.length; j++) {
        var child = Object.create(scope);
        child[as] = list[j];
        var inner = node.childNodes;
        for (var k = 0; k < inner.length; k++) renderInto(parent, inner[k], child);
      }
      return;
    }

    var svg = node.namespaceURI === SVG;
    var el = svg ? document.createElementNS(SVG, tag) : document.createElement(tag);
    var deferredValue = null;
    var attrs = node.attributes;
    for (var a = 0; a < attrs.length; a++) {
      var name = attrs[a].name;
      var raw = attrs[a].value;
      if (name === "onclick" || name === "onchange" || name === "onwheel") {
        el.setAttribute(name, raw);
        bindEvent(el, name, scope);
        continue;
      }
      if (raw.indexOf("{{") >= 0 && name === "value" && (tag === "input" || tag === "textarea" || tag === "select")) {
        deferredValue = fill(raw, scope);
        continue;
      }
      var next = raw.indexOf("{{") >= 0 ? fill(raw, scope) : raw;
      if (svg) el.setAttribute(name, next);
      else el.setAttribute(name, next);
    }
    var children = node.childNodes;
    for (var c = 0; c < children.length; c++) renderInto(el, children[c], scope);
    if (deferredValue != null) el.value = deferredValue;
    parent.appendChild(el);
  }

  function DCLogic() {}
  DCLogic.prototype.setState = function (partial) {
    this.state = Object.assign({}, this.state, partial || {});
    var self = this;
    if (this._queued) return;
    this._queued = true;
    queueMicrotask(function () {
      self._queued = false;
      self._render();
    });
  };
  DCLogic.prototype._render = function () {
    if (!this._root || !this._template) return;
    var snap = snapshot(this._root);
    var vals;
    try {
      vals = this.renderVals();
    } catch (err) {
      this._root.replaceChildren();
      var pre = document.createElement("pre");
      pre.style.cssText = "margin:24px;white-space:pre-wrap;font:14px/1.4 ui-monospace,monospace";
      pre.textContent = err && err.stack ? err.stack : String(err);
      this._root.appendChild(pre);
      return;
    }
    var frag = document.createDocumentFragment();
    var nodes = this._template.childNodes;
    for (var i = 0; i < nodes.length; i++) renderInto(frag, nodes[i], vals);
    this._root.replaceChildren(frag);
    restore(this._root, snap);
  };
  DCLogic.prototype.mount = function (root, templateHtml) {
    this._root = root;
    var doc = new DOMParser().parseFromString(templateHtml, "text/html");
    this._template = doc.body;
    this._render();
    if (typeof this.componentDidMount === 'function') this.componentDidMount();
  };

  window.DCLogic = DCLogic;

  window.addEventListener("DOMContentLoaded", function () {
    var holder = document.getElementById("dc-template");
    var root = document.getElementById("root");
    if (!holder || !root || typeof Component === "undefined") return;
    var app = new Component();
    app.mount(root, holder.textContent);
  });
})();
