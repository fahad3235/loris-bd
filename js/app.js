"use strict";
/* Loris BD — offline bilingual field guide to the Bengal slow loris.
   Facts checked 2026-12-13 against IUCN/Wikipedia/PMC sources (see README).
   No network requests; all data stays in localStorage. */
const SPECIES=[
{id:"bengal",sci:"Nycticebus bengalensis",status:"bd",len:[26,38],wt:[1,2.1],
 en:"Bengal Slow Loris",bn:"লজ্জাবতী বানর",
 enD:"The only slow loris of Bangladesh and the largest of all slow lorises. Grey-brown to pale buff, dark stripe down the back, round head, huge forward eyes, almost no tail. Nocturnal and tree-dwelling in the hill forests of the north-east and south-east (e.g. Lawachara).",
 bnD:"বাংলাদেশের একমাত্র স্লো লরিস এবং সব স্লো লরিসের মধ্যে সবচেয়ে বড়। ধূসর-বাদামি রঙ, পিঠে গাঢ় ডোরা, গোল মাথা, বড় বড় চোখ, প্রায় লেজ নেই। উত্তর-পূর্ব ও দক্ষিণ-পূর্বের পাহাড়ি বনে (যেমন লাউয়াছড়া) রাতে গাছে থাকে।"},
{id:"pygmy",sci:"Nycticebus pygmaeus",status:"neighbour",len:[15,25],wt:[0.3,0.5],
 en:"Pygmy Slow Loris",bn:"পিগমি স্লো লরিস",
 enD:"A much smaller, more orange-red cousin from Vietnam, Laos, Cambodia and southern China. NOT found in Bangladesh — it is the species most often confused with the Bengal in photos and in the illegal pet trade. Under 500 g as an adult.",
 bnD:"ভিয়েতনাম, লাওস, কম্বোডিয়া ও দক্ষিণ চীনের অনেক ছোট, বেশি কমলা-লাল আত্মীয়। বাংলাদেশে পাওয়া যায় না — ছবিতে ও অবৈধ পোষা-প্রাণী ব্যবসায় এটাকেই সবচেয়ে বেশি বাংলার লরিস ভেবে ভুল হয়। প্রাপ্তবয়স্ক ওজন ৫০০ গ্রামের কম।"},
{id:"slender",sci:"Loris lydekkerianus",status:"neighbour",len:[18,26],wt:[0.18,0.35],
 en:"Grey Slender Loris",bn:"সরু লরিস",
 enD:"A slim, long-limbed loris of India and Sri Lanka with a pointed muzzle. NOT found in Bangladesh. Included so a slender, pointy-faced animal in a photo is never mislabelled as Bangladesh's stocky, round-faced Bengal slow loris.",
 bnD:"ভারত ও শ্রীলঙ্কার সরু, লম্বা হাত-পাওয়ালা লরিস, মুখ সূচালো। বাংলাদেশে পাওয়া যায় না। ছবিতে সরু সূচালো মুখের প্রাণীকে যেন বাংলাদেশের গোলমুখো লজ্জাবতী বানর বলে ভুল না হয়, সেজন্যই এটি রাখা।"}];
const FACTS=[
{v:"26–38 cm",en:"head-to-tail length — the largest slow loris",bn:"মাথা থেকে লেজের দৈর্ঘ্য — সবচেয়ে বড় স্লো লরিস"},
{v:"1–2.1 kg",en:"adult weight, about a small house cat",bn:"প্রাপ্তবয়স্ক ওজন, ছোট বিড়ালের মতো"},
{v:"EN",en:"IUCN Red List: Endangered (assessed 2020)",bn:"IUCN লাল তালিকা: বিপন্ন (মূল্যায়ন ২০২০)"},
{v:"CITES I",en:"Appendix I — international trade in wild specimens prohibited",bn:"পরিশিষ্ট I — বন্য প্রাণীর আন্তর্জাতিক বাণিজ্য নিষিদ্ধ"},
{v:"~20 yrs",en:"can live up to about 20 years",bn:"প্রায় ২০ বছর পর্যন্ত বাঁচতে পারে"},
{v:"2001",en:"recognised as its own species (was a subspecies before)",bn:"আলাদা প্রজাতি হিসেবে স্বীকৃতি (আগে উপপ্রজাতি ছিল)"}];
const TIMELINE=[
{y:"1800",en:"Described by French naturalist Lacépède.",bn:"ফরাসি প্রকৃতিবিদ লাসেপেদ বর্ণনা করেন।"},
{y:"2001",en:"Raised from subspecies to full species Nycticebus bengalensis.",bn:"উপপ্রজাতি থেকে পূর্ণ প্রজাতি Nycticebus bengalensis হয়।"},
{y:"2020",en:"IUCN assesses it Endangered; suspected decline over 50% across generations.",bn:"IUCN বিপন্ন ঘোষণা করে; প্রজন্মজুড়ে ৫০%-এর বেশি হ্রাসের আশঙ্কা।"}];
const QUIZ=[
{qEn:"What is the Bengal slow loris called in Bangla?",qBn:"বাংলায় বেঙ্গল স্লো লরিসকে কী বলে?",opts:["লজ্জাবতী বানর","হনুমান","উল্লুক","বানর"],a:0,whyEn:"Lajjabati banor — 'shy monkey', for covering its face in light.",whyBn:"লজ্জাবতী বানর — আলোতে মুখ ঢেকে ফেলে বলে।"},
{qEn:"How big is an adult Bengal slow loris?",qBn:"প্রাপ্তবয়স্ক লজ্জাবতী বানর কত বড়?",opts:["26–38 cm, 1–2.1 kg","60–80 cm, 8 kg","10 cm, 100 g","1 m, 15 kg"],a:0,whyEn:"The largest slow loris, yet only cat-sized.",whyBn:"সবচেয়ে বড় স্লো লরিস, তবু বিড়ালের আকারের।"},
{qEn:"Slow lorises are famous among primates because they…",qBn:"প্রাইমেটদের মধ্যে স্লো লরিস বিখ্যাত কারণ তারা…",opts:["are venomous","can fly","swim oceans","hibernate"],a:0,whyEn:"The only primates confirmed to produce venom.",whyBn:"বিষ তৈরি করে বলে নিশ্চিত একমাত্র প্রাইমেট।"},
{qEn:"Where does the venom come from?",qBn:"বিষ কোথা থেকে আসে?",opts:["A gland inside the elbow, mixed with saliva","Its tail","Its fur","Its eyes"],a:0,whyEn:"It licks the brachial gland and bites with its toothcomb.",whyBn:"কনুইয়ের ভেতরের গ্রন্থি চেটে দাঁত দিয়ে কামড়ায়।"},
{qEn:"When is it active?",qBn:"কখন সক্রিয় থাকে?",opts:["At night, in trees","At noon, on the ground","Only in winter","Only at dawn in water"],a:0,whyEn:"Strictly nocturnal and arboreal.",whyBn:"সম্পূর্ণ নিশাচর ও বৃক্ষবাসী।"},
{qEn:"What does it mostly eat?",qBn:"প্রধানত কী খায়?",opts:["Tree gum and sap, fruit, insects","Fish","Grass only","Other monkeys"],a:0,whyEn:"A specialist gum-eater; it gouges bark with its toothcomb.",whyBn:"গাছের আঠা-খাওয়ায় বিশেষজ্ঞ; দাঁত দিয়ে বাকল খুঁড়ে।"},
{qEn:"Its IUCN status is…",qBn:"IUCN অবস্থা হলো…",opts:["Endangered","Least Concern","Extinct","Data Deficient"],a:0,whyEn:"Endangered since the 2020 assessment.",whyBn:"২০২০ সালের মূল্যায়ন থেকে বিপন্ন।"},
{qEn:"Which loris actually lives in Bangladesh?",qBn:"কোন লরিস সত্যিই বাংলাদেশে থাকে?",opts:["Bengal slow loris","Pygmy slow loris","Grey slender loris","All three"],a:0,whyEn:"Only Nycticebus bengalensis; the others are neighbours.",whyBn:"শুধু Nycticebus bengalensis; বাকিরা প্রতিবেশী দেশের।"},
{qEn:"Biggest threats today?",qBn:"আজ সবচেয়ে বড় হুমকি?",opts:["Forest loss, hunting, pet & medicine trade","Too much rain","Tourists taking photos","Monkeys"],a:0,whyEn:"Habitat loss plus illegal hunting and trade.",whyBn:"বাসস্থান ধ্বংস, শিকার ও অবৈধ বাণিজ্য।"},
{qEn:"You find one for sale online. Best action?",qBn:"অনলাইনে বিক্রির জন্য দেখলে সেরা কাজ?",opts:["Never buy; report it — trade is illegal","Buy and release it","Keep it as a pet","Feed it and film it"],a:0,whyEn:"CITES Appendix I and protected by Bangladeshi law.",whyBn:"CITES পরিশিষ্ট I এবং বাংলাদেশের আইনে সুরক্ষিত।"}];
const T={
en:{sub:"The shy monkey of the night forest — offline field guide",guide:"Guide",compare:"Compare",identify:"Identify",planner:"Night Watch",log:"Sightings",quiz:"Quiz",
foot:"Loris BD · Works fully offline · Your sightings never leave this device · Never buy, touch or keep a loris — it is endangered, venomous and protected by law.",
guideH:"Meet the Bengal slow loris",guideP:"Nycticebus bengalensis — লজ্জাবতী বানর, the 'shy monkey'. A slow, silent, big-eyed primate of Bangladesh's north-eastern and south-eastern hill forests. It sleeps curled in dense foliage by day and moves hand-over-hand through the canopy at night, never leaping.",
venomH:"⚠ Venomous — look, never touch",venomP:"Slow lorises are the only primates confirmed to produce venom. Threatened, it raises its arms, licks the brachial gland inside each elbow, mixes the secretion with saliva and bites. The bite is painful, slow to heal and can cause severe swelling or anaphylactic shock. Admire from a distance; never handle a wild or traded loris.",
dietH:"What it eats",dietP:"Mostly tree gum and sap gouged from bark with its toothcomb, plus nectar, fruit, insects, snails and birds' eggs. Continuous canopy matters: gaps it cannot cross isolate it.",
threatH:"Why it is disappearing",threatP:"Forest loss, illegal hunting, and demand for the exotic pet trade and traditional medicine. Camera-trap studies find previously suitable habitats now empty. It is protected under Bangladeshi wildlife law and CITES Appendix I.",
factsH:"Verified facts",timeH:"Timeline",
search:"Search name / scientific name…",all:"All",inbd:"In Bangladesh",neighbour:"Not in Bangladesh",len:"Length",wt:"Weight",noRes:"No match. Try another search.",
idH:"Is it a Bengal slow loris?",idP:"Answer three field questions. This ranks the three lorises in this guide — a photo ID is never certain, and only the Bengal lives in Bangladesh.",
size:"Size",sizeBig:"Big & stocky (1 kg+)",sizeSmall:"Small (under 500 g)",sizeSlim:"Slim, long limbs",
face:"Face",faceRound:"Round, flat face, huge eyes",facePoint:"Pointed muzzle",faceOrange:"Round face, orange-red fur",
tail:"Tail",tailNone:"Almost no tail",tailShort:"Short tail stub",
best:"Best match",score:"match score",
planH:"Night-watch planner",planP:"Lorises are easiest to spot on dark, quiet nights under continuous canopy. Score your planned night — then go with a local guide, red-filter torch, and no flash photography.",
moon:"Moonlight (%)",season:"Season",winter:"Winter (dry)",summer:"Summer / monsoon",other:"Other months",
canopy:"Canopy",canopyFull:"Continuous canopy",canopyGap:"Broken / edge forest",
planBtn:"Score my night",excellent:"Excellent",good:"Good",fair:"Fair",poor:"Poor",
nights:"suggested nights to try",planTip:"Move slowly, listen for rustling and gum-feeding, scan for eyeshine. Never bait, chase or shine white light in its face.",
logH:"My sightings",logP:"Private log on this device only. Never share exact locations of a traded species publicly.",
date:"Date",place:"Place (forest / area)",species:"Species",unknown:"Unknown / unsure",note:"Note (optional)",add:"Add sighting",
empty:"No sightings yet. Your first night walk awaits.",del:"Delete",export:"Export JSON",import:"Import JSON",erase:"Erase all",
eraseHint:"Type DELETE to erase",errDate:"Enter a real date, not in the future.",errPlace:"Place needs at least 2 characters.",
errImport:"That file is not a valid Loris BD export.",errErase:"Type DELETE exactly to erase.",imported:"Imported.",erased:"All sightings erased.",added:"Sighting saved.",
qof:"Question",of:"of",bestScore:"Best score",restart:"Play again"},
bn:{sub:"রাতের বনের লাজুক বানর — অফলাইন ফিল্ড গাইড",guide:"গাইড",compare:"তুলনা",identify:"শনাক্ত",planner:"রাতের পর্যবেক্ষণ",log:"দেখার তালিকা",quiz:"কুইজ",
foot:"Loris BD · সম্পূর্ণ অফলাইনে চলে · আপনার তথ্য এই ডিভাইসেই থাকে · লরিস কিনবেন না, ছোঁবেন না, পুষবেন না — এটি বিপন্ন, বিষধর ও আইনে সুরক্ষিত।",
guideH:"লজ্জাবতী বানরের পরিচয়",guideP:"Nycticebus bengalensis — লজ্জাবতী বানর। বাংলাদেশের উত্তর-পূর্ব ও দক্ষিণ-পূর্ব পাহাড়ি বনের ধীর, নীরব, বড় চোখের প্রাইমেট। দিনে ঘন পাতায় গুটিয়ে ঘুমায়, রাতে ডাল ধরে ধরে চলে — কখনো লাফ দেয় না।",
venomH:"⚠ বিষধর — দেখুন, ছোঁবেন না",venomP:"স্লো লরিসই বিষ তৈরি করে বলে নিশ্চিত একমাত্র প্রাইমেট। ভয় পেলে হাত তুলে কনুইয়ের ভেতরের গ্রন্থি চাটে, লালার সঙ্গে মিশিয়ে কামড়ায়। কামড় যন্ত্রণাদায়ক, সারতে দেরি হয়, গুরুতর ফোলা বা অ্যানাফিল্যাকটিক শক হতে পারে। দূর থেকে দেখুন; বন্য বা বিক্রির লরিস কখনো ধরবেন না।",
dietH:"কী খায়",dietP:"প্রধানত দাঁত দিয়ে বাকল খুঁড়ে গাছের আঠা ও রস, সঙ্গে মধু, ফল, পোকা, শামুক ও পাখির ডিম। টানা ছাউনি জরুরি: পার হতে না পারা ফাঁক তাকে আলাদা করে ফেলে।",
threatH:"কেন হারিয়ে যাচ্ছে",threatP:"বন ধ্বংস, অবৈধ শিকার, পোষা প্রাণী ও ঐতিহ্যবাহী ওষুধের চাহিদা। ক্যামেরা-ট্র্যাপ গবেষণায় আগের উপযুক্ত বন এখন খালি পাওয়া যাচ্ছে। বাংলাদেশের বন্যপ্রাণী আইন ও CITES পরিশিষ্ট I-এ সুরক্ষিত।",
factsH:"যাচাই করা তথ্য",timeH:"সময়রেখা",
search:"নাম / বৈজ্ঞানিক নাম খুঁজুন…",all:"সব",inbd:"বাংলাদেশে আছে",neighbour:"বাংলাদেশে নেই",len:"দৈর্ঘ্য",wt:"ওজন",noRes:"কোনো মিল নেই। অন্য কিছু খুঁজুন।",
idH:"এটি কি লজ্জাবতী বানর?",idP:"তিনটি প্রশ্নের উত্তর দিন। এই গাইডের তিন লরিসকে সাজিয়ে দেবে — ছবি থেকে শনাক্ত কখনো নিশ্চিত নয়, আর বাংলাদেশে থাকে শুধু লজ্জাবতী বানরই।",
size:"আকার",sizeBig:"বড় ও গাট্টাগোট্টা (১ কেজি+)",sizeSmall:"ছোট (৫০০ গ্রামের কম)",sizeSlim:"সরু, লম্বা হাত-পা",
face:"মুখ",faceRound:"গোল, চ্যাপ্টা মুখ, বড় চোখ",facePoint:"সূচালো মুখ",faceOrange:"গোল মুখ, কমলা-লাল লোম",
tail:"লেজ",tailNone:"প্রায় লেজ নেই",tailShort:"ছোট লেজের গোড়া",
best:"সেরা মিল",score:"মিলের স্কোর",
planH:"রাতের পর্যবেক্ষণ পরিকল্পনা",planP:"অন্ধকার, শান্ত রাতে টানা ছাউনির নিচে লরিস দেখা সহজ। আপনার রাতের স্কোর দেখুন — তারপর স্থানীয় গাইড, লাল ফিল্টারের টর্চ নিয়ে যান, ফ্ল্যাশ ছবি নয়।",
moon:"চাঁদের আলো (%)",season:"ঋতু",winter:"শীত (শুষ্ক)",summer:"গ্রীষ্ম / বর্ষা",other:"অন্য মাস",
canopy:"ছাউনি",canopyFull:"টানা ছাউনি",canopyGap:"ভাঙা / বনের কিনারা",
planBtn:"আমার রাতের স্কোর",excellent:"চমৎকার",good:"ভালো",fair:"মোটামুটি",poor:"খারাপ",
nights:"চেষ্টার জন্য প্রস্তাবিত রাত",planTip:"ধীরে চলুন, পাতার শব্দ শুনুন, চোখের ঝিলিক খুঁজুন। খাবার দিয়ে ডাকবেন না, তাড়া করবেন না, মুখে সাদা আলো ফেলবেন না।",
logH:"আমার দেখার তালিকা",logP:"শুধু এই ডিভাইসে ব্যক্তিগত তালিকা। ব্যবসায়িক প্রজাতির সঠিক অবস্থান প্রকাশ্যে শেয়ার করবেন না।",
date:"তারিখ",place:"জায়গা (বন / এলাকা)",species:"প্রজাতি",unknown:"অজানা / অনিশ্চিত",note:"নোট (ঐচ্ছিক)",add:"যোগ করুন",
empty:"এখনো কিছু দেখেননি। প্রথম রাতের হাঁটা অপেক্ষা করছে।",del:"মুছুন",export:"JSON রপ্তানি",import:"JSON আমদানি",erase:"সব মুছুন",
eraseHint:"মুছতে DELETE লিখুন",errDate:"সঠিক তারিখ দিন, ভবিষ্যতের নয়।",errPlace:"জায়গার নাম অন্তত ২ অক্ষর।",
errImport:"এটি বৈধ Loris BD রপ্তানি নয়।",errErase:"মুছতে হুবহু DELETE লিখুন।",imported:"আমদানি হয়েছে।",erased:"সব মুছে গেছে।",added:"সংরক্ষিত হয়েছে।",
qof:"প্রশ্ন",of:"এর মধ্যে",bestScore:"সেরা স্কোর",restart:"আবার খেলুন"}};
function bnNum(s,lang){s=String(s);if(lang!=="bn")return s;return s.replace(/[0-9]/g,d=>"০১২৩৪৫৬৭৮৯"[+d]);}
function searchSpecies(q,filter){q=String(q||"").trim().toLowerCase();
 return SPECIES.filter(s=>(!filter||filter==="all"||s.status===filter)&&
  (!q||s.en.toLowerCase().includes(q)||s.bn.includes(q)||s.sci.toLowerCase().includes(q)));}
function identify(size,face,tail){
 const pts={bengal:0,pygmy:0,slender:0};
 if(size==="big")pts.bengal+=3; if(size==="small")pts.pygmy+=3; if(size==="slim")pts.slender+=3;
 if(face==="round")pts.bengal+=3; if(face==="orange")pts.pygmy+=3; if(face==="point")pts.slender+=3;
 if(tail==="none"){pts.bengal+=2;pts.pygmy+=1;} if(tail==="short")pts.slender+=2;
 return SPECIES.map(s=>({id:s.id,score:pts[s.id]})).sort((a,b)=>b.score-a.score);}
function nightScore(moon,season,canopy){moon=+moon;
 if(!Number.isFinite(moon)||moon<0||moon>100)return null;
 if(!["winter","summer","other"].includes(season))return null;
 if(!["full","gap"].includes(canopy))return null;
 let score=Math.round(100-moon*0.6+(season==="winter"?10:season==="summer"?-20:0)+(canopy==="full"?10:-15));
 score=Math.max(0,Math.min(100,score));
 const band=score>=80?"excellent":score>=60?"good":score>=40?"fair":"poor";
 const nights=score>=80?1:score>=60?2:score>=40?4:7;
 return{score,band,nights};}
function validDateStr(s,today){if(!/^\d{4}-\d{2}-\d{2}$/.test(s||""))return false;
 const d=new Date(s+"T00:00:00Z");if(isNaN(d)||d.toISOString().slice(0,10)!==s)return false;
 return s<=today;}
function validateSighting(v,today){
 if(!v||!validDateStr(v.date,today))return"date";
 if(!v.place||String(v.place).trim().length<2)return"place";
 if(![...SPECIES.map(s=>s.id),"unknown"].includes(v.species))return"species";
 return null;}
function parseImport(text){let v;try{v=JSON.parse(text);}catch{return null;}
 if(!Array.isArray(v))return null;
 for(const r of v){if(validateSighting(r,"9999-12-31"))return null;}
 return v.map(r=>({date:r.date,place:String(r.place).trim(),species:r.species,note:String(r.note||"")}));}
function quizScore(answers){return QUIZ.reduce((n,q,i)=>n+(answers[i]===q.a?1:0),0);}
if(typeof module!=="undefined")module.exports={SPECIES,FACTS,TIMELINE,QUIZ,T,bnNum,searchSpecies,identify,nightScore,validDateStr,validateSighting,parseImport,quizScore};
if(typeof document!=="undefined"){
let lang=localStorage.getItem("loris-lang")||"en",tab=0,quiz={i:0,answers:[],done:false};
let sightings=[];try{sightings=JSON.parse(localStorage.getItem("loris-sightings")||"[]");if(!Array.isArray(sightings))sightings=[];}catch{sightings=[];}
const $=id=>document.getElementById(id),t=()=>T[lang],N=s=>bnNum(s,lang);
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const spName=id=>{const s=SPECIES.find(x=>x.id===id);return s?(lang==="bn"?s.bn:s.en):t().unknown;};
function save(){localStorage.setItem("loris-sightings",JSON.stringify(sightings));}
function render(){document.documentElement.lang=lang==="bn"?"bn":"en";
 $("hSub").textContent=t().sub;$("foot").textContent=t().foot;$("langBtn").textContent=lang==="en"?"বাংলা":"English";
 const tabs=[t().guide,t().compare,t().identify,t().planner,t().log,t().quiz];
 $("tabs").innerHTML=tabs.map((x,i)=>`<button data-tab="${i}" class="${i===tab?"on":""}">${x}</button>`).join("");
 document.querySelectorAll("[data-tab]").forEach(b=>b.onclick=()=>{tab=+b.dataset.tab;render();});
 [vGuide,vCompare,vIdentify,vPlanner,vLog,vQuiz][tab]();}
function vGuide(){$("app").innerHTML=`<h2>${t().guideH}</h2><p>${t().guideP}</p>
 <div class="card"><h3>${t().venomH}</h3><p>${t().venomP}</p></div>
 <div class="grid" style="margin-top:1rem"><div class="card"><h3>${t().dietH}</h3><p>${t().dietP}</p></div>
 <div class="card"><h3>${t().threatH}</h3><p>${t().threatP}</p></div></div>
 <h3>${t().factsH}</h3><div class="grid">${FACTS.map(f=>`<div class="card"><div class="big">${N(f.v)}</div><div>${lang==="bn"?f.bn:f.en}</div></div>`).join("")}</div>
 <h3>${t().timeH}</h3><div class="timeline">${TIMELINE.map(x=>`<div><strong>${N(x.y)}</strong> — ${lang==="bn"?x.bn:x.en}</div>`).join("")}</div>`;}
function vCompare(){$("app").innerHTML=`<h2>${t().compare}</h2>
 <input id="q" placeholder="${t().search}" aria-label="${t().search}">
 <div class="row">${[["all",t().all],["bd",t().inbd],["neighbour",t().neighbour]].map(([v,l],i)=>`<button data-f="${v}" class="${i===0?"on":""}">${l}</button>`).join("")}</div>
 <div id="list" class="grid" style="margin-top:1rem"></div>`;
 let filter="all";
 const draw=()=>{const r=searchSpecies($("q").value,filter);
  $("list").innerHTML=r.length?r.map(s=>`<div class="card"><h3>${lang==="bn"?s.bn:s.en}</h3>
   <div class="sci">${s.sci}</div>
   <span class="tag ${s.status==="bd"?"ok":"warn"}">${s.status==="bd"?t().inbd:t().neighbour}</span>
   <div>${t().len}: ${N(s.len[0])}–${N(s.len[1])} cm</div><div class="bar"><i style="width:${s.len[1]/38*100}%"></i></div>
   <div>${t().wt}: ${N(s.wt[0])}–${N(s.wt[1])} kg</div><div class="bar"><i style="width:${s.wt[1]/2.1*100}%"></i></div>
   <p>${lang==="bn"?s.bnD:s.enD}</p></div>`).join(""):`<p class="muted">${t().noRes}</p>`;};
 $("q").oninput=draw;
 document.querySelectorAll("[data-f]").forEach(b=>b.onclick=()=>{filter=b.dataset.f;
  document.querySelectorAll("[data-f]").forEach(x=>x.classList.toggle("on",x===b));draw();});
 draw();}
function vIdentify(){$("app").innerHTML=`<h2>${t().idH}</h2><p>${t().idP}</p><div class="card">
 <label>${t().size}</label><select id="size"><option value="big">${t().sizeBig}</option><option value="small">${t().sizeSmall}</option><option value="slim">${t().sizeSlim}</option></select>
 <label>${t().face}</label><select id="face"><option value="round">${t().faceRound}</option><option value="orange">${t().faceOrange}</option><option value="point">${t().facePoint}</option></select>
 <label>${t().tail}</label><select id="tail"><option value="none">${t().tailNone}</option><option value="short">${t().tailShort}</option></select>
 <div id="res"></div></div>`;
 const draw=()=>{const r=identify($("size").value,$("face").value,$("tail").value);
  $("res").innerHTML=r.map((x,i)=>{const s=SPECIES.find(y=>y.id===x.id);
   return `<div class="card" style="margin-top:.6rem"><h3>${i===0?t().best+": ":""}${lang==="bn"?s.bn:s.en}</h3>
   <div class="sci">${s.sci}</div><span class="tag ${s.status==="bd"?"ok":"warn"}">${s.status==="bd"?t().inbd:t().neighbour}</span>
   <div>${t().score}: ${N(x.score)}/8</div><div class="bar"><i style="width:${x.score/8*100}%"></i></div></div>`;}).join("");};
 ["size","face","tail"].forEach(id=>$(id).onchange=draw);draw();}
function vPlanner(){$("app").innerHTML=`<h2>${t().planH}</h2><p>${t().planP}</p><div class="card">
 <label>${t().moon}</label><input id="moon" type="number" min="0" max="100" value="10">
 <label>${t().season}</label><select id="season"><option value="winter">${t().winter}</option><option value="other">${t().other}</option><option value="summer">${t().summer}</option></select>
 <label>${t().canopy}</label><select id="canopy"><option value="full">${t().canopyFull}</option><option value="gap">${t().canopyGap}</option></select>
 <button id="go">${t().planBtn}</button><div id="out" style="margin-top:1rem"></div></div>`;
 const draw=()=>{const r=nightScore($("moon").value,$("season").value,$("canopy").value);
  $("out").innerHTML=r?`<div class="big">${N(r.score)}/100</div><div>${t()[r.band]} · ${N(r.nights)} ${t().nights}</div>
   <div class="bar"><i style="width:${r.score}%"></i></div><p class="muted">${t().planTip}</p>`
   :`<p class="err">${t().moon}: 0–100</p>`;};
 $("go").onclick=draw;["moon","season","canopy"].forEach(id=>$(id).onchange=draw);draw();}
function vLog(){const today=new Date().toISOString().slice(0,10);
 $("app").innerHTML=`<h2>${t().logH}</h2><p class="muted">${t().logP}</p><div class="card">
 <label>${t().date}</label><input id="d" type="date" max="${today}">
 <label>${t().place}</label><input id="p" placeholder="Lawachara">
 <label>${t().species}</label><select id="s">${SPECIES.map(s=>`<option value="${s.id}">${lang==="bn"?s.bn:s.en}</option>`).join("")}<option value="unknown">${t().unknown}</option></select>
 <label>${t().note}</label><input id="n">
 <button id="add">${t().add}</button><div class="err" id="err"></div><div class="okmsg" id="ok"></div></div>
 <div id="list" style="margin-top:1rem"></div>
 <div class="card" style="margin-top:1rem"><div class="row"><button id="exp">${t().export}</button>
 <label style="flex:1">${t().import}<input id="imp" type="file" accept=".json,application/json"></label></div>
 <label>${t().eraseHint}</label><input id="del"><button id="erase">${t().erase}</button></div>`;
 const draw=()=>{$("list").innerHTML=sightings.length?sightings.map((r,i)=>`<div class="card" style="margin:.5rem 0">
   <strong>${N(r.date)}</strong> · ${esc(r.place)} · ${esc(spName(r.species))}${r.note?` · ${esc(r.note)}`:""}
   <button data-del="${i}" style="float:right">${t().del}</button></div>`).join("")
  :`<p class="muted">${t().empty}</p>`;
  document.querySelectorAll("[data-del]").forEach(b=>b.onclick=()=>{sightings.splice(+b.dataset.del,1);save();draw();});};
 $("add").onclick=()=>{const v={date:$("d").value,place:$("p").value.trim(),species:$("s").value,note:$("n").value.trim()};
  const bad=validateSighting(v,today);
  if(bad){$("err").textContent=bad==="place"?t().errPlace:t().errDate;$("ok").textContent="";return;}
  sightings.unshift(v);save();draw();$("err").textContent="";$("ok").textContent=t().added;};
 $("exp").onclick=()=>{const a=document.createElement("a");
  a.href=URL.createObjectURL(new Blob([JSON.stringify(sightings,null,2)],{type:"application/json"}));
  a.download="loris-bd-sightings.json";a.click();URL.revokeObjectURL(a.href);};
 $("imp").onchange=async()=>{const f=$("imp").files[0];if(!f)return;
  const v=parseImport(await f.text());
  if(!v){$("err").textContent=t().errImport;return;}
  sightings=v;save();draw();$("ok").textContent=t().imported;};
 $("erase").onclick=()=>{if($("del").value!=="DELETE"){$("err").textContent=t().errErase;return;}
  sightings=[];save();draw();$("ok").textContent=t().erased;};
 draw();}
function vQuiz(){const best=+localStorage.getItem("loris-best")||0;
 if(quiz.done){const sc=quizScore(quiz.answers);if(sc>best)localStorage.setItem("loris-best",sc);
  $("app").innerHTML=`<h2>${t().quiz}</h2><div class="card"><div class="big">${N(sc)}/${N(QUIZ.length)}</div>
  <div>${t().bestScore}: ${N(Math.max(best,sc))}</div>
  ${QUIZ.map((q,i)=>`<p>${quiz.answers[i]===q.a?"✓":"✕"} ${lang==="bn"?q.qBn:q.qEn}<br><span class="muted">${lang==="bn"?q.whyBn:q.whyEn}</span></p>`).join("")}
  <button id="re">${t().restart}</button></div>`;
  $("re").onclick=()=>{quiz={i:0,answers:[],done:false};render();};return;}
 const q=QUIZ[quiz.i];
 $("app").innerHTML=`<h2>${t().quiz}</h2><p class="muted">${t().qof} ${N(quiz.i+1)} ${t().of} ${N(QUIZ.length)} · ${t().bestScore}: ${N(best)}</p>
 <div class="card"><h3>${lang==="bn"?q.qBn:q.qEn}</h3>
 ${q.opts.map((o,i)=>`<button class="quizopt" data-o="${i}">${N(o)}</button>`).join("")}</div>`;
 document.querySelectorAll("[data-o]").forEach(b=>b.onclick=()=>{quiz.answers[quiz.i]=+b.dataset.o;quiz.i++;
  if(quiz.i>=QUIZ.length)quiz.done=true;render();});}
$("langBtn").onclick=()=>{lang=lang==="en"?"bn":"en";localStorage.setItem("loris-lang",lang);render();};
render();
}
