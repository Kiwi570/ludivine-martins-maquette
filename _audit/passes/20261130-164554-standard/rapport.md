# Rapport d’audit

Projet : `ludivine-martins-maquette` · 30/11/2026 18:04:02 · 18 min · 6 page(s) · audit standard

## Résumé

- Statut : **4 échec(s)**
- Passe : `20261130-164554-standard` · version ?v=1
- Échecs : **4**
- À regarder : **25**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (66), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (13), liens vers la page en cours (5), changements de hauteur (5), tient dans l’écran (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (4), souris immobile (5), vitesse (5), captures (1)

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

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-162833-rapide-cible | rapide | /,/kinesiologie,/raconte-moi-mon-histoire,/accompagnement-parental,/rendez-vous | toutes | 23 | 48 | 1 | échecs |
| **20261130-164554-standard** (celle-ci) | standard | toutes | toutes | 4 | 25 | 1 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (2)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > div.ouv-actions:nth-of-type(2) > p.info-cle:nth-of-type(2) « Séance dès 70 € · 91 avis, 5/5 sur Resalib » _(320×568 normal, 320×568 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-texte > p.info-cle:nth-of-type(4) « 06 25 62 78 25 · 6 rue de la Seille, 76000 Rouen » _(320×568 normal, 320×568 sansJs)_

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — div.qui-portrait:nth-of-type(1) > figure.media.qui-media > picture > img « Portrait de Ludivine Martins » — portrait-2 (faible, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/404` — section#debut > div.conteneur.introuvable-texte > p.introuvable-code:nth-of-type(1) « 404 » — avec section#debut > div.conteneur.introuvable-texte > h1.ouv-titre.ouv-titre--page « Ce fil-là s’est un peu emmêlé. » _(320×568 normal, 844×390 normal, 390×844 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, +5)_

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

- **section sans visuel** — `/` — section#avis « Ils en parlent 91 avis 5/5 note moyenne sur Resali » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#trois-temps « Comment ça se passe Trois temps, à votre rythme. 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/accompagnement-parental` — section#moments « Les moments difficiles Quand le quotidien devient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/accompagnement-parental` — section#etapes « Comment on avance Trois étapes, ensemble. 1 État d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/accompagnement-parental` — section#temoignages « Témoignages Ils sont venus souffler un peu. « Les  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/accompagnement-parental` — section#rendez-vous-final « Et si vous preniez ce temps ? Une séance d’1 h à 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 390×844 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/kinesiologie` — section#motifs « Pour quoi consulter ? Ce qui amène au cabinet. Émo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/kinesiologie` — section#deroule « Le déroulé Une séance pas à pas. 1 Un premier écha » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/kinesiologie` — section#tarifs « Durée et tarifs Deux formats de séance. Nourrisson » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/kinesiologie` — section#rendez-vous-final « On en parle ? Un premier échange permet de voir en » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#principe « Le principe « Dès la conception, un bébé est une v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, +1)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#seance « La séance Une heure, ensemble. Un seul enfant par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#rendez-vous-final « Racontez-moi. Une question sur l’approche, l’âge d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rendez-vous` — section#message « Par message Trois questions, et c’est envoyé. 1. P » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Séance Durée Tarif Kiné » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/rendez-vous` — section#infos « Bon à savoir Infos pratiques. Paiement Espèces, ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Kinésiologie, adulte 1  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 50 ms (différence 21 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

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
- Audit standard : étapes lourdes sur /, /accompagnement-parental, /kinesiologie, /raconte-moi-mon-histoire, /rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2789 ms depuis le premier octet
- Ouverture /accompagnement-parental (1366×768) : 2718 ms depuis le premier octet
- Ouverture /kinesiologie (1366×768) : 2681 ms depuis le premier octet
- Ouverture /raconte-moi-mon-histoire (1366×768) : 2796 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2829 ms depuis le premier octet
- Ouverture / (390×844) : 2722 ms depuis le premier octet
- Ouverture /accompagnement-parental (390×844) : 2698 ms depuis le premier octet
- Ouverture /kinesiologie (390×844) : 2706 ms depuis le premier octet
- Ouverture /raconte-moi-mon-histoire (390×844) : 2742 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2862 ms depuis le premier octet
- Bords de l’écran : 497 images d’intro, 22 de voile et 185 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /accompagnement-parental : aucune section épinglée ou plein écran.
- Tient dans l'écran /kinesiologie : aucune section épinglée ou plein écran.
- Tient dans l'écran /raconte-moi-mon-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 493, tâche la plus longue 0 ms
- Fluidité /accompagnement-parental 1366×768 (molette) : 0 % d'images lentes sur 228, tâche la plus longue 0 ms
- Fluidité /kinesiologie 1366×768 (molette) : 0 % d'images lentes sur 236, tâche la plus longue 52 ms
- Fluidité /raconte-moi-mon-histoire 1366×768 (molette) : 0 % d'images lentes sur 279, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 233, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- Fluidité /accompagnement-parental 390×844 (doigt) : 0 % d'images lentes sur 1359, tâche la plus longue 0 ms
- Fluidité /kinesiologie 390×844 (doigt) : 0 % d'images lentes sur 1371, tâche la plus longue 0 ms
- Fluidité /raconte-moi-mon-histoire 390×844 (doigt) : 0 % d'images lentes sur 1344, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1362, tâche la plus longue 0 ms
- Vitesse / : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /accompagnement-parental : 0.33 s de calcul au chargement (téléphone ralenti).
- Vitesse /kinesiologie : 0.39 s de calcul au chargement (téléphone ralenti).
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
node _audit/audit.mjs --pages=/,/404 --seulement=fichiers,mesures
```
