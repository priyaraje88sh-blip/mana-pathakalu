// మన పథకాలు - ఉద్యోగాలు, భూమి, నా పత్రాలు
// రూల్ 1: ఏ డేటా మనకు రాదు. రెజ్యూమ్, పత్రాలు అన్నీ యూజర్ ఫోన్‌లోనే (localStorage / IndexedDB).

const JOB_BOARDS = [
  { e:"🏛️", n:"APPSC (ఆంధ్ర గ్రూప్ 1, 2, 3, 4)", q:["degree","inter"], who:"ఆంధ్ర ప్రభుత్వ ఆఫీస్ ఉద్యోగాలు", link:"https://psc.ap.gov.in/", lt:"APPSC అధికారిక సైట్" },
  { e:"🏛️", n:"TGPSC (తెలంగాణ గ్రూప్ 1, 2, 3, 4)", q:["degree","inter"], who:"తెలంగాణ ప్రభుత్వ ఆఫీస్ ఉద్యోగాలు", link:"", lt:"Google లో 'TGPSC' అని సెర్చ్ చేసి .gov.in తో ముగిసే సైట్ మాత్రమే ఓపెన్ చేయండి" },
  { e:"👮", n:"ఆంధ్ర పోలీస్ (SLPRB)", q:["inter","degree"], who:"కానిస్టేబుల్, SI ఉద్యోగాలు", link:"https://slprb.ap.gov.in/", lt:"AP SLPRB అధికారిక సైట్" },
  { e:"👮", n:"తెలంగాణ పోలీస్ (TGPRB)", q:["inter","degree"], who:"కానిస్టేబుల్, SI, ఇతర ఉద్యోగాలు", link:"https://www.tgprb.in/", lt:"TGPRB అధికారిక సైట్" },
  { e:"🏢", n:"SSC (కేంద్ర ప్రభుత్వం)", q:["10th","inter","degree"], who:"MTS, GD కానిస్టేబుల్, CHSL, CGL వంటి కేంద్ర ఉద్యోగాలు", link:"https://ssc.gov.in/", lt:"SSC అధికారిక సైట్" },
  { e:"🚆", n:"రైల్వే (RRB)", q:["10th","iti","inter","degree"], who:"గ్రూప్ D, టెక్నీషియన్, NTPC, లోకో పైలట్", link:"https://www.rrbapply.gov.in/", lt:"RRB అప్లై అధికారిక సైట్" },
  { e:"🏦", n:"బ్యాంక్ ఉద్యోగాలు (IBPS)", q:["degree"], who:"బ్యాంక్ క్లర్క్, PO ఉద్యోగాలు", link:"https://www.ibps.in/", lt:"IBPS అధికారిక సైట్" },
  { e:"🎖️", n:"ఆర్మీ (అగ్నివీర్)", q:["10th","inter","iti"], who:"ఆర్మీలో అగ్నివీర్ ఉద్యోగాలు", link:"https://joinindianarmy.nic.in/", lt:"Join Indian Army అధికారిక సైట్" },
  { e:"🛠️", n:"అప్రెంటిస్‌షిప్ (శిక్షణ + స్టైపెండ్)", q:["10th","iti","inter","degree"], who:"కంపెనీల్లో నేర్చుకుంటూ నెల నెలా స్టైపెండ్", link:"https://www.apprenticeshipindia.gov.in/", lt:"అప్రెంటిస్‌షిప్ ఇండియా (అధికారిక)" },
  { e:"💼", n:"ప్రైవేట్ ఉద్యోగాలు (NCS)", q:["10th","iti","inter","degree","none"], who:"ప్రభుత్వ పోర్టల్‌లో ప్రైవేట్ కంపెనీల ఉద్యోగాలు, జాబ్ మేళాలు (ఉచితం)", link:"https://www.ncs.gov.in/", lt:"నేషనల్ కెరీర్ సర్వీస్ (అధికారిక)" }
];
const QUALS = [["none","📘","10వ తరగతి లోపు"],["10th","🎒","10వ తరగతి"],["iti","🛠️","ITI / డిప్లొమా"],["inter","📗","ఇంటర్ (12వ)"],["degree","🎓","డిగ్రీ / పైన"]];

const JOB_STEPS = [
  "ఉద్యోగం పేరు నొక్కి అధికారిక సైట్ ఓపెన్ చేయండి. 'Notifications' లేదా 'Recruitment' అనే చోట కొత్తవి ఉంటాయి.",
  "నోటిఫికేషన్ PDF లో <b>అర్హత</b> (చదువు, వయసు), <b>లాస్ట్ డేట్</b>, <b>ఫీజు</b> చూడండి. మీకు సరిపోతేనే అప్లై చేయండి.",
  "కావాల్సినవి రెడీ పెట్టుకోండి: ఫోటో, సంతకం (స్కాన్), చదువు సర్టిఫికెట్లు, [[కుల ధృవపత్రం|Caste Certificate]], ఆధార్, ఫోన్ నంబర్, ఈమెయిల్.",
  "సైట్‌లో <b>Register</b> చేసి, ఫారం నింపి, ఫీజు ఆన్‌లైన్‌లో కట్టండి. ఫోన్‌లో కష్టమైతే దగ్గర్లోని మీసేవ / ఇంటర్నెట్ సెంటర్‌లో చేయించండి.",
  "అప్లికేషన్ PDF / రసీదు సేవ్ చేసుకోండి (కింద 📁 నా పత్రాల పెట్టెలో పెట్టుకోవచ్చు).",
  "[[హాల్ టికెట్|Hall Ticket / Admit Card - పరీక్షకు ఎంట్రీ కార్డు]] అదే సైట్‌లో వస్తుంది. పరీక్ష తేదీ, సెంటర్ చూసుకోండి."
];

const LAND = {
  AP: { name:"ఆంధ్రప్రదేశ్ - మీభూమి", link:"https://meebhoomi.ap.gov.in/", lt:"మీభూమి అధికారిక సైట్",
    items:[
      ["📄","1-B (యజమాని రికార్డు)","[[1-B|ROR 1-B - Record of Rights, భూమి ఎవరిది అని చెప్పే రికార్డు]] చూడాలంటే: సైట్‌లో '1-B' మెనూ నొక్కి, 'వ్యక్తిగత 1-B' ఎంచుకోండి. జిల్లా, మండలం, గ్రామం, సర్వే నంబర్ / ఖాతా నంబర్ / ఆధార్ వేసి, బొమ్మలోని కోడ్ (captcha) టైప్ చేయండి."],
      ["🌾","అడంగల్ (పంట రికార్డు)","[[అడంగల్|Adangal / Pahani - ఏ భూమిలో ఏ పంట, ఎవరు సాగు చేస్తున్నారో చెప్పే రికార్డు]] కోసం: 'అడంగల్' మెనూ నొక్కి, అదే వివరాలు వేయండి. ఫోన్‌కి OTP రావచ్చు."],
      ["🗺️","గ్రామ పటం / FMB (భూమి మ్యాప్)","'Village Map' లేదా 'FMB' ఆప్షన్‌లో జిల్లా, మండలం, గ్రామం ఎంచుకుంటే మీ గ్రామ పటం వస్తుంది. అందులో మీ సర్వే నంబర్ వెతకండి. [[FMB|Field Measurement Book - భూమి కొలతల పటం]]."]
    ]},
  TS: { name:"తెలంగాణ - భూ భారతి", link:"https://bhubharati.telangana.gov.in/", lt:"భూ భారతి అధికారిక సైట్",
    items:[
      ["📄","ROR-1B (యజమాని రికార్డు)","సైట్‌లో ల్యాండ్ రికార్డ్స్ సెర్చ్ ఆప్షన్‌లో జిల్లా, మండలం, గ్రామం, సర్వే నంబర్ / ఖాతా నంబర్ వేస్తే [[ROR-1B|Record of Rights - భూమి ఎవరిది అని చెప్పే రికార్డు]] వస్తుంది."],
      ["🌾","పహాణీ (పంట రికార్డు)","[[పహాణీ|Pahani - ఏ భూమిలో ఏ పంట, ఎవరు సాగు చేస్తున్నారో చెప్పే రికార్డు]] కూడా అదే సైట్‌లో చూడవచ్చు."],
      ["🗺️","భూమి పటం (Land Parcel Map)","భూ భారతిలో ప్రతి భూమికి ఒక [[భూధార్ నంబర్|Bhudhaar - ప్రతి భూమికి ఇచ్చే 11 అంకెల ప్రత్యేక నంబర్]] తో పటం ఉంటుంది. పట్టణ భూములు ఈ సైట్‌లో ఉండవు."]
    ]}
};

// ---------- ఉద్యోగాలు ----------
function renderJobs(q){
  const list = q ? JOB_BOARDS.filter(j=>j.q.includes(q)) : JOB_BOARDS;
  document.getElementById("jobs").innerHTML = `
    <div class="hero" style="padding:20px"><h2>💼 ఉద్యోగాలు</h2><p style="margin:0">మీ చదువు ఎంచుకోండి. మీకు సరిపోయే ఉద్యోగాలు ఎక్కడ వస్తాయో, ఎలా అప్లై చేయాలో చూపిస్తాం.</p></div>
    <div class="filter">${QUALS.map(([k,e,l])=>`<button class="${k===q?"on":""}" onclick="renderJobs('${k}')">${e} ${l}</button>`).join("")}</div>
    <p class="hint" style="font-size:14px;color:var(--muted)">💡 ఇది సాధారణ గైడ్. ప్రతి నోటిఫికేషన్‌లో అర్హత వేరుగా ఉంటుంది, PDF లో తప్పకుండా చూడండి.</p>
    ${list.map(j=>`<div class="card" style="padding:14px 16px"><div style="display:flex;gap:12px"><div class="ce">${j.e}</div><div><div class="cn">${j.n}</div><div style="font-size:16px">${j.who}</div></div></div>
      ${j.link?`<a class="olink" href="${j.link}" target="_blank" rel="noopener">🔗 ${j.lt}</a>`:`<div class="where">🔍 ${j.lt}</div>`}</div>`).join("")}
    <div class="card" style="padding:16px"><h4 style="margin:0 0 8px">👣 ఏ ఉద్యోగానికైనా అప్లై చేసే స్టెప్స్</h4><ol class="steps">${JOB_STEPS.map(s=>`<li>${tt(s)}</li>`).join("")}</ol></div>
    <div class="safe"><b>🛡️ ఉద్యోగ మోసాలు జాగ్రత్త:</b><ul>
      <li>ప్రభుత్వ ఉద్యోగం "డబ్బు ఇస్తే ఇప్పిస్తాం" అనేది <b>100% మోసం</b>. ఎవరికీ డబ్బు ఇవ్వకండి.</li>
      <li>ఫీజు అధికారిక సైట్‌లో మాత్రమే కట్టండి. మోసపోతే <a href="tel:1930"><b>1930</b></a> కి కాల్ చేయండి.</li></ul></div>
    <button class="btn btn-main" onclick="go('resume')">📝 ఉచితంగా రెజ్యూమ్ (Resume) తయారు చేసుకోండి</button>`;
}

// ---------- రెజ్యూమ్ మేకర్ (ఫోన్‌లోనే) ----------
const RF = [["name","పూర్తి పేరు (Name)","Ravi Kumar"],["phone","ఫోన్ నంబర్","98xxxxxxxx"],["email","ఈమెయిల్","name@gmail.com"],["place","ఊరు, జిల్లా","Guntur, Andhra Pradesh"],
  ["goal","మీకు ఏ ఉద్యోగం కావాలి?","Looking for a Data Entry Operator job"],["edu","చదువు (ఒక్కో లైన్‌లో ఒకటి)","B.Com, ABC Degree College, 2024, 72%\nIntermediate (CEC), XYZ College, 2021, 80%"],
  ["exp","పని అనుభవం (ఉంటే, ఒక్కో లైన్‌లో ఒకటి)","Billing Assistant, Sri Ram Stores, 2024-2025"],["skills","నైపుణ్యాలు (కామాతో)","MS Excel, Tally, Typing 35 wpm, Customer service"],["langs","భాషలు","Telugu, English, Hindi"]];
function lsGet(){ try{return JSON.parse(localStorage.getItem("mp_resume")||"{}")}catch(e){return {}} }
function lsSet(v){ try{localStorage.setItem("mp_resume",JSON.stringify(v))}catch(e){} }
function renderResume(){
  const d=lsGet();
  document.getElementById("resume").innerHTML = `
    <div class="hero" style="padding:20px"><h2>📝 రెజ్యూమ్ మేకర్</h2><p style="margin:0">వివరాలు నింపండి, ఒక్క నొక్కుతో అందమైన రెజ్యూమ్ PDF. పూర్తిగా ఉచితం. మీ వివరాలు మీ ఫోన్‌లోనే ఉంటాయి, మాకు రావు 🔒</p></div>
    <p style="font-size:15px;color:var(--muted)">💡 కంపెనీలు ఇంగ్లీష్ రెజ్యూమ్ అడుగుతాయి. అందుకే ఇంగ్లీష్‌లో టైప్ చేయండి (ఉదాహరణలు బాక్స్‌లో ఉన్నాయి).</p>
    <form id="rform" onsubmit="event.preventDefault();makeResume()">${RF.map(([k,l,p])=>`<label class="fl">${l}${k==="edu"||k==="exp"?`<textarea name="${k}" rows="3" placeholder="${p}">${d[k]||""}</textarea>`:`<input name="${k}" placeholder="${p}" value="${(d[k]||"").replace(/"/g,"&quot;")}">`}</label>`).join("")}
    <button class="btn btn-main" type="submit">✨ రెజ్యూమ్ చూపించు</button></form>
    <div id="rout"></div>`;
  document.getElementById("rform").addEventListener("input",()=>lsSet(Object.fromEntries(new FormData(document.getElementById("rform")))));
}
function esc(s){return String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function makeResume(){
  const d=Object.fromEntries(new FormData(document.getElementById("rform"))); lsSet(d);
  const lines=s=>esc(s).split("\n").filter(x=>x.trim()).map(x=>`<li>${x}</li>`).join("");
  document.getElementById("rout").innerHTML = `
    <div id="cv" class="cv"><h1>${esc(d.name)||"Your Name"}</h1>
      <div class="cvc">${[d.phone,d.email,d.place].filter(Boolean).map(esc).join(" · ")}</div>
      ${d.goal?`<h3>Objective</h3><p>${esc(d.goal)}</p>`:""}
      ${d.edu?`<h3>Education</h3><ul>${lines(d.edu)}</ul>`:""}
      ${d.exp?`<h3>Experience</h3><ul>${lines(d.exp)}</ul>`:""}
      ${d.skills?`<h3>Skills</h3><p>${esc(d.skills)}</p>`:""}
      ${d.langs?`<h3>Languages</h3><p>${esc(d.langs)}</p>`:""}
      <h3>Declaration</h3><p>I hereby declare that the above information is true to the best of my knowledge.</p></div>
    <button class="btn btn-main" onclick="window.print()">🖨️ PDF గా సేవ్ చేయండి / ప్రింట్</button>
    <p style="font-size:14px;color:var(--muted)">💡 నొక్కిన తర్వాత వచ్చే స్క్రీన్‌లో "Save as PDF" ఎంచుకోండి.</p>`;
  document.getElementById("cv").scrollIntoView({behavior:"smooth"});
}

// ---------- భూమి ----------
function renderLand(st){
  st = st || "AP"; const L=LAND[st];
  document.getElementById("land").innerHTML = `
    <div class="hero" style="padding:20px"><h2>🌾 మీ భూమి పత్రాలు</h2><p style="margin:0">1-B, అడంగల్ / పహాణీ, భూమి పటం. ప్రభుత్వ సైట్‌లో ఉచితంగా ఎలా చూడాలో స్టెప్ బై స్టెప్.</p></div>
    <div class="filter"><button class="${st==="AP"?"on":""}" onclick="renderLand('AP')">ఆంధ్రప్రదేశ్</button><button class="${st==="TS"?"on":""}" onclick="renderLand('TS')">తెలంగాణ</button></div>
    <h3 class="sec" style="margin-top:8px">${L.name}</h3>
    ${L.items.map(([e,t,x])=>`<div class="card" style="padding:14px 16px"><div class="cn">${e} ${t}</div><p style="margin:6px 0 0">${tt(x)}</p></div>`).join("")}
    <a class="olink" href="${L.link}" target="_blank" rel="noopener">🔗 ${L.lt} ఓపెన్ చేయండి</a>
    <div class="card" style="padding:16px"><h4 style="margin:0 0 8px">👣 తర్వాత ఏం చేయాలి?</h4><ol class="steps">
      <li>వచ్చిన పేజీని <b>Download / Print → Save as PDF</b> చేయండి.</li>
      <li>ఆ PDF ని కింద <b>📁 నా పత్రాల పెట్టె</b>లో "భూమి" లో పెట్టుకోండి. ఎప్పుడైనా ఓపెన్ చేసి చూపించవచ్చు.</li>
      <li>పేరు / సర్వే నంబర్ తప్పుగా ఉంటే మీ మండల తహసీల్దార్ (MRO) ఆఫీస్‌లో సరిచేయించుకోండి.</li></ol>
      <a class="mlink" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent("Tahsildar office near me")}" target="_blank" rel="noopener">🗺️ దగ్గర్లోని తహసీల్దార్ (MRO) ఆఫీస్ మ్యాప్‌లో</a></div>
    <div class="safe"><b>🛡️ జాగ్రత్త:</b><ul><li>భూమి రికార్డులు ప్రభుత్వ సైట్‌లో <b>ఉచితం</b>. డబ్బు అడిగే వేరే సైట్లు / ఏజెంట్లు వద్దు.</li>
      <li>మా సైట్ మీ భూమి వివరాలు తీసుకోదు, దాచదు. పై లింక్ నేరుగా ప్రభుత్వ సైట్‌కే తీసుకెళ్తుంది.</li></ul></div>`;
}

// ---------- నా పత్రాల పెట్టె (IndexedDB, ఫోన్‌లోనే) ----------
const DCATS=[["land","🌾 భూమి"],["id","🪪 గుర్తింపు"],["edu","🎓 చదువు"],["scheme","🎁 పథకాలు"],["job","💼 ఉద్యోగం"],["other","📦 ఇతరాలు"]];
let dbP=null;
function db(){ if(dbP) return dbP; dbP=new Promise((res,rej)=>{ try{ const r=indexedDB.open("mana_patralu",1);
  r.onupgradeneeded=()=>r.result.createObjectStore("docs",{keyPath:"id",autoIncrement:true});
  r.onsuccess=()=>res(r.result); r.onerror=()=>rej(r.error);}catch(e){rej(e)} }); return dbP; }
async function dAll(){ const d=await db(); return new Promise((res,rej)=>{const q=d.transaction("docs").objectStore("docs").getAll(); q.onsuccess=()=>res(q.result); q.onerror=()=>rej(q.error);}); }
async function dPut(o){ const d=await db(); return new Promise((res,rej)=>{const t=d.transaction("docs","readwrite"); t.objectStore("docs").add(o); t.oncomplete=res; t.onerror=()=>rej(t.error);}); }
async function dDel(id){ const d=await db(); return new Promise(res=>{const t=d.transaction("docs","readwrite"); t.objectStore("docs").delete(id); t.oncomplete=res;}); }
async function renderDocs(){
  const box=document.getElementById("docs");
  box.innerHTML = `
    <div class="hero" style="padding:20px"><h2>📁 నా పత్రాల పెట్టె</h2><p style="margin:0">భూమి పత్రాలు, సర్టిఫికెట్లు, రసీదులు ఫోటో / PDF గా ఇక్కడ దాచుకోండి. <b>ఇవి మీ ఫోన్‌లోనే ఉంటాయి, మాకు రావు</b> 🔒</p></div>
    <div class="card" style="padding:16px"><label class="fl">ఏ రకం?<select id="dcat">${DCATS.map(([k,l])=>`<option value="${k}">${l}</option>`).join("")}</select></label>
      <label class="fl">పేరు (ఉదా: సర్వే 45 - 1B)<input id="dname" placeholder="పత్రం పేరు"></label>
      <label class="btn btn-main" style="display:block">➕ ఫోటో / PDF యాడ్ చేయండి<input id="dfile" type="file" accept="image/*,application/pdf" style="display:none"></label></div>
    <div id="dlist"><p>లోడ్ అవుతోంది...</p></div>
    <div class="safe"><b>⚠️ గుర్తుంచుకోండి:</b><ul>
      <li>బ్రౌజర్ డేటా క్లియర్ చేస్తే / ఫోన్ మారిస్తే ఇవి పోతాయి. ఒరిజినల్ కాపీలు వేరే చోట కూడా ఉంచుకోండి.</li>
      <li>ఆధార్, PAN, డ్రైవింగ్ లైసెన్స్, మార్కుల మెమోలకు ప్రభుత్వ <a href="https://www.digilocker.gov.in/" target="_blank" rel="noopener"><b>DigiLocker</b></a> వాడండి. అక్కడివి అధికారికంగా చెల్లుతాయి.</li></ul></div>`;
  document.getElementById("dfile").onchange=async e=>{ const f=e.target.files[0]; if(!f) return;
    if(f.size>15*1024*1024){ alertBox("ఫైల్ చాలా పెద్దది (15MB లోపు ఉండాలి)."); return; }
    try{ await dPut({cat:document.getElementById("dcat").value,name:document.getElementById("dname").value||f.name,type:f.type,blob:f,at:Date.now()});
      document.getElementById("dname").value=""; listDocs(); }catch(err){ alertBox("సేవ్ కాలేదు. ఫోన్‌లో స్థలం / బ్రౌజర్ సెట్టింగ్ చెక్ చేయండి."); } };
  listDocs();
}
function alertBox(m){ const t=document.getElementById("tip"); t.innerHTML=`<span class="x">✕</span>${m}`; t.style.display="block"; }
async function listDocs(){
  const el=document.getElementById("dlist"); let all=[];
  try{ all=await dAll(); }catch(e){ el.innerHTML="<p>ఈ బ్రౌజర్‌లో పెట్టె పనిచేయడం లేదు. Chrome వాడండి.</p>"; return; }
  if(!all.length){ el.innerHTML=`<p style="text-align:center;color:var(--muted)">ఇంకా ఏ పత్రం లేదు. పైన ➕ నొక్కండి.</p>`; return; }
  el.innerHTML = DCATS.map(([k,l])=>{ const g=all.filter(x=>x.cat===k); if(!g.length) return "";
    return `<h3 class="sec" style="margin:16px 0 6px">${l} (${g.length})</h3>`+g.map(x=>`<div class="card" style="padding:12px 14px;display:flex;align-items:center;gap:10px">
      <div style="font-size:28px">${x.type==="application/pdf"?"📄":"🖼️"}</div><div style="flex:1;min-width:0;overflow-wrap:anywhere"><b>${esc(x.name)}</b><div style="font-size:13px;color:var(--muted)">${new Date(x.at).toLocaleDateString("te-IN")}</div></div>
      <button class="dbtn" onclick="openDoc(${x.id})">చూడు</button><button class="dbtn del" onclick="delDoc(${x.id})">🗑️</button></div>`).join(""); }).join("");
}
async function openDoc(id){ const x=(await dAll()).find(d=>d.id===id); if(!x) return; const u=URL.createObjectURL(x.blob); const a=document.createElement("a"); a.href=u; a.target="_blank"; a.rel="noopener"; a.click(); setTimeout(()=>URL.revokeObjectURL(u),60000); }
async function delDoc(id){ const b=document.querySelector(`button[onclick="delDoc(${id})"]`); if(b && b.dataset.sure!=="1"){ b.dataset.sure="1"; b.textContent="ఖచ్చితంగా?"; return; } await dDel(id); listDocs(); }
