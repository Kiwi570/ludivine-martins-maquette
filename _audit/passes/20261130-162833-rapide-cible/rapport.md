# Rapport d’audit

Projet : `ludivine-martins-maquette` · 30/11/2026 17:44:53 · 16 min · 5 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /,/kinesiologie,/raconte-moi-mon-histoire,/accompagnement-parental,/rendez-vous

## Résumé

- Statut : **23 échec(s)**
- Passe : `20261130-162833-rapide-cible` · version ?v=1
- Échecs : **23**
- À regarder : **48**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (30), films d’ouverture (10), films de transition (10), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (13), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (2), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (4), souris immobile (5), vitesse (5), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 5 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Échecs

### image de partage (5)

- **image de partage** — `accompagnement-parental.html` — fichier introuvable : /assets/partage/parentalite-fr.jpg
- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `kinesiologie.html` — fichier introuvable : /assets/partage/kinesiologie-fr.jpg
- **image de partage** — `raconte-moi-mon-histoire.html` — fichier introuvable : /assets/partage/raconte-moi-mon-histoire-fr.jpg
- **image de partage** — `rendez-vous.html` — fichier introuvable : /assets/partage/rendez-vous-fr.jpg

### textes qui se chevauchent (2)

- **textes qui se chevauchent** — `/` — div.conteneur.avis-grille > div.avis-chiffres:nth-of-type(1) > p.avis-nombre:nth-of-type(2) > strong.chiffre « 91 » — avec div.conteneur.avis-grille > div.avis-chiffres:nth-of-type(1) > p.avis-note:nth-of-type(3) > strong.chiffre « 5/5 » _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **textes qui se chevauchent** — `/accompagnement-parental` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — avec section#debut > div.conteneur.ouv-plein-texte > div.ouv-plein-carte > p.surtitre:nth-of-type(1) « Accompagnement parental à Rouen » _(320×568 sansJs)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — div.qui-portrait:nth-of-type(1) > figure.media.qui-media > picture > img « Portrait de Ludivine Martins » — portrait-2 (faible, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### débordement horizontal (7)

- **débordement horizontal** — `/` — section#valeurs > div > p:nth-of-type(1) > span:nth-of-type(11) « Bienveillance » — page large de 1991 px pour un écran de 1560 px _(390×844 sansJs)_
- **débordement horizontal** — `/` — section#valeurs > div > p:nth-of-type(1) > span.valeurs-noeud:nth-of-type(12) « ∞ » — dépasse aussi à droite _(390×844 sansJs, 320×568 sansJs)_
- **débordement horizontal** — `/` — section#valeurs > div > p:nth-of-type(2) > span:nth-of-type(13) « Confiance » — dépasse aussi à droite _(390×844 sansJs)_
- **débordement horizontal** — `/` — section#valeurs > div > p:nth-of-type(2) > span.valeurs-noeud:nth-of-type(14) « ∞ » — dépasse aussi à droite _(390×844 sansJs)_
- **débordement horizontal** — `/` — section#valeurs > div > p:nth-of-type(1) > span.italique:nth-of-type(9) « Non-jugement » — page large de 1847 px pour un écran de 1280 px _(320×568 sansJs)_
- **débordement horizontal** — `/` — section#valeurs > div > p:nth-of-type(1) > span.valeurs-noeud:nth-of-type(10) « ∞ » — dépasse aussi à droite _(320×568 sansJs)_
- **débordement horizontal** — `/` — section#valeurs > div > p:nth-of-type(1) > span:nth-of-type(11) « Bienveillance » — dépasse aussi à droite _(320×568 sansJs)_

### texte coupé (1)

- **texte coupé** — `/` — ul.soins-grille > li.soin:nth-of-type(1) > div.soin-texte > h3 « Accompagnement parental » — coupé par section#soins > ul.soins-grille > li.soin:nth-of-type(1) « Illustration générée Accompagnement parental 75 €  » _(320×568 sansJs)_

### premier écran : titre hors de l’écran (1)

- **premier écran : titre hors de l’écran** — `/accompagnement-parental` — section#debut > div.conteneur.ouv-plein-texte > div.ouv-plein-carte > h1.ouv-titre.ouv-titre--page « Un espace pour souffler et se retrouver. » — haut 356 px, bas 543 px, zone 65–490 px _(320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/accompagnement-parental` — div.ouv-plein-carte > div.ouv-actions > p.ouv-boutons:nth-of-type(1) > a.bouton « Prendre rendez-vous » _(320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/accompagnement-parental` — div.conteneur.ouv-plein-texte > div.ouv-plein-carte > div.ouv-actions > p.info-cle:nth-of-type(2) « Séance 1 h à 1 h 15 · 75 € » _(320×568 sansJs)_

### ne tient pas dans l’écran (3)

- **ne tient pas dans l’écran** — `/` — section#seance > div > p.seance-mots:nth-of-type(1) « Une séance, en douceur. » — coupé en bas de 4 px (à 4 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#seance > div > p.seance-mots:nth-of-type(1) « Une séance, en douceur. » — coupé en bas de 4 px (à 50 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_
- **ne tient pas dans l’écran** — `/` — section#seance > div > p.seance-mots:nth-of-type(1) « Une séance, en douceur. » — coupé en bas de 4 px (à 96 % de la scène) _(1000×560 épinglé, 1366×768 épinglé)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/accompagnement-parental` — section#debut.ouv-plein.ecran — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou effet du projet marqué data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### beauté des images (1)

- **beauté des images** — 4 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : portrait, portrait-2, cabinet, salle-attente

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (17)

- **section sans visuel** — `/` — section#trois-temps « Comment ça se passe Trois temps, à votre rythme. 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#avis « Ils en parlent 91 avis 5/5 note moyenne sur Resali » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 390×844 sansJs, 844×390 normal, 320×568 sansJs)_
- **section sans visuel** — `/accompagnement-parental` — section#moments « Les moments difficiles Quand le quotidien devient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/accompagnement-parental` — section#etapes « Comment on avance Trois étapes, ensemble. 1 État d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/accompagnement-parental` — section#temoignages « Témoignages Ils sont venus souffler un peu. « Les  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/accompagnement-parental` — section#rendez-vous-final « Et si vous preniez ce temps ? Une séance d’1 h à 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 844×390 normal, 1366×768 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/kinesiologie` — section#motifs « Pour quoi consulter ? Ce qui amène au cabinet. Émo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/kinesiologie` — section#deroule « Le déroulé Une séance pas à pas. 1 Un premier écha » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/kinesiologie` — section#tarifs « Durée et tarifs Deux formats de séance. Nourrisson » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/kinesiologie` — section#rendez-vous-final « On en parle ? Un premier échange permet de voir en » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 844×390 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#principe « Le principe « Dès la conception, un bébé est une v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#seance « La séance Une heure, ensemble. Un seul enfant par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#rendez-vous-final « Racontez-moi. Une question sur l’approche, l’âge d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rendez-vous` — section#message « Par message Trois questions, et c’est envoyé. 1. P » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Kinésiologie, adulte 1  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rendez-vous` — section#infos « Bon à savoir Infos pratiques. Paiement Espèces, ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 1366×768 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Séance Durée Tarif Kiné » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 844×390 normal)_

### texte de contenu sous 13 px (ordinateur) (23)

- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.consulter-cartes > li.consulter-carte:nth-of-type(1) > figure.media.consulter-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.consulter-cartes > li.consulter-carte:nth-of-type(2) > figure.media.consulter-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.consulter-cartes > li.consulter-carte:nth-of-type(3) > figure.media.consulter-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.approches-grille:nth-of-type(2) > article.approche:nth-of-type(1) > figure.media.approche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.approches-grille:nth-of-type(2) > article.approche.approche--b:nth-of-type(2) > figure.media.approche-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#seance > div > figure.media.seance-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ages-rangee > li.age:nth-of-type(1) > figure.media.age-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ages-rangee > li.age:nth-of-type(2) > figure.media.age-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ages-rangee > li.age:nth-of-type(3) > figure.media.age-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ages-rangee > li.age:nth-of-type(4) > figure.media.age-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ages-rangee > li.age:nth-of-type(5) > figure.media.age-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.ages-rangee > li.age:nth-of-type(6) > figure.media.age-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.soins-grille > li.soin:nth-of-type(1) > figure.media.soin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.soins-grille > li.soin:nth-of-type(2) > figure.media.soin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.soins-grille > li.soin:nth-of-type(3) > figure.media.soin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.soins-grille > li.soin:nth-of-type(4) > figure.media.soin-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 390×844 sansJs, 320×568 sansJs)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnement-parental` — section#debut > figure.media.ouv-plein-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/accompagnement-parental` — section#outils > figure.media.outils-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/kinesiologie` — section#debut > figure.media.ouv-scindee-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/kinesiologie` — section#principe > figure.media.cause-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/raconte-moi-mon-histoire` — section#supports > figure.media.supports-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/raconte-moi-mon-histoire` — section#pour-qui > div.pour-grille:nth-of-type(2) > figure.media.pour-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/rendez-vous` — div.fpe__carton > form.fpe__form > div.fpe__progression:nth-of-type(1) > p.fpe__etat « ÉTAPE 1 SUR 4 · POUR QUI » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 76 ms (différence 21 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### effet qui ne bouge pas au défilement (1)

- **effet qui ne bouge pas au défilement** — `/` — ul.ages-rangee — rangee : il ne bouge ni au défilement ni tout seul à cette taille (effet au survol, au clic, ou réservé à l'ordinateur ?) ; il ne compte pas comme effet de section _(390×844 normal)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 24 min de travail pour 35 min de budget, 8 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /, /accompagnement-parental, /kinesiologie, /raconte-moi-mon-histoire, /rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2747 ms depuis le premier octet
- Ouverture /accompagnement-parental (1366×768) : 2690 ms depuis le premier octet
- Ouverture /kinesiologie (1366×768) : 2665 ms depuis le premier octet
- Ouverture /raconte-moi-mon-histoire (1366×768) : 2748 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2798 ms depuis le premier octet
- film de l'ouverture /rendez-vous 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2741 ms depuis le premier octet
- Ouverture /accompagnement-parental (390×844) : 2689 ms depuis le premier octet
- film de l'ouverture /accompagnement-parental 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /kinesiologie (390×844) : 2706 ms depuis le premier octet
- film de l'ouverture /kinesiologie 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /raconte-moi-mon-histoire (390×844) : 2755 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2848 ms depuis le premier octet
- Bords de l’écran : 417 images d’intro, 16 de voile et 160 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /accompagnement-parental : aucune section épinglée ou plein écran.
- Tient dans l'écran /kinesiologie : aucune section épinglée ou plein écran.
- Tient dans l'écran /raconte-moi-mon-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 483, tâche la plus longue 0 ms
- Fluidité /accompagnement-parental 1366×768 (molette) : 0 % d'images lentes sur 223, tâche la plus longue 0 ms
- Fluidité /kinesiologie 1366×768 (molette) : 0 % d'images lentes sur 237, tâche la plus longue 0 ms
- Fluidité /raconte-moi-mon-histoire 1366×768 (molette) : 0 % d'images lentes sur 278, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 229, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1372, tâche la plus longue 0 ms
- Fluidité /accompagnement-parental 390×844 (doigt) : 0 % d'images lentes sur 1369, tâche la plus longue 0 ms
- Fluidité /kinesiologie 390×844 (doigt) : 0 % d'images lentes sur 1360, tâche la plus longue 0 ms
- Fluidité /raconte-moi-mon-histoire 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1358, tâche la plus longue 0 ms
- Vitesse / : 0.42 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnement-parental : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /kinesiologie : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /raconte-moi-mon-histoire : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.33 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures,ecran,mouvement
```
