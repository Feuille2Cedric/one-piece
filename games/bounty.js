/* =====================================================================
   CHASSEUR DE PRIMES — plus ou moins sur les primes de One Piece
   Deux avis de recherche : la prime de gauche est connue, celle de droite
   cachée. Plus haute ou plus basse ? La plus grosse prime reste en jeu.
   ===================================================================== */
(function () {
  "use strict";

  // Primes les plus récentes connues (manga). [nom VF, épithète, prime en Berrys, emoji, teinte du fond]
  // Uniquement des montants certains ; les égalités ne s'affrontent jamais.
  const WANTED = [
    ["Gol D. Roger", "Le Roi des pirates", 5564800000, "👑", 42, "2/24/Gol_D._Roger_Anime_Infobox.png"],
    ["Barbe Blanche", "L'homme le plus fort du monde", 5046000000, "🌙", 210, "b/b7/Edward_Newgate_Anime_Infobox.png"],
    ["Kaido", "Le plus fort des êtres vivants", 4611100000, "🐉", 265, "2/2d/Kaidou_Anime_Infobox.png"],
    ["Big Mom", "Charlotte Linlin", 4388000000, "🍰", 330, "d/d8/Charlotte_Linlin_Anime_Infobox.png"],
    ["Shanks", "Le Roux", 4048900000, "🍶", 0, "6/66/Shanks_Anime_Infobox.png"],
    ["Barbe Noire", "Marshall D. Teach", 3996000000, "⚫", 280, "0/0c/Marshall_D._Teach_Anime_Post_Ellipse_Infobox.png"],
    ["Dracule Mihawk", "Œil de faucon", 3590000000, "🗡️", 200, "2/2b/Mihawk_Anime_Infobox.png"],
    ["Baggy", "Le Clown", 3189000000, "🤡", 350, "0/0a/Baggy_Anime_Post_Ellipse_Infobox.png"],
    ["Monkey D. Luffy", "Chapeau de paille", 3000000000, "👒", 15, "7/7f/Monkey_D._Luffy_Anime_Post_Ellipse_Infobox.png"],
    ["Trafalgar Law", "Le Chirurgien de la mort", 3000000000, "🩺", 190, "4/47/Trafalgar_D._Water_Law_Anime_Post_Ellipse_Infobox.png"],
    ["Eustass Kid", "Capitaine des pirates de Kid", 3000000000, "🧲", 5, "0/0d/Eustass_Kid_Anime_Post_Ellipse_Infobox.png"],
    ["Crocodile", "Ancien Grand Corsaire", 1965000000, "🐊", 100, "f/fd/Crocodile_Anime_Infobox.png"],
    ["Boa Hancock", "L'Impératrice pirate", 1659000000, "🐍", 320, "2/27/Boa_Hancock_Anime_Post_Ellipse_Infobox.png"],
    ["King", "All-Star de Kaido", 1390000000, "🦅", 20, "c/c0/Alber_Anime_Infobox.png"],
    ["Marco", "Le Phénix", 1374000000, "💙", 220, "7/7a/Polo_Marco_Anime_Post_Ellipse_Infobox.png"],
    ["Queen", "All-Star de Kaido", 1320000000, "🦕", 120, "5/52/Queen_Anime_Infobox.png"],
    ["Roronoa Zoro", "Le Chasseur de pirates", 1111000000, "⚔️", 140, "2/22/Roronoa_Zoro_Anime_Post_Ellipse_Infobox.png"],
    ["Jinbe", "Timonier du Chapeau de paille", 1100000000, "🌊", 205, "8/81/Jinbe_Anime_Infobox.png"],
    ["Charlotte Katakuri", "Fils de Big Mom", 1057000000, "🍩", 340, "2/2e/Charlotte_Katakuri_Anime_Infobox.png"],
    ["Sanji", "La Jambe noire", 1032000000, "🍳", 50, "3/35/Sanji_Anime_Post_Ellipse_Infobox.png"],
    ["Jack", "All-Star de Kaido", 1000000000, "🦣", 30, "3/3f/Jack_Anime_Infobox.png"],
    ["Charlotte Smoothie", "Fille de Big Mom", 932000000, "🥤", 300, "c/c5/Charlotte_Smoothie_Anime_Infobox.png"],
    ["Nico Robin", "L'Enfant démon", 930000000, "🌸", 290, "4/4d/Nico_Robin_Anime_Post_Ellipse_Infobox.png"],
    ["Charlotte Cracker", "Fils de Big Mom", 860000000, "🍪", 35, "6/64/Charlotte_Cracker_Anime_Infobox.png"],
    ["Charlotte Perospero", "Fils aîné de Big Mom", 700000000, "🍭", 330, "7/7e/Charlotte_Perospero_Anime_Infobox.png"],
    ["Sabo", "Chef d'état-major révolutionnaire", 602000000, "🎩", 220, "c/c2/Sabo_Anime_Infobox.png"],
    ["Portgas D. Ace", "Poing ardent", 550000000, "🔥", 10, "4/4f/Portgas_D._Ace_Anime_Infobox.png"],
    ["Who's Who", "Tobi Roppo de Kaido", 546000000, "🐯", 40, "9/94/Who%27s-Who_Anime_Infobox.png"],
    ["Usopp", "Dieu Usopp", 500000000, "🎯", 90, "4/47/Usopp_Anime_Post_Ellipse_Infobox.png"],
    ["Edward Weevil", "Fils autoproclamé de Barbe Blanche", 480000000, "🧔", 25, "b/be/Edward_Weevil_Anime_Infobox.png"],
    ["Black Maria", "Tobi Roppo de Kaido", 480000000, "🕷️", 300, "e/e2/Black_Maria_Anime_Infobox.png"],
    ["Sasaki", "Tobi Roppo de Kaido", 472000000, "🦏", 160, "d/d7/Sasaki_Anime_Infobox.png"],
    ["Ulti", "Tobi Roppo de Kaido", 400000000, "💥", 350, "d/dc/Ulti_Anime_Infobox.png"],
    ["Franky", "Cyborg", 394000000, "🤖", 200, "f/fe/Franky_Anime_Post_Ellipse_Infobox.png"],
    ["Brook", "Soul King", 383000000, "🎻", 260, "c/cd/Brook_Anime_Post_Ellipse_Infobox.png"],
    ["Pedro", "Capitaine des Gardiens", 382000000, "🐆", 45, "c/c8/Pedro_Anime_Infobox.png"],
    ["Nami", "La Chatte voleuse", 366000000, "🍊", 25, "2/27/Nami_Anime_Post_Ellipse_Infobox.png"],
    ["Scratchmen Apoo", "Supernova", 350000000, "🎵", 170, "a/a6/Scratchmen_Apoo_Anime_Post_Ellipse_Infobox.png"],
    ["Capone Bege", "Le Gangster", 350000000, "🏰", 0, "8/8a/Capone_Bege_Anime_Post_Ellipse_Infobox.png"],
    ["Don Quichotte Doflamingo", "Le Démon céleste", 340000000, "🦩", 330, "3/3b/Don_Quichotte_Doflamingo_Anime_Post_Ellipse_Infobox.png"],
    ["Cavendish", "Le Cheval blanc", 330000000, "🌹", 350, "a/a1/Cavendish_Anime_Infobox.png"],
    ["Pekoms", "Minks de Big Mom", 330000000, "🐢", 120, "1/15/Pekoms_Anime_Infobox.png"],
    ["Gecko Moria", "Ancien Grand Corsaire", 320000000, "🦇", 270, "7/7d/Gecko_Moria_Anime_Post_Ellipse_Infobox.png"],
    ["Basil Hawkins", "Le Magicien", 320000000, "🃏", 240, "7/76/Basil_Hawkins_Anime_Post_Ellipse_Infobox.png"],
    ["Jewelry Bonney", "La Gloutonne", 320000000, "🍕", 330, "5/5e/Jewelry_Bonney_Anime_Post_Ellipse_Infobox.png"],
    ["Bartholomew Kuma", "Le Tyran", 296000000, "🐾", 215, "f/ff/Bartholomew_Kuma_Anime_Post_Ellipse_Infobox.png"],
    ["Page One", "Tobi Roppo de Kaido", 290000000, "🦴", 30, "4/46/Page_One_Anime_Infobox.png"],
    ["X Drake", "Le Pavillon rouge", 222000000, "🦖", 5, "c/c6/X_Drake_Anime_Post_Ellipse_Infobox.png"],
    ["Caribou", "Capitaine des pirates Caribou", 210000000, "💧", 150, "7/76/Caribou_Anime_Infobox.png"],
    ["Killer", "Le Massacreur", 200000000, "🎭", 210, "b/be/Killer_Anime_Post_Ellipse_Infobox.png"],
    ["Bartolomeo", "Le Cannibale", 200000000, "🚧", 110, "e/eb/Bartolomeo_Anime_Infobox.png"],
    ["Bellamy", "La Hyène", 195000000, "🌀", 50, "a/ae/Bellamy_Anime_Post_Ellipse_Infobox.png"],
    ["Urouge", "Le Moine fou", 108000000, "☁️", 200, "a/ad/Urouge_Anime_Post_Ellipse_Infobox.png"],
    ["Mr. 1", "Daz Bonez", 75000000, "🔩", 210, "e/e9/Daz_Bonez_Anime_Infobox.png"],
    ["Mr. 2 Bon Clay", "Agent de Baroque Works", 32000000, "🩰", 320, "0/0e/Bentham_Anime_Infobox.png"],
    ["Foxy", "Le Renard argenté", 24000000, "🦊", 30, "2/24/Foxy_Anime_Post_Ellipse_Infobox.png"],
    ["Mr. 3", "Galdino", 24000000, "🕯️", 50, "1/11/Galdino_Anime_Post_Ellipse_Infobox.png"],
    ["Arlong", "Arlong le Scie", 20000000, "🦈", 195, "0/01/Arlong_Anime_Infobox.png"],
    ["Don Krieg", "Amiral de la flotte pirate", 17000000, "🛡️", 40, "a/a8/Krieg_Anime_Post_Ellipse_Infobox.png"],
    ["Kuro", "Kuro aux mille plans", 16000000, "🐈", 260, "7/7e/Kuro_Anime_Infobox.png"],
    ["Alvida", "Alvida à la massue de fer", 5000000, "💄", 340, "1/15/Alvida_Anime_Post_Ellipse_Infobox.png"],
    ["Tony Tony Chopper", "Fan de barbe à papa", 1000, "🦌", 15, "7/77/Tony_Tony_Chopper_Anime_Post_Ellipse_Infobox.png"]
  ].map(([name, title, bounty, emoji, hue, img], i) => ({ i, name, title, bounty, emoji, hue, img }));

  // Portraits anime : lien direct vers le wiki fan français (rien n'est stocké dans le dépôt).
  // Politique demandée : « no-referrer ». NB : en test (Edge), le CDN a répondu 403 aux 62 portraits
  // sans Referer, et 200 aux 62 avec « origin » (seule l'origine du site est envoyée). Pour basculer,
  // changer cette constante. Si une image ne charge pas, l'emoji du personnage reste affiché.
  const IMG_POLICY = window.BOUNTY_IMG_POLICY || "origin";
  const imgUrl = p => `https://static.wikia.nocookie.net/onepiece/images/${p.img}/revision/latest/scale-to-width-down/400?path-prefix=fr`;
  const imgCache = new Map(); // i -> HTMLImageElement préchargée
  function preload(p) {
    if (!p || !p.img || imgCache.has(p.i)) return;
    const im = new Image();
    im.referrerPolicy = IMG_POLICY;
    im.decoding = "async";
    im.src = imgUrl(p);
    imgCache.set(p.i, im);
  }

  const DUELS = 20, LIVES = 3, MAX_DEFENSES = 2;
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const short = n => n >= 1e9 ? (n / 1e9).toLocaleString("fr-FR", { maximumFractionDigits: 3 }) + " Md ฿"
    : n >= 1e6 ? (n / 1e6).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " M ฿" : fmt(n) + " ฿";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  // Fabrique un avis de recherche (élément DOM persistant : il glisse d'un côté à l'autre).
  function makePoster(p, hidden) {
    const el = document.createElement("article");
    el.className = "bounty-poster";
    el.style.setProperty("--bounty-h", p.hue);
    el.innerHTML = `
      <div class="bounty-wanted">WANTED</div>
      <div class="bounty-photo"><span class="bounty-emoji" aria-hidden="true">${p.emoji}</span></div>
      <div class="bounty-doa">DEAD OR ALIVE</div>
      <div class="bounty-name">${esc(p.name)}</div>
      <div class="bounty-title">${esc(p.title)}</div>
      <div class="bounty-amount${hidden ? " is-hidden" : ""}"><b>฿</b><span class="bounty-num">${hidden ? "???" : fmt(p.bounty)}</span><i>-</i></div>
      <div class="bounty-marine">MARINE</div>
      <div class="bounty-dim" aria-hidden="true"></div>
      <div class="bounty-glow" aria-hidden="true"></div>
      <div class="bounty-stamp" aria-hidden="true"></div>`;
    if (p.img) {
      const img = document.createElement("img");
      img.className = "bounty-img";
      img.alt = "";
      img.referrerPolicy = IMG_POLICY;
      img.decoding = "async";
      img.draggable = false;
      const ready = () => img.classList.add("loaded");
      img.addEventListener("load", ready, { once: true });
      img.addEventListener("error", () => img.remove(), { once: true }); // l'emoji reste visible
      img.src = imgUrl(p);
      if (img.complete && img.naturalWidth) ready();
      el.querySelector(".bounty-photo").appendChild(img);
    }
    el._p = p;
    return el;
  }

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "bounty",
    order: 1,
    icon: "💰",
    color: "#f2b632",
    small: "PLUS OU MOINS • PRIMES",
    title: "CHASSEUR DE PRIMES",
    tagline: "Qui vaut le plus cher sur Grand Line ?",
    objective: "La prime cachée est-elle plus haute ou plus basse ? 3 vies, 20 duels, la plus grosse prime reste en jeu.",

    start(ctx) {
      const root = ctx.root;
      const rm = ctx.reducedMotion;
      let lives = LIVES, duel = 0, wins = 0, score = 0, streak = 0, best = 0, biggest = 0;
      let ref, chal, nextRef, nextChal, defenses = 0, busy = true, alive = true;
      let leftEl = null, rightEl = null;
      const used = new Set();

      // Adversaire : jamais la même prime que la référence, de plus en plus serré au fil des duels.
      const pick = (r, d) => {
        const pool = WANTED.filter(p => !used.has(p.i) && p.bounty !== r.bounty);
        const up = pool.filter(p => p.bounty > r.bounty), down = pool.filter(p => p.bounty < r.bounty);
        let side = (up.length && down.length) ? (Math.random() < .5 ? up : down) : (up.length ? up : down);
        if (!side.length) return null;
        const tight = Math.min(1, d / (DUELS - 4)); // 0 = écarts larges, 1 = primes proches
        const ratio = p => Math.abs(Math.log(p.bounty / r.bounty));
        side = ctx.shuffle(side.slice()).sort((a, b) => ratio(a) - ratio(b));
        const n = side.length, span = Math.max(1, Math.ceil(n * (1 - .75 * tight)));
        const from = Math.max(0, Math.floor((n - span) * (1 - tight)));
        return side[from + Math.floor(Math.random() * Math.min(span, n - from))];
      };

      root.innerHTML = `
        <div class="bounty-wrap">
          <div class="bounty-status">
            <div class="bounty-lives" aria-label="Vies">${"<span class=\"on\">☠</span>".repeat(LIVES)}</div>
            <div class="bounty-streak">SÉRIE <b>×0</b><i aria-hidden="true">🔥</i></div>
          </div>
          <div class="bounty-board">
            <div class="bounty-slot bounty-slot-left"></div>
            <div class="bounty-vs" aria-hidden="true"><span>VS</span></div>
            <div class="bounty-slot bounty-slot-right"></div>
          </div>
          <p class="bounty-question" aria-live="polite"></p>
          <div class="bounty-actions">
            <button class="bounty-btn bounty-up" type="button"><span>▲</span> PLUS HAUTE</button>
            <button class="bounty-btn bounty-down" type="button"><span>▼</span> PLUS BASSE</button>
          </div>
          <p class="bounty-note">Primes les plus récentes connues (manga) • portraits : wiki One Piece FR • clavier : ↑ / ↓</p>
        </div>`;
      const $ = s => root.querySelector(s);
      const L = $(".bounty-slot-left"), R = $(".bounty-slot-right"), Q = $(".bounty-question");
      const bUp = $(".bounty-up"), bDown = $(".bounty-down"), board = $(".bounty-board");
      const lifeEls = [...root.querySelectorAll(".bounty-lives span")];
      const streakEl = $(".bounty-streak"), streakNum = streakEl.querySelector("b").firstChild;

      const hud = () => ctx.hud({
        label: `DUEL ${Math.min(duel + 1, DUELS)}/${DUELS}`,
        score: `${fmt(score)} POINT${score > 1 ? "S" : ""}`,
        timer: "❤".repeat(lives) + "♡".repeat(LIVES - lives),
        progress: duel / DUELS
      });
      // Mises à jour ciblées : classes et nœuds texte, jamais de reconstruction.
      const status = () => {
        lifeEls.forEach((s, k) => s.classList.toggle("off", k >= lives));
        streakNum.nodeValue = "×" + streak;
        streakEl.classList.toggle("hot", streak >= 3);
      };
      const anim = (el, frames, opts) => rm || !el.animate ? null : el.animate(frames, opts);
      const setQ = html => { Q.innerHTML = `<span class="bounty-qi">${html}</span>`; };
      const setButtons = on => { bUp.disabled = bDown.disabled = !on; };
      const ask = () => {
        setQ(`La prime de <b>${esc(chal.name)}</b> est-elle plus haute ou plus basse que <b>${short(ref.bounty)}</b>\u00a0?`);
        busy = false;
        setButtons(true);
        hud(); status();
      };

      // Arrivée d'un nouvel avis à droite (le cadre est déjà en place : aucun décalage de mise en page).
      const enterRight = (delay) => {
        rightEl = makePoster(chal, true);
        rightEl.classList.add("bounty-r");
        R.appendChild(rightEl);
        anim(rightEl, [
          { opacity: 0, transform: "translate3d(0,-36px,0) rotate(7deg)" },
          { opacity: 1, transform: "translate3d(0,0,0) rotate(1.4deg)" }
        ], { duration: 420, delay, easing: "cubic-bezier(.2,1.25,.4,1)", fill: "backwards" });
      };
      const leave = (el, dx) => {
        if (!el) return;
        el.classList.add("bounty-leaving");
        const a = anim(el, [
          { opacity: 1, transform: getComputedStyle(el).transform },
          { opacity: 0, transform: `translate3d(${dx}px,26px,0) rotate(${dx < 0 ? -9 : 9}deg)` }
        ], { duration: 300, easing: "ease-in", fill: "forwards" });
        if (a) a.onfinish = () => el.remove(); else el.remove();
      };

      // Compteur de Berrys : un seul nœud texte mis à jour par frame, largeur figée à l'avance.
      const countUp = (el, target, done) => {
        const node = el.firstChild, finalTxt = fmt(target);
        if (rm) { node.nodeValue = finalTxt; return done(); }
        let t0 = 0, last = "";
        const dur = 1000;
        const step = now => {
          if (!alive || !root.isConnected) return;
          if (!t0) {
            // 1re frame (hors du gestionnaire de clic) : on fige la largeur finale, une seule mesure.
            node.nodeValue = finalTxt;
            el.style.width = Math.ceil(el.getBoundingClientRect().width) + "px";
            t0 = now;
          }
          const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          const txt = k >= 1 ? finalTxt : fmt(Math.round(target * e));
          if (txt !== last) { node.nodeValue = txt; last = txt; }
          if (k < 1) requestAnimationFrame(step); else done();
        };
        requestAnimationFrame(step);
      };

      // Prépare le duel suivant dès le clic (le portrait a ~3 s pour se charger).
      const plan = (winner) => {
        let note;
        if (winner === chal) { nextRef = chal; defenses = 0; note = `${esc(chal.name)} devient la nouvelle référence.`; }
        else {
          const above = WANTED.filter(p => !used.has(p.i) && p.bounty > ref.bounty).length;
          if (++defenses >= MAX_DEFENSES || above < 2) {
            nextRef = chal; defenses = 0;
            note = `L'avis de ${esc(ref.name)} est décroché : place à ${esc(chal.name)}.`;
          } else { nextRef = ref; note = `${esc(ref.name)} garde sa place de référence.`; }
        }
        used.add(nextRef.i);
        nextChal = pick(nextRef, duel + 1);
        if (!nextChal) { used.clear(); used.add(nextRef.i); nextChal = pick(nextRef, duel + 1); }
        used.add(nextChal.i);
        preload(nextChal);
        return note;
      };

      function answer(higher) {
        if (busy) return;
        busy = true;
        setButtons(false);
        const ok = (chal.bounty > ref.bounty) === higher;
        const winner = chal.bounty > ref.bounty ? chal : ref;
        const rp = rightEl, lp = leftEl;
        // Retour immédiat (même frame) : bouton choisi + révélation qui démarre.
        (higher ? bUp : bDown).classList.add("picked");
        rp.classList.add("revealing");
        const amount = rp.querySelector(".bounty-amount");
        amount.classList.remove("is-hidden");
        let note = "";
        if (rm) note = plan(winner); // révélation instantanée : il faut le plan tout de suite
        else ctx.setTimeout(() => { note = plan(winner); }, 0); // hors du chemin critique du clic
        countUp(amount.querySelector(".bounty-num"), chal.bounty, () => {
          rp.classList.remove("revealing");
          duel++;
          ctx.recordAnswer(ok);
          ctx.beep(ok);
          (winner === chal ? rp : lp).classList.add("winner");
          (winner === chal ? lp : rp).classList.add("loser");
          let msg;
          if (ok) {
            wins++; streak++; best = Math.max(best, streak);
            const close = Math.abs(Math.log(chal.bounty / ref.bounty)) < Math.log(1.5);
            const gain = 100 + 25 * (streak - 1) + (close ? 50 : 0);
            score += gain;
            biggest = Math.max(biggest, chal.bounty);
            board.classList.add("ok");
            msg = `<span class="bounty-ok">✔ Bien vu !</span> ${esc(chal.name)} : <b>${short(chal.bounty)}</b> • +${gain}${close ? " (duel serré !)" : ""}`;
          } else {
            lives--; streak = 0;
            board.classList.add("ko");
            anim(board, [
              { transform: "translate3d(0,0,0)" }, { transform: "translate3d(-9px,0,0)" }, { transform: "translate3d(8px,0,0)" },
              { transform: "translate3d(-5px,0,0)" }, { transform: "translate3d(3px,0,0)" }, { transform: "translate3d(0,0,0)" }
            ], { duration: 420, easing: "ease-in-out" });
            msg = `<span class="bounty-ko">✘ Raté !</span> ${esc(chal.name)} vaut <b>${short(chal.bounty)}</b>, ${chal.bounty > ref.bounty ? "plus" : "moins"} que ${esc(ref.name)}.`;
          }
          if (lives > 0 && duel < DUELS && note) msg += `<small class="bounty-next">${note}</small>`;
          setQ(msg);
          status(); hud();
          ctx.setTimeout(next, rm ? 1500 : 1900);
        });
      }

      function next() {
        board.classList.remove("ok", "ko");
        root.querySelectorAll(".picked").forEach(b => b.classList.remove("picked"));
        if (lives <= 0 || duel >= DUELS) return end();
        const promote = nextRef !== ref;
        ref = nextRef; chal = nextChal;
        if (promote) {
          // La carte de droite glisse à gauche (FLIP en transform), l'ancienne référence s'efface.
          leave(leftEl, -40);
          const mover = rightEl, first = mover.getBoundingClientRect();
          mover.classList.remove("winner", "loser", "bounty-r");
          mover.classList.add("bounty-l");
          L.appendChild(mover);
          const last = mover.getBoundingClientRect();
          anim(mover, [
            { transform: `translate3d(${first.left - last.left}px,${first.top - last.top}px,0) rotate(1.4deg)` },
            { transform: "translate3d(0,0,0) rotate(-1.4deg)" }
          ], { duration: 480, easing: "cubic-bezier(.25,.9,.3,1)" });
          leftEl = mover;
        } else {
          leftEl.classList.remove("winner", "loser");
          leave(rightEl, 40);
        }
        enterRight(promote ? 180 : 120);
        ask();
      }

      function end() {
        alive = false;
        const total = duel;
        const title = wins >= 18 ? "Chasseur légendaire !" : wins >= 13 ? "Prime méritée !"
          : wins >= 8 ? "Bon flair de chasseur" : "Retour à East Blue…";
        const message = lives > 0
          ? `Les ${DUELS} duels sont bouclés avec ${lives} vie${lives > 1 ? "s" : ""} en réserve : ${wins} prime${wins > 1 ? "s" : ""} bien estimée${wins > 1 ? "s" : ""}.`
          : `Plus de vies après ${total} duel${total > 1 ? "s" : ""}. ${wins} prime${wins > 1 ? "s" : ""} bien estimée${wins > 1 ? "s" : ""}, meilleure série ×${best}.`;
        ctx.finish({
          title, message, score,
          details: [
            { value: `${wins}/${total}`, label: "DUELS GAGNÉS" },
            { value: `×${best}`, label: "MEILLEURE SÉRIE" },
            { value: biggest ? short(biggest) : "—", label: "PLUS GROSSE PRIME" }
          ]
        });
      }

      // Clic sur un avis = « celui-ci vaut plus » ; pointerdown pour une réponse sans délai.
      board.addEventListener("click", e => {
        const p = e.target.closest(".bounty-poster");
        if (!p || p.classList.contains("bounty-leaving")) return;
        if (p === rightEl) answer(true); else if (p === leftEl) answer(false);
      });
      bUp.addEventListener("click", () => answer(true));
      bDown.addEventListener("click", () => answer(false));
      ctx.onKey(e => {
        if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
        const k = e.key.toLowerCase();
        if (k === "arrowup" || k === "h" || k === "+" || k === "arrowright") { e.preventDefault(); answer(true); }
        else if (k === "arrowdown" || k === "b" || k === "-" || k === "arrowleft") { e.preventDefault(); answer(false); }
      });

      // Première référence : une prime « moyenne » pour démarrer en douceur.
      const starters = WANTED.filter(p => p.bounty >= 3e8 && p.bounty <= 1.4e9);
      ref = starters[Math.floor(Math.random() * starters.length)];
      used.add(ref.i);
      chal = pick(ref, 0); used.add(chal.i);
      preload(ref); preload(chal);
      leftEl = makePoster(ref, false);
      leftEl.classList.add("bounty-l");
      L.appendChild(leftEl);
      anim(leftEl, [
        { opacity: 0, transform: "translate3d(0,-36px,0) rotate(-7deg)" },
        { opacity: 1, transform: "translate3d(0,0,0) rotate(-1.4deg)" }
      ], { duration: 420, easing: "cubic-bezier(.2,1.25,.4,1)" });
      enterRight(90);
      ask();
    }
  });
})();
