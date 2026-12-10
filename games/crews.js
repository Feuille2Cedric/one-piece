/* =====================================================================
   PAVILLONS — tri express des personnages par affiliation (One Piece)
   Un nom tombe vers 4 pavillons : range-le sous le bon avant qu'il touche
   le pont. 60 s, +2 s si juste, −3 s si faux, combo multiplicateur.
   ===================================================================== */
(function () {
  "use strict";

  // Affiliations volontairement NON ambiguës : on exclut les transfuges
  // notables (Jinbe, Robin, Aokiji, Vergo, X Drake, Hawkins, Yamato, Kuma,
  // Shiryu, Capone Bege, Zeus, Baby 5, Who's-Who, Crocodile…).
  const CREWS = {
    mugi: {
      name: "Équipage du Chapeau de paille", short: "Chapeau de paille", emo: "👒",
      bg: "#15110d", ink: "#f5efe2", glow: "#f2b632", skull: true,
      chars: ["Monkey D. Luffy", "Roronoa Zoro", "Nami", "Usopp", "Sanji", "Tony Tony Chopper", "Franky", "Brook"]
    },
    marine: {
      name: "Marine", short: "Marine", emo: "⚓",
      bg: "#eef3f8", ink: "#16457a", glow: "#5fb2ff", stripe: "#2d6fb5",
      chars: ["Akainu", "Kizaru", "Fujitora", "Ryokugyu", "Monkey D. Garp", "Sengoku", "Tsuru", "Kobby", "Smoker",
        "Tashigi", "Hina", "Momonga", "Doberman", "Onigumo", "Strawberry"]
    },
    wb: {
      name: "Équipage de Barbe Blanche", short: "Barbe Blanche", emo: "🌙",
      bg: "#2a1c3d", ink: "#fff6dc", glow: "#ffe08a", skull: true,
      chars: ["Barbe Blanche", "Marco", "Portgas D. Ace", "Joz", "Vista", "Thatch", "Namur", "Blamenco", "Rakuyo",
        "Curiel", "Haruta", "Atmos"]
    },
    kaido: {
      name: "Pirates aux Cent Bêtes", short: "Cent Bêtes", emo: "🐉",
      bg: "#3b1240", ink: "#f7d9ff", glow: "#d36bff", skull: true,
      chars: ["Kaido", "King", "Queen", "Jack", "Ulti", "Page One", "Black Maria", "Sasaki", "Holdem"]
    },
    bigmom: {
      name: "Pirates de Big Mom", short: "Big Mom", emo: "🍰",
      bg: "#7a1f4f", ink: "#ffe3f1", glow: "#ff7ac0", skull: true,
      chars: ["Big Mom", "Katakuri", "Cracker", "Smoothie", "Perospero", "Oven", "Daifuku", "Brûlée", "Pudding",
        "Baron Tamago", "Prometheus"]
    },
    bw: {
      name: "Baroque Works", short: "Baroque Works", emo: "🐊",
      bg: "#c9a15a", ink: "#3b2614", glow: "#ffd98a",
      chars: ["Mr. 1", "Miss Doublefinger", "Mr. 2", "Mr. 3", "Miss Goldenweek", "Mr. 4", "Miss Merry Christmas",
        "Mr. 5", "Miss Valentine"]
    },
    rev: {
      name: "Armée révolutionnaire", short: "Révolutionnaires", emo: "🌪️",
      bg: "#1d4a2c", ink: "#e9ffe9", glow: "#5fe08a", stripe: "#b33a2b",
      chars: ["Monkey D. Dragon", "Sabo", "Emporio Ivankov", "Koala", "Hack", "Inazuma", "Belo Betty", "Morley",
        "Karasu", "Lindbergh"]
    },
    cp9: {
      name: "CP9 (Cipher Pol n°9)", short: "CP9", emo: "🕶️",
      bg: "#22262b", ink: "#e6e9ee", glow: "#9fb4c8",
      chars: ["Rob Lucci", "Kaku", "Jabra", "Blueno", "Kalifa", "Kumadori", "Fukurou", "Spandam"]
    },
    roux: {
      name: "Équipage du Roux", short: "Le Roux", emo: "⚔️",
      bg: "#5e1414", ink: "#ffe9e4", glow: "#ff5b4d", skull: true,
      chars: ["Shanks", "Ben Beckman", "Lucky Roo", "Yasopp", "Rockstar", "Limejuice", "Building Snake",
        "Bonk Punch", "Hongo", "Howling Gab", "Monster"]
    },
    bn: {
      name: "Équipage de Barbe Noire", short: "Barbe Noire", emo: "🌑",
      bg: "#0a0a0f", ink: "#d8d0ff", glow: "#7d5cff", skull: true,
      chars: ["Barbe Noire", "Van Augur", "Laffitte", "Doc Q", "Jesus Burgess", "Avalo Pizarro", "Catarina Devon",
        "Sanjuan Wolf", "Vasco Shot"]
    },
    heart: {
      name: "Pirates du Heart", short: "Heart", emo: "💛",
      bg: "#1b1b1b", ink: "#ffe66b", glow: "#ffe14d", skull: true,
      chars: ["Trafalgar Law", "Bepo", "Shachi", "Penguin", "Jean Bart"]
    },
    doffy: {
      name: "Famille Don Quichotte", short: "Don Quichotte", emo: "🦩",
      bg: "#e2417a", ink: "#fff0f5", glow: "#ff8fb6", skull: true,
      chars: ["Doflamingo", "Trebol", "Diamante", "Pica", "Sugar", "Gladius", "Señor Pink", "Machvise",
        "Dellinger", "Lao G", "Monet"]
    },
    kid: {
      name: "Pirates de Kid", short: "Kid", emo: "🧲",
      bg: "#3a2a20", ink: "#ffd2b0", glow: "#ff8a3d", skull: true,
      chars: ["Eustass Kid", "Killer", "Heat", "Wire"]
    }
  };

  const START_MS = 60000, MAX_MS = 75000, GAIN_MS = 2000, LOSS_MS = 3000, WAVE = 6, KEYS = ["1", "2", "3", "4"];

  function esc(s) {
    return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  }
  function multFor(streak) { return streak >= 10 ? 4 : streak >= 6 ? 3 : streak >= 3 ? 2 : 1; }
  function fmtNum(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, " "); }
  function fmtPts(n) { return fmtNum(n) + (n > 1 ? " POINTS" : " POINT"); }

  function flagHTML(id, idx) {
    const c = CREWS[id];
    const style = `--fb:${c.bg};--fi:${c.ink};--fg:${c.glow};${c.stripe ? `--fs:${c.stripe};` : ""}`;
    return `<button type="button" class="crews-flag${c.stripe ? " crews-flag--stripe" : ""}" data-crew="${id}" data-i="${idx}" style="${style}" title="${esc(c.name)}" aria-label="${idx + 1} : ${esc(c.name)}">
      <span class="crews-pole" aria-hidden="true"></span>
      <span class="crews-cloth">
        ${c.skull ? '<span class="crews-skull" aria-hidden="true">☠</span>' : ""}
        <span class="crews-emo" aria-hidden="true">${c.emo}</span>
        <span class="crews-fname">${esc(c.short)}</span>
      </span>
      <kbd class="crews-key">${idx + 1}</kbd>
    </button>`;
  }

  function start(ctx) {
    const root = ctx.root, rm = !!ctx.reducedMotion;
    const S = {
      phase: "intro", timeLeft: START_MS, last: 0, score: 0, streak: 0, best: 0, maxMult: 1,
      correct: 0, total: 0, misses: 0, wave: [], waveCount: 0, sortedInWave: 0,
      pool: {}, card: null, lock: true, fall: 5000, recent: []
    };
    Object.keys(CREWS).forEach(id => { S.pool[id] = ctx.shuffle(CREWS[id].chars.slice()); });
    const nbChars = Object.values(CREWS).reduce((n, c) => n + c.chars.length, 0);

    root.innerHTML = `<div class="crews-wrap is-intro${rm ? " crews-rm" : ""}">
      <div class="crews-top">
        <div class="crews-clock" data-st="ok">
          <span class="crews-clock-ico" aria-hidden="true">⏱️</span>
          <b class="crews-sec">60</b><small>s</small>
          <span class="crews-bar"><i></i></span>
          <span class="crews-deltas" aria-live="polite"></span>
        </div>
        <div class="crews-combo" data-m="1"><span class="crews-fire" aria-hidden="true">🔥</span><span class="crews-fire crews-fire2" aria-hidden="true">🔥</span><b>×1</b><small>COMBO 0</small></div>
        <div class="crews-pts"><b>0</b><small>POINTS</small></div>
      </div>
      <div class="crews-arena">
        <div class="crews-sea" aria-hidden="true"></div>
        <div class="crews-banner" aria-live="assertive"></div>
        <div class="crews-feed" aria-live="polite"></div>
      </div>
      <div class="crews-flags"></div>
      <div class="crews-intro">
        <div class="crews-intro-box">
          <div class="crews-intro-flags" aria-hidden="true">👒 ⚓ 🐉 🍰</div>
          <h3>PAVILLONS</h3>
          <p>Un nom tombe du ciel : <b>range-le sous le bon pavillon</b> avant qu'il s'écrase sur le pont&nbsp;!</p>
          <ul>
            <li><span class="crews-ok">+2 s</span> si c'est juste, <span class="crews-ko">−3 s</span> si c'est faux ou trop lent</li>
            <li>Enchaîne : combo <b>×2</b> dès 3, <b>×3</b> dès 6, <b>×4</b> dès 10 🔥</li>
            <li>Les pavillons changent toutes les ${WAVE} prises · touches <kbd>1</kbd><kbd>2</kbd><kbd>3</kbd><kbd>4</kbd></li>
          </ul>
          <button type="button" class="primary-btn crews-go">C'EST PARTI ⚓</button>
          <small class="crews-count">${nbChars} pirates, marines et agents à trier · 60 secondes au départ</small>
        </div>
      </div>
    </div>`;

    const $ = s => root.querySelector(s);
    const wrap = $(".crews-wrap"), arena = $(".crews-arena"), flagsEl = $(".crews-flags"), banner = $(".crews-banner"),
      feed = $(".crews-feed"), clock = $(".crews-clock"), secEl = $(".crews-sec"), barEl = $(".crews-bar i"),
      deltas = $(".crews-deltas"), combo = $(".crews-combo"), ptsEl = $(".crews-pts b");

    function hud() {
      ctx.hud({
        label: `PAVILLONS • ${S.correct} RANGÉ${S.correct > 1 ? "S" : ""}`,
        score: fmtPts(S.score),
        timer: Math.max(0, Math.ceil(S.timeLeft / 1000)) + "s",
        progress: Math.min(1, S.timeLeft / START_MS)
      });
    }
    function drawClock() {
      const s = Math.max(0, Math.ceil(S.timeLeft / 1000));
      secEl.textContent = s;
      barEl.style.width = Math.min(100, (S.timeLeft / START_MS) * 100) + "%";
      clock.dataset.st = S.timeLeft <= 10000 ? "danger" : S.timeLeft > START_MS ? "bonus" : "ok";
    }
    function drawCombo() {
      const m = multFor(S.streak);
      combo.dataset.m = m;
      combo.querySelector("b").textContent = "×" + m;
      combo.querySelector("small").textContent = "COMBO " + S.streak;
      ptsEl.textContent = fmtNum(S.score);
    }
    function delta(txt, ok) {
      const d = document.createElement("span");
      d.className = "crews-delta " + (ok ? "is-ok" : "is-ko");
      d.textContent = txt;
      deltas.appendChild(d);
      ctx.setTimeout(() => d.remove(), 1000);
      clock.classList.remove("crews-gain", "crews-loss");
      void clock.offsetWidth;
      clock.classList.add(ok ? "crews-gain" : "crews-loss");
    }
    function showBanner(txt, cls) {
      banner.textContent = txt;
      banner.className = "crews-banner is-on " + (cls || "");
      ctx.setTimeout(() => { banner.className = "crews-banner"; }, 900);
    }
    function remaining(id) { return S.pool[id].length; }

    // --- Vagues de pavillons ---
    function newWave() {
      const alive = Object.keys(CREWS).filter(id => remaining(id) > 0);
      if (!alive.length) return false;
      // les pavillons de la vague précédente passent en dernier choix pour varier
      const prev = new Set(S.wave);
      const fresh = ctx.shuffle(alive.filter(id => !prev.has(id)));
      const old = ctx.shuffle(alive.filter(id => prev.has(id)));
      let pick = fresh.concat(old).slice(0, 4);
      // compléter avec des pavillons épuisés (servent de leurres) si besoin
      if (pick.length < 4) {
        const filler = ctx.shuffle(Object.keys(CREWS).filter(id => !pick.includes(id)));
        pick = pick.concat(filler.slice(0, 4 - pick.length));
      }
      S.wave = ctx.shuffle(pick);
      S.sortedInWave = 0;
      S.waveCount++;
      flagsEl.innerHTML = S.wave.map(flagHTML).join("");
      flagsEl.querySelectorAll(".crews-flag").forEach(b => b.addEventListener("click", () => answer(+b.dataset.i)));
      if (!rm) {
        flagsEl.classList.remove("crews-hoist");
        void flagsEl.offsetWidth;
        flagsEl.classList.add("crews-hoist");
      }
      return true;
    }

    function pickChar() {
      let crews = S.wave.filter(id => remaining(id) > 0);
      if (!crews.length) return null;
      // évite trois fois de suite le même pavillon
      if (crews.length > 1 && S.recent.length >= 2 && S.recent[0] === S.recent[1]) {
        const other = crews.filter(id => id !== S.recent[0]);
        if (other.length) crews = other;
      }
      const crew = crews[Math.floor(Math.random() * crews.length)];
      S.recent.unshift(crew); S.recent.length = Math.min(S.recent.length, 2);
      return { crew, name: S.pool[crew].pop() };
    }

    function spawn() {
      if (S.phase !== "play") return;
      if (S.sortedInWave >= WAVE || !S.wave.some(id => remaining(id) > 0)) {
        if (!newWave()) return end("deck");
        if (S.waveCount > 1) showBanner("🏴‍☠️ NOUVEAUX PAVILLONS\u00a0!", "is-wave");
      }
      const ch = pickChar();
      if (!ch) return end("deck");
      const card = document.createElement("div");
      card.className = "crews-card";
      card.innerHTML = `<span class="crews-card-name">${esc(ch.name)}</span><span class="crews-fuse"><i></i></span>`;
      arena.appendChild(card);
      const fallPx = Math.max(60, arena.clientHeight - card.offsetHeight - 14);
      card.style.setProperty("--fall", fallPx + "px");
      card.style.setProperty("--dur", S.fall + "ms");
      card.classList.add("is-falling");
      S.card = { el: card, crew: ch.crew, name: ch.name, t0: performance.now(), dur: S.fall };
      S.lock = false;
    }

    function answer(i) {
      if (S.phase !== "play" || S.lock || !S.card) return;
      const id = S.wave[i];
      if (!id) return;
      resolve(id === S.card.crew, i, false);
    }

    function resolve(ok, i, missed) {
      const c = S.card;
      S.lock = true;
      S.card = null;
      S.total++;
      S.sortedInWave++;
      ctx.recordAnswer(ok);
      ctx.beep(ok);
      const right = S.wave.indexOf(c.crew);
      const flags = flagsEl.querySelectorAll(".crews-flag");
      const el = c.el;
      const elapsed = performance.now() - c.t0;
      // fige la carte là où elle est
      const ar = arena.getBoundingClientRect(), cr = el.getBoundingClientRect();
      el.classList.remove("is-falling");
      el.style.transform = `translateY(${cr.top - ar.top}px)`;
      if (ok) {
        S.streak++;
        S.best = Math.max(S.best, S.streak);
        const before = multFor(S.streak - 1), m = multFor(S.streak);
        S.maxMult = Math.max(S.maxMult, m);
        const speed = Math.max(0, 1 - elapsed / c.dur);
        const gain = Math.round((100 + 60 * speed) * m);
        S.score += gain;
        S.correct++;
        S.timeLeft = Math.min(MAX_MS, S.timeLeft + GAIN_MS);
        S.fall = Math.max(2200, S.fall - 110);
        delta("+2 s", true);
        if (m > before) showBanner(`COMBO ×${m} !`, "is-combo m" + m);
        feed.innerHTML = `<span class="crews-ok">+${gain}</span> ${esc(c.name)}`;
        const fr = flags[i].getBoundingClientRect();
        void el.offsetWidth;
        el.classList.add("is-in");
        el.style.transform = `translate(${fr.left + fr.width / 2 - (cr.left + cr.width / 2)}px, ${fr.top + fr.height * .35 - ar.top - cr.height / 2}px) scale(.35)`;
        flags[i].classList.add("is-gulp");
        ctx.setTimeout(() => { el.remove(); flags[i] && flags[i].classList.remove("is-gulp"); }, 380);
      } else {
        S.streak = 0;
        S.misses++;
        S.timeLeft -= LOSS_MS;
        S.fall = Math.min(5000, S.fall + 250);
        delta("−3 s", false);
        el.classList.add(missed ? "is-crash" : "is-wrong");
        if (i != null && flags[i]) flags[i].classList.add("is-bad");
        if (flags[right]) flags[right].classList.add("is-right");
        feed.innerHTML = `${missed ? "💥 Trop lent ! " : "❌ "}<b>${esc(c.name)}</b> → <span class="crews-ok">${esc(CREWS[c.crew].name)}</span>`;
        if (!rm) { wrap.classList.remove("crews-shake"); void wrap.offsetWidth; wrap.classList.add("crews-shake"); }
        ctx.setTimeout(() => {
          el.remove();
          flagsEl.querySelectorAll(".is-bad,.is-right").forEach(f => f.classList.remove("is-bad", "is-right"));
        }, 850);
      }
      drawCombo(); drawClock(); hud();
      if (S.timeLeft <= 0) return end("time");
      ctx.setTimeout(spawn, ok ? 260 : 900);
    }

    function tick() {
      const now = performance.now();
      const dt = now - S.last;
      S.last = now;
      if (S.phase !== "play") return;
      S.timeLeft -= dt;
      if (S.card) {
        const p = (now - S.card.t0) / S.card.dur;
        const fuse = S.card.el.querySelector(".crews-fuse i");
        if (fuse) fuse.style.width = Math.max(0, 100 - p * 100) + "%";
        if (p >= 1 && !S.lock) resolve(false, null, true);
      }
      if (S.phase !== "play") return;
      drawClock(); hud();
      if (S.timeLeft <= 0) end("time");
    }

    function end(why) {
      if (S.phase === "end") return;
      S.phase = "end";
      S.lock = true;
      S.timeLeft = Math.max(0, S.timeLeft);
      let bonus = 0;
      if (why === "deck") { bonus = Math.round(S.timeLeft / 100) * 10; S.score += bonus; }
      drawClock(); drawCombo(); hud();
      showBanner(why === "deck" ? "🏆 TOUS LES PAVILLONS HISSÉS !" : "⏰ TEMPS ÉCOULÉ !", "is-end");
      if (S.card) S.card.el.classList.add("is-crash");
      const acc = S.total ? Math.round((S.correct / S.total) * 100) : 0;
      const title = S.correct >= 30 ? "Maître des pavillons !" : S.correct >= 18 ? "Vigie de Grand Line !"
        : S.correct >= 8 ? "Bon œil, moussaillon !" : "Le pavillon a pris l'eau…";
      const msg = (why === "deck" ? `Tu as trié tout le monde ! Bonus temps : +${bonus} points. ` : "")
        + `${S.correct} personnage${S.correct > 1 ? "s" : ""} rangé${S.correct > 1 ? "s" : ""} sous le bon pavillon`
        + `, combo max ×${S.maxMult}.`;
      ctx.setTimeout(() => ctx.finish({
        title, message: msg, score: S.score,
        details: [
          { value: `${S.correct}/${S.total}`, label: "BIEN RANGÉS" },
          { value: String(S.best), label: "MEILLEURE SÉRIE" },
          { value: acc + "%", label: "PRÉCISION" }
        ]
      }), 1300);
    }

    function go() {
      if (S.phase !== "intro") return;
      S.phase = "count";
      $(".crews-intro").remove();
      wrap.classList.remove("is-intro");
      newWave();
      let n = 3;
      const step = () => {
        if (n > 0) { showBanner(String(n), "is-count"); n--; ctx.setTimeout(step, rm ? 450 : 600); return; }
        showBanner("À L'ABORDAGE !", "is-count");
        S.phase = "play";
        S.last = performance.now();
        spawn();
      };
      step();
    }

    $(".crews-go").addEventListener("click", go);
    ctx.onKey(e => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (S.phase === "intro" && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(); return; }
      const k = KEYS.indexOf(e.key);
      if (k >= 0 && S.phase === "play") { e.preventDefault(); answer(k); }
    });
    S.last = performance.now();
    ctx.setInterval(tick, 50);
    drawClock(); drawCombo(); hud();
  }

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "crews",
    order: 4,
    icon: "🚩",
    color: "#e2417a",
    small: "TRI EXPRESS • AFFILIATIONS",
    title: "PAVILLONS",
    tagline: "Range chaque pirate sous son pavillon, vite\u00a0!",
    objective: "Range chaque personnage sous le bon pavillon : +2 s si juste, −3 s si faux, enchaîne pour le combo ×4.",
    start
  });
})();
