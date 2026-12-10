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
    ["Gol D. Roger", "Le Roi des pirates", 5564800000, "👑", 42],
    ["Barbe Blanche", "L'homme le plus fort du monde", 5046000000, "🌙", 210],
    ["Kaido", "Le plus fort des êtres vivants", 4611100000, "🐉", 265],
    ["Big Mom", "Charlotte Linlin", 4388000000, "🍰", 330],
    ["Shanks", "Le Roux", 4048900000, "🍶", 0],
    ["Barbe Noire", "Marshall D. Teach", 3996000000, "⚫", 280],
    ["Dracule Mihawk", "Œil de faucon", 3590000000, "🗡️", 200],
    ["Baggy", "Le Clown", 3189000000, "🤡", 350],
    ["Monkey D. Luffy", "Chapeau de paille", 3000000000, "👒", 15],
    ["Trafalgar Law", "Le Chirurgien de la mort", 3000000000, "🩺", 190],
    ["Eustass Kid", "Capitaine des pirates de Kid", 3000000000, "🧲", 5],
    ["Crocodile", "Ancien Grand Corsaire", 1965000000, "🐊", 100],
    ["Boa Hancock", "L'Impératrice pirate", 1659000000, "🐍", 320],
    ["King", "All-Star de Kaido", 1390000000, "🦅", 20],
    ["Marco", "Le Phénix", 1374000000, "💙", 220],
    ["Queen", "All-Star de Kaido", 1320000000, "🦕", 120],
    ["Roronoa Zoro", "Le Chasseur de pirates", 1111000000, "⚔️", 140],
    ["Jinbe", "Timonier du Chapeau de paille", 1100000000, "🌊", 205],
    ["Charlotte Katakuri", "Fils de Big Mom", 1057000000, "🍩", 340],
    ["Sanji", "La Jambe noire", 1032000000, "🍳", 50],
    ["Jack", "All-Star de Kaido", 1000000000, "🦣", 30],
    ["Charlotte Smoothie", "Fille de Big Mom", 932000000, "🥤", 300],
    ["Nico Robin", "L'Enfant démon", 930000000, "🌸", 290],
    ["Charlotte Cracker", "Fils de Big Mom", 860000000, "🍪", 35],
    ["Charlotte Perospero", "Fils aîné de Big Mom", 700000000, "🍭", 330],
    ["Sabo", "Chef d'état-major révolutionnaire", 602000000, "🎩", 220],
    ["Portgas D. Ace", "Poing ardent", 550000000, "🔥", 10],
    ["Who's Who", "Tobi Roppo de Kaido", 546000000, "🐯", 40],
    ["Usopp", "Dieu Usopp", 500000000, "🎯", 90],
    ["Edward Weevil", "Fils autoproclamé de Barbe Blanche", 480000000, "🧔", 25],
    ["Black Maria", "Tobi Roppo de Kaido", 480000000, "🕷️", 300],
    ["Sasaki", "Tobi Roppo de Kaido", 472000000, "🦏", 160],
    ["Ulti", "Tobi Roppo de Kaido", 400000000, "💥", 350],
    ["Franky", "Cyborg", 394000000, "🤖", 200],
    ["Brook", "Soul King", 383000000, "🎻", 260],
    ["Pedro", "Capitaine des Gardiens", 382000000, "🐆", 45],
    ["Nami", "La Chatte voleuse", 366000000, "🍊", 25],
    ["Scratchmen Apoo", "Supernova", 350000000, "🎵", 170],
    ["Capone Bege", "Le Gangster", 350000000, "🏰", 0],
    ["Don Quichotte Doflamingo", "Le Démon céleste", 340000000, "🦩", 330],
    ["Cavendish", "Le Cheval blanc", 330000000, "🌹", 350],
    ["Pekoms", "Minks de Big Mom", 330000000, "🐢", 120],
    ["Gecko Moria", "Ancien Grand Corsaire", 320000000, "🦇", 270],
    ["Basil Hawkins", "Le Magicien", 320000000, "🃏", 240],
    ["Jewelry Bonney", "La Gloutonne", 320000000, "🍕", 330],
    ["Bartholomew Kuma", "Le Tyran", 296000000, "🐾", 215],
    ["Page One", "Tobi Roppo de Kaido", 290000000, "🦴", 30],
    ["X Drake", "Le Pavillon rouge", 222000000, "🦖", 5],
    ["Caribou", "Capitaine des pirates Caribou", 210000000, "💧", 150],
    ["Killer", "Le Massacreur", 200000000, "🎭", 210],
    ["Bartolomeo", "Le Cannibale", 200000000, "🚧", 110],
    ["Bellamy", "La Hyène", 195000000, "🌀", 50],
    ["Urouge", "Le Moine fou", 108000000, "☁️", 200],
    ["Mr. 1", "Daz Bonez", 75000000, "🔩", 210],
    ["Mr. 2 Bon Clay", "Agent de Baroque Works", 32000000, "🩰", 320],
    ["Foxy", "Le Renard argenté", 24000000, "🦊", 30],
    ["Mr. 3", "Galdino", 24000000, "🕯️", 50],
    ["Arlong", "Arlong le Scie", 20000000, "🦈", 195],
    ["Don Krieg", "Amiral de la flotte pirate", 17000000, "🛡️", 40],
    ["Kuro", "Kuro aux mille plans", 16000000, "🐈", 260],
    ["Alvida", "Alvida à la massue de fer", 5000000, "💄", 340],
    ["Tony Tony Chopper", "Fan de barbe à papa", 1000, "🦌", 15]
  ].map(([name, title, bounty, emoji, hue], i) => ({ i, name, title, bounty, emoji, hue }));

  const DUELS = 20, LIVES = 3, MAX_DEFENSES = 2;
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const short = n => n >= 1e9 ? (n / 1e9).toLocaleString("fr-FR", { maximumFractionDigits: 3 }) + " Md ฿"
    : n >= 1e6 ? (n / 1e6).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " M ฿" : fmt(n) + " ฿";
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

  function poster(p, side, hidden) {
    return `<article class="bounty-poster bounty-${side}" style="--bounty-h:${p.hue}" data-side="${side}" tabindex="-1">
      <div class="bounty-wanted">WANTED</div>
      <div class="bounty-photo"><span class="bounty-emoji" aria-hidden="true">${p.emoji}</span></div>
      <div class="bounty-doa">DEAD OR ALIVE</div>
      <div class="bounty-name">${esc(p.name)}</div>
      <div class="bounty-title">${esc(p.title)}</div>
      <div class="bounty-amount${hidden ? " is-hidden" : ""}"><b>฿</b><span>${hidden ? "???" : fmt(p.bounty)}</span><i>-</i></div>
      <div class="bounty-marine">MARINE</div>
      <div class="bounty-stamp" aria-hidden="true"></div>
    </article>`;
  }

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "bounty",
    order: 1,
    icon: "💰",
    color: "#f2b632",
    small: "PLUS OU MOINS • PRIMES",
    title: "CHASSEUR DE PRIMES",
    tagline: "Qui vaut le plus cher sur Grand Line\u00a0?",
    objective: "La prime cachée est-elle plus haute ou plus basse ? 3 vies, 20 duels, la plus grosse prime reste en jeu.",

    start(ctx) {
      const root = ctx.root;
      const rm = ctx.reducedMotion;
      let lives = LIVES, duel = 0, wins = 0, score = 0, streak = 0, best = 0, biggest = 0;
      let ref, chal, nextRef, defenses = 0, busy = false;
      const used = new Set();

      const pick = () => {
        // Adversaire : jamais la même prime que la référence, de plus en plus serré.
        const pool = WANTED.filter(p => !used.has(p.i) && p.bounty !== ref.bounty);
        const up = pool.filter(p => p.bounty > ref.bounty), down = pool.filter(p => p.bounty < ref.bounty);
        let side = (up.length && down.length) ? (Math.random() < .5 ? up : down) : (up.length ? up : down);
        if (!side.length) return null;
        const tight = Math.min(1, duel / (DUELS - 4)); // 0 = facile, 1 = serré
        const ratio = p => Math.abs(Math.log(p.bounty / ref.bounty));
        side = ctx.shuffle(side.slice()).sort((a, b) => ratio(a) - ratio(b));
        // facile : on pioche dans les écarts larges ; serré : dans les plus proches
        const n = side.length, span = Math.max(1, Math.ceil(n * (1 - .75 * tight)));
        const from = Math.max(0, Math.floor((n - span) * (1 - tight)));
        return side[from + Math.floor(Math.random() * Math.min(span, n - from))];
      };

      root.innerHTML = `
        <div class="bounty-wrap">
          <div class="bounty-status">
            <div class="bounty-lives" aria-label="Vies"></div>
            <div class="bounty-streak"></div>
          </div>
          <div class="bounty-board">
            <div class="bounty-slot bounty-slot-left"></div>
            <div class="bounty-vs" aria-hidden="true">VS</div>
            <div class="bounty-slot bounty-slot-right"></div>
          </div>
          <p class="bounty-question" aria-live="polite"></p>
          <div class="bounty-actions">
            <button class="bounty-btn bounty-up" type="button"><span>▲</span> PLUS HAUTE</button>
            <button class="bounty-btn bounty-down" type="button"><span>▼</span> PLUS BASSE</button>
          </div>
          <p class="bounty-note">Primes les plus récentes connues (manga) • clavier : ↑ / ↓</p>
        </div>`;
      const $ = s => root.querySelector(s);
      const L = $(".bounty-slot-left"), R = $(".bounty-slot-right"), Q = $(".bounty-question");
      const bUp = $(".bounty-up"), bDown = $(".bounty-down"), board = $(".bounty-board");

      const hud = () => ctx.hud({
        label: `DUEL ${Math.min(duel + 1, DUELS)}/${DUELS}`,
        score: `${fmt(score)} POINT${score > 1 ? "S" : ""}`,
        timer: "❤".repeat(lives) + "♡".repeat(LIVES - lives),
        progress: duel / DUELS
      });
      const status = () => {
        $(".bounty-lives").innerHTML = Array.from({ length: LIVES }, (_, k) =>
          `<span class="${k < lives ? "on" : "off"}">☠</span>`).join("");
        const s = $(".bounty-streak");
        s.innerHTML = streak ? `SÉRIE <b>×${streak}</b>${streak >= 3 ? " 🔥" : ""}` : `SÉRIE <b>×0</b>`;
        s.classList.toggle("hot", streak >= 3);
      };

      const render = (enterLeft) => {
        L.innerHTML = poster(ref, "left", false);
        R.innerHTML = poster(chal, "right", true);
        if (!rm) {
          R.firstElementChild.classList.add("bounty-in");
          if (enterLeft) L.firstElementChild.classList.add("bounty-in");
        }
        Q.innerHTML = `La prime de <b>${esc(chal.name)}</b> est-elle plus haute ou plus basse que <b>${short(ref.bounty)}</b> ?`;
        R.firstElementChild.addEventListener("click", () => answer(true));
        L.firstElementChild.addEventListener("click", () => answer(false));
        R.firstElementChild.setAttribute("title", "Cet avis vaut plus");
        L.firstElementChild.setAttribute("title", "Cet avis vaut plus");
        bUp.disabled = bDown.disabled = false;
        busy = false;
        hud(); status();
      };

      const countUp = (el, target, done) => {
        if (rm) { el.textContent = fmt(target); return done(); }
        const t0 = performance.now(), dur = 1100;
        const id = ctx.setInterval(() => {
          const k = Math.min(1, (performance.now() - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = fmt(Math.round(target * e));
          if (k >= 1) { clearInterval(id); el.textContent = fmt(target); done(); }
        }, 33);
      };

      function answer(higher) {
        if (busy) return;
        busy = true;
        bUp.disabled = bDown.disabled = true;
        const ok = (chal.bounty > ref.bounty) === higher;
        const rp = R.firstElementChild, lp = L.firstElementChild;
        (higher ? bUp : bDown).classList.add("picked");
        rp.classList.add("revealing");
        const amount = rp.querySelector(".bounty-amount");
        amount.classList.remove("is-hidden");
        countUp(amount.querySelector("span"), chal.bounty, () => {
          rp.classList.remove("revealing");
          duel++;
          ctx.recordAnswer(ok);
          ctx.beep(ok);
          const winner = chal.bounty > ref.bounty ? chal : ref;
          const winEl = winner === chal ? rp : lp, loseEl = winner === chal ? lp : rp;
          winEl.classList.add("winner");
          loseEl.classList.add("loser");
          let gain = 0;
          if (ok) {
            wins++; streak++; best = Math.max(best, streak);
            const close = Math.abs(Math.log(chal.bounty / ref.bounty)) < Math.log(1.5);
            gain = 100 + 25 * (streak - 1) + (close ? 50 : 0);
            score += gain;
            biggest = Math.max(biggest, chal.bounty);
            board.classList.add("ok");
            Q.innerHTML = `<span class="bounty-ok">✔ Bien vu !</span> ${esc(chal.name)} : <b>${short(chal.bounty)}</b> • +${gain}${close ? " (duel serré !)" : ""}`;
          } else {
            lives--; streak = 0;
            board.classList.add("ko");
            if (!rm) board.classList.add("shake");
            Q.innerHTML = `<span class="bounty-ko">✘ Raté !</span> ${esc(chal.name)} vaut <b>${short(chal.bounty)}</b>, ${chal.bounty > ref.bounty ? "plus" : "moins"} que ${esc(ref.name)}.`;
          }
          // La plus grosse prime reste en jeu… sauf si elle a déjà tenu 2 duels ou s'il n'y a presque plus
          // personne au-dessus d'elle : son avis est alors décroché et l'autre devient la référence.
          let note;
          if (winner === chal) { nextRef = chal; defenses = 0; note = `${esc(chal.name)} devient la nouvelle référence.`; }
          else {
            const above = WANTED.filter(p => !used.has(p.i) && p.bounty > ref.bounty).length;
            if (++defenses >= MAX_DEFENSES || above < 2) {
              nextRef = chal; defenses = 0;
              note = `L'avis de ${esc(ref.name)} est décroché : place à ${esc(chal.name)}.`;
            } else { nextRef = ref; note = `${esc(ref.name)} garde sa place de référence.`; }
          }
          if (lives > 0 && duel < DUELS) Q.innerHTML += `<small class="bounty-next">${note}</small>`;
          status(); hud();
          ctx.setTimeout(next, rm ? 1500 : 2100);
        });
      }

      function next() {
        board.classList.remove("ok", "ko", "shake");
        root.querySelectorAll(".picked").forEach(b => b.classList.remove("picked"));
        if (lives <= 0 || duel >= DUELS) return end();
        const newLeft = nextRef !== ref;
        ref = nextRef;
        used.add(ref.i);
        chal = pick();
        if (!chal) { // réserve épuisée (très improbable) : on repart d'une autre référence
          used.clear(); used.add(ref.i); chal = pick();
        }
        used.add(chal.i);
        render(newLeft);
      }

      function end() {
        const total = duel;
        const title = wins >= 18 ? "Chasseur légendaire !" : wins >= 13 ? "Prime méritée !"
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
      chal = pick(); used.add(chal.i);
      render(true);
    }
  });
})();
