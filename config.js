/* Configuration propre à Grand Line Quiz (One Piece).
   Le moteur app.js est commun aux deux applications : tout ce qui diffère est ici. */
window.QUIZ_CONFIG={
  app:"one-piece",
  // Clé historique : ne pas changer, sinon les joueurs perdent XP, rangs et classements.
  storageKey:"onePieceQuizStats",
  modes:{
    classic:{name:"La Route de Grand Line"},
    memory:{name:"Memory du Sunny"}
  },
  ranks:[
    {xp:0,name:"Mousse"},{xp:1500,name:"Matelot"},{xp:5000,name:"Pirate d’East Blue"},
    {xp:12000,name:"Supernova"},{xp:25000,name:"Capitaine pirate"},{xp:45000,name:"Corsaire redouté"},
    {xp:75000,name:"Commandant d’Empereur"},{xp:120000,name:"Empereur des mers"},{xp:180000,name:"Seigneur des pirates"},{xp:260000,name:"Roi des Pirates"}
  ],
  // Portraits locaux affichés après une réponse (clé = réponse exacte). Aucun pour One Piece.
  portraits:{},
  // Image de repli de la révélation après réponse.
  fallbackImage:"assets/jolly-roger.svg",
  labels:{
    hero:"{count} questions écrites à la main sur les personnages, arcs, îles, équipages et mystères de One Piece — plus quatre mini-jeux de pirate.",
    maxRank:"Rang maximal atteint — tu es le Roi des Pirates !",
    leaderboardButton:"CLASSEMENT GRAND LINE",
    leaderboardTitle:"Route de Grand Line — Top 10",
    placementTitle:"CLASSEMENT ROUTE DE GRAND LINE",
    memoryHead:"Memory du Sunny",
    notEnough:"{mode} exige {count} questions. Sélectionne davantage de catégories ou une autre difficulté.",
    arcadeErrorTitle:"Oups, ce jeu a pris l’eau !",
    doubleBonus:"Haki royal",
    powerups:{fifty:"👁️ Haki de l’observation",skip:"🌊 Coup de vent",double:"🔥 Haki royal"}
  },
  results:{
    // [précision minimale en %, titre] du meilleur au moins bon.
    tiers:[[90,"Roi des Pirates !"],[70,"Prime légendaire !"],[45,"Belle traversée !"],[0,"Reprends la mer !"]]
  }
};
