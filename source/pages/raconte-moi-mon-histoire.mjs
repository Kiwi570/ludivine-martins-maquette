/* Raconte-moi mon histoire : grand titre centré, puis un tapis où des figurines en bois se rangent en famille au défilement. */
import { html, brut } from '../../outils/gabarit.mjs';
import { surtitre, appelFinal } from '../gabarits/composants.mjs';

export const page = { cle: 'raconte-moi-mon-histoire', fichier: 'raconte-moi-mon-histoire', imagePartage: 'grok/raconte-objets' };

/* Figurines : position finale (rangées en famille sur le tapis), taille, couleur. Le désordre de départ est calculé par site.js. */
const FIGURINES = [
  { x: 250, h: 1.15, c: '#351B2E' }, { x: 345, h: 1.08, c: '#A8283A' }, { x: 440, h: .82, c: '#D9B48F' },
  { x: 520, h: .64, c: '#F2B6B0' }, { x: 610, h: 1.12, c: '#C98F80' }, { x: 705, h: 1.04, c: '#7A4A5E' }, { x: 790, h: .7, c: '#E8C9A0' }
];
const figurine = (f, i) => {
  const s = f.h, y = 250;
  return html`<g class="figurine" data-i="${i}" data-x="${f.x}" data-y="${y}" transform="translate(${f.x} ${y})">
    <ellipse cx="0" cy="2" rx="${30 * s}" ry="${7 * s}" fill="#351B2E" opacity=".12"/>
    <path d="M${-22 * s} 0 C ${-24 * s} ${-60 * s}, ${-18 * s} ${-86 * s}, 0 ${-88 * s} C ${18 * s} ${-86 * s}, ${24 * s} ${-60 * s}, ${22 * s} 0 Z" fill="${f.c}"/>
    <circle cx="0" cy="${-106 * s}" r="${20 * s}" fill="#EBCDA8"/>
    <path d="M${-14 * s} ${-70 * s} C ${-4 * s} ${-64 * s}, ${4 * s} ${-64 * s}, ${14 * s} ${-70 * s}" stroke="#F6E9E4" stroke-width="${2.5 * s}" fill="none" opacity=".5" stroke-linecap="round"/>
  </g>`;
};

export default (c) => html`
<section class="ouv-tapis" id="debut" data-scene>
  <div class="conteneur ouv-tapis-texte">
    ${surtitre(c.t('raconte.ouv.surtitre'), 'data-anime="gsap"')}
    <h1 class="ouv-titre ouv-titre--centre" data-anime="gsap">
      <span class="l-m"><span class="l">${c.t('raconte.ouv.titre1')} <em>${c.t('raconte.ouv.titre2')}</em></span></span>
      <span class="l-m"><span class="l">${c.t('raconte.ouv.titre3')}</span></span>
    </h1>
    <div class="ouv-actions ouv-actions--centre" data-anime="gsap">
      <p class="ouv-boutons">${c.lien('rendez-vous', { ancre: 'reserver', params: 'approche=raconte', classe: 'bouton', texte: c.t('commun.actionEntete'), attrs: 'data-action-principale data-survol="magnetique"' })}</p>
      <p class="info-cle" data-info-cle><span data-prix>${c.t('raconte.ouv.info')}</span></p>
    </div>
  </div>
  <div class="tapis" data-effet="figurines" data-iris-centre>
    <svg viewBox="0 0 1040 300" role="img" aria-label="${c.s('raconte.ouv.tapis')}" data-visuel>
      <ellipse class="tapis-fond" cx="520" cy="236" rx="470" ry="62" fill="#EDD3CB"/>
      <ellipse cx="520" cy="236" rx="430" ry="50" fill="none" stroke="#F6E9E4" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
      <path class="tapis-fil" d="M250 248 C 300 270, 330 228, 345 248 S 410 274, 440 250 S 500 236, 520 250 S 580 272, 610 250 S 680 228, 705 248 S 770 270, 790 250" fill="none" stroke="#A8283A" stroke-width="3" stroke-linecap="round"/>
      ${FIGURINES.map(figurine)}
    </svg>
    <p class="tapis-aide masque-ecran-tres-bas">${c.t('raconte.ouv.aide')}</p>
  </div>
</section>

<section class="principe conteneur" id="principe">
  ${surtitre(c.t('raconte.principe.surtitre'))}
  <blockquote class="citation citation--grande" data-anime="mots"><p>«&nbsp;${c.t('raconte.principe.citation')}&nbsp;»</p></blockquote>
  <div class="principe-colonnes" data-anime="cascade">
    <p>${c.t('raconte.ouv.texte')}</p>
    <p>${c.t('raconte.principe.texte')}</p>
    <p>${c.t('raconte.principe.texte2')}</p>
  </div>
  <svg class="principe-bulle" viewBox="0 0 200 200" aria-hidden="true" data-visuel data-fx="trace"><circle cx="100" cy="100" r="86" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="1 0"/><path d="M60 120 C 70 90, 90 80, 100 100 S 130 120, 140 86" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
</section>

<section class="supports" id="supports">
  ${c.media({ nom: 'grok/raconte-objets', alt: c.s('raconte.supports.alt'), classe: 'supports-media', sizes: '(max-width: 760px) 100vw, 58vw', attrs: 'data-fx="parallaxe"' })}
  <div class="supports-texte">
    ${surtitre(c.t('raconte.supports.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('raconte.supports.titre')}</h2>
    <p>${c.t('raconte.supports.texte')}</p>
    <p class="supports-note">${c.t('raconte.supports.texte2')}</p>
  </div>
</section>

<section class="pour conteneur" id="pour-qui">
  <div class="pour-tete">
    ${surtitre(c.t('raconte.pour.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('raconte.pour.titre')}</h2>
  </div>
  <div class="pour-grille">
    <ul class="pour-liste" data-anime="cascade">
      ${[1, 2, 3, 4].map((i) => html`<li class="pour-carte"><p class="pour-age">${c.t(`raconte.pour.p${i}`)}</p><p>${c.t(`raconte.pour.p${i}t`)}</p></li>`)}
    </ul>
    ${c.media({ nom: 'grok/raconte-naissance', alt: c.s('raconte.pour.alt'), classe: 'pour-media arche', ratio: '4 / 5', sizes: '(max-width: 760px) 80vw, 30vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>

<section class="choix bande-argile" id="choisir">
  <div class="conteneur">
    ${surtitre(c.t('raconte.choix.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('raconte.choix.titre')}</h2>
    <div class="choix-duo">
      <div class="choix-carte" data-fx="vitesse" data-fx-force="2"><h3>${c.t('raconte.choix.kTitre')}</h3><p>${c.t('raconte.choix.kTexte')}</p>${c.lien('kinesiologie', { classe: 'lien-fleche', texte: c.t('raconte.choix.kTitre') })}</div>
      <svg class="choix-noeud" viewBox="0 0 120 120" aria-hidden="true" data-visuel data-fx="trace"><path d="M10 60 C 30 60, 40 26, 62 30 C 84 34, 76 80, 58 74 C 40 68, 66 30, 86 44 C 100 54, 104 60, 110 60" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round"/></svg>
      <div class="choix-carte choix-carte--b" data-fx="vitesse" data-fx-force="2"><h3>${c.t('raconte.choix.rTitre')}</h3><p>${c.t('raconte.choix.rTexte')}</p></div>
    </div>
    <p class="choix-note" data-anime>${c.t('raconte.choix.note')}</p>
  </div>
</section>

<section class="seance-raconte conteneur" id="seance">
  <div>
    ${surtitre(c.t('raconte.seance.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('raconte.seance.titre')}</h2>
    <ul class="conditions" data-anime="cascade">
      <li>${c.t('raconte.seance.c1')}</li><li>${c.t('raconte.seance.c2')}</li><li>${c.t('raconte.seance.c3')}</li>
    </ul>
  </div>
  <div class="ticket" data-fx="vitesse" data-fx-force="3">
    <svg class="ticket-fil" viewBox="0 0 300 40" aria-hidden="true" data-visuel><path d="M4 24 C 60 24, 80 6, 110 12 C 140 18, 126 38, 108 32 C 90 26, 130 4, 160 16 C 190 28, 240 20, 296 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    <p class="ticket-prix"><strong data-prix>70 €</strong></p>
    <p class="ticket-duree">${c.t('raconte.seance.duree')} · ${c.t('raconte.seance.public')}</p>
  </div>
</section>

${appelFinal(c, { titre: c.t('raconte.fin.titre'), texte: c.t('raconte.fin.texte') })}
`;
