# Rapport d’audit

Projet : `ludivine-martins-maquette` · 30/11/2026 21:09:44 · 30 min · 8 page(s) · audit complet

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261130-193952-complet` · version ?v=2
- Échecs : **8**
- À regarder : **29**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (312), balayage (7), films d’ouverture (14), films de transition (14), bords de l’écran (8), intro accélérable et passable (7), menu (1), clavier (8), liens et boutons (8), liens profonds (16), liens vers la page en cours (7), changements de hauteur (7), tient dans l’écran (8), fluidité (14), défilement selon l’appareil (5), mouvement (14), effets du plan (5), souris immobile (7), vitesse (7), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 7 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=2)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-193223-rapide-cible | rapide | /soins-complementaires,/parcours | toutes | 6 | 12 | 1 | échecs |
| **20261130-193952-complet** (celle-ci) | complet | toutes | toutes | 8 | 29 | 1 | échecs |

## Échecs

### zone tactile sous 44 px (8)

- **zone tactile sous 44 px** — `/` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/404` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/accompagnement-parental` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/kinesiologie` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/parcours` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/raconte-moi-mon-histoire` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/rendez-vous` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_
- **zone tactile sous 44 px** — `/soins-complementaires` — nav > ul > li:nth-of-type(4) > a « Soins » — 39 × 44 px _(1024×768 normal, 1024×768 sansJs, 1024×768 sansWebgl)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (22)

- **section sans visuel** — `/` — section#trois-temps « Comment ça se passe Trois temps, à votre rythme. 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/` — section#avis « Ils en parlent 91 avis 5/5 note moyenne sur Resali » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/accompagnement-parental` — section#moments « Les moments difficiles Quand le quotidien devient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/accompagnement-parental` — section#etapes « Comment on avance Trois étapes, ensemble. 1 État d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/accompagnement-parental` — section#temoignages « Témoignages Ils sont venus souffler un peu. « Les  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/accompagnement-parental` — section#rendez-vous-final « Et si vous preniez ce temps ? Une séance d’1 h à 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#motifs « Pour quoi consulter ? Ce qui amène au cabinet. Émo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#deroule « Le déroulé Une séance pas à pas. 1 Un premier écha » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#tarifs « Durée et tarifs Deux formats de séance. Nourrisson » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#rendez-vous-final « On en parle ? Un premier échange permet de voir en » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/parcours` — section#apport « Ce que j’apporte Écouter, puis outiller. En séance » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/parcours` — section#engagement « Un engagement clair Membre du Syndicat National de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/parcours` — section#rendez-vous-final « Faisons connaissance. Un premier échange, par télé » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#principe « Le principe « Dès la conception, un bébé est une v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 320×568 sansJs, +9)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#seance « La séance Une heure, ensemble. Un seul enfant par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#rendez-vous-final « Racontez-moi. Une question sur l’approche, l’âge d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/rendez-vous` — section#message « Par message Trois questions, et c’est envoyé. 1. P » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Kinésiologie, adulte 1  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/rendez-vous` — section#infos « Bon à savoir Infos pratiques. Paiement Espèces, ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Séance Durée Tarif Kiné » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, 1366×768 normal, +24)_
- **section sans visuel** — `/soins-complementaires` — section#bon-a-savoir « Bon à savoir Ces soins se font habillé, en tenue c » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/soins-complementaires` — section#rendez-vous-final « Lequel choisir ? Dans le doute, on en parle avant  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_

### transition : changement brusque (1)

- **transition : changement brusque** — `/kinesiologie → /raconte-moi-mon-histoire` — à 1333 ms (différence 21 %) (films/transition-kinesiologie-vers-raconte-moi-mon-histoire-1366.png) _(1366×768 film)_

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

- Numéro de version des fichiers : ?v=2
- Journal v2 : 0 étape(s) notée(s), 0 min de travail, 0 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2763 ms depuis le premier octet
- Ouverture /accompagnement-parental (1366×768) : 2712 ms depuis le premier octet
- Ouverture /kinesiologie (1366×768) : 2685 ms depuis le premier octet
- Ouverture /parcours (1366×768) : 2723 ms depuis le premier octet
- Ouverture /raconte-moi-mon-histoire (1366×768) : 2815 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2849 ms depuis le premier octet
- Ouverture /soins-complementaires (1366×768) : 2826 ms depuis le premier octet
- film de l'ouverture /soins-complementaires 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture / (390×844) : 2710 ms depuis le premier octet
- film de l'ouverture / 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /accompagnement-parental (390×844) : 2730 ms depuis le premier octet
- film de l'ouverture /accompagnement-parental 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /kinesiologie (390×844) : 2729 ms depuis le premier octet
- Ouverture /parcours (390×844) : 2700 ms depuis le premier octet
- Ouverture /raconte-moi-mon-histoire (390×844) : 2798 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2846 ms depuis le premier octet
- Ouverture /soins-complementaires (390×844) : 2872 ms depuis le premier octet
- film de l'ouverture /soins-complementaires 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran /kinesiologie 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 663 images d’intro, 25 de voile et 264 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /accompagnement-parental : aucune section épinglée ou plein écran.
- Tient dans l'écran /kinesiologie : aucune section épinglée ou plein écran.
- Tient dans l'écran /parcours : aucune section épinglée ou plein écran.
- Tient dans l'écran /raconte-moi-mon-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Tient dans l'écran /soins-complementaires : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 484, tâche la plus longue 0 ms
- Fluidité /accompagnement-parental 1366×768 (molette) : 0 % d'images lentes sur 225, tâche la plus longue 0 ms
- Fluidité /kinesiologie 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /parcours 1366×768 (molette) : 0 % d'images lentes sur 286, tâche la plus longue 0 ms
- Fluidité /raconte-moi-mon-histoire 1366×768 (molette) : 0 % d'images lentes sur 279, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 214, tâche la plus longue 0 ms
- Fluidité /soins-complementaires 1366×768 (molette) : 0 % d'images lentes sur 222, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1353, tâche la plus longue 0 ms
- Fluidité /accompagnement-parental 390×844 (doigt) : 0 % d'images lentes sur 1363, tâche la plus longue 0 ms
- Fluidité /kinesiologie 390×844 (doigt) : 0 % d'images lentes sur 1351, tâche la plus longue 0 ms
- Fluidité /parcours 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /raconte-moi-mon-histoire 390×844 (doigt) : 0 % d'images lentes sur 1336, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Fluidité /soins-complementaires 390×844 (doigt) : 0 % d'images lentes sur 1350, tâche la plus longue 0 ms
- Vitesse / : 0.47 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnement-parental : 0.29 s de calcul au chargement (téléphone ralenti).
- Vitesse /kinesiologie : 0.27 s de calcul au chargement (téléphone ralenti).
- Vitesse /parcours : 0.36 s de calcul au chargement (téléphone ralenti).
- Vitesse /raconte-moi-mon-histoire : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /soins-complementaires : 0.36 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/accompagnement-parental,/kinesiologie,/parcours,/raconte-moi-mon-histoire,/rendez-vous,/soins-complementaires --seulement=fichiers,mesures
```
