/* Rendez-vous : grand titre et numéro en très grand, trois façons de réserver, formulaire simulé en étapes, tarifs, infos, accès. */
import { html, brut } from '../../outils/gabarit.mjs';
import { surtitre, resalib, tableauTarifs, plan } from '../gabarits/composants.mjs';

export const page = { cle: 'rendez-vous', fichier: 'rendez-vous', imagePartage: 'grok/accueil-seance' };

const ico = {
  moi: '<circle cx="16" cy="11" r="5"/><path d="M6 27c1-6 5-9 10-9s9 3 10 9"/>',
  enfant: '<circle cx="12" cy="10" r="4"/><circle cx="22" cy="14" r="3"/><path d="M4 27c1-5 4-8 8-8s7 3 8 8M18 27c.5-3 2-5 4-5s3.5 2 4 5"/>',
  bebe: '<circle cx="16" cy="13" r="7"/><path d="M13 13h.5M19 13h.5M14 17c1 1 3 1 4 0M9 26c2-3 4-4 7-4s5 1 7 4"/>',
  enceinte: '<circle cx="15" cy="7" r="3.5"/><path d="M13 12c-2 4-2 9 0 15M15 12c4 2 7 6 6 10-1 3-4 4-6 5"/>',
  parent: '<circle cx="11" cy="9" r="4"/><circle cx="22" cy="12" r="3"/><path d="M3 27c1-6 4-9 8-9 3 0 5 1 6 3M17 27c.5-3 2.5-5 5-5s4.5 2 5 5"/>',
  fil: '<path d="M4 20c6 0 8-10 13-9s2 11-3 9 4-12 9-7 3 7 5 7"/>',
};
const carte = (name, value, titre, texte, icone, requis = false) => html`<label class="fpe__carte"><input type="radio" name="${name}" value="${value}"${brut(requis ? ' required' : '')}>
  <svg class="fpe__icone" viewBox="0 0 32 32" aria-hidden="true">${brut(icone)}</svg>
  <span class="fpe__carte-titre">${titre}</span>${texte ? html`<span class="fpe__carte-texte">${texte}</span>` : ''}</label>`;

export default (c) => html`
<section class="ouv-rdv" id="debut">
  <div class="conteneur ouv-rdv-grille">
    <div class="ouv-rdv-texte">
      ${surtitre(c.t('rdv.ouv.surtitre'), 'data-anime="gsap"')}
      <h1 class="ouv-titre ouv-titre--page" data-anime="gsap">
        <span class="l-m"><span class="l">${c.t('rdv.ouv.titre1')}</span></span>
        <span class="l-m"><span class="l"><em>${c.t('rdv.ouv.titre2')}</em></span></span>
      </h1>
      <p class="ouv-intro masque-ecran-bas" data-anime="gsap">${c.t('rdv.ouv.texte')}</p>
      <div class="ouv-tel" data-anime="gsap" data-effet="numero">
        <p class="ouv-tel-label">${c.t('rdv.ouv.telLabel')}</p>
        <a class="ouv-tel-numero" href="tel:${c.site.contact.telephoneLien}" data-action-principale>${c.site.contact.telephone.split(' ').map((g) => html`<span class="tel-groupe"><span>${g}</span></span> `)}</a>
      </div>
      <p class="info-cle" data-info-cle data-anime="gsap"><span data-prix>${c.t('rdv.ouv.info')}</span></p>
    </div>
    ${c.media({ nom: 'cabinet', alt: c.s('rdv.ouv.alt'), cadrage: '50% 50%', priorite: true, classe: 'ouv-rdv-media arche ouv-zoom', sizes: '(max-width: 760px) 70vw, 34vw', attrs: 'data-iris-centre data-effet="respire"' })}
  </div>
  <div class="conteneur facons" id="reserver">
    <h2 class="visuellement-cache">${c.t('rdv.facons.titre')}</h2>
    <ul class="facons-liste" data-anime="cascade">
      <li class="facon facon--principale"><h3>${c.t('rdv.facons.f1')}</h3><p>${c.t('rdv.facons.f1t')}</p>${resalib(c, 'bouton', c.t('commun.resalib'))}</li>
      <li class="facon"><h3>${c.t('rdv.facons.f2')}</h3><p>${c.t('rdv.facons.f2t')}</p><a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')}</a></li>
      <li class="facon"><h3>${c.t('rdv.facons.f3')}</h3><p>${c.t('rdv.facons.f3t')}</p><a class="bouton bouton--contour" href="#message" data-sans-transition>${c.t('rdv.facons.f3lien')}</a></li>
    </ul>
  </div>
</section>

<section class="message bande-argile" id="message">
  <div class="conteneur message-grille">
    <div class="message-tete">
      ${surtitre(c.t('rdv.form.surtitre'))}
      <h2 class="titre-section" data-anime="lignes">${c.t('rdv.form.titre')}</h2>
      <p>${c.t('rdv.form.deroule')}</p>
      <p class="message-note">${c.t('rdv.form.simule')}</p>
      <svg class="message-fil" viewBox="0 0 300 60" aria-hidden="true" data-visuel data-fx="trace"><path d="M4 40 C 60 40, 80 10, 120 16 C 160 22, 140 52, 118 44 C 96 36, 140 6, 180 22 C 220 38, 260 30, 296 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
    </div>
    <div class="fpe" data-module="formulaire-par-etapes" id="formulaire" data-anime>
      <div class="fpe__carton">
        <form class="fpe__form" action="#" method="post" novalidate>
          <div class="fpe__progression"><ol class="fpe__reperes" aria-label="Progression"></ol><div class="fpe__barre" aria-hidden="true"><span></span></div><p class="fpe__etat" aria-live="polite"></p></div>
          <fieldset class="fpe__etape" data-etape="Pour qui">
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('rdv.form.q1')}</h3></legend>
            <div class="fpe__groupe fpe__cartes" data-libelle="Pour qui">
              ${carte('pour', 'moi', c.t('rdv.form.q1a'), '', ico.moi, true)}
              ${carte('pour', 'enfant', c.t('rdv.form.q1b'), '', ico.enfant)}
              ${carte('pour', 'bebe', c.t('rdv.form.q1c'), '', ico.bebe)}
              ${carte('pour', 'grossesse', c.t('rdv.form.q1d'), '', ico.enceinte)}
              ${carte('pour', 'parent', c.t('rdv.form.q1e'), '', ico.parent)}
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="Approche">
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('rdv.form.q2')}</h3></legend>
            <div class="fpe__groupe fpe__puces" data-libelle="Approche">
              <label class="fpe__puce"><input type="radio" name="approche" value="je-ne-sais-pas" required><span class="fpe__choix-texte">${c.t('rdv.form.q2a')}</span></label>
              ${[['kinesiologie', 'Kinésiologie'], ['raconte', 'Raconte-moi mon histoire'], ['parentalite', 'Accompagnement parental'], ['cellrelease', 'CellRelease®'], ['lahochi', 'LaHoChi'], ['cranio', 'Réflexologie crânio-sacrée']].map(([v, t]) => html`<label class="fpe__puce"><input type="radio" name="approche" value="${v}"><span class="fpe__choix-texte">${t}</span></label>`)}
            </div>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="Coordonnées">
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('rdv.form.q3')}</h3></legend>
            <div class="fpe__grille">
              <div class="fpe__champ"><label for="fpe-nom">${c.t('rdv.form.nom')} <i aria-hidden="true">*</i></label><input id="fpe-nom" name="nom" autocomplete="name" required data-message="${c.s('rdv.form.erreurNom')}"></div>
              <div class="fpe__champ"><label for="fpe-tel">${c.t('rdv.form.tel')} <i aria-hidden="true">*</i></label><input id="fpe-tel" name="tel" type="tel" inputmode="tel" autocomplete="tel" required pattern="[0-9 +().\\-]{10,20}" data-message="${c.s('rdv.form.erreurTel')}"></div>
              <div class="fpe__champ fpe__champ--large"><label for="fpe-email">${c.t('rdv.form.email')}</label><input id="fpe-email" name="email" type="email" autocomplete="email" data-message="${c.s('rdv.form.erreurEmail')}"></div>
              <div class="fpe__champ fpe__champ--large"><label for="fpe-message">${c.t('rdv.form.message')}</label><textarea id="fpe-message" name="message" rows="3"></textarea></div>
            </div>
            <p class="fpe__aide mention-donnees">${c.t('rdv.form.donnees')} ${c.t('commun.confidentialite')} · ${c.t('commun.aCompleter')}.</p>
          </fieldset>
          <fieldset class="fpe__etape" data-etape="Récapitulatif" data-recap>
            <legend class="fpe__legende"><h3 class="fpe__titre">${c.t('rdv.form.recap')}</h3></legend>
            <div class="fpe__recap"><p>…</p></div>
          </fieldset>
          <div class="fpe__nav">
            <button class="fpe__bouton fpe__bouton--ligne" type="button" data-precedent>${c.t('rdv.form.precedent')}</button>
            <button class="fpe__bouton" type="button" data-suivant data-retour="Revenir au récapitulatif">${c.t('rdv.form.suivant')}</button>
            <button class="fpe__bouton" type="submit">${c.t('rdv.form.envoyer')}</button>
          </div>
        </form>
        <div class="fpe__fin" hidden>
          <svg class="fpe__coche" viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="28"/><path d="M20 33l8 8 16-17"/></svg>
          <h3>Merci, votre demande est prête.</h3>
          <p data-resume></p>
          <p>${c.t('rdv.form.simule')}</p>
          <div class="fpe__fin-actions"><button class="fpe__bouton fpe__bouton--ligne" type="button" data-recommencer>Nouvelle demande</button></div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="tarifs-section conteneur" id="tarifs">
  <div class="tarifs-tete">
    ${surtitre(c.t('rdv.tarifs.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('rdv.tarifs.titre')}</h2>
    <svg class="tarifs-fil" viewBox="0 0 300 60" aria-hidden="true" data-visuel data-fx="trace"><path d="M4 30 C 60 30, 90 8, 130 14 C 170 20, 150 50, 128 42 C 106 34, 150 6, 190 20 C 230 34, 260 30, 296 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
  </div>
  <div data-anime>${tableauTarifs(c)}</div>
</section>

<section class="infos bande-argile" id="infos">
  <div class="conteneur">
    ${surtitre(c.t('rdv.infos.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('rdv.infos.titre')}</h2>
    <dl class="infos-grille" data-anime="cascade">
      ${['paiement', 'mutuelle', 'annulation', 'tenue'].map((k) => html`<div class="info"><dt>${c.t(`rdv.infos.${k}`)}</dt><dd>${c.t(`rdv.infos.${k}T`)}</dd></div>`)}
    </dl>
    <p class="infos-avert">${c.t('commun.avertissement')}</p>
  </div>
</section>

<section class="acces conteneur" id="acces">
  <div class="acces-texte">
    ${surtitre(c.t('rdv.acces.surtitre'))}
    <h2 class="titre-section" data-anime="lignes">${c.t('rdv.acces.titre')}</h2>
    <p class="acces-adresse"><strong>${c.site.contact.adresse}</strong><br>${c.t('rdv.acces.texte')}</p>
    <p><a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a><br><span class="courriel">${c.site.contact.email}</span></p>
    <p class="fin-actions">${resalib(c)}</p>
  </div>
  <div class="acces-visuels">
    ${plan(c, c.s('rdv.acces.plan'))}
    ${c.media({ nom: 'salle-attente', alt: c.s('rdv.acces.alt'), classe: 'acces-media', ratio: '4 / 3', sizes: '(max-width: 760px) 92vw, 30vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>
`;
