/* Soins complémentaires : grand titre puis triptyque des trois soins (photos qui montent l'une après l'autre),
   puis une fiche par soin, chacune sur sa propre mise en page, sans répéter les photos de l'ouverture. */
import { html, brut } from '../../outils/gabarit.mjs';
import { surtitre, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'soins', fichier: 'soins-complementaires', imagePartage: 'grok/soin-lahochi' };

const SOINS = [
  { id: 'cellrelease', k: 'cell', img: 'grok/soin-cellrelease', alt: 'accueil.soins.cAlt', prix: '90 €' },
  { id: 'lahochi', k: 'laho', img: 'grok/soin-lahochi', alt: 'accueil.soins.lAlt', prix: '80 €' },
  { id: 'cranio', k: 'cranio', img: 'grok/soin-cranio', alt: 'accueil.soins.xAlt', prix: '70 €' },
];
/* Petit dessin propre à chaque soin, tracé au défilement : empreinte de pas, main ouverte, crâne et colonne en courbe. */
const DESSINS = {
  cell: 'M40 150 C 30 110, 34 70, 52 52 C 70 34, 92 44, 92 74 C 92 104, 74 120, 70 150 Z M58 30 a6 6 0 1 0 0.1 0 M74 24 a5 5 0 1 0 0.1 0 M88 28 a4.5 4.5 0 1 0 0.1 0 M98 38 a4 4 0 1 0 0.1 0',
  laho: 'M30 150 C 30 120, 26 96, 22 70 C 20 60, 34 58, 36 70 L 42 100 L 40 40 C 40 28, 56 28, 56 40 L 58 96 L 62 30 C 62 18, 78 18, 78 30 L 76 96 L 84 44 C 86 32, 100 34, 98 46 L 92 104 C 100 90, 116 92, 112 106 C 104 126, 96 140, 92 150 Z',
  cranio: 'M70 20 C 104 20, 120 46, 116 74 C 112 96, 96 104, 92 116 M70 20 C 36 20, 20 46, 24 74 C 28 96, 44 104, 48 116 M70 116 C 68 130, 74 140, 70 150 C 66 160, 74 166, 70 176',
};

export default (c) => html`
<section class="ouv-triptyque" id="debut">
  <div class="conteneur ouv-triptyque-texte">
    ${surtitre(c.t('soins.ouv.surtitre'), 'data-anime="gsap"')}
    <h1 class="ouv-titre ouv-titre--page" data-anime="gsap">
      <span class="l-m"><span class="l">${c.t('soins.ouv.titre1')}</span></span>
      <span class="l-m"><span class="l">${c.t('soins.ouv.titre2')} <em>${c.t('soins.ouv.titre3')}</em></span></span>
    </h1>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('soins.ouv.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      <p class="ouv-boutons">${c.lien('rendez-vous', { ancre: 'reserver', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="info-cle" data-info-cle><span data-prix>${c.t('soins.ouv.info')}</span></p>
    </div>
  </div>
  <ul class="triptyque conteneur" data-effet="triptyque" data-iris-centre aria-label="${c.s('soins.ouv.region')}">
    ${SOINS.map((s, i) => html`<li class="volet" style="--i:${i}">
      <a class="volet-lien" href="#${s.id}" data-sans-transition>
        ${c.media({ nom: s.img, alt: c.s(s.alt), classe: 'volet-media', sizes: '(max-width: 760px) 80vw, 30vw', priorite: i === 1 })}
        <span class="volet-texte"><span class="volet-nom">${c.t(`soins.${s.k}.titre`)}</span><span class="volet-prix" data-prix>${s.prix} · ${c.t(`soins.${s.k}.duree`)}</span></span>
      </a>
    </li>`)}
  </ul>
</section>

${SOINS.map((s, i) => html`<section class="soin-fiche${i % 2 ? ' soin-fiche--b bande-argile' : ''}" id="${s.id}">
  <div class="conteneur soin-fiche-grille">
    <div class="soin-fiche-tete">
      <svg class="soin-dessin" viewBox="0 0 140 180" aria-hidden="true" data-visuel data-fx="trace"><path d="${DESSINS[s.k]}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
      <h2 class="titre-section" data-anime="lignes">${c.t(`soins.${s.k}.titre`)}</h2>
      <p class="soin-accroche">${c.t(`soins.${s.k}.accroche`)}</p>
      <div class="ticket ticket--petit" data-fx="vitesse" data-fx-force="2">
        <p class="ticket-prix"><strong data-prix>${s.prix}</strong></p>
        <p class="ticket-duree">${c.t(`soins.${s.k}.duree`)}</p>
        ${c.lien('rendez-vous', { ancre: 'message', params: `approche=${s.id}`, classe: 'bouton bouton--clair', texte: c.t('soins.commun.reserver') })}
      </div>
    </div>
    <div class="soin-fiche-corps">
      <p class="soin-principe">${c.t(`soins.${s.k}.principe`)}</p>
      <dl class="soin-details" data-anime="cascade">
        <div><dt>${c.t('soins.commun.deroule')}</dt><dd>${c.t(`soins.${s.k}.deroule`)}</dd></div>
        <div><dt>${c.t('soins.commun.pour')}</dt><dd>${c.t(`soins.${s.k}.pour`)}</dd></div>
        <div><dt>${c.t('soins.commun.origine')}</dt><dd>${c.t(`soins.${s.k}.origine`)}</dd></div>
      </dl>
    </div>
  </div>
</section>`)}

<section class="soins-pratique conteneur" id="bon-a-savoir">
  <div class="important" data-anime>
    <svg class="important-noeud" viewBox="0 0 60 60" aria-hidden="true" data-visuel data-fx="trace"><circle cx="30" cy="30" r="27" fill="none" stroke="currentColor" stroke-width="2"/><path d="M30 16v20M30 42v3" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
    <div>
      <h2 class="h3">${c.t('soins.pratique.titre')}</h2>
      <p>${c.t('soins.pratique.t1')}</p>
      <p>${c.t('soins.pratique.t2')}</p>
      <p><strong>${c.t('soins.pratique.t3')}</strong></p>
    </div>
  </div>
</section>

${appelFinal(c, { titre: c.t('soins.fin.titre'), texte: c.t('soins.fin.texte') })}
`;
