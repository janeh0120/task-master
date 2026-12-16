/* Small runtime for the TaskMaster design-canvas prototype.
   Supports sc-if, sc-for, {{ path }} bindings, and click / input / wheel handlers.
   Each update is drawn off screen, then only the differences are applied to the page,
   so what is already there keeps its place, focus and scroll, and only new things animate. */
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

  function bindEvent(el, attr, scope) {
    var path = purePath(el.getAttribute(attr));
    if (!path) return false;
    var type = attr === "onclick" ? "click" : attr === "onwheel" ? "wheel" : null;
    if (attr === "onchange") type = el.tagName === "SELECT" ? "change" : "input";
    if (!type) return false;
    // patch() swaps in the newest handler, so a kept element never runs an old one
    (el._on = el._on || {})[type] = function (e) {
      var fn = lookup(scope, path);
      if (typeof fn === "function") fn(e);
    };
    el.addEventListener(type, function (e) { el._on[type](e); }, type === "wheel" ? { passive: false } : undefined);
    el.removeAttribute(attr);
    return true;
  }

  // an element is "the same" when it comes from the same spot in the template and the same place in its list
  var ids = new WeakMap(), nextId = 0;
  function keyOf(node, at) {
    if (!ids.has(node)) ids.set(node, ++nextId);
    return ids.get(node) + at;
  }

  function patch(from, to) {
    var i, kept = new Map(), node = from.firstChild;
    for (; node; node = node.nextSibling) kept.set(node._key, node);
    var want = Array.prototype.slice.call(to.childNodes), used = new Set();
    want.forEach(function (n) { if (kept.has(n._key)) used.add(n._key); });
    Array.prototype.slice.call(from.childNodes).forEach(function (n) { if (!used.has(n._key)) n.remove(); });
    var spot = from.firstChild;
    for (i = 0; i < want.length; i++) {
      var next = want[i], old = kept.get(next._key);
      if (!old) { from.insertBefore(next, spot); continue; }
      if (old === spot) spot = spot.nextSibling; else from.insertBefore(old, spot);
      if (old.nodeType === 3) { if (old.data !== next.data) old.data = next.data; continue; }
      patchAttrs(old, next);
      patch(old, next);
      if (next._value != null && old.value !== next._value) old.value = next._value;
      old._value = next._value;
    }
  }

  function patchAttrs(old, next) {
    var i, a;
    for (i = 0; i < next.attributes.length; i++) {
      a = next.attributes[i];
      if (old.getAttribute(a.name) !== a.value) old.setAttribute(a.name, a.value);
    }
    for (i = old.attributes.length - 1; i >= 0; i--) {
      if (!next.hasAttribute(old.attributes[i].name)) old.removeAttribute(old.attributes[i].name);
    }
    if (next._on) old._on = next._on;
  }

  function renderInto(parent, node, scope, at) {
    at = at || "";
    if (node.nodeType === 8) return;
    if (node.nodeType === 3) {
      var text = node.textContent.indexOf("{{") >= 0 ? fill(node.textContent, scope) : node.textContent;
      if (text) {
        var t = document.createTextNode(text);
        t._key = keyOf(node, at);
        parent.appendChild(t);
      }
      return;
    }
    if (node.nodeType !== 1) return;

    var tag = node.localName;
    if (tag === "sc-if") {
      var condPath = purePath(node.getAttribute("value"));
      if (condPath && lookup(scope, condPath)) {
        var kids = node.childNodes;
        for (var i = 0; i < kids.length; i++) renderInto(parent, kids[i], scope, at);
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
        for (var k = 0; k < inner.length; k++) renderInto(parent, inner[k], child, at + ":" + j);
      }
      return;
    }

    var svg = node.namespaceURI === SVG;
    var el = svg ? document.createElementNS(SVG, tag) : document.createElement(tag);
    el._key = keyOf(node, at);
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
    if (deferredValue != null) { el.value = deferredValue; el._value = el.value; }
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
    patch(this._root, frag);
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
