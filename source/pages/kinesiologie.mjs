/* Kinésiologie : ouverture scindée (texte à gauche, photo pleine hauteur à droite) et fil tendu qui vibre au défilement. */
import { html } from '../../outils/gabarit.mjs';
import { surtitre, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'kinesiologie', fichier: 'kinesiologie', imagePartage: 'grok/kinesio-ouverture' };

export default (c) => html`
<section class="ouv-scindee" id="debut">
  <div class="ouv-scindee-texte">
    ${surtitre(c.t('kinesio.ouv.surtitre'), 'data-anime="gsap"')}
    <h1 class="ouv-titre ouv-titre--page" data-anime="gsap">
      <span class="l-m"><span class="l">${c.t('kinesio.ouv.titre1')}</span></span>
      <span class="l-m"><span class="l">${c.t('kinesio.ouv.titre2a')} <em>${c.t('kinesio.ouv.titre2b')}</em></span></span>
      <span class="l-m"><span class="l">${c.t('kinesio.ouv.titre3')}</span></span>
    </h1>
    <div class="fil-tendu" data-effet="fil-tendu" aria-hidden="true">
      <span class="epingle"></span><svg viewBox="0 0 400 60" preserveAspectRatio="none"><path d="M0 30 Q 200 30 400 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg><span class="epingle"></span>
    </div>
    <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('kinesio.ouv.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      <p class="ouv-boutons">${c.lien('rendez-vous', { ancre: 'reserver', params: 'approche=kinesiologie', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="info-cle" data-info-cle><span data-prix>${c.t('kinesio.ouv.info')}</span></p>
    </div>
  </div>
  ${c.media({ nom: 'grok/kinesio-ouverture', alt: c.s('kinesio.ouv.alt'), cadrage: '50% 55%', priorite: true, classe: 'ouv-scindee-media ouv-zoom', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-iris-centre data-effet="respire"' })}
</section>

<section class="cause conteneur" id="principe">
  <div class="cause-texte">
    ${surtitre(c.t('kinesio.cause.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('kinesio.cause.titre')}</h2>
    <p>${c.t('kinesio.cause.texte')}</p>
    <blockquote class="citation citation--petite" data-anime="mots"><p>«&nbsp;${c.t('kinesio.cause.citation')}&nbsp;»</p></blockquote>
  </div>
  ${c.media({ nom: 'mains', alt: c.s('kinesio.cause.alt'), classe: 'cause-media', ratio: '4 / 3', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom"' })}
</section>

<section class="motifs bande-argile" id="motifs">
  <div class="conteneur">
    ${surtitre(c.t('kinesio.motifs.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('kinesio.motifs.titre')}</h2>
    <ul class="motifs-grille" data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<li class="motif">
        <svg class="motif-noeud" viewBox="0 0 80 40" aria-hidden="true" data-visuel><path d="${['M2 30 C 20 30, 26 6, 40 10 C 54 14, 44 34, 36 28 C 28 22, 50 8, 78 20', 'M2 20 C 18 20, 22 4, 34 8 S 40 34, 30 30 S 46 6, 58 14 S 70 26, 78 20', 'M2 26 C 24 26, 30 8, 44 12 C 58 16, 48 36, 40 30 C 32 24, 60 10, 78 14'][i - 1]}" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
        <h3>${c.t(`kinesio.motifs.m${i}`)}</h3>
        <ul>${c.s(`kinesio.motifs.m${i}l`).split(' · ').map((x) => html`<li>${x}</li>`)}</ul>
      </li>`)}
    </ul>
  </div>
</section>

<section class="deroule conteneur" id="deroule">
  <div class="deroule-tete">
    ${surtitre(c.t('kinesio.deroule.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('kinesio.deroule.titre')}</h2>
  </div>
  <div class="deroule-corps">
    <svg class="deroule-fil" data-visuel viewBox="0 0 40 1000" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M20 0 C 6 120, 34 200, 20 330 S 6 560, 20 670 S 34 880, 20 1000" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    <ol class="deroule-liste">
      ${[1, 2, 3, 4].map((i) => html`<li class="deroule-etape" data-anime><span class="deroule-num" aria-hidden="true">${i}</span><div><h3>${c.t(`kinesio.deroule.e${i}`)}</h3><p>${c.t(`kinesio.deroule.e${i}t`)}</p></div></li>`)}
    </ol>
  </div>
</section>

<section class="tarifs-duo conteneur" id="tarifs">
  <div class="tarifs-duo-tete">
    ${surtitre(c.t('kinesio.tarifs.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('kinesio.tarifs.titre')}</h2>
    <p>${c.t('kinesio.qui.texte')}</p>
    ${c.lien('raconte-moi-mon-histoire', { classe: 'lien-fleche', texte: c.t('kinesio.qui.lien') })}
  </div>
  <ul class="tarifs-cartes" data-anime="cascade">
    <li class="tarif-carte"><p class="tarif-nom">${c.t('kinesio.tarifs.adulte')}</p><p class="tarif-prix"><strong data-prix>75 €</strong></p><p class="tarif-duree">${c.t('kinesio.tarifs.adulteDuree')}</p></li>
    <li class="tarif-carte tarif-carte--b"><p class="tarif-nom">${c.t('kinesio.tarifs.enfant')}</p><p class="tarif-prix"><strong data-prix>70 €</strong></p><p class="tarif-duree">${c.t('kinesio.tarifs.enfantDuree')}</p></li>
  </ul>
  <div class="important" data-anime>
    <svg class="important-noeud" viewBox="0 0 60 60" aria-hidden="true" data-visuel><circle cx="30" cy="30" r="27" fill="none" stroke="currentColor" stroke-width="2"/><path d="M30 16v20M30 42v3" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
    <div>
      <h3>${c.t('kinesio.important.titre')}</h3>
      <p>${c.t('kinesio.important.t1')}</p>
      <p>${c.t('kinesio.important.t2')}</p>
      <p class="important-mutuelle">${c.t('kinesio.tarifs.mutuelle')}</p>
    </div>
  </div>
</section>

${appelFinal(c, { titre: c.t('kinesio.fin.titre'), texte: c.t('kinesio.fin.texte') })}
`;
