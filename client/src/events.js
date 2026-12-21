// What's on: the island's calendar (Tideline's, as ontology.monster reads it twice a day), from today, soonest first.
// Every event is listed, grouped by day in the island's time; one whose venue is a place on the map can be flown to.

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const safe = (u) => (typeof u === 'string' && /^https?:\/\/[^\s"'<>]+$/.test(u) ? u : '#');
const TZ = { timeZone: 'America/Vancouver' };
const dayOf = (t) => t.toLocaleDateString('en-CA', { ...TZ, weekday: 'long', month: 'long', day: 'numeric' });
const hourOf = (t) => t.toLocaleTimeString('en-CA', { ...TZ, hour: 'numeric', minute: '2-digit' }).replace(':00', '').replace(/\.m\.$/, 'm');

export function createEvents({ el, linkEl, onShow = () => {} }) {
  const body = el.querySelector('.events-body');
  const open = () => el.classList.remove('hidden');
  const close = () => el.classList.add('hidden');
  linkEl.addEventListener('click', open);
  el.querySelector('.close').addEventListener('click', close);
  el.addEventListener('click', (e) => { if (e.target === el) close(); });
  window.addEventListener('keydown', (e) => { if (e.key === 'Escape') close(); });
  body.addEventListener('click', (e) => { const b = e.target.closest('[data-event]'); if (b) { close(); onShow(`media:${b.dataset.event}`); } });

  function set(list) {
    // an event is still on the list until it ends (or, with no end given, until three hours after it starts)
    const now = Date.now();
    const coming = list.filter((x) => x.published && (Date.parse(x.ends ?? '') || Date.parse(x.published) + 3 * 3600e3) > now);
    linkEl.hidden = !coming.length;
    linkEl.textContent = `what's on · ${coming.length}`;
    const days = new Map();
    for (const x of coming) { const d = dayOf(new Date(x.published)); if (!days.has(d)) days.set(d, []); days.get(d).push(x); }
    body.innerHTML = `
      <p class="about-lede">${coming.length} events from the island's calendar, as posted on <a href="https://www.cortesisland.com" target="_blank" rel="noopener">Tideline</a>. Times are the island's.</p>
      ${[...days].map(([d, xs]) => `
        <h3>${esc(d)}</h3>
        <ul class="issue-facts">${xs.map((x) => `
          <li><span class="when">${esc(hourOf(new Date(x.published)))}</span>
            <a href="${safe(x.url)}" target="_blank" rel="noopener">${esc(x.title)}</a>
            ${x.place ? `<span class="when">${esc(x.place)}</span>` : ''}
            ${x.lat != null ? `<button data-event="${esc(x.id)}" title="show on the island">◍</button>` : ''}</li>`).join('')}
        </ul>`).join('')}`;
  }
  return { set, open, close };
}
