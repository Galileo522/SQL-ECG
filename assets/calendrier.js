/* Affiche les événements de assets/agenda.js.
   #calendrier          : calendrier complet (mois, semaine, liste)
   .prochaines-dates    : les prochaines dates (data-n = combien) */
(function () {
  const TYPES = window.AGENDA_TYPES;
  const MOIS = ['janvier', 'février', 'mars', 'avril', 'mai', 'juin', 'juillet', 'août', 'septembre', 'octobre', 'novembre', 'décembre'];
  const JOURS = ['lun.', 'mar.', 'mer.', 'jeu.', 'ven.', 'sam.', 'dim.'];
  const lire = (s) => { const [a, m, j] = s.trim().split('-').map(Number); return new Date(a, m - 1, j); };
  const plus = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  const ecart = (a, b) => Math.round((b - a) / 864e5);
  const lundi = (d) => plus(d, -((d.getDay() + 6) % 7));
  const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt !== undefined) e.textContent = txt; return e; };
  const num = (d) => (d.getDate() === 1 ? '1er' : String(d.getDate()));
  const jour = (d) => JOURS[(d.getDay() + 6) % 7];
  const heure = (h) => { const [a, b] = h.split(':'); return Number(a) + ' h' + (b === '00' ? '' : ' ' + b); };
  const enMin = (h) => { const [a, b] = h.split(':').map(Number); return a * 60 + b; };

  const evts = window.AGENDA.split('\n').map((l) => l.trim()).filter((l) => l && l[0] !== '#').map((l) => {
    const c = l.split('|').map((x) => x.trim());
    const [d, f] = c[0].split('>');
    const h = /^\d/.test(c[1] || '') ? c[1].split('-').map((x) => x.trim()) : null;
    const e = { debut: lire(d), fin: lire(f || d), h: h, type: TYPES[c[2]] ? c[2] : 'autre', titre: c[3] || '', info: c[4] || '' };
    if (isNaN(e.debut) || isNaN(e.fin) || e.fin < e.debut) { console.warn('Agenda : ligne illisible :', l); return null; }
    return e;
  }).filter(Boolean).sort((a, b) => a.debut - b.debut || (b.fin - b.debut) - (a.fin - a.debut) || (a.h ? enMin(a.h[0]) : -1) - (b.h ? enMin(b.h[0]) : -1));

  const couleur = (e) => 'ev-' + TYPES[e.type].couleur;
  const quand = (e) => {
    let t;
    if (+e.debut === +e.fin) t = jour(e.debut) + ' ' + num(e.debut) + ' ' + MOIS[e.debut.getMonth()];
    else if (e.debut.getMonth() === e.fin.getMonth()) t = num(e.debut) + ' au ' + num(e.fin) + ' ' + MOIS[e.fin.getMonth()];
    else t = num(e.debut) + ' ' + MOIS[e.debut.getMonth()] + ' au ' + num(e.fin) + ' ' + MOIS[e.fin.getMonth()];
    return e.h ? t + ', ' + heure(e.h[0]) + ' à ' + heure(e.h[1]) : t;
  };
  const n0 = new Date(), auj = new Date(n0.getFullYear(), n0.getMonth(), n0.getDate());

  /* ---- Prochaines dates (accueil) ---- */
  document.querySelectorAll('.prochaines-dates').forEach((boite) => {
    const l = evts.filter((e) => e.fin >= auj).sort((a, b) => (a.debut < auj ? a.fin : a.debut) - (b.debut < auj ? b.fin : b.debut)).slice(0, Number(boite.dataset.n) || 3);
    boite.textContent = '';
    if (!l.length) { boite.appendChild(el('p', '', 'Aucune date à venir.')); return; }
    l.forEach((e) => {
      const li = el('div', 'pd ' + couleur(e));
      li.append(el('b', '', e.debut < auj ? 'jusqu’au ' + num(e.fin) + ' ' + MOIS[e.fin.getMonth()] : quand(e)), el('span', '', e.titre));
      boite.appendChild(li);
    });
  });

  /* ---- Calendrier ---- */
  const racine = document.getElementById('calendrier');
  if (!racine) return;
  const touche = (e, a, b) => e.debut <= b && e.fin >= a;
  const prochain = evts.find((e) => e.fin >= auj) || evts[evts.length - 1];
  let ref = prochain && prochain.debut > auj ? prochain.debut : prochain && prochain.fin < auj ? prochain.debut : auj;
  let vue = window.innerWidth < 720 ? 'liste' : 'mois';

  const barre = el('div', 'cal-barre'), titre = el('span', 'cal-titre'), corps = el('div', 'cal-corps'), detail = el('div', 'cal-detail'); detail.hidden = true;
  titre.setAttribute('aria-live', 'polite'); detail.setAttribute('aria-live', 'polite');
  const bouton = (txt, nom, f) => { const b = el('button', 'cal-btn', txt); b.type = 'button'; b.setAttribute('aria-label', nom); b.addEventListener('click', f); return b; };
  const bouge = (s) => { ref = vue === 'semaine' ? plus(ref, 7 * s) : new Date(ref.getFullYear(), ref.getMonth() + s, 1); dessine(); };
  const navig = el('div', 'cal-nav');
  navig.append(bouton('Aujourd’hui', 'Revenir à aujourd’hui', () => { ref = auj; dessine(); }), bouton('‹', 'Précédent', () => bouge(-1)), bouton('›', 'Suivant', () => bouge(1)));
  const vues = el('div', 'cal-vues');
  const bv = {};
  [['mois', 'Mois'], ['semaine', 'Semaine'], ['liste', 'Liste']].forEach(([v, t]) => { bv[v] = bouton(t, 'Vue ' + t.toLowerCase(), () => {
    /* en passant à la semaine, on ouvre la première semaine du mois qui a un événement avec horaire */
    if (v === 'semaine' && vue === 'mois') {
      const a = new Date(ref.getFullYear(), ref.getMonth(), 1), b = new Date(ref.getFullYear(), ref.getMonth() + 1, 0);
      if (!(auj >= a && auj <= b)) { const e = evts.find((x) => x.h && x.debut >= a && x.debut <= b) || evts.find((x) => x.debut >= a && x.debut <= b); ref = e ? e.debut : a; } else ref = auj;
    }
    vue = v; dessine(); }); vues.appendChild(bv[v]); });
  barre.append(navig, titre, vues);
  const legende = el('div', 'cal-legende');
  Object.keys(TYPES).filter((t) => evts.some((e) => e.type === t)).forEach((t) => legende.appendChild(el('span', 'cal-cle ev-' + TYPES[t].couleur, TYPES[t].nom)));
  racine.textContent = '';
  racine.append(barre, corps, detail, legende);

  let ouvert = null;
  const ferme = () => { detail.hidden = true; ouvert = null; };
  document.addEventListener('click', (ev) => { if (ouvert && !detail.contains(ev.target) && !ouvert.contains(ev.target)) ferme(); });
  document.addEventListener('keydown', (ev) => { if (ev.key === 'Escape' && ouvert) { const b = ouvert; ferme(); b.focus(); } });

  const pastille = (e, avecHeure) => {
    const b = el('button', 'cal-ev ' + couleur(e)); b.type = 'button';
    if (avecHeure && e.h) b.appendChild(el('b', '', e.h[0] + ' '));
    b.append(e.titre);
    b.title = quand(e) + ' · ' + e.titre + (e.info ? ' · ' + e.info : '');
    b.addEventListener('click', () => {
      detail.textContent = ''; detail.className = 'cal-detail ' + couleur(e); detail.hidden = false;
      detail.append(el('b', '', e.titre), el('span', '', quand(e)));
      if (e.info) detail.appendChild(el('span', '', e.info));
      const x = el('button', 'cal-fermer', '×'); x.type = 'button'; x.setAttribute('aria-label', 'Fermer');
      x.addEventListener('click', () => { ferme(); b.focus(); });
      detail.appendChild(x);
      /* la bulle se place sous l'événement, sans dépasser à droite */
      const r = racine.getBoundingClientRect(), o = b.getBoundingClientRect();
      detail.style.left = Math.max(0, Math.min(o.left - r.left, r.width - detail.offsetWidth)) + 'px';
      detail.style.top = Math.min(o.bottom, o.top + 60) - r.top + 6 + 'px';
      ouvert = b;
    });
    return b;
  };
  /* range les événements d'une semaine sur des lignes sans chevauchement */
  const lignes = (l, a) => {
    const pris = [];
    return l.map((e) => {
      const c1 = Math.max(0, ecart(a, e.debut)), c2 = Math.min(6, ecart(a, e.fin));
      let r = 0;
      while ((pris[r] || []).some((p) => p[0] <= c2 && p[1] >= c1)) r++;
      (pris[r] = pris[r] || []).push([c1, c2]);
      return { e: e, c1: c1, c2: c2, r: r };
    });
  };
  const pose = (grille, l, a, decal, avecHeure) => {
    const p = lignes(l, a);
    p.forEach((x) => {
      const b = pastille(x.e, avecHeure);
      b.style.gridColumn = (x.c1 + decal) + ' / ' + (x.c2 + decal + 1); b.style.gridRow = x.r + 2;
      if (x.e.debut < a) b.classList.add('suite'); if (x.e.fin > plus(a, 6)) b.classList.add('continue');
      grille.appendChild(b);
    });
    return p.reduce((m, x) => Math.max(m, x.r + 1), 0);
  };

  const vueMois = () => {
    const m = ref.getMonth(), premier = new Date(ref.getFullYear(), m, 1), dernier = new Date(ref.getFullYear(), m + 1, 0);
    titre.textContent = MOIS[m] + ' ' + ref.getFullYear();
    const tete = el('div', 'cal-jours'); JOURS.forEach((j) => tete.appendChild(el('span', '', j))); corps.appendChild(tete);
    for (let a = lundi(premier); a <= dernier; a = plus(a, 7)) {
      const s = el('div', 'cal-sem');
      const cases = [];
      for (let i = 0; i < 7; i++) {
        const d = plus(a, i), c = el('div', 'cal-case' + (d.getMonth() !== m ? ' hors' : '') + (+d === +auj ? ' auj' : '') + (i > 4 ? ' we' : ''));
        c.style.gridColumn = i + 1; c.appendChild(el('span', 'cal-num', String(d.getDate()))); s.appendChild(c); cases.push(c);
      }
      const n = pose(s, evts.filter((e) => touche(e, a, plus(a, 6))), a, 1, true);
      cases.forEach((c) => { c.style.gridRow = '1 / span ' + (n + 2); });
      s.style.gridTemplateRows = '2rem repeat(' + n + ', auto) minmax(1.6rem, 1fr)';
      corps.appendChild(s);
    }
  };

  const H1 = 7.5, H2 = 19, PX = 46;   /* heures affichées, et hauteur d'une heure en pixels */
  const vueSemaine = () => {
    const a = lundi(ref), b = plus(a, 6);
    titre.textContent = num(a) + (a.getMonth() !== b.getMonth() ? ' ' + MOIS[a.getMonth()] : '') + ' au ' + num(b) + ' ' + MOIS[b.getMonth()] + ' ' + b.getFullYear();
    const l = evts.filter((e) => touche(e, a, b));
    const boite = el('div', 'cal-defile'), haut = el('div', 'cal-haut'), bas = el('div', 'cal-heures');
    for (let i = 0; i < 7; i++) {
      const d = plus(a, i), t = el('div', 'cal-jour' + (+d === +auj ? ' auj' : '') + (i > 4 ? ' we' : ''));
      t.append(el('b', '', String(d.getDate())), ' ' + JOURS[i]); t.style.gridColumn = i + 2; haut.appendChild(t);
    }
    pose(haut, l.filter((e) => !e.h), a, 2, false);
    const axe = el('div', 'cal-axe'); axe.style.height = (H2 - H1) * PX + 'px';
    for (let h = Math.ceil(H1); h < H2; h++) { const t = el('span', '', h + ' h'); t.style.top = (h - H1) * PX + 'px'; axe.appendChild(t); }
    bas.appendChild(axe);
    for (let i = 0; i < 7; i++) {
      const c = el('div', 'cal-col'); c.style.backgroundSize = '100% ' + PX + 'px'; c.style.backgroundPositionY = (Math.ceil(H1) - H1) * PX + 'px';
      const dj = l.filter((e) => e.h && +e.debut === +plus(a, i));
      dj.forEach((e) => {
        const x = pastille(e, true), t1 = enMin(e.h[0]), t2 = enMin(e.h[1]);
        const memes = dj.filter((o) => enMin(o.h[0]) < t2 && enMin(o.h[1]) > t1), k = memes.indexOf(e);
        x.style.top = (t1 / 60 - H1) * PX + 1 + 'px'; x.style.height = (t2 - t1) / 60 * PX - 2 + 'px';
        x.style.left = 'calc(' + (100 * k / memes.length) + '% + 2px)'; x.style.width = 'calc(' + (100 / memes.length) + '% - 5px)';
        c.appendChild(x);
      });
      bas.appendChild(c);
    }
    boite.append(haut, bas); corps.appendChild(boite);
  };

  const vueListe = () => {
    titre.textContent = 'Toutes les dates';
    let m = null;
    const passes = evts.filter((e) => e.fin < auj).length;
    evts.filter((e) => e.fin >= auj || passes === evts.length).forEach((e) => {
      const cle = MOIS[e.debut.getMonth()] + ' ' + e.debut.getFullYear();
      if (cle !== m) { m = cle; corps.appendChild(el('div', 'cal-mois', cle)); }
      const li = el('div', 'cal-ligne ' + couleur(e)), t = el('div');
      t.appendChild(el('b', '', e.titre)); if (e.info) t.appendChild(el('span', '', e.info));
      li.append(el('span', 'cal-quand', quand(e)), t); corps.appendChild(li);
    });
  };

  const dessine = () => {
    corps.textContent = ''; ferme();
    Object.keys(bv).forEach((v) => { bv[v].classList.toggle('actif', v === vue); bv[v].setAttribute('aria-pressed', String(v === vue)); });
    navig.hidden = vue === 'liste';
    ({ mois: vueMois, semaine: vueSemaine, liste: vueListe })[vue]();
  };
  dessine();
})();
