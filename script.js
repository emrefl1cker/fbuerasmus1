/* ORTAK SAYFA DAVRANIŞLARI: mobil menü, açılır menüler (klavye + dokunmatik), "içeriğe geç" hedefi */
document.addEventListener("DOMContentLoaded", () => {
    const menuToggle = document.getElementById('menuToggle');
    const navList = document.getElementById('navList');

    /* --- Mobil menü --- */
    function setMobileMenu(open) {
        navList.classList.toggle('open', open);
        menuToggle.setAttribute('aria-expanded', String(open));
        menuToggle.textContent = open ? '✕' : '☰';
    }
    if (menuToggle && navList) {
        menuToggle.addEventListener('click', () => setMobileMenu(!navList.classList.contains('open')));
    }

    /* --- Açılır menüler --- */
    const dropdowns = Array.from(document.querySelectorAll('.nav-item.has-dropdown'));
    const isOpen = li => li.classList.contains('open') || li.matches(':hover') || !!li.querySelector('.dropdown-item:focus-visible');
    const sync = li => li.querySelector('button').setAttribute('aria-expanded', String(isOpen(li)));
    const close = (li, returnFocus) => {
        li.classList.remove('open');
        if (returnFocus) li.querySelector('button').focus();
        sync(li);
    };

    dropdowns.forEach(li => {
        const btn = li.querySelector('button');
        const items = () => Array.from(li.querySelectorAll('.dropdown-item'));

        btn.addEventListener('click', () => {
            const willOpen = !li.classList.contains('open');
            dropdowns.forEach(o => { if (o !== li) close(o); });
            li.classList.toggle('open', willOpen);
            sync(li);
        });
        btn.addEventListener('keydown', e => {
            if (e.key === 'ArrowDown') {
                e.preventDefault(); e.stopPropagation();
                li.classList.add('open'); sync(li);
                const first = items()[0]; if (first) first.focus();
            }
        });
        li.addEventListener('keydown', e => {
            if (e.key === 'Escape') { close(li, true); return; }
            const list = items(), i = list.indexOf(document.activeElement);
            if (i === -1) return;
            if (e.key === 'ArrowDown') { e.preventDefault(); list[(i + 1) % list.length].focus(); }
            if (e.key === 'ArrowUp')   { e.preventDefault(); (i === 0 ? btn : list[i - 1]).focus(); }
        });
        ['mouseenter', 'mouseleave', 'focusin', 'focusout'].forEach(ev =>
            li.addEventListener(ev, e => {
                if (ev === 'mouseleave') li.classList.remove('open');
                if (ev === 'focusout' && !li.contains(e.relatedTarget)) li.classList.remove('open');
                setTimeout(() => sync(li), 0);
            }));
    });

    /* Menünün dışına tıklanınca / Esc ile kapat */
    document.addEventListener('click', e => {
        dropdowns.forEach(li => { if (!li.contains(e.target)) close(li); });
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && navList && navList.classList.contains('open') && !dropdowns.some(li => li.contains(document.activeElement))) {
            setMobileMenu(false);
            menuToggle.focus();
        }
    });

    /* --- "İçeriğe geç" bağlantısının hedefi --- */
    if (!document.getElementById('main-content')) {
        const main = document.querySelector('main, .page-content, .layout-wrapper, .announcements-section');
        if (main) { main.id = 'main-content'; main.setAttribute('tabindex', '-1'); }
    }
});
