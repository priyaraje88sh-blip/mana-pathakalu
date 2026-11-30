// మన పథకాలు - ప్రతి పథకానికి సొంత SEO పేజీ తయారు చేసే స్క్రిప్ట్.  వాడకం: node build_pages.js
const fs=require('fs'),vm=require('vm');
const ctx={}; vm.createContext(ctx);
vm.runInContext(fs.readFileSync('schemes.js','utf8')+'\nthis.O={SCHEMES,EXTRA,VERIFIED,COMMON_STEPS_END,ALERTS};',ctx);
const {SCHEMES,EXTRA,VERIFIED,COMMON_STEPS_END}=ctx.O;
const BASE='https://priyaraje88sh-blip.github.io/mana-pathakalu/';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const strip=s=>String(s).replace(/<[^>]+>/g,'');
// [[తెలుగు|English - వివరణ]] -> తెలుగు (English)
const tt=s=>String(s).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,(m,te,en)=>`<span class="t" title="${esc(en)}">${te}</span> <small>(${esc(en.split(' - ')[0])})</small>`);
const plain=s=>strip(String(s).replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g,'$1'));
const ST={AP:'ఆంధ్రప్రదేశ్',TS:'తెలంగాణ',ALL:'భారత ప్రభుత్వం'};
fs.mkdirSync('pathakam',{recursive:true});
const css=fs.readFileSync('index.html','utf8').match(/<style>([\s\S]*?)<\/style>/)[1];
const urls=[BASE];
for(const s of SCHEMES){
  const e=EXTRA[s.id]||{}, steps=s.noSteps?s.steps:s.steps.concat(COMMON_STEPS_END);
  const title=`${s.name} 2026: ఎవరికి వస్తుంది, ఎలా అప్లై చేయాలి | మన పథకాలు`;
  const desc=`${s.name} (${s.en}) - ${plain(s.gives)}. అర్హత, కావాల్సిన పత్రాలు, ఎలా అప్లై చేయాలో స్టెప్ బై స్టెప్ సింపుల్ తెలుగులో. (${ST[s.state]})`.slice(0,300);
  const url=`${BASE}pathakam/${s.id}.html`; urls.push(url);
  const faq={"@context":"https://schema.org","@type":"FAQPage","mainEntity":[
    {"@type":"Question","name":`${s.name} ఎవరికి వస్తుంది?`,"acceptedAnswer":{"@type":"Answer","text":s.who.map(plain).join('. ')}},
    {"@type":"Question","name":`${s.name} కి ఏ పత్రాలు కావాలి?`,"acceptedAnswer":{"@type":"Answer","text":s.docs.map(plain).join(', ')}},
    {"@type":"Question","name":`${s.name} ఎలా అప్లై చేయాలి?`,"acceptedAnswer":{"@type":"Answer","text":steps.map((x,i)=>`${i+1}. ${plain(x)}`).join(' ')}}]};
  const share=encodeURIComponent(`${s.name}: ${plain(s.gives)}\nమీకు వస్తుందేమో చెక్ చేయండి 👇\n${url}`);
  const html=`<!DOCTYPE html>
<html lang="te"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${url}"><meta name="theme-color" content="#e8590c">
<link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><text y=%22.9em%22 font-size=%2290%22>🪔</text></svg>">
<meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:url" content="${url}"><meta property="og:type" content="article">
<link href="https://fonts.googleapis.com/css2?family=Noto+Sans+Telugu:wght@400;600;800&display=swap" rel="stylesheet">
<style>${css}
body{padding-bottom:30px}.pg h1{font-size:26px;line-height:1.4;margin:6px 0}.pg .cg{font-size:20px}.pg h2{font-size:21px;margin:22px 0 8px}.pg ul,.pg ol.steps{margin-top:0}.t{border-bottom:2px dotted var(--blue)}.crumb{font-size:14px;color:var(--muted);margin:10px 0}.crumb a{color:var(--muted)}
</style>
<script type="application/ld+json">${JSON.stringify(faq)}</script></head><body>
<div class="notgov">⚠️ ఇది <b>ప్రభుత్వ వెబ్‌సైట్ కాదు</b>. ప్రజలకు సహాయం కోసం సింపుల్ తెలుగు గైడ్ మాత్రమే. అధికారిక లింక్ కింద ఇచ్చాం.</div>
<div class="wrap pg">
<div class="crumb"><a href="../index.html">🪔 మన పథకాలు</a> › ${ST[s.state]} › ${esc(s.name)}</div>
<article>
<div style="font-size:44px">${s.emoji}</div><h1>${esc(s.name)} <small style="font-size:15px;color:var(--muted)">${esc(s.en)}</small></h1>
<div class="cg">💰 ${tt(s.gives)}</div><p>${tt(s.detail)}</p>
<a class="btn btn-main" href="../index.html#quiz">✅ మీకు ఈ పథకం వస్తుందో 1 నిమిషంలో చెక్ చేయండి</a>
<h2>👥 ఎవరికి వస్తుంది?</h2><ul>${s.who.map(w=>`<li>${tt(w)}</li>`).join('')}</ul>
<h2>📄 కావాల్సిన పత్రాలు</h2><ul>${s.docs.map(d=>`<li>${tt(d)}</li>`).join('')}</ul>
<h2>👣 ఎలా అప్లై చేయాలి? (స్టెప్ బై స్టెప్)</h2><ol class="steps">${steps.map(x=>`<li>${tt(x)}</li>`).join('')}</ol>
<div class="where">📍 <b>ఎక్కడ:</b> ${tt(s.where)}</div>
${e.map?`<a class="mlink" href="https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(e.map[1]+' near me')}" target="_blank" rel="noopener">🗺️ మీ దగ్గర్లోని ${e.map[0]} మ్యాప్‌లో చూడండి</a>`:''}
${e.help?`<div class="help">☎️ <b>సమస్య వస్తే ఫోన్ చేయండి:</b>${e.help.map(([l,n])=>`<a href="tel:${n.replace(/-/g,'')}">${l}: <b>${n}</b></a>`).join('')}</div>`:''}
<div class="note">⚠️ ${tt(s.note)}</div>
<a class="olink" href="${s.link}" target="_blank" rel="noopener">🔗 ${s.linkText} ఓపెన్ చేయండి</a>
<a class="btn btn-wa" style="margin-top:14px" target="_blank" rel="noopener" href="https://wa.me/?text=${share}">📲 WhatsApp లో మీ వాళ్ళకి పంపండి</a>
<div class="ver">✔️ చివరిగా చెక్ చేసింది: ${VERIFIED} · ప్రభుత్వం రూల్స్ మార్చవచ్చు, అధికారిక సైట్ / ఆఫీస్‌లో కన్ఫర్మ్ చేసుకోండి. "అర్హత ఉండొచ్చు" అంటే గ్యారంటీ కాదు.</div>
</article>
<h2>🔗 ఇతర పథకాలు</h2><ul>${SCHEMES.filter(x=>x.id!==s.id&&(x.state===s.state||x.state==='ALL')).slice(0,8).map(x=>`<li><a href="${x.id}.html">${x.emoji} ${esc(x.name)}</a></li>`).join('')}</ul>
<footer><p>🔒 మేము మీ వివరాలు సేవ్ చేయం. మన పథకాలు · ప్రభుత్వంతో ఎటువంటి సంబంధం లేని స్వతంత్ర సమాచార గైడ్</p></footer>
</div></body></html>`;
  fs.writeFileSync(`pathakam/${s.id}.html`,html);
}
const today=new Date().toISOString().slice(0,10);
fs.writeFileSync('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map(u=>`  <url><loc>${u}</loc><lastmod>${today}</lastmod></url>`).join('\n')}\n</urlset>\n`);
// హోమ్ పేజీ కింద లింకుల లిస్ట్ (Google క్రాల్ కోసం)
let idx=fs.readFileSync('index.html','utf8');
const list=`<!--pages-->\n    <h3 class="sec">📚 ప్రతి పథకం పూర్తి వివరాలు</h3>\n    <ul id="plist">${SCHEMES.map(x=>`<li><a href="pathakam/${x.id}.html">${x.emoji} ${esc(x.name)}</a></li>`).join('')}</ul>\n    <!--/pages-->`;
idx=/<!--pages-->[\s\S]*?<!--\/pages-->/.test(idx)?idx.replace(/<!--pages-->[\s\S]*?<!--\/pages-->/,list):idx.replace('<div class="safe">',list+'\n    <div class="safe">');
fs.writeFileSync('index.html',idx);
console.log(SCHEMES.length+' పేజీలు తయారయ్యాయి');
