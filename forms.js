/* FORMLAR: data/forms.js içindeki kayıtları kartlara dönüştürür (TR/EN). */
(function () {
    'use strict';
    var root = document.getElementById('formsRoot'); if (!root) return;
    var EN = /^en/i.test(document.documentElement.lang), L = EN ? 'en' : 'tr', BASE = (EN ? '../' : '') + 'assets/forms/';
    var T = EN ? { soon: 'File coming soon', get: 'Download', kinds: {docx: 'Word', doc: 'Word', pdf: 'PDF', xlsx: 'Excel', xls: 'Excel'} }
               : { soon: 'Dosya yakında eklenecek', get: 'İndir', kinds: {docx: 'Word', doc: 'Word', pdf: 'PDF', xlsx: 'Excel', xls: 'Excel'} };
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); };
    root.innerHTML = (window.FBU_FORMS || []).map(function (f) {
        var file = (f.file || '').trim(), ext = file.split('.').pop().toLowerCase();
        var action = file && !/[\/\\]|\.\./.test(file)
            ? '<a class="form-btn" href="' + BASE + encodeURIComponent(file) + '" download>↓ ' + T.get + ' (' + (T.kinds[ext] || ext.toUpperCase()) + ')</a>'
            : '<span class="form-btn form-btn--soon">' + T.soon + '</span>';
        return '<article class="form-card"><div class="form-card__meta"><code>' + esc(f.code) + '</code><span>' + esc(f.when[L]) + '</span></div>' +
               '<h3>' + esc(f.title[L]) + '</h3><p>' + esc(f.desc[L]) + '</p>' + action + '</article>';
    }).join('');
})();
