# Rapport d’audit

Projet : `ludivine-martins-maquette` · 30/11/2026 18:52:43 · 6 min · 6 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **6 échec(s)**
- Passe : `20261130-174620-complet-partiel` · version ?v=1
- Échecs : **6**
- À regarder : **17**
- Non lancé : **0**
- Contrôles passés : mesures (234), balayage (5), tient dans l’écran (8)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-162833-rapide-cible | rapide | /,/kinesiologie,/raconte-moi-mon-histoire,/accompagnement-parental,/rendez-vous | toutes | 23 | 48 | 1 | échecs |
| 20261130-164554-standard | standard | toutes | toutes | 4 | 25 | 1 | échecs |
| 20261130-170438-standard-cible-partiel | standard | /,/404 | fichiers, mesures, films | 2 | 5 | 0 | échecs |
| 20261130-170607-standard-cible-partiel | standard | /404 | mesures | 1 | 2 | 0 | échecs |
| 20261130-172756-standard | standard | toutes | toutes | 0 | 23 | 1 | complet |
| **20261130-174620-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 6 | 17 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (3)

- **premier écran : information clé hors de l’écran** — `/` — section#debut > div.ouv-texte:nth-of-type(1) > div.ouv-actions:nth-of-type(2) > p.info-cle:nth-of-type(2) « Séance dès 70 € · 91 avis, 5/5 sur Resalib » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-texte > p.info-cle:nth-of-type(4) « 06 25 62 78 25 · 6 rue de la Seille, 76000 Rouen » _(1000×560 sansJs)_
- **premier écran : information clé hors de l’écran** — `/kinesiologie` — section#debut > div.ouv-scindee-texte > div.ouv-actions:nth-of-type(2) > p.info-cle:nth-of-type(2) « Adulte 75 € · enfant 70 € » _(1000×560 normal, 1000×560 sansJs, 1280×720 sansJs, 1000×560 sansWebgl, 1728×1000 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/kinesiologie` — div.ouv-scindee-texte > div.ouv-actions:nth-of-type(2) > p.ouv-boutons:nth-of-type(1) > a.bouton « Prendre rendez-vous » _(1000×560 normal, 1000×560 sansJs, 1000×560 sansWebgl)_

### texte coupé (2)

- **texte coupé** — `/rendez-vous` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(3) > span.fpe__nom:nth-of-type(2) « Coordonnées » — le contenu dépasse de son cadre _(1024×768 normal, 1000×560 normal, 1024×768 sansWebgl, 1000×560 sansWebgl)_
- **texte coupé** — `/rendez-vous` — div.fpe__progression:nth-of-type(1) > ol.fpe__reperes > li.fpe__repere:nth-of-type(4) > span.fpe__nom:nth-of-type(2) « Récapitulatif » — le contenu dépasse de son cadre _(1000×560 normal, 1000×560 sansWebgl)_

## À regarder

### section sans visuel (17)

- **section sans visuel** — `/` — section#trois-temps « Comment ça se passe Trois temps, à votre rythme. 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/` — section#avis « Ils en parlent 91 avis 5/5 note moyenne sur Resali » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/accompagnement-parental` — section#moments « Les moments difficiles Quand le quotidien devient  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/accompagnement-parental` — section#etapes « Comment on avance Trois étapes, ensemble. 1 État d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/accompagnement-parental` — section#temoignages « Témoignages Ils sont venus souffler un peu. « Les  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/accompagnement-parental` — section#rendez-vous-final « Et si vous preniez ce temps ? Une séance d’1 h à 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#motifs « Pour quoi consulter ? Ce qui amène au cabinet. Émo » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#deroule « Le déroulé Une séance pas à pas. 1 Un premier écha » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#tarifs « Durée et tarifs Deux formats de séance. Nourrisson » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/kinesiologie` — section#rendez-vous-final « On en parle ? Un premier échange permet de voir en » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#principe « Le principe « Dès la conception, un bébé est une v » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 320×568 sansJs, +9)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#seance « La séance Une heure, ensemble. Un seul enfant par  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/raconte-moi-mon-histoire` — section#rendez-vous-final « Racontez-moi. Une question sur l’approche, l’âge d » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/rendez-vous` — section#message « Par message Trois questions, et c’est envoyé. 1. P » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Kinésiologie, adulte 1  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 320×568 sansJs, 375×667 sansJs, 390×844 sansJs, +3)_
- **section sans visuel** — `/rendez-vous` — section#infos « Bon à savoir Infos pratiques. Paiement Espèces, ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/rendez-vous` — section#tarifs « Tarifs Toutes les séances. Séance Durée Tarif Kiné » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, 1280×720 normal, 1366×768 normal, +24)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran /accompagnement-parental : aucune section épinglée ou plein écran.
- Tient dans l'écran /kinesiologie : aucune section épinglée ou plein écran.
- Tient dans l'écran /raconte-moi-mon-histoire : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/kinesiologie,/rendez-vous --seulement=fichiers,mesures
```
