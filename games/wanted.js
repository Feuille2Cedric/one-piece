/* =====================================================================
   AVIS DE RECHERCHE (wanted) — « Qui est-ce ? » façon affiche WANTED.
   5 indices du plus vague au plus évident, 6 suspects, 8 manches.
   1 indice = 500 pts, 2 = 400 … 5 = 100 ; erreur = manche perdue.
   ===================================================================== */
(function () {
  "use strict";

  // n : nom affiché (VF, aligné sur questions.js) ; w : titre de la page du wiki fandom FR si différent ;
  // g : genre grammatical des indices (les leurres ont toujours le même) ; pool : groupe/équipage
  // (leurres piochés d'abord dans le même groupe) ; t : niveau 1 (connu) → 3 (pointu) ;
  // e : emoji de repli ; b : prime la plus récente connue (฿) ; aff : affiliation affichée sans prime.
  const ROSTER = [
    // ---------------- NIVEAU 1 : têtes d'affiche (indices 1-3 quand même pointus) ----------------
    { n: "Monkey D. Luffy", g: "m", pool: "mugi", t: 1, e: "🍖", ep: "Chapeau de paille", b: 3000000000, c: [
      "Il a passé l'ellipse de deux ans sur l'île de Rusukaina, dans le Calm Belt.",
      "Son tout premier ami en mer était un mousse terrorisé.",
      "Il s'est introduit de lui-même dans Impel Down pour sauver son frère.",
      "Son fruit du démon s'est révélé être un Zoan mythique.",
      "Capitaine au chapeau de paille dont le corps s'étire comme du caoutchouc."] },
    { n: "Roronoa Zoro", g: "m", pool: "mugi", t: 1, e: "⚔️", ep: "Chasseur de pirates", b: 1111000000, c: [
      "Il a passé l'ellipse sur l'île de Kuraigana.",
      "On l'a recruté alors qu'il était attaché à un poteau dans une base de la Marine.",
      "Une cicatrice lui barre l'œil gauche, qu'il garde fermé.",
      "Il manie Enma, le sabre de Kozuki Oden.",
      "Épéiste du Chapeau de paille qui se bat avec trois sabres."] },
    { n: "Nami", g: "f", pool: "mugi", t: 1, e: "🍊", ep: "La Chatte voleuse", b: 366000000, c: [
      "Elle a passé l'ellipse sur Weatheria, une île céleste de savants.",
      "Son tatouage à l'épaule gauche mêle un moulin à vent et un agrume.",
      "Pendant des années, elle a volé les trésors des pirates.",
      "Sa mère adoptive a été tuée par un homme-poisson.",
      "Navigatrice de l'équipage du Chapeau de paille."] },
    { n: "Usopp", g: "m", pool: "mugi", t: 1, e: "🎯", ep: "Dieu Usopp", b: 500000000, c: [
      "Il a passé l'ellipse dans un archipel peuplé de plantes géantes.",
      "Il a quitté l'équipage un temps, avant de revenir caché derrière un masque.",
      "Son père navigue dans l'équipage du Roux.",
      "Il racontait des histoires à une jeune héritière malade pour la distraire.",
      "Tireur d'élite au long nez de l'équipage du Chapeau de paille."] },
    { n: "Sanji", g: "m", pool: "mugi", t: 1, e: "🍳", ep: "La Jambe noire", b: 1032000000, c: [
      "Il a passé l'ellipse dans un royaume de travestis.",
      "Enfant, il a survécu à un naufrage sur un rocher avec l'homme qui l'a ensuite élevé.",
      "Il est le troisième fils d'une famille royale de North Blue.",
      "Il ne se bat qu'avec les jambes pour protéger ses mains.",
      "Cuisinier de l'équipage du Chapeau de paille, au sourcil en vrille."] },
    { n: "Tony Tony Chopper", w: "Tony-Tony Chopper", g: "m", pool: "mugi", t: 1, e: "🦌", ep: "Amateur de barbe à papa", b: 1000, c: [
      "Il a passé l'ellipse dans le royaume de Torino, peuplé d'oiseaux géants.",
      "Son premier mentor rêvait de guérir tout un pays avec des cerisiers en fleurs.",
      "Il a créé des pilules, les Rumble Balls, pour multiplier ses transformations.",
      "Son fruit du démon lui donne une apparence humaine.",
      "Renne au nez bleu, médecin de l'équipage du Chapeau de paille."] },
    { n: "Nico Robin", g: "f", pool: "mugi", t: 1, e: "📖", ep: "Enfant démon", b: 930000000, c: [
      "Elle a passé l'ellipse auprès de l'Armée révolutionnaire.",
      "Elle était déjà recherchée à l'âge de 8 ans.",
      "Elle a travaillé pour Baroque Works sous un nom de code.",
      "Elle sait lire les Ponéglyphes.",
      "Archéologue de l'équipage du Chapeau de paille, qui fait pousser des bras partout."] },
    { n: "Franky", g: "m", pool: "mugi", t: 1, e: "🤖", ep: "Cyborg", b: 394000000, c: [
      "Il a passé l'ellipse dans un ancien laboratoire du Dr Vegapunk.",
      "Il cachait les plans d'une arme antique, qu'il a fini par brûler.",
      "Il a dirigé une bande de démolisseurs à Water Seven.",
      "Son corps se recharge au cola.",
      "Charpentier cyborg qui a construit le Thousand Sunny."] },
    { n: "Brook", g: "m", pool: "mugi", t: 1, e: "💀", ep: "Soul King", b: 383000000, c: [
      "Pendant l'ellipse, il est devenu une star de la musique.",
      "Il a fait partie des Pirates Rumbar.",
      "Un Grand Corsaire lui avait volé son ombre.",
      "Une baleine l'attend au pied de Reverse Mountain.",
      "Musicien squelette de l'équipage du Chapeau de paille."] },
    { n: "Jinbe", g: "m", pool: "mugi", t: 1, e: "🦈", ep: "Chevalier des mers", b: 1100000000, c: [
      "Il a refusé de combattre Barbe Blanche, ce qui lui a valu la prison.",
      "Il a été capitaine des Pirates du Soleil.",
      "Il a fait partie des Grands Corsaires.",
      "Il maîtrise le karaté des hommes-poissons.",
      "Homme-poisson requin-baleine, timonier du Chapeau de paille."] },
    { n: "Portgas D. Ace", g: "m", pool: "legend", t: 1, e: "🔥", ep: "Poing ardent", b: 550000000, c: [
      "Sa mère l'a porté vingt mois pour le protéger.",
      "Il a été vaincu par Barbe Noire sur l'île de Banaro.",
      "Il commandait la 2e flotte de Barbe Blanche.",
      "Il est mort à Marineford en protégeant son petit frère.",
      "Frère juré de Luffy, qui maniait le feu."] },
    { n: "Trafalgar Law", w: "Trafalgar D. Water Law", g: "m", pool: "supernova", t: 1, e: "🩺", ep: "Chirurgien de la mort", b: 3000000000, c: [
      "Le mot « DEATH » est tatoué sur ses doigts.",
      "Son équipage navigue à bord d'un sous-marin.",
      "Enfant, il souffrait d'une maladie mortelle venue de sa ville natale.",
      "Il a fait partie des Grands Corsaires.",
      "Capitaine des Pirates du Heart, qui découpe ses ennemis dans sa « Room »."] },
    { n: "Baggy", g: "m", pool: "legend", t: 1, e: "🤡", ep: "Le Clown", b: 3189000000, c: [
      "Il a avalé son fruit du démon par accident, à bord du navire de Gol D. Roger.",
      "Il s'est évadé d'Impel Down.",
      "Il a été proclamé l'un des Quatre Empereurs.",
      "Son corps se sépare en morceaux et les lames ne le blessent pas.",
      "Pirate au gros nez rouge, maquillé en clown."] },
    { n: "Barbe Blanche", w: "Edward Newgate", g: "m", pool: "legend", t: 1, e: "🌙", ep: "L'homme le plus fort du monde", b: 5046000000, c: [
      "Il disait ne vouloir aucun trésor : son rêve était d'avoir une famille.",
      "Dans sa jeunesse, il a fait partie de l'équipage de Rocks.",
      "Son navire s'appelait le Moby Dick.",
      "Son fruit du démon provoque des séismes.",
      "Empereur à la moustache en croissant de lune, mort debout à Marineford."] },
    { n: "Kaido", g: "m", pool: "legend", t: 1, e: "🐉", ep: "La créature la plus forte du monde", b: 4611100000, c: [
      "Il a été mousse dans l'équipage de Rocks.",
      "Il a tenté maintes fois de mourir, sans jamais y parvenir.",
      "Il est le père de Yamato.",
      "Il dirigeait les Pirates aux Cent Bêtes.",
      "Empereur capable de se changer en immense dragon azur."] },
    { n: "Big Mom", w: "Charlotte Linlin", g: "f", pool: "legend", t: 1, e: "🍰", ep: "Big Mom", b: 4388000000, c: [
      "Enfant, elle a été recueillie par une religieuse avec d'autres orphelins.",
      "Dans sa jeunesse, elle a fait partie de l'équipage de Rocks.",
      "Elle a eu plus de 80 enfants.",
      "Elle règne sur l'archipel de Tottoland.",
      "Impératrice des mers qui devient incontrôlable quand elle a envie de sucreries."] },
    { n: "Barbe Noire", w: "Marshall D. Teach", g: "m", pool: "legend", t: 1, e: "🌑", ep: "Barbe Noire", b: 3996000000, c: [
      "Il a vaincu Ace sur l'île de Banaro.",
      "Il a brièvement été Grand Corsaire.",
      "Il s'est emparé du pouvoir de Barbe Blanche à sa mort.",
      "Il est le seul à posséder deux fruits du démon.",
      "Empereur qui manipule les ténèbres en riant « Zehahaha ! »."] },
    { n: "Shanks", g: "m", pool: "legend", t: 1, e: "🍷", ep: "Le Roux", b: 4048900000, c: [
      "Bébé, il a été trouvé dans un coffre au trésor.",
      "Il a été mousse sur le navire de Gol D. Roger.",
      "Son arrivée a mis fin à la guerre de Marineford.",
      "Il a perdu un bras face à un Roi des mers pour sauver un enfant.",
      "Empereur aux cheveux rouges qui a confié son chapeau de paille à Luffy."] },
    { n: "Gol D. Roger", g: "m", pool: "legend", t: 1, e: "👑", ep: "Le Roi des pirates", b: 5564800000, c: [
      "Kozuki Oden a navigué dans son équipage.",
      "Il entendait la voix de toute chose.",
      "Malade, il s'est rendu de lui-même à la Marine.",
      "Ses derniers mots ont lancé la grande ère de la piraterie.",
      "Le premier homme à avoir porté le titre de Roi des pirates."] },
    { n: "Dracule Mihawk", g: "m", pool: "corsaire", t: 1, e: "🦅", ep: "Œil de faucon", b: 3590000000, c: [
      "Il vit dans un château en ruine sur une île désolée.",
      "Il a longtemps été le rival du Roux.",
      "Il a cofondé la Cross Guild.",
      "Il a battu Zoro avec un simple couteau.",
      "Le meilleur épéiste du monde."] },
    { n: "Crocodile", g: "m", pool: "corsaire", t: 1, e: "🐊", ep: "Sir Crocodile", b: 1965000000, c: [
      "Dans sa jeunesse, il a été battu par Barbe Blanche.",
      "Il s'est évadé d'Impel Down.",
      "Il dirigeait une organisation criminelle sous le nom de code Mr. 0.",
      "Un crochet d'or remplace l'une de ses mains.",
      "Ancien Grand Corsaire qui contrôle le sable."] },
    { n: "Donquixote Doflamingo", g: "m", pool: "corsaire", t: 1, e: "🦩", ep: "Le Démon céleste", b: 340000000, c: [
      "Enfant, il a tué son propre père.",
      "Son petit frère l'a trahi pour le compte de la Marine.",
      "Il est né parmi les Dragons célestes.",
      "Il a régné sur le royaume de Dressrosa.",
      "Grand Corsaire au manteau de plumes roses qui manipule des fils."] },
    { n: "Boa Hancock", g: "f", pool: "corsaire", t: 1, e: "🐍", ep: "L'Impératrice pirate", b: 1659000000, c: [
      "Elle porte dans le dos la marque des esclaves des Dragons célestes.",
      "Ses deux sœurs naviguent dans son équipage.",
      "Elle règne sur Amazon Lily, l'île des femmes.",
      "Elle change ses ennemis en pierre.",
      "Impératrice pirate follement amoureuse de Luffy."] },
    { n: "Monkey D. Garp", g: "m", pool: "marine", t: 1, e: "👊", aff: "MARINE", ep: "Le Héros de la Marine", c: [
      "Il s'est allié à Gol D. Roger contre l'équipage de Rocks.",
      "Il a refusé plusieurs fois le grade d'amiral.",
      "Il a confié deux garçons à une bande de bandits des montagnes.",
      "Il est le père du chef de l'Armée révolutionnaire.",
      "Vice-amiral, grand-père de Luffy."] },
    { n: "Akainu", w: "Sakazuki", g: "m", pool: "marine", t: 1, e: "🌋", aff: "MARINE", ep: "Le Chien rouge", c: [
      "Il a remporté un duel de dix jours sur Punk Hazard.",
      "Il défend une « Justice absolue ».",
      "Lors de la destruction d'Ohara, il a coulé le navire des réfugiés.",
      "Il a tué Ace à Marineford.",
      "Amiral en chef qui contrôle le magma."] },
    { n: "Smoker", g: "m", pool: "marine", t: 1, e: "💨", aff: "MARINE", ep: "Le Chasseur blanc", c: [
      "Son arme est un jitte dont la pointe est en granit marin.",
      "Sur Punk Hazard, Law a échangé son corps avec celui de sa subordonnée.",
      "Il était en poste à Loguetown quand il a croisé Luffy.",
      "Il fume deux cigares à la fois.",
      "Marine dont le corps se change en fumée."] },
    { n: "Sabo", g: "m", pool: "revo", t: 1, e: "🎩", ep: "Sabo", b: 602000000, c: [
      "Il a perdu la mémoire pendant des années.",
      "Il a remporté le tournoi du Colisée de Dressrosa sous un faux nom.",
      "Il a hérité du fruit du démon de son frère.",
      "Il est chef d'état-major de l'Armée révolutionnaire.",
      "Frère juré de Luffy et d'Ace, coiffé d'un haut-de-forme."] },
    { n: "Nefertari Vivi", g: "f", pool: "alabasta", t: 1, e: "🦆", aff: "ROYAUME D'ALABASTA", ep: "La Princesse du désert", c: [
      "Elle a mystérieusement disparu pendant la Rêverie.",
      "Son ami d'enfance a pris la tête des rebelles de son pays.",
      "Elle a infiltré Baroque Works sous le nom de Miss Wednesday.",
      "Elle se déplace à dos de canard, Karoo.",
      "Princesse d'Alabasta."] },

    // ---------------- NIVEAU 2 : seconds rôles bien connus ----------------
    { n: "Eustass Kid", g: "m", pool: "supernova", t: 2, e: "🧲", ep: "Captain", b: 3000000000, c: [
      "Son second porte un masque et se bat avec des faux rotatives.",
      "Il a perdu son bras gauche face au Roux.",
      "À Onigashima, il a vaincu Big Mom avec Law.",
      "Il contrôle le magnétisme.",
      "Capitaine de la Pire Génération aux cheveux rouges et au bras mécanique."] },
    { n: "Marco", g: "m", pool: "legend", t: 2, e: "🐦", ep: "Le Phénix", b: 1374000000, c: [
      "Il a tenu un dispensaire dans le village natal de Barbe Blanche.",
      "À Onigashima, il a tenu tête à deux All-Stars de Kaido en même temps.",
      "Il commandait la 1re flotte de Barbe Blanche.",
      "Ses flammes bleues régénèrent son corps.",
      "Il se transforme en phénix."] },
    { n: "Charlotte Katakuri", g: "m", pool: "bigmom", t: 2, e: "🍡", ep: "Katakuri", b: 1057000000, c: [
      "On dit qu'il n'a jamais eu le dos au sol.",
      "Il prend toujours ses repas seul, en cachette.",
      "Il cache sa bouche sous une longue écharpe.",
      "Son Haki de l'observation lui permet d'entrevoir l'avenir.",
      "Fils de Big Mom qui façonne le mochi."] },
    { n: "Arlong", g: "m", pool: "east", t: 2, e: "🪚", ep: "Arlong", b: 20000000, c: [
      "Il a fait partie des Pirates du Soleil.",
      "Il payait un officier de la Marine pour qu'il ferme les yeux.",
      "Il a tué la mère adoptive de Nami.",
      "Il forçait Nami à dessiner des cartes pour lui.",
      "Homme-poisson au nez en forme de scie."] },
    { n: "Kuro", g: "m", pool: "east", t: 2, e: "🐈‍⬛", ep: "Kuro aux mille plans", b: 16000000, c: [
      "Il a organisé sa fausse exécution en se faisant remplacer par un sosie.",
      "Il a servi trois ans comme majordome.",
      "Il voulait hériter de la fortune d'une jeune fille malade.",
      "Il remonte ses lunettes avec la paume de la main.",
      "Ancien capitaine des Pirates du Chat noir, aux griffes en lames de sabre."] },
    { n: "Don Krieg", g: "m", pool: "east", t: 2, e: "🛡️", ep: "Don Krieg", b: 17000000, c: [
      "Sa flotte a été anéantie sur Grand Line par un seul homme.",
      "Son bras droit, affamé, a été nourri par Sanji.",
      "Il a voulu s'emparer du Baratie.",
      "Il porte une armure dorée bourrée d'armes.",
      "Amiral d'une flotte pirate de cinquante navires."] },
    { n: "Bon Clay", w: "Bentham", g: "m", pool: "alabasta", t: 2, e: "🦢", ep: "Mr. 2", b: 32000000, c: [
      "Il a servi de leurre pour que le Chapeau de paille puisse quitter Alabasta.",
      "Il adore la danse classique.",
      "Il peut copier le visage de n'importe qui.",
      "Il est resté en arrière pour ouvrir les portes de la Justice lors de l'évasion d'Impel Down.",
      "Ancien agent de Baroque Works au manteau orné de cygnes."] },
    { n: "Jewelry Bonney", g: "f", pool: "supernova", t: 2, e: "🍕", ep: "La Gloutonne", b: 320000000, c: [
      "Elle fait partie de la Pire Génération.",
      "Son appétit est sans limite.",
      "Elle peut changer l'âge des gens.",
      "Son père a été transformé en machine par le Gouvernement mondial.",
      "Fille de Bartholomew Kuma."] },
    { n: "Aokiji", w: "Kuzan", g: "m", pool: "marine", t: 2, e: "🧊", aff: "ANCIEN AMIRAL", ep: "Le Faisan bleu", c: [
      "Il se déplace volontiers à vélo.",
      "À Ohara, il a laissé fuir une petite fille.",
      "Il a quitté la Marine après avoir perdu un duel pour le poste d'amiral en chef.",
      "Il a ensuite rejoint l'équipage de Barbe Noire.",
      "Ancien amiral qui gèle tout ce qu'il touche."] },
    { n: "Kizaru", w: "Borsalino", g: "m", pool: "marine", t: 2, e: "💡", aff: "MARINE", ep: "Le Singe jaune", c: [
      "C'est un vieil ami du Dr Vegapunk.",
      "Il a affronté la Pire Génération à l'archipel Sabaody.",
      "Il porte un costume jaune à rayures.",
      "Il a affronté Luffy sur Egghead.",
      "Amiral qui se déplace à la vitesse de la lumière."] },
    { n: "Koby", g: "m", pool: "marine", t: 2, e: "🌸", aff: "MARINE", ep: "Le Héros de Rocky Port", c: [
      "Il a été capturé par Barbe Noire, puis Garp est venu à son secours.",
      "Il fait partie de l'unité secrète SWORD.",
      "À Marineford, il s'est interposé pour arrêter la guerre.",
      "On le surnomme le héros de Rocky Port.",
      "Le tout premier ami de Luffy en mer, aux cheveux roses."] },
    { n: "Ener", g: "m", pool: "sky", t: 2, e: "⚡", aff: "SKYPIEA", ep: "Le Dieu de Skypiea", c: [
      "Il a pris le pouvoir en renversant l'ancien dieu de son île.",
      "Grâce au Mantra, il entend tout ce qui se dit autour de lui.",
      "Il a fait construire une arche volante pour partir vers la Lune.",
      "Luffy était insensible à son pouvoir.",
      "Fait d'électricité, il se fait appeler « Dieu »."] },
    { n: "Rob Lucci", g: "m", pool: "w7", t: 2, e: "🐆", aff: "GOUVERNEMENT MONDIAL", ep: "Lucci", c: [
      "Il a infiltré la Galley-La en se faisant passer pour un charpentier.",
      "Il parlait par l'intermédiaire de son pigeon.",
      "Il maîtrise le Rokushiki.",
      "Il se transforme en léopard.",
      "L'agent le plus redoutable du CP9."] },
    { n: "Perona", g: "f", pool: "thriller", t: 2, e: "👻", aff: "THRILLER BARK", ep: "La Princesse fantôme", c: [
      "Elle a passé deux ans chez le meilleur épéiste du monde.",
      "Elle adore tout ce qui est mignon.",
      "Elle a vécu sur un navire-île du Triangle de Florian.",
      "Ses fantômes rendent les gens complètement déprimés.",
      "Elle ricane « Horo horo horo ! »."] },
    { n: "Gecko Moria", g: "m", pool: "thriller", t: 2, e: "🦇", ep: "Gecko Moria", b: 320000000, c: [
      "Il a perdu tout son équipage face à Kaido.",
      "Il a fait partie des Grands Corsaires.",
      "Son repaire est un immense navire-île.",
      "Il vole les ombres pour animer des zombies.",
      "Il rit « Kishishishi ! »."] },
    { n: "Silvers Rayleigh", g: "m", pool: "legend", t: 2, e: "🕶️", aff: "ANCIEN ÉQUIPAGE DE ROGER", ep: "Rayleigh", c: [
      "Il gagnait sa vie en enduisant les navires de résine à Sabaody.",
      "Il affirme connaître la vérité sur le Siècle oublié.",
      "Il a été le second d'un équipage légendaire.",
      "Il a enseigné le Haki à Luffy pendant l'ellipse.",
      "Vieil homme à lunettes, bras droit du Roi des pirates."] },
    { n: "Monkey D. Dragon", g: "m", pool: "revo", t: 2, e: "🌪️", aff: "ARMÉE RÉVOLUTIONNAIRE", ep: "Le Révolutionnaire", c: [
      "Il était présent à Loguetown lors du passage du Chapeau de paille.",
      "On le dit l'homme le plus dangereux du monde.",
      "Sa base se trouvait sur l'île de Baltigo.",
      "Il est le fils de Garp.",
      "Chef de l'Armée révolutionnaire et père de Luffy."] },
    { n: "Bartholomew Kuma", g: "m", pool: "corsaire", t: 2, e: "🐾", aff: "ARMÉE RÉVOLUTIONNAIRE", ep: "Le Tyran", c: [
      "Il a été roi du royaume de Sorbet.",
      "Il a servi de modèle aux Pacifistas.",
      "Il a protégé le Thousand Sunny pendant deux ans.",
      "Il a envoyé l'équipage du Chapeau de paille aux quatre coins du monde.",
      "Grand Corsaire au fruit du démon qui repousse tout de ses paumes."] },
    { n: "Emporio Ivankov", g: "m", pool: "revo", t: 2, e: "💄", aff: "ARMÉE RÉVOLUTIONNAIRE", ep: "La Reine de Kamabakka", c: [
      "Il se cachait dans un niveau secret d'Impel Down.",
      "Ses hormones peuvent changer le sexe des gens.",
      "C'est un membre éminent de l'Armée révolutionnaire.",
      "Il règne sur le royaume de Kamabakka.",
      "Reine des travestis à la tête énorme et aux cils immenses."] },
    { n: "Iceburg", w: "Iceburg", g: "m", pool: "w7", t: 2, e: "🐭", aff: "WATER SEVEN", ep: "Iceburg", c: [
      "Il a été l'apprenti du charpentier qui a construit le navire de Gol D. Roger.",
      "Sa souris de compagnie s'appelle Tyrannosaurus.",
      "Le CP9 a tenté de l'assassiner pour obtenir les plans d'une arme antique.",
      "Il préside la Galley-La.",
      "Maire de Water Seven, ami d'enfance de Franky."] },
    { n: "Zeff", g: "m", pool: "east", t: 2, e: "🦵", aff: "BARATIE", ep: "Jambe rouge", c: [
      "Il a parcouru Grand Line en tant que capitaine-cuisinier.",
      "Il était surnommé « Jambe rouge ».",
      "Il a perdu une jambe pour sauver un enfant.",
      "Il dirige un restaurant flottant.",
      "Le père adoptif de Sanji."] },
    { n: "Bellemère", w: "Bell-mère", g: "f", pool: "east", t: 2, e: "🚬", aff: "VILLAGE DE COCOYASHI", ep: "Bellemère", c: [
      "Elle a ramené deux orphelines d'un champ de bataille.",
      "Elle était une ancienne Marine.",
      "Elle cultivait des agrumes.",
      "Elle a été tuée par Arlong.",
      "Mère adoptive de Nami et Nojiko."] },
    { n: "Kureha", g: "f", pool: "drum", t: 2, e: "🍶", aff: "ROYAUME DE DRUM", ep: "Docteur Kureha", c: [
      "Elle a plus de 130 ans.",
      "Elle vit dans un château au sommet d'une montagne enneigée.",
      "Elle a soigné Nami d'une maladie mortelle.",
      "Elle a enseigné la médecine à un renne.",
      "Doctoresse du royaume de Drum, mentor de Chopper."] },
    { n: "Hiluluk", g: "m", pool: "drum", t: 2, e: "🌸", aff: "ROYAUME DE DRUM", ep: "Docteur Hiluluk", c: [
      "Il a été voleur avant de devenir médecin.",
      "Il rêvait de soigner tout un pays avec des cerisiers en fleurs.",
      "Il a été piégé par le roi de son pays.",
      "Il a donné un nom à un petit renne rejeté par les siens.",
      "Premier mentor de Chopper."] },
    { n: "Fujitora", w: "Issho", g: "m", pool: "marine", t: 2, e: "🎲", aff: "MARINE", ep: "Le Tigre violet", c: [
      "Il s'est volontairement privé de la vue.",
      "Il adore les jeux de dés.",
      "Il est devenu amiral pendant l'ellipse.",
      "Il manipule la gravité.",
      "Amiral aveugle qui fait tomber des météorites."] },
    { n: "Sengoku", g: "m", pool: "marine", t: 2, e: "🐐", aff: "MARINE", ep: "Le Bouddha", c: [
      "Il a une chèvre comme animal de compagnie.",
      "Il grignote sans cesse des crackers de riz.",
      "Il a quitté son poste après la guerre de Marineford.",
      "Il a été amiral en chef de la Marine.",
      "Il se change en Bouddha géant et doré."] },
    { n: "Tashigi", g: "f", pool: "marine", t: 2, e: "👓", aff: "MARINE", ep: "Tashigi", c: [
      "Elle oublie souvent qu'elle porte ses lunettes sur le front.",
      "Elle collectionne les sabres de grande qualité.",
      "Elle ressemble trait pour trait à l'amie d'enfance de Zoro.",
      "Elle est la subordonnée de Smoker.",
      "Épéiste à lunettes de la Marine."] },
    { n: "King", g: "m", pool: "kaido", t: 2, e: "🔥", ep: "All-Star de Kaido", b: 1390000000, c: [
      "Il est l'un des derniers survivants du peuple lunarien.",
      "Il cache son visage sous un masque.",
      "Il est le bras droit de Kaido.",
      "Il a été vaincu par Zoro.",
      "All-Star qui se change en ptéranodon."] },
    { n: "Queen", g: "m", pool: "kaido", t: 2, e: "🦕", ep: "All-Star de Kaido", b: 1320000000, c: [
      "Il a été membre du MADS, une équipe de savants.",
      "Il a fait de son corps un cyborg.",
      "Il a créé un virus qui change les gens en monstres.",
      "Il a été vaincu par Sanji.",
      "All-Star qui se change en brachiosaure."] },
    { n: "Caesar Clown", g: "m", pool: "science", t: 2, e: "🧪", ep: "Caesar", b: 300000000, c: [
      "Il a travaillé avec Vegapunk au sein du MADS.",
      "Il dirigeait un laboratoire sur une île mi-glacée, mi-brûlante.",
      "Il fabriquait le SAD, ingrédient des fruits du démon artificiels.",
      "Son corps est fait de gaz.",
      "Scientifique fou au rire « Shurororo »."] },
    { n: "Kin'emon", w: "Kinemon", g: "m", pool: "kaido", t: 2, e: "🦊", aff: "PAYS DE WANO", ep: "Kin'emon", c: [
      "Il a voyagé vingt ans dans le futur.",
      "Son pouvoir crée des vêtements.",
      "Il était le chef des Fourreaux rouges.",
      "Il était un vassal de Kozuki Oden.",
      "Samouraï de Wano, maître du style « Feu de renard »."] },
    { n: "Vegapunk", g: "m", pool: "science", t: 2, e: "🧠", aff: "GOUVERNEMENT MONDIAL", ep: "Le Docteur", c: [
      "Son cerveau a tant grossi qu'il a dû le séparer de son corps.",
      "Il s'est divisé en six satellites.",
      "Son fruit du démon lui permet de stocker un savoir infini.",
      "Il vit sur l'île futuriste d'Egghead.",
      "Le plus grand génie scientifique du monde."] },

    // ---------------- NIVEAU 3 : pour les vrais fans ----------------
    { n: "Crocus", g: "m", pool: "legend", t: 3, e: "🐋", aff: "PHARE DE REVERSE MOUNTAIN", ep: "Crocus", c: [
      "Il a été le médecin de bord de Gol D. Roger.",
      "Il vit dans un phare à l'entrée de Grand Line.",
      "Il soigne un patient géant… de l'intérieur.",
      "Il veille sur une baleine qui attend son équipage depuis cinquante ans.",
      "Le gardien du phare, ami de Laboon."] },
    { n: "Pell", g: "m", pool: "alabasta", t: 3, e: "🦅", aff: "ROYAUME D'ALABASTA", ep: "Pell", c: [
      "Il a mangé un fruit Zoan de type oiseau.",
      "Il est l'un des gardes royaux d'un royaume du désert.",
      "Il a emporté une bombe dans le ciel pour sauver une capitale.",
      "Il a survécu à l'explosion.",
      "Le Faucon d'Alabasta, garde de Vivi."] },
    { n: "Igaram", g: "m", pool: "alabasta", t: 3, e: "🎤", aff: "ROYAUME D'ALABASTA", ep: "Mr. 8", c: [
      "Il s'éclaircit sans cesse la gorge, sa voix déraillant.",
      "Il a infiltré Baroque Works sous le nom de code Mr. 8.",
      "Il s'est déguisé en princesse pour servir d'appât.",
      "Il commande la garde royale d'Alabasta.",
      "Le fidèle protecteur de Vivi, aux cheveux en rouleaux."] },
    { n: "Kohza", w: "Kohza", g: "m", pool: "alabasta", t: 3, e: "🏜️", aff: "ROYAUME D'ALABASTA", ep: "Kohza", c: [
      "Son village natal a été ruiné par la sécheresse.",
      "Son père s'acharnait à creuser le sable pour retrouver de l'eau.",
      "Il a pris la tête de l'armée rebelle de son pays.",
      "Il est l'ami d'enfance d'une princesse.",
      "Chef des rebelles d'Alabasta."] },
    { n: "Wiper", g: "m", pool: "sky", t: 3, e: "💥", aff: "SKYPIEA", ep: "Wiper", c: [
      "Ses ancêtres ont été chassés de leur terre natale.",
      "Il porte un dial capable de renvoyer les chocs.",
      "Il est un guerrier shandia.",
      "Il a affronté Ener aux côtés du Chapeau de paille.",
      "Guerrier shandia armé d'un bazooka."] },
    { n: "Gan Fall", w: "Gan Forr", g: "m", pool: "sky", t: 3, e: "🐴", aff: "SKYPIEA", ep: "Le Chevalier du ciel", c: [
      "Il porte une armure et une lance.",
      "Il chevauche un oiseau-cheval nommé Pierre.",
      "Il a été le dieu de Skypiea.",
      "Il a été renversé par Ener.",
      "Le Chevalier du ciel."] },
    { n: "Paulie", g: "m", pool: "w7", t: 3, e: "🪢", aff: "WATER SEVEN", ep: "Paulie", c: [
      "Il est criblé de dettes de jeu.",
      "Il s'emporte devant les tenues trop dénudées.",
      "Il se bat avec des cordes.",
      "Il est contremaître à la Galley-La.",
      "Charpentier de Water Seven, cigare au bec."] },
    { n: "Spandam", g: "m", pool: "w7", t: 3, e: "🐘", aff: "GOUVERNEMENT MONDIAL", ep: "Spandam", c: [
      "Il a déclenché un Buster Call par erreur.",
      "Son père dirigeait lui aussi le CP9.",
      "Son épée s'est changée en éléphant.",
      "Il commandait le CP9 à Enies Lobby.",
      "Directeur lâche et vaniteux du CP9."] },
    { n: "Kaku", g: "m", pool: "w7", t: 3, e: "🦒", aff: "GOUVERNEMENT MONDIAL", ep: "Kaku", c: [
      "Il a infiltré la Galley-La.",
      "Son nez est parfaitement carré.",
      "Il se transforme en girafe.",
      "Il a été vaincu par Zoro.",
      "Agent du CP9 à la casquette."] },
    { n: "Kalifa", g: "f", pool: "w7", t: 3, e: "🫧", aff: "GOUVERNEMENT MONDIAL", ep: "Kalifa", c: [
      "Elle se faisait passer pour la secrétaire du maire de Water Seven.",
      "Elle crie au « harcèlement sexuel » à la moindre occasion.",
      "Ses bulles de savon vident ses ennemis de leurs forces.",
      "Elle a été vaincue par Nami.",
      "Agente du CP9 à lunettes."] },
    { n: "Magellan", g: "m", pool: "impel", t: 3, e: "☠️", aff: "IMPEL DOWN", ep: "Magellan", c: [
      "Il passe des heures aux toilettes.",
      "Il dirige une prison.",
      "Il a vaincu Luffy lors de leur premier affrontement.",
      "Son poison est mortel.",
      "Directeur d'Impel Down au fruit du poison."] },
    { n: "Monet", g: "f", pool: "dressrosa", t: 3, e: "❄️", aff: "FAMILLE DONQUIXOTE", ep: "Monet", c: [
      "Elle espionnait Punk Hazard pour le compte de Doflamingo.",
      "Elle a des ailes et des serres d'oiseau.",
      "Elle était la secrétaire de Caesar Clown.",
      "Elle contrôle la neige.",
      "Harpie de Punk Hazard au fruit de la neige."] },
    { n: "Bartolomeo", g: "m", pool: "dressrosa", t: 3, e: "🛡️", aff: "PIRATES DE BARTO CLUB", ep: "Le Cannibale", c: [
      "Il est originaire d'East Blue.",
      "Il voue un véritable culte au Chapeau de paille.",
      "Il crée des barrières invisibles.",
      "Il a participé au tournoi du Colisée de Dressrosa.",
      "Pirate à la crête verte, fan absolu de Luffy."] },
    { n: "Cavendish", g: "m", pool: "dressrosa", t: 3, e: "🐎", aff: "COLISÉE DE DRESSROSA", ep: "Le Prince au cheval blanc", c: [
      "Un second lui-même, Hakuba, se réveille quand il dort.",
      "Il en veut à la Pire Génération de lui avoir volé la vedette.",
      "Il a participé au tournoi du Colisée de Dressrosa.",
      "Il est obsédé par sa propre beauté.",
      "Le « Prince au cheval blanc »."] },
    { n: "Rebecca", g: "f", pool: "dressrosa", t: 3, e: "🗡️", aff: "ROYAUME DE DRESSROSA", ep: "Rebecca", c: [
      "Sa mère a été tuée sous ses yeux par un cadre de Doflamingo.",
      "Elle a été élevée par un soldat de plomb unijambiste.",
      "Elle combat au Colisée sans chercher à blesser.",
      "Elle est la petite-fille de l'ancien roi Riku.",
      "Gladiatrice de Dressrosa, fille de Kyros."] },
    { n: "Kyros", g: "m", pool: "dressrosa", t: 3, e: "🪖", aff: "ROYAUME DE DRESSROSA", ep: "Kyros", c: [
      "Il a été changé en jouet et tout le monde l'a oublié.",
      "Il est le champion invaincu du Colisée.",
      "Il a épousé une princesse.",
      "Il est le père de Rebecca.",
      "Soldat de plomb unijambiste redevenu humain."] },
    { n: "Sugar", g: "f", pool: "dressrosa", t: 3, e: "🍇", aff: "FAMILLE DONQUIXOTE", ep: "Sugar", c: [
      "Elle mange des raisins en permanence.",
      "Elle a l'apparence d'une enfant mais plus de vingt ans.",
      "On oublie l'existence de ses victimes.",
      "Elle s'est évanouie après avoir croqué un faux raisin piégé par Usopp.",
      "Officier de la famille Donquixote qui change les gens en jouets."] },
    { n: "Kozuki Oden", g: "m", pool: "kaido", t: 3, e: "🍢", aff: "PAYS DE WANO", ep: "Oden", c: [
      "Il a navigué avec Barbe Blanche, puis avec Gol D. Roger.",
      "Il a été plongé dans l'huile bouillante.",
      "Il maniait deux sabres, Enma et Ame no Habakiri.",
      "Il était daimyo de Kuri.",
      "Samouraï légendaire de Wano, père de Momonosuke."] },
    { n: "Carrot", g: "f", pool: "zou", t: 3, e: "🥕", aff: "ZOU", ep: "Carrot", c: [
      "Elle vit sur le dos d'un éléphant géant.",
      "Sous la pleine lune, elle se transforme en Sulong.",
      "Elle a accompagné le Chapeau de paille à Tottoland.",
      "C'est une guerrière mink.",
      "Lapine électrique de Zou."] },
    { n: "Charlotte Pudding", g: "f", pool: "bigmom", t: 3, e: "🍮", aff: "PIRATES DE BIG MOM", ep: "Pudding", c: [
      "Elle a un troisième œil.",
      "Elle peut modifier les souvenirs.",
      "Elle était promise à Sanji.",
      "Elle est l'une des filles de Big Mom.",
      "Pâtissière de Tottoland, fiancée de Sanji."] },
    { n: "Vinsmoke Reiju", g: "f", pool: "germa", t: 3, e: "💗", aff: "GERMA 66", ep: "Poison Pink", c: [
      "Elle peut absorber le poison.",
      "Elle est l'aînée d'une fratrie de cinq enfants.",
      "Elle est la « Poison Pink » de Germa 66.",
      "Elle a aidé son petit frère à fuir sa famille.",
      "Sœur aînée de Sanji."] },
    { n: "Wapol", g: "m", pool: "drum", t: 3, e: "🍴", aff: "ROYAUME DE DRUM", ep: "Wapol", c: [
      "Il a fui son royaume quand des pirates l'ont attaqué.",
      "Il a confisqué presque tous les médecins de son pays.",
      "Il peut tout manger, même le métal.",
      "Il est devenu riche grâce au Wapometal.",
      "Roi tyrannique de Drum à la bouche en métal."] },
    { n: "Alvida", g: "f", pool: "east", t: 3, e: "💅", aff: "ALLIÉE DE BAGGY", ep: "Alvida", c: [
      "Elle s'est alliée à Baggy.",
      "Elle se bat avec une massue en fer.",
      "Son fruit du démon rend son corps glissant.",
      "Elle martyrisait un jeune mousse aux cheveux roses.",
      "La toute première pirate affrontée par Luffy."] },
    { n: "Bellamy", g: "m", pool: "dressrosa", t: 3, e: "🌀", aff: "PIRATES DE BELLAMY", ep: "La Hyène", c: [
      "Il se moquait de ceux qui croyaient aux îles célestes.",
      "Il rêvait d'entrer dans la famille Donquixote.",
      "Ses jambes sont des ressorts.",
      "Il a combattu au Colisée de Dressrosa.",
      "« La Hyène », mis K.O. d'un seul coup par Luffy à Jaya."] },
    { n: "Foxy", g: "m", pool: "rival", t: 3, e: "🦊", aff: "PIRATES DE FOXY", ep: "Le Renard argenté", c: [
      "Il se décourage pour un rien.",
      "Son fruit du démon émet un rayon qui ralentit tout.",
      "Il organise des Davy Back Fight.",
      "Il a gagné Chopper au premier jeu contre le Chapeau de paille.",
      "« Le Renard argenté », capitaine prêt à toutes les tricheries."] },
    { n: "Gin", g: "m", pool: "east", t: 3, e: "🥢", aff: "PIRATES DE DON KRIEG", ep: "Gin", c: [
      "Il se bat avec des tonfas.",
      "Affamé, il a été nourri par Sanji.",
      "Il a refusé d'achever Sanji.",
      "Il est le bras droit d'un pirate en armure dorée.",
      "Lieutenant de Don Krieg rencontré au Baratie."] },
    { n: "Nojiko", g: "f", pool: "east", t: 3, e: "🌿", aff: "VILLAGE DE COCOYASHI", ep: "Nojiko", c: [
      "Elle porte un tatouage au bras.",
      "Elle cultive des agrumes.",
      "Elle a été adoptée par une ancienne Marine.",
      "Elle vit au village de Cocoyashi.",
      "Sœur adoptive de Nami."] },
    { n: "Makino", g: "f", pool: "east", t: 3, e: "🍺", aff: "VILLAGE DE FUCHSIA", ep: "Makino", c: [
      "Elle a eu un bébé pendant l'ellipse.",
      "Elle tient un bar.",
      "Le Roux fréquentait son établissement.",
      "Elle vit au village de Fuchsia.",
      "Amie d'enfance de Luffy, gérante du bar de son village."] },
    { n: "Dadan", w: "Curly Dadan", g: "f", pool: "east", t: 3, e: "🪓", aff: "BANDITS DES MONTAGNES", ep: "Dadan", c: [
      "Elle dirige une bande de bandits des montagnes.",
      "Garp lui a confié deux enfants.",
      "Elle prétend détester les enfants.",
      "Elle a pleuré la mort d'Ace.",
      "Mère adoptive d'Ace et de Luffy."] },
    { n: "Morgan", g: "m", pool: "marine", t: 3, e: "🪓", aff: "MARINE", ep: "Main de hache", c: [
      "Il a une mâchoire en fer.",
      "Son fils était un vaurien prétentieux.",
      "Il dirigeait une base de la Marine à Shells Town.",
      "Vaincu par Luffy, il a été arrêté par ses propres hommes.",
      "Capitaine de la Marine avec une hache à la place d'une main."] },
    { n: "Helmeppo", w: "Hermep", g: "m", pool: "marine", t: 3, e: "🗡️", aff: "MARINE", ep: "Helmeppo", c: [
      "Fils de bonne famille, il était arrogant et lâche.",
      "Il s'est engagé dans la Marine comme simple mousse.",
      "Il fait équipe avec Koby.",
      "Il fait partie de l'unité secrète SWORD.",
      "Le fils du capitaine Morgan."] },
    { n: "X Drake", g: "m", pool: "supernova", t: 3, e: "🦖", ep: "Drapeau rouge", b: 222000000, c: [
      "Il était contre-amiral de la Marine.",
      "Il est capitaine de l'unité secrète SWORD.",
      "Il a mangé un fruit Zoan antique.",
      "Il fait partie de la Pire Génération.",
      "Il se change en allosaure."] },
    { n: "Basil Hawkins", g: "m", pool: "supernova", t: 3, e: "🃏", aff: "PIRE GÉNÉRATION", ep: "Le Magicien", c: [
      "Il prend ses décisions en tirant des cartes de tarot.",
      "Il crée des poupées de paille pour faire subir ses blessures à d'autres.",
      "Il a rejoint Kaido.",
      "Il fait partie de la Pire Génération.",
      "Le magicien blond aux cartes de tarot."] },
    { n: "Killer", g: "m", pool: "supernova", t: 3, e: "🎭", aff: "PIRATES DE KID", ep: "Killer", c: [
      "À cause d'un faux fruit du démon, il ne peut plus s'arrêter de rire.",
      "Il a été forcé de devenir un assassin sous le nom de Kamazo.",
      "Il porte un masque.",
      "Il se bat avec des faux rotatives.",
      "Second d'Eustass Kid."] },
    { n: "Benn Beckman", g: "m", pool: "legend", t: 3, e: "🔫", aff: "ÉQUIPAGE DU ROUX", ep: "Benn Beckman", c: [
      "Il est réputé pour son intelligence hors norme.",
      "Il a toujours une cigarette aux lèvres.",
      "Il se bat avec un fusil.",
      "À Marineford, il a tenu l'amiral Kizaru en joue.",
      "Second du Roux."] },
    { n: "Charlotte Cracker", g: "m", pool: "bigmom", t: 3, e: "🍪", ep: "Cracker", b: 860000000, c: [
      "Il a affronté Luffy pendant onze heures.",
      "Il cache son vrai corps dans une armure.",
      "Il est l'un des fils de Big Mom.",
      "Il crée des soldats en biscuits.",
      "Commandant suprême aux biscuits de Big Mom."] },
    { n: "Kaya", g: "f", pool: "east", t: 3, e: "🩹", aff: "VILLAGE DE SIROP", ep: "Kaya", c: [
      "Elle est très riche et a longtemps été malade.",
      "Son majordome voulait la tuer pour hériter de sa fortune.",
      "Elle étudie pour devenir médecin.",
      "Elle a offert un navire à l'équipage du Chapeau de paille.",
      "Amie d'enfance d'Usopp."] },
    { n: "Daz Bonez", w: "Daz Bones", g: "m", pool: "alabasta", t: 3, e: "🔪", aff: "BAROQUE WORKS", ep: "Mr. 1", c: [
      "Il était tueur à gages.",
      "Son corps peut se changer en lames.",
      "Il faisait équipe avec Miss Doublefinger.",
      "Il a été vaincu par Zoro.",
      "L'agent le plus fort de Baroque Works, au crâne rasé."] }
  ];

  // Leurres supplémentaires (jamais à deviner, juste proposés dans le bon groupe).
  const EXTRA = [
    { n: "Vista", g: "m", pool: "legend" }, { n: "Joz", g: "m", pool: "legend" },
    { n: "Rockstar", g: "m", pool: "legend" }, { n: "Yasopp", g: "m", pool: "legend" },
    { n: "Miss Doublefinger", g: "f", pool: "alabasta" }, { n: "Mr. 3", g: "m", pool: "alabasta" },
    { n: "Chaka", g: "m", pool: "alabasta" }, { n: "Miss Goldenweek", g: "f", pool: "alabasta" },
    { n: "Conis", g: "f", pool: "sky" }, { n: "Satori", g: "m", pool: "sky" },
    { n: "Jabra", g: "m", pool: "w7" }, { n: "Blueno", g: "m", pool: "w7" },
    { n: "Dalton", g: "m", pool: "drum" }, { n: "Jack", g: "m", pool: "kaido" },
    { n: "Denjiro", g: "m", pool: "kaido" }, { n: "Charlotte Smoothie", g: "f", pool: "bigmom" },
    { n: "Charlotte Perospero", g: "m", pool: "bigmom" }, { n: "Charlotte Brûlée", g: "f", pool: "bigmom" },
    { n: "Viola", g: "f", pool: "dressrosa" }, { n: "Baby 5", g: "f", pool: "dressrosa" },
    { n: "Diamante", g: "m", pool: "dressrosa" }, { n: "Absalom", g: "m", pool: "thriller" },
    { n: "Hannyabal", g: "m", pool: "impel" }, { n: "Wanda", g: "f", pool: "zou" },
    { n: "Pedro", g: "m", pool: "zou" }, { n: "Vinsmoke Ichiji", g: "m", pool: "germa" },
    { n: "Vinsmoke Judge", g: "m", pool: "germa" }, { n: "Capone Bege", g: "m", pool: "supernova" },
    { n: "Urouge", g: "m", pool: "supernova" }, { n: "Hina", g: "f", pool: "marine" },
    { n: "Tsuru", g: "f", pool: "marine" }, { n: "Boa Sandersonia", g: "f", pool: "corsaire" },
    { n: "Shirahoshi", g: "f", pool: "royal" }, { n: "Porchemy", g: "m", pool: "rival" },
    { n: "Vergo", g: "m", pool: "science" }, { n: "Yamato", g: "m", pool: "kaido" }
  ];

  // Métadonnées des images (API du wiki fandom FR, prop=pageimages) : [chemin, cb, largeur, hauteur]
  const IMG = {
    "Monkey D. Luffy": ["7/7f/Monkey_D._Luffy_Anime_Post_Ellipse_Infobox.png", "20170617172443", 686, 1435],
    "Roronoa Zoro": ["2/22/Roronoa_Zoro_Anime_Post_Ellipse_Infobox.png", "20140926142818", 748, 2000],
    "Nami": ["2/27/Nami_Anime_Post_Ellipse_Infobox.png", "20181021130911", 1960, 3291],
    "Usopp": ["4/47/Usopp_Anime_Post_Ellipse_Infobox.png", "20141216165233", 718, 1240],
    "Sanji": ["3/35/Sanji_Anime_Post_Ellipse_Infobox.png", "20170625123757", 650, 2024],
    "Tony-Tony Chopper": ["7/77/Tony_Tony_Chopper_Anime_Post_Ellipse_Infobox.png", "20130525185102", 360, 470],
    "Nico Robin": ["4/4d/Nico_Robin_Anime_Post_Ellipse_Infobox.png", "20160507112552", 492, 2024],
    "Franky": ["f/fe/Franky_Anime_Post_Ellipse_Infobox.png", "20190313140252", 645, 643],
    "Brook": ["c/cd/Brook_Anime_Post_Ellipse_Infobox.png", "20180717131245", 991, 4285],
    "Jinbe": ["8/81/Jinbe_Anime_Infobox.png", "20210707224930", 994, 1268],
    "Portgas D. Ace": ["4/4f/Portgas_D._Ace_Anime_Infobox.png", "20181117155352", 1085, 2070],
    "Trafalgar D. Water Law": ["4/47/Trafalgar_D._Water_Law_Anime_Post_Ellipse_Infobox.png", "20161204131008", 769, 1415],
    "Eustass Kid": ["0/0d/Eustass_Kid_Anime_Post_Ellipse_Infobox.png", "20211104195636", 768, 965],
    "Baggy": ["0/0a/Baggy_Anime_Post_Ellipse_Infobox.png", "20160808190200", 630, 485],
    "Edward Newgate": ["b/b7/Edward_Newgate_Anime_Infobox.png", "20220928183616", 1920, 1900],
    "Kaido": ["2/2d/Kaidou_Anime_Infobox.png", "20220508195016", 1170, 984],
    "Charlotte Linlin": ["d/d8/Charlotte_Linlin_Anime_Infobox.png", "20180605114805", 1148, 720],
    "Marshall D. Teach": ["0/0c/Marshall_D._Teach_Anime_Post_Ellipse_Infobox.png", "20241123200257", 1920, 2185],
    "Shanks": ["6/66/Shanks_Anime_Infobox.png", "20240829193446", 586, 841],
    "Gol D. Roger": ["2/24/Gol_D._Roger_Anime_Infobox.png", "20161001224202", 581, 720],
    "Dracule Mihawk": ["2/2b/Mihawk_Anime_Infobox.png", "20141222220702", 913, 1474],
    "Crocodile": ["f/fd/Crocodile_Anime_Infobox.png", "20160619214728", 1488, 1709],
    "Donquixote Doflamingo": ["3/3b/Don_Quichotte_Doflamingo_Anime_Post_Ellipse_Infobox.png", "20200328163330", 804, 900],
    "Boa Hancock": ["2/27/Boa_Hancock_Anime_Post_Ellipse_Infobox.png", "20200407173612", 373, 730],
    "Gecko Moria": ["7/7d/Gecko_Moria_Anime_Post_Ellipse_Infobox.png", "20200114172633", 657, 480],
    "Marco": ["7/7a/Polo_Marco_Anime_Post_Ellipse_Infobox.png", "20221010072213", 1141, 3186],
    "Charlotte Katakuri": ["2/2e/Charlotte_Katakuri_Anime_Infobox.png", "20210420130426", 648, 977],
    "Arlong": ["0/01/Arlong_Anime_Infobox.png", "20170728131132", 554, 720],
    "Kuro": ["7/7e/Kuro_Anime_Infobox.png", "20170901214058", 400, 600],
    "Don Krieg": ["a/a8/Krieg_Anime_Post_Ellipse_Infobox.png", "20251116184601", 355, 681],
    "Bentham": ["0/0e/Bentham_Anime_Infobox.png", "20160829200113", 1000, 1746],
    "Sabo": ["c/c2/Sabo_Anime_Infobox.png", "20240918071455", 1844, 2776],
    "Jewelry Bonney": ["5/5e/Jewelry_Bonney_Anime_Post_Ellipse_Infobox.png", "20190610021900", 1920, 2905],
    "Smoker": ["d/d5/Smoker_Anime_Post_Ellipse_Infobox.png", "20180726130348", 1103, 1437],
    "Monkey D. Garp": ["e/e1/Monkey_D._Garp_Anime_Infobox.png", "20130330142235", 705, 685],
    "Sakazuki": ["9/93/Sakazuki_Anime_Post_Ellipse_Infobox.png", "20160410144800", 1920, 3204],
    "Kuzan": ["8/85/Kuzan_Anime_Post_Ellipse_Infobox.png", "20240811022912", 762, 935],
    "Borsalino": ["d/d0/Borsalino_Anime_Post_Ellipse_Infobox.png", "20250812073916", 1920, 2195],
    "Koby": ["5/50/Koby_Anime_Post_Ellipse_Infobox.png", "20200206123548", 1060, 1405],
    "Nefertari Vivi": ["d/df/Nefertari_Vivi_Anime_Post_Ellipse_Infobox.png", "20180227170458", 521, 760],
    "Ener": ["a/ad/Enel_Anime_Infobox.png", "20180912082926", 1280, 720],
    "Rob Lucci": ["f/f9/Rob_Lucci_Anime_Post_Ellipse_Infobox.png", "20190527082639", 1130, 2178],
    "Perona": ["6/6f/Perona_Anime_Post_Ellipse_Infobox.png", "20250617124306", 727, 1519],
    "Silvers Rayleigh": ["f/f0/Silvers_Rayleigh_Anime_Post_Ellipse_Infobox.png", "20160928191748", 1026, 1341],
    "Monkey D. Dragon": ["8/8b/Monkey_D._Dragon_Anime_Post_Ellipse_Infobox.png", "20230902171236", 741, 1080],
    "Bartholomew Kuma": ["f/ff/Bartholomew_Kuma_Anime_Post_Ellipse_Infobox.png", "20190611051838", 1020, 720],
    "Emporio Ivankov": ["d/de/Emporio_Ivankov_Anime_Infobox.png", "20160809125050", 427, 666],
    "Iceburg": ["b/b1/Icebarg_Manga_Post_Ellipse_Infobox.png", "20130330143218", 360, 1050],
    "Zeff": ["c/c9/Zeff_Anime_Post_Ellipse_Infobox.png", "20250803105308", 418, 438],
    "Bell-mère": ["3/3f/Bell-m%C3%A8re_Anime_Infobox.png", "20180618145724", 359, 568],
    "Kureha": ["4/40/Kureha_Anime_Post_Ellipse_Infobox.png", "20171118204038", 758, 1524],
    "Hiluluk": ["e/ee/Hiluluk_Anime_Infobox.png", "20190527092218", 1584, 2936],
    "Issho": ["e/e8/Issho_Anime_Infobox.png", "20150224193835", 811, 1198],
    "Sengoku": ["d/df/Sengoku_Anime_Post_Ellipse_Infobox.png", "20160812103723", 751, 720],
    "Tashigi": ["3/3e/Tashigi_Anime_Post_Ellipse_Infobox.png", "20240811145047", 368, 361],
    "King": ["c/c0/Alber_Anime_Infobox.png", "20231024110105", 541, 901],
    "Queen": ["5/52/Queen_Anime_Infobox.png", "20200120171602", 1912, 1692],
    "Caesar Clown": ["5/53/C%C3%A9sar_Clown_Anime_Infobox.png", "20180509120637", 1058, 1284],
    "Kinemon": ["4/49/Kinemon_Anime_Infobox.png", "20181218151505", 1016, 1968],
    "Vegapunk": ["b/b9/Vegapunk_Anime_Infobox.png", "20240324031505", 457, 903],
    "Crocus": ["3/34/Crocus_Anime_Infobox.png", "20150320220419", 1040, 717],
    "Pell": ["b/be/Pell_Anime_Infobox.png", "20170220091518", 404, 616],
    "Igaram": ["8/8a/Igaram_Anime_Post_Ellipse_Infobox.png", "20200717151727", 650, 680],
    "Kohza": ["5/5c/Koza_Anime_Post_Ellipse_Infobox.png", "20251109171426", 536, 837],
    "Wiper": ["8/8d/Wiper_Manga_Post_Ellipse_Infobox.png", "20170719192638", 403, 734],
    "Gan Forr": ["7/7e/Gan_Forr_Manga_Post_Ellipse_Infobox.png", "20180531094411", 316, 642],
    "Paulie": ["5/51/Pauly_Anime_Post_Ellipse_Infobox.png", "20251102162243", 1304, 1080],
    "Spandam": ["9/9f/Spandam_Anime_Post_Ellipse_Infobox.png", "20180903142046", 493, 560],
    "Kaku": ["8/81/Kaku_Anime_Post_Ellipse_Infobox.png", "20230211194202", 314, 836],
    "Kalifa": ["2/2a/Kalifa_Anime_Post_Ellipse_Infobox.png", "20240915065551", 453, 994],
    "Magellan": ["0/09/Magellan_Anime_Post_Ellipse_Infobox.png", "20251102163349", 1272, 1080],
    "Monet": ["9/98/Monet_Anime_Infobox.png", "20180309184700", 1280, 1993],
    "Bartolomeo": ["e/eb/Bartolomeo_Anime_Infobox.png", "20150308143535", 646, 1416],
    "Cavendish": ["a/a1/Cavendish_Anime_Infobox.png", "20180513130500", 1280, 2485],
    "Rebecca": ["f/f6/Rebecca_Anime_Infobox.png", "20190520162712", 1543, 3211],
    "Kyros": ["c/c4/Kyros_Anime_Infobox.png", "20150401161738", 800, 1744],
    "Sugar": ["e/e9/Sugar_Anime_Infobox.png", "20170429174819", 404, 674],
    "Kozuki Oden": ["6/62/Kozuki_Oden_Anime_Infobox.png", "20230614201746", 1060, 1044],
    "Carrot": ["e/e2/Carrot_Anime_Infobox.png", "20170430123630", 331, 889],
    "Charlotte Pudding": ["6/60/Charlotte_Pudding_Anime_Infobox.png", "20190709132944", 320, 655],
    "Vinsmoke Reiju": ["a/a3/Vinsmoke_Reiju_Anime_Infobox.png", "20170423122127", 1054, 2514],
    "Wapol": ["5/52/Wapol_Anime_Post_Ellipse_Infobox.png", "20210713221318", 1920, 2143],
    "Alvida": ["1/15/Alvida_Anime_Post_Ellipse_Infobox.png", "20200407161839", 537, 900],
    "Bellamy": ["a/ae/Bellamy_Anime_Post_Ellipse_Infobox.png", "20170707160139", 766, 2154],
    "Foxy": ["2/24/Foxy_Anime_Post_Ellipse_Infobox.png", "20251102172218", 1092, 1080],
    "Gin": ["4/47/Gin_Anime_Post_Ellipse_Infobox.png", "20251116184801", 315, 435],
    "Nojiko": ["e/ea/Nojiko_Anime_Post_Ellipse_Infobox.png", "20251109165618", 202, 724],
    "Makino": ["9/92/Makino_Anime_Post_Ellipse_Infobox.png", "20190408111822", 870, 1080],
    "Curly Dadan": ["8/84/Dadan_Manga_Post_Ellipse_Infobox.png", "20141006163825", 407, 478],
    "Morgan": ["e/e5/Morgan_Anime_Infobox.png", "20160802144543", 494, 622],
    "Hermep": ["a/a2/Hermep_Anime_Post_Ellipse_Infobox.png", "20241206130706", 828, 1560],
    "X Drake": ["c/c6/X_Drake_Anime_Post_Ellipse_Infobox.png", "20200210124828", 640, 1080],
    "Basil Hawkins": ["7/76/Basil_Hawkins_Anime_Post_Ellipse_Infobox.png", "20190811203444", 1185, 720],
    "Killer": ["b/be/Killer_Anime_Post_Ellipse_Infobox.png", "20230228201458", 727, 768],
    "Benn Beckman": ["8/83/Benn_Beckman_Anime_Post_Ellipse_Infobox.png", "20240623121255", 1212, 1048],
    "Charlotte Cracker": ["6/64/Charlotte_Cracker_Anime_Infobox.png", "20170730111229", 1920, 3220],
    "Kaya": ["c/cb/Kaya_Anime_Post_Ellipse_Infobox.png", "20251026185942", 421, 586],
    "Daz Bones": ["e/e9/Daz_Bonez_Anime_Infobox.png", "20170427173706", 640, 1336],
    "Kozuki Momonosuke": ["5/50/Kozuki_Momonosuke_Anime_Infobox.png", "20231001113155", 792, 1062]
  };

  const ROUNDS = 8;
  const TIERS = [1, 1, 1, 2, 2, 2, 3, 3]; // la difficulté monte au fil des manches
  const TIER_LABEL = { 1: "Tête d'affiche", 2: "Second couteau", 3: "Dossier secret" };
  const POINTS = [500, 400, 300, 200, 100];
  const fmt = n => n.toLocaleString("fr-FR").replace(/\u202f|\u00a0/g, " ");
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

  // Images : lien direct vers le wiki fandom FR (aucune image dans le dépôt), sans référent.
  // On demande une miniature de 360 px ; si elle échoue, l'original ; sinon l'emoji de repli.
  const WIKI = "https://static.wikia.nocookie.net/onepiece/images/";
  function imgUrls(p) {
    const m = IMG[p.w || p.n];
    if (!m) return [];
    const base = WIKI + m[0] + "/revision/latest"; // chemin déjà encodé par l'API
    const q = "?cb=" + m[1] + "&path-prefix=fr";
    const orig = base + q;
    return m[2] > 360 ? [base + "/scale-to-width-down/360" + q, orig] : [orig];
  }
  function imgTall(p) { const m = IMG[p.w || p.n]; return !!m && m[3] / m[2] > 1.25; }

  function pickDecoys(target, shuffle) {
    const all = ROSTER.concat(EXTRA).filter(p => p.n !== target.n && p.g === target.g);
    // piège : d'abord le même groupe ET le même genre, puis des groupes voisins, puis le reste
    const near = { mugi: ["legend", "revo"], legend: ["mugi", "corsaire"], corsaire: ["legend", "thriller"],
      marine: ["supernova", "w7"], supernova: ["corsaire", "legend"], east: ["alabasta", "marine"],
      alabasta: ["east", "sky"], sky: ["alabasta", "w7"], w7: ["marine", "science"], drum: ["east", "alabasta"],
      kaido: ["legend", "bigmom"], bigmom: ["kaido", "legend"], dressrosa: ["corsaire", "supernova"],
      thriller: ["corsaire", "dressrosa"], revo: ["legend", "mugi"], science: ["w7", "kaido"],
      impel: ["marine", "w7"], zou: ["kaido", "mugi"], germa: ["bigmom", "mugi"], rival: ["dressrosa", "supernova"] };
    const ring = near[target.pool] || [];
    const tiers = [all.filter(p => p.pool === target.pool), all.filter(p => ring.includes(p.pool)),
      all.filter(p => p.pool !== target.pool && !ring.includes(p.pool))];
    const out = [];
    for (const group of tiers) for (const p of shuffle(group)) { if (out.length < 5 && !out.some(o => o.n === p.n)) out.push(p); }
    return out.map(p => p.n);
  }

  function buildDeck(shuffle) {
    const used = new Set();
    return TIERS.map(t => {
      const pool = shuffle(ROSTER.filter(p => p.t === t && !used.has(p.n)));
      const pick = pool[0];
      used.add(pick.n);
      return pick;
    });
  }


  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "wanted",
    order: 2,
    icon: "📜",
    color: "#d9a85b",
    small: "QUI EST-CE ? • 5 INDICES",
    title: "AVIS DE RECHERCHE",
    tagline: "Démasque le suspect avant la fin des indices\u00a0!",
    objective: "Une silhouette, un indice à la fois : trouve le suspect parmi 6 noms. Moins d'indices = plus de Berrys. Une erreur et il s'échappe ! Les suspects sont de plus en plus coriaces.",

    start(ctx) {
      const root = ctx.root;
      const rm = !!ctx.reducedMotion;
      const deck = buildDeck(ctx.shuffle);
      const preloaded = [];
      let round = 0, score = 0, caught = 0, streak = 0, bestStreak = 0, cluesUsed = 0;
      let cur = null, shown = 0, locked = false, counter = null;

      root.classList.toggle("wanted-rm", rm);
      root.innerHTML = `
        <div class="wanted-wrap">
          <article class="wanted-poster" aria-live="polite">
            <div class="wanted-pin" aria-hidden="true"></div>
            <h3 class="wanted-title">WANTED</h3>
            <div class="wanted-photo">
              <img class="wanted-img" alt="" referrerpolicy="origin" decoding="async" draggable="false">
              <span class="wanted-face" aria-hidden="true"></span>
              <div class="wanted-fog" aria-hidden="true"></div>
              <span class="wanted-qmark" aria-hidden="true">?</span>
              <div class="wanted-stamp" aria-hidden="true"></div>
            </div>
            <p class="wanted-doa">DEAD OR ALIVE</p>
            <p class="wanted-name">? ? ?</p>
            <p class="wanted-bounty"><span class="wanted-b">฿</span> <b class="wanted-amount">? ? ?</b> <span class="wanted-dash">-</span></p>
            <p class="wanted-epi"></p>
          </article>
          <section class="wanted-side">
            <div class="wanted-cluehead">
              <b>INDICES <span class="wanted-tier"></span></b>
              <span class="wanted-worth"></span>
            </div>
            <ol class="wanted-clues"></ol>
            <div class="wanted-actions">
              <button type="button" class="secondary-btn wanted-next">🔎 Indice suivant <small>(Entrée)</small></button>
            </div>
            <div class="wanted-opts" role="group" aria-label="Suspects"></div>
            <div class="wanted-feedback" hidden></div>
          </section>
        </div>`;

      const $ = s => root.querySelector(s);
      const poster = $(".wanted-poster"), face = $(".wanted-face"), photo = $(".wanted-photo");
      const stamp = $(".wanted-stamp"), nameEl = $(".wanted-name"), amount = $(".wanted-amount");
      const epi = $(".wanted-epi"), clues = $(".wanted-clues"), opts = $(".wanted-opts");
      const nextBtn = $(".wanted-next"), worth = $(".wanted-worth"), fb = $(".wanted-feedback");
      const img = $(".wanted-img"), tierEl = $(".wanted-tier");

      // image du wiki : miniature, puis original, puis emoji de repli
      function loadImage(p) {
        const urls = imgUrls(p);
        let i = 0;
        photo.classList.remove("has-img");
        img.classList.toggle("is-tall", imgTall(p));
        img.onload = () => { if (cur === p) photo.classList.add("has-img"); };
        img.onerror = () => { i++; if (cur === p && i < urls.length) img.src = urls[i]; else img.removeAttribute("src"); };
        if (urls.length) img.src = urls[0]; else img.removeAttribute("src");
      }
      function preload(p) {
        if (!p) return;
        const u = imgUrls(p)[0];
        if (!u) return;
        const im = new Image();
        im.referrerPolicy = "origin";
        im.src = u;
        preloaded.push(im);
      }

      function hud() {
        ctx.hud({
          label: `AVIS ${Math.min(round + 1, ROUNDS)}/${ROUNDS}`,
          score: `${fmt(score)} POINTS`,
          timer: "∞",
          progress: round / ROUNDS
        });
      }

      function setReveal() {
        // la silhouette se précise à chaque indice
        photo.dataset.level = locked ? "6" : String(shown);
        worth.innerHTML = locked ? "" : `Capture : <b>${POINTS[shown - 1]} pts</b>`;
        nextBtn.disabled = locked || shown >= 5;
        nextBtn.innerHTML = shown >= 5 ? "Dernier indice révélé" : `🔎 Indice suivant <small>(−100 pts)</small>`;
      }

      function addClue() {
        if (locked || shown >= 5) return;
        const li = document.createElement("li");
        li.className = "wanted-clue";
        li.innerHTML = `<span class="wanted-num">${shown + 1}</span><span class="wanted-ink">${esc(cur.c[shown])}</span>`;
        clues.appendChild(li);
        shown++;
        setReveal();
      }

      function newRound() {
        cur = deck[round];
        shown = 0; locked = false;
        stopCounter();
        poster.className = "wanted-poster" + (cur.b ? "" : " wanted-nob");
        photo.classList.remove("has-img");
        poster.classList.remove("wanted-drop"); void poster.offsetWidth; if (!rm) poster.classList.add("wanted-drop");
        face.textContent = cur.e;
        loadImage(cur);
        preload(deck[round + 1]);
        tierEl.textContent = "• " + TIER_LABEL[cur.t];
        tierEl.dataset.tier = String(cur.t);
        stamp.textContent = ""; stamp.className = "wanted-stamp";
        nameEl.textContent = "? ? ?";
        amount.textContent = "? ? ?";
        epi.textContent = "";
        clues.innerHTML = "";
        fb.hidden = true; fb.innerHTML = ""; fb.className = "wanted-feedback";
        const names = ctx.shuffle([cur.n].concat(pickDecoys(cur, ctx.shuffle)));
        opts.innerHTML = names.map((nm, i) =>
          `<button type="button" class="wanted-opt" data-name="${esc(nm)}"><kbd>${i + 1}</kbd><span>${esc(nm)}</span></button>`).join("");
        opts.querySelectorAll(".wanted-opt").forEach(b => b.addEventListener("click", () => answer(b)));
        hud();
        addClue();
        if (round > 0 && root.getBoundingClientRect().top < 0) root.scrollIntoView({ block: "start", behavior: rm ? "auto" : "smooth" });
      }

      function stopCounter() { if (counter) { clearInterval(counter); counter = null; } }

      function revealBounty() {
        if (!cur.b) { amount.textContent = cur.aff || "PRIME INCONNUE"; return; }
        if (rm) { amount.textContent = fmt(cur.b); return; }
        const target = cur.b, steps = 28; let k = 0;
        amount.classList.add("wanted-rolling");
        counter = ctx.setInterval(() => {
          k++;
          const t = 1 - Math.pow(1 - k / steps, 3);
          amount.textContent = fmt(k >= steps ? target : Math.round(target * t));
          if (k >= steps) { stopCounter(); amount.classList.remove("wanted-rolling"); amount.classList.add("wanted-landed"); }
        }, 38);
      }

      function answer(btn) {
        if (locked) return;
        locked = true;
        const ok = btn.dataset.name === cur.n;
        const used = shown;
        const gain = ok ? POINTS[shown - 1] : 0;
        ctx.beep(ok); ctx.recordAnswer(ok);
        if (ok) { score += gain; caught++; streak++; bestStreak = Math.max(bestStreak, streak); cluesUsed += shown; }
        else streak = 0;

        opts.querySelectorAll(".wanted-opt").forEach(b => {
          b.disabled = true;
          if (b.dataset.name === cur.n) b.classList.add("is-right");
          else if (b === btn) b.classList.add("is-wrong");
          else b.classList.add("is-dim");
        });
        // tous les indices restants apparaissent pour la culture
        while (shown < 5) { const li = document.createElement("li"); li.className = "wanted-clue is-late";
          li.innerHTML = `<span class="wanted-num">${shown + 1}</span><span class="wanted-ink">${esc(cur.c[shown])}</span>`; clues.appendChild(li); shown++; }
        photo.dataset.level = "6";
        poster.classList.add("wanted-revealed", ok ? "wanted-win" : "wanted-lose");
        nameEl.textContent = cur.n;
        epi.textContent = "« " + cur.ep + " »";
        stamp.textContent = ok ? "CAPTURÉ" : "ÉVADÉ";
        stamp.classList.add(ok ? "is-ok" : "is-ko");
        revealBounty();
        setReveal();

        const last = round === ROUNDS - 1;
        const flavor = ok
          ? [`Du premier coup d'œil ! Œil de faucon !`, "Bien vu, chasseur de primes !", "Pas mal du tout !", "Il était temps !", "Capturé de justesse !"][used - 1]
          : "Raté… le suspect s'est fait la malle !";
        fb.hidden = false;
        fb.className = "wanted-feedback " + (ok ? "is-ok" : "is-ko");
        fb.innerHTML = `<div class="wanted-fbline"><b>${ok ? "+" + gain : "+0"}</b><span>${esc(flavor)}${streak >= 2 ? ` <em>🔥 série ×${streak}</em>` : ""}</span></div>
          <button type="button" class="primary-btn wanted-go">${last ? "Voir le butin" : "Avis suivant"} <span>›</span></button>`;
        fb.querySelector(".wanted-go").addEventListener("click", next);
        fb.querySelector(".wanted-go").focus({ preventScroll: true });
        const r = fb.getBoundingClientRect();
        if (r.bottom > window.innerHeight) fb.scrollIntoView({ block: "end", behavior: rm ? "auto" : "smooth" });
        round++;
        hud();
      }
      function next() {
        if (!locked) return;
        if (round >= ROUNDS) return end();
        newRound();
      }

      function end() {
        stopCounter();
        const avg = caught ? (cluesUsed / caught).toFixed(1).replace(".", ",") : "—";
        let title, message;
        if (caught === ROUNDS && cluesUsed === ROUNDS) { title = "Légende vivante !"; message = "Huit captures au premier indice : la Marine veut t'engager."; }
        else if (caught >= 7) { title = "Chasseur de primes d'élite"; message = `${caught} suspects sous les verrous. Même Smoker est jaloux.`; }
        else if (caught >= 5) { title = "Bon flair, pirate !"; message = `${caught} captures sur ${ROUNDS}. Encore un peu d'entraînement et plus personne ne t'échappe.`; }
        else if (caught >= 3) { title = "Apprenti chasseur"; message = `${caught} captures… les autres courent toujours sur Grand Line.`; }
        else { title = "Ils se sont tous échappés !"; message = "Relis tes avis de recherche et retente ta chance."; }
        ctx.hud({ label: `AVIS ${ROUNDS}/${ROUNDS}`, score: `${fmt(score)} POINTS`, progress: 1 });
        ctx.finish({
          title, message, score,
          details: [
            { value: `${caught}/${ROUNDS}`, label: "CAPTURES" },
            { value: avg, label: "INDICES / CAPTURE" },
            { value: String(bestStreak), label: "MEILLEURE SÉRIE" }
          ]
        });
      }

      nextBtn.addEventListener("click", addClue);

      ctx.onKey(e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const tag = (e.target && e.target.tagName) || "";
        if (/^[1-6]$/.test(e.key) && !locked) {
          const b = opts.querySelectorAll(".wanted-opt")[+e.key - 1];
          if (b) { e.preventDefault(); answer(b); }
        } else if (e.key === "Enter" || e.key === " ") {
          if (tag === "BUTTON" && e.key === " ") return;
          if (locked) { e.preventDefault(); next(); }
          else if (e.key === "Enter" && tag !== "BUTTON") { e.preventDefault(); addClue(); }
        } else if ((e.key === "i" || e.key === "I") && !locked) { addClue(); }
      });

      newRound();
    }
  });
})();
