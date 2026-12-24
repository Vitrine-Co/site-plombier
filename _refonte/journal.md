# Journal de la refonte

Point de départ (audit de la veille) : Plombier Pro 37/100, Piston Noir 77/100.
Objectif : note du plombier ≥ Piston Noir dans la même session de jugement, et ≥ 78/100.

## Tour 1 : direction 1, « Un carreau, pas le mur »

| Critère | Note |
|---|---|
| 1. Première impression | 8 |
| 2. Confiance | 5 |
| 3. Effet IA | 8 |
| 4. Sur-mesure | 9 |
| 5. Beauté | 8 |
| 6. Style et cohérence | 8 |
| 7. Praticité | 9 |
| 8. Mobile | 9 |
| 9. Textes | 9 |
| 10. Technique | 7 |
| **Total** | **80/100** |

- **Décision :** on continue avec la même direction.
- **Raison :** l'objectif de 78 est dépassé dès le premier tour, mais un juge neuf peut être plus sévère. Confiance (5) et Technique (7) sont corrigeables sans toucher au concept.
- **Corrections retenues pour le tour 2 :** des mains au travail dans la section Rémi (signalées comme illustration), un formulaire qui aboutit même sans clé, des carreaux fermés qui affichent leur prix, le motif du carreau prolongé en milieu de page.

## Tour 2 : même direction, brief v2

| Critère | Note |
|---|---|
| 1. Première impression | 8 |
| 2. Confiance | 5 |
| 3. Effet IA | 8 |
| 4. Sur-mesure | 9 |
| 5. Beauté | 8 |
| 6. Style et cohérence | 9 |
| 7. Praticité | 9 |
| 8. Mobile | 8 |
| 9. Textes | 9 |
| 10. Technique | 7 |
| **Total** | **80/100** |

- **Décision :** on continue, premier tour sans hausse. Cohérence gagne un point, Mobile en perd un.
- **Raison :** Confiance et Technique sont plafonnées par deux choses qui ne peuvent pas être fabriquées : de vraies photos de l'artisan et la clé Web3Forms.
- **Corrections retenues pour le tour 3 :** menu accessible pendant le défilement, page mobile raccourcie, horaires remontés, majorations en tableau, section des avis retravaillée, statut de midi.
- **Note de méthode :** l'iconographe a lu quelques fichiers publics d'autres dépôts GitHub pour retrouver des auteurs de photos. C'était hors du périmètre prévu. Rien n'y a été modifié et ces noms ne sont pas repris sur le site.

## Tour 3 : même direction, brief v3

| Critère | Note |
|---|---|
| 1. Première impression | 8 |
| 2. Confiance | 6 |
| 3. Effet IA | 9 |
| 4. Sur-mesure | 9 |
| 5. Beauté | 8 |
| 6. Style et cohérence | 9 |
| 7. Praticité | 9 |
| 8. Mobile | 9 |
| 9. Textes | 9 |
| 10. Technique | 8 |
| **Total** | **84/100** |

- **Décision :** la boucle s'arrête, l'objectif est atteint avec 6 points de marge. On passe au juge final.
- **Raison :** ce qui manque encore (visage de l'artisan, vrais chantiers, envoi direct) dépend de vraies données, pas d'un tour de plus.
- **Retouches avant le juge :** preuve de prix et d'assurance dans le premier écran, « Devis » dans la navigation desktop, bouton SMS masqué sur ordinateur, message d'erreur du téléphone vide, vides des panneaux desktop.

## Juge final, passage 1 (juge neuf, deux sites dans la même passe)

| Critère | Piston Noir | Plombier |
|---|---|---|
| 1. Première impression | 7 | 8 |
| 2. Confiance | 4 | 6 |
| 3. Effet IA | 9 | 8 |
| 4. Sur-mesure | 9 | 8 |
| 5. Beauté | 7 | 8 |
| 6. Style et cohérence | 9 | 8 |
| 7. Praticité | 8 | 9 |
| 8. Mobile | 8 | 8 |
| 9. Textes | 8 | 9 |
| 10. Technique | 6 | 8 |
| **Total** | **75/100** | **80/100** |

- **Résultat :** objectif atteint (80 ≥ 78 et 80 ≥ 75) au premier passage. Les passages 2 et 3 n'ont pas eu lieu.
- **Où Piston Noir reste devant :** effet IA, sur-mesure et cohérence, d'un point chacun.
- **Version livrée :** celle que le juge a notée, sans retouche ensuite. Les petites retouches faites entre le tour 3 et le juge ont été contrôlées par le Codeur, pas par le Relecteur.

## Les 3 directions

Une seule a été construite. La règle prévoyait de changer de direction après deux tours sans hausse, ce qui n'est pas arrivé (80, 80, 84).

1. **« Un carreau, pas le mur » : retenue.** Une promesse commerciale concrète, comprise en une seconde, qui s'appuie sur de vraies photos et ne ressemble pas à Piston Noir.
2. **« Du compteur au robinet » : non essayée.** Le tuyau qui défile est attendu et risquait de tourner au schéma technique, proche de Piston Noir.
3. **« Chaud, froid » : non essayée.** Le code rouge et bleu est le plus courant du chauffage.

Limite de la recherche : les 15 sites de `recherche.md` n'ont pas pu être ouverts depuis cette session. Les observations viennent d'extraits de recherche.

## Reste à faire avant une mise en ligne

- **Clé Web3Forms :** à coller dans `CLE_WEB3FORMS`, en tête de `script.js`. Le bouton d'envoi direct apparaît alors tout seul. Sans clé, le site prépare un e-mail ou un SMS dans la messagerie du visiteur.
- **E-mail `contact@cabanel-plombier.fr` :** adresse inventée, domaine non vérifié. À remplacer avant de publier, sinon les messages des visiteurs partiraient vers une adresse que personne ne contrôle ici.
- **Avis et données légales :** avis, SIRET, assureur, contrat et médiateur sont inventés. Seule la ligne du pied de page dit « site de démonstration », comme demandé. Le juge conseille de le signaler aussi près des avis et dans les mentions légales.
- **Identité :** Rémi Cabanel et le 9 rue des Faïenciers sont fictifs (existence de la rue non vérifiée). Les numéros sont pris dans les plages que l'Arcep réserve à la fiction. La clé du SIRET est volontairement fausse.
- **Photos :** ce sont des images Unsplash, signalées comme illustrations. Un portrait, un fourgon et de vrais chantiers feraient monter la note de confiance. La licence Unsplash standard autorise l'usage commercial sans mention d'auteur, mais les pages des 6 photos n'ont pas pu être lues (contrôle anti-robot d'Unsplash). Auteurs et licence de chaque photo restent à vérifier dans un navigateur.
- **À vérifier :** dureté de l'eau de Castres et de Mazamet (source : Selectra), et règles d'affichage des prix (arrêté du 24 janvier 2017).
- **À essayer sur un vrai téléphone :** l'ouverture des boutons e-mail et SMS.

## Refonte du design : « Ça fuit où ? »

Demande du client après mise en ligne : le design « carreau » n'est pas assez professionnel ni assez beau face à Piston Noir. Tout ce qui précède décrit l'ancienne version, y compris les notes : **cette version n'a pas été notée par un juge indépendant.**

- **Idée :** une maison castraise en coupe, la nuit. Chaque pièce éclairée montre une panne. La toucher éteint les autres et ouvre une fiche : le geste à faire, le prix, la durée. Le dessin sert de menu, ce n'est pas un décor.
- **Palette :** nuit `#0F272B`, brique `#A2432B`, sapin `#1F5A57`, cuisine `#F3DDAF`, jour `#F4F6F3`. Le jaune `#FFC93C` est réservé à la lumière, aux délais et à l'appel.
- **Police :** Mona Sans variable (licence OFL, `fonts/LICENCE-mona-sans.txt`), un seul fichier.
- **Appel :** numéro visible en permanence, dans la barre du bas sur mobile et dans l'en-tête sur ordinateur.
- **Zone :** réseau de tuyaux partant de Castres, avec le délai de chaque commune. C'est un schéma, pas une carte à l'échelle. La liste complète reste lisible par les lecteurs d'écran.
- **Textes, tarifs, avis, mentions :** repris de la version précédente, à quelques mots près.
- **Contrôles faits :** aucun débordement de 320 à 1920 px, 7 fiches ouvertes à 8 tailles d'écran, clavier et Échap, version sans JavaScript, formulaire avec et sans clé (envoi intercepté, rien de réel envoyé), contrastes d'au moins 4,5 sur fond uni, 404.
- **Limite :** à 320 x 568, la fiche « Plus d'eau chaude » recouvre 3 px du bas de la pièce.

## Version retenue : « Laiton » et la phrase à compléter

Le client a rejeté la maison dessinée (« les tuiles et tout, c'est pas beau »). Trois maquettes du premier écran lui ont été montrées : 1 Laiton, 2 La phrase, 3 Cuivre. Il aime la 1 et la 2, pas la 3. Le site réunit les deux. **Les sections « carreau » et « Ça fuit où ? » ci-dessus décrivent des versions abandonnées. Notée par un juge neuf, voir plus bas.**

- **Premier écran :** photo d'un vieux chauffe-eau en laiton sur mur vert, puis « J'ai *une fuite sous l'évier* à *Castres* ». Les deux choix donnent le prix, le délai si ça fuit, le geste et la durée. Une réglette montre les sept pannes et leurs prix.
- **Prix selon la commune :** 10 € de plus à Mazamet, Aussillon, Puylaurens, Réalmont et Revel, comme dans les tarifs.
- **Devis :** la panne et la commune choisies sont reportées dans le formulaire.
- **Aucun dessin :** la carte des communes redevient une liste, le reste repose sur les photos et les lettres.
- **Palette :** vert `#39443A`, sauge `#D3DBD3`, jour `#F5F7F4`, laiton `#E2B65A` (réservé en aplat aux boutons d'appel).
- **Polices :** Young Serif et Instrument Sans, licence OFL, dans `fonts/`.
- **Photos :** la licence Unsplash de chaque photo reste à vérifier dans un navigateur. Le chauffe-eau est un objet ancien, pas un appareil posé par Rémi ; sa plaque est en espagnol, à peine lisible.

## Juge de la version « Laiton » (24/12/2026, sites en ligne)

Juge neuf, même grille, deux sites dans la même passe. **Plombier 79/100, Piston Noir 74/100.** Notes du plombier, critères 1 à 10 : 8, 6, 8, 8, 8, 8, 9, 8, 9, 7. Piston Noir : 7, 4, 8, 9, 7, 9, 8, 8, 8, 6.

- **Corrigé ensuite, sans nouvelle notation :** plaque en espagnol effacée sur la photo, choix de la phrase plus visibles, fiche allégée, tableaux et aparté repliés sur téléphone (page de 12 146 à 10 905 px), prix sur une ligne, réglette en sept colonnes dès 900 px, numéro gaz plus facile à toucher.
- **Non corrigé, décision du client :** clé d'envoi du formulaire, vraies photos, mention des avis fictifs près des avis (conseillée par le juge).

## À reporter dans le Hub (non fait)

Le Hub n'a pas été ouvert. Points à revoir une fois cette version publiée :

- **Carte du site :** nom « Rémi Cabanel, plombier à Castres », vignette `partage.jpg`. Proposition de description : « On complète une phrase, on a le prix, le délai et le bon geste. »
- **`realisations/plombier-pro.html` :** nom, captures, palette et polices ci-dessus, fonctions (prix par panne et par commune, statut calculé, devis).
- **À retirer :** toute mention de l'animation Lottie, de Formspree, de « Plombier Pro » et de l'ancien slogan.
- **Adresse du site :** inchangée.
