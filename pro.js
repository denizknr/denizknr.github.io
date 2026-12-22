// Navigasyon "Araçlar" açılır menüsü: tıklama ve klavye (Esc) desteği.
(function () {
    const dropdown = document.querySelector('.nav-dropdown');
    if (!dropdown) return;
    const toggle = dropdown.querySelector('.nav-dropdown-toggle');
    const setOpen = open => {
        dropdown.classList.toggle('open', open);
        toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', event => {
        event.stopPropagation();
        setOpen(!dropdown.classList.contains('open'));
    });
    document.addEventListener('click', event => {
        if (!dropdown.contains(event.target)) setOpen(false);
    });
    dropdown.addEventListener('keydown', event => {
        if (event.key === 'Escape') { setOpen(false); toggle.focus(); }
    });
    dropdown.querySelectorAll('.nav-link').forEach(link => link.addEventListener('click', () => setOpen(false)));
})();
