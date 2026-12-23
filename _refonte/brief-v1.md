# Brief v1 : « J’ouvre un carreau, pas le mur »

Direction 1 de `recherche.md`. Le premier écran et le mur ont été maquettés et capturés en 375 et 1440 px : la géométrie donnée ici fonctionne. Maquette de référence (brouillon, à ne pas livrer) : `/tmp/claude-0/s/298530450084/scratchpad/dz/proto.html`, avec les captures `p375.png`, `p1440.png`, `m375.png`, `m1440.png`. Elle a deux défauts connus : la photo s’affiche deux fois et le menu mobile apparaît en desktop. Suivre le brief sur ces points.

## 1. Concept

Rémi Cabanel, plombier à Castres, démonte le minimum et laisse propre.

- **Premier écran.** Sur une vraie photo d’évier et de carrelage métro, un carreau du mur se détache et laisse voir un tuyau de cuivre. Une seule animation automatique, une fois.
- **Moment mémorable.** « Qu’est-ce qui vous arrive ? » : un mur de carreaux, chacun portant une panne. On en touche un, il se dépose. Derrière : le tuyau, le geste à faire tout de suite, le prix, et un formulaire prérempli.

Règles tenues partout :
1. **Le cuivre n’apparaît que derrière un carreau.** Jamais en texte, bouton ou fond.
2. **Le jaune citron ne sert qu’à appeler.** Le bouton « Devis » n’est pas jaune.
3. Bouton = carreau plein émaillé. Champ = carreau creux. Écart entre carreaux = joint de 6 px.
4. La trame de carreaux n’existe qu’à trois endroits : le mur, le menu mobile, le formulaire. Ailleurs, sections calmes, sans cadre ni carte.
5. Un seul arrondi : 3 px. Aucune ombre portée floue. Aucun dégradé.
6. Interdits : icônes décoratives, surtitres au-dessus des titres, numéros de section, capitales de style, flèches dans les boutons, points médians entre infos, mot en couleur dans un titre, apparitions au défilement.

## 2. Couleurs

| Variable | Hex | Rôle |
|---|---|---|
| `--email` | `#F3F6F2` | fond de page |
| `--blanc` | `#FFFFFF` | carreaux, champs |
| `--vert` | `#12372F` | texte, panneau ouvert, bas de page, barre mobile |
| `--eau` | `#BFD8CC` | fond du mur, bouton Menu |
| `--rose` | `#E9B7B4` | carreau « Autre chose », section avis, statut fermé |
| `--citron` | `#F2C230` | boutons d’appel uniquement |
| `--joint` | `#C9D3CC` | joints, traits de séparation |
| `--creux` | `#0B231E` | cavité derrière un carreau |
| `--cuivre` / `--cuivre-c` / `--cuivre-r` | `#8E5230` / `#D08A58` / `#E3A777` | tuyau : corps / reflet / raccord |
| `--ouvert` | `#2E8B57` | pastille carrée « ouvert », jamais du texte |
| `--erreur` | `#A3262A` | texte d’erreur du formulaire, toujours sur blanc ou émail |

Texte secondaire : `#3F5C54`, jamais d’opacité. Sur `--vert` : texte `#F3F6F2`, liens blancs soulignés.
Émail d’un carreau blanc : `box-shadow: inset 2px 2px 0 #fff, inset -2px -3px 0 #DFE7E1`.
Émail du bouton citron : `inset 0 2px 0 #FFE08A, inset 0 -3px 0 #CF9F12`.
Focus : `outline: 3px solid var(--vert); outline-offset: 3px` ; sur fond vert, outline `--citron`.

## 3. Typographie

`@fontsource-variable/familjen-grotesk` (latin-wght-normal, 19 Ko) et `@fontsource-variable/golos-text` (latin-wght-normal, 38 Ko), copiés dans `fonts/`, `font-display: swap`, les deux en `preload`. Ne charger aucun autre fichier de police.

| Usage | Police | 375 px | 1440 px | Interligne |
|---|---|---|---|---|
| H1 | Familjen 700, -0,02em | 32 | 76 | 1,02 |
| H2 | Familjen 700, -0,02em | 32 | 52 | 1,08 |
| H3 | Familjen 700 | 23 | 28 | 1,15 |
| Prix du panneau | Familjen 700 | 36 | 52 | 1 |
| Libellé de carreau | Familjen 600 | 18 | 22 | 1,15 |
| Bouton | Familjen 700 | 21 (hero), 17 (barre) | 24 | 1 |
| Texte | Golos 400 | 17 | 18 | 1,55 |
| Petit texte | Golos 400 | 15 | 15 | 1,45 |

Tailles fluides par `clamp()`. Titres en `text-wrap: balance`, paragraphes 62 caractères au plus. Prix en `font-variant-numeric: tabular-nums` si la police le permet. Tout est aligné à gauche.
**Espaces insécables** : `&nbsp;` (U+00A0) avant `: ; ? ! €`, dans les heures (18&nbsp;h&nbsp;30), les numéros, les nombres avec unité et à l’intérieur des guillemets. Ne pas employer U+202F. Apostrophes ’ partout.

## 4. Trame

- Mobile : marges 20 px, une colonne. Sections : 56 px de marge intérieure haut et bas.
- À partir de 900 px : conteneur 1200 px, marges 40 px (contenu 1120 px, de x = 160 à 1280 à 1440 px), 12 colonnes, gouttière 40 px, sections 104 px.
- Entre 600 et 899 px : disposition mobile, contenu limité à 640 px et centré.
- `scroll-padding-top` : 72 px. En mobile, `body` a 68 px + `env(safe-area-inset-bottom)` de marge intérieure basse.

## 5. Données

| | |
|---|---|
| Nom | Rémi Cabanel, plombier |
| Statut juridique | Entrepreneur individuel (EI) |
| Adresse | 9 rue des Faïenciers, 81100 Castres |
| Téléphone | 05 36 49 27 14, `tel:+33536492714` |
| Portable (SMS, photos) | 06 39 98 41 63, `sms:+33639984163` |
| E-mail | contact@cabanel-plombier.fr |
| SIRET | 804 371 926 00017 |
| TVA | FR36 804 371 926 |
| Code APE | 43.22A |
| À son compte | depuis 2014 |
| Horaires | lundi à vendredi 8 h – 12 h et 13 h 30 – 18 h 30, samedi 9 h – 12 h, fermé dimanche et jours fériés |
| Fuites | téléphone décroché de 7 h à 21 h, 7 jours sur 7 |
| Itinéraire | `https://www.google.com/maps/dir/?api=1&destination=9+rue+des+Fa%C3%AFenciers%2C+81100+Castres` |

Délais en cas de fuite, depuis Castres :

| Communes | Délai | Déplacement |
|---|---|---|
| Castres | 45 min | 35 € |
| Saïx, Navès, Labruguière, Roquecourbe | 1 h | 35 € |
| Soual, Viviers-lès-Montagnes, Cambounet-sur-le-Sor, Sémalens, Vielmur-sur-Agout | 1 h | 35 € |
| Mazamet, Aussillon, Puylaurens, Réalmont | 1 h 15 | 45 € |
| Revel | 1 h 30 | 45 € |

### Statut calculé (`Intl.DateTimeFormat`, `timeZone: 'Europe/Paris'`)
Jours fériés : 1/1, lundi de Pâques, 1/5, 8/5, Ascension, lundi de Pentecôte, 14/7, 15/8, 1/11, 11/11, 25/12 (Pâques calculé). Recalcul chaque minute. Premier cas vrai :

| Moment | Texte | Pastille |
|---|---|---|
| Ouvert | « Ouvert jusqu’à 12 h » ou « Ouvert jusqu’à 18 h 30 » | `--ouvert` |
| Midi en semaine, 12 h – 13 h 30 | « Pause déjeuner, reprise à 13 h 30 » | `--rose` |
| Fermé, entre 7 h et 21 h | « Fermé, sauf pour les fuites jusqu’à 21 h » | `--rose` |
| Fermé, entre 21 h et 7 h | « Fermé, ouvre demain à 8 h ». Adapter : « aujourd’hui à 8 h », « samedi à 9 h », « lundi à 8 h » : toujours la vraie prochaine ouverture | `--rose` |

Pastille : carré de 12 px, arrondi 2 px, contour 1 px `--vert` lorsqu’elle est rose. Sans JS : « Lundi au vendredi 8 h – 18 h 30, samedi 9 h – 12 h ».

## 6. Photos

Sources dans `scratchpad/photos/` (voir `SOURCES.md` pour auteurs et liens). Si une grande version manque : `https://images.unsplash.com/photo-<id>?w=1600&q=85&fm=jpg`. Export WebP, qualité 72 environ, `width` et `height` renseignés, `loading="lazy"` sauf le hero. Budget des photos : 330 Ko.

| Nom livré | id | Recadrage (sur 1400 px de large) | Tailles, poids | Texte alternatif |
|---|---|---|---|---|
| `evier-metro` (hero) | 1523413651479-597eb2da0ad6 | x 0–1400, y 500–2100 | 750 px (40 Ko), 1300 px (90 Ko) | « Évier blanc et robinet chromé devant un mur de carreaux métro ; un carreau est déposé et laisse voir un tuyau de cuivre. » |
| `robinet-eau` (fuite) | 1542013936693-884638332954 | x 0–1400, y 250–1650 (carré) | 900 px (70 Ko) | « Une main ferme un robinet de cuisine, l’eau éclabousse au-dessus de l’évier. » |
| `sdb-damier` (bains) | 1552321554-5fefe8c9ef14 | x 0–1400, y 600–2099 | 900 px (60 Ko) | « Petite salle de bains blanche au sol en damier noir et blanc, lavabo sur colonne. » |
| `vasques-bois` (bains) | 1595514535415-dae8580c416c | x 300–1400, y 300–1600 | 700 px (35 Ko) | « Deux vasques noires sur un meuble en bois, contre un mur vert-gris. » |
| `robinet-ancien` (bains) | 1585704032915-c3400ca199e7 | entière, 3:2 | 700 px (25 Ko) | « Robinetterie de baignoire à croisillons, avec flexible de douche. » |
| `evier-inox` (contact, desktop seul) | 1609210884848-2d530cfb2a07 | x 0–1400, y 100–1500 | 700 px (45 Ko) | « Évier en inox encastré et robinet noir sous une fenêtre. » |

**Hero, retouche obligatoire avant export** : masquer la marque du flacon. Remplir le rectangle x 876–964, y 1503–1632 de l’original avec `#DDD6C6`, puis flou de 1 px sur ce seul rectangle. Aucune marque lisible ne doit rester.
Aucune légende sous les photos. Ne jamais les présenter comme des chantiers de Rémi. Aucune photo de personne : pas de portrait.

## 7. Premier écran mobile, 375 × 812

| y | Hauteur | Élément |
|---|---|---|
| 0 | 56 | En-tête `--email`, non collant. À gauche « Rémi Cabanel » (Familjen 700, 19 px), dessous « Plombier à Castres depuis 2014 » (13 px). À droite, bouton « Menu », 44 px de haut, fond `--eau` |
| 56 | 248 | Photo bord à bord (30,5 % de la hauteur) |
| 304 | 18 | vide |
| 322 | 98 | H1 sur 3 lignes, 32 px |
| 420 | 12 | vide |
| 432 | 23 | Statut avec pastille, 15 px, graisse 600 |
| 455 | 6 | vide |
| 461 | 50 | Délai, 16 px, 2 lignes au plus |
| 511 | 14 | vide |
| 525 | 60 | Bouton citron pleine largeur, numéro visible |
| 585 | 14 | vide |
| 599 | 48 | Lien texte souligné vers `#panne`, zone tactile 48 px |
| 647 | 97 | vide, puis début du mur : l’aplat `--eau` doit pointer au-dessus de la barre (padding bas du hero : 32 px) |
| 744 | 68 | Barre fixe `--vert`, marge intérieure 8 px, joint 6 px : « Appeler » (3/5, citron), « Devis » (2/5, émail) |

Textes :
- H1 : **Plombier à Castres. J’ouvre un carreau, pas le mur.**
- Délai : Fuite à Castres : **chez vous en 45 min environ**, de 7 h à 21 h, 7 jours sur 7.
- Bouton : **Appeler le 05 36 49 27 14**
- Lien : Voir les pannes et leurs prix

### Le carreau de la photo
```html
<div class="hero-photo"><div class="plan">
  <img …>
  <svg viewBox="0 500 1400 1600" aria-hidden="true">…</svg>
</div></div>
```
`.hero-photo{height:248px;overflow:hidden}` `.plan{position:relative;aspect-ratio:1400/1600;margin-top:-36.4%}`, `img` et `svg` en `position:absolute;inset:0;width:100%;height:100%`. Image et SVG partagent la même géométrie : le trou tombe juste à toute largeur.

SVG (coordonnées de la photo d’origine, vérifiées) :
```svg
<clipPath id="trou"><path d="M307 1176 538 1168 538 1288 307 1309Z"/></clipPath>
<g clip-path="url(#trou)">
  <path fill="#0B231E" d="M300 1160h250v160H300z"/>
  <path d="M300 1262 440 1252Q470 1250 470 1220V1150" fill="none" stroke="#8E5230" stroke-width="38"/>
  <path d="M300 1254 436 1244Q462 1242 462 1216V1150" fill="none" stroke="#D08A58" stroke-width="16"/>
  <path d="M372 1232 402 1230 404 1280 374 1283Z" fill="#E3A777"/>
  <path d="M307 1176 538 1168V1180L319 1189V1309H307Z" fill="#8F9A93"/>
</g>
<path class="ombre" d="M196 1741 428 1706 434 1722 202 1760Z" fill="#6B4522" opacity=".45"/>
<g class="carreau">
  <path d="M307 1176 538 1168 542 1292 309 1314Z" fill="#8D8F88"/>
  <path d="M307 1176 538 1168 538 1288 307 1309Z" fill="#E4E2DC"/>
  <path d="M317 1184 522 1177V1190L317 1198Z" fill="#F1F0EB"/>
</g>
```
`.carreau{transform-box:fill-box;transform-origin:center}`. Au repos : `transform: translate(-108px,442px) rotate(-7deg)` (unités SVG). Il est alors posé sur le plan de travail, adossé au mur : ajuster de quelques unités pour que son bord bas touche le bois.
Chargement : le carreau est en place, attend 700 ms, avance (`scale(1.05)`, 180 ms), puis descend à sa place en 650 ms (`cubic-bezier(.5,0,.3,1)`) ; l’ombre apparaît dans les 150 dernières ms. Une seule fois. Sans JS ou avec `prefers-reduced-motion`, il est déjà déposé.

### Desktop, 1440 × 900
- En-tête 80 px : nom à gauche ; à droite « Pannes et prix », « Tarifs », « Salles de bains », « Avis », « Communes et horaires » (Golos 500, 16 px, espacement 28 px), puis le numéro en Familjen 700, 20 px, souligné. Entre 900 et 1099 px, garder le bouton Menu.
- Hero : hauteur 660 px. Texte de x = 160 à 790. Photo de x = 830 **au bord droit de l’écran**, 660 px de haut ; `.plan{margin-top:-3%}`. Au-delà de 1600 px de large, centrer verticalement et garder flacon, robinet et trou visibles.
- H1 76 px sur 3 lignes, à 56 px du haut du hero. Statut et délai en 19 px. Bouton d’appel 400 × 68 px. Le lien « Voir les pannes et leurs prix » à sa droite, sur la même ligne si la place suffit, sinon dessous.

## 8. Page d’accueil, section par section

### 8.1 Le mur (`#panne`, fond `--eau`)
H2 : **Qu’est-ce qui vous arrive ?**
Intro : Touchez un carreau. Derrière, il y a quoi faire en m’attendant, et le prix.

**Mobile** : grille de 2 colonnes, joint 6 px, fond `--joint`, marge intérieure 6 px, débordant de 8 px dans les marges. Carreaux de 104 px, libellé en bas à gauche, marge intérieure 12 px. Le panneau s’ouvre sur toute la largeur **sous la rangée** du carreau touché (placer par `order`).
**Desktop** : grille `repeat(6,1fr) 440px`, rangées de 160 px, pose décalée comme sur la photo : rangée 1, trois carreaux de 2 colonnes ; rangée 2, demi-carreau vide, deux carreaux, demi-carreau vide ; rangée 3, trois carreaux. Le panneau occupe la colonne de 440 px sur 3 rangées. Les demi-carreaux (`--email`, `aria-hidden`) n’existent qu’en desktop.

Carreaux dans l’ordre : Ça fuit sous l’évier / Une auréole au mur ou au plafond / La chasse d’eau coule sans arrêt / C’est bouché / Plus d’eau chaude / Un robinet goutte / La baignoire à remplacer par une douche / Autre chose (carreau `--rose`, simple lien vers `#devis`).

**Comportement**
- `<button aria-expanded aria-controls>` ; panneaux en `role="region"` avec `aria-labelledby`. Le premier est ouvert au chargement, pour montrer le principe.
- Un seul carreau déposé à la fois ; le précédent se repose. Retoucher un carreau déposé le repose. En desktop, il en reste toujours un d’ouvert.
- Dépose : le blanc (pseudo-élément) avance de 2 %, bascule de 5°, glisse vers le bas et sort en 320 ms ; la cavité apparaît dessous. Repose : 220 ms en sens inverse. Le bouton est en `overflow:hidden`.
- Le libellé reste au même endroit et passe en blanc sur `--creux`.
- Mobile : si le panneau dépasse le bas de l’écran, défiler en douceur juste assez pour voir le carreau et le prix. Ne jamais déplacer le focus. Échap repose le carreau.
- Survol : le carreau se soulève (`translateY(-2px) rotate(-.6deg)`, 120 ms). Rien d’autre ne bouge au survol sur le site.
- `prefers-reduced-motion` : changement immédiat. Sans JS : tous les panneaux sont visibles, chacun après son carreau.

**Cavités** : SVG `viewBox="0 0 240 90"`, `preserveAspectRatio="xMidYMid slice"`, calé en haut, 60 % de la hauteur du carreau. Aucun tuyau ne passe derrière le libellé. Tuyau = trait de 24 (`--cuivre`) et reflet de 8 décalé de 5 px vers le haut (`--cuivre-c`). Raccord = rectangle 24 × 36 (`--cuivre-r`).

| Panne | Dessin |
|---|---|
| Évier | tuyau horizontal à y = 34, raccord à x = 90, goutte `--eau` sous le raccord |
| Auréole | tuyau horizontal, disque `--eau` à 25 % d’opacité, rayon 40, centré à x = 150, petit point clair sur le tuyau |
| Chasse d’eau | tuyau descendant du haut à x = 60 jusqu’à y = 50, nappe `--eau` pleine de y = 58 à 90 |
| Bouché | tuyau d’évacuation de 40 de large, gris `#9AA8A1`, bouchon `#3B2A20` à x = 130 |
| Eau chaude | deux tuyaux horizontaux : celui du haut en `--rose`, celui du bas en `--eau` |
| Robinet | tuyau qui arrive de la gauche et finit en coude vers le bas à x = 150, goutte dessous |
| Baignoire | deux arrivées verticales à x = 80 et 160, coiffées chacune d’un raccord à y = 50 |

La goutte tombe une fois à l’ouverture (400 ms), sans boucle.

**Panneau** (fond `--vert`, marge intérieure 20 / 28 px) : H3, « À faire tout de suite » (texte gras, puis phrase), prix, détail, durée, puis deux boutons de 52 px : « Appeler » (citron) et « Demander un devis » (émail), qui mène à `#devis` et présélectionne la nature du problème.

1. **Ça fuit sous l’évier**
   À faire tout de suite : Fermez les deux petits robinets sous l’évier. S’ils sont grippés, coupez au compteur. Une bassine, et on respire.
   Prix : **93 € + la pièce**. Déplacement 35 €, première heure 58 €. Un joint ou un flexible coûte entre 5 et 20 €.
   Durée : moins d’une heure en général.
2. **Une auréole au mur ou au plafond**
   À faire : Coupez l’eau au compteur et notez les chiffres. S’ils bougent encore une heure après, la fuite est avant la maison. Sinon, elle est chez vous.
   Prix : **190 €** la recherche de fuite, déplacement compris. J’en déduis la moitié si je fais la réparation.
   Durée : une à deux heures. J’écoute, je mesure, et je n’ouvre qu’ensuite.
3. **La chasse d’eau coule sans arrêt**
   À faire : Fermez le robinet sur le côté du réservoir. Vous pouvez encore tirer la chasse au seau.
   Prix : **130 €** mécanisme neuf compris, tout posé.
   Durée : 45 minutes.
4. **C’est bouché**
   À faire : Pas de soude. Elle ronge les joints, et c’est moi qui la reçois en démontant. Essayez la ventouse, trop-plein bouché avec un chiffon.
   Prix : **120 €** au furet, évier, douche ou WC, déplacement compris.
   Durée : une heure. Si le bouchon est dans la rue, je vous le dis et je ne facture que le déplacement.
5. **Plus d’eau chaude**
   À faire : Regardez le disjoncteur du chauffe-eau. S’il a sauté, remontez-le une fois, pas deux.
   Prix : **93 € + la pièce** pour une réparation. **890 €** pour un chauffe-eau électrique mural de 200 litres neuf, posé, ancien emporté.
   Durée : diagnostic dans l’heure. S’il ne vaut pas la réparation, je vous le dis avant de l’ouvrir.
6. **Un robinet goutte**
   À faire : Rien ne presse, mais un goutte-à-goutte peut perdre plus de 30 000 litres par an. Fermez l’arrivée sous le lavabo entre deux usages.
   Prix : **93 € + la pièce**. Une cartouche coûte entre 15 et 40 €. Si vous avez déjà acheté le robinet neuf, je le pose au même tarif.
   Durée : moins d’une heure.
7. **La baignoire à remplacer par une douche**
   À faire : Mesurez la baignoire et envoyez-moi deux photos par SMS. Cela suffit pour une première fourchette.
   Prix : **de 3 800 à 6 500 €**, receveur, paroi et robinetterie posés. Carrelage à part.
   Durée : quatre à six jours, avec un WC utilisable chaque soir.

### 8.2 Urgence fuite (`#fuite`, fond `--email`)
Mobile : H2, photo `robinet-eau` 335 × 230 px, texte. Desktop : photo carrée de 460 px à gauche (colonnes 1–5), texte colonnes 6–12.
H2 : **Ça coule en ce moment ?**
Liste numérotée (vraie séquence ; numéros en Familjen 700, sans pastille) :
1. **Fermez le robinet d’arrêt général.** Il est près du compteur : garage, cave, placard d’entrée ou regard dehors. Quart de tour ou volant, toujours dans le sens des aiguilles d’une montre.
2. **Ouvrez un robinet en bas de la maison.** Les tuyaux se vident là plutôt que dans votre plafond.
3. **Coupez l’électricité** si l’eau approche d’une prise ou du tableau.
4. **Appelez-moi.** Je décroche de 7 h à 21 h, 7 jours sur 7. Je vous donne une heure d’arrivée, pas une demi-journée.

Bouton citron : **Appeler le 05 36 49 27 14**. Lien : **Envoyer une photo par SMS** (`sms:`).
Sous les actions, petit texte : La nuit, je dors. L’eau coupée, une fuite attend 7 h. Pour une odeur de gaz, n’attendez personne : sortez et appelez le 0 800 47 33 33, gratuit, jour et nuit. (numéro en lien `tel:0800473333`)

### 8.3 Tarifs (`#tarifs`, fond `--blanc`)
Desktop : H2 et règle de calcul à gauche (colonnes 1–4), tableau à droite (colonnes 6–12).
H2 : **Les prix, avant de sonner chez vous**
Texte : Prix TTC, avec la TVA à 10 % des logements de plus de deux ans. Au-delà de la première heure, je compte par quart d’heure. Le devis est gratuit, écrit, et je ne commence rien sans votre accord.

Vraies `<table>` sans cadre, lignes de 56 px au moins séparées par un trait de 1 px `--joint`, prix à droite en Familjen 700, 20 px.

*Au temps passé*
| | |
|---|---|
| Main-d’œuvre, première heure | 58 € |
| Quart d’heure suivant | 14,50 € |
| Déplacement, Castres et 15 km autour | 35 € |
| Déplacement, Mazamet, Puylaurens, Réalmont, Revel | 45 € |

*Au forfait, déplacement compris*
| | |
|---|---|
| Débouchage au furet | 120 € |
| Mécanisme de chasse d’eau, fourni et posé | 130 € |
| Groupe de sécurité de chauffe-eau, fourni et posé | 145 € |
| Recherche de fuite | 190 € |
| Chauffe-eau électrique mural de 200 litres, posé | 890 € |

Petit texte : À plus de 15 km de Castres, ajoutez 10 € aux forfaits.

H3 : **Soir, week-end, jours fériés**
Seule la main-d’œuvre augmente : + 30 % de 18 h 30 à 21 h et le samedi après-midi, + 50 % le dimanche et les jours fériés. L’heure du dimanche revient donc à 87 €. Si ça peut attendre lundi, je vous le dirai.

H3 : **Ce que je ne facture pas**
Liste simple, sans coches : Le devis, même si vous ne donnez pas suite. / Le conseil au téléphone, même quand il vous évite ma visite. / Le stationnement et le temps passé à chercher votre rue. / L’évacuation de l’ancien appareil. / Le carreau que je casse en trop.

### 8.4 Salles de bains (`#bains`, fond `--email`)
Desktop : `sdb-damier` colonnes 1–7, 560 px de haut ; à droite, colonnes 8–12, `vasques-bois` 330 px et `robinet-ancien` 200 px, joint de 30 px. Texte dessous sur deux colonnes : H2 à gauche, paragraphes à droite. Mobile : H2, texte, `sdb-damier` pleine largeur 300 px, puis les deux autres côte à côte, 160 px, joint 6 px.
H2 : **Refaire la salle de bains sans vivre au chantier**
Texte : Je remplace une baignoire, je déplace un lavabo, je reprends les arrivées d’eau et les évacuations. Pour le carrelage, je travaille avec un carreleur de Labruguière : deux devis séparés, un seul calendrier.
L’eau est coupée le matin et rendue le soir. Si un tuyau encastré doit être repris, j’ouvre au droit du raccord et je vous montre avant de refermer.
Lien : **Demander un devis pour une salle de bains** (vers `#devis`, nature présélectionnée).

### 8.5 Avis (`#avis`, fond `--rose`)
H2 : **Ce qu’ils en ont dit**
Intro : Après chaque intervention, j’envoie un SMS pour savoir si ça tient. Voici six réponses.
Pas de cartes, d’étoiles ni de guillemets géants. Desktop : premier avis en grand (Familjen 600, 34 px, colonnes 1–8), les cinq autres sur deux colonnes de hauteurs libres, séparés par du blanc. Mobile : premier avis en 23 px, puis liste. Sous chaque avis : nom en gras, puis commune, travaux et date.

1. « Il a cassé un carreau de la douche, un seul, et il avait raison sur l’endroit. Le précédent voulait ouvrir toute la cloison. » **Martine F.**, Castres, fuite encastrée, 08/12/2026
2. « Appelé un dimanche à 10 h, il était là à 11 h. Il m’a annoncé la majoration avant de prendre la route. 134 € avec la pièce, facture sur place. » **Julien P.**, Labruguière, fuite sous évier, 15/11/2026
3. « Chauffe-eau changé dans la matinée, vieux ballon emporté. Il a aussi trouvé pourquoi le disjoncteur sautait. » **Nadia B.**, Saïx, chauffe-eau 200 litres, 21/10/2026
4. « Bon travail, mais le chantier a duré sept jours au lieu de cinq à cause d’un receveur livré fendu. Il a prévenu tout de suite et n’a rien facturé de plus. J’aurais quand même préféré cinq. » **Hervé et Colette M.**, Soual, baignoire remplacée par une douche, 18/09/2026
   Réponse, en retrait : « C’est exact. Depuis, j’ouvre les cartons à la livraison, pas le matin de la pose. Rémi »
5. « Il m’a fait fermer un robinet au téléphone et le problème était réglé. Il n’est même pas venu. » **Sandrine L.**, Mazamet, chasse d’eau, 02/07/2026
6. « Je loue deux gîtes. Il passe avant la saison, vérifie les groupes de sécurité et m’envoie des photos. C’est carré. » **Patrick D.**, Puylaurens, entretien annuel, 14/04/2026

Contrôle de l’avis 2 : 35 + 87 + 12 € de pièce = 134 €.

### 8.6 Rémi et l’eau d’ici (`#remi`, fond `--email`, texte seul)
Desktop : deux colonnes égales, un H2 chacune. Mobile : l’une après l’autre.
H2 : **Un seul plombier, et c’est moi**
J’ai passé mon CAP d’installateur sanitaire en 2006, travaillé huit ans chez les autres, puis ouvert mon entreprise à Castres en 2014. Celui qui répond au téléphone est celui qui vient, et celui qui revient si ça ne va pas.
Je ne fais ni chaudière gaz, ni climatisation, ni piscine. D’autres le font mieux, et je vous donnerai leur nom.
Travaux couverts par une assurance décennale, attestation jointe au devis.

H2 : **Avant d’acheter un adoucisseur**
L’eau de Castres tourne autour de 11 degrés français, celle de Mazamet est encore plus douce, parfois sous 2 degrés. À ce niveau, un adoucisseur ne sert à rien, et une eau trop douce attaque les tuyaux métalliques.
Si on veut vous en vendre un, appelez-moi avant. Je n’en vends pas, ça simplifie la conversation.

### 8.7 Communes et horaires (`#communes`, fond `--blanc`)
Desktop : communes colonnes 1–7, horaires et adresse colonnes 9–12. Pas de carte intégrée.
H2 : **Où je viens, et en combien de temps**
Texte : Délais en cas de fuite, le temps de finir ce que j’ai en main et de faire la route. Au téléphone, je vous donne l’heure réelle.
Tableau à deux colonnes d’après le chapitre 5, délais en Familjen 700 à gauche : **45 min** Castres / **1 h** Saïx, Navès, Labruguière, Roquecourbe, Soual, Viviers-lès-Montagnes, Cambounet-sur-le-Sor, Sémalens, Vielmur-sur-Agout / **1 h 15** Mazamet, Aussillon, Puylaurens, Réalmont / **1 h 30** Revel.
Petit texte : Votre commune n’y est pas ? Appelez, on regarde la route ensemble.

H2 : **Horaires**
Statut calculé, puis `<dl>` ; jour courant en gras :
Lundi au vendredi : 8 h – 12 h, 13 h 30 – 18 h 30 / Samedi : 9 h – 12 h / Dimanche et jours fériés : fermé / Fuites : 7 h – 21 h, tous les jours
**Rémi Cabanel**, 9 rue des Faïenciers, 81100 Castres
Petit texte : C’est l’atelier. Je suis souvent chez quelqu’un : appelez avant de passer.
Bouton secondaire (fond `--eau`) : **Itinéraire** (Google Maps, nouvel onglet, `rel="noopener"`).

### 8.8 Devis (`#devis`, fond `--eau`)
Desktop : formulaire colonnes 1–7 ; à droite, `evier-inox` 380 × 380 px, puis coordonnées. Mobile : formulaire seul, coordonnées dessous.
H2 : **Un devis, ou juste une question**
Texte : Je réponds dans la journée si vous écrivez avant 17 h, sinon le lendemain matin. Pour une fuite, appelez : je lis mal les formulaires sous un évier.

Le formulaire est un pan de mur : grille à joint de 6 px sur fond `--joint`. Chaque champ est un carreau blanc, étiquette visible dedans en haut (15 px, 600), saisie dessous (17 px), 76 px de haut. Champ creux : `inset 2px 3px 0 #DFE7E1`. Focus : contour `--vert` 3 px. Nom et Téléphone côte à côte à partir de 600 px, de même pour Commune et Nature ; Message sur toute la largeur, 150 px.

| Champ | `name` | Règle | Erreur |
|---|---|---|---|
| Votre nom | `nom` | requis, `autocomplete="name"` | Il me faut un nom pour vous rappeler. |
| Téléphone | `telephone` | requis, `type="tel"`, 10 chiffres ou +33 | Ce numéro semble incomplet : dix chiffres, par exemple 06 39 98 41 63. |
| Commune | `commune` | requis, `<input list>` avec les communes, saisie libre | Indiquez la commune, pour le délai et le déplacement. |
| Nature du problème | `nature` | `<select>` requis : les 7 pannes, « Salle de bains complète », « Autre chose » | Choisissez ce qui s’en approche le plus. |
| Message (facultatif) | `message` | aide : « Ce que vous voyez, depuis quand, et si l’eau est coupée. » | |
| Consentement | `consentement` | case requise de 24 px, étiquette cliquable de 44 px | Cochez la case pour que je puisse vous répondre. |

Consentement : « J’accepte que Rémi Cabanel utilise ces informations pour me répondre. Rien d’autre, et aucune revente. » avec lien « Données personnelles » vers `mentions-legales.html#donnees`.
Bouton (fond `--vert`, texte blanc, 60 px, émail `inset 0 2px 0 #2B5A4F`) : **Envoyer la demande**

Technique : `POST https://api.web3forms.com/submit` ; champs cachés `access_key` = `VOTRE_CLE_WEB3FORMS` (commentaire dans le code, jamais visible), `subject` = « Demande depuis le site : {nature}, {commune} », `from_name` = « Site Rémi Cabanel » ; honeypot `botcheck` (case masquée, hors tabulation). Envoi par `fetch` en JSON, `novalidate` posé par JS, erreurs sous les champs reliées par `aria-describedby`, focus sur la première erreur.

États (`aria-live="polite"`) :
- Envoi : bouton désactivé, « Envoi en cours… »
- Succès : le formulaire laisse place à un carreau émail plein : H3 « C’est bien arrivé », texte « Merci {nom}. Je vous rappelle au {téléphone}, dans la journée ou demain matin. Si ça se met à couler entre-temps, appelez le 05 36 49 27 14. »
- Échec (réseau ou réponse sans `success`) : la saisie est conservée. « L’envoi n’a pas abouti. Votre texte est toujours là. Appelez le 05 36 49 27 14 ou envoyez-le par e-mail. » Le lien e-mail est un `mailto:` prérempli avec la saisie.

Coordonnées : téléphone, « SMS et photos : 06 39 98 41 63 », e-mail.

### 8.9 Pied de page (fond `--vert`)
En haut, une plinthe : 12 px de carreaux `--eau` de 80 px séparés de joints de 6 px (`repeating-linear-gradient` à bords nets).
Rémi Cabanel, plombier à Castres / 9 rue des Faïenciers, 81100 Castres / 05 36 49 27 14 / contact@cabanel-plombier.fr
SIRET 804 371 926 00017. Assurance décennale.
Liens : Pannes et prix, Tarifs, Avis, Devis, Mentions légales.
Dernière ligne, 14 px, `#BFD8CC` : « Site de démonstration conçu par Vitrine & Co. » C’est la **seule** mention de ce type sur le site.

### 8.10 Menu mobile
Panneau sous l’en-tête, fond `--joint`, joint 6 px, carreaux blancs de 72 px sur 2 colonnes : Pannes et prix / Ça coule en ce moment / Tarifs / Salles de bains / Avis / Communes et horaires ; puis un carreau pleine largeur, « Demander un devis » (`--vert`, texte blanc). Le bouton devient « Fermer ». `aria-expanded`, Échap ferme et rend le focus, un lien ferme, le reste de la page est `inert`. La barre d’appel reste visible. Ouverture en 160 ms.

## 9. Mentions légales (`mentions-legales.html`)
Même en-tête, barre mobile et pied de page ; liens vers `index.html#…`. Titre d’onglet : « Mentions légales | Rémi Cabanel, plombier à Castres ». Fond `--email`, une colonne de 680 px. H1 « Mentions légales » (32 / 52 px).

- **Éditeur du site.** Rémi Cabanel, entrepreneur individuel (EI), plombier. 9 rue des Faïenciers, 81100 Castres. Téléphone : 05 36 49 27 14. E-mail : contact@cabanel-plombier.fr. Directeur de la publication : Rémi Cabanel.
- **Immatriculation.** SIRET 804 371 926 00017. Code APE 43.22A, travaux d’installation d’eau et de gaz en tous locaux. Inscrit au Registre national des entreprises (RNE), secteur des métiers et de l’artisanat, chambre de métiers et de l’artisanat du Tarn. TVA intracommunautaire : FR36 804 371 926.
- **Assurances.** Responsabilité civile professionnelle et garantie décennale : Mutuelle des Bâtisseurs d’Oc, 14 allée des Verdiers, 31000 Toulouse. Contrat n° 81-204719-D. Couverture : France métropolitaine. Attestation remise avec chaque devis.
- **Prix et devis.** Les prix affichés sont en euros, TTC, TVA à 10 % pour les logements achevés depuis plus de deux ans, 20 % dans les autres cas. Le devis est gratuit et valable trois mois. Une facture détaillée est remise après chaque intervention.
- **Droit de rétractation.** Pour un contrat signé chez vous, vous disposez de quatorze jours pour changer d’avis. Ce droit ne s’applique pas aux réparations urgentes que vous avez expressément demandées, dans la limite de ce qui est strictement nécessaire à l’urgence.
- **Médiation de la consommation.** Écrivez-moi d’abord : la plupart des désaccords se règlent en un appel. Sinon, vous pouvez saisir gratuitement le médiateur : Médiation Artisans et Consommateurs d’Occitanie, 6 rue du Moulin-Neuf, 31000 Toulouse.
- **Hébergement.** GitHub Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis. Service GitHub Pages, https://pages.github.com.
- **Données personnelles** (`id="donnees"`). Le formulaire recueille votre nom, votre téléphone, votre commune, la nature du problème et votre message. Ils servent uniquement à vous répondre et à établir un devis, sur la base de votre consentement. Ils transitent par Web3Forms, qui les transmet à ma messagerie. Je les garde un an si vous ne donnez pas suite ; les devis acceptés et les factures sont conservés dix ans. Vous pouvez demander à consulter, corriger ou supprimer vos données, ou retirer votre accord, à contact@cabanel-plombier.fr. En cas de désaccord, vous pouvez saisir la CNIL (www.cnil.fr). L’hébergeur enregistre l’adresse IP des visiteurs pour des raisons de sécurité.
- **Cookies.** Ce site n’en dépose aucun. Il ne mesure pas l’audience et ses polices sont hébergées sur place.
- **Crédits photos.** Photos d’illustration publiées sur Unsplash : un lien par photo, « Évier et carrelage métro, par {auteur} », etc. Auteurs à prendre dans `SOURCES.md`. Ajouter : « La photo d’accueil a été retouchée. » Si un auteur est introuvable, lier la photo sans inventer de nom.
- **Polices.** Familjen Grotesk et Golos Text, licence SIL Open Font 1.1.

## 10. Page 404 (`404.html`)
Chemins absolus `/site-plombier/…`, car GitHub la sert à toute profondeur. `noindex`. Titre d’onglet : « Page introuvable | Rémi Cabanel, plombier à Castres ».
Fond `--eau`, pan de mur avec un carreau manquant : cavité vide, bout de tuyau bouché (tuyau et raccord). Desktop : mur à droite, 3 rangées décalées ; mobile : 200 px en haut.
H1 : **Il n’y a rien derrière ce carreau.**
Texte : La page a été déplacée, ou l’adresse contient une faute. Le téléphone, lui, fonctionne.
Boutons : **Revenir à l’accueil** (`--vert`), **Appeler le 05 36 49 27 14** (citron).

## 11. Favicon et partage
`favicon.svg`, 32 × 32 : fond `--joint`, quatre carreaux de 13 px, joints de 2 px. Trois blancs ; celui du bas à droite est `--creux`, traversé d’un trait horizontal `--cuivre-c` de 5 px. Même dessin en `apple-touch-icon.png` 180 px. `theme-color` : `#F3F6F2`.
Image de partage `partage.jpg`, 1200 × 630, 90 Ko au plus, capture d’une page dédiée : photo du hero à droite avec trou, H1 à gauche.

## 12. SEO et JSON-LD
- Titre : **Plombier à Castres (81), fuites et dépannage | Rémi Cabanel**
- Description : « Rémi Cabanel, plombier à Castres depuis 2014. Fuite : chez vous en 45 min environ, de 7 h à 21 h, 7 jours sur 7. Prix affichés, devis gratuit. 05 36 49 27 14. »
- `lang="fr"`, canonical `https://vitrine-co.github.io/site-plombier/`, Open Graph (`fr_FR`), `sitemap.xml` (accueil et mentions), `robots.txt`.
- Ne mettre ni `aggregateRating` ni `review`.

```json
{
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": "https://vitrine-co.github.io/site-plombier/#entreprise",
  "name": "Rémi Cabanel, plombier",
  "description": "Dépannage, fuites, débouchage, chauffe-eau électriques et salles de bains à Castres et alentour.",
  "url": "https://vitrine-co.github.io/site-plombier/",
  "image": "https://vitrine-co.github.io/site-plombier/partage.jpg",
  "telephone": "+33536492714",
  "email": "contact@cabanel-plombier.fr",
  "founder": {"@type": "Person", "name": "Rémi Cabanel"},
  "foundingDate": "2014",
  "vatID": "FR36804371926",
  "priceRange": "58 € de l’heure, déplacement 35 €",
  "address": {"@type": "PostalAddress", "streetAddress": "9 rue des Faïenciers", "postalCode": "81100", "addressLocality": "Castres", "addressRegion": "Occitanie", "addressCountry": "FR"},
  "geo": {"@type": "GeoCoordinates", "latitude": 43.606, "longitude": 2.241},
  "openingHoursSpecification": [
    {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "08:00", "closes": "12:00"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Friday"], "opens": "13:30", "closes": "18:30"},
    {"@type": "OpeningHoursSpecification", "dayOfWeek": "Saturday", "opens": "09:00", "closes": "12:00"}
  ],
  "areaServed": ["Castres","Saïx","Navès","Labruguière","Roquecourbe","Soual","Viviers-lès-Montagnes","Cambounet-sur-le-Sor","Sémalens","Vielmur-sur-Agout","Mazamet","Aussillon","Puylaurens","Réalmont","Revel"],
  "hasOfferCatalog": {"@type": "OfferCatalog", "name": "Tarifs TTC", "itemListElement": [
    {"@type": "Offer", "name": "Débouchage au furet", "price": "120", "priceCurrency": "EUR"},
    {"@type": "Offer", "name": "Recherche de fuite", "price": "190", "priceCurrency": "EUR"},
    {"@type": "Offer", "name": "Mécanisme de chasse d’eau posé", "price": "130", "priceCurrency": "EUR"},
    {"@type": "Offer", "name": "Chauffe-eau électrique mural de 200 litres posé", "price": "890", "priceCurrency": "EUR"}
  ]}
}
```

## 13. Fichiers et contrôles
À livrer : `index.html`, `mentions-legales.html`, `404.html`, `style.css`, `script.js`, `fonts/`, `images/`, favicon, `robots.txt`, `sitemap.xml`. À supprimer : `lottie-player.js`, `water-pipe-leakage-repair.json`. Accueil sous 600 Ko au total, 450 Ko visés.

À vérifier avant de rendre :
1. À 375 × 812 : H1, statut, délai, bouton d’appel et photo visibles sans défiler, à toute heure (tester chaque texte de statut).
2. Le trou épouse exactement le carreau de la photo à 320, 375, 768, 1024, 1440 et 1920 px ; le carreau déposé est entier et visible.
3. Aucun défilement horizontal à 320 px ; aucun chevauchement ; cibles tactiles de 44 px au moins.
4. Mur utilisable au clavier, sans JS et avec animations réduites.
5. Prix identiques entre mur, tarifs et JSON-LD ; numéro identique partout.
6. Aucun texte de travail visible, aucune marque lisible sur les photos.

## 14. À remplacer avant une vraie mise en ligne (journal, jamais sur le site)
- Clé Web3Forms ; identité, coordonnées et SIRET (clé de contrôle volontairement fausse) ; avis, tous inventés ; photos, toutes d’Unsplash.
- Assureur et médiateur : noms inventés, pour ne pas prêter de contrat à un organisme réel.
- Le nom « Cabanel » : plusieurs recherches web n’ont fait ressortir aucun plombier de ce nom dans le Tarn, sans consultation du registre officiel. Le domaine de l’e-mail et l’existence de la rue n’ont pas pu être vérifiés.
