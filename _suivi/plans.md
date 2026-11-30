# Plans v1 : Ludivine Martins, direction A « Le fil rouge »

Palette : fond rose lait #F6E9E4, second fond rose argile #EDD3CB, aubergine #351B2E (avis, appel final, pied, voile), accent rouge garance #A8283A (boutons, un mot par titre, le fil), texte #2B1A26, rose clair #F2B6B0 sur aubergine. Typos : Fraunces 600 (et italique) pour les titres, Figtree pour le texte.
Voile : forme « vague », aubergine, fil rouge et nom de la page. Français seul, sans son.

## Plan du site (v1 : 5 pages + 404)
| Page | Ouverture (composition) | Sections |
|---|---|---|
| Accueil `/` | Titre sur trois lignes à gauche, portrait de Ludivine dans une arche à droite ; le fil se noue puis se dénoue en trait sous « retrouver sa place » | Pourquoi consulter (3 cartes photo) · Deux approches (écran partagé) · Une séance en 3 temps (image qui s'ouvre en plein écran, fil qui relie) · De 0 à 99 ans (rangée qui glisse) · Ses valeurs en mots géants · Soins complémentaires (4 cartes, durée et prix) · Qui je suis (portrait et parcours en frise) · 91 avis et témoignages (aubergine) · Tarifs et infos pratiques · Le cabinet, carte et appel final |
| Kinésiologie `/kinesiologie` | Scindée : texte à gauche, photo pleine hauteur à droite, fil tendu qui vibre au défilement | C'est quoi (définition, citation) · Pour quoi (3 colonnes : émotions, corps, apprentissages) · Déroulé d'une séance · Pour qui · Durée et tarifs (adulte, enfant) · Important à savoir · Appel final |
| Raconte-moi mon histoire `/raconte-moi-mon-histoire` | Grand titre centré puis bandeau « tapis » : figurines dessinées éparpillées qui se rangent en famille | Le principe (citation « éponge ») · Les supports (photo) · Pour qui (0-5 ans, dès 5 ans, futurs parents, adultes) · Kinésiologie ou Raconte-moi ? · Séance et tarif (1 h, 70 €, conditions) · Appel final |
| Parentalité `/accompagnement-parental` | Plein cadre : photo de cuisine familiale, titre à gauche | Les moments difficiles (5 thèmes) · 3 étapes · Les outils (Parentalité Créative…) · Ce que ce n'est pas · Témoignages réels · Séance et tarif · Appel final |
| Rendez-vous `/rendez-vous` | Grand titre et numéro de téléphone en très grand, 3 façons de réserver | Formulaire simulé en 3 étapes · Tarifs (récapitulatif) · Paiement, mutuelles, annulation · Accès : adresse et carte · Mention données |
| 404 | Pelote de fil rouge déroulée (image) | Retour accueil et rendez-vous |
Pages du site actuel non reprises en v1 : Parcours (résumé dans l'accueil), CellRelease, LaHoChi, Réflexologie crânio-sacrée (cartes de l'accueil, prix et durée).

## Plan d'animation
Intro (accueil, à chaque arrivée, < 3 s) :
- 0,0 s : panneau aubergine plein écran, monogramme « LM » au centre.
- 0,5 s : un fil rouge sort du monogramme et dessine une boucle.
- 1,0 s : le monogramme glisse vers l'arche du portrait (versObjet), le panneau s'ouvre en cercle depuis elle.
- 1,4 s : le titre monte ligne par ligne ; le fil vient faire un nœud sur « dénouer ».
- 2,1 s : le nœud se défait, le fil se tend et se pose en trait sous « retrouver sa place ».
- 2,6 s : bouton, information clé (prix, avis) et portrait en place.
Effets propres (data-effet) :
1. `noeud` : le fil rouge de l'ouverture de l'accueil (nœud qui se défait ; au défilement, le trait s'étire légèrement).
2. `fil-seance` : le fil qui relie les trois temps d'une séance, tracé au défilement, une petite boucle qui se dénoue à chaque étape.
3. `fil-tendu` : ouverture Kinésiologie, un fil tendu entre deux épingles qui vibre selon la vitesse du défilement et se stabilise (le test musculaire, la résistance puis l'équilibre).
4. `figurines` : ouverture Raconte-moi, figurines en bois dessinées qui se rangent en famille au défilement.
Effets de la bibliothèque : titres en lignes ou mots, cartes en cascade, photos en rideau, parallaxe et zoom, image en plein écran (séance), mots géants (valeurs), vitesse (cartes de soins), trait qui se dessine (frise du parcours, carte du cabinet), compteurs (91 avis, 10 ans, 6 ans), magnétique sur les boutons.
Chaque page intérieure : ouverture animée à la fin du voile, puis un effet par section.

## Plan des images
Site actuel (zip attendu) : portrait de Ludivine (ouverture de l'accueil, qui je suis), photo du cabinet (une séance, accès), salle d'attente (rendez-vous), logo.
Grok (25 images, document `ludivine-martins-images-grok.docx`) : voir `plan-images.json`.
