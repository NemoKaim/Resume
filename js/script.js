function updateLanguage() {
    const lang = location.hash === '#en' ? 'en' : 'ru';
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-lang-content]').forEach(el => { el.hidden = el.dataset.langContent !== lang; });
    document.querySelectorAll('.lang-btn').forEach(el => {
        const active = el.dataset.lang === lang;
        el.classList.toggle('active', active);
        if (active) el.setAttribute('aria-current', 'true'); else el.removeAttribute('aria-current');
    });
    const names = lang === 'ru' ? {resume:'Резюме',portfolio:'Портфолио'} : {resume:'Resume',portfolio:'Portfolio'};
    document.querySelectorAll('[data-nav]').forEach(el => {
        const key = el.dataset.nav;
        el.textContent = names[key];
        el.href = (key === 'resume' ? 'index.html' : 'portfolio.html') + '#' + lang;
    });
    const heading = document.querySelector(`header [data-lang-content="${lang}"] h1`);
    if (heading?.dataset.pageTitle) document.title = heading.dataset.pageTitle;
}
window.addEventListener('hashchange', updateLanguage);
updateLanguage();
document.querySelectorAll('[data-print]').forEach(el => el.addEventListener('click', () => window.print()));
