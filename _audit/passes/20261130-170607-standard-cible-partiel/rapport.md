# Rapport d’audit

Projet : `ludivine-martins-maquette` · 30/11/2026 18:06:47 · 1 min · 2 page(s) · audit standard ciblé sur /404 (étapes : mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261130-170607-standard-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **2**
- Non lancé : **0**
- Contrôles passés : mesures (22), balayage (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261130-162833-rapide-cible | rapide | /,/kinesiologie,/raconte-moi-mon-histoire,/accompagnement-parental,/rendez-vous | toutes | 23 | 48 | 1 | échecs |
| 20261130-164554-standard | standard | toutes | toutes | 4 | 25 | 1 | échecs |
| 20261130-170438-standard-cible-partiel | standard | /,/404 | fichiers, mesures, films | 2 | 5 | 0 | échecs |
| **20261130-170607-standard-cible-partiel** (celle-ci) | standard | /404 | mesures | 1 | 2 | 0 | échecs |

## Échecs

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/` — div.qui-portrait:nth-of-type(1) > figure.media.qui-media > picture > img « Portrait de Ludivine Martins » — portrait-2 (faible, faible, 37 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

## À regarder

### section sans visuel (2)

- **section sans visuel** — `/` — section#avis « Ils en parlent 91 avis 5/5 note moyenne sur Resali » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1366×768 normal, +5)_
- **section sans visuel** — `/` — section#trois-temps « Comment ça se passe Trois temps, à votre rythme. 1 » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Audit standard : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/ --seulement=fichiers,mesures
```
