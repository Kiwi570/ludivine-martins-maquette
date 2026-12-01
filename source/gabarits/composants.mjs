/* Composants partagés par toutes les pages : un seul système (surtitres, appel final, tarifs, témoignages, plan). */
import { html, brut } from '../../outils/gabarit.mjs';

const prix = (n) => `${n} €`;

export const surtitre = (texte, attrs = '') => html`<p class="surtitre"${brut(attrs ? ' ' + attrs : '')}><span class="surtitre-fil" aria-hidden="true"></span>${texte}</p>`;

/* Lien externe vers la vraie prise de rendez-vous (nouvel onglet). */
export const resalib = (c, classe = 'bouton', texte) => html`<a class="${classe}" href="${c.site.contact.resalib}" target="_blank" rel="noopener" aria-label="${c.s('commun.resalibLabel')}" data-survol="magnetique">${texte ?? c.t('commun.resalib')}<svg class="icone-sortie" viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3h8v8M13 3 4 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></a>`;

export const appeler = (c, classe = 'bouton bouton--contour') => html`<a class="${classe}" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${c.t('commun.appeler')} ${c.site.contact.telephone}</a>`;

/* Fil décoratif qui se trace au défilement (data-fx="trace"). */
export const filTrace = (classe = '') => html`<svg class="fil-trace ${classe}" viewBox="0 0 600 60" preserveAspectRatio="none" aria-hidden="true" data-visuel data-fx="trace"><path d="M2 40 C 120 40, 160 12, 220 18 C 290 26, 250 54, 222 44 C 196 34, 250 8, 310 22 C 380 38, 470 30, 598 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>`;

/* Appel final de chaque page : fond aubergine, le fil qui se trace, Resalib et téléphone. */
export function appelFinal(c, { titre, texte, id = 'rendez-vous-final' }) {
  return html`<section class="appel-final" id="${id}">
  <div class="conteneur appel-grille">
    <div>
      <h2 class="appel-titre" data-anime="lignes">${titre}</h2>
      ${filTrace('appel-fil')}
      <p class="appel-texte">${texte}</p>
    </div>
    <div class="appel-actions" data-anime="cascade">
      ${resalib(c)}
      ${appeler(c)}
      ${c.page.cle !== 'rendez-vous' ? c.lien('rendez-vous', { ancre: 'message', classe: 'lien-fleche', texte: c.t('rdv.facons.f3lien') }) : ''}
    </div>
  </div>
</section>`;
}

export function tableauTarifs(c, { id = '' } = {}) {
  return html`<table class="tarifs"${id ? brut(` id="${id}"`) : ''}>
  <thead><tr><th scope="col">${c.t('rdv.tarifs.seance')}</th><th scope="col">${c.t('rdv.tarifs.duree')}</th><th scope="col" class="num">${c.t('rdv.tarifs.prix')}</th></tr></thead>
  <tbody>${c.donnees.prestations.map((p) => html`<tr><th scope="row">${p.page ? c.lien(p.page, { texte: p.nom, ancre: p.ancre || '' }) : p.nom}</th><td>${p.duree}</td><td class="num"><strong data-prix>${prix(p.prix)}</strong></td></tr>`)}</tbody>
</table>`;
}

export function temoignages(c, classe = '') {
  return html`<ul class="temoignages ${classe}" data-anime="cascade">${c.donnees.temoignages.map((t) => html`<li class="temoignage"><blockquote><p>«&nbsp;${t.texte}&nbsp;»</p></blockquote><p class="temoignage-nom">${t.nom}</p></li>`)}</ul>`;
}

/* Plan indicatif du centre de Rouen : la Seine, quelques rues, le cabinet. Les traits se dessinent au défilement. */
export function plan(c, label) {
  return html`<figure class="plan" data-visuel>
  <svg viewBox="0 0 520 380" role="img" aria-label="${label}">
    <rect width="520" height="380" rx="18" fill="#EDD3CB"/>
    <path d="M-10 318 C 110 290, 220 340, 330 300 S 470 280, 530 300 L 530 400 L -10 400 Z" fill="#DCC1B8"/>
    <g data-fx="trace" fill="none" stroke="#F6E9E4" stroke-linecap="round">
      <path data-fx-trait d="M30 70 L 490 120" stroke-width="10"/>
      <path data-fx-trait d="M60 250 C 180 220, 330 250, 480 220" stroke-width="10"/>
      <path data-fx-trait d="M150 20 L 190 290" stroke-width="8"/>
      <path data-fx-trait d="M330 30 L 300 300" stroke-width="8"/>
      <path data-fx-trait d="M40 160 C 160 150, 300 175, 500 160" stroke-width="6"/>
      <path data-fx-trait d="M240 40 L 250 280" stroke-width="5"/>
    </g>
    <path d="M10 316 C 120 292, 220 336, 330 298 S 470 282, 520 296" fill="none" stroke="#C99E93" stroke-width="2" stroke-dasharray="4 8"/>
    <g class="plan-hdv" data-repere><rect x="262" y="118" width="54" height="30" rx="6" fill="#351B2E" opacity=".18"/></g>
    <g class="plan-pin" data-repere>
      <circle cx="238" cy="178" r="26" fill="#A8283A" opacity=".18"/>
      <circle cx="238" cy="178" r="11" fill="#A8283A"/>
      <circle cx="238" cy="178" r="4" fill="#F6E9E4"/>
    </g>
  </svg>
  <figcaption class="plan-legende"><strong>${c.site.contact.adresse}</strong><span>${c.t('accueil.fin.planNote')} · ${c.site.contact.quartier}</span></figcaption>
</figure>`;
}
