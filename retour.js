// Languettes « SkibidiX » (ramène au hub) et « Règles » (but, déroulement et touches du jeu), dans chaque jeu.
// publier.mjs les ajoute à la copie de chaque jeu, avec sa notice (SKIBIDIX_NOTICE, tirée de notices.js) ; les jeux d'origine ne les connaissent pas et restent autonomes.
// Elles se cachent quand le jeu tient la souris (on ne pourrait pas cliquer) et reviennent dès qu'on la libère avec Échap.
(() => {
  const TEXTES = { fr: 'Revenir à SkibidiX', en: 'Back to SkibidiX', pt: 'Voltar ao SkibidiX' };
  let langue = '';
  try { langue = JSON.parse(localStorage['skibidix-langue'] || '""'); } catch {}
  if (!TEXTES[langue]) langue = (navigator.language || '').slice(0, 2);
  if (!TEXTES[langue]) langue = 'en';
  const SON = { fr: ['Couper le son', 'Remettre le son', 'Son coupé', 'Son remis', 'couper ou remettre le son'], en: ['Mute', 'Unmute', 'Sound off', 'Sound on', 'sound on or off'], pt: ['Cortar o som', 'Repor o som', 'Som desligado', 'Som ligado', 'ligar ou desligar o som'] }[langue], son = globalThis.SKIBIDIX_SON;
  const texte = TEXTES[langue], notice = globalThis.SKIBIDIX_NOTICE?.[langue];

  const hote = document.createElement('div');
  hote.id = 'skibidix-retour';
  hote.style.cssText = 'all:initial;position:fixed;right:0;top:64%;z-index:2147483000;visibility:visible';
  const lien = document.createElement('a');
  lien.href = '../';
  lien.title = texte;
  lien.setAttribute('aria-label', texte);
  lien.innerHTML = '<svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M8 1.5 3.5 6 8 10.5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg><b>SkibidiX</b>';
  const style = document.createElement('style');
  style.textContent = `
    a{display:flex;flex-direction:column;align-items:center;gap:7px;box-sizing:border-box;width:30px;padding:11px 0 12px;border-radius:9px 0 0 9px;background:#141414e0;color:#fff;box-shadow:inset 3px 0 0 #e50914,0 2px 12px #0008;font:800 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.02em;text-decoration:none;cursor:pointer;user-select:none;-webkit-user-select:none;transition:width .15s,background .15s}
    b{writing-mode:vertical-rl;transform:rotate(180deg)}
    a:hover,a:focus-visible{background:#e50914;width:38px;outline:0}
    a:focus-visible{box-shadow:0 0 0 3px #fff}
    #regles{all:unset;display:flex;flex-direction:column;align-items:center;gap:6px;box-sizing:border-box;width:30px;margin:6px 0 0 auto;padding:10px 0 11px;border-radius:9px 0 0 9px;background:#141414e0;color:#fff;box-shadow:inset 3px 0 0 #fff,0 2px 12px #0008;font:800 13px/1 system-ui,-apple-system,"Segoe UI",sans-serif;letter-spacing:.02em;cursor:pointer;user-select:none;-webkit-user-select:none;transition:width .15s,background .15s,color .15s}
    a{margin-left:auto}
    #regles:hover,#regles:focus-visible{background:#fff;color:#141414;width:38px}
    #regles:focus-visible{box-shadow:0 0 0 3px #e50914}
    #son{all:unset;position:absolute;right:0;bottom:calc(100% + 6px);display:grid;place-items:center;box-sizing:border-box;width:30px;height:38px;border-radius:9px 0 0 9px;background:#141414e0;color:#fff;box-shadow:inset 3px 0 0 #fff,0 2px 12px #0008;cursor:pointer;transition:width .15s,background .15s,color .15s}
    #son:hover,#son:focus-visible{background:#fff;color:#141414;width:38px}#son:focus-visible{box-shadow:0 0 0 3px #e50914}#son.muet{background:#e50914;color:#fff}
    #dit{position:fixed;left:50%;top:12%;transform:translateX(-50%);padding:10px 20px;border-radius:99px;background:#141414ee;color:#fff;font:700 17px/1.2 system-ui,-apple-system,"Segoe UI",sans-serif;pointer-events:none}#dit[hidden]{display:none}
    dialog{box-sizing:border-box;width:min(720px,94vw);max-height:88vh;margin:auto;padding:0;border:0;border-radius:12px;overflow:auto;overscroll-behavior:contain;background:#181818;color:#fff;box-shadow:0 20px 80px #000;font:400 17px/1.45 system-ui,-apple-system,"Segoe UI",sans-serif;text-align:left;cursor:default;user-select:text;-webkit-user-select:text}
    dialog::backdrop{background:#000000b8}
    header{position:sticky;top:0;display:flex;align-items:center;gap:16px;padding:18px 20px 14px 28px;background:#181818;border-bottom:1px solid #333}
    h2,h3,p,ol,dl,dd{margin:0;padding:0}
    h2{flex:1;font-size:22px;line-height:1.2;font-weight:800}h2 span{display:block;margin-bottom:3px;font-size:14px;font-weight:600;color:#b5b2ad}
    #ferme{all:unset;display:grid;place-items:center;flex:none;width:40px;height:40px;border-radius:50%;background:#2d2d2d;cursor:pointer}#ferme:hover{background:#444}#ferme:focus-visible{box-shadow:0 0 0 3px #fff}
    section{padding:18px 28px 0}section:last-child{padding-bottom:28px}
    h3{margin-bottom:7px;font-size:15px;font-weight:800;color:#ff6b72}
    .but{font-size:20px;line-height:1.35;font-weight:600}
    ol{padding-left:1.25em}li{margin-bottom:7px}li::marker{color:#b5b2ad}
    dl{display:grid;grid-template-columns:max-content 1fr;gap:8px 16px;align-items:center}
    dt{justify-self:start;max-width:13em;padding:3px 10px;border-radius:6px;background:#2d2d2d;box-shadow:inset 0 -2px 0 #0007;font-size:15px;font-weight:700}
    .savoir{color:#c9c6c1;font-size:15.5px}
    @media(prefers-reduced-motion:reduce){a,#regles{transition:none}}
    @media(max-width:700px),(max-height:560px){a,#regles{width:26px;font-size:11px;padding:9px 0}#son{width:26px;height:34px}section{padding-inline:18px}header{padding-left:18px}}`;
  const ombre = hote.attachShadow({ mode: 'open' });
  ombre.append(style, lien);

  // « Règles » : une fenêtre par-dessus le jeu. Tout passe par textContent, rien n'est lu comme du HTML.
  let regles = null;
  if (notice) {
    const T = notice.titres, el = (t, o, ...e) => { const n = Object.assign(document.createElement(t), o); n.append(...e); return n; };
    const bouton = el('button', { type: 'button', id: 'regles', title: T.comment, innerHTML: '<svg viewBox="0 0 12 12" width="14" height="14" aria-hidden="true"><path d="M3.6 4.2C3.6 2.8 4.6 1.9 6 1.9s2.400.9 2.4 2.1c0 1.700-2.3 1.800-2.3 3.5" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="6.1" cy="10" r="1.05" fill="currentColor"/></svg>' }, el('b', { textContent: T.regles }));
    bouton.setAttribute('aria-label', T.comment);
    const ferme = el('button', { type: 'button', id: 'ferme', title: T.fermer, innerHTML: '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M4 4l16 16M20 4L4 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>' });
    ferme.setAttribute('aria-label', T.fermer);
    const partie = (titre, ...e) => el('section', {}, el('h3', { textContent: titre }), ...e);
    regles = el('dialog', {}, el('header', {}, el('h2', {}, el('span', { textContent: notice.nom + (notice.version ? `, ${T.version} ${notice.version}` : '') }), T.comment), ferme),
      partie(T.but, el('p', { className: 'but', textContent: notice.but })),
      partie(T.pas, el('ol', {}, ...notice.pas.map((t) => el('li', { textContent: t })))),
      ...[[T.touches, son && notice.touches ? [...notice.touches, ['Ctrl M', SON[4]]] : notice.touches], [T.manette, notice.manette], [T.doigts, notice.doigts]].filter(([, l]) => l?.length).map(([titre, l]) => partie(titre, el('dl', {}, ...l.flatMap(([t, e]) => [el('dt', { textContent: t }), el('dd', { textContent: e })])))),
      ...notice.savoir ? [partie(T.savoir, el('p', { className: 'savoir', textContent: notice.savoir }))] : []);
    regles.setAttribute('aria-label', T.comment);
    bouton.onclick = () => { regles.showModal(); regles.scrollTop = 0; bouton.blur(); };
    ferme.onclick = () => regles.close();
    regles.addEventListener('click', (e) => { if (e.target === regles) regles.close(); });
    ombre.append(bouton, regles);
    // Fenêtre ouverte : le clavier est à elle, le jeu ne reçoit rien. Les relâchements passent, pour qu'aucune touche ne reste enfoncée.
    addEventListener('keydown', (e) => {
      if (!regles.open) return;
      e.stopImmediatePropagation();
      if (e.key === 'Escape') { e.preventDefault(); regles.close(); }
    }, true);
    // Un jeu qui reprend la souris fermerait l'accès à la fenêtre.
    document.addEventListener('pointerlockchange', () => { if (document.pointerLockElement && regles.open) regles.close(); });
  }
  // Le son : une languette au-dessus des deux autres, sauf si le jeu a son propre bouton relié au robinet commun (attribut « data-skibidix-son »). Un mot s'affiche quand on coupe au clavier ou à la manette, languettes cachées.
  let annonce = null;
  if (son) {
    const b = document.createElement('button'), dit = document.createElement('div'); let fin = 0;
    b.type = 'button'; b.id = 'son'; dit.hidden = true; dit.setAttribute('role', 'status'); dit.id = 'dit';
    const dessine = () => {
      b.className = son.muet ? 'muet' : ''; b.title = SON[son.muet ? 1 : 0] + ' (Ctrl M)'; b.setAttribute('aria-label', SON[son.muet ? 1 : 0]);
      b.innerHTML = `<svg viewBox="0 0 24 24" width="19" height="19" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.500v5h3.500l4.500 4v-13l-4.500 4z" fill="currentColor"/>${son.muet ? '<path d="M16 9.500l5 5M21 9.500l-5 5"/>' : '<path d="M15.500 9a4.200 4.200 0 0 1 0 6M18 6.500a7.800 7.800 0 0 1 0 11"/>'}</svg>`;
    };
    b.onclick = () => { son.bascule(); b.blur(); };
    addEventListener('skibidix-son', () => { dessine(); dit.textContent = SON[son.muet ? 2 : 3]; dit.hidden = false; clearTimeout(fin); fin = setTimeout(() => { dit.hidden = true; }, 1300); });
    dessine(); ombre.append(b);
    // Le mot vit hors des languettes, qui disparaissent pendant le jeu.
    annonce = document.createElement('div'); annonce.style.cssText = 'all:initial;position:fixed;inset:0;pointer-events:none;z-index:2147483000';
    annonce.attachShadow({ mode: 'open' }).append(style.cloneNode(true), dit);
    addEventListener('load', () => setTimeout(() => { if (document.querySelector('[data-skibidix-son]')) b.remove(); }, 400));
  }
  // Un clic sur la languette ne doit pas être pris pour un coup, un tir ou une demande de souris par le jeu.
  for (const e of ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'click', 'dblclick', 'contextmenu', 'wheel', 'touchstart']) hote.addEventListener(e, (x) => x.stopPropagation(), { passive: true });
  // Au doigt, elles laissent aussi la place aux boutons du jeu (commandes.js) ; la pause les fait revenir un moment, même dans un jeu sans menu de pause.
  let cache = false, rappel = 0;
  const vu = () => { hote.style.display = (document.pointerLockElement || cache) && !rappel ? 'none' : 'block'; };
  document.addEventListener('pointerlockchange', vu);
  addEventListener('skibidix-situation', (e) => { cache = e.detail.cache; vu(); });
  addEventListener('skibidix-pause', () => { clearTimeout(rappel); rappel = setTimeout(() => { rappel = 0; vu(); }, 6000); vu(); });
  vu();
  document.body.append(hote); if (annonce) document.body.append(annonce);

  // Plein écran choisi sur le hub : le navigateur l'a quitté en changeant de page, on le rétablit au premier clic ou à la première touche.
  let plein = false;
  try { plein = sessionStorage['skibidix-plein'] === '1'; } catch {}
  if (plein && document.fullscreenEnabled && !globalThis.SKIBIDIX_COMMANDES?.sansPlein) {
    const remet = (e) => {
      if (e.key === 'Escape' || regles?.open || e.composedPath().includes(hote)) return;
      removeEventListener('pointerup', remet, true); removeEventListener('keydown', remet, true);
      if (!document.fullscreenElement) document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {});
    };
    addEventListener('pointerup', remet, true); addEventListener('keydown', remet, true);
  }
})();
