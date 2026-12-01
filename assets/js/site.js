/* Effets propres à Ludivine Martins (direction « Le fil rouge »). Le socle gère l'ouverture, le voile, l'en-tête,
   les mesures et la bibliothèque d'effets ; ici seulement ce qui est propre au client, chaque effet marqué data-effet :
   noeud (fil qui se dénoue sous « retrouver sa place »), fil-seance (les trois temps reliés), fil-tendu (Kinésiologie),
   figurines (Raconte-moi mon histoire), rangee (les âges), numero (Rendez-vous). */
import { demarrer, boucle, etat, versObjet, quand } from './socle/index.js?v=2';
import { init as initFormulaire } from './modules/formulaire-par-etapes.js?v=2';

const gsap = window.gsap;
const ST = window.ScrollTrigger;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const borne = (v, a, b) => Math.min(b, Math.max(a, v));
const lisse = (t) => t * t * (3 - 2 * t);

/* Éléments d'ouverture communs à toutes les pages (état de départ posé dans site.css pour l'intro et le voile). */
const OUV = ':is(.ouv-texte, .ouv-scindee-texte, .ouv-tapis-texte, .ouv-plein-carte, .ouv-rdv-texte) > :is(.surtitre, .ouv-intro, .ouv-actions, .ouv-tel, .info-cle)';

/* ---------- Le fil qui se dénoue (accueil) ---------- */
const noeud = { el: null, path: null, x0: 0, x1: 0, y: 0, R: 30, long: 0, a: 1, vague: 0, trace: 0, joue: false };
function mesurerNoeud() {
  const svg = $('[data-effet="noeud"]');
  const cible = $('.mot-place');
  if (!svg || !cible) return false;
  /* Positions de mise en page (offset*), sans les transformations de l'animation des lignes. */
  const cadre = svg.parentElement;
  let x = 0, y = 0;
  for (let n = cible; n && n !== cadre; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; }
  const fs = parseFloat(getComputedStyle(cible).fontSize) || 60;
  noeud.el = svg; noeud.path = svg.querySelector('path');
  noeud.x0 = x; noeud.x1 = x + cible.offsetWidth;
  noeud.y = y + cible.offsetHeight + fs * 0.01;
  const boite = { width: cadre.offsetWidth, height: cadre.offsetHeight };
  noeud.R = borne(fs * 0.3, 10, 34);
  svg.setAttribute('viewBox', `0 0 ${Math.round(boite.width)} ${Math.round(boite.height)}`);
  noeud.path.setAttribute('stroke-width', String(borne(fs * 0.05, 2.4, 4.2)));
  noeud.long = longueur(pointsNoeud(1, 0));
  return true;
}
/* Trochoïde : avec a = 1, trois boucles au milieu du trait ; avec a = 0, un trait presque droit (la vague vient du défilement). */
function pointsNoeud(a, vague) {
  const N = 180, L = noeud.x1 - noeud.x0, k = 3, pts = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N;
    const g = Math.pow(Math.sin(Math.PI * borne((t - 0.12) / 0.76, 0, 1)), 1.4);
    const w = 2 * Math.PI * k * t;
    const x = noeud.x0 + L * t - a * noeud.R * 1.6 * Math.sin(w) * g;
    const y = noeud.y - a * noeud.R * (1 - Math.cos(w)) * g * 0.9 + vague * 7 * Math.sin(2 * Math.PI * (t * 2.2 + vague * 0.35)) * Math.sin(Math.PI * t);
    pts.push([x, y]);
  }
  return pts;
}
const longueur = (pts) => pts.reduce((s, p, i) => (i ? s + Math.hypot(p[0] - pts[i - 1][0], p[1] - pts[i - 1][1]) : 0), 0);
const versD = (pts) => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('');
function dessinerNoeud() {
  if (!noeud.path) return;
  noeud.path.setAttribute('d', versD(pointsNoeud(noeud.a, noeud.vague)));
  noeud.path.style.strokeDasharray = `${noeud.long + 2} ${noeud.long + 2}`;
  noeud.path.style.strokeDashoffset = String((noeud.long + 2) * (1 - noeud.trace));
}
function jouerNoeud(delai = 0) {
  if (!noeud.path || !gsap) return;
  noeud.joue = true;
  noeud.a = 1; noeud.trace = 0; dessinerNoeud();
  gsap.timeline({ delay: delai, onUpdate: dessinerNoeud, onComplete: () => { noeud.joue = false; } })
    .to(noeud, { trace: 1, duration: 0.8, ease: 'power2.inOut' }, 0)
    .to(noeud, { a: 0, duration: 1.0, ease: 'power3.inOut' }, 0.55);
}
function preparerNoeud() {
  if (!mesurerNoeud()) return;
  noeud.a = 1; noeud.trace = 0; dessinerNoeud();
  /* Au défilement, le trait ondule doucement (il ne se renoue jamais). */
  if (ST) ST.create({ trigger: '.ouv-accueil', start: 'top top', end: 'bottom top', scrub: 0.6,
    onUpdate: (s) => { if (noeud.joue) return; noeud.vague = s.progress * 1.2; dessinerNoeud(); } });
  let t = 0;
  const remesurer = () => { clearTimeout(t); t = setTimeout(() => { if (mesurerNoeud()) dessinerNoeud(); }, 120); };
  window.addEventListener('resize', remesurer);
  if (document.fonts) document.fonts.ready.then(remesurer);
}

/* ---------- Les trois temps d'une séance reliés par le fil (accueil) ---------- */
function preparerFilSeance() {
  const svg = $('[data-effet="fil-seance"]');
  if (!svg || !ST) return;
  const path = svg.querySelector('path');
  const corps = svg.parentElement;
  let pts = [], arrets = [], long = 0, W = 0, H = 90;
  const mesurer = () => {
    const b = corps.getBoundingClientRect();
    W = b.width;
    arrets = $$('.temps-num', corps).map((n) => { const r = n.getBoundingClientRect(); return (r.left + r.width / 2 - b.left) / W; });
    svg.setAttribute('viewBox', `0 0 ${Math.round(W)} ${H}`);
  };
  const points = (p) => {
    const N = 220, out = [], y0 = 44;
    for (let i = 0; i <= N; i++) {
      const t = i / N;
      let x = t * W, y = y0;
      arrets.forEach((c, j) => {
        const d = (t - c) * 9; const g = Math.exp(-d * d);
        const a = borne(1 - (p - c) * 4, 0, 1); /* la boucle se défait une fois le fil passé */
        const w = 2 * Math.PI * (t - c) * 11;
        x -= a * 16 * Math.sin(w) * g; y -= a * 16 * (1 - Math.cos(w)) * g * (j % 2 ? -1 : 1);
      });
      out.push([x, y + Math.sin(t * Math.PI * 3) * 6]);
    }
    return out;
  };
  const dessiner = (p) => {
    pts = points(p); long = longueur(points(0));
    path.setAttribute('d', versD(pts));
    path.style.strokeDasharray = `${long + 2} ${long + 2}`;
    path.style.strokeDashoffset = String((long + 2) * (1 - borne(p * 1.15, 0, 1)));
  };
  mesurer(); dessiner(0);
  ST.create({ trigger: corps, start: 'top 80%', end: 'bottom 45%', scrub: 0.5, onUpdate: (s) => dessiner(s.progress), onRefresh: (s) => { mesurer(); dessiner(s.progress); } });
}

/* ---------- Fil tendu entre deux épingles (Kinésiologie) : vibre selon la vitesse du défilement, puis se stabilise ---------- */
const tendu = { path: null, y: 0, v: 0 };
function preparerFilTendu() {
  const el = $('[data-effet="fil-tendu"]');
  if (!el) return;
  tendu.path = el.querySelector('path');
  let derniere = window.scrollY, ecrit = null;
  boucle(el, (dt) => {
    const s = window.scrollY, vitesse = (s - derniere) / Math.max(dt, 0.001); derniere = s;
    /* Ressort amorti, piloté par le temps écoulé : même vitesse partout. */
    const force = borne(vitesse * 0.012, -40, 40);
    tendu.v += (-120 * tendu.y - 7 * tendu.v + force * 60) * dt;
    tendu.y += tendu.v * dt;
    tendu.y = borne(tendu.y, -24, 24);
    const d = `M0 30 Q 200 ${(30 + tendu.y * 1.6).toFixed(2)} 400 30`;
    if (Math.abs(tendu.y) < 0.02 && Math.abs(tendu.v) < 0.02) { tendu.y = 0; tendu.v = 0; }
    if (d !== ecrit) { tendu.path.setAttribute('d', d); ecrit = d; }
  });
}
const pincerFil = () => { tendu.v = 90; };

/* ---------- Figurines qui se rangent en famille (Raconte-moi mon histoire) ---------- */
const figs = [];
function preparerFigurines() {
  const tapis = $('[data-effet="figurines"]');
  if (!tapis) return;
  const desordre = [[130, 150, -24], [880, 120, 18], [560, 90, -32], [300, 200, 22], [760, 210, -14], [420, 140, 30], [960, 230, -20]];
  $$('.figurine', tapis).forEach((g, i) => {
    const [x, y, r] = desordre[i % desordre.length];
    figs.push({ g, fx: +g.dataset.x, fy: +g.dataset.y, dx: x, dy: y, dr: r, p: 0 });
  });
  const fil = $('.tapis-fil', tapis);
  const longFil = 640;
  if (fil) { fil.style.strokeDasharray = `${longFil}`; }
  const placer = (p, chute = 1) => {
    figs.forEach((f, i) => {
      const q = lisse(borne(p * 1.25 - i * 0.04, 0, 1));
      const x = f.dx + (f.fx - f.dx) * q, y = f.dy + (f.fy - f.dy) * q - (1 - chute) * 260, r = f.dr * (1 - q);
      f.g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r.toFixed(1)})`);
    });
    if (fil) fil.style.strokeDashoffset = String(longFil * (1 - borne((p - 0.7) / 0.3, 0, 1)));
  };
  figurines.placer = placer;
  placer(0);
  if (ST) ST.create({ trigger: '.ouv-tapis', start: 'top top', end: () => `+=${Math.round(window.innerHeight * 0.55)}`, scrub: 0.6,
    onUpdate: (s) => { if (!figurines.chute) placer(s.progress); } });
}
const figurines = { placer: null, chute: false };
function tomberFigurines(tl, a) {
  if (!figurines.placer) return;
  const o = { c: 0 };
  figurines.chute = true;
  const fin = () => { figurines.chute = false; figurines.placer(ST ? (ST.getAll().find((s) => s.trigger === $('.ouv-tapis'))?.progress || 0) : 0, 1); };
  const anim = { c: 1, duration: 1.1, ease: 'bounce.out', onUpdate: () => figurines.placer(0, o.c), onComplete: fin };
  if (tl) tl.fromTo(o, { c: 0 }, anim, a); else gsap.fromTo(o, { c: 0 }, { ...anim, delay: a });
}

/* ---------- Rangée des âges qui glisse au défilement (ordinateur, souris) ---------- */
function preparerRangee() {
  const rangee = $('[data-effet="rangee"]');
  if (!rangee || !gsap || !ST) return;
  const mm = gsap.matchMedia();
  mm.add('(min-width: 761px) and (hover: hover)', () => {
    const fenetre = rangee.parentElement;
    const distance = () => Math.max(0, rangee.scrollWidth - fenetre.clientWidth);
    const tw = gsap.fromTo(rangee, { x: 0 }, { x: () => -distance(), ease: 'none', scrollTrigger: { trigger: '.ages', start: 'top bottom', end: 'bottom top', scrub: 0.6, invalidateOnRefresh: true } });
    return () => { tw.scrollTrigger && tw.scrollTrigger.kill(); tw.kill(); gsap.set(rangee, { x: 0 }); };
  });
}

/* ---------- Triptyque des soins : au défilement, les volets se décalent doucement (le milieu monte, les côtés s'inclinent) ---------- */
function preparerTriptyque() {
  const t = $('[data-effet="triptyque"]');
  if (!t || !gsap || !ST) return;
  $$('.volet-lien', t).forEach((a, i) => {
    const cote = i - 1;
    gsap.fromTo(a, { y: 0, rotation: 0 }, { y: cote === 0 ? -36 : 28, rotation: cote * 1.6, ease: 'none',
      scrollTrigger: { trigger: '.ouv-triptyque', start: 'top top', end: 'bottom top', scrub: 0.6 } });
  });
}

/* ---------- Formulaire de rendez-vous (module de la bibliothèque) ---------- */
function preparerFormulaire() {
  const racine = $('[data-module="formulaire-par-etapes"]');
  if (!racine) return;
  const approche = new URLSearchParams(location.search).get('approche');
  if (approche) {
    const r = racine.querySelector(`input[name="approche"][value="${CSS.escape(approche)}"]`);
    if (r) r.checked = true;
  }
  initFormulaire(racine, { decalage: 24 }).catch((e) => console.error('[formulaire]', e));
  racine.addEventListener('formulaire:envoye', () => {
    setTimeout(() => { const fin = racine.querySelector('.fpe__fin'); if (fin && fin.getBoundingClientRect().top < 0) window.scrollTo({ top: window.scrollY + fin.getBoundingClientRect().top - 120 }); }, 80);
  });
}

/* ---------- Ouverture de chaque page : lignes du titre, textes, image, puis l'effet propre ---------- */
function entreePage(tl, a) {
  const t = tl || gsap.timeline({ defaults: { ease: 'power3.out' } });
  if ($('.ouv-titre')) t.set('.ouv-titre', { opacity: 1 }, a);
  if ($('.ouv-titre .l')) t.fromTo('.ouv-titre .l', { yPercent: 135, y: 0 }, { yPercent: 0, y: 0, duration: 0.9, stagger: 0.1, ease: 'power3.out' }, a);
  if ($$(OUV).length) t.fromTo(OUV, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.07, ease: 'power3.out' }, a + 0.2);
  if ($('.ouv-zoom img')) t.fromTo('.ouv-zoom img', { scale: 1.1 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, Math.max(0, a - 0.5));
  if ($('.tel-groupe > span')) t.fromTo('.tel-groupe > span', { yPercent: 110 }, { yPercent: 0, duration: 0.7, stagger: 0.07, ease: 'power3.out' }, a + 0.25);
  if ($('[data-effet="noeud"]')) t.call(() => jouerNoeud(0), null, a + 0.35);
  if ($('[data-effet="fil-tendu"]')) t.call(pincerFil, null, a + 0.5);
  if ($('[data-effet="figurines"]')) tomberFigurines(t, a + 0.1);
  if ($('.volet')) t.fromTo('.volet', { y: 60, opacity: 0 }, { y: 0, opacity: 1, duration: 0.9, stagger: 0.12, ease: 'power3.out' }, a + 0.1);
  return t;
}

demarrer({
  preparer() {
    preparerNoeud();
    preparerFilSeance();
    preparerFilTendu();
    preparerFigurines();
    preparerRangee();
    preparerTriptyque();
    preparerFormulaire();
  },
  /* Intro (moins de 3 s) : le fil se dessine sous le nom, le monogramme glisse jusqu'à l'objet d'ouverture de la page,
     le panneau s'ouvre en cercle depuis lui, puis la page entre ligne par ligne. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo('.ouverture-fil path', { strokeDashoffset: 520 }, { strokeDashoffset: 0, duration: 0.8, ease: 'power2.inOut' }, 0.1)
      .to('.ouverture-nom, .ouverture-ligne, .ouverture-fil', { opacity: 0, duration: 0.3 }, 0.85);
    versObjet(tl, { a: 0.95 });
    entreePage(tl, 1.45);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    gsap.set('.ouv-titre', { opacity: 1 });
    gsap.set('.ouv-titre .l', { yPercent: 0, y: 0 });
    if ($$(OUV).length) gsap.set(OUV, { y: 0, opacity: 1 });
    gsap.set('.ouv-zoom img, .tel-groupe > span', { scale: 1, yPercent: 0 });
    if ($('.volet')) gsap.set('.volet', { y: 0, opacity: 1 });
    if (noeud.path) { noeud.a = 0; noeud.trace = 1; noeud.joue = false; dessinerNoeud(); }
    if (figurines.placer) { figurines.chute = false; figurines.placer(0, 1); }
  },
  arrivee() {
    if (!gsap) return;
    entreePage(null, 0.05);
  },
});

/* Premier écran vivant : la photo d'ouverture respire lentement (boucle du socle : seulement à l'écran, onglet visible). */
function respirer() {
  $$('.ouv-zoom').forEach((fig) => {
    const img = fig.querySelector('img');
    if (!img) return;
    let t0 = null;
    boucle(fig, (dt, t) => {
      if (t0 === null) t0 = t;
      img.style.transform = `scale(${(1 + 0.04 * (1 - Math.cos((t - t0) * 0.6))).toFixed(4)})`;
    });
  });
}
/* Calculs après l'ouverture seulement (jamais pendant l'intro). */
quand('pret', (d) => { setTimeout(respirer, d && d.mode === 'jouee' ? 150 : 1500); if (noeud.path && !noeud.joue && noeud.trace < 1) { noeud.a = 0; noeud.trace = 1; dessinerNoeud(); } });
export { etat };
