/* Accompagnement parental : ouverture plein cadre (cuisine familiale au matin), titre à gauche. */
import { html } from '../../outils/gabarit.mjs';
import { surtitre, appelFinal, temoignages } from '../gabarits/composants.mjs';

export const page = { cle: 'parentalite', fichier: 'accompagnement-parental', imagePartage: 'grok/parentalite-ouverture' };

export default (c) => html`
<section class="ouv-plein ecran" id="debut">
  ${c.media({ nom: 'grok/parentalite-ouverture', alt: c.s('parent.ouv.alt'), cadrage: '62% 50%', priorite: true, classe: 'ouv-plein-media ouv-zoom', sizes: '100vw', attrs: 'data-iris-centre data-effet="respire"' })}
  <div class="conteneur ouv-plein-texte">
    <div class="ouv-plein-carte">
      ${surtitre(c.t('parent.ouv.surtitre'), 'data-anime="gsap"')}
      <h1 class="ouv-titre ouv-titre--page" data-anime="gsap">
        <span class="l-m"><span class="l">${c.t('parent.ouv.titre1')}</span></span>
        <span class="l-m"><span class="l"><em>${c.t('parent.ouv.titre2')}</em></span></span>
        <span class="l-m"><span class="l">${c.t('parent.ouv.titre3')}</span></span>
      </h1>
      <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('parent.ouv.texte')}</p>
      <div class="ouv-actions" data-anime="gsap">
        <p class="ouv-boutons">${c.lien('rendez-vous', { ancre: 'reserver', params: 'approche=parentalite', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
        <p class="info-cle" data-info-cle><span data-prix>${c.t('parent.ouv.info')}</span></p>
      </div>
    </div>
  </div>
</section>

<section class="moments conteneur" id="moments">
  <div class="moments-tete">
    ${surtitre(c.t('parent.moments.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('parent.moments.titre')}</h2>
    <p>${c.t('parent.moments.texte')}</p>
  </div>
  <ul class="moments-mots" data-anime="cascade">
    ${[1, 2, 3, 4, 5].map((i) => html`<li class="moment">${c.t(`parent.moments.m${i}`)}</li>`)}
  </ul>
</section>

<section class="etapes bande-argile" id="etapes">
  <div class="conteneur">
    ${surtitre(c.t('parent.etapes.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('parent.etapes.titre')}</h2>
    <div class="etapes-corps">
      <svg class="etapes-fil" data-visuel viewBox="0 0 1000 80" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M0 40 C 120 40, 150 10, 200 18 C 250 26, 230 66, 205 56 C 180 46, 240 12, 300 30 C 420 60, 470 30, 540 34 C 600 38, 590 70, 565 62 C 540 54, 600 18, 660 30 C 780 54, 880 40, 1000 40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
      <ol class="etapes-liste" data-anime="cascade">
        ${[1, 2, 3].map((i) => html`<li class="etape"><span class="etape-num" aria-hidden="true">${i}</span><h3>${c.t(`parent.etapes.e${i}`)}</h3><p>${c.t(`parent.etapes.e${i}t`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

<section class="outils conteneur" id="outils">
  ${c.media({ nom: 'grok/parentalite-calme', alt: c.s('parent.outils.alt'), classe: 'outils-media arche', ratio: '4 / 5', sizes: '(max-width: 760px) 80vw, 34vw', attrs: 'data-fx="parallaxe"' })}
  <div class="outils-texte">
    ${surtitre(c.t('parent.outils.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('parent.outils.titre')}</h2>
    <p>${c.t('parent.outils.texte')}</p>
    <dl class="outils-liste" data-anime="cascade">
      ${[1, 2, 3, 4].map((i) => html`<div class="outil"><dt>${c.t(`parent.outils.o${i}`)}</dt><dd>${c.t(`parent.outils.o${i}t`)}</dd></div>`)}
    </dl>
    <div class="cadre-note" data-anime>
      <h3>${c.t('parent.cadre.titre')}</h3>
      <p>${c.t('parent.cadre.t1')}</p>
      <p>${c.t('parent.cadre.t2')}</p>
    </div>
  </div>
</section>

<section class="avis-parents" id="temoignages">
  <div class="conteneur">
    ${surtitre(c.t('parent.avis.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('parent.avis.titre')}</h2>
    ${temoignages(c, 'temoignages--clair')}
    <p class="avis-source">${c.t('accueil.avis.source')}</p>
  </div>
</section>

${appelFinal(c, { titre: c.t('parent.fin.titre'), texte: c.t('parent.fin.texte') })}
`;
