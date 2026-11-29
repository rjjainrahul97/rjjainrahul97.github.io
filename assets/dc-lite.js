/* dc-lite: renders the interactive sections of this site.
   Each <template data-dc> holds markup with {{ holes }}, <sc-for> and <sc-if>.
   A page script defines `Component` with renderVals(); setState re-renders. */
(function () {
  'use strict';
  var HOLE = /\{\{\s*([^}]+?)\s*\}\}/g;
  var WHOLE = /^\{\{\s*([^}]+?)\s*\}\}$/;

  function lookup(scope, path) {
    path = path.trim();
    if (path === 'true') return true;
    if (path === 'false') return false;
    if (/^-?\d+(\.\d+)?$/.test(path)) return Number(path);
    var parts = path.split('.');
    var v = scope;
    for (var i = 0; i < parts.length; i++) {
      if (v == null) return undefined;
      v = v[parts[i]];
    }
    return v;
  }

  function interp(str, scope) {
    return str.replace(HOLE, function (_, p) {
      var v = lookup(scope, p);
      return v == null ? '' : String(v);
    });
  }

  function renderChildren(src, out, scope) {
    for (var c = src.firstChild; c; c = c.nextSibling) renderNode(c, out, scope);
  }

  function renderNode(node, out, scope) {
    if (node.nodeType === 3) {
      out.appendChild(document.createTextNode(interp(node.nodeValue, scope)));
      return;
    }
    if (node.nodeType !== 1) return;
    var tag = node.localName;
    if (tag === 'sc-for') {
      var list = lookup(scope, (node.getAttribute('list') || '').replace(/[{}]/g, '')) || [];
      var as = node.getAttribute('as') || 'item';
      list.forEach(function (item, i) {
        var s = Object.create(scope);
        s[as] = item;
        s.$index = i;
        renderChildren(node, out, s);
      });
      return;
    }
    if (tag === 'sc-if') {
      if (lookup(scope, (node.getAttribute('value') || '').replace(/[{}]/g, ''))) renderChildren(node, out, scope);
      return;
    }
    var el = node.cloneNode(false);
    Array.prototype.slice.call(node.attributes).forEach(function (a) {
      var name = a.name;
      if (name.indexOf('hint-') === 0) { el.removeAttribute(name); return; }
      var m = a.value.match(WHOLE);
      if (name.slice(0, 2) === 'on') {
        el.removeAttribute(name);
        if (m) {
          var fn = lookup(scope, m[1]);
          if (typeof fn === 'function') el.addEventListener(name.slice(2).toLowerCase(), fn);
        }
        return;
      }
      if (a.value.indexOf('{{') >= 0) el.setAttribute(name, interp(a.value, scope));
    });
    renderChildren(node, el, scope);
    out.appendChild(el);
  }

  function mount(Component) {
    var templates = Array.prototype.slice.call(document.querySelectorAll('template[data-dc]'));
    if (!templates.length) return;
    var comp = new Component({});
    comp.state = comp.state || {};
    var slots = templates.map(function (t) {
      var slot = document.createElement('div');
      slot.className = 'dc-slot';
      t.parentNode.insertBefore(slot, t);
      var fallback = t.parentNode.querySelector('[data-dc-fallback="' + t.getAttribute('data-dc') + '"]');
      if (fallback) fallback.remove();
      return { t: t, slot: slot };
    });
    function render() {
      var vals = comp.renderVals();
      slots.forEach(function (s) {
        var frag = document.createDocumentFragment();
        renderChildren(s.t.content, frag, vals);
        s.slot.replaceChildren(frag);
      });
    }
    comp.setState = function (patch) {
      Object.assign(comp.state, patch);
      render();
    };
    render();
  }

  window.DCLogic = function DCLogic(props) { this.props = props || {}; };
  window.dcMount = mount;
})();
