/* Accueil : le fil rouge qui se dénoue sous « retrouver sa place », puis ce que le visiteur cherche, dans l'ordre. */
import { html } from '../../outils/gabarit.mjs';
import { surtitre, resalib, appeler, filTrace, temoignages, plan } from '../gabarits/composants.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'portrait' };

const ages = ['bebe', 'enfant', 'ado', 'adulte', 'enceinte', 'senior'];

export default (c) => html`
<section class="ouv-accueil ecran" id="debut">
  <div class="ouv-texte">
    ${surtitre(c.t('accueil.hero.surtitre'), 'data-anime="gsap"')}
    <div class="titre-fil">
      <h1 class="ouv-titre" data-anime="gsap">
        <span class="l-m"><span class="l">${c.t('accueil.hero.titre1')}</span></span>
        <span class="l-m"><span class="l"><em>${c.t('accueil.hero.titre2a')}</em> ${c.t('accueil.hero.titre2b')}</span></span>
        <span class="l-m"><span class="l"><span class="mot-place">${c.t('accueil.hero.titre3')}</span></span></span>
      </h1>
      <svg class="fil-noeud" data-effet="noeud" data-superpose aria-hidden="true" focusable="false"><path d="" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"/></svg>
    </div>
    <p class="ouv-intro masque-ecran-tres-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <div class="ouv-actions" data-anime="gsap">
      <p class="ouv-boutons">${c.lien('rendez-vous', { ancre: 'reserver', classe: 'bouton', texte: c.t('accueil.hero.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
      ${c.lien('kinesiologie', { classe: 'lien-fleche masque-ecran-tres-bas', texte: c.t('accueil.hero.action2') })}</p>
      <p class="info-cle" data-info-cle>${c.t('accueil.hero.info')}</p>
    </div>
  </div>
  <div class="ouv-portrait-cadre">
    ${c.media({ nom: 'portrait', alt: c.s('accueil.hero.alt'), cadrage: '50% 45%', priorite: true, classe: 'ouv-portrait arche ouv-zoom', sizes: '(max-width: 760px) 60vw, 34vw', attrs: 'data-iris-centre data-effet="respire"' })}
  </div>
</section>

<section class="consulter conteneur" id="pourquoi">
  ${surtitre(c.t('accueil.consulter.surtitre'))}
  <h2 class="titre-section" data-anime="lignes">${c.t('accueil.consulter.titre')}</h2>
  <ul class="consulter-cartes">
    ${[1, 2, 3].map((i) => html`<li class="consulter-carte">
      ${c.media({ nom: `grok/consulter-${['adulte', 'enfant', 'poids'][i - 1]}`, alt: c.s(`accueil.consulter.c${i}alt`), classe: 'consulter-media', ratio: '5 / 5.6', sizes: '(max-width: 760px) 92vw, 30vw', attrs: 'data-anime="rideau"' })}
      <h3>${c.t(`accueil.consulter.c${i}titre`)}</h3>
      <p>${c.t(`accueil.consulter.c${i}texte`)}</p>
    </li>`)}
  </ul>
</section>

<section class="approches" id="approches">
  <div class="conteneur approches-tete">
    ${surtitre(c.t('accueil.approches.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.approches.titre1')} <em>${c.t('accueil.approches.titre2')}</em></h2>
  </div>
  <div class="approches-grille">
    <article class="approche">
      ${c.media({ nom: 'grok/pilier-kinesio', alt: c.s('accueil.approches.kAlt'), classe: 'approche-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' })}
      <div class="approche-texte">
        <h3>${c.t('accueil.approches.kTitre')}</h3>
        <p>${c.t('accueil.approches.kTexte')}</p>
        <p class="approche-meta" data-prix>${c.t('accueil.approches.kMeta')}</p>
        ${c.lien('kinesiologie', { classe: 'lien-fleche', texte: c.t('accueil.approches.kLien') })}
      </div>
    </article>
    <article class="approche approche--b">
      ${c.media({ nom: 'grok/pilier-raconte', alt: c.s('accueil.approches.rAlt'), classe: 'approche-media', sizes: '(max-width: 760px) 100vw, 50vw', attrs: 'data-fx="parallaxe"' })}
      <div class="approche-texte">
        <h3>${c.t('accueil.approches.rTitre')}</h3>
        <p>${c.t('accueil.approches.rTexte')}</p>
        <p class="approche-meta" data-prix>${c.t('accueil.approches.rMeta')}</p>
        ${c.lien('raconte-moi-mon-histoire', { classe: 'lien-fleche', texte: c.t('accueil.approches.rLien') })}
      </div>
    </article>
  </div>
</section>

<section class="seance-plein" id="seance" data-fx="plein-ecran" data-fx-depart="inset(15% 17% 15% 17% round 28px)">
  <div data-collant>
    ${c.media({ nom: 'grok/accueil-seance', alt: c.s('accueil.seance.alt'), cadrage: '60% 50%', classe: 'seance-media', sizes: '100vw', attrs: 'data-fx-cible' })}
    <p class="seance-mots" aria-hidden="true" data-superpose><span data-fx-ecarte="g">${c.t('accueil.seance.motG')}</span> <span data-fx-ecarte="d"><em>${c.t('accueil.seance.motD')}</em></span></p>
    <p class="seance-legende" data-fx-apres>${c.t('accueil.seance.legende')}</p>
  </div>
</section>

<section class="temps conteneur" id="trois-temps">
  <div class="temps-tete">
    ${surtitre(c.t('accueil.seance.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('accueil.seance.titre')}</h2>
  </div>
  <div class="temps-corps">
    <svg class="fil-seance" data-effet="fil-seance" data-visuel viewBox="0 0 1000 120" preserveAspectRatio="none" aria-hidden="true"><path d="" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    <ol class="temps-liste" data-anime="cascade">
      ${[1, 2, 3].map((i) => html`<li class="temps-etape"><span class="temps-num" aria-hidden="true">${i}</span><h3>${c.t(`accueil.seance.e${i}titre`)}</h3><p>${c.t(`accueil.seance.e${i}texte`)}</p></li>`)}
    </ol>
  </div>
  <blockquote class="citation" data-anime="mots"><p>«&nbsp;${c.t('accueil.seance.note')}&nbsp;»</p></blockquote>
</section>

<section class="ages" id="ages">
  <div class="conteneur ages-tete">
    <div>
      ${surtitre(c.t('accueil.ages.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.ages.titre')}</h2>
    </div>
    <p class="ages-texte">${c.t('accueil.ages.texte')} <span class="aide-glisser">${c.t('accueil.ages.glisser')}</span></p>
  </div>
  <div class="ages-fenetre" data-galerie tabindex="0" role="region" aria-label="${c.s('accueil.ages.region')}">
    <ul class="ages-rangee" data-effet="rangee">
      ${ages.map((a, i) => html`<li class="age">
        ${c.media({ nom: `grok/ages-${a}`, alt: c.s(`accueil.ages.a${i + 1}alt`), classe: 'age-media', ratio: '4 / 5', sizes: '(max-width: 760px) 70vw, 22vw' })}
        <h3>${c.t(`accueil.ages.a${i + 1}`)}</h3>
        <p>${c.t(`accueil.ages.a${i + 1}t`)}</p>
      </li>`)}
    </ul>
  </div>
</section>

<section class="valeurs" id="valeurs" data-fx="mots-geants" aria-labelledby="valeurs-titre">
  <h2 class="visuellement-cache" id="valeurs-titre">${c.t('accueil.valeurs.titre')}</h2>
  <div aria-hidden="true" data-ruban data-visuel>
    <p data-fx-rangee>${[1, 2, 3, 1, 2, 3].map((i, n) => html`<span class="${n % 3 === 1 ? 'italique' : ''}">${c.t(`accueil.valeurs.m${i}`)}</span><span class="valeurs-noeud">∞</span>`)}</p>
    <p data-fx-rangee data-sens="-1">${[4, 5, 6, 7, 4, 5, 6, 7].map((i, n) => html`<span class="${n % 2 ? 'italique' : ''}">${c.t(`accueil.valeurs.m${i}`)}</span><span class="valeurs-noeud">∞</span>`)}</p>
  </div>
</section>

<section class="soins conteneur" id="soins">
  <div class="soins-tete">
    <div>
      ${surtitre(c.t('accueil.soins.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.soins.titre')}</h2>
    </div>
    <p>${c.t('accueil.soins.texte')}</p>
  </div>
  <ul class="soins-grille">
    ${[['p', 'parentalite', '75 €', '1 h à 1 h 15'], ['c', 'cellrelease', '90 €', '1 h à 1 h 15'], ['l', 'lahochi', '80 €', '1 h à 1 h 30'], ['x', 'cranio', '70 €', 'enfant 1 h, adulte 1 h 30']].map(([k, img, p, d]) => html`<li class="soin" data-fx="vitesse" data-fx-force="2">
      ${c.media({ nom: `grok/soin-${img}`, alt: c.s(`accueil.soins.${k}Alt`), classe: 'soin-media', sizes: '(max-width: 760px) 92vw, 45vw' })}
      <div class="soin-texte">
        <h3>${c.t(`accueil.soins.${k}Titre`)}</h3>
        <p class="soin-prix"><strong data-prix>${p}</strong> · ${d}</p>
        <p>${c.t(`accueil.soins.${k}Texte`)}</p>
        ${k === 'p' ? c.lien('parentalite', { classe: 'lien-fleche', texte: c.t('accueil.soins.pLien') }) : c.lien('soins', { ancre: img, classe: 'lien-fleche', texte: c.t('accueil.soins.plus') })}
      </div>
    </li>`)}
  </ul>
</section>

<section class="qui" id="qui">
  <div class="conteneur qui-grille">
    <div class="qui-portrait">
      ${c.media({ nom: 'portrait-2', alt: c.s('accueil.qui.alt'), cadrage: '45% 50%', classe: 'qui-media arche', sizes: '(max-width: 760px) 80vw, 36vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div class="qui-texte">
      ${surtitre(c.t('accueil.qui.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.qui.titre1')} <em>${c.t('accueil.qui.titre2')}</em></h2>
      <p class="qui-intro">${c.t('accueil.qui.texte')}</p>
      ${c.lien('parcours', { classe: 'lien-fleche', texte: c.t('accueil.qui.lien') })}
    </div>
  </div>
  <div class="conteneur frise" role="region" aria-label="${c.s('accueil.qui.region')}">
    <svg class="frise-trait" viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M0 20 C 200 20, 260 6, 400 14 S 640 34, 800 20 S 1050 8, 1200 20" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    <ol class="frise-liste" data-anime="cascade">
      ${c.donnees.parcours.map((p) => html`<li class="frise-etape"><p class="frise-repere">${p.repere}</p><h3>${p.titre}</h3><p>${p.texte}</p></li>`)}
    </ol>
  </div>
</section>

<section class="avis bande-sombre" id="avis">
  <div class="conteneur avis-grille">
    <div class="avis-chiffres">
      ${surtitre(c.t('accueil.avis.surtitre'))}
      <p class="avis-nombre"><strong class="chiffre" data-compteur="91">91</strong> <span>${c.t('accueil.avis.nombre')}</span></p>
      <p class="avis-note"><strong class="chiffre">5/5</strong> <span>${c.t('accueil.avis.note')}</span></p>
      <svg class="avis-fil" viewBox="0 0 320 60" aria-hidden="true" data-visuel data-fx="trace"><path d="M4 40 C 60 40, 80 10, 120 16 C 160 22, 140 52, 118 44 C 96 36, 140 6, 180 22 C 220 38, 260 30, 316 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
      <p class="avis-date">${c.t('accueil.avis.date')}</p>
      ${resalib(c, 'bouton bouton--clair', c.t('accueil.avis.lien'))}
    </div>
    <div>
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.avis.titre')}</h2>
      ${temoignages(c)}
      <p class="avis-source">${c.t('accueil.avis.source')}</p>
    </div>
  </div>
</section>

<section class="fin-cabinet" id="cabinet">
  <div class="conteneur fin-grille">
    <div class="fin-texte">
      ${surtitre(c.t('accueil.fin.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('accueil.fin.titre1')} <em>${c.t('accueil.fin.titre2')}</em></h2>
      <p>${c.t('accueil.fin.texte')}</p>
      <p class="fin-actions">${resalib(c)} ${appeler(c)}</p>
      ${c.lien('rendez-vous', { ancre: 'infos', classe: 'lien-fleche', texte: c.t('accueil.fin.acces') })}
    </div>
    <div class="fin-visuels">
      ${c.media({ nom: 'cabinet', alt: c.s('accueil.fin.alt'), classe: 'fin-media', ratio: '4 / 5', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-anime="rideau"' })}
      ${plan(c, c.s('accueil.fin.plan'))}
    </div>
  </div>
</section>
`;
