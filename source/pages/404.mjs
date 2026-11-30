/* Page 404 : la pelote de fil rouge déroulée. Une seule version. */
import { html } from '../../outils/gabarit.mjs';
import { resalib } from '../gabarits/composants.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable ecran" id="debut">
  ${c.media({ nom: 'grok/404', alt: c.s('introuvable.alt'), cadrage: '55% 60%', priorite: true, classe: 'introuvable-media', sizes: '100vw', attrs: 'data-iris-centre data-fx="zoom"' })}
  <div class="conteneur introuvable-texte">
    <p class="introuvable-code" aria-hidden="true">404</p>
    <h1 class="ouv-titre ouv-titre--page" data-anime="lignes">${c.t('introuvable.titre')}</h1>
    <p data-anime>${c.t('introuvable.texte')}</p>
    <p class="ouv-boutons" data-anime>${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })} ${c.lien('rendez-vous', { classe: 'bouton bouton--contour', texte: c.t('introuvable.rdv') })}</p>
    <p class="info-cle" data-info-cle data-anime>${c.site.contact.telephone} · ${c.site.contact.adresse}</p>
  </div>
</section>
`;
