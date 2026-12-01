# Maquette : Ludivine Martins, kinésiologue à Rouen

Maquette v1, direction « Le fil rouge » : rose lait, rouge garance et aubergine, Fraunces et Figtree.
Adresse prévue : https://ludivine-martins-maquette.vercel.app (site actuel : https://www.ludivine-martins.fr).

## Pages
| Page | Adresse | Ouverture |
|---|---|---|
| Accueil | `/` | Titre sur trois lignes, portrait en arche, fil rouge qui se dénoue sous « retrouver sa place » |
| Kinésiologie | `/kinesiologie` | Écran partagé, photo pleine hauteur, fil tendu qui vibre au défilement |
| Raconte-moi mon histoire | `/raconte-moi-mon-histoire` | Grand titre centré, figurines en bois qui se rangent en famille sur un tapis |
| Parentalité | `/accompagnement-parental` | Photo plein cadre d’une cuisine familiale, carte de texte à gauche |
| Soins complémentaires | `/soins-complementaires` | Grand titre et triptyque des trois soins, puis une fiche par soin (v2) |
| Parcours | `/parcours` | Chiffres en grand, photo de séance, chemin en sept étapes le long du fil (v2) |
| Rendez-vous | `/rendez-vous` | Numéro en très grand, trois façons de réserver, formulaire simulé en étapes |
| Page introuvable | `/404` | Pelote de fil rouge déroulée |

Depuis la v2, toutes les pages du site actuel sont reprises : CellRelease, LaHoChi et Réflexologie crânio-sacrée sont réunies sur une seule page, Soins complémentaires.

## À fournir par la cliente (à compléter)
- Mentions légales : éditrice (nom, adresse, SIRET 838 752 798 00028 à confirmer), hébergeur Vercel Inc. (adresse à vérifier au moment de la mise en ligne), médiateur de la consommation (repris du site actuel), crédits.
- Politique de confidentialité (formulaire de contact).
- Crédits des illustrations générées : chaque image Grok porte la mention « Illustration générée », à garder sur le site final.
- Photos : le portrait de l’ouverture vient d’une image de 1075 px recadrée (le logo incrusté a été coupé) ; un original en haute définition, sans logo, le rendra plus net. Photos du site reprises : portrait, séance au cabinet, cabinet, salle d’attente, mains sur fond bleu canard. Non reprises : photos de banque d’images (soins crânio, LaHoChi, mains dans la lumière), images marquées « Non libre de droit », peluches de personnages de dessin animé (droits d’auteur), cartes et documents.
- Logo : le logo bleu canard et or est posé dans l’en-tête, le pied, l’intro, le voile, le favicon et les images de partage ; la palette de la maquette (rose, garance, aubergine) en diffère volontairement, à valider avec Ludivine.
- Horaires de consultation : absents du site actuel et de Resalib, donc aucun « ouvert maintenant » ni horaire n’est affiché.
- Mutuelles : le site dit « certaines mutuelles », Resalib « huit mutuelles » ; la maquette garde « certaines mutuelles ».

## Retiré ou reformulé (règles de communication du bien-être)
La maquette parle d’accompagnement et de bien-être, jamais de traitement, et rappelle partout que ces méthodes ne remplacent pas un avis médical. Ne sont pas repris :
- CellRelease : TDAH, autisme, « aucune contre-indication », « études scientifiques publiées en 2015 », « jusqu’à 5 générations », traitement de problèmes physiques et psychologiques.
- LaHoChi : « stimulation du système immunitaire ».
- Réflexologie crânio-sacrée : « technique d’ostéopathie fluidique » (le titre d’ostéopathe est réglementé), anxiété, dépression, troubles de l’attachement.
- Kinésiologie : endométriose, dépression post-partum, problèmes de poids ou d’addiction (gardés : cycles, parcours de PMA, après l’accouchement, en accompagnement).
- Témoignages : repris du site actuel (page Parentalité), un accord corrigé (« très bénéfiques »).

## Incohérences relevées sur le site actuel
- Textes alternatifs « Sotteville-lès-Rouen » alors que le cabinet est 6 rue de la Seille, 76000 Rouen.
- Crânio-sacrée : « Guy Marchandise » en introduction, « Jean Marchandise » dans l’historique ; durée « 1 h 15 à 1 h 30 », puis « adulte 1 h 30, enfant 1 h ».
- Parentalité : « accompagnements exclusivement individuels », mais les témoignages parlent d’« ateliers » et de « session suivante ».
- Page Contact sans adresse ; copyright 2025.
- Images marquées « Non libre de droit » (grossesse, naissance, visuel Raconte-moi) : non reprises.

## À la mise en ligne définitive
- Retirer `noindex` (balise robots de chaque page et en-tête `X-Robots-Tag` de `vercel.json`).
- Brancher le formulaire (aujourd’hui simulé, rien n’est envoyé) ou le remplacer par la seule prise de rendez-vous Resalib.
- Remplacer « Mentions légales · à compléter » et « Politique de confidentialité · à compléter » par les vraies pages.
- Mettre à jour le nombre d’avis Resalib (91, 5/5, relevé le 30 novembre 2026) ou le retirer.
- Garder la mention « Illustration générée » sur chaque image Grok.

## Technique
Site statique (HTML, CSS, JavaScript), pages générées par `node outils/generer.mjs` depuis `donnees/` et `source/`. Images : `plan-images.json` et le pipeline de la bibliothèque. Audit : `node _audit/audit.mjs`. Le formulaire vient du module `formulaire-par-etapes` de la bibliothèque.
