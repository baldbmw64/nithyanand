/* ==========================================================
   Nithyanand – Cookie-/Einwilligungs-Banner (ohne Fremdanbieter)
   - Notwendig: immer aktiv (Speicherung der Auswahl, gemerkte Gerichte)
   - Externe Dienste: OpenTable-Reservierung (lädt erst nach Einwilligung)
   Auswahl liegt im localStorage unter "ny_consent" (12 Monate gültig).
   Öffnen der Einstellungen: Link mit [data-consent-open] oder NYConsent.open()
   ========================================================== */
(() => {
  const KEY = 'ny_consent', VERSION = 1, MAX_AGE = 365 * 864e5;
  const en = document.documentElement.lang === 'en';
  const SERVICES = [
    { id: 'opentable', name: 'OpenTable',
      de: 'Online-Tischreservierung. Beim Laden des Reservierungsfensters werden Daten (u. a. IP-Adresse) an OpenTable übertragen und dort Cookies gesetzt; eine Übermittlung in die USA ist möglich.',
      en: 'Online table booking. When the booking window loads, data (incl. your IP address) is sent to OpenTable and cookies are set there; data may be transferred to the USA.' },
  ];
  const T = en ? {
    title: 'Your privacy', text: 'We only use technically necessary storage. With your consent we also load the OpenTable booking window. You can change your choice at any time via “Cookie settings” at the bottom of every page.',
    all: 'Accept all', none: 'Necessary only', settings: 'Settings', save: 'Save selection', privacy: 'Privacy policy', imprint: 'Legal notice',
    nec: 'Necessary', necText: 'Saves your cookie choice and the dishes you bookmark on the menu. Stays on your device.', always: 'Always on',
    ext: 'External services', footer: 'Cookie settings', close: 'Close',
  } : {
    title: 'Ihre Privatsphäre', text: 'Wir verwenden nur technisch notwendige Speicherungen. Mit Ihrer Einwilligung laden wir zusätzlich das Reservierungsfenster von OpenTable. Ihre Auswahl können Sie jederzeit unten auf jeder Seite unter „Cookie-Einstellungen“ ändern.',
    all: 'Alle akzeptieren', none: 'Nur notwendige', settings: 'Einstellungen', save: 'Auswahl speichern', privacy: 'Datenschutzerklärung', imprint: 'Impressum',
    nec: 'Notwendig', necText: 'Speichert Ihre Cookie-Auswahl und die auf der Speisekarte gemerkten Gerichte. Bleibt auf Ihrem Gerät.', always: 'Immer aktiv',
    ext: 'Externe Dienste', footer: 'Cookie-Einstellungen', close: 'Schließen',
  };

  const read = () => {
    try {
      const c = JSON.parse(localStorage.getItem(KEY));
      if (c && c.v === VERSION && Date.now() - c.t < MAX_AGE) return c;
    } catch (e) {}
    return null;
  };
  let state = read();
  const listeners = [];
  const save = (svc) => {
    state = { v: VERSION, t: Date.now(), s: svc };
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
    listeners.forEach(fn => { try { fn(state.s); } catch (e) {} });
  };
  const all = (on) => Object.fromEntries(SERVICES.map(s => [s.id, on]));

  const css = `
  .ckb{position:fixed;left:16px;right:16px;bottom:16px;z-index:9000;max-width:760px;margin:0 auto;background:#f4e9d0;color:#231811;box-shadow:0 24px 70px rgba(0,0,0,.45);font-family:Jost,system-ui,sans-serif;border-top:4px solid #a3261c;display:none}
  .ckb.open{display:block}
  .ckb-in{padding:24px 26px 22px;max-height:calc(100vh - 32px);max-height:calc(100dvh - 32px);overflow:auto}
  .ckb h2{font-family:"Cormorant Garamond",serif;font-weight:600;font-size:28px;line-height:1.05;margin:0 0 8px}
  .ckb p{font-size:15px;line-height:1.6;margin:0;color:#4a3828}
  .ckb .ckb-links{margin-top:8px;font-size:13px}
  .ckb a{color:#a3261c;text-decoration:underline;text-underline-offset:3px}
  .ckb-btns{display:flex;flex-wrap:wrap;gap:10px;margin-top:18px;align-items:center}
  .ckb-btn{flex:1 1 180px;padding:14px 18px;border:2px solid #a3261c;background:#a3261c;color:#f4e9d0;font:500 13px/1 Jost,system-ui,sans-serif;letter-spacing:.16em;text-transform:uppercase;cursor:pointer}
  .ckb-btn:hover{background:#7e1c14;border-color:#7e1c14}
  .ckb-set{flex:0 0 auto;background:none;border:0;padding:10px 4px;color:#231811;font:500 13px/1 Jost,system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;text-decoration:underline;text-underline-offset:4px;cursor:pointer}
  .ckb-x{position:absolute;right:8px;top:6px;width:40px;height:40px;background:none;border:0;font-size:18px;color:#231811;cursor:pointer;display:none}
  .ckb.has-choice .ckb-x{display:block}
  .ckb-panel{display:none;margin-top:18px;border-top:1px solid rgba(35,24,17,.18)}
  .ckb.det .ckb-panel{display:block}
  .ckb-row{display:flex;gap:16px;justify-content:space-between;align-items:flex-start;padding:14px 0;border-bottom:1px solid rgba(35,24,17,.12)}
  .ckb-row b{display:block;font-size:15px;margin-bottom:3px}
  .ckb-row small{display:block;font-size:13px;line-height:1.5;color:#5a4634}
  .ckb-row .grp{font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a3261c;margin:14px 0 0}
  .ckb-sw{position:relative;flex:0 0 46px;width:46px;height:26px;margin-top:2px}
  .ckb-sw input{position:absolute;inset:0;opacity:0;margin:0;cursor:pointer;z-index:1}
  .ckb-sw span{position:absolute;inset:0;border-radius:13px;background:#c9b896;transition:background .2s}
  .ckb-sw span:after{content:"";position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:transform .2s}
  .ckb-sw input:checked+span{background:#a3261c}
  .ckb-sw input:checked+span:after{transform:translateX(20px)}
  .ckb-sw input:disabled+span{opacity:.55}
  .ckb-sw input:focus-visible+span{outline:2px solid #231811;outline-offset:2px}
  .ckb-always{font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:#7a6047;white-space:nowrap;margin-top:4px}
  @media (max-width:560px){.ckb{left:0;right:0;bottom:0}.ckb-in{padding:22px 18px 18px}.ckb h2{font-size:25px}.ckb-btn{flex-basis:100%}}`;
  const st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  const box = document.createElement('section');
  box.className = 'ckb'; box.setAttribute('role', 'dialog'); box.setAttribute('aria-modal', 'false'); box.setAttribute('aria-labelledby', 'ckbT');
  box.innerHTML = `<div class="ckb-in">
    <button type="button" class="ckb-x" aria-label="${T.close}">✕</button>
    <h2 id="ckbT">${T.title}</h2>
    <p>${T.text}</p>
    <p class="ckb-links"><a href="datenschutz.html">${T.privacy}</a> · <a href="impressum.html">${T.imprint}</a></p>
    <div class="ckb-panel">
      <div class="ckb-row"><div><b>${T.nec}</b><small>${T.necText}</small></div><span class="ckb-always">${T.always}</span></div>
      <p class="grp" style="font-size:11px;letter-spacing:.24em;text-transform:uppercase;color:#a3261c;margin:16px 0 0">${T.ext}</p>
      ${SERVICES.map(s => `<div class="ckb-row"><div><b>${s.name}</b><small>${en ? s.en : s.de}</small></div>
        <label class="ckb-sw"><input type="checkbox" data-svc="${s.id}" aria-label="${s.name}"><span></span></label></div>`).join('')}
    </div>
    <div class="ckb-btns">
      <button type="button" class="ckb-btn" data-a="none">${T.none}</button>
      <button type="button" class="ckb-btn" data-a="all">${T.all}</button>
      <button type="button" class="ckb-set" data-a="set">${T.settings}</button>
    </div>
  </div>`;

  const sync = () => {
    const s = (state && state.s) || {};
    box.querySelectorAll('[data-svc]').forEach(i => { i.checked = !!s[i.dataset.svc]; });
    box.classList.toggle('has-choice', !!state);
  };
  const open = (details) => { sync(); box.classList.add('open'); box.classList.toggle('det', !!details); setSetLabel(); };
  const close = () => box.classList.remove('open', 'det');
  const setSetLabel = () => { const b = box.querySelector('[data-a="set"]'); b.textContent = box.classList.contains('det') ? T.save : T.settings; };

  box.addEventListener('click', e => {
    const a = e.target.closest('[data-a]'); if (e.target.closest('.ckb-x')) return close();
    if (!a) return;
    if (a.dataset.a === 'all') { save(all(true)); close(); }
    else if (a.dataset.a === 'none') { save(all(false)); close(); }
    else if (a.dataset.a === 'set') {
      if (box.classList.contains('det')) {
        const s = {}; box.querySelectorAll('[data-svc]').forEach(i => s[i.dataset.svc] = i.checked); save(s); close();
      } else { box.classList.add('det'); setSetLabel(); }
    }
  });

  /* Footer-Link „Cookie-Einstellungen“ in jede Seite einfügen */
  const addFooterLink = () => {
    document.querySelectorAll('footer .legal > span:last-child').forEach(sp => {
      if (sp.querySelector('[data-consent-open]')) return;
      sp.insertAdjacentHTML('beforeend', ` · <a href="#" data-consent-open style="display:inline">${T.footer}</a>`);
    });
  };
  document.addEventListener('click', e => { const l = e.target.closest('[data-consent-open]'); if (l) { e.preventDefault(); open(true); } });

  const mount = () => { document.body.appendChild(box); addFooterLink(); if (!state) open(false); };
  document.body ? mount() : document.addEventListener('DOMContentLoaded', mount);

  window.NYConsent = {
    has: id => !!(state && state.s && state.s[id]),
    grant: id => save({ ...((state && state.s) || all(false)), [id]: true }),
    open: () => open(true),
    onChange: fn => listeners.push(fn),
  };
})();
