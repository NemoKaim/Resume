const projectMedia = {
  "three-a": [],
  "gear-engine": [],
  "personanet": [],
  "lobotomy": [],
  "100-dogs": []
};
document.querySelectorAll('[data-media]').forEach(container => {
    const lang = container.closest('[data-lang-content]').dataset.langContent;
    for (const item of projectMedia[container.dataset.media] || []) {
        if (!item.src || !['image','video'].includes(item.type)) continue;
        const el = document.createElement(item.type === 'image' ? 'img' : 'video');
        if (item.type === 'image') { el.alt = item.alt?.[lang] || ''; el.loading = 'lazy'; el.decoding = 'async'; }
        else { el.controls = true; el.preload = 'none'; el.playsInline = true; }
        el.addEventListener('error', () => { el.remove(); container.hidden = !container.childElementCount; });
        el.src = item.src; container.appendChild(el);
    }
    container.hidden = !container.childElementCount;
});
