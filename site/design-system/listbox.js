/* =========================================================================
   v-listbox: a native <select> dressed as a custom listbox.

   The <select> stays in the page, hidden, so forms, `name`, `required` and
   v-model keep working exactly as before. In front of it sits a button and
   a listbox that follow the WAI-ARIA collapsible listbox pattern:

     button     Enter, Space, ArrowDown or ArrowUp open the list
     list       ArrowUp, ArrowDown, Home, End move; a letter jumps to the
                next option that starts with it; Enter or Space picks;
                Escape closes and returns focus; Tab closes and moves on

   Picking writes the value on the <select> and fires `input` and `change`
   on it, which is what v-model listens for. A value written from code, by
   v-model or a reset, is mirrored back on the button, and options added or
   removed later (a v-for) are picked up too.

     <select class="v-select" v-listbox v-model="sort">...</select>
     <script src="voodoo.full.min.js" defer></script>
     <script src="design-system/listbox.js" defer></script>

   With Voodoo.js on the page it registers as the directive `v-listbox`. On a
   page without the library it enhances every `select[v-listbox]` on its own.
   ========================================================================= */
(function () {
  'use strict';

  var uid = 0;
  var proto = window.HTMLSelectElement && HTMLSelectElement.prototype;
  var valueDesc = proto && Object.getOwnPropertyDescriptor(proto, 'value');
  var indexDesc = proto && Object.getOwnPropertyDescriptor(proto, 'selectedIndex');

  function enhance(select) {
    if (!select || select.__listbox || select.tagName !== 'SELECT' || select.multiple) return;
    var id = 'vlb-' + ++uid;
    var wrap = document.createElement('div');
    wrap.className = 'v-listbox';
    var button = document.createElement('button');
    button.type = 'button';
    // The select's own classes (v-select, kb-select...) give the button its look.
    button.className = ('v-listbox-button ' + select.className).trim();
    button.setAttribute('aria-haspopup', 'listbox');
    button.setAttribute('aria-expanded', 'false');
    button.id = id + '-button';
    var label = document.createElement('span');
    label.className = 'v-listbox-value';
    var chevron = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    chevron.setAttribute('viewBox', '0 0 24 24');
    chevron.setAttribute('aria-hidden', 'true');
    chevron.setAttribute('class', 'v-listbox-chevron');
    chevron.innerHTML = '<path d="m6 9 6 6 6-6"/>';
    button.appendChild(label);
    button.appendChild(chevron);
    var list = document.createElement('ul');
    list.className = 'v-listbox-list';
    list.setAttribute('role', 'listbox');
    list.tabIndex = -1;
    list.id = id + '-list';
    list.hidden = true;
    button.setAttribute('aria-controls', list.id);

    // The accessible name moves from the select to the button and the list.
    var name = select.getAttribute('aria-label');
    var labelEl = select.id && document.querySelector('label[for="' + select.id + '"]');
    if (labelEl) {
      if (!labelEl.id) labelEl.id = id + '-label';
      button.setAttribute('aria-labelledby', labelEl.id + ' ' + button.id);
      list.setAttribute('aria-labelledby', labelEl.id);
      // A click on the label used to focus the select; now it focuses the button.
      labelEl.addEventListener('click', function (event) {
        event.preventDefault();
        button.focus();
      });
    } else if (name) {
      button.setAttribute('aria-label', name);
      list.setAttribute('aria-label', name);
    }
    if (select.style.cssText) wrap.style.cssText = select.style.cssText;

    select.parentNode.insertBefore(wrap, select);
    wrap.appendChild(select);
    wrap.appendChild(button);
    wrap.appendChild(list);
    select.classList.add('v-listbox-native');
    select.tabIndex = -1;
    select.setAttribute('aria-hidden', 'true');

    var items = [];
    var active = 0;

    function build() {
      list.textContent = '';
      items = Array.prototype.map.call(select.options, function (option, i) {
        var li = document.createElement('li');
        li.setAttribute('role', 'option');
        li.id = id + '-opt-' + i;
        li.textContent = option.textContent;
        if (option.disabled) li.setAttribute('aria-disabled', 'true');
        li.addEventListener('click', function () {
          if (!option.disabled) pick(i);
        });
        li.addEventListener('mousemove', function () {
          if (active !== i) highlight(i);
        });
        list.appendChild(li);
        return li;
      });
      sync();
    }

    function sync() {
      var index = indexDesc ? indexDesc.get.call(select) : select.selectedIndex;
      var option = select.options[index];
      label.textContent = option ? option.textContent : '';
      items.forEach(function (li, i) {
        li.setAttribute('aria-selected', i === index ? 'true' : 'false');
      });
      button.disabled = select.disabled;
      button.setAttribute('aria-invalid', select.getAttribute('aria-invalid') || 'false');
    }

    function highlight(i) {
      if (!items.length) return;
      active = (i + items.length) % items.length;
      items.forEach(function (li, j) {
        li.classList.toggle('is-active', j === active);
      });
      list.setAttribute('aria-activedescendant', items[active].id);
      items[active].scrollIntoView({ block: 'nearest' });
    }

    function step(from, by) {
      for (var n = 1; n <= items.length; n++) {
        var i = (from + by * n + items.length * n) % items.length;
        if (!select.options[i].disabled) return i;
      }
      return from;
    }

    function open() {
      if (select.disabled) return;
      list.hidden = false;
      wrap.classList.add('is-open');
      button.setAttribute('aria-expanded', 'true');
      highlight(Math.max(0, select.selectedIndex));
      list.focus();
    }

    function close(refocus) {
      if (list.hidden) return;
      list.hidden = true;
      wrap.classList.remove('is-open');
      button.setAttribute('aria-expanded', 'false');
      if (refocus) button.focus();
    }

    function pick(i) {
      var changed = select.selectedIndex !== i;
      select.selectedIndex = i;
      close(true);
      if (!changed) return;
      select.dispatchEvent(new Event('input', { bubbles: true }));
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }

    button.addEventListener('click', function () {
      if (list.hidden) open();
      else close(true);
    });
    button.addEventListener('keydown', function (event) {
      if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
        event.preventDefault();
        open();
      }
    });
    list.addEventListener('keydown', function (event) {
      var key = event.key;
      if (key === 'ArrowDown') highlight(step(active, 1));
      else if (key === 'ArrowUp') highlight(step(active, -1));
      else if (key === 'Home') highlight(step(-1 + items.length, 1));
      else if (key === 'End') highlight(step(0, -1));
      else if (key === 'Enter' || key === ' ') pick(active);
      else if (key === 'Escape') close(true);
      else if (key === 'Tab') return close(false);
      else if (key.length === 1 && /\S/.test(key)) {
        var letter = key.toLowerCase();
        for (var n = 1; n <= items.length; n++) {
          var i = (active + n) % items.length;
          if (!select.options[i].disabled && items[i].textContent.trim().toLowerCase().charAt(0) === letter) {
            highlight(i);
            break;
          }
        }
      } else return;
      event.preventDefault();
      event.stopPropagation();
    });
    list.addEventListener('focusout', function (event) {
      if (!wrap.contains(event.relatedTarget)) close(false);
    });
    document.addEventListener('pointerdown', function (event) {
      if (!wrap.contains(event.target)) close(false);
    });

    // A value written from code goes through the property setters, which no
    // event reports, so this select gets its own setters that sync after.
    if (valueDesc && indexDesc) {
      Object.defineProperty(select, 'value', {
        configurable: true,
        get: function () { return valueDesc.get.call(select); },
        set: function (v) { valueDesc.set.call(select, v); sync(); }
      });
      Object.defineProperty(select, 'selectedIndex', {
        configurable: true,
        get: function () { return indexDesc.get.call(select); },
        set: function (v) { indexDesc.set.call(select, v); sync(); }
      });
    }
    select.addEventListener('change', sync);
    new MutationObserver(function (records) {
      var rebuild = records.some(function (r) { return r.type === 'childList' || r.target !== select; });
      if (rebuild) build();
      else sync();
    }).observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'aria-invalid', 'selected'] });
    select.form && select.form.addEventListener('reset', function () { setTimeout(sync, 0); });

    select.__listbox = { open: open, close: close, sync: sync };
    build();
  }

  window.VoodooListbox = { enhance: enhance };

  if (window.V && typeof window.V.directive === 'function') {
    window.V.directive('listbox', {
      mounted: function (el) { enhance(el); },
      updated: function (el) { if (el.__listbox) el.__listbox.sync(); }
    });
  } else {
    var run = function () {
      Array.prototype.forEach.call(document.querySelectorAll('select[v-listbox]'), enhance);
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', run);
    else run();
  }
})();
