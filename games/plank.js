/* =====================================================================
   LA PLANCHE — pendu pirate (Grand Line Quiz)
   Chaque mauvaise lettre fait avancer le prisonnier d'un pas sur la
   planche. 6 erreurs = plouf chez les Rois des mers.
   ===================================================================== */
(function () {
  "use strict";

  const MAX_ERRORS = 6;
  const WORDS_PER_GAME = 5;
  const STEP = 34; // pas du prisonnier sur la planche (unités SVG)

  const CAT_ICON = {
    "Personnage": "👤", "Lieu": "🗺️", "Fruit du Démon": "🍈", "Attaque": "💥",
    "Navire": "⛵", "Objet": "🧭", "Organisation": "🏴", "Marine": "⚓", "Pouvoir": "✨", "Titre": "👑", "Créature": "🐉"
  };

  // [catégorie, mot ou expression (VF), indice]
  const WORDS = [
    // ---- Personnages
    ["Personnage", "Monkey D. Luffy", "Capitaine au chapeau de paille qui rêve de devenir le Roi des pirates."],
    ["Personnage", "Roronoa Zoro", "Bretteur aux trois sabres, perdu en permanence."],
    ["Personnage", "Usopp", "Tireur d'élite et menteur de génie."],
    ["Personnage", "Sanji", "Cuisinier qui ne se bat qu'avec les jambes."],
    ["Personnage", "Tony Tony Chopper", "Renne médecin qui a mangé le fruit de l'Humain."],
    ["Personnage", "Nico Robin", "Archéologue capable de lire les Ponéglyphes."],
    ["Personnage", "Franky", "Charpentier cyborg qui a construit le Thousand Sunny."],
    ["Personnage", "Brook", "Musicien squelette revenu à la vie grâce à son fruit."],
    ["Personnage", "Jinbe", "Homme-poisson devenu timonier de l'équipage."],
    ["Personnage", "Portgas D. Ace", "Frère de Luffy, commandant de la 2e flotte de Barbe Blanche."],
    ["Personnage", "Sabo", "Frère de Luffy, chef d'état-major de l'Armée révolutionnaire."],
    ["Personnage", "Trafalgar Law", "Chirurgien de la mort, capitaine des Pirates du Heart."],
    ["Personnage", "Boa Hancock", "Impératrice d'Amazon Lily, folle amoureuse de Luffy."],
    ["Personnage", "Dracule Mihawk", "Le plus grand sabreur du monde, surnommé Œil de Faucon."],
    ["Personnage", "Crocodile", "Ancien Grand Corsaire, patron secret de Baroque Works."],
    ["Personnage", "Don Quichotte Doflamingo", "Grand Corsaire qui tirait les ficelles de Dressrosa."],
    ["Personnage", "Gol D. Roger", "Le premier Roi des pirates, exécuté à Logue Town."],
    ["Personnage", "Silvers Rayleigh", "Ancien second de Roger, installé à Sabaody."],
    ["Personnage", "Monkey D. Garp", "Vice-amiral, héros de la Marine et grand-père de Luffy."],
    ["Personnage", "Smoker", "Marine qui fume deux cigares à la fois."],
    ["Personnage", "Nefertari Vivi", "Princesse d'Alabasta, infiltrée dans Baroque Works."],
    ["Personnage", "Baggy", "Clown pirate dont le corps se sépare en morceaux."],
    ["Personnage", "Eustass Kid", "Capitaine pirate qui contrôle le magnétisme."],
    ["Personnage", "Yamato", "Enfant de Kaido qui rêve d'être Kozuki Oden."],
    ["Personnage", "Kozuki Oden", "Samouraï légendaire de Wano, ancien de l'équipage de Roger."],
    ["Personnage", "Shanks", "Empereur aux cheveux rouges qui a confié son chapeau à Luffy."],
    ["Personnage", "Barbe Blanche", "L'homme le plus fort du monde, maître des séismes."],
    ["Personnage", "Barbe Noire", "Pirate qui possède à la fois deux fruits du démon."],
    ["Personnage", "Kaido", "Empereur surnommé la créature la plus forte du monde."],
    ["Personnage", "Big Mom", "Empereur, reine de Totland et mère de 85 enfants."],
    ["Personnage", "Charlotte Katakuri", "Fils de Big Mom qui voit l'avenir grâce au Haki."],
    ["Personnage", "Rob Lucci", "Agent le plus redoutable du CP9, homme-léopard."],
    ["Personnage", "Arlong", "Homme-poisson qui tyrannisait le village de Nami."],
    ["Personnage", "Ener", "Dieu autoproclamé de Skypiea, maître de la foudre."],
    ["Personnage", "Bartholomew Kuma", "Grand Corsaire qui a envoyé chaque membre de l'équipage aux quatre coins du monde."],
    ["Personnage", "Gecko Moria", "Grand Corsaire voleur d'ombres, maître de Thriller Bark."],
    ["Personnage", "Shirahoshi", "Princesse sirène géante de l'île des Hommes-Poissons."],
    ["Personnage", "Marco", "Commandant de la 1re flotte de Barbe Blanche, aux flammes de phénix."],
    ["Personnage", "Monkey D. Dragon", "Chef de l'Armée révolutionnaire et père de Luffy."],
    ["Personnage", "Vegapunk", "Le plus grand scientifique du monde."],
    ["Personnage", "Kin'emon", "Samouraï de Wano qui peut changer les vêtements de n'importe qui."],
    ["Personnage", "Perona", "Princesse fantôme dont les spectres rendent dépressif."],
    ["Personnage", "Akainu", "Amiral au poing de magma, devenu amiral en chef."],
    ["Personnage", "Kizaru", "Amiral qui se déplace à la vitesse de la lumière."],
    ["Personnage", "Aokiji", "Ancien amiral qui gèle tout ce qu'il touche."],
    // ---- Lieux
    ["Lieu", "Grand Line", "La route maritime la plus dangereuse du monde."],
    ["Lieu", "East Blue", "La mer natale de Luffy, Zoro, Nami, Usopp et Sanji."],
    ["Lieu", "Alabasta", "Royaume du désert menacé par Crocodile."],
    ["Lieu", "Skypiea", "Île céleste au-dessus des nuages."],
    ["Lieu", "Water Seven", "Cité des charpentiers bâtie sur l'eau."],
    ["Lieu", "Enies Lobby", "Île judiciaire du Gouvernement mondial où Robin est emmenée."],
    ["Lieu", "Thriller Bark", "Gigantesque navire-île hanté de Gecko Moria."],
    ["Lieu", "Sabaody", "Archipel de mangroves géantes au pied de la Red Line."],
    ["Lieu", "Impel Down", "La grande prison sous-marine du Gouvernement mondial."],
    ["Lieu", "Marineford", "Quartier général de la Marine, théâtre de la Guerre au sommet."],
    ["Lieu", "Île des Hommes-Poissons", "Royaume situé à 10 000 mètres sous la mer."],
    ["Lieu", "Punk Hazard", "Île moitié brûlante, moitié gelée."],
    ["Lieu", "Dressrosa", "Royaume de l'amour, de la passion et des jouets."],
    ["Lieu", "Whole Cake Island", "Île principale de Totland, le territoire de Big Mom."],
    ["Lieu", "Wano", "Pays fermé des samouraïs."],
    ["Lieu", "Onigashima", "L'île-forteresse de Kaido."],
    ["Lieu", "Egghead", "Île du futur où se trouve le laboratoire de Vegapunk."],
    ["Lieu", "Little Garden", "Île préhistorique où deux géants s'affrontent depuis cent ans."],
    ["Lieu", "Amazon Lily", "Île réservée aux guerrières Kuja."],
    ["Lieu", "Logue Town", "Ville où Gol D. Roger est né et a été exécuté."],
    ["Lieu", "Reverse Mountain", "Montagne que les navires remontent pour entrer sur Grand Line."],
    ["Lieu", "Red Line", "Continent qui fait le tour de la planète."],
    ["Lieu", "Marie-Joie", "Ville sainte des Dragons célestes, au sommet de la Red Line."],
    ["Lieu", "Zou", "Île sur le dos d'un éléphant géant, patrie des Minks."],
    ["Lieu", "Calm Belt", "Mer sans vent ni courant infestée de Rois des mers."],
    // ---- Fruits du Démon
    ["Fruit du Démon", "Gomu Gomu no Mi", "Rend le corps élastique comme du caoutchouc."],
    ["Fruit du Démon", "Mera Mera no Mi", "Le fruit du feu d'Ace, repris plus tard par Sabo."],
    ["Fruit du Démon", "Hie Hie no Mi", "Le fruit de la glace d'Aokiji."],
    ["Fruit du Démon", "Pika Pika no Mi", "Le fruit de la lumière de Kizaru."],
    ["Fruit du Démon", "Magu Magu no Mi", "Le fruit du magma d'Akainu."],
    ["Fruit du Démon", "Gura Gura no Mi", "Le fruit du séisme de Barbe Blanche."],
    ["Fruit du Démon", "Yami Yami no Mi", "Le fruit des ténèbres de Barbe Noire."],
    ["Fruit du Démon", "Ope Ope no Mi", "Le fruit de Law, qui crée une « Room » opératoire."],
    ["Fruit du Démon", "Hana Hana no Mi", "Fait éclore des bras n'importe où : c'est celui de Robin."],
    ["Fruit du Démon", "Suna Suna no Mi", "Le fruit du sable de Crocodile."],
    ["Fruit du Démon", "Bara Bara no Mi", "Permet de se découper en morceaux : c'est celui de Baggy."],
    ["Fruit du Démon", "Ito Ito no Mi", "Le fruit des fils de Doflamingo."],
    ["Fruit du Démon", "Goro Goro no Mi", "Le fruit de la foudre d'Ener."],
    ["Fruit du Démon", "Yomi Yomi no Mi", "Le fruit de la résurrection de Brook."],
    ["Fruit du Démon", "Mero Mero no Mi", "Pétrifie ceux qui succombent au charme d'Hancock."],
    ["Fruit du Démon", "Hito Hito no Mi", "Le fruit de l'Humain mangé par un renne."],
    // ---- Attaques et techniques
    ["Attaque", "Gear Second", "Luffy accélère son sang pour décupler sa vitesse."],
    ["Attaque", "Gear Fourth", "Luffy gonfle ses muscles et les recouvre de Haki."],
    ["Attaque", "Gomu Gomu no Pistol", "Le tout premier coup de poing élastique de Luffy."],
    ["Attaque", "Gomu Gomu no Bazooka", "Double poussée des deux paumes de Luffy."],
    ["Attaque", "Gomu Gomu no Gatling", "Rafale de coups de poing élastiques."],
    ["Attaque", "Diable Jambe", "Sanji enflamme sa jambe en tournant sur lui-même."],
    ["Attaque", "Rokushiki", "Les six techniques de combat surhumaines du CP9."],
    ["Attaque", "Rankyaku", "Coup de pied qui projette une lame d'air tranchante."],
    ["Pouvoir", "Haki des Rois", "Pouvoir rare qui fait s'évanouir les esprits faibles."],
    ["Attaque", "Coup de Burst", "Propulsion d'urgence qui fait voler le Thousand Sunny."],
    ["Attaque", "Gaon Cannon", "Le canon le plus puissant du Thousand Sunny."],
    // ---- Navires
    ["Navire", "Vogue Merry", "Premier navire de l'équipage, offert par Kaya."],
    ["Navire", "Thousand Sunny", "Navire construit par Franky en bois d'Adam."],
    ["Navire", "Moby Dick", "Navire en forme de baleine de Barbe Blanche."],
    ["Navire", "Oro Jackson", "Navire de Gol D. Roger."],
    ["Navire", "Baratie", "Restaurant flottant où travaillait Sanji."],
    ["Navire", "Red Force", "Navire de Shanks."],
    ["Navire", "Polar Tang", "Sous-marin jaune des Pirates du Heart."],
    // ---- Objets
    ["Objet", "Log Pose", "Boussole qui enregistre le champ magnétique des îles."],
    ["Objet", "Eternal Pose", "Indique pour toujours la direction d'une seule île."],
    ["Objet", "Den Den Mushi", "Escargot qui sert de téléphone."],
    ["Objet", "Vivre Card", "Bout de papier qui indique où se trouve son propriétaire."],
    ["Objet", "Ponéglyphe", "Stèle indestructible gravée dans une écriture ancienne."],
    ["Objet", "Granit marin", "Pierre qui prive de leurs forces les utilisateurs de fruit."],
    ["Objet", "Wado Ichimonji", "Sabre blanc de Kuina, porté par Zoro."],
    ["Objet", "Enma", "Sabre d'Oden que Zoro reçoit à Wano."],
    ["Objet", "Chapeau de paille", "Le trésor que Shanks a confié à Luffy."],
    ["Objet", "Clima-Tact", "Bâton météo de Nami, fabriqué par Usopp."],
    ["Objet", "Rumble Ball", "Pilule qui multiplie les transformations de Chopper."],
    ["Objet", "Dial", "Coquillage de Skypiea qui stocke sons, lumière ou chocs."],
    // ---- Organisations, titres, créatures
    ["Organisation", "Baroque Works", "Organisation criminelle secrète de Crocodile."],
    ["Organisation", "Armée révolutionnaire", "Organisation qui combat le Gouvernement mondial, menée par Dragon."],
    ["Marine", "Buster Call", "Bombardement massif d'une île ordonné par la Marine."],
    ["Titre", "Grand Corsaire", "Pirate autorisé par le Gouvernement mondial, comme Mihawk."],
    ["Titre", "Roi des pirates", "Le titre de celui qui trouvera le One Piece."],
    ["Titre", "Dragons célestes", "Descendants des fondateurs du Gouvernement mondial."],
    ["Créature", "Rois des mers", "Monstres marins géants qui rôdent dans la Calm Belt."]
  ];

  const AZERTY = ["AZERTYUIOP", "QSDFGHJKLM", "WXCVBN"];
  const ALPHA = ["ABCDEFGHI", "JKLMNOPQR", "STUVWXYZ"];
  const LAYOUT_KEY = "gl-plank-layout";

  const norm = (c) => c.normalize("NFD").replace(/[̀-ͯ]/g, "").toUpperCase();
  const isLetter = (c) => /^[A-Z]$/.test(norm(c));
  const esc = (s) => String(s).replace(/[&<>"']/g, (m) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[m]));
  const fmt = (n) => n.toLocaleString("fr-FR");

  /* ---------- Choix des 5 mots : catégories variées ---------- */
  function pickWords(shuffle) {
    const pool = shuffle(WORDS.slice());
    const picked = [], cats = new Set();
    for (const w of pool) {
      if (picked.length >= WORDS_PER_GAME) break;
      if (!cats.has(w[0])) { picked.push(w); cats.add(w[0]); }
    }
    for (const w of pool) {
      if (picked.length >= WORDS_PER_GAME) break;
      if (!picked.includes(w)) picked.push(w);
    }
    return picked.map(([cat, text, hint]) => ({ cat, text, hint }));
  }

  /* ---------- Scène SVG ---------- */
  function wavePath(y, amp, period, from, to) {
    let d = `M${from} ${y}`;
    for (let x = from; x < to; x += period) {
      d += ` q${period / 4} ${-amp} ${period / 2} 0 t${period / 2} 0`;
    }
    return d + ` V220 H${from} Z`;
  }

  function sceneSVG() {
    const steps = Array.from({ length: 6 }, (_, i) =>
      `<rect class="plank-mark" x="${128 + i * STEP}" y="96" width="2" height="5" rx="1"/>`).join("");
    return `
<svg class="plank-scene" viewBox="0 0 400 182" role="img" aria-label="Le prisonnier sur la planche, au-dessus de la mer">
  <defs>
    <linearGradient id="plankSky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2a1d4a"/><stop offset=".55" stop-color="#b8513a"/><stop offset="1" stop-color="#f2b632"/>
    </linearGradient>
    <linearGradient id="plankSea" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#0b8b98"/><stop offset="1" stop-color="#03202d"/>
    </linearGradient>
    <pattern id="plankStripes" width="4" height="6" patternUnits="userSpaceOnUse">
      <rect width="4" height="6" fill="#f5efe2"/><rect width="4" height="3" fill="#1f5b8f"/>
    </pattern>
  </defs>
  <rect width="400" height="210" fill="url(#plankSky)"/>
  <circle class="plank-sun" cx="300" cy="150" r="34" fill="#ffd36b" opacity=".9"/>
  <g class="plank-gulls" fill="none" stroke="#2a1d2e" stroke-width="1.6" stroke-linecap="round">
    <path d="M250 40 q5 -5 10 0 q5 -5 10 0"/><path d="M285 28 q4 -4 8 0 q4 -4 8 0"/>
  </g>
  <g class="plank-wave plank-wave-back"><path d="${wavePath(146, 5, 40, -80, 760)}" fill="#0a6f7c"/></g>

  <!-- Roi des mers : aileron puis tête -->
  <g class="plank-fin-track"><g class="plank-fin">
    <path d="M378 152 q8 -26 22 -30 q-6 14 -2 30 z" fill="#5b3f7a" stroke="#2b1a3d" stroke-width="1.5"/>
  </g></g>
  <g class="plank-king">
    <path d="M300 210 q-6 -70 46 -86 q40 -10 60 20 v66 z" fill="#6f4a92" stroke="#2b1a3d" stroke-width="2"/>
    <path d="M318 150 q30 -6 82 4 l0 10 q-40 -6 -80 0 z" fill="#3a1f52"/>
    <path d="M322 150 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8 l5 8 l5 -8" fill="#fff" stroke="#2b1a3d" stroke-width=".8"/>
    <circle cx="344" cy="134" r="6" fill="#ffd36b" stroke="#2b1a3d" stroke-width="1.5"/><circle cx="345" cy="134" r="2.4" fill="#111"/>
    <path d="M336 126 l16 -3" stroke="#2b1a3d" stroke-width="2.5" stroke-linecap="round"/>
  </g>

  <!-- Navire -->
  <g class="plank-ship">
    <rect x="56" y="6" width="4" height="92" fill="#3b2614"/>
    <path d="M28 22 q30 6 58 0 v44 q-28 8 -58 0 z" fill="#f5efe2" stroke="#b6833f" stroke-width="1.5"/>
    <path d="M30 70 q28 6 54 0" fill="none" stroke="#b6833f" stroke-width="1.2"/>
    <g class="plank-flag">
      <path d="M60 6 h34 l-4 9 l4 9 h-34 z" fill="#111"/>
      <circle cx="74" cy="13" r="4.2" fill="#f5efe2"/>
      <rect x="71.6" y="15.5" width="4.8" height="3" rx="1" fill="#f5efe2"/>
      <path d="M67 20 l14 -3 M67 17 l14 3" stroke="#f5efe2" stroke-width="1.6" stroke-linecap="round"/>
    </g>
    <path d="M-10 95 H128 L114 158 H-10 Z" fill="#5a3a22" stroke="#2e1d11" stroke-width="2"/>
    <path d="M-10 112 H124 M-10 128 H120 M-10 144 H117" stroke="#2e1d11" stroke-width="1.4" opacity=".7"/>
    <rect x="-10" y="86" width="132" height="5" rx="2" fill="#7a5232"/>
    <path d="M6 91 v4 M24 91 v4 M42 91 v4 M78 91 v4 M96 91 v4 M114 91 v4" stroke="#2e1d11" stroke-width="2"/>
    <circle cx="30" cy="120" r="5" fill="#2e1d11" stroke="#c89a55" stroke-width="1.5"/>
    <circle cx="72" cy="120" r="5" fill="#2e1d11" stroke="#c89a55" stroke-width="1.5"/>
    <!-- le capitaine qui pousse au sabre -->
    <g class="plank-captain">
      <path d="M92 86 v-16 q6 -6 12 0 v16 z" fill="#1c2c3a"/>
      <circle cx="98" cy="62" r="6.5" fill="#e2b48a"/>
      <path d="M88 58 q10 -12 20 0 q-10 -4 -20 0 z" fill="#111"/>
      <circle cx="100.5" cy="62" r="1.2" fill="#111"/>
      <path d="M103 74 l22 -10" stroke="#d7dde2" stroke-width="2.2" stroke-linecap="round"/>
      <path d="M102 75 l4 -2" stroke="#f2b632" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>

  <!-- La planche -->
  <rect x="112" y="94" width="214" height="7" rx="2" fill="#a0713f" stroke="#2e1d11" stroke-width="1.4"/>
  <path d="M160 97.5 h20 M226 97.5 h24 M282 97.5 h16" stroke="#6b4423" stroke-width="1"/>
  ${steps}

  <!-- Le prisonnier -->
  <g class="plank-pirate"><g class="plank-fall"><g class="plank-bob">
    <path d="M126 94 l1.5 -14 M134 94 l-1.5 -14" stroke="#2b3b4a" stroke-width="4" stroke-linecap="round"/>
    <rect x="121" y="61" width="18" height="21" rx="5" fill="url(#plankStripes)" stroke="#123" stroke-width="1"/>
    <rect x="120" y="70" width="20" height="3.5" rx="1.5" fill="#a0713f"/>
    <circle cx="130" cy="51" r="9.5" fill="#f3c89a" stroke="#7a4a2a" stroke-width="1"/>
    <path d="M120.5 49 q9.5 -12 19 0 z" fill="#d94736"/>
    <path d="M139 46 l5 -3 l-1 5 z" fill="#d94736"/>
    <g class="plank-eyes"><circle cx="127" cy="52" r="1.3" fill="#111"/><circle cx="133.5" cy="52" r="1.3" fill="#111"/></g>
    <path class="plank-mouth plank-mouth-ok" d="M127 56.5 q3 2.5 6 0" fill="none" stroke="#5a2a1a" stroke-width="1.3" stroke-linecap="round"/>
    <path class="plank-mouth plank-mouth-ko" d="M127 58 q3 -2.5 6 0" fill="none" stroke="#5a2a1a" stroke-width="1.3" stroke-linecap="round"/>
    <ellipse class="plank-mouth plank-mouth-ah" cx="130.2" cy="57.5" rx="2.2" ry="2.6" fill="#5a2a1a"/>
    <path class="plank-sweat" d="M141 52 q2 4 0 6 q-2 -2 0 -6 z" fill="#8fe3ff"/>
    <path class="plank-sweat plank-sweat2" d="M119 54 q2 4 0 6 q-2 -2 0 -6 z" fill="#8fe3ff"/>
  </g></g></g>

  <!-- Éclaboussures -->
  <g class="plank-splash" fill="#dff6ff">
    <path d="M330 150 q-8 -18 -2 -30 q2 16 8 30 z"/><path d="M346 150 q0 -26 6 -36 q0 22 2 36 z"/>
    <path d="M360 150 q8 -16 14 -22 q-6 14 -8 22 z"/><circle cx="338" cy="112" r="2.5"/><circle cx="366" cy="118" r="2"/>
  </g>
  <g class="plank-wave plank-wave-front"><path d="${wavePath(152, 6, 50, -100, 640)}" fill="url(#plankSea)"/></g>
  <text class="plank-bubble" x="130" y="30" text-anchor="middle">SAUVÉ !</text>
</svg>`;
  }

  /* ---------- Jeu ---------- */
  const game = {
    id: "plank",
    order: 3,
    icon: "🏴‍☠️",
    color: "#d94736",
    small: "PENDU PIRATE • MOTS",
    title: "LA PLANCHE",
    tagline: "Une lettre fausse, un pas de plus vers les Rois des mers\u00a0!",
    objective: "Trouve le mot lettre par lettre : 6 fausses lettres et le prisonnier finit à la mer.",
    start(ctx) {
      const root = ctx.root;
      let layout = "azerty";
      try { if (localStorage.getItem(LAYOUT_KEY) === "alpha") layout = "alpha"; } catch (e) { /* stockage indisponible */ }

      const words = pickWords(ctx.shuffle);
      const st = { idx: 0, score: 0, saved: 0, perfect: 0, wrongTotal: 0, hints: 0 };
      let cur = null; // {word, guessed:Set, errors, hintUsed, done, letters:Set}

      root.innerHTML = `
<div class="plank-wrap${ctx.reducedMotion ? " plank-calm" : ""}">
  <div class="plank-top">
    <span class="plank-cat"></span>
    <span class="plank-steps" aria-label="Pas restants"></span>
  </div>
  <div class="plank-stage">${sceneSVG()}<div class="plank-toast" aria-live="polite"></div></div>
  <div class="plank-word" aria-live="polite"></div>
  <div class="plank-tools">
    <button type="button" class="plank-hint-btn">🔭 Longue-vue <small>(indice : +1 pas)</small></button>
    <button type="button" class="plank-layout-btn" title="Changer la disposition du clavier"></button>
  </div>
  <p class="plank-hint" hidden></p>
  <div class="plank-keys"></div>
  <div class="plank-banner" hidden></div>
</div>`;

      const $ = (s) => root.querySelector(s);
      const svg = $(".plank-scene"), wordEl = $(".plank-word"), keysEl = $(".plank-keys"),
        catEl = $(".plank-cat"), stepsEl = $(".plank-steps"), hintBtn = $(".plank-hint-btn"),
        hintEl = $(".plank-hint"), banner = $(".plank-banner"), layoutBtn = $(".plank-layout-btn"),
        toast = $(".plank-toast"), bubble = svg.querySelector(".plank-bubble");

      function hud() {
        ctx.hud({
          label: `MOT ${Math.min(st.idx + 1, WORDS_PER_GAME)}/${WORDS_PER_GAME}`,
          score: `${fmt(st.score)} POINT${st.score > 1 ? "S" : ""}`,
          timer: cur ? `${MAX_ERRORS - cur.errors} PAS` : "∞",
          progress: (st.idx + (cur && cur.done ? 1 : 0)) / WORDS_PER_GAME
        });
      }

      function renderSteps() {
        const left = MAX_ERRORS - cur.errors;
        stepsEl.innerHTML = Array.from({ length: MAX_ERRORS }, (_, i) =>
          `<i class="${i < left ? "is-left" : "is-used"}">${i < left ? "👣" : "💀"}</i>`).join("");
        stepsEl.setAttribute("aria-label", `${left} pas avant le plouf`);
      }

      function renderKeys() {
        const rows = layout === "azerty" ? AZERTY : ALPHA;
        keysEl.innerHTML = rows.map((r) => `<div class="plank-row">${[...r].map((L) => {
          let cls = "plank-key";
          if (cur && cur.guessed.has(L)) cls += cur.letters.has(L) ? " is-hit" : " is-miss";
          const dis = cur && (cur.done || cur.guessed.has(L));
          return `<button type="button" class="${cls}" data-k="${L}"${dis ? " disabled" : ""} aria-label="Lettre ${L}">${L}</button>`;
        }).join("")}</div>`).join("");
        layoutBtn.textContent = layout === "azerty" ? "⌨️ AZERTY" : "🔤 A-Z";
      }

      function renderWord() {
        wordEl.innerHTML = cur.word.text.split(" ").map((w) => `<span class="plank-w">${[...w].map((c) => {
          if (!isLetter(c)) return `<span class="plank-tile is-fixed">${esc(c.toUpperCase())}</span>`;
          return `<span class="plank-tile" data-l="${norm(c)}"><b>${esc(c.toUpperCase())}</b></span>`;
        }).join("")}</span>`).join("");
        const longest = Math.max(...cur.word.text.split(" ").map((w) => w.length));
        wordEl.classList.toggle("is-long", longest > 12);
      }

      function setScene() {
        svg.style.setProperty("--step", Math.min(cur.errors, MAX_ERRORS - 1));
        svg.style.setProperty("--fin", cur.errors);
        svg.dataset.fear = cur.errors >= 4 ? "2" : cur.errors >= 2 ? "1" : "0";
      }

      function showToast(text, kind) {
        toast.textContent = text;
        toast.className = "plank-toast is-on " + kind;
        ctx.setTimeout(() => { toast.className = "plank-toast"; }, 900);
      }

      function startWord() {
        const word = words[st.idx];
        cur = { word, guessed: new Set(), errors: 0, hintUsed: false, done: false, letters: new Set() };
        for (const c of word.text) if (isLetter(c)) cur.letters.add(norm(c));
        svg.classList.remove("is-fallen", "is-saved", "is-walking");
        svg.classList.add("is-reset");
        setScene();
        // force le retour instantané du prisonnier
        void svg.getBoundingClientRect();
        svg.classList.remove("is-reset");
        catEl.innerHTML = `<span>${CAT_ICON[word.cat] || "❓"}</span> ${esc(word.cat)}`;
        hintEl.hidden = true; hintEl.textContent = "";
        hintBtn.disabled = false;
        banner.hidden = true; banner.innerHTML = "";
        keysEl.hidden = false;
        renderWord(); renderKeys(); renderSteps(); hud();
      }

      function guess(L) {
        if (!cur || cur.done || cur.guessed.has(L)) return;
        cur.guessed.add(L);
        if (cur.letters.has(L)) {
          let n = 0;
          wordEl.querySelectorAll(`.plank-tile[data-l="${L}"]`).forEach((t) => {
            t.style.animationDelay = (ctx.reducedMotion ? 0 : n * 90) + "ms";
            t.classList.add("is-shown"); n++;
          });
          ctx.beep(true);
          if (n > 1) showToast(`${n} × ${L} !`, "ok");
          if ([...cur.letters].every((x) => cur.guessed.has(x))) win();
        } else {
          cur.errors++; st.wrongTotal++;
          ctx.beep(false);
          stepForward();
          if (cur.errors >= MAX_ERRORS) lose();
          else showToast(`Pas de ${L} ! Un pas de plus…`, "ko");
        }
        renderKeys(); renderSteps(); hud();
      }

      function stepForward() {
        setScene();
        if (!ctx.reducedMotion) {
          svg.classList.remove("is-walking"); void svg.getBoundingClientRect(); svg.classList.add("is-walking");
        }
        hintBtn.disabled = cur.hintUsed || cur.errors >= MAX_ERRORS - 1;
      }

      function useHint() {
        if (!cur || cur.done || cur.hintUsed || cur.errors >= MAX_ERRORS - 1) return;
        cur.hintUsed = true; st.hints++;
        cur.errors++;
        hintEl.textContent = "🔭 " + cur.word.hint;
        hintEl.hidden = false;
        hintBtn.disabled = true;
        stepForward();
        renderSteps(); hud();
      }

      function win() {
        cur.done = true;
        const left = MAX_ERRORS - cur.errors;
        const pts = 100 + left * 60 + (cur.errors === 0 ? 100 : 0);
        st.score += pts; st.saved++;
        if (cur.errors === 0) st.perfect++;
        ctx.recordAnswer(true);
        svg.classList.add("is-saved");
        bubble.textContent = cur.errors === 0 ? "SANS FAUTE !" : "SAUVÉ !";
        hintBtn.disabled = true;
        ctx.setTimeout(() => showBanner(true, pts), ctx.reducedMotion ? 200 : 900);
      }

      function lose() {
        cur.done = true;
        ctx.recordAnswer(false);
        svg.classList.add("is-fallen");
        hintBtn.disabled = true;
        wordEl.querySelectorAll(".plank-tile:not(.is-fixed):not(.is-shown)").forEach((t, i) => {
          t.style.animationDelay = (ctx.reducedMotion ? 0 : 900 + i * 60) + "ms";
          t.classList.add("is-shown", "is-missed");
        });
        showToast("PLOUF !", "ko big");
        ctx.setTimeout(() => showBanner(false, 0), ctx.reducedMotion ? 300 : 2200);
      }

      function showBanner(ok, pts) {
        const last = st.idx >= WORDS_PER_GAME - 1;
        const line = ok
          ? (cur.errors === 0 ? "Sans une seule fausse lettre, chapeau !" : `Sauvé avec ${MAX_ERRORS - cur.errors} pas d'avance.`)
          : "Le prisonnier sert de goûter aux Rois des mers…";
        banner.innerHTML = `
  <div class="plank-banner-in ${ok ? "is-ok" : "is-ko"}">
    <strong>${ok ? `SAUVÉ ! +${fmt(pts)}` : "PLOUF !"}</strong>
    <p class="plank-answer">${esc(cur.word.text)}</p>
    <p class="plank-explain">${CAT_ICON[cur.word.cat] || ""} ${esc(cur.word.cat)} — ${esc(cur.word.hint)}</p>
    <small>${esc(line)}</small>
    <button type="button" class="primary-btn plank-next">${last ? "Voir le bilan" : "Mot suivant"} <span>➜</span></button>
  </div>`;
        banner.hidden = false;
        keysEl.hidden = true;
        hud();
        const btn = banner.querySelector(".plank-next");
        btn.addEventListener("click", next);
        try { btn.focus({ preventScroll: true }); } catch (e) { btn.focus(); }
      }

      function next() {
        if (!cur || !cur.done || banner.hidden) return;
        st.idx++;
        if (st.idx >= WORDS_PER_GAME) return end();
        startWord();
      }

      function end() {
        cur = null;
        const s = st.saved;
        const title = s === WORDS_PER_GAME ? "Capitaine insubmersible !"
          : s >= 3 ? "Rescapés de la planche !"
          : s >= 1 ? "Repêché de justesse…"
          : "Festin pour les Rois des mers !";
        const message = s === WORDS_PER_GAME
          ? `Les ${WORDS_PER_GAME} prisonniers sont sauvés${st.perfect === WORDS_PER_GAME ? ", tous sans la moindre fausse lettre" : st.perfect ? `, dont ${st.perfect} sans aucune fausse lettre` : ""}. Les Rois des mers restent le ventre vide !`
          : s === 0
            ? "Aucun prisonnier n'a survécu à la planche. Révise ton One Piece et retente ta chance, moussaillon !"
            : `${s} prisonnier${s > 1 ? "s" : ""} sur ${WORDS_PER_GAME} sauvé${s > 1 ? "s" : ""}. Les autres ont fait plouf…`;
        ctx.finish({
          title, message, score: st.score,
          details: [
            { value: `${s}/${WORDS_PER_GAME}`, label: "SAUVÉS" },
            { value: String(st.wrongTotal), label: "FAUSSES LETTRES" },
            { value: String(st.perfect), label: "SANS FAUTE" }
          ]
        });
      }

      keysEl.addEventListener("click", (e) => {
        const b = e.target.closest(".plank-key");
        if (b && !b.disabled) guess(b.dataset.k);
      });
      hintBtn.addEventListener("click", useHint);
      layoutBtn.addEventListener("click", () => {
        layout = layout === "azerty" ? "alpha" : "azerty";
        try { localStorage.setItem(LAYOUT_KEY, layout); } catch (e) { /* ignore */ }
        renderKeys();
      });

      ctx.onKey((e) => {
        if (!root.isConnected || e.ctrlKey || e.metaKey || e.altKey) return;
        if (cur && cur.done && !banner.hidden && (e.key === "Enter" || e.key === " ")) {
          e.preventDefault(); next(); return;
        }
        if (e.key && e.key.length === 1) {
          const L = norm(e.key);
          if (/^[A-Z]$/.test(L)) { e.preventDefault(); guess(L); }
        }
      });

      startWord();
    }
  };

  game._words = WORDS; // exposé pour les tests
  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push(game);
})();
