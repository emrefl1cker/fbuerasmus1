/* SSS SAYFASI: kategori çipleri + arama + açılır soru listesi (TR/EN).
   Veri: data/sss.js — yeni soru eklemek için sadece o dosya düzenlenir. */
(function () {
    'use strict';
    const LANG = /^en/i.test(document.documentElement.lang) ? 'en' : 'tr';
    const T = {
        tr: { search: 'Sorularda ara', ph: 'Örn. transkript, hibe, staj…', none: 'Aramanızla eşleşen soru bulunamadı. Sorunuzu Uluslararası Ofis\'e iletebilirsiniz.', count: n => n + ' soru bulundu', cats: 'Kategoriler' },
        en: { search: 'Search the questions', ph: 'E.g. transcript, grant, traineeship…', none: 'No question matches your search. You can send your question to the International Office.', count: n => n + ' question(s) found', cats: 'Categories' }
    }[LANG];
    const DATA = window.FBU_SSS || [];
    const root = document.getElementById('faqRoot');
    if (!root) return;

    const plain = html => { const d = document.createElement('div'); d.innerHTML = html; return d.textContent || ''; };
    const norm = s => s.toLocaleLowerCase(LANG === 'tr' ? 'tr-TR' : 'en').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ı/g, 'i');

    // Çipler
    const chips = DATA.map(c => `<a href="#sss-${c.id}">${c.title[LANG]}</a>`).join('');
    // Arama
    const searchHTML = `<div class="faq-search"><label for="faqSearch">${T.search}</label><input id="faqSearch" type="search" placeholder="${T.ph}" autocomplete="off"><p id="faqStatus" class="faq-status" role="status" aria-live="polite"></p></div>`;
    // Kategoriler
    const sections = DATA.map(c => `
        <section class="faq-cat" id="sss-${c.id}" aria-labelledby="sss-${c.id}-h">
            <h2 id="sss-${c.id}-h">${c.title[LANG]}</h2>
            ${c.items.map(it => `<details class="faq-item" data-text="${norm(it.q[LANG] + ' ' + plain(it.a[LANG])).replace(/"/g, '')}">
                <summary>${it.q[LANG]}</summary>
                <div class="faq-answer">${it.a[LANG]}</div>
            </details>`).join('')}
        </section>`).join('');

    root.innerHTML = `<nav class="quick-nav" aria-label="${T.cats}">${chips}</nav>${searchHTML}${sections}<p id="faqNone" class="info-box placeholder" hidden>${T.none}</p>`;

    const input = document.getElementById('faqSearch');
    const status = document.getElementById('faqStatus');
    const none = document.getElementById('faqNone');
    input.addEventListener('input', () => {
        const q = norm(input.value.trim());
        let total = 0;
        root.querySelectorAll('.faq-cat').forEach(cat => {
            let vis = 0;
            cat.querySelectorAll('.faq-item').forEach(d => {
                const hit = !q || d.dataset.text.includes(q);
                d.hidden = !hit;
                if (hit) { vis++; d.open = !!q; } else d.open = false;
            });
            cat.hidden = vis === 0;
            total += vis;
        });
        none.hidden = total !== 0;
        status.textContent = q ? T.count(total) : '';
    });

})();
