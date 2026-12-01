/* Parcours : chiffres en grand et photo de séance à l'ouverture, puis le chemin étape par étape le long du fil. */
import { html } from '../../outils/gabarit.mjs';
import { surtitre, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'parcours', fichier: 'parcours', imagePartage: 'portrait-2' };

const ETAPES = [
  { n: 1, img: 'grok/ages-adulte', repere: '10 ans' },
  { n: 2, img: 'grok/raconte-naissance', repere: '1er enfant' },
  { n: 3, img: 'grok/soin-parentalite', repere: '2017' },
  { n: 4, img: 'grok/ages-enfant', repere: '6 ans' },
  { n: 5, img: 'grok/ages-enceinte', repere: '2e grossesse' },
  { n: 6, img: 'mains', repere: 'EKTC' },
  { n: 7, img: 'cabinet', repere: 'Aujourd’hui' },
];
const CHIFFRES = [[10, 'c1'], [2, 'c2'], [6, 'c3'], [2, 'c4']];

export default (c) => html`
<section class="ouv-parcours" id="debut">
  <div class="conteneur ouv-parcours-grille">
    <div class="ouv-parcours-texte">
      ${surtitre(c.t('parcours.ouv.surtitre'), 'data-anime="gsap"')}
      <h1 class="ouv-titre ouv-titre--page" data-anime="gsap">
        <span class="l-m"><span class="l">${c.t('parcours.ouv.titre1')}</span></span>
        <span class="l-m"><span class="l">${c.t('parcours.ouv.titre2')}<em>${c.t('parcours.ouv.titre2b')}</em></span></span>
        <span class="l-m"><span class="l">${c.t('parcours.ouv.titre3')}</span></span>
      </h1>
      <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('parcours.ouv.texte')}</p>
      <div class="ouv-actions" data-anime="gsap">
        <p class="ouv-boutons">${c.lien('rendez-vous', { ancre: 'reserver', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
        <p class="info-cle" data-info-cle>${c.t('parcours.ouv.info')}</p>
      </div>
    </div>
    ${c.media({ nom: 'portrait-2', alt: c.s('parcours.ouv.alt'), cadrage: '45% 50%', priorite: true, classe: 'ouv-parcours-media ouv-zoom', sizes: '(max-width: 760px) 80vw, 36vw', attrs: 'data-iris-centre data-effet="respire"' })}
  </div>
  <ul class="conteneur chiffres-parcours" data-effet="chiffres-parcours">
    ${CHIFFRES.map(([v, k]) => html`<li><strong class="chiffre-parcours"><span data-compteur="${v}">${v}</span> ${c.t('parcours.ouv.ans')}</strong><span>${c.t(`parcours.ouv.${k}`)}</span></li>`)}
  </ul>
</section>

<section class="chemin" id="chemin">
  <div class="conteneur">
    ${surtitre(c.t('parcours.chemin.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('parcours.chemin.titre')}</h2>
  </div>
  <div class="conteneur chemin-corps">
    <svg class="chemin-fil" viewBox="0 0 60 1000" preserveAspectRatio="none" aria-hidden="true" data-visuel data-fx="trace"><path d="M30 0 C 10 80, 50 140, 30 220 S 10 360, 30 440 S 50 580, 30 660 S 10 800, 30 880 S 40 960, 30 1000" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    <ol class="chemin-liste">
      ${ETAPES.map((e) => html`<li class="chemin-etape${e.n % 2 ? '' : ' chemin-etape--b'}" id="etape-${e.n}">
        <div class="chemin-texte" data-anime>
          <p class="chemin-repere">${e.repere}</p>
          <h3>${c.t(`parcours.chemin.e${e.n}`)}</h3>
          <p>${c.t(`parcours.chemin.e${e.n}t`)}</p>
        </div>
        ${c.media({ nom: e.img, alt: c.s(`parcours.chemin.e${e.n}alt`), classe: 'chemin-media', ratio: '4 / 3', sizes: '(max-width: 760px) 80vw, 30vw', attrs: 'data-anime="rideau"' })}
      </li>`)}
    </ol>
  </div>
</section>

<section class="apport bande-argile" id="apport">
  <div class="conteneur apport-grille">
    <div>
      ${surtitre(c.t('parcours.apport.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('parcours.apport.titre')} <em>${c.t('parcours.apport.titre2')}</em></h2>
    </div>
    <div class="apport-listes">
      <div>
        <h3>${c.t('parcours.apport.comp')}</h3>
        <ul class="pastilles" data-anime="cascade">${[1, 2, 3, 4].map((i) => html`<li>${c.t(`parcours.apport.c${i}`)}</li>`)}</ul>
      </div>
      <div>
        <h3>${c.t('parcours.apport.val')}</h3>
        <ul class="pastilles pastilles--b" data-anime="cascade">${[1, 2, 3, 4, 5, 6].map((i) => html`<li>${c.t(`parcours.apport.v${i}`)}</li>`)}</ul>
      </div>
    </div>
  </div>
</section>

<section class="cadre-parcours conteneur" id="engagement">
  <div class="important" data-anime>
    <svg class="important-noeud" viewBox="0 0 60 60" aria-hidden="true" data-visuel data-fx="trace"><path d="M8 40 C 18 40, 22 14, 32 18 C 42 22, 36 44, 28 38 C 20 32, 40 12, 52 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    <div>
      <h2 class="h3">${c.t('parcours.cadre.titre')}</h2>
      <p>${c.t('parcours.cadre.t1')}</p>
      <p>${c.t('parcours.cadre.t2')}</p>
    </div>
  </div>
</section>

${appelFinal(c, { titre: c.t('parcours.fin.titre'), texte: c.t('parcours.fin.texte') })}
`;
