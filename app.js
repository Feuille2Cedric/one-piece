/* =====================================================================
   Moteur générique des quiz (One Piece / Dragon Ball).
   Ce fichier est IDENTIQUE dans les deux dépôts : tout ce qui diffère
   entre les deux applications est décrit dans config.js (window.QUIZ_CONFIG).
   Données : window.QUIZ_QUESTIONS (+ window.QUIZ_META) et window.QUIZ_GAMES.
   ===================================================================== */
(function(){
  "use strict";
  const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
  const CONFIG=window.QUIZ_CONFIG||{};
  const LEVELS=["facile","moyen","difficile","impossible"];
  const fill=(template,values)=>String(template||"").replace(/\{(\w+)\}/g,(m,key)=>key in values?values[key]:m);
  const fr=n=>Number(n||0).toLocaleString("fr-FR");

  /* ---------- Banque de questions ---------- */
  const validQuestion=q=>q&&typeof q.question==="string"&&typeof q.answer==="string"&&Array.isArray(q.options)&&q.options.length>=2&&q.options.includes(q.answer)&&typeof q.category==="string";
  const BANK=(Array.isArray(window.QUIZ_QUESTIONS)?window.QUIZ_QUESTIONS:[]).filter(validQuestion).map(q=>({...q,difficulty:LEVELS.includes(q.difficulty)?q.difficulty:"moyen",explanation:q.explanation||""}));
  function computeMeta(bank){const categories=[],difficulties={facile:0,moyen:0,difficile:0,impossible:0};bank.forEach(q=>{if(!categories.includes(q.category))categories.push(q.category);difficulties[q.difficulty]=(difficulties[q.difficulty]||0)+1});return{count:bank.length,categories,difficulties}}
  const rawMeta=window.QUIZ_META;
  const META=rawMeta&&Array.isArray(rawMeta.categories)&&Number.isFinite(Number(rawMeta.count))?{...computeMeta(BANK),...rawMeta,categories:rawMeta.categories.filter(c=>BANK.some(q=>q.category===c))}:computeMeta(BANK);
  BANK.forEach(q=>{if(!META.categories.includes(q.category))META.categories.push(q.category)});

  /* ---------- Jeux arcade ---------- */
  const GAMES=[];
  (Array.isArray(window.QUIZ_GAMES)?window.QUIZ_GAMES:[]).forEach(game=>{
    if(!game||typeof game.id!=="string"||typeof game.start!=="function"){console.error("Jeu arcade invalide ignoré :",game);return}
    if(["classic","memory"].includes(game.id)||GAMES.some(g=>g.id===game.id)){console.error("Identifiant de jeu arcade déjà utilisé :",game.id);return}
    GAMES.push(game);
  });
  GAMES.sort((a,b)=>(Number(a.order)||99)-(Number(b.order)||99));

  /* ---------- Écrans et état ---------- */
  const screens={home:$("#homeScreen"),leaderboard:$("#leaderboardScreen"),setup:$("#setupScreen"),game:$("#gameScreen"),memory:$("#memoryScreen"),arcade:$("#arcadeScreen"),result:$("#resultScreen")};
  const ranks=Array.isArray(CONFIG.ranks)&&CONFIG.ranks.length?CONFIG.ranks:[{xp:0,name:"Débutant"}];
  const modeNames={classic:(CONFIG.modes&&CONFIG.modes.classic&&CONFIG.modes.classic.name)||"Quiz",memory:(CONFIG.modes&&CONFIG.modes.memory&&CONFIG.modes.memory.name)||"Memory"};
  const portraits=CONFIG.portraits||{};
  const fallbackImage=CONFIG.fallbackImage||"";
  const labels=CONFIG.labels||{};
  const state={mode:"classic",difficulty:"all",questionCount:10,categories:new Set(),questions:[],index:0,score:0,correct:0,streak:0,bestRun:0,locked:false,timer:null,questionClock:null,sound:true,usedFifty:false,usedSkip:false,usedDoubleKi:false,doubleKi:false,xpEarned:0,questionStartedAt:0,classicSpeedBonus:0,classicLastSpeedBonus:0,classicLastSeconds:0,classicPlacement:0,classicDifficultyPlacement:0,leaderboardDifficulty:"all",memoryFirst:null,memoryLock:false,memoryPairs:0,memoryMoves:0,memorySeconds:0,memoryPlayer:0,memoryScores:[0,0],memoryCombo:0,lastPlayed:"classic",arcade:null};

  /* ---------- Statistiques (clés et format historiques conservés) ---------- */
  const storageKey=CONFIG.storageKey||"quizStats";
  const leaderboardLevels=["all",...LEVELS],defaults={games:0,answered:0,correct:0,best:0,xp:0,dailyBest:0,dailyDate:"",dayStreak:0,lastPlayDay:"",classicLeaderboards:{all:[],facile:[],moyen:[],difficile:[],impossible:[]}};
  let stats;
  try{stats={...defaults,...JSON.parse(localStorage.getItem(storageKey))}}catch(e){stats={...defaults}}
  ["games","answered","correct","best","xp"].forEach(key=>{stats[key]=Number(stats[key])||0});
  const normalizeLeaderboard=list=>(Array.isArray(list)?list:[]).filter(entry=>entry&&Number.isFinite(Number(entry.score))).map(entry=>({...entry,score:Number(entry.score)||0,correct:Number(entry.correct)||0,total:Number(entry.total)||10,streak:Number(entry.streak)||0,speedBonus:Number(entry.speedBonus)||0,xp:Number(entry.xp)||0})).slice(0,10);
  const legacyLeaderboard=normalizeLeaderboard(stats.classicLeaderboard);
  if(!stats.classicLeaderboards||typeof stats.classicLeaderboards!=="object")stats.classicLeaderboards={};
  leaderboardLevels.forEach(level=>{stats.classicLeaderboards[level]=normalizeLeaderboard(stats.classicLeaderboards[level])});
  if(!stats.classicLeaderboards.all.length&&legacyLeaderboard.length)stats.classicLeaderboards.all=legacyLeaderboard;
  delete stats.classicLeaderboard;

  /* ---------- Règles de la Route ---------- */
  const difficultyPoints={facile:100,moyen:160,difficile:240,impossible:400};
  const memoryLevels={all:{label:"Toutes",pairs:10,columns:5,points:140},facile:{label:"Facile",pairs:6,columns:3,points:100},moyen:{label:"Moyen",pairs:8,columns:4,points:125},difficile:{label:"Difficile",pairs:10,columns:5,points:160},impossible:{label:"Impossible",pairs:12,columns:6,points:210}};
  const normalizeEntity=value=>String(value).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[’']/g," ").replace(/[^a-z0-9-]+/g," ").trim();
  function classicMultiplier(streak){return streak>=10?3:streak>=8?2.5:streak>=6?2:streak>=4?1.6:streak>=3?1.4:streak>=2?1.2:1}
  function nextClassicStep(streak){return[[2,1.2],[3,1.4],[4,1.6],[6,2],[8,2.5],[10,3]].find(([required])=>streak<required)||null}
  function rapidityBonus(seconds){return Math.max(0,Math.round(120-Math.max(0,seconds)*6))}
  const reducedMotion=()=>!!(window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches);

  /* ---------- Utilitaires d'affichage ---------- */
  function popEl(el){if(!el)return;el.classList.remove("pop");void el.offsetWidth;el.classList.add("pop")}
  function countUp(el,duration=900){if(!el||reducedMotion())return;const m=/^(\D*)(\d+)(.*)$/.exec(el.textContent);if(!m||!+m[2])return;const target=+m[2],start=performance.now(),final=el.textContent;let last=m[1]+0+m[3];el.textContent=last;const step=t=>{if(el.textContent!==last)return;const p=Math.min(1,(t-start)/duration);last=p<1?m[1]+Math.round(target*(1-Math.pow(1-p,3)))+m[3]:final;el.textContent=last;if(p<1)requestAnimationFrame(step)};requestAnimationFrame(step)}
  function show(name){Object.values(screens).forEach(x=>x&&x.classList.remove("active"));screens[name].classList.add("active");scrollTo({top:0,behavior:reducedMotion()?"auto":"smooth"});if(name==="result"){countUp($("#finalScore"));countUp($("#xpEarned"),1100)}}
  function setText(selector,value){const el=$(selector);if(el&&value!=null)el.textContent=value}

  /* ---------- Rangs, statistiques, classement ---------- */
  function rankInfo(){let index=0;for(let i=0;i<ranks.length;i++)if(stats.xp>=ranks[i].xp)index=i;const current=ranks[index],next=ranks[index+1];return{index,current,next,progress:next?Math.min(100,(stats.xp-current.xp)/(next.xp-current.xp)*100):100}}
  function updateStats(){
    const r=rankInfo();$("#gamesStat").textContent=stats.games;$("#correctStat").textContent=stats.answered?Math.round(stats.correct/stats.answered*100)+"%":"0%";$("#rankStat").textContent=r.current.name;$("#bestStreak").textContent=currentDayStreak();renderClassicLeaderboard();
    $("#rankLevel").textContent=`RANG ${r.index+1} • ${r.current.name.toUpperCase()}`;$("#rankProgressText").textContent=r.next?`${stats.xp-r.current.xp} / ${r.next.xp-r.current.xp} XP`:`${stats.xp} XP • MAX`;$("#rankProgressBar").style.width=r.progress+"%";$("#rankNext").textContent=r.next?`Prochain rang : ${r.next.name} à ${r.next.xp.toLocaleString("fr-FR")} XP`:(labels.maxRank||"Rang maximal atteint !");
  }
  function renderClassicLeaderboard(level=state.leaderboardDifficulty){
    state.leaderboardDifficulty=leaderboardLevels.includes(level)?level:"all";const list=$("#classicLeaderboard");if(!list)return;list.replaceChildren();$$('[data-leaderboard]').forEach(button=>{const selected=button.dataset.leaderboard===state.leaderboardDifficulty;button.classList.toggle("selected",selected);button.setAttribute("aria-selected",String(selected))});const entries=stats.classicLeaderboards[state.leaderboardDifficulty];
    if(!entries.length){const empty=document.createElement("li");empty.className="empty";empty.textContent=`Aucun score ${state.leaderboardDifficulty==="all"?"enregistré":`en difficulté ${state.leaderboardDifficulty}`}.`;list.appendChild(empty);return}
    entries.forEach((entry,index)=>{const item=document.createElement("li"),rank=document.createElement("b"),details=document.createElement("span"),score=document.createElement("strong"),date=new Date(entry.date),dateLabel=Number.isNaN(date.getTime())?"ancienne partie":date.toLocaleDateString("fr-FR"),levelLabel=entry.difficulty&&entry.difficulty!=="all"?String(entry.difficulty).toUpperCase():"TOUTES";rank.textContent=`#${index+1}`;details.textContent=`${levelLabel} • ${entry.correct}/${entry.total||10} • série ${entry.streak} • vitesse +${entry.speedBonus} • ${dateLabel}`;score.textContent=entry.score.toLocaleString("fr-FR")+" pts";item.append(rank,details,score);list.appendChild(item)})
  }
  function addLeaderboardScore(level,entry){const ranked=[...stats.classicLeaderboards[level],entry].sort((a,b)=>b.score-a.score||b.correct-a.correct||b.streak-a.streak||b.speedBonus-a.speedBonus||new Date(b.date)-new Date(a.date)),placement=ranked.indexOf(entry)+1;stats.classicLeaderboards[level]=ranked.slice(0,10);return placement}
  const dayKey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
  function yesterdayKey(){const d=new Date();d.setDate(d.getDate()-1);return dayKey(d)}
  function currentDayStreak(){return stats.lastPlayDay===dayKey()||stats.lastPlayDay===yesterdayKey()?(Number(stats.dayStreak)||0):0}
  function markPlayed(){const today=dayKey();if(stats.lastPlayDay===today)return;stats.dayStreak=stats.lastPlayDay===yesterdayKey()?(Number(stats.dayStreak)||0)+1:1;stats.lastPlayDay=today}
  function saveStats(){try{localStorage.setItem(storageKey,JSON.stringify(stats))}catch(e){}updateStats()}

  /* ---------- Tirages ---------- */
  function shuffle(arr,random=Math.random){for(let i=arr.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[arr[i],arr[j]]=[arr[j],arr[i]]}return arr}
  function answerKey(question){return normalizeEntity(String(question.answer||"").replace(/\s*\([^)]*\)\s*$/,""))}
  function uniqueAnswerPool(pool,random=Math.random){const seen=new Set;return shuffle(pool.slice(),random).filter(question=>{const key=answerKey(question);if(!key||seen.has(key))return false;seen.add(key);return true})}
  // Répartit équitablement le tirage entre les catégories sélectionnées.
  function balancedQuestions(pool,count,random=Math.random){
    const buckets=new Map;pool.forEach(q=>{if(!buckets.has(q.category))buckets.set(q.category,[]);buckets.get(q.category).push(q)});
    buckets.forEach(bucket=>shuffle(bucket,random));const order=shuffle([...buckets.keys()],random),selected=[];
    while(selected.length<count){const active=shuffle(order.filter(c=>buckets.get(c).length),random);if(!active.length)break;for(const category of active){selected.push(buckets.get(category).pop());if(selected.length===count)break}}
    return selected;
  }
  // Mélange les propositions (la banque peut placer la bonne réponse en premier).
  function playableQuestion(question,random=Math.random){return{...question,options:shuffle(question.options.slice(),random)}}

  /* ---------- Préparation ---------- */
  function updateMemoryDifficulty(){const config=memoryLevels[state.difficulty]||memoryLevels.all,hint=$("#memoryDifficultyHint");hint.classList.toggle("hidden",state.mode!=="memory");hint.textContent=`${config.label} • ${config.pairs*2} tuiles (${config.pairs} paires) • ${config.points} points de base par paire`}
  function setup(mode){state.mode=mode;$("#setupTitle").textContent=modeNames[mode];const classic=mode==="classic";$("#difficultyLabel").classList.remove("hidden");$("#difficultyPicker").classList.remove("hidden");$("#questionCountLabel").classList.toggle("hidden",!classic);$("#questionCountPicker").classList.toggle("hidden",!classic);updateMemoryDifficulty();show("setup")}
  function buildCategories(){const root=$("#categoryPicker");root.replaceChildren();META.categories.forEach(cat=>{const b=document.createElement("button");b.type="button";b.textContent=cat;b.dataset.category=cat;b.className="selected";state.categories.add(cat);b.onclick=()=>{b.classList.toggle("selected");b.classList.contains("selected")?state.categories.add(cat):state.categories.delete(cat)};root.appendChild(b)})}
  function setAllCategories(selected){state.categories.clear();$$('#categoryPicker [data-category]').forEach(button=>{button.classList.toggle("selected",selected);if(selected)state.categories.add(button.dataset.category)})}
  function setQuestionCount(value){state.questionCount=Math.max(5,Math.min(50,Number(value)||10));const range=$("#questionCountRange");range.value=String(state.questionCount);range.style.setProperty("--beam-power",`${(state.questionCount-5)/45*100}%`);$("#questionCountValue").textContent=String(state.questionCount)}
  function resetSetupFilters(){state.difficulty="all";setQuestionCount(10);$$('[data-difficulty]').forEach(button=>button.classList.toggle("selected",button.dataset.difficulty==="all"));setAllCategories(true);updateMemoryDifficulty()}

  function start(){
    if(!state.categories.size){$("#categoryPicker").animate([{transform:"translateX(-6px)"},{transform:"translateX(6px)"},{transform:"none"}],{duration:220});return}
    const rawPool=BANK.filter(q=>state.categories.has(q.category)&&(state.difficulty==="all"||q.difficulty===state.difficulty)).map(q=>playableQuestion(q));
    const pool=uniqueAnswerPool(rawPool);
    if(!pool.length){alert("Aucune question pour cette combinaison. Sélectionne une autre difficulté.");return}
    if(state.mode==="memory"){startMemory(pool);return}
    let selected=balancedQuestions(pool,state.questionCount);
    // Si la sélection manque de réponses distinctes, on complète avec d'autres questions (jamais deux fois la même).
    if(selected.length<state.questionCount){const used=new Set(selected);selected=selected.concat(balancedQuestions(rawPool.filter(q=>!pool.includes(q)&&!used.has(q)),state.questionCount-selected.length));shuffle(selected)}
    if(selected.length<state.questionCount){alert(fill(labels.notEnough||"{mode} exige {count} questions distinctes. Sélectionne davantage de catégories ou une autre difficulté.",{mode:modeNames.classic,count:state.questionCount}));return}
    stopTimers();
    Object.assign(state,{lastPlayed:"classic",questions:selected,index:0,score:0,correct:0,streak:0,bestRun:0,locked:false,usedFifty:false,usedSkip:false,usedDoubleKi:false,doubleKi:false,xpEarned:0,questionStartedAt:0,classicSpeedBonus:0,classicLastSpeedBonus:0,classicLastSeconds:0,classicPlacement:0,classicDifficultyPlacement:0});
    $("#lives").classList.add("hidden");$("#modeObjective").textContent=`${state.questionCount} questions • trois bonus • construis la meilleure série.`;
    $("#powerups").classList.remove("hidden");updatePowerups();
    show("game");renderQuestion();
  }

  /* ---------- Route : déroulement d'une question ---------- */
  function renderModeStatus(){
    const root=$("#modeStatus");root.replaceChildren();root.className="mode-status classic";root.classList.toggle("ki-hot",state.streak>=3);
    const multiplier=classicMultiplier(state.streak),nextStep=nextClassicStep(state.streak),currentBonus=state.locked?state.classicLastSpeedBonus:rapidityBonus((performance.now()-state.questionStartedAt)/1000);root.innerHTML=`<div class="streak-meter ${state.streak>=2?"active":""}"><div><b>🔥 SÉRIE ${state.streak}</b><small>${nextStep?`Prochain boost : ${nextStep[0]} bonnes réponses → ×${String(nextStep[1]).replace(".",",")}`:"PUISSANCE MAXIMALE"}</small></div><strong>×${String(multiplier).replace(".",",")}</strong></div><div class="speed-meter"><b>⚡ +${state.classicSpeedBonus} points rapides</b><span id="currentSpeedBonus">${state.locked?`Dernière réponse : ${state.classicLastSeconds.toFixed(1).replace(".",",")} s • +${state.classicLastSpeedBonus}`:`Bonus actuel : +${currentBonus}`}</span></div>`
  }
  function renderQuestion(){
    const q=state.questions[state.index];if(!q){finish();return}state.locked=false;
    state.questionStartedAt=performance.now();clearInterval(state.questionClock);state.questionClock=null;$("#questionNumber").textContent=`QUESTION ${state.index+1}/${state.questions.length}`;$("#scoreLabel").textContent=`${state.score} POINT${state.score>1?"S":""}`;$("#progressBar").style.width=(state.index/state.questions.length*100)+"%";$("#timer").textContent="∞";$("#timer").classList.remove("danger");$("#categoryTag").textContent=q.category;$("#difficultyTag").textContent=q.difficulty.toUpperCase();$("#questionText").textContent=q.question;$("#questionText").classList.toggle("long-question",q.question.length>145);$("#explanation").className="explanation";$("#explanation").replaceChildren();$("#nextButton").classList.add("hidden");renderModeStatus();
    const img=$("#imagePrompt"),questionImage=$("#questionImage");img.classList.toggle("hidden",!q.image);questionImage.classList.remove("zoomed");if(q.image){questionImage.src=q.image;questionImage.alt="Image nécessaire pour répondre à la question"}
    const answers=$("#answers");answers.innerHTML="";q.options.forEach((option,i)=>{const b=document.createElement("button");b.className="answer";b.innerHTML=`<b>${String.fromCharCode(65+i)}</b><span></span>`;b.querySelector("span").textContent=option;b.onclick=()=>answer(option,b);answers.appendChild(b)});
    state.questionClock=setInterval(()=>{const indicator=$("#currentSpeedBonus");if(!indicator||state.locked){clearInterval(state.questionClock);state.questionClock=null;return}indicator.textContent=`Bonus actuel : +${rapidityBonus((performance.now()-state.questionStartedAt)/1000)}`},100);updatePowerups();
  }
  let audioContext=null;
  function beep(ok){if(!state.sound)return;try{const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;audioContext=audioContext||new AC();const c=audioContext;if(c.state==="suspended")c.resume();const o=c.createOscillator(),g=c.createGain();o.connect(g);g.connect(c.destination);o.frequency.value=ok?620:180;g.gain.setValueAtTime(.05,c.currentTime);g.gain.exponentialRampToValueAtTime(.001,c.currentTime+.13);o.start();o.stop(c.currentTime+.13)}catch(e){}}
  function revealFigure(q){
    const caption=q.revealCaption||q.answer,portrait=portraits[caption]||"",localFallback=portrait||fallbackImage,src=q.answerImage||portrait||q.image||fallbackImage;if(!src)return null;
    const figure=document.createElement("figure"),figcaption=document.createElement("figcaption"),image=document.createElement("img");figure.className="character-reveal";image.src=src;image.alt=`Illustration de ${caption}`;image.loading="lazy";image.referrerPolicy="no-referrer";
    image.onerror=()=>{if(localFallback&&!image.dataset.fallback&&!image.src.endsWith(localFallback)){image.dataset.fallback="true";image.src=localFallback}else figure.remove()};
    figcaption.textContent=caption;figure.append(figcaption,image);return figure;
  }
  function answer(choice,button){
    if(state.locked)return;state.locked=true;clearInterval(state.questionClock);state.questionClock=null;const q=state.questions[state.index],ok=choice===q.answer,elapsed=Math.max(0,(performance.now()-state.questionStartedAt)/1000),usedDoubleKi=state.doubleKi;let gained=0,speedBonus=0;stats.answered++;
    $$("#answers .answer").forEach(b=>{b.disabled=true;if(b.querySelector("span").textContent===q.answer)b.classList.add("correct")});
    if(ok){
      state.correct++;stats.correct++;state.streak++;state.bestRun=Math.max(state.bestRun,state.streak);stats.best=Math.max(stats.best,state.streak);
      speedBonus=rapidityBonus(elapsed);state.classicSpeedBonus+=speedBonus;state.classicLastSpeedBonus=speedBonus;state.classicLastSeconds=elapsed;const appliedMultiplier=classicMultiplier(state.streak)*(usedDoubleKi?2:1);gained=Math.round(((difficultyPoints[q.difficulty]||100)+speedBonus)*appliedMultiplier);
      state.score+=gained;
    }else{button.classList.add("wrong");state.streak=0;state.classicLastSpeedBonus=0;state.classicLastSeconds=elapsed}
    state.doubleKi=false;renderModeStatus();
    beep(ok);$("#scoreLabel").textContent=`${state.score} POINTS`;if(ok)popEl($("#scoreLabel"));
    const explanation=$("#explanation");explanation.textContent=(ok?"Bien joué ! ":"Raté. ")+q.explanation;
    const breakdown=document.createElement("div");breakdown.className=`score-breakdown ${ok?"gain":"lost"}`;breakdown.textContent=ok?`+${gained} points • ${elapsed.toFixed(1).replace(".",",")} s • rapidité +${speedBonus} • série ×${String(classicMultiplier(state.streak)).replace(".",",")}${usedDoubleKi?` • ${labels.doubleBonus||"Bonus"} ×2`:""}`:`${elapsed.toFixed(1).replace(".",",")} s • série interrompue • aucun malus de rapidité`;explanation.appendChild(breakdown);
    const figure=revealFigure(q);if(figure)explanation.appendChild(figure);explanation.classList.add("show");updatePowerups();
    $("#nextButton").textContent=state.index===state.questions.length-1?"VOIR LES RÉSULTATS":"QUESTION SUIVANTE ›";$("#nextButton").classList.remove("hidden");
  }
  function updatePowerups(){$("#fiftyButton").disabled=state.usedFifty||state.locked;$("#skipButton").disabled=state.usedSkip||state.locked;$("#doubleKiButton").disabled=state.usedDoubleKi||state.locked;$("#doubleKiButton").classList.toggle("armed",state.doubleKi)}
  function useFifty(){if(state.usedFifty||state.locked)return;state.usedFifty=true;const answer=state.questions[state.index].answer;shuffle($$("#answers .answer").filter(b=>b.querySelector("span").textContent!==answer)).slice(0,2).forEach(b=>b.classList.add("hidden"));updatePowerups()}
  function useSkip(){if(state.usedSkip||state.locked)return;state.usedSkip=true;state.index++;renderQuestion()}
  function useDoubleKi(){if(state.usedDoubleKi||state.locked)return;state.usedDoubleKi=true;state.doubleKi=true;updatePowerups()}
  function next(){state.index++;renderQuestion()}
  function finish(){
    if(!screens.game.classList.contains("active"))return;stopTimers();const total=Math.max(1,Math.min(state.questions.length,state.index+(state.locked?1:0))),accuracy=Math.round(state.correct/total*100),modeBonus=Math.floor(state.score/75)+Math.floor(state.classicSpeedBonus/25);
    state.xpEarned=Math.max(10,state.correct*12+state.bestRun*3+modeBonus);stats.xp+=state.xpEarned;stats.games++,markPlayed();
    const entry={score:state.score,correct:state.correct,total:state.questions.length,streak:state.bestRun,speedBonus:state.classicSpeedBonus,xp:state.xpEarned,difficulty:state.difficulty,date:new Date().toISOString()};state.classicPlacement=addLeaderboardScore("all",entry);state.classicDifficultyPlacement=state.difficulty==="all"?state.classicPlacement:addLeaderboardScore(state.difficulty,entry);saveStats();
    const placement=$("#classicPlacement");placement.classList.remove("hidden");const mainRank=state.classicPlacement<=10?`Général #${state.classicPlacement}`:"Général hors Top 10",levelRank=state.difficulty==="all"?mainRank:state.classicDifficultyPlacement<=10?`${state.difficulty.toUpperCase()} #${state.classicDifficultyPlacement}`:`${state.difficulty.toUpperCase()} hors Top 10`,shownPlacement=state.difficulty==="all"?state.classicPlacement:state.classicDifficultyPlacement;
    placement.replaceChildren();const pTitle=document.createElement("span"),pRank=document.createElement("b"),pInfo=document.createElement("small");pTitle.textContent=labels.placementTitle||"CLASSEMENT";pRank.textContent=shownPlacement<=10?`#${shownPlacement}`:"HORS TOP 10";pInfo.textContent=`${levelRank}${state.difficulty==="all"?"":` • ${mainRank}`} • ${state.score.toLocaleString("fr-FR")} points`;placement.append(pTitle,pRank,pInfo);
    const results=CONFIG.results||{},tiers=Array.isArray(results.tiers)?results.tiers:[[0,"Bien joué !"]],tier=tiers.find(([min])=>accuracy>=min)||tiers[tiers.length-1];
    setResult({title:tier[1],message:`Série maximale ${state.bestRun} • bonus de rapidité ${state.classicSpeedBonus} • classement mis à jour.`,score:state.score,xp:state.xpEarned,details:[{value:`${state.correct}/${total}`,label:"BONNES RÉPONSES"},{value:accuracy+"%",label:"PRÉCISION"},{value:state.bestRun,label:"MEILLEURE SÉRIE"}]},true);
  }
  // Remplit l'écran de résultats commun (Route, Memory et jeux arcade).
  function setResult({title,message,score,xp,details},keepPlacement){
    if(!keepPlacement)$("#classicPlacement").classList.add("hidden");
    $("#finalScore").textContent=score;$("#xpEarned").textContent=`+${xp} XP`;
    const ids=[["#finalCorrect","#finalCorrectLabel"],["#finalAccuracy","#finalAccuracyLabel"],["#finalStreak","#finalStreakLabel"]];
    ids.forEach(([valueId,labelId],i)=>{const d=(details&&details[i])||{value:"—",label:""};$(valueId).textContent=d.value==null?"—":String(d.value);$(labelId).textContent=d.label==null?"":String(d.label)});
    $("#resultTitle").textContent=title||"Partie terminée !";$("#resultMessage").textContent=message||"";show("result");
  }

  /* ---------- Memory 1V1 ---------- */
  function startMemory(pool){
    const config=memoryLevels[state.difficulty]||memoryLevels.all;
    const memoryPool=uniqueAnswerPool(pool);
    const imageQuestions=shuffle(memoryPool.filter(q=>q.image).slice());
    const compactQuestions=memoryPool.filter(q=>!q.image&&q.question.length<=170&&q.answer.length<=70);
    const textSource=compactQuestions.length>=config.pairs?compactQuestions:memoryPool.filter(q=>!q.image),textQuestions=balancedQuestions(textSource,textSource.length);
    const imageCount=Math.min(imageQuestions.length,config.pairs>=8?3:2);
    const pairs=[...imageQuestions.slice(0,imageCount),...textQuestions.slice(0,config.pairs-imageCount)];
    if(pairs.length<config.pairs){alert(`Le niveau ${config.label} exige ${config.pairs} paires (${config.pairs*2} tuiles). Sélectionne davantage de catégories.`);return}
    stopTimers();
    const cards=shuffle(pairs.flatMap((q,index)=>[
      {pair:index,type:"question",text:q.question,image:q.image||null,fallbackImage:null},{pair:index,type:"answer",text:q.answer,image:q.answerImage||portraits[q.answer]||null,fallbackImage:portraits[q.answer]||null}
    ]));
    Object.assign(state,{lastPlayed:"memory",memoryFirst:null,memoryLock:false,memoryPairs:0,memoryMoves:0,memorySeconds:0,memoryPlayer:0,memoryScores:[0,0],memoryCombo:0,score:0,correct:0,bestRun:0,xpEarned:0});
    const grid=$("#memoryGrid");grid.innerHTML="";grid.style.setProperty("--memory-columns",config.columns);grid.dataset.size=String(config.pairs);cards.forEach(card=>{
      const button=document.createElement("button");button.className="memory-card";button.dataset.pair=card.pair;button.setAttribute("aria-label","Carte masquée");button.innerHTML=`<span class="memory-face memory-back">★</span><span class="memory-face memory-front ${card.type==="answer"?"answer-card":""}"></span>`;button.querySelector(".memory-front").textContent=card.text;button.onclick=()=>flipMemory(button);grid.appendChild(button);
      if(card.image){const front=button.querySelector(".memory-front"),image=document.createElement("img");image.src=card.image;image.alt=`Illustration : ${card.text}`;image.loading="lazy";image.referrerPolicy="no-referrer";image.onerror=()=>{if(card.fallbackImage&&!image.dataset.fallback){image.dataset.fallback="true";image.src=card.fallbackImage}else image.remove()};front.appendChild(image)}
    });
    $("#memoryObjective").textContent=`Niveau ${config.label} • ${config.pairs*2} tuiles • associe chaque indice à sa réponse.`;$("#memoryMoves").textContent="0 COUP";$("#memoryTimer").textContent="0s";$("#memoryProgress").style.width="0%";updateDuelBoard();state.timer=setInterval(()=>{$("#memoryTimer").textContent=++state.memorySeconds+"s"},1000);show("memory");
  }
  function updateDuelBoard(){
    $("#playerOneScore").textContent=state.memoryScores[0];$("#playerTwoScore").textContent=state.memoryScores[1];$("#playerOne").classList.toggle("active",state.memoryPlayer===0);$("#playerTwo").classList.toggle("active",state.memoryPlayer===1);$("#turnIndicator").textContent=`Tour du Joueur ${state.memoryPlayer+1}${state.memoryCombo?` • Combo ×${state.memoryCombo+1}`:""}`
  }
  function flipMemory(card){
    if(state.memoryLock||card.classList.contains("flipped")||card.classList.contains("matched"))return;card.classList.add("flipped");
    if(!state.memoryFirst){state.memoryFirst=card;return}
    state.memoryMoves++;$("#memoryMoves").textContent=`${state.memoryMoves} COUP${state.memoryMoves>1?"S":""}`;const first=state.memoryFirst;state.memoryFirst=null;
    if(first.dataset.pair===card.dataset.pair){[first,card].forEach(tile=>{tile.classList.remove("flipped");tile.classList.add("matched");tile.disabled=true;tile.setAttribute("aria-label","Paire trouvée")});state.memoryPairs++;const base=(memoryLevels[state.difficulty]||memoryLevels.all).points;state.memoryScores[state.memoryPlayer]+=base+state.memoryCombo*25;state.memoryCombo++;const total=$("#memoryGrid").children.length/2;$("#memoryProgress").style.width=state.memoryPairs/total*100+"%";updateDuelBoard();beep(true);if(state.memoryPairs===total)setTimeout(()=>{if(screens.memory.classList.contains("active"))finishMemory(total)},450)}
    else{state.memoryLock=true;state.memoryCombo=0;beep(false);setTimeout(()=>{first.classList.remove("flipped");card.classList.remove("flipped");state.memoryPlayer=state.memoryPlayer===0?1:0;state.memoryLock=false;updateDuelBoard()},750)}
  }
  function finishMemory(total){
    stopTimers();const [one,two]=state.memoryScores,winner=one===two?"Égalité parfaite !":`Joueur ${one>two?1:2} remporte le duel !`;state.score=one+two;state.xpEarned=Math.max(25,Math.floor(state.score/8));stats.xp+=state.xpEarned;stats.games++,markPlayed();saveStats();
    setResult({title:winner,message:`${total} paires trouvées en ${state.memoryMoves} coups.`,score:state.score,xp:state.xpEarned,details:[{value:one,label:"JOUEUR 1"},{value:two,label:"JOUEUR 2"},{value:state.memorySeconds+"s",label:"TEMPS"}]});
  }

  /* ---------- Jeux arcade : contrat ctx ---------- */
  function stopArcade(){
    const session=state.arcade;if(!session)return;session.alive=false;
    session.timeouts.forEach(id=>clearTimeout(id));session.intervals.forEach(id=>clearInterval(id));session.keys.forEach(fn=>document.removeEventListener("keydown",fn));
    session.timeouts.clear();session.intervals.clear();session.keys=[];state.arcade=null;
  }
  function arcadeHud({label,score,timer,progress}={}){
    if(label!=null)setText("#arcadeLabel",String(label));
    if(score!=null){const el=$("#arcadeScore");if(el.textContent!==String(score)){el.textContent=String(score);popEl(el)}}
    if(timer!=null){const el=$("#arcadeTimer"),text=String(timer),m=/^(\d+)\s*s$/.exec(text);el.textContent=text;el.classList.toggle("danger",!!m&&Number(m[1])<=10)}
    if(progress!=null&&Number.isFinite(Number(progress)))$("#arcadeProgress").style.width=Math.max(0,Math.min(1,Number(progress)))*100+"%";
  }
  function startArcade(id){
    const game=GAMES.find(g=>g.id===id);if(!game)return;
    stopTimers();
    const stage=$("#arcadeStage"),root=document.createElement("div");root.className="arcade-body";root.dataset.game=game.id;stage.replaceChildren(root);
    screens.arcade.dataset.game=game.id;
    const session={id:game.id,alive:true,finished:false,timeouts:new Set,intervals:new Set,keys:[],streak:0};state.arcade=session;state.lastPlayed="arcade:"+game.id;
    $("#arcadeObjective").textContent=game.objective||"";
    $("#arcadeLabel").textContent=String(game.title||game.id).toUpperCase();$("#arcadeScore").textContent="0 POINT";$("#arcadeTimer").textContent="∞";$("#arcadeTimer").classList.remove("danger");$("#arcadeProgress").style.width="0%";
    const ctx={
      root,
      app:CONFIG.app||"",
      questions:BANK.map(q=>({...q,options:q.options.slice()})),
      shuffle:arr=>shuffle(arr),
      beep:ok=>{if(session.alive)beep(!!ok)},
      hud:(data)=>{if(session.alive)arcadeHud(data||{})},
      recordAnswer:ok=>{if(!session.alive)return;stats.answered++;if(ok){stats.correct++;session.streak++;stats.best=Math.max(stats.best,session.streak)}else session.streak=0},
      setTimeout:(fn,ms)=>{if(!session.alive)return 0;const handle=setTimeout(()=>{session.timeouts.delete(handle);if(session.alive)fn()},ms);session.timeouts.add(handle);return handle},
      setInterval:(fn,ms)=>{if(!session.alive)return 0;const handle=setInterval(()=>{if(session.alive)fn();else clearInterval(handle)},ms);session.intervals.add(handle);return handle},
      clearTimeout:handle=>{clearTimeout(handle);session.timeouts.delete(handle)},
      clearInterval:handle=>{clearInterval(handle);session.intervals.delete(handle)},
      onKey:fn=>{if(!session.alive||typeof fn!=="function")return;const listener=event=>{if(session.alive&&screens.arcade.classList.contains("active"))fn(event)};session.keys.push(listener);document.addEventListener("keydown",listener)},
      finish:(result={})=>{
        if(!session.alive||session.finished)return;session.finished=true;stopArcade();
        const score=Math.max(0,Math.round(Number(result.score)||0)),xp=Number.isFinite(Number(result.xp))&&result.xp!=null?Math.max(0,Math.round(Number(result.xp))):Math.max(10,Math.round(score/10));
        stats.xp+=xp;stats.games++,markPlayed();saveStats();
        setResult({title:result.title||game.title,message:result.message||"",score,xp,details:Array.isArray(result.details)?result.details.slice(0,3):[]});
      },
      reducedMotion:reducedMotion()
    };
    show("arcade");
    try{game.start(ctx)}catch(error){
      console.error(`Le jeu « ${game.id} » a planté au démarrage :`,error);stopArcade();
      const box=document.createElement("div");box.className="panel arcade-error";const h=document.createElement("h2"),p=document.createElement("p");h.textContent=labels.arcadeErrorTitle||"Oups, ce jeu n’a pas pu démarrer !";p.textContent="Reviens à l’accueil et essaie un autre mode.";box.append(h,p);const back=document.createElement("button");back.className="primary-btn";back.textContent="RETOUR À L'ACCUEIL";back.onclick=home;box.appendChild(back);root.replaceChildren(box);
    }
  }
  function renderGameCards(){
    const grid=$(".mode-grid");if(!grid)return;const memoryCard=grid.querySelector('[data-mode="memory"]');
    grid.querySelectorAll(".arcade-mode").forEach(card=>card.remove());
    GAMES.forEach(game=>{
      try{
        const card=document.createElement("button");card.type="button";card.className="mode-card arcade-mode";card.dataset.mode=game.id;if(game.color)card.style.setProperty("--mode-c",game.color);
        const icon=document.createElement("span");icon.className="mode-icon";icon.textContent=game.icon||"🎮";icon.setAttribute("aria-hidden","true");
        const text=document.createElement("span");text.className="mode-text";const small=document.createElement("small"),strong=document.createElement("strong"),em=document.createElement("em");small.textContent=game.small||"";strong.textContent=game.title||game.id;em.textContent=game.tagline||"";text.append(small,strong,em);
        const arrow=document.createElement("span");arrow.className="arrow";arrow.textContent="›";
        card.append(icon,text,arrow);card.onclick=()=>startArcade(game.id);grid.insertBefore(card,memoryCard||null);
      }catch(error){console.error(`Carte du jeu « ${game&&game.id} » impossible à afficher :`,error)}
    });
  }

  /* ---------- Navigation ---------- */
  function stopTimers(){clearInterval(state.timer);clearInterval(state.questionClock);state.timer=null;state.questionClock=null;stopArcade()}
  function home(){stopTimers();show("home")}
  function replay(){if(state.lastPlayed.startsWith("arcade:"))startArcade(state.lastPlayed.slice(7));else{state.mode=state.lastPlayed;start()}}

  function applyTexts(){
    const count=fr(META.count);
    if(META.count>0){setText("#heroText",fill(labels.hero||"{count} questions",{count}));setText("#footerCount",count)}
    setText("#leaderboardButtonLabel",labels.leaderboardButton);
    setText("#classicLeaderboardTitle",labels.leaderboardTitle);
    setText("#memoryLabel",(labels.memoryHead||modeNames.memory).toUpperCase());
    const power=labels.powerups||{};[["#fiftyButton",power.fifty],["#skipButton",power.skip],["#doubleKiButton",power.double]].forEach(([sel,text])=>{const b=$(sel);if(b&&text){b.replaceChildren(document.createTextNode(text+" "));const n=document.createElement("b");n.textContent="1";b.appendChild(n)}});
  }

  try{renderGameCards()}catch(error){console.error("Rendu des cartes arcade impossible :",error)}
  $$('.mode-card[data-mode="classic"],.mode-card[data-mode="memory"]').forEach(b=>b.onclick=()=>setup(b.dataset.mode));
  $$('[data-back]').forEach(b=>b.onclick=home);$("#homeButton").onclick=home;$("#leaderboardButton").onclick=()=>{renderClassicLeaderboard();show("leaderboard")};
  $("#quitButton").onclick=home;$("#memoryQuitButton").onclick=home;$("#arcadeQuitButton").onclick=home;$("#resultHomeButton").onclick=home;$("#replayButton").onclick=replay;$("#startButton").onclick=start;$("#nextButton").onclick=next;$("#fiftyButton").onclick=useFifty;$("#skipButton").onclick=useSkip;$("#doubleKiButton").onclick=useDoubleKi;
  $$("[data-difficulty]").forEach(b=>b.onclick=()=>{$$("[data-difficulty]").forEach(x=>x.classList.remove("selected"));b.classList.add("selected");state.difficulty=b.dataset.difficulty;updateMemoryDifficulty()});
  $("#questionCountRange").oninput=event=>setQuestionCount(event.target.value);
  $("#selectAllCategories").onclick=()=>setAllCategories(true);$("#clearCategories").onclick=()=>setAllCategories(false);$("#resetFilters").onclick=resetSetupFilters;
  $$('[data-leaderboard]').forEach(b=>b.onclick=()=>renderClassicLeaderboard(b.dataset.leaderboard));
  $("#soundButton").onclick=()=>{state.sound=!state.sound;$("#soundButton").textContent=state.sound?"🔊":"🔇"};
  $("#questionImage").onclick=()=>$("#questionImage").classList.toggle("zoomed");
  applyTexts();buildCategories();updateStats();
})();
