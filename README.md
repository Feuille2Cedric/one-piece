<div align="center">
  <img src="assets/jolly-roger.svg" width="112" alt="Emblème de Grand Line Quiz">
  <h1>Grand Line Quiz</h1>
  <p><strong>Un quiz One Piece écrit à la main et quatre mini-jeux de pirate.</strong></p>
  <p>La Route de Grand Line, le Memory du Sunny à deux joueurs, et quatre jeux originaux : primes, avis de recherche, planche et pavillons.</p>

  <p><strong><a href="https://feuille2cedric.github.io/one-piece/">Jouer en ligne</a></strong></p>
</div>

## Lancer le jeu

Ouvrir simplement `index.html` dans un navigateur récent. Aucun compte, serveur ou programme d’installation n’est nécessaire. Les scores, classements et rangs sont conservés dans le navigateur sous la clé indépendante `onePieceQuizStats`.

## Modes disponibles

| Mode | Format | Particularité |
|---|---|---|
| 🏴‍☠️ **La Route de Grand Line** | 5 à 50 questions, quatre choix | Série multiplicatrice, bonus de rapidité calculé au dixième de seconde, trois pouvoirs (Haki de l’observation, Coup de vent, Haki royal) et cinq Top 10 |
| 💰 **Chasseur de primes** | Plus ou moins, 20 duels maximum, 3 vies | Deux avis de recherche : la prime de droite est-elle plus haute ou plus basse ? Révélation animée en Berrys, la carte gagnante devient la référence suivante (primes les plus récentes connues) |
| 📜 **Avis de recherche** | 8 manches, 6 suspects | Un avis flouté révèle 5 indices un par un : trouver au 1er indice vaut 500 points, au 5e 100 points ; une erreur fait perdre la manche |
| 🏴‍☠️ **La Planche** | 5 mots, 6 erreurs maximum | Pendu pirate : chaque mauvaise lettre fait avancer le prisonnier vers les Rois des mers. Clavier à l’écran ou physique, accents et ponctuation affichés d’office |
| 🚩 **Pavillons** | 60 secondes | Range chaque personnage sous le bon pavillon parmi 4 : +2 s si juste, −3 s si faux, combo multiplicateur |
| 🧠 **Memory du Sunny 1V1** | 6, 8, 10 ou 12 paires | Deux joueurs locaux ; une paire trouvée reste visible et permet de rejouer |

Les quatre mini-jeux se lancent directement depuis l’accueil. Ils rapportent de l’XP et comptent dans les parties jouées, le taux de réussite et la meilleure série. Les tirages de la Route évitent deux réponses identiques dans une même partie. Le Memory reste limité à quatre lignes : le nombre de colonnes augmente avec la difficulté.

## Banque de questions

La banque de `questions.js` est **rédigée à la main** : de vraies questions de quiz, des explications courtes et des leurres plausibles du même type (pas de réponse trahie par sa majuscule). Elle remplace l’ancienne banque de 10 000 questions générées automatiquement depuis le wiki, jugée trop peu intéressante.

- Quatre difficultés : **facile** (tout fan de la série principale), **moyen**, **difficile** et **impossible** (détails pointus mais vérifiables).
- Six à huit catégories équilibrées ; le tirage de la Route répartit équitablement les catégories sélectionnées.
- Le nombre de questions affiché sur l’accueil et dans le pied de page est calculé à partir de la banque réelle (`QUIZ_META.count`) : il n’est jamais écrit en dur.

Les anciens scripts de génération restent dans `tools/` pour mémoire, mais ne sont plus utilisés par le jeu.

## Illustrations

Aucune image externe n’est chargée : après chaque réponse, l’emblème local du jeu sert d’illustration. Les mini-jeux sont dessinés en CSS, SVG et emojis. Les propositions restent uniquement textuelles.

Les deux éléments graphiques locaux sont des SVG originaux :

- `assets/jolly-roger.svg` pour l’identité du jeu ;
- `assets/luffy-gum-gum-slider-v2.png` pour la jauge de 5 à 50 questions. Cette illustration locale montre Luffy entier lançant un coup de poing élastique ; le rayon interactif est aligné sur le centre du poing après contrôle dans le navigateur.

## Progression

Les rangs utilisent la même courbe exigeante que le jeu Dragon Ball : Mousse, Matelot, Pirate d’East Blue, Supernova, Capitaine pirate, Corsaire redouté, Commandant d’Empereur, Empereur des mers, Seigneur des pirates et Roi des Pirates.

La Route de Grand Line enregistre un Top 10 général et un Top 10 séparé pour chaque difficulté. Les classements One Piece ne partagent aucune donnée avec le jeu Dragon Ball.

## Structure

```text
one piece/
├── assets/
│   ├── jolly-roger.svg
│   └── luffy-gum-gum-slider-v2.png
├── games/                 un fichier .js + .css par mini-jeu
│   ├── bounty.*           Chasseur de primes
│   ├── wanted.*           Avis de recherche
│   ├── plank.*            La Planche
│   └── crews.*            Pavillons
├── tools/
│   └── arcade-harness.html  banc d’essai d’un mini-jeu (?game=<id>)
├── app.js                 moteur commun (identique dans Dragon Quiz)
├── arcade.css             écran générique des mini-jeux
├── config.js              textes, rangs, clé de sauvegarde propres à One Piece
├── gameplay.css
├── HISTORIQUE_PROMPTS.md
├── index.html
├── one-piece.css
├── polish.css
├── questions.js           banque rédigée à la main
├── README.md
├── SOURCES.md
└── styles.css
```

`app.js` est le même fichier dans les deux quiz : tout ce qui diffère (noms des modes, rangs, libellés, image de repli, clé `localStorage`) est dans `config.js`. Chaque mini-jeu s’enregistre dans `window.QUIZ_GAMES` et reçoit du moteur un objet `ctx` (zone de jeu, questions, en-tête, minuteurs nettoyés automatiquement, fin de partie).
