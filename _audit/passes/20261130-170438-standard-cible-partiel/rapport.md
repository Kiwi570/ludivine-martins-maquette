# Rapport d’audit

Projet : `ludivine-martins-maquette` · 30/11/2026 18:05:52 · 1 min · 2 page(s) · audit standard ciblé sur /,/404 (étapes : fichiers, mesures, films)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261130-170438-standard-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (22), balayage (1), films d’ouverture (2), films de transition (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-162833-rapide-cible | rapide | /,/kinesiologie,/raconte-moi-mon-histoire,/accompagnement-parental,/rendez-vous | toutes | 23 | 48 | 1 | échecs |
| 20261130-164554-standard | standard | toutes | toutes | 4 | 25 | 1 | échecs |
| **20261130-170438-standard-cible-partiel** (celle-ci) | standard | /,/404 | fichiers, mesures, films | 2 | 5 | 0 | échecs |

## Échecs

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — div.qui-portrait:nth-of-type(1) > figure.media.qui-media > picture > img « Portrait de Ludivine Martins » — portrait-2 (faible, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-texte > p.info-cle:nth-of-type(4) « 06 25 62 78 25 · 6 rue de la Seille, 76000 Rouen » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### beauté des images (1)

- **beauté des images** — 4 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : portrait, portrait-2, cabinet, salle-attente

### section sans visuel (2)

- **section sans visuel** — `/` — section#avis « Ils en parlent 91 avis 5/5 note moyenne sur Resali » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/` — section#trois-temps « Comment ça se passe Trois temps, à votre rythme. 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/kinesiologie` — à 49 ms (différence 21 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 4 étape(s) notée(s), 24 min de travail pour 35 min de budget, 8 min d’attente de l’utilisateur.
- Audit standard : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2781 ms depuis le premier octet
- Ouverture / (390×844) : 2715 ms depuis le premier octet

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
