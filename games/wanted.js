/* =====================================================================
   AVIS DE RECHERCHE (wanted) — « Qui est-ce ? » façon affiche WANTED.
   5 indices du plus vague au plus évident, 6 suspects, 8 manches.
   1 indice = 500 pts, 2 = 400 … 5 = 100 ; erreur = manche perdue.
   ===================================================================== */
(function () {
  "use strict";

  // g : genre grammatical des indices (les leurres ont toujours le même) ;
  // pool : famille de personnages, pour des leurres du même univers ;
  // b : prime la plus récente connue (Berrys) ; nob : texte si aucune prime.
  const ROSTER = [
    { n: "Monkey D. Luffy", g: "m", pool: "mugi", e: "🍖", ep: "Chapeau de paille", b: 3000000000, c: [
      "Il est né dans un petit village d'East Blue, au royaume de Goa.",
      "Son grand-père est un célèbre vice-amiral de la Marine.",
      "Enfant, il a mangé un fruit du démon par accident.",
      "Son corps s'étire comme du caoutchouc.",
      "Capitaine qui veut devenir le Roi des pirates, toujours coiffé de son chapeau de paille."] },
    { n: "Roronoa Zoro", g: "m", pool: "mugi", e: "⚔️", ep: "Chasseur de pirates", b: 1111000000, c: [
      "Enfant, il s'entraînait dans un dojo d'un village d'East Blue.",
      "Il a fait une promesse à une amie d'enfance disparue trop tôt.",
      "Son sens de l'orientation est une catastrophe légendaire.",
      "Il veut vaincre le meilleur épéiste du monde.",
      "Il se bat avec trois sabres, dont un serré entre les dents."] },
    { n: "Nami", g: "f", pool: "mugi", e: "🍊", ep: "La Chatte voleuse", b: 366000000, c: [
      "Elle a grandi au milieu des vergers d'agrumes d'un village d'East Blue.",
      "Sa mère adoptive était une ancienne Marine.",
      "Pendant des années, elle a été forcée de travailler pour un homme-poisson.",
      "Elle rêve de dessiner la carte du monde entier.",
      "Navigatrice de l'équipage du Chapeau de paille, elle manie un bâton qui contrôle la météo."] },
    { n: "Usopp", g: "m", pool: "mugi", e: "🎯", ep: "Dieu Usopp", b: 500000000, c: [
      "Dans son village, il criait chaque matin que les pirates arrivaient.",
      "Son père navigue dans l'équipage du Roux.",
      "Il est célèbre pour ses mensonges et ses histoires invraisemblables.",
      "Il rêve de devenir un brave guerrier des mers.",
      "Tireur d'élite au long nez, armé d'un lance-pierre."] },
    { n: "Sanji", g: "m", pool: "mugi", e: "🍳", ep: "La Jambe noire", b: 1032000000, c: [
      "Il est né dans une famille royale de North Blue qu'il a reniée.",
      "Il a longtemps travaillé dans un restaurant flottant.",
      "Il refuse de frapper une femme, même ennemie.",
      "Il ne se bat qu'avec les jambes pour protéger ses mains.",
      "Cuisinier de l'équipage du Chapeau de paille, au sourcil en vrille."] },
    { n: "Tony-Tony Chopper", g: "m", pool: "mugi", e: "🦌", ep: "Amateur de barbe à papa", b: 1000, c: [
      "Il a grandi sur une île couverte de neige.",
      "Les siens l'ont rejeté à cause de son nez bleu.",
      "Il a mangé un fruit du démon de type Zoan.",
      "Il adore la barbe à papa et se vexe quand on le prend pour un animal de compagnie.",
      "Petit renne médecin de l'équipage du Chapeau de paille."] },
    { n: "Nico Robin", g: "f", pool: "mugi", e: "📖", ep: "Enfant démon", b: 930000000, c: [
      "Son île natale, peuplée de savants, a été rasée par la Marine.",
      "Elle était déjà recherchée à l'âge de 8 ans.",
      "Elle a été la bras droit du chef de Baroque Works.",
      "Elle sait lire les Ponéglyphes, une écriture ancienne interdite.",
      "Archéologue de l'équipage du Chapeau de paille, elle fait pousser des bras partout."] },
    { n: "Franky", g: "m", pool: "mugi", e: "🤖", ep: "Cyborg", b: 394000000, c: [
      "Enfant, il a été recueilli par un charpentier légendaire.",
      "Il a dirigé une bande de démolisseurs à Water Seven.",
      "Il a reconstruit son propre corps après avoir été percuté par un train des mers.",
      "Son corps fonctionne au cola.",
      "Charpentier cyborg de l'équipage du Chapeau de paille, il a construit le Thousand Sunny."] },
    { n: "Brook", g: "m", pool: "mugi", e: "💀", ep: "Soul King", b: 383000000, c: [
      "Il a fait partie des Pirates Rumbar.",
      "Une baleine l'attend depuis des décennies au pied de Reverse Mountain.",
      "Il a erré seul pendant des décennies dans le Triangle de Florian.",
      "Il demande à chaque dame s'il peut voir sa culotte.",
      "Musicien squelette ramené à la vie par un fruit du démon."] },
    { n: "Jinbe", g: "m", pool: "mugi", e: "🦈", ep: "Chevalier des mers", b: 1100000000, c: [
      "Il a été capitaine des Pirates du Soleil.",
      "C'est un maître du karaté des hommes-poissons.",
      "Il a fait partie des Grands Corsaires.",
      "À Marineford, il a pris le parti de Barbe Blanche.",
      "Homme-poisson requin-baleine, timonier de l'équipage du Chapeau de paille."] },
    { n: "Portgas D. Ace", g: "m", pool: "whitebeard", e: "🔥", ep: "Poing ardent", b: 550000000, c: [
      "Il a grandi dans la montagne, élevé par une famille de bandits.",
      "Son père biologique était l'homme le plus recherché du monde.",
      "Il commandait la 2e flotte de Barbe Blanche.",
      "Son exécution annoncée a déclenché la guerre de Marineford.",
      "Frère juré de Luffy, il contrôle le feu."] },
    { n: "Trafalgar Law", g: "m", pool: "supernova", e: "🩺", ep: "Chirurgien de la mort", b: 3000000000, c: [
      "Il est originaire de Flevance, la « Ville blanche ».",
      "Enfant, un homme a sacrifié sa vie pour le guérir.",
      "Il a fait partie des Grands Corsaires.",
      "Il s'est allié à Luffy pour faire tomber Doflamingo.",
      "Capitaine des Pirates du Heart, il découpe ses ennemis dans sa « Room »."] },
    { n: "Eustass Kid", g: "m", pool: "supernova", e: "🧲", ep: "Captain", b: 3000000000, c: [
      "Il est originaire de South Blue.",
      "Il fait partie de la Pire Génération.",
      "Il a perdu un bras face au Roux.",
      "À Wano, il s'est battu contre Big Mom avec Law.",
      "Capitaine aux cheveux rouges qui contrôle le magnétisme."] },
    { n: "Baggy", g: "m", pool: "legend", e: "🤡", ep: "Le Clown", b: 3189000000, c: [
      "Il a été mousse sur le navire de Gol D. Roger.",
      "Il s'est évadé d'Impel Down.",
      "Il est le chef affiché de la Cross Guild.",
      "Son corps se découpe en morceaux et les lames ne lui font rien.",
      "Pirate au gros nez rouge, maquillé en clown."] },
    { n: "Barbe Blanche", g: "m", pool: "legend", e: "🌙", ep: "L'homme le plus fort du monde", b: 5046000000, c: [
      "Il appelait les membres de son équipage ses « fils ».",
      "Il s'est mesuré à Gol D. Roger à de nombreuses reprises.",
      "On le disait l'homme le plus fort du monde.",
      "Il est mort debout à Marineford.",
      "Son fruit du démon provoque des séismes ; sa moustache est en croissant de lune."] },
    { n: "Kaido", g: "m", pool: "legend", e: "🐉", ep: "La créature la plus forte du monde", b: 4611100000, c: [
      "Il a survécu à d'innombrables tortures et exécutions.",
      "Il contrôlait le pays de Wano dans l'ombre du shogun Orochi.",
      "Il était l'un des Quatre Empereurs.",
      "Il dirigeait les Pirates aux Cent Bêtes.",
      "Il peut se changer en gigantesque dragon azur."] },
    { n: "Big Mom", g: "f", pool: "legend", e: "🍰", ep: "Big Mom", b: 4388000000, c: [
      "Enfant, elle a vécu un temps à Elbaph, l'île des géants.",
      "Elle a eu plus de 80 enfants.",
      "Elle règne sur l'archipel de Tottoland.",
      "Elle arrache des morceaux d'âme pour donner vie à des homies.",
      "Impératrice des mers ; ses envies de sucreries tournent à la catastrophe."] },
    { n: "Barbe Noire", g: "m", pool: "legend", e: "🌑", ep: "Barbe Noire", b: 3996000000, c: [
      "Il a passé des années dans la 2e flotte de Barbe Blanche.",
      "Il a tué un camarade pour s'emparer d'un fruit du démon.",
      "Il possède deux fruits du démon.",
      "Il est devenu Empereur après la mort de Barbe Blanche.",
      "Il manipule les ténèbres en riant « Zehahaha ! »."] },
    { n: "Shanks", g: "m", pool: "legend", e: "🍷", ep: "Le Roux", b: 4048900000, c: [
      "Il a été mousse sur le navire de Gol D. Roger.",
      "Il a perdu un bras pour sauver un enfant.",
      "Son arrivée a mis fin à la guerre de Marineford.",
      "Il est l'un des Quatre Empereurs.",
      "Pirate aux cheveux rouges qui a confié son chapeau de paille à Luffy."] },
    { n: "Gol D. Roger", g: "m", pool: "legend", e: "👑", ep: "Le Roi des pirates", b: 5564800000, c: [
      "Son second était Silvers Rayleigh.",
      "Il pouvait entendre la voix de toute chose.",
      "Il souffrait d'une maladie incurable.",
      "Ses derniers mots, avant son exécution, ont lancé la grande ère de la piraterie.",
      "Le premier homme à avoir porté le titre de Roi des pirates."] },
    { n: "Dracule Mihawk", g: "m", pool: "corsaire", e: "🦅", ep: "Œil de faucon", b: 3590000000, c: [
      "Il a fait partie des Grands Corsaires.",
      "Il navigue seul sur une minuscule barque en forme de cercueil.",
      "Au Baratie, il a vaincu Zoro avec un simple couteau.",
      "Il a entraîné Zoro pendant deux ans.",
      "Le meilleur épéiste du monde, aux yeux de faucon."] },
    { n: "Crocodile", g: "m", pool: "corsaire", e: "🐊", ep: "Sir Crocodile", b: 1965000000, c: [
      "Il a fait partie des Grands Corsaires.",
      "Il dirigeait une organisation criminelle sous le nom de code Mr. 0.",
      "Il voulait s'emparer du royaume d'Alabasta.",
      "Il porte une cicatrice en travers du visage et un crochet d'or à la place d'une main.",
      "Il contrôle le sable et assèche ses victimes."] },
    { n: "Donquixote Doflamingo", g: "m", pool: "corsaire", e: "🦩", ep: "Le Démon céleste", b: 340000000, c: [
      "Il est né parmi les Dragons célestes.",
      "Il a régné sur le royaume de Dressrosa.",
      "Il fournissait des fruits du démon artificiels à Kaido.",
      "Il manipule les gens comme des marionnettes grâce à des fils.",
      "Grand Corsaire au manteau de plumes roses et aux lunettes de soleil."] },
    { n: "Boa Hancock", g: "f", pool: "corsaire", e: "🐍", ep: "L'Impératrice pirate", b: 1659000000, c: [
      "Enfant, elle a été esclave des Dragons célestes.",
      "Elle règne sur l'île des femmes, Amazon Lily.",
      "Elle a fait partie des Grands Corsaires.",
      "Elle change ses ennemis en pierre.",
      "Impératrice pirate follement amoureuse de Luffy."] },
    { n: "Gecko Moria", g: "m", pool: "corsaire", e: "🦇", ep: "Gecko Moria", b: 320000000, c: [
      "Il a fait partie des Grands Corsaires.",
      "Il a perdu tout son équipage face à Kaido, au Nouveau Monde.",
      "Son repaire est un immense navire-île.",
      "Il vole les ombres pour animer des zombies.",
      "Il rit « Kishishishi ! »."] },
    { n: "Marco", g: "m", pool: "whitebeard", e: "🐦", ep: "Le Phénix", b: 1374000000, c: [
      "Il exerce comme médecin sur une île de son pays natal.",
      "Il commandait la 1re flotte de Barbe Blanche.",
      "Il s'est battu aux côtés de Luffy à Onigashima.",
      "Ses flammes bleues régénèrent son corps.",
      "Il se transforme en phénix."] },
    { n: "Charlotte Katakuri", g: "m", pool: "bigmom", e: "🍡", ep: "Katakuri", b: 1057000000, c: [
      "Il est l'un des fils de Big Mom.",
      "On raconte qu'il n'a jamais eu le dos au sol.",
      "Il cache sa bouche sous une longue écharpe.",
      "Son Haki de l'observation lui permet d'entrevoir l'avenir.",
      "Commandant suprême qui façonne le mochi."] },
    { n: "Arlong", g: "m", pool: "east", e: "🪚", ep: "Arlong", b: 20000000, c: [
      "Il a fait partie des Pirates du Soleil.",
      "Il méprise profondément les humains.",
      "Il imposait un tribut aux villages d'une île d'East Blue.",
      "Il a forcé une jeune fille à dessiner des cartes pour lui.",
      "Homme-poisson au nez en forme de scie."] },
    { n: "Kuro", g: "m", pool: "east", e: "🐈‍⬛", ep: "Kuro aux mille plans", b: 16000000, c: [
      "Il a organisé sa fausse exécution pour se faire oublier.",
      "Il a servi trois ans comme majordome chez une riche héritière.",
      "Il remonte ses lunettes avec la paume de la main.",
      "Il se bat avec des lames de sabre au bout des doigts.",
      "Ancien capitaine des Pirates du Chat noir."] },
    { n: "Don Krieg", g: "m", pool: "east", e: "🛡️", ep: "Don Krieg", b: 17000000, c: [
      "Il était le pirate le plus redouté d'East Blue.",
      "Sa flotte a été anéantie sur Grand Line par un seul homme.",
      "Affamé, il a voulu s'emparer du Baratie.",
      "Il porte une armure dorée bourrée d'armes.",
      "Amiral d'une flotte pirate de cinquante navires."] },
    { n: "Bon Clay", g: "m", pool: "baroque", e: "🦢", ep: "Mr. 2", b: 32000000, c: [
      "Il était un agent haut placé de Baroque Works.",
      "Il adore la danse classique.",
      "Il peut copier le visage de n'importe qui.",
      "Il s'est sacrifié pour que Luffy s'évade d'Impel Down.",
      "Travesti au manteau orné de cygnes, qui se bat à coups de pied dansés."] },
    { n: "Sabo", g: "m", pool: "revo", e: "🎩", ep: "Sabo", b: 602000000, c: [
      "Né noble au royaume de Goa, il a fui sa famille.",
      "Tout le monde l'a cru mort, son bateau ayant été visé par un Dragon céleste.",
      "Il a hérité du fruit du démon de son frère.",
      "Il est chef d'état-major de l'Armée révolutionnaire.",
      "Frère juré de Luffy et d'Ace, toujours coiffé d'un haut-de-forme."] },
    { n: "Jewelry Bonney", g: "f", pool: "supernova", e: "🍕", ep: "La Gloutonne", b: 320000000, c: [
      "Elle fait partie de la Pire Génération.",
      "Son appétit est sans limite.",
      "Elle peut changer l'âge des gens.",
      "Elle veut sauver son père, transformé en machine par le Gouvernement.",
      "Fille de Bartholomew Kuma."] },
    { n: "Smoker", g: "m", pool: "marine", e: "💨", nob: "MARINE — PAS DE PRIME", ep: "Le Chasseur blanc", c: [
      "Il était en poste à Loguetown quand il a croisé Luffy.",
      "Il poursuit le Chapeau de paille depuis East Blue.",
      "Il est devenu vice-amiral pendant l'ellipse de deux ans.",
      "Il fume deux cigares à la fois.",
      "Son corps se transforme en fumée."] },
    { n: "Monkey D. Garp", g: "m", pool: "marine", e: "👊", nob: "MARINE — PAS DE PRIME", ep: "Le Héros de la Marine", c: [
      "Il a acculé Gol D. Roger à plusieurs reprises.",
      "Il a refusé plusieurs fois le grade d'amiral.",
      "Il est le père de Monkey D. Dragon.",
      "Il a confié Ace à une famille de bandits.",
      "Grand-père de Luffy, qui le corrige à coups de « poing de l'amour »."] },
    { n: "Akainu", g: "m", pool: "marine", e: "🌋", nob: "MARINE — PAS DE PRIME", ep: "Le Chien rouge", c: [
      "Lors de la destruction d'Ohara, il a coulé le navire des réfugiés.",
      "Il défend une « Justice absolue ».",
      "Il a tué Ace à Marineford.",
      "Il est devenu amiral en chef après un duel sur Punk Hazard.",
      "Il contrôle le magma."] },
    { n: "Aokiji", g: "m", pool: "marine", e: "🧊", nob: "ANCIEN AMIRAL — PAS DE PRIME", ep: "Le Faisan bleu", c: [
      "À Ohara, il a laissé fuir une petite fille.",
      "Il dort souvent avec un masque sur les yeux.",
      "Il a quitté la Marine après avoir perdu un duel pour le poste d'amiral en chef.",
      "Il a ensuite rejoint l'équipage de Barbe Noire.",
      "Ancien amiral qui gèle tout ce qu'il touche."] },
    { n: "Kizaru", g: "m", pool: "marine", e: "💡", nob: "MARINE — PAS DE PRIME", ep: "Le Singe jaune", c: [
      "Il est un vieil ami du Dr Vegapunk.",
      "Il a affronté la Pire Génération à l'archipel Sabaody.",
      "Il porte un costume jaune à rayures.",
      "Il a affronté Luffy sur Egghead.",
      "Amiral qui se déplace à la vitesse de la lumière."] },
    { n: "Koby", g: "m", pool: "marine", e: "🌸", nob: "MARINE — PAS DE PRIME", ep: "Le Héros de Rocky Port", c: [
      "Il a été mousse de force chez une femme pirate.",
      "Il rêve de devenir amiral.",
      "À Marineford, il s'est interposé pour arrêter la guerre.",
      "On le surnomme le héros de Rocky Port.",
      "Le tout premier ami de Luffy en mer, aux cheveux roses."] },
    { n: "Nefertari Vivi", g: "f", pool: "royal", e: "🦆", nob: "PRINCESSE — PAS DE PRIME", ep: "La Princesse du désert", c: [
      "Elle se déplace à dos de canard géant.",
      "Elle a infiltré une organisation criminelle sous un nom de code.",
      "Elle a voyagé avec le Chapeau de paille sans rejoindre l'équipage.",
      "L'équipage lui a fait ses adieux, bras levés, marqués d'une croix.",
      "Princesse du royaume d'Alabasta."] },
    { n: "Enel", g: "m", pool: "villain", e: "⚡", nob: "AUCUNE PRIME CONNUE", ep: "Le Dieu de Skypiea", c: [
      "Il a régné sur une île céleste.",
      "Grâce au Mantra, il entend tout ce qui se dit sur son île.",
      "Il a construit une arche volante pour partir vers la Lune.",
      "Luffy, insensible à son pouvoir, l'a vaincu.",
      "Fait d'électricité, il se fait appeler « Dieu »."] },
    { n: "Rob Lucci", g: "m", pool: "villain", e: "🐆", nob: "AGENT DU GOUVERNEMENT", ep: "Lucci", c: [
      "Il a vécu infiltré à Water Seven pendant cinq ans.",
      "Un pigeon est toujours perché sur son épaule.",
      "Il maîtrise le Rokushiki.",
      "Il se transforme en léopard.",
      "L'agent le plus dangereux du CP9."] },
    { n: "Perona", g: "f", pool: "villain", e: "👻", nob: "AUCUNE PRIME CONNUE", ep: "La Princesse fantôme", c: [
      "Elle a vécu sur un navire-île du Triangle de Florian.",
      "Elle adore tout ce qui est mignon.",
      "Elle a passé deux ans chez le meilleur épéiste du monde.",
      "Ses fantômes rendent les gens complètement déprimés.",
      "Elle ricane « Horo horo horo ! »."] }
  ];

  // Leurres supplémentaires (jamais à deviner, juste proposés).
  const EXTRA = [
    { n: "Silvers Rayleigh", g: "m", pool: "legend" }, { n: "Monkey D. Dragon", g: "m", pool: "revo" },
    { n: "Sengoku", g: "m", pool: "marine" }, { n: "Fujitora", g: "m", pool: "marine" },
    { n: "Bartholomew Kuma", g: "m", pool: "corsaire" }, { n: "Killer", g: "m", pool: "supernova" },
    { n: "Basil Hawkins", g: "m", pool: "supernova" }, { n: "X Drake", g: "m", pool: "supernova" },
    { n: "Capone Bege", g: "m", pool: "supernova" }, { n: "Spandam", g: "m", pool: "villain" },
    { n: "Kaku", g: "m", pool: "villain" }, { n: "Caesar Clown", g: "m", pool: "villain" },
    { n: "Wapol", g: "m", pool: "east" }, { n: "Bellamy", g: "m", pool: "villain" },
    { n: "Cavendish", g: "m", pool: "supernova" }, { n: "Charlotte Cracker", g: "m", pool: "bigmom" },
    { n: "Charlotte Oven", g: "m", pool: "bigmom" }, { n: "Charlotte Perospero", g: "m", pool: "bigmom" },
    { n: "Vista", g: "m", pool: "whitebeard" }, { n: "Joz", g: "m", pool: "whitebeard" },
    { n: "Mr. 1", g: "m", pool: "baroque" }, { n: "Mr. 3", g: "m", pool: "baroque" },
    { n: "Tashigi", g: "f", pool: "marine" }, { n: "Hina", g: "f", pool: "marine" },
    { n: "Shirahoshi", g: "f", pool: "royal" }, { n: "Carrot", g: "f", pool: "royal" },
    { n: "Alvida", g: "f", pool: "east" }, { n: "Kalifa", g: "f", pool: "villain" },
    { n: "Charlotte Smoothie", g: "f", pool: "bigmom" }, { n: "Kaya", g: "f", pool: "east" },
    { n: "Miss Doublefinger", g: "f", pool: "baroque" }, { n: "Boa Sandersonia", g: "f", pool: "corsaire" }
  ];

  const ROUNDS = 8;
  const POINTS = [500, 400, 300, 200, 100];
  const fmt = n => n.toLocaleString("fr-FR").replace(/ | /g, " ");
  const esc = s => String(s).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));

  function pickDecoys(target, shuffle) {
    const all = ROSTER.concat(EXTRA).filter(p => p.n !== target.n && p.g === target.g);
    const same = shuffle(all.filter(p => p.pool === target.pool));
    const other = shuffle(all.filter(p => p.pool !== target.pool));
    // 3 du même univers au maximum, le reste ailleurs : plausible sans être injouable
    const out = same.slice(0, 3);
    for (const p of other.concat(same.slice(3))) { if (out.length >= 5) break; if (!out.includes(p)) out.push(p); }
    return out.map(p => p.n);
  }

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "wanted",
    order: 2,
    icon: "📜",
    color: "#d9a85b",
    small: "QUI EST-CE ? • 5 INDICES",
    title: "AVIS DE RECHERCHE",
    tagline: "Démasque le suspect avant la fin des indices\u00a0!",
    objective: "Un indice à la fois : trouve le suspect parmi 6 noms. Moins d'indices = plus de Berrys. Une erreur et il s'échappe !",

    start(ctx) {
      const root = ctx.root;
      const rm = !!ctx.reducedMotion;
      const deck = ctx.shuffle(ROSTER.slice()).slice(0, ROUNDS);
      let round = 0, score = 0, caught = 0, streak = 0, bestStreak = 0, cluesUsed = 0;
      let cur = null, shown = 0, locked = false, counter = null;

      root.classList.toggle("wanted-rm", rm);
      root.innerHTML = `
        <div class="wanted-wrap">
          <article class="wanted-poster" aria-live="polite">
            <div class="wanted-pin" aria-hidden="true"></div>
            <h3 class="wanted-title">WANTED</h3>
            <div class="wanted-photo">
              <div class="wanted-fog" aria-hidden="true"></div>
              <span class="wanted-face" aria-hidden="true"></span>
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
              <b>INDICES</b>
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
        poster.classList.remove("wanted-drop"); void poster.offsetWidth; if (!rm) poster.classList.add("wanted-drop");
        face.textContent = cur.e;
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
        if (!cur.b) { amount.textContent = cur.nob || "AUCUNE PRIME"; return; }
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
