/*=============================================
   CSP Exam Prep — Diagram popup engine (pilot)
   Click [data-diagram] → modal with an inline SVG schematic.
   No storage changes; does not write to progress.
   =============================================*/
(function() {
  'use strict';

  var modal = null;
  var lastFocus = null;

  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  function ensureModal() {
    if (modal) return modal;
    modal = document.createElement('div');
    modal.id = 'csp-dg-modal';
    modal.className = 'dg-modal';
    modal.hidden = true;
    modal.innerHTML =
      '<div class="dg-modal-backdrop" data-dg-close></div>' +
      '<div class="dg-modal-panel" role="dialog" aria-modal="true" aria-labelledby="dg-modal-title">' +
      '  <button type="button" class="dg-close" data-dg-close aria-label="关闭 / Close">✕</button>' +
      '  <div class="dg-modal-head">' +
      '    <span class="dg-level"></span>' +
      '    <h2 id="dg-modal-title"><span class="dg-title-zh"></span><span class="dg-title-sep"> · </span><span class="dg-title-en"></span></h2>' +
      '  </div>' +
      '  <div class="dg-figure"></div>' +
      '  <ul class="dg-legend" hidden></ul>' +
      '  <p class="dg-desc-zh"></p>' +
      '  <p class="dg-desc-en"></p>' +
      '  <p class="dg-note">示意图仅供理解，非工程制图。Schematic for study only — not an engineering drawing.</p>' +
      '</div>';
    document.body.appendChild(modal);

    modal.addEventListener('click', function(e) {
      if (e.target.closest('[data-dg-close]')) {
        e.preventDefault();
        close();
      }
    });

    document.addEventListener('keydown', function(e) {
      if (!modal || modal.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); close(); return; }
      if (e.key === 'Tab') {
        var focusables = modal.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    return modal;
  }

  function open(id, trigger) {
    var d = window.CSP_DIAGRAMS && window.CSP_DIAGRAMS[id];
    if (!d) return;
    ensureModal();
    modal.querySelector('.dg-level').textContent = d.level || '';
    modal.querySelector('.dg-title-zh').textContent = d.titleZh || '';
    modal.querySelector('.dg-title-en').textContent = d.titleEn || '';
    modal.querySelector('.dg-figure').innerHTML = d.svg || '';
    var legend = modal.querySelector('.dg-legend');
    legend.innerHTML = '';
    if (d.labels && d.labels.length) {
      d.labels.forEach(function(l) {
        var li = document.createElement('li');
        var badge = document.createElement('span');
        badge.className = 'dg-legend-n';
        badge.textContent = l.n;
        var txt = document.createElement('span');
        txt.className = 'dg-legend-txt';
        var zh = document.createElement('strong');
        zh.textContent = l.zh;
        var en = document.createElement('span');
        en.className = 'dg-legend-en';
        en.textContent = l.en;
        var note = document.createElement('span');
        note.className = 'dg-legend-note';
        note.textContent = l.note || '';
        txt.appendChild(zh);
        txt.appendChild(en);
        txt.appendChild(note);
        li.appendChild(badge);
        li.appendChild(txt);
        legend.appendChild(li);
      });
      legend.hidden = false;
    } else {
      legend.hidden = true;
    }
    modal.querySelector('.dg-desc-zh').textContent = d.descZh || '';
    modal.querySelector('.dg-desc-en').textContent = d.descEn || '';
    lastFocus = trigger || document.activeElement;
    modal.hidden = false;
    document.body.classList.add('dg-open');
    setTimeout(function() {
      var btn = modal.querySelector('.dg-close');
      if (btn) btn.focus();
    }, 20);
  }

  function close() {
    if (!modal || modal.hidden) return;
    modal.hidden = true;
    document.body.classList.remove('dg-open');
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus(); } catch (e) {}
    }
  }

  document.addEventListener('click', function(e) {
    var t = e.target.closest && e.target.closest('[data-diagram]');
    if (!t) return;
    e.preventDefault();
    e.stopPropagation();
    open(t.getAttribute('data-diagram'), t);
  });

  document.addEventListener('keydown', function(e) {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    var t = e.target;
    if (t && t.matches && t.matches('[data-diagram]') && t.tagName !== 'BUTTON') {
      e.preventDefault();
      open(t.getAttribute('data-diagram'), t);
    }
  });

  window.CSPDiagram = { open: open, close: close };
})();
