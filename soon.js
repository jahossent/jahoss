// soon.js: বাকি টুলগুলো (ব্রাউজারেই চলে, ফাইল কোথাও যায় না)
(()=>{
const XR=window.XR||(window.XR={}),NAME="Jahoss Tools";
const st=document.createElement("style");
st.textContent=`.mmp .st{margin:8px 0;font-size:14px;font-weight:600;color:#0F2765}.mmp .st.er{color:#c00020}.mmp .pv{position:relative;margin:10px auto;background:#fff;box-shadow:0 2px 10px rgba(0,0,0,.2);overflow:hidden;touch-action:pan-y}.mmp .pv canvas{display:block}.mmp .pv .ov{position:absolute;left:0;top:0}.mmp .tbar{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0;position:sticky;top:58px;background:#fff;z-index:2;padding:6px 0}.mmp .tbar .b{min-height:38px;padding:4px 12px;font-size:14px}.mmp .tbar .b.on{background:#d97d0d;border-color:#d97d0d;color:#fff}.mmp .tbar input[type=color]{width:42px;height:38px;padding:0;border:1px solid #bcc8e2;border-radius:8px;background:#fff}.mmp .rg{width:100%}.mmp .rw{display:flex;gap:8px;align-items:center;margin:6px 0}.mmp .rw input[type=text],.mmp .rw input[type=number],.mmp .rw select{margin-top:0}.mmp textarea{display:block;width:100%;min-height:160px;padding:10px;border:1px solid #bcc8e2;border-radius:10px;font:inherit;background:#fff;color:#111;margin:6px 0;box-sizing:border-box}.mmp .ck{display:flex;gap:8px;align-items:center;font-weight:400;margin:4px 0}.mmp .ck input{width:auto;margin:0}.mmp .hit{background:#fff;border:1px solid #cfd9ee;border-radius:10px;padding:8px 10px;margin:6px 0;font-size:14px;word-break:break-word}.mmp mark{background:#ffe08a}.mmp .cropv{position:relative;margin:10px auto;overflow:hidden}.mmp .cropr{position:absolute;border:2px dashed #d6102f;box-shadow:0 0 0 9999px rgba(0,0,0,.45);pointer-events:none}.mmp .pwx{font-family:monospace;font-size:17px;word-break:break-all;background:#fff;border:1px solid #cfd9ee;border-radius:10px;padding:10px;margin:6px 0;display:flex;gap:8px;align-items:center;justify-content:space-between}.mmp .pwx .b{min-height:36px;padding:2px 12px;flex:none}#printarea{display:none}@media print{body>*:not(#printarea){display:none!important}#printarea{display:block!important}#printarea img{width:100%;page-break-after:always;display:block}}`;
document.head.appendChild(st);
const sleep=ms=>new Promise(r=>setTimeout(r,ms));
function dl(b,n){const a=document.createElement("a");a.href=URL.createObjectURL(b);a.download=n;document.body.appendChild(a);a.click();a.remove()}
function mkPage(o){const d=document.createElement("div");d.className="mmp hide";d.id="x-"+o.id;
  const qa=(o.qa||[]).map(([q,a])=>`<h3>${q}</h3>${a}`).join(""),info=(o.info||[]).map(([h,p])=>`<h3>${h}</h3><p>${p}</p>`).join("");
  d.innerHTML=`<div class="top"><b>${NAME}</b><button class="b o xc">× বন্ধ করুন</button></div><h1>${o.title}</h1><p class="sub">${o.sub}</p><div class="ticks"><span>Free</span><span>Online</span><span>No limits</span><span>Secure</span></div>`
  +(o.drop?`<div class="drop"><div class="dz"><div class="prot">🛡️ File protection is active</div><label class="mgbtn" style="margin:0">${o.drop.label||"Choose files"}<input type="file" class="hide" ${o.drop.accept?`accept="${o.drop.accept}"`:""} ${o.drop.multiple?"multiple":""} ${o.drop.capture?'capture="environment"':""}></label><p>... or drop files here</p><small>${o.drop.help||""}</small></div></div>`:"")
  +`<div class="wk"><div class="st"></div></div><div class="wk${o.drop&&!o.show?" hide":""} bd">${o.body||""}</div>`
  +`<div class="acc-wrap" style="margin-top:34px"><details class="acc"><summary>Information</summary><div class="ab"><div class="ticks"><span>Windows</span><span>Linux</span><span>MAC</span><span>iPhone</span><span>Android</span></div>${info}<h3>Secure</h3><p>Your files are never uploaded. Everything happens on your own phone or computer, and nothing is stored on any server.</p></div></details>`
  +(qa?`<details class="acc"><summary>Questions and Answers</summary><div class="ab">${qa}</div></details>`:"")
  +`<details class="acc"><summary class="rd">Please share Jahoss Tools with friends</summary><div class="ab"><a class="b" target="_blank" rel="noopener noreferrer" href="https://wa.me/?text=Jahoss%20Tools%20-%20free%20PDF%20tools%3A%20https%3A%2F%2Fjahoss-tracker.web.app%2Ftools.html">WhatsApp</a></div></details><details class="acc"><summary>More great tools</summary><div class="ab"><button class="b o xa">All tools</button></div></details></div><div class="legal">© 2026 Jahoss Enterprise Limited</div><div class="dev">Developed by Mohammad Shahriar Hossain Shihab</div>`;
  document.body.appendChild(d);
  const P={el:d,q:s=>d.querySelector(s),qa:s=>[...d.querySelectorAll(s)],bd:d.querySelector(".bd"),
    st(m,er){const e=d.querySelector(".st");e.textContent=m||"";e.className="st"+(er?" er":"")},
    open(){d.classList.remove("hide");d.scrollTop=0},close(){d.classList.add("hide")},showBd(v){P.bd.classList.toggle("hide",v===false)}};
  d.querySelector(".xc").onclick=P.close;d.querySelector(".xa").onclick=P.close;
  if(o.drop){const inp=d.querySelector("input[type=file]"),dz=d.querySelector(".dz");P.inp=inp;
    inp.onchange=()=>{const a=[...inp.files];inp.value="";P.onFiles&&P.onFiles(a)};
    ["dragenter","dragover"].forEach(n=>dz.addEventListener(n,e=>{e.preventDefault();dz.classList.add("over")}));
    ["dragleave","drop"].forEach(n=>dz.addEventListener(n,()=>dz.classList.remove("over")));
    dz.addEventListener("drop",e=>{e.preventDefault();P.onFiles&&P.onFiles([...e.dataTransfer.files])})}
  return P}
function reg(id,fn){XR["x:"+id]=fn;if(TL[id]){TL[id][2]="x:"+id;TL[id][3]="ok"}}
async function showRes(P,res,zipName,sel){const box=P.q(sel||".res");
  box.innerHTML=(res.length>1?'<button class="b o zip" style="margin:8px 0;width:100%">⬇ সব একসাথে ZIP করে নামান</button>':"")+res.map(o=>{const u=URL.createObjectURL(o.blob);return`<div class="rs">${o.blob.type.startsWith("image/")?`<img src="${u}" alt="" style="max-width:100%;max-height:220px;display:block;margin:8px 0;border:1px solid #e3e8f3">`:""}<a class="b" href="${u}" download="${esc(o.name)}">⬇ ${esc(o.name)} (${kb(o.blob.size)})</a></div>`}).join("");
  const z=box.querySelector(".zip");if(z)z.onclick=async()=>{try{await lib("jszip");const Z=new JSZip();res.forEach(o=>Z.file(o.name,o.blob));dl(await Z.generateAsync({type:"blob"}),zipName||"files.zip")}catch(e){P.st("ত্রুটি: "+e.message,1)}}}
const toPdf=(r,W,H,vx,vy)=>r===90?[vy,vx]:r===180?[W-vx,vy]:r===270?[W-vy,H-vx]:[vx,H-vy];
const rot=p=>(((p.getRotation().angle||0)%360)+360)%360;
function vbox(p,x0,y0,x1,y1){ // viewport (pt) corners -> unrotated pdf box
  const r=rot(p),{width:W,height:H}=p.getSize(),[a,b]=toPdf(r,W,H,x0,y0),[c,d]=toPdf(r,W,H,x1,y1);return[Math.min(a,c),Math.min(b,d),Math.abs(a-c),Math.abs(b-d)]}
const vdim=p=>{const r=rot(p),{width:W,height:H}=p.getSize();return r%180?[H,W]:[W,H]};
async function viewer(host,file,o){o=o||{};host.innerHTML="";const pj=await pjs(),doc=await pj.getDocument({data:await file.arrayBuffer()}).promise,out=[];
  const cw=o.width||Math.min((host.clientWidth||window.innerWidth-28),860),dpr=Math.min(window.devicePixelRatio||1,2),N=o.pages||[...Array(doc.numPages)].map((_,i)=>i+1);
  for(const n of N){const pg=await doc.getPage(n),v1=pg.getViewport({scale:1}),k=cw/v1.width,vp=pg.getViewport({scale:k*dpr}),ch=v1.height*k;
    const wrap=document.createElement("div");wrap.className="pv";wrap.style.width=cw+"px";wrap.style.height=ch+"px";
    const c=document.createElement("canvas");c.width=Math.round(vp.width);c.height=Math.round(vp.height);c.style.width=cw+"px";c.style.height=ch+"px";wrap.appendChild(c);host.appendChild(wrap);
    await pg.render({canvasContext:c.getContext("2d"),viewport:vp}).promise;
    out.push({n,wrap,c,cw,ch,k,vw:v1.width,vh:v1.height,rot:pg.rotate||0});if(o.onPage)o.onPage(n,N.length)}
  doc.destroy();return out}
function guard(P,btn,fn){return async()=>{if(btn.disabled)return;btn.disabled=true;try{await fn()}catch(e){P.st("ত্রুটি: "+(e&&e.message||e),1)}btn.disabled=false}}
const one=(P,msg)=>async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return null}return f};
async function pdfLines(f,pages){const pj=await pjs(),doc=await pj.getDocument({data:await f.arrayBuffer()}).promise,out=[],N=pages||[...Array(doc.numPages)].map((_,i)=>i+1);
  for(const p of N){const tc=await(await doc.getPage(p)).getTextContent(),lines=[];let cur="",sz=0;
    for(const it of tc.items){cur+=it.str;sz=Math.max(sz,Math.abs(it.transform[3])||Math.abs(it.transform[0])||0);if(it.hasEOL){lines.push({t:cur.trim(),s:sz});cur="";sz=0}}
    if(cur.trim())lines.push({t:cur.trim(),s:sz});out.push({p,lines:lines.filter(l=>l.t)})}
  doc.destroy();return out}
XR.__h={mkPage,reg,showRes,viewer,toPdf,rot,vbox,vdim,guard,pdfLines,dl,sleep};

// ---------- Generate password
{const P=mkPage({id:"genpw",title:"Generate password",sub:"Create strong, random passwords right on your device – choose the length and the character types",show:true,
 info:[["Random and private","Passwords are made with your browser's secure random generator and are never sent anywhere."]],
 qa:[["How can I create a strong password?",'<ol><li>Choose the length. At least 14 characters is a good start.</li><li>Select the character types you want.</li><li>Press Generate and copy the password with the Copy button.</li></ol>']],
 body:`<div class="rw"><label style="flex:1;margin:0">Length: <b id="gv">16</b><input type="range" id="gl" class="rg" min="6" max="64" value="16"></label></div>
 <label class="ck"><input type="checkbox" id="gu" checked>Uppercase letters (A-Z)</label><label class="ck"><input type="checkbox" id="gl2" checked>Lowercase letters (a-z)</label><label class="ck"><input type="checkbox" id="gd" checked>Numbers (0-9)</label><label class="ck"><input type="checkbox" id="gs" checked>Symbols (!@#$...)</label><label class="ck"><input type="checkbox" id="gx">Avoid look-alike characters (O, 0, l, 1, I)</label>
 <label>How many passwords<select id="gn"><option>1</option><option>3</option><option>5</option><option>10</option></select></label><button class="b" id="gb">Generate</button><div id="gr"></div>`});
 const S={u:"ABCDEFGHIJKLMNOPQRSTUVWXYZ",l:"abcdefghijklmnopqrstuvwxyz",d:"0123456789",s:"!@#$%^&*()-_=+[]{};:,.?"},rnd=n=>{const a=new Uint32Array(1),lim=Math.floor(4294967296/n)*n;let x;do{crypto.getRandomValues(a);x=a[0]}while(x>=lim);return x%n};
 P.q("#gl").oninput=()=>P.q("#gv").textContent=P.q("#gl").value;
 function gen(){const sets=[["u","#gu"],["l","#gl2"],["d","#gd"],["s","#gs"]].filter(([k,s])=>P.q(s).checked).map(([k])=>P.q("#gx").checked?S[k].replace(/[O0Il1|]/g,""):S[k]);
  if(!sets.length)return null;const L=+P.q("#gl").value,all=sets.join(""),o=[];for(let i=0;i<L;i++)o.push(all[rnd(all.length)]);
  const pos=[...Array(L).keys()];for(let i=pos.length-1;i>0;i--){const j=rnd(i+1);[pos[i],pos[j]]=[pos[j],pos[i]]}sets.forEach((t,i)=>{o[pos[i]]=t[rnd(t.length)]});return{pw:o.join(""),bits:L*Math.log2(all.length)}}
 P.q("#gb").onclick=()=>{const n=+P.q("#gn").value,R=[];for(let i=0;i<n;i++){const g=gen();if(!g){P.st("কমপক্ষে একটা অপশন বাছুন।",1);return}R.push(g)}P.st("");
  P.q("#gr").innerHTML=R.map(g=>`<div class="pwx"><span>${esc(g.pw)}</span><button class="b o" data-c="${esc(g.pw)}">Copy</button></div><div class="cmn">${g.bits<45?"দুর্বল":g.bits<65?"মোটামুটি":g.bits<90?"ভালো":"খুব শক্তিশালী"} (প্রায় ${Math.round(g.bits)} বিট)</div>`).join("")};
 P.q("#gr").onclick=async e=>{const b=e.target.closest("[data-c]");if(!b)return;try{await navigator.clipboard.writeText(b.dataset.c);b.textContent="Copied ✓"}catch(x){prompt("কপি করুন:",b.dataset.c)}};
 reg("genpw",()=>{P.open();if(!P.q("#gr").innerHTML)P.q("#gb").click()})}

// ---------- Copy from PDF
{const P=mkPage({id:"copypdf",title:"Copy from PDF",sub:"Select the text of a PDF and copy it, or save it as a text file",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I copy text from a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Enter the pages you need, or leave the box empty for all pages, and press Extract text.</li><li>Press Copy, or download the text as a file.</li></ol>']],
 info:[["Scanned PDFs","If a PDF is a scan, it contains pictures instead of text. In that case use the PDF OCR tool first."]],
 body:`<div id="cpi" class="spi"></div><label>Pages (empty = all pages)<input type="text" id="cpr" placeholder="1-3, 5"></label><button class="b" id="cpb">Extract text</button><textarea id="cpt" placeholder="Text appears here"></textarea><div class="tl"><button class="b o" id="cpc">Copy</button><button class="b o" id="cpd">Download .txt</button></div>`});
 let F=null;P.onFiles=async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;P.st("");P.q("#cpi").textContent="📄 "+f.name+" · "+kb(f.size);P.q("#cpt").value="";P.showBd(true)};
 P.q("#cpb").onclick=guard(P,P.q("#cpb"),async()=>{if(!F)return;P.st("লেখা বের করা হচ্ছে...");const pj=await pjs(),doc=await pj.getDocument({data:await F.arrayBuffer()}).promise,n=doc.numPages;doc.destroy();
  const sel=P.q("#cpr").value.trim(),pages=sel?rng(sel,n).map(i=>i+1):null;if(sel&&!pages.length)throw new Error("পাতার ঘর ঠিকমতো লিখুন, যেমন 1-3, 5");
  const R=await pdfLines(F,pages),t=R.map(p=>p.lines.map(l=>l.t).join("\n")).join("\n\n").trim();
  if(!t){P.q("#cpt").value="";P.st("এই PDF-এ কপি করার মতো লেখা নেই (স্ক্যান করা হতে পারে)। PDF OCR টুল ব্যবহার করুন।",1);return}
  P.q("#cpt").value=t;P.st("হয়ে গেছে। "+t.length+" অক্ষর পাওয়া গেছে।")});
 P.q("#cpc").onclick=async()=>{const t=P.q("#cpt").value;if(!t)return;try{await navigator.clipboard.writeText(t);P.st("কপি হয়েছে ✓")}catch(e){P.q("#cpt").select();document.execCommand("copy");P.st("কপি হয়েছে ✓")}};
 P.q("#cpd").onclick=()=>{const t=P.q("#cpt").value;if(t)dl(new Blob([t],{type:"text/plain;charset=utf-8"}),(F?base(F):"text")+".txt")};
 reg("copypdf",()=>P.open())}

// ---------- Search in PDFs
{const P=mkPage({id:"searchpdf",title:"Search in PDFs",sub:"Search one or many PDF files for a word or phrase and see the page and the text around it",drop:{accept:".pdf,application/pdf",multiple:true,help:"এক বা একাধিক PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I search in several PDFs at once?",'<ol><li>Select all PDF files with the file selection box at the top of the page.</li><li>Type the word or phrase and press Search.</li><li>The result list shows the file, the page and the text around the match.</li></ol>']],
 info:[["Scanned PDFs","PDFs that are only scanned pictures contain no text to search. Use the PDF OCR tool on them first."]],
 body:`<div id="sfl"></div><label>Search for<input type="text" id="sfq" placeholder="word or phrase"></label><label class="ck"><input type="checkbox" id="sfc">Match case</label><button class="b" id="sfb">Search</button><div id="sfr"></div>`});
 const FS=[];const dr=()=>{P.q("#sfl").innerHTML=FS.map((f,i)=>`<div class="cmf"><span>📄 ${esc(f.name)} · ${kb(f.size)}</span><button class="b o" data-x="${i}">✕</button></div>`).join("");P.showBd(FS.length>0)};
 P.onFiles=fs=>{fs.filter(isPdf).forEach(f=>FS.push(f));P.st("");dr()};P.q("#sfl").onclick=e=>{const b=e.target.closest("[data-x]");if(b){FS.splice(+b.dataset.x,1);dr()}};
 P.q("#sfb").onclick=guard(P,P.q("#sfb"),async()=>{const q=P.q("#sfq").value;if(!q.trim()||!FS.length){P.st("ফাইল বাছুন আর কী খুঁজবেন লিখুন।",1);return}
  const cs=P.q("#sfc").checked,needle=cs?q:q.toLowerCase(),pj=await pjs();let tot=0,h="";P.q("#sfr").innerHTML="";
  for(let fi=0;fi<FS.length;fi++){const f=FS[fi];P.st("খোঁজা হচ্ছে ("+(fi+1)+"/"+FS.length+"): "+f.name);const doc=await pj.getDocument({data:await f.arrayBuffer()}).promise;let fh="",fc=0;
   for(let p=1;p<=doc.numPages;p++){const tc=await(await doc.getPage(p)).getTextContent(),txt=tc.items.map(i=>i.str).join(" ").replace(/\s+/g," "),hay=cs?txt:txt.toLowerCase();let i=-1,pc=0;
    while((i=hay.indexOf(needle,i+1))>=0&&fc<300){const a=Math.max(0,i-45),b=Math.min(txt.length,i+needle.length+45);fh+=`<div class="hit"><b>পাতা ${p}</b>: …${esc(txt.slice(a,i))}<mark>${esc(txt.slice(i,i+needle.length))}</mark>${esc(txt.slice(i+needle.length,b))}…</div>`;fc++;pc++}}
   doc.destroy();tot+=fc;h+=`<h3 style="margin:16px 0 4px;word-break:break-all">📄 ${esc(f.name)} <small>(${fc}টা)</small></h3>`+(fh||'<div class="cmn">পাওয়া যায়নি।</div>')}
  P.q("#sfr").innerHTML=h;P.st(tot?"মোট "+tot+"টা জায়গায় পাওয়া গেছে।":"কোথাও পাওয়া যায়নি।",!tot)});
 reg("searchpdf",()=>P.open())}

// ---------- View as PDF
{const P=mkPage({id:"viewpdf",title:"View as PDF",sub:"Open and read a PDF file right here, with zoom, without sending it anywhere",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I view a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Scroll to read. Use the plus and minus buttons to zoom.</li></ol>']],
 body:`<div class="tbar"><button class="b o" id="vz1">−</button><span id="vzl">100%</span><button class="b o" id="vz2">+</button><span id="vpn"></span></div><div id="vh" style="overflow:auto"></div>`});
 let F=null,Z=1;const draw=async()=>{if(!F)return;P.q("#vzl").textContent=Math.round(Z*100)+"%";P.st("পাতা তৈরি হচ্ছে...");try{const base=Math.min(window.innerWidth-28,860),R=await viewer(P.q("#vh"),F,{width:Math.round(base*Z),onPage:(n,t)=>P.st("পাতা "+n+"/"+t+" ...")});P.q("#vpn").textContent=R.length+" পাতা";P.st("")}catch(e){P.st("ত্রুটি: "+e.message,1)}};
 P.onFiles=fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;Z=1;P.showBd(true);draw()};
 P.q("#vz1").onclick=()=>{Z=Math.max(.5,Z-.25);draw()};P.q("#vz2").onclick=()=>{Z=Math.min(3,Z+.25);draw()};
 reg("viewpdf",()=>P.open())}

// ---------- Print PDF
{const pa=document.createElement("div");pa.id="printarea";document.body.appendChild(pa);
 const P=mkPage({id:"print",title:"Print PDF",sub:"Print a PDF or only the pages you choose, on your phone or computer",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I print a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Choose the pages and the print quality.</li><li>Press Print and pick your printer, or Save as PDF, in the window that opens.</li></ol>']],
 body:`<div id="pri" class="spi"></div><label>Pages (empty = all pages)<input type="text" id="prr" placeholder="1-3, 5"></label><label>Print quality<select id="prq"><option value="100">Draft (100 DPI)</option><option value="150" selected>Normal (150 DPI)</option><option value="200">High (200 DPI)</option></select></label><button class="b" id="prb">Print</button>`});
 let F=null;P.onFiles=fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;P.q("#pri").textContent="📄 "+f.name+" · "+kb(f.size);P.st("");P.showBd(true)};
 P.q("#prb").onclick=guard(P,P.q("#prb"),async()=>{if(!F)return;const sel=P.q("#prr").value.trim(),dpi=+P.q("#prq").value;pa.innerHTML="";const imgs=[];
  const pj=await pjs(),doc=await pj.getDocument({data:await F.arrayBuffer()}).promise,n=doc.numPages,pages=sel?rng(sel,n).map(i=>i+1):[...Array(n)].map((_,i)=>i+1);doc.destroy();if(!pages.length)throw new Error("পাতার ঘর ঠিকমতো লিখুন।");
  await pdfPages(F,dpi,false,async(c,p,t)=>{if(!pages.includes(p))return;P.st("তৈরি হচ্ছে: পাতা "+p+"/"+t);const im=new Image();im.src=URL.createObjectURL(await cb(c,"image/jpeg",.9));imgs.push(im);pa.appendChild(im)});
  await Promise.all(imgs.map(im=>im.decode().catch(()=>{})));P.st("প্রিন্টের জানালা খুলছে...");await sleep(200);window.print();P.st("");setTimeout(()=>{pa.innerHTML=""},60000)});
 reg("print",()=>P.open())}

// ---------- Booklet
{const P=mkPage({id:"booklet",title:"Create booklet",sub:"Rearrange the pages of a PDF so that, printed on both sides and folded, they form a booklet",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I create a booklet from a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Choose the paper size and the binding side.</li><li>Create the booklet, print it double-sided (flip on short edge), fold the sheets in the middle and staple.</li></ol>'],["How does it work?","Two pages of the original are placed side by side on each sheet in an order that makes the folded sheets read correctly. If the page count is not a multiple of four, blank pages are added."]],
 body:`<div id="bki" class="spi"></div><div class="gr2"><label>Paper size<select id="bks"><option value="a4">A4</option><option value="letter">Letter</option></select></label><label>Binding<select id="bkd"><option value="l">Left edge (normal)</option><option value="r">Right edge (e.g. Bangla/Arabic)</option></select></label></div><button class="b" id="bkb">Create booklet</button><div class="res"></div>`});
 let F=null;P.onFiles=fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;P.q("#bki").textContent="📄 "+f.name+" · "+kb(f.size);P.st("");P.q(".res").innerHTML="";P.showBd(true)};
 P.q("#bkb").onclick=guard(P,P.q("#bkb"),async()=>{if(!F)return;P.st("তৈরি হচ্ছে...");await lib("pdflib");const src=await ld(F),out=await PDFLib.PDFDocument.create(),n0=src.getPageCount(),emb=await out.embedPdf(src,src.getPageIndices());
  const n=Math.ceil(n0/4)*4,pg=i=>i<n0?emb[i]:null,[SW,SH]=P.q("#bks").value==="a4"?[841.89,595.28]:[792,612],rtl=P.q("#bkd").value==="r",hw=SW/2;
  const put=(sheet,e,left)=>{if(!e)return;const s=Math.min(hw/e.width,SH/e.height),w=e.width*s,h=e.height*s,x0=left?0:hw;sheet.drawPage(e,{x:x0+(hw-w)/2,y:(SH-h)/2,width:w,height:h})};
  for(let k=0;k<n/4;k++){const f=out.addPage([SW,SH]),b=out.addPage([SW,SH]),a1=n-1-2*k,a2=2*k,c1=2*k+1,c2=n-2-2*k;
   if(!rtl){put(f,pg(a1),true);put(f,pg(a2),false);put(b,pg(c1),true);put(b,pg(c2),false)}else{put(f,pg(a2),true);put(f,pg(a1),false);put(b,pg(c2),true);put(b,pg(c1),false)}}
  await showRes(P,[{name:base(F)+"-booklet.pdf",blob:pb(await out.save())}]);P.st("হয়ে গেছে। দুই পাশে প্রিন্ট করুন (short edge flip), মাঝখানে ভাঁজ করে স্টেপল করুন।")});
 reg("booklet",()=>P.open())}

// ---------- Halve PDF pages
{const P=mkPage({id:"halve",title:"Halve PDF pages",sub:"Cut every page of a PDF in half, for example to separate two scanned pages that lie side by side",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I halve the pages of a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Choose whether to cut left and right, or top and bottom, and which half comes first.</li><li>Start the process and save the new PDF.</li></ol>']],
 body:`<div id="hvi" class="spi"></div><div class="gr2"><label>Cut<select id="hvd"><option value="v">Left and right (vertical cut)</option><option value="h">Top and bottom (horizontal cut)</option></select></label><label>Order<select id="hvo"><option value="n">Left / top half first</option><option value="r">Right / bottom half first</option></select></label></div><button class="b" id="hvb">Halve pages</button><div class="res"></div>`});
 let F=null;P.onFiles=fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;P.q("#hvi").textContent="📄 "+f.name+" · "+kb(f.size);P.st("");P.q(".res").innerHTML="";P.showBd(true)};
 P.q("#hvb").onclick=guard(P,P.q("#hvb"),async()=>{if(!F)return;P.st("কাজ চলছে...");await lib("pdflib");const src=await ld(F),out=await PDFLib.PDFDocument.create(),vert=P.q("#hvd").value==="v",rev=P.q("#hvo").value==="r",n=src.getPageCount();
  for(let i=0;i<n;i++){const halves=[0,1];if(rev)halves.reverse();for(const hh of halves){const[p]=await out.copyPages(src,[i]);out.addPage(p);const[vw,vh]=vdim(p),box=vert?(hh?vbox(p,vw/2,0,vw,vh):vbox(p,0,0,vw/2,vh)):(hh?vbox(p,0,vh/2,vw,vh):vbox(p,0,0,vw,vh/2));p.setMediaBox(...box);p.setCropBox(...box)}}
  await showRes(P,[{name:base(F)+"-halved.pdf",blob:pb(await out.save())}]);P.st("হয়ে গেছে। "+n+" পাতা থেকে "+n*2+" পাতা হয়েছে।")});
 reg("halve",()=>P.open())}

// ---------- Crop PDF
{const P=mkPage({id:"crop",title:"Crop PDF",sub:"Cut away the borders of every page of a PDF – see the result on the preview before you save",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I crop a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Move the sliders until the red frame on the preview shows the part you want to keep.</li><li>Start the crop and save the new PDF.</li></ol>']],
 body:`<div id="cri" class="spi"></div><div class="cropv" id="crv"></div>
 <div class="rw"><label style="flex:1;margin:0">Top <b id="cvt">0</b>%<input type="range" class="rg" id="crt" min="0" max="45" value="0"></label><label style="flex:1;margin:0">Bottom <b id="cvb">0</b>%<input type="range" class="rg" id="crb" min="0" max="45" value="0"></label></div>
 <div class="rw"><label style="flex:1;margin:0">Left <b id="cvl">0</b>%<input type="range" class="rg" id="crl" min="0" max="45" value="0"></label><label style="flex:1;margin:0">Right <b id="cvr">0</b>%<input type="range" class="rg" id="crr" min="0" max="45" value="0"></label></div>
 <button class="b" id="crg">Crop PDF</button><div class="res"></div>`});
 let F=null,box=null;const mv=()=>{const t=+P.q("#crt").value,b=+P.q("#crb").value,l=+P.q("#crl").value,r=+P.q("#crr").value;[["t",t],["b",b],["l",l],["r",r]].forEach(([k,v])=>P.q("#cv"+k).textContent=v);
  if(box){const w=box.cw,h=box.ch;Object.assign(P.q(".cropr").style,{left:l/100*w+"px",top:t/100*h+"px",width:w*(1-(l+r)/100)+"px",height:h*(1-(t+b)/100)+"px"})}};
 ["#crt","#crb","#crl","#crr"].forEach(s=>P.q(s).oninput=mv);
 P.onFiles=async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;P.q("#cri").textContent="📄 "+f.name+" · "+kb(f.size);P.q(".res").innerHTML="";P.showBd(true);P.st("প্রিভিউ তৈরি হচ্ছে...");
  try{const host=P.q("#crv");const R=await viewer(host,f,{pages:[1],width:Math.min(window.innerWidth-60,420)});box=R[0];host.style.width=box.cw+"px";host.style.height=box.ch+"px";const r=document.createElement("div");r.className="cropr";host.appendChild(r);["#crt","#crb","#crl","#crr"].forEach(s=>P.q(s).value=0);mv();P.st("")}catch(e){P.st("ত্রুটি: "+e.message,1)}};
 P.q("#crg").onclick=guard(P,P.q("#crg"),async()=>{if(!F)return;const t=+P.q("#crt").value/100,b=+P.q("#crb").value/100,l=+P.q("#crl").value/100,r=+P.q("#crr").value/100;if(!(t||b||l||r))throw new Error("আগে স্লাইডার সরিয়ে কাটার মাপ ঠিক করুন।");
  P.st("কাটা হচ্ছে...");await lib("pdflib");const d=await ld(F);d.getPages().forEach(p=>{const[vw,vh]=vdim(p),bx=vbox(p,l*vw,t*vh,vw*(1-r),vh*(1-b));p.setMediaBox(...bx);p.setCropBox(...bx)});
  await showRes(P,[{name:base(F)+"-cropped.pdf",blob:pb(await d.save())}]);P.st("হয়ে গেছে। সব পাতা কাটা হয়েছে।")});
 reg("crop",()=>P.open())}

// ---------- Bookmark PDF
{const P=mkPage({id:"bookmark",title:"Bookmark PDF",sub:"Add bookmarks, a clickable table of contents, to a PDF – every bookmark jumps to a page",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I add bookmarks to a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Add a bookmark for each place: write a title and the page number it should jump to.</li><li>Save the PDF with bookmarks. Open it in a PDF reader to see the bookmark list.</li></ol>']],
 info:[["Existing bookmarks","Bookmarks that already exist in the PDF are loaded into the list so you can edit them. Saving replaces the old bookmark list with the one shown here."]],
 body:`<div id="bmi" class="spi"></div><div id="bml"></div><div class="tl"><button class="b o" id="bma">+ Add bookmark</button></div><button class="b" id="bmg">Save PDF with bookmarks</button><div class="res"></div>`});
 let F=null,N=0,rows=[];
 const draw=()=>{P.q("#bml").innerHTML=rows.map((r,i)=>`<div class="rw"><input type="text" data-i="${i}" data-k="t" value="${esc(r.t)}" placeholder="Title"><input type="number" data-i="${i}" data-k="p" min="1" max="${N}" value="${r.p}" style="width:84px"><button class="b o" data-x="${i}" style="min-height:40px;padding:2px 12px;flex:none">✕</button></div>`).join("")};
 P.q("#bml").oninput=e=>{const t=e.target;if(t.dataset.i===undefined)return;rows[+t.dataset.i][t.dataset.k]=t.dataset.k==="p"?(+t.value||1):t.value};
 P.q("#bml").onclick=e=>{const b=e.target.closest("[data-x]");if(b){rows.splice(+b.dataset.x,1);draw()}};
 P.q("#bma").onclick=()=>{rows.push({t:"",p:Math.min(N,(rows.length?rows[rows.length-1].p:0)+1)||1});draw()};
 P.onFiles=async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;rows=[];P.q(".res").innerHTML="";P.q("#bmi").textContent="📄 "+f.name+" · "+kb(f.size);P.st("ফাইল পড়া হচ্ছে...");
  try{const pj=await pjs(),doc=await pj.getDocument({data:await f.arrayBuffer()}).promise;N=doc.numPages;
   try{const ol=await doc.getOutline();const walk=async(L,d)=>{for(const it of L||[]){let pg=0;try{let dest=it.dest;if(typeof dest==="string")dest=await doc.getDestination(dest);if(dest)pg=(await doc.getPageIndex(dest[0]))+1}catch(e){}rows.push({t:(d?"– ".repeat(d):"")+it.title,p:pg||1});await walk(it.items,d+1)}};await walk(ol,0)}catch(e){}
   doc.destroy()}catch(e){P.st("ফাইলটা খোলা যায়নি।",1);return}
  if(!rows.length)rows.push({t:"",p:1});draw();P.showBd(true);P.st(rows.length>1||rows[0].t?"আগের বুকমার্ক তালিকায় আনা হয়েছে।":"")};
 P.q("#bmg").onclick=guard(P,P.q("#bmg"),async()=>{if(!F)return;const items=rows.filter(r=>r.t.trim()&&r.p>=1&&r.p<=N);if(!items.length)throw new Error("কমপক্ষে একটা বুকমার্কের নাম লিখুন।");
  await lib("pdflib");const{PDFName,PDFHexString}=PDFLib,d=await ld(F),ctx=d.context,pgs=d.getPages(),root=ctx.nextRef(),refs=items.map(()=>ctx.nextRef());
  items.forEach((it,i)=>{const dict=ctx.obj({Title:PDFHexString.fromText(it.t.trim()),Parent:root,Dest:[pgs[it.p-1].ref,PDFName.of("Fit")]});if(i)dict.set(PDFName.of("Prev"),refs[i-1]);if(i<items.length-1)dict.set(PDFName.of("Next"),refs[i+1]);ctx.assign(refs[i],dict)});
  ctx.assign(root,ctx.obj({Type:"Outlines",First:refs[0],Last:refs[items.length-1],Count:items.length}));d.catalog.set(PDFName.of("Outlines"),root);d.catalog.set(PDFName.of("PageMode"),PDFName.of("UseOutlines"));
  await showRes(P,[{name:base(F)+"-bookmarks.pdf",blob:pb(await d.save())}]);P.st("হয়ে গেছে। "+items.length+"টা বুকমার্ক বসেছে।")});
 reg("bookmark",()=>P.open())}

// ---------- Grayscale / Rasterize / Repair
async function raster(f,dpi,gray,fn){const pj=await pjs(),doc=await pj.getDocument({data:await f.arrayBuffer()}).promise;
  try{for(let i=1;i<=doc.numPages;i++){const pg=await doc.getPage(i),v=pg.getViewport({scale:1}),k=Math.min(dpi/72,8000/Math.max(v.width,v.height)),vp=pg.getViewport({scale:k}),[c,x]=cv(vp.width,vp.height);
    await pg.render({canvasContext:x,viewport:vp}).promise;
    if(gray){const im=x.getImageData(0,0,c.width,c.height),d=im.data;for(let j=0;j<d.length;j+=4){const g=.299*d[j]+.587*d[j+1]+.114*d[j+2];d[j]=d[j+1]=d[j+2]=g}x.putImageData(im,0,0)}
    await fn(c,i,doc.numPages,v.width,v.height);c.width=c.height=1}}finally{doc.destroy()}}
async function rasterPdf(f,dpi,q,gray,P,tag){const out=await PDFLib.PDFDocument.create();
  await raster(f,dpi,gray,async(c,i,n,w,h)=>{P.st((tag||"")+"পাতা "+i+"/"+n+" ...");const im=await out.embedJpg(await u8(await cb(c,"image/jpeg",q)));out.addPage([w,h]).drawImage(im,{x:0,y:0,width:w,height:h})});
  return out.save()}
function rzPage(id,title,sub,mode,qa){const P=mkPage({id,title,sub,drop:{accept:".pdf,application/pdf",multiple:true,help:"এক বা একাধিক PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},qa,
 info:mode==="repair"?[["How repairing works","The tool first tries to read and rewrite the file cleanly. If the file is too damaged for that, every page is drawn as a picture and a new PDF is built from the pictures (the text is then no longer selectable)."]]:[["Pages become pictures","Every page is drawn as a picture and a new PDF is built from the pictures. This removes hidden content and makes the page look the same everywhere, but the text can no longer be selected."]],
 body:`<div class="fl"></div><div class="gr2"><label>Resolution${mode==="repair"?" (only if pictures are needed)":""}<select class="rzd"><option value="100">100 DPI</option><option value="150" selected>150 DPI</option><option value="200">200 DPI</option><option value="300">300 DPI</option></select></label><label>Image quality<select class="rzq"><option value=".95">Best</option><option value=".85" selected>Good</option><option value=".7">Smaller file</option></select></label></div><button class="b rzb">${mode==="repair"?"Repair PDF":mode==="gray"?"Convert to grayscale":"Rasterize PDF"}</button><div class="res"></div>`});
 const FS=[],dr=()=>{P.q(".fl").innerHTML=FS.map((f,i)=>`<div class="cmf"><span>📄 ${esc(f.name)} · ${kb(f.size)}</span><button class="b o" data-x="${i}">✕</button></div>`).join("");P.showBd(FS.length>0)};
 P.onFiles=fs=>{fs.filter(isPdf).forEach(f=>FS.push(f));P.st("");P.q(".res").innerHTML="";dr()};P.q(".fl").onclick=e=>{const b=e.target.closest("[data-x]");if(b){FS.splice(+b.dataset.x,1);dr()}};
 P.q(".rzb").onclick=guard(P,P.q(".rzb"),async()=>{if(!FS.length)return;await lib("pdflib");const dpi=+P.q(".rzd").value,q=+P.q(".rzq").value,res=[];let notes=[];
  for(let i=0;i<FS.length;i++){const f=FS[i],tag="("+(i+1)+"/"+FS.length+") "+f.name+": ";P.st(tag+"কাজ চলছে...");let bytes,sfx=mode==="gray"?"-grayscale":mode==="raster"?"-rasterized":"-repaired";
   if(mode==="repair"){let ok=false;try{const d=await PDFLib.PDFDocument.load(await f.arrayBuffer(),{ignoreEncryption:true,throwOnInvalidObject:false,updateMetadata:false});if(d.getPageCount()>0){bytes=await d.save();const pj=await pjs(),t=await pj.getDocument({data:bytes.slice()}).promise;ok=t.numPages>0;t.destroy()}}catch(e){ok=false}
    if(!ok){bytes=await rasterPdf(f,dpi,q,false,P,tag);notes.push(f.name+": ফাইল খুব ভাঙা ছিল, তাই পাতাগুলো ছবি করে নতুন PDF বানানো হয়েছে।")}}
   else bytes=await rasterPdf(f,dpi,q,mode==="gray",P,tag);
   res.push({name:base(f)+sfx+".pdf",blob:pb(bytes)})}
  await showRes(P,res,mode+"-pdfs.zip");P.st("হয়ে গেছে। "+(notes.join(" ")||""))});
 return P}
{const a=rzPage("gray","PDF to grayscale","Turn a colored PDF into a black-and-white (grayscale) PDF, for example to print cheaper","gray",[["How can I convert a PDF to grayscale?",'<ol><li>Select the PDF files with the file selection box at the top of the page.</li><li>Choose resolution and quality, then start the conversion.</li><li>Save the grayscale PDFs.</li></ol>']]);reg("gray",()=>a.open());
 const b=rzPage("rasterize","Rasterize PDF","Turn every page of a PDF into a picture inside a new PDF, so the content looks the same everywhere","raster",[["How can I rasterize a PDF?",'<ol><li>Select the PDF files with the file selection box at the top of the page.</li><li>Choose resolution and quality, then start the conversion.</li><li>Save the new PDFs.</li></ol>']]);reg("rasterize",()=>b.open());
 const c=rzPage("repair","Repair PDF","Try to repair a damaged PDF that does not open or shows errors","repair",[["How can I repair a PDF?",'<ol><li>Select the damaged PDF files with the file selection box at the top of the page.</li><li>Start the repair.</li><li>Save the repaired PDFs and check that they open.</li></ol>']]);reg("repair",()=>c.open())}

// ---------- PDF to HTML / Markdown / RTF / ODT (PDF Converter-এর নতুন ফরম্যাট)
{const sel=$("#pcfmt");[["html","HTML (web page)"],["md","Markdown (MD)"],["rtf","RTF"],["odt","ODT (OpenDocument text)"]].forEach(([v,t])=>{const o=document.createElement("option");o.value=v;o.textContent=t;sel.appendChild(o)});
 const X=t=>t.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"").replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;"),
 isH=R=>{const z=R.flatMap(p=>p.lines.map(l=>l.s)).sort((a,b)=>a-b),m=z[Math.floor(z.length/2)]||12;return l=>l.s>m*1.25&&l.t.length<120},
 rtfx=t=>{let o="";for(const ch of t){const c=ch.charCodeAt(0);o+=ch==="\\"||ch==="{"||ch==="}"?"\\"+ch:c>126?"\\u"+(c>32767?c-65536:c)+"?":c<32?" ":ch}return o};
 async function conv(f,fm,R){const H=isH(R),b=base(f);
  if(fm==="html")return new Blob(['<!DOCTYPE html><html><head><meta charset="utf-8"><title>'+X(b)+'</title><style>body{font-family:sans-serif;max-width:800px;margin:20px auto;padding:0 14px;line-height:1.5}</style></head><body>'+R.map(p=>"<section>"+p.lines.map(l=>H(l)?"<h2>"+X(l.t)+"</h2>":"<p>"+X(l.t)+"</p>").join("")+"</section>").join("<hr>")+"</body></html>"],{type:"text/html;charset=utf-8"});
  if(fm==="md")return new Blob([R.map(p=>p.lines.map(l=>H(l)?"## "+l.t:l.t).join("\n\n")).join("\n\n---\n\n")],{type:"text/markdown;charset=utf-8"});
  if(fm==="rtf")return new Blob(["{\\rtf1\\ansi\\ansicpg1252\\deff0{\\fonttbl{\\f0 Arial;}}\\f0\\fs24 "+R.map(p=>p.lines.map(l=>(H(l)?"{\\b\\fs32 "+rtfx(l.t)+"}":rtfx(l.t))+"\\par\n").join("")).join("\\page\n")+"}"],{type:"application/rtf"});
  await lib("jszip");const Z=new JSZip(),Hd='<?xml version="1.0" encoding="UTF-8"?>';
  Z.file("mimetype","application/vnd.oasis.opendocument.text",{compression:"STORE"});
  Z.file("META-INF/manifest.xml",Hd+'<manifest:manifest xmlns:manifest="urn:oasis:names:tc:opendocument:xmlns:manifest:1.0" manifest:version="1.2"><manifest:file-entry manifest:full-path="/" manifest:media-type="application/vnd.oasis.opendocument.text"/><manifest:file-entry manifest:full-path="content.xml" manifest:media-type="text/xml"/></manifest:manifest>',{createFolders:false});
  Z.file("content.xml",Hd+'<office:document-content xmlns:office="urn:oasis:names:tc:opendocument:xmlns:office:1.0" xmlns:text="urn:oasis:names:tc:opendocument:xmlns:text:1.0" office:version="1.2"><office:body><office:text>'+R.map(p=>p.lines.map(l=>H(l)?'<text:h text:outline-level="2">'+X(l.t)+"</text:h>":"<text:p>"+X(l.t)+"</text:p>").join("")).join("")+"</office:text></office:body></office:document-content>",{createFolders:false});
  return Z.generateAsync({type:"blob",mimeType:"application/vnd.oasis.opendocument.text"})}
 const old=$("#pcb").onclick,EXT={html:"html",md:"md",rtf:"rtf",odt:"odt"};
 $("#pcb").onclick=async function(){const fm=$("#pcfmt").value;if(PC.d!=="from"||!EXT[fm])return old.call(this);
  if(!PC.fs.length){pcS("আগে ফাইল বাছুন।",1);return}$("#pcb").disabled=true;$("#pco").innerHTML="";const res=[];
  try{for(let i=0;i<PC.fs.length;i++){const f=PC.fs[i];pcS("কাজ চলছে ("+(i+1)+"/"+PC.fs.length+"): "+f.name+" ...");const R=await pdfLines(f);
    if(!R.some(p=>p.lines.length)){res.note=(res.note||"")+f.name+": লেখা পাওয়া যায়নি (স্ক্যান করা PDF হতে পারে, এর জন্য PDF OCR লাগবে)। ";continue}
    res.push({name:base(f)+"."+EXT[fm],blob:await conv(f,fm,R)})}
   if(!res.length)throw new Error(res.note||"কিছু তৈরি হয়নি।");pcShow(res);pcS("হয়ে গেছে। নিচের বাটনে চেপে নামান।")}
  catch(er){pcS("ত্রুটি: "+(er&&er.message||er),1)}$("#pcb").disabled=false};
 [["p2html","html"],["p2md","md"],["p2rtf","rtf"],["p2odt","odt"]].forEach(([id,f])=>{TL[id][2]="pc:from:"+f;TL[id][3]="ok"})}

// ---------- ছবি রূপান্তর: WEBP/HEIC/SVG
async function toCanvas(f,keepAlpha){const svg=/\.svg$/i.test(f.name)||f.type==="image/svg+xml";let src,w,h;
  if(svg){const u=URL.createObjectURL(new Blob([await f.text()],{type:"image/svg+xml"})),im=new Image();im.src=u;await im.decode();w=im.naturalWidth||1000;h=im.naturalHeight||1000;const k=Math.max(1,1600/Math.max(w,h));w=Math.round(w*k);h=Math.round(h*k);src=im;
    var rel=()=>URL.revokeObjectURL(u)}
  else{src=await createImageBitmap(f);w=src.width;h=src.height}
  let c,x;if(keepAlpha){c=document.createElement("canvas");c.width=w;c.height=h;x=c.getContext("2d")}else[c,x]=cv(w,h);
  x.drawImage(src,0,0,w,h);if(src.close)src.close();if(rel)rel();return c}
function icPage(id,title,sub,accept,out,qa,heic){const P=mkPage({id,title,sub,drop:{accept,multiple:true,help:"এক বা একাধিক ফাইল বাছুন। ফাইল আপনার ফোনেই থাকে।"},qa,
 info:heic?[["HEIC support","HEIC pictures can only be opened if your browser can display them (for example Safari, or a recent Chrome with HEIC support). If a file cannot be opened, change the camera setting to JPG, or export the picture as JPG from the gallery first."]]:[["Quality","The picture is only converted, never uploaded."]],
 body:`<div class="fl"></div>${out==="jpg"?'<label>Image quality<select class="icq"><option value=".95">Best</option><option value=".85" selected>Good</option><option value=".7">Smaller file</option></select></label>':""}<button class="b icb">Convert</button><div class="res"></div>`});
 const FS=[],dr=()=>{P.q(".fl").innerHTML=FS.map((f,i)=>`<div class="cmf"><span>🖼️ ${esc(f.name)} · ${kb(f.size)}</span><button class="b o" data-x="${i}">✕</button></div>`).join("");P.showBd(FS.length>0)};
 P.onFiles=fs=>{fs.forEach(f=>FS.push(f));P.st("");P.q(".res").innerHTML="";dr()};P.q(".fl").onclick=e=>{const b=e.target.closest("[data-x]");if(b){FS.splice(+b.dataset.x,1);dr()}};
 P.q(".icb").onclick=guard(P,P.q(".icb"),async()=>{if(!FS.length)return;const q=P.q(".icq")?+P.q(".icq").value:.9,res=[],bad=[];let doc=null;if(out==="pdf"){await lib("pdflib");doc=await PDFLib.PDFDocument.create()}
  for(let i=0;i<FS.length;i++){const f=FS[i];P.st("কাজ চলছে ("+(i+1)+"/"+FS.length+"): "+f.name);
   try{const c=await toCanvas(f,out==="png");
    if(out==="pdf"){const im=await doc.embedJpg(await u8(await cb(c,"image/jpeg",.92)));doc.addPage([c.width*.5,c.height*.5]).drawImage(im,{x:0,y:0,width:c.width*.5,height:c.height*.5})}
    else res.push({name:base(f)+"."+out,blob:await cb(c,out==="png"?"image/png":"image/jpeg",q)})}
   catch(e){bad.push(f.name)}}
  if(out==="pdf"&&doc.getPageCount())res.push({name:(FS.length===1?base(FS[0]):"images")+".pdf",blob:pb(await doc.save())});
  if(!res.length)throw new Error(heic?"এই ব্রাউজার HEIC ফাইল খুলতে পারছে না। ক্যামেরার সেটিং JPG করুন, বা গ্যালারি থেকে JPG হিসেবে সেভ করে নিন।":"ফাইলগুলো খোলা যায়নি।");
  await showRes(P,res,id+".zip");P.st("হয়ে গেছে।"+(bad.length?" এই ফাইল খোলা যায়নি: "+bad.join(", "):""),!!bad.length)});return P}
{const mk=(id,t,s,acc,o,heic)=>{const p=icPage(id,t,s,acc,o,[["How can I use this tool?",'<ol><li>Select your files with the file selection box at the top of the page.</li><li>Start the conversion.</li><li>Save the result on your computer.</li></ol>'],],heic);reg(id,()=>p.open())};
 mk("webp2jpg","WEBP to JPG","Convert WEBP pictures to JPG, in one go","image/webp,.webp","jpg");
 mk("webp2png","WEBP to PNG","Convert WEBP pictures to PNG, keeping transparency","image/webp,.webp","png");
 mk("heic2jpg","HEIC to JPG","Convert HEIC pictures from iPhones to JPG","image/heic,image/heif,.heic,.heif","jpg",1);
 mk("heic2png","HEIC to PNG","Convert HEIC pictures from iPhones to PNG","image/heic,image/heif,.heic,.heif","png",1);
 mk("heic2pdf","HEIC to PDF","Put HEIC pictures from iPhones into a PDF","image/heic,image/heif,.heic,.heif","pdf",1);
 mk("svg2pdf","SVG to PDF","Convert SVG graphics to PDF","image/svg+xml,.svg","pdf")}

// ---------- Write PDF / Text to PDF / Markdown to PDF
const LAT=/^[\u0009\u000A\u000D\u0020-\u00FF\u2018\u2019\u201C\u201D\u2013\u2014\u2022\u20AC\u2026]*$/;
const mdStrip=s=>s.replace(/!?\[([^\]]*)\]\([^)]*\)/g,"$1").replace(/(\*\*|__)(.*?)\1/g,"$2").replace(/(\*|_)(.*?)\1/g,"$2").replace(/`([^`]*)`/g,"$1");
async function textToPdf(text,o){await lib("pdflib");const{PDFDocument,StandardFonts,rgb}=PDFLib,[W,H]=o.size==="letter"?[612,792]:[595.28,841.89],M=o.margin,fs=o.fs,K=2;
  text=text.replace(/\r\n?/g,"\n").replace(/\t/g,"    ").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g,"");
  if(!text.trim())throw new Error("আগে কিছু লিখুন বা ফাইল দিন।");
  const lat=LAT.test(text),bl=[];let code=false;
  for(const raw of text.split("\n")){let ln=raw,m;
    if(o.md){if(/^```/.test(ln)){code=!code;continue}
      if(code){bl.push({t:ln,k:"code",ind:12});continue}
      if(m=ln.match(/^(#{1,3})\s+(.*)$/)){bl.push({t:mdStrip(m[2]),k:"h"+m[1].length});continue}
      if(m=ln.match(/^\s*([-*+]|\d+[.)])\s+(.*)$/)){bl.push({t:(/\d/.test(m[1])?m[1]+" ":"• ")+mdStrip(m[2]),k:"li",ind:14});continue}
      if(/^\s*(---+|\*\*\*+)\s*$/.test(ln)){bl.push({t:"",k:"hr"});continue}
      ln=mdStrip(ln)}
    bl.push({t:ln,k:ln.trim()?"p":"gap"})}
  let out,pg,ctx,cvs=[],fr,fb,fm;
  const FAM={sans:'"Noto Sans Bengali","Hind Siliguri","Noto Sans",Arial,sans-serif',serif:'"Noto Serif Bengali","Noto Serif",Georgia,"Times New Roman",serif',mono:'"Courier New",monospace'}[o.font];
  if(lat){out=await PDFDocument.create();const F=StandardFonts,s=o.font==="serif"?[F.TimesRoman,F.TimesRomanBold]:o.font==="mono"?[F.Courier,F.CourierBold]:[F.Helvetica,F.HelveticaBold];fr=await out.embedFont(s[0]);fb=await out.embedFont(s[1]);fm=await out.embedFont(F.Courier)}
  const newP=()=>{if(lat)pg=out.addPage([W,H]);else{const[c,x]=cv(W*K,H*K);cvs.push(c);ctx=x}};
  const meas=(s,b,mono,sz)=>{if(lat)return(mono?fm:b?fb:fr).widthOfTextAtSize(s,sz);ctx.font=(b?"bold ":"")+sz*K+"px "+(mono?'"Courier New",monospace':FAM);return ctx.measureText(s).width/K};
  const put=(s,x,y,sz,b,mono)=>{if(lat)pg.drawText(s,{x,y:H-y,size:sz,font:mono?fm:b?fb:fr,color:rgb(0,0,0)});else{ctx.fillStyle="#000";ctx.textBaseline="alphabetic";ctx.font=(b?"bold ":"")+sz*K+"px "+(mono?'"Courier New",monospace':FAM);ctx.fillText(s,x*K,y*K)}};
  newP();let y=M;
  for(const b of bl){const sz=b.k==="h1"?fs*1.8:b.k==="h2"?fs*1.4:b.k==="h3"?fs*1.2:b.k==="code"?fs*.9:fs,bold=b.k[0]==="h",mono=b.k==="code",lh=sz*1.35,ind=b.ind||0,av=W-2*M-ind;
    if(b.k==="gap"){y+=fs*.7;continue}if(b.k==="hr"){y+=fs*.6;continue}if(bold)y+=fs*.5;
    const lines=[];let line="";for(const w of b.t.split(" ")){const t=line?line+" "+w:w;if(meas(t,bold,mono,sz)>av&&line){lines.push(line);line=w}else line=t;
      while(meas(line,bold,mono,sz)>av&&line.length>1){let n=line.length;while(n>1&&meas(line.slice(0,n),bold,mono,sz)>av)n--;lines.push(line.slice(0,n));line=line.slice(n)}}
    lines.push(line);
    for(const l of lines){if(y+lh>H-M){newP();y=M}put(l,M+ind,y+sz*.9,sz,bold,mono);y+=lh}
    y+=bold?fs*.3:fs*.15}
  if(lat)return out.save();
  out=await PDFDocument.create();for(const c of cvs){const im=await out.embedJpg(await u8(await cb(c,"image/jpeg",.92)));out.addPage([W,H]).drawImage(im,{x:0,y:0,width:W,height:H})}return out.save()}
function wrPage(id,title,sub,c){const P=mkPage({id,title,sub,show:true,drop:c.drop,
 qa:[[c.qq,c.qa]],info:[["Any language","English text is saved as real, selectable PDF text. Text in other languages such as Bangla is drawn as pictures so that it always looks right."],["Formatting",c.md?"Headings (#, ##, ###), lists (- or 1.), code blocks and horizontal lines are supported.":"Every line of your text is kept as you wrote it."]],
 body:`<textarea class="wt" placeholder="${c.ph}" style="min-height:240px"></textarea>${c.chk?'<label class="ck"><input type="checkbox" class="wmd" checked>Use Markdown formatting (# heading, - list)</label>':""}<div class="gr2"><label>Page size<select class="wsz"><option value="a4">A4</option><option value="letter">Letter</option></select></label><label>Font<select class="wfn"><option value="sans">Sans-serif</option><option value="serif">Serif</option><option value="mono">Monospace</option></select></label></div><div class="gr2"><label>Font size<select class="wfs"><option>10</option><option selected>12</option><option>14</option><option>16</option><option>18</option></select></label><label>Margin<select class="wmg"><option value="30">Narrow</option><option value="50" selected>Normal</option><option value="72">Wide</option></select></label></div><label>File name<input type="text" class="wnm" value="document"></label><button class="b wgo">Create PDF</button><div class="res"></div>`});
 P.onFiles=async fs=>{let t="",n=0;for(const f of fs){if(/\.(txt|md|markdown|text|csv|log)$/i.test(f.name)||f.type.startsWith("text/")){t+=(t?"\n\n":"")+await f.text();n++}}
  if(!n){P.st("শুধু লেখার ফাইল (.txt, .md) দেওয়া যায়।",1);return}P.q(".wt").value=(P.q(".wt").value?P.q(".wt").value+"\n\n":"")+t;P.st(n+"টা ফাইলের লেখা নিচের বাক্সে বসানো হয়েছে।");if(c.base)P.q(".wnm").value=base(fs[0])};
 P.q(".wgo").onclick=guard(P,P.q(".wgo"),async()=>{P.st("PDF বানানো হচ্ছে...");const nm=(P.q(".wnm").value.trim().replace(/[\\\/:*?"<>|]+/g,"_")||"document")+".pdf",b=await textToPdf(P.q(".wt").value,{md:c.md||(P.q(".wmd")&&P.q(".wmd").checked),size:P.q(".wsz").value,font:P.q(".wfn").value,fs:+P.q(".wfs").value,margin:+P.q(".wmg").value});
  await showRes(P,[{name:nm,blob:pb(b)}]);P.st("হয়ে গেছে।")});return P}
{const a=wrPage("write","Write PDF","Type or paste your text and turn it into a PDF with headings and lists, right in your browser",{chk:1,drop:{accept:".txt,.md,text/plain",multiple:true,label:"Load text file",help:"চাইলে লেখার ফাইল (.txt, .md) দিতে পারেন, নইলে সরাসরি নিচে লিখুন।"},qq:"How can I write a PDF?",qa:'<ol><li>Type or paste your text into the box. You can also load a text file.</li><li>Choose page size, font and margin.</li><li>Press Create PDF and save the result.</li></ol>',ph:"Type your text here..."});reg("writepdf",()=>a.open());
 const b=wrPage("txt2pdf","Text to PDF","Convert text files to a PDF with your choice of page size, font and margin",{drop:{accept:".txt,text/plain",multiple:true,help:"এক বা একাধিক .txt ফাইল বাছুন। ফাইল আপনার ফোনেই থাকে।"},qq:"How can I convert a text file to PDF?",qa:'<ol><li>Select your text files with the file selection box at the top of the page.</li><li>Check the text, and choose page size, font and margin.</li><li>Press Create PDF and save the result.</li></ol>',ph:"The text of your files appears here. You can also type.",base:1});reg("txt2pdf",()=>b.open());
 const c=wrPage("md2pdf","Markdown to PDF","Convert Markdown files to a PDF with headings, lists and code blocks",{md:1,drop:{accept:".md,.markdown,text/markdown,text/plain",multiple:true,help:"এক বা একাধিক .md ফাইল বাছুন। ফাইল আপনার ফোনেই থাকে।"},qq:"How can I convert Markdown to PDF?",qa:'<ol><li>Select your Markdown files with the file selection box at the top of the page.</li><li>Choose page size, font and margin.</li><li>Press Create PDF and save the result.</li></ol>',ph:"# Heading\n\nYour Markdown appears here.",base:1});reg("md2pdf",()=>c.open())}

// ---------- Create PDF with a camera (Images to PDF-র ক্যামেরা রূপ)
{const ipEl=$("#ip"),h1=ipEl.querySelector("h1"),sub=ipEl.querySelector(".sub"),dz=ipEl.querySelector(".dz");
 const lab=document.createElement("label");lab.className="mgbtn cam hide";lab.style.cssText="margin:14px 0 0;background:#0F2765";lab.innerHTML='📷 Take photo<input type="file" accept="image/*" capture="environment" class="hide">';dz.insertBefore(lab,dz.querySelector("p"));
 lab.querySelector("input").onchange=e=>{const a=[...e.target.files];e.target.value="";ipAdd(a)};
 const mode=cam=>{h1.textContent=cam?"Create PDF with a camera":"Images to PDF";sub.textContent=cam?"Take photos of documents with your camera and put them into one PDF – add as many pages as you like":"Combine multiple pictures or photos into a single PDF – JPG, PNG and more, with the page size, orientation and margins you choose";lab.classList.toggle("hide",!cam);ipEl.classList.remove("hide");ipEl.scrollTop=0};
 XR["ov:ip"]=()=>mode(false);XR["x:camera"]=()=>mode(true);TL.campdf[2]="x:camera";TL.campdf[3]="ok"}

// ---------- Create photo collage
{const P=mkPage({id:"collage",title:"Create photo collage",sub:"Combine several photos into one picture – choose layout, spacing and background, and save it as JPG, PNG or PDF",drop:{accept:"image/*",multiple:true,help:"কয়েকটা ছবি বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I create a photo collage?",'<ol><li>Select your photos with the file selection box at the top of the page.</li><li>Choose layout, shape, spacing and background. The preview shows the result at once.</li><li>Press Create collage and save the picture.</li></ol>']],
 body:`<canvas id="cop" style="display:block;margin:6px auto;max-width:100%;border:1px solid #cfd9ee;border-radius:6px"></canvas><div id="col"></div>
 <div class="gr2"><label>Layout<select id="col1"><option value="grid">Grid</option><option value="row">One row</option><option value="column">One column</option></select></label><label>Shape<select id="col2"><option value="1">Square 1:1</option><option value="1.3333">Landscape 4:3</option><option value="0.75">Portrait 3:4</option><option value="1.7778">Wide 16:9</option><option value="0.5625">Tall 9:16</option></select></label></div>
 <div class="gr2"><label>Spacing<select id="col3"><option value="0">None</option><option value="8">Small</option><option value="16" selected>Medium</option><option value="32">Large</option></select></label><label>Background<input type="color" id="col4" value="#ffffff" style="height:44px;padding:2px"></label></div>
 <div class="gr2"><label>Size<select id="col5"><option value="1200">Small (1200 px)</option><option value="2000" selected>Medium (2000 px)</option><option value="3000">Large (3000 px)</option></select></label><label>Save as<select id="col6"><option value="jpg">JPG</option><option value="png">PNG</option><option value="pdf">PDF</option></select></label></div>
 <button class="b" id="cob">Create collage</button><div class="res"></div>`});
 const IM=[];let nid=0;
 const dr=()=>{P.q("#col").innerHTML=IM.map((m,i)=>`<div class="cmf"><span>${i+1}. ${esc(m.name)}</span><span style="display:flex;gap:6px;flex:none"><button class="b o" data-u="${i}">↑</button><button class="b o" data-n="${i}">↓</button><button class="b o" data-x="${i}">✕</button></span></div>`).join("");P.showBd(IM.length>0);prev()};
 function draw(c,Wm){const n=IM.length,R=+P.q("#col2").value,W=R>=1?Wm:Math.round(Wm*R),H=R>=1?Math.round(Wm/R):Wm,sc=Wm/1000,g=+P.q("#col3").value*sc;c.width=W;c.height=H;const x=c.getContext("2d");x.fillStyle=P.q("#col4").value;x.fillRect(0,0,W,H);if(!n)return;
  const L=P.q("#col1").value,cols=L==="row"?n:L==="column"?1:Math.max(1,Math.round(Math.sqrt(n*W/H))),rows=Math.ceil(n/cols);let i=0;
  for(let r=0;r<rows;r++){const k=Math.min(cols,n-i),ch=(H-g*(rows+1))/rows,cw=(W-g*(k+1))/k;
   for(let q=0;q<k;q++,i++){const m=IM[i].bm,dx=g+q*(cw+g),dy=g+r*(ch+g),s=Math.max(cw/m.width,ch/m.height),sw=cw/s,sh=ch/s;x.drawImage(m,(m.width-sw)/2,(m.height-sh)/2,sw,sh,dx,dy,cw,ch)}}}
 const prev=()=>draw(P.q("#cop"),Math.min(window.innerWidth-60,380));
 P.onFiles=async fs=>{for(const f of fs){if(!f.type.startsWith("image/"))continue;try{IM.push({id:++nid,name:f.name,bm:await createImageBitmap(f)})}catch(e){P.st(f.name+" খোলা যায়নি।",1)}}P.q(".res").innerHTML="";dr()};
 P.q("#col").onclick=e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.x!==undefined)IM.splice(+b.dataset.x,1);else{const i=+(b.dataset.u??b.dataset.n),j=b.dataset.u!==undefined?i-1:i+1;if(j<0||j>=IM.length)return;[IM[i],IM[j]]=[IM[j],IM[i]]}dr()};
 ["#col1","#col2","#col3","#col4"].forEach(s=>P.q(s).oninput=prev);
 P.q("#cob").onclick=guard(P,P.q("#cob"),async()=>{if(!IM.length)return;P.st("কোলাজ বানানো হচ্ছে...");const c=document.createElement("canvas");draw(c,+P.q("#col5").value);const f=P.q("#col6").value;let b,nm="collage."+f;
  if(f==="pdf"){await lib("pdflib");const d=await PDFLib.PDFDocument.create(),im=await d.embedJpg(await u8(await cb(c,"image/jpeg",.92))),w=c.width*.5,h=c.height*.5;d.addPage([w,h]).drawImage(im,{x:0,y:0,width:w,height:h});b=pb(await d.save())}
  else b=await cb(c,f==="png"?"image/png":"image/jpeg",.92);await showRes(P,[{name:nm,blob:b}]);P.st("হয়ে গেছে।")});
 reg("collage",()=>{P.open();prev()})}

// ---------- Create card
{const OC={birthday:["Happy Birthday!","Wishing you a day filled with joy, laughter and everything you love. May this new year of your life bring you happiness and success.","🎂","#ff9a9e,#fad0c4"],eid:["Eid Mubarak!","May Allah accept your prayers and fill your life with peace, health and happiness. Eid Mubarak to you and your family.","🌙","#1d976c,#93f9b9"],congrats:["Congratulations!","So proud of you and what you have achieved. You earned every bit of it. Wishing you even more success ahead.","🎉","#f6d365,#fda085"],thanks:["Thank You","Thank you so much for your help and kindness. It means more than words can say.","🙏","#a1c4fd,#c2e9fb"],love:["With Love","You make every day brighter. Thank you for being you.","❤️","#ff758c,#ff7eb3"],custom:["Your Title","Write your message here.","✨","#667eea,#764ba2"]};
 const P=mkPage({id:"card",title:"Create card",sub:"Design a greeting card with your own words and a photo, and save it as PDF or picture",show:true,
 qa:[["How can I create a card?",'<ol><li>Choose an occasion, or write your own title and message.</li><li>Pick colors, font and size. The preview changes as you type.</li><li>Press Create card and save the PDF or the picture.</li></ol>']],
 body:`<canvas id="cdp" style="display:block;margin:6px auto;max-width:100%;border:1px solid #cfd9ee;border-radius:6px"></canvas>
 <label>Occasion<select id="cd0">${Object.keys(OC).map(k=>`<option value="${k}">${{birthday:"Birthday",eid:"Eid",congrats:"Congratulations",thanks:"Thank you",love:"Love",custom:"Custom"}[k]}</option>`).join("")}</select></label>
 <label>Title<input type="text" id="cd1"></label><label>Message<textarea id="cd2" style="min-height:90px"></textarea></label><label>From<input type="text" id="cd3" placeholder="Your name"></label>
 <label>Photo (optional)<input type="file" id="cd4" accept="image/*"></label>
 <div class="gr2"><label>Background<select id="cd5"><option value="">Occasion colors</option><option value="#ff9a9e,#fad0c4">Pink</option><option value="#1d976c,#93f9b9">Green</option><option value="#f6d365,#fda085">Orange</option><option value="#a1c4fd,#c2e9fb">Blue</option><option value="#667eea,#764ba2">Purple</option><option value="#232526,#414345">Dark</option><option value="#ffffff,#f1f1f1">White</option></select></label><label>Text color<input type="color" id="cd6" value="#222222" style="height:44px;padding:2px"></label></div>
 <div class="gr2"><label>Font<select id="cd7"><option value="sans">Sans-serif</option><option value="serif">Serif</option><option value="hand">Handwriting</option></select></label><label>Size<select id="cd8"><option value="a6p">A6 portrait</option><option value="a6l">A6 landscape</option><option value="a5p">A5 portrait</option><option value="a5l">A5 landscape</option></select></label></div>
 <button class="b" id="cdb">Create card</button><div class="res"></div>`});
 let photo=null;const FAM={sans:'"Noto Sans Bengali","Hind Siliguri",Arial,sans-serif',serif:'"Noto Serif Bengali",Georgia,serif',hand:'"Segoe Script","Comic Sans MS",cursive'};
 function wrap(x,t,w){const out=[];for(const para of t.split("\n")){let l="";for(const wd of para.split(" ")){const s=l?l+" "+wd:wd;if(x.measureText(s).width>w&&l){out.push(l);l=wd}else l=s}out.push(l)}return out}
 function draw(c,Wm){const[o,sz]=P.q("#cd8").value.split("").length?[P.q("#cd8").value[2],P.q("#cd8").value.slice(0,2)]:["p","a6"],A=sz==="a6"?[105,148]:[148,210],ps=o==="p",mw=ps?A[0]:A[1],mh=ps?A[1]:A[0],W=Wm,H=Math.round(Wm*mh/mw),u=W/100,x=c.getContext("2d");c.width=W;c.height=H;
  const occ=OC[P.q("#cd0").value],cols=(P.q("#cd5").value||occ[3]).split(","),gr=x.createLinearGradient(0,0,W,H);gr.addColorStop(0,cols[0]);gr.addColorStop(1,cols[1]);x.fillStyle=gr;x.fillRect(0,0,W,H);
  x.strokeStyle="rgba(255,255,255,.75)";x.lineWidth=u*.8;x.strokeRect(u*4,u*4,W-u*8,H-u*8);x.textAlign="center";x.fillStyle=P.q("#cd6").value;const fam=FAM[P.q("#cd7").value];let y=u*12;
  if(photo){const s=Math.min(W*.6/photo.width,H*.3/photo.height),w=photo.width*s,h=photo.height*s;x.save();x.beginPath();x.rect((W-w)/2,y,w,h);x.clip();x.drawImage(photo,(W-w)/2,y,w,h);x.restore();y+=h+u*8}
  else{x.font=u*22+"px "+fam;x.fillText(occ[2],W/2,y+u*20);y+=u*32}
  x.font="bold "+u*(ps?9:8)+"px "+fam;for(const l of wrap(x,P.q("#cd1").value,W-u*24)){x.fillText(l,W/2,y+u*8);y+=u*(ps?11:10)}y+=u*4;
  x.font=u*(ps?5.2:4.8)+"px "+fam;for(const l of wrap(x,P.q("#cd2").value,W-u*24)){if(y>H-u*18)break;x.fillText(l,W/2,y+u*5);y+=u*(ps?7.2:6.6)}
  const fr=P.q("#cd3").value.trim();if(fr){x.font="italic "+u*5.4+"px "+fam;x.fillText("— "+fr,W/2,H-u*10)}}
 const prev=()=>draw(P.q("#cdp"),Math.min(window.innerWidth-60,360));
 const fill=()=>{const o=OC[P.q("#cd0").value];P.q("#cd1").value=o[0];P.q("#cd2").value=o[1];prev()};
 P.q("#cd0").onchange=fill;P.el.querySelectorAll("input,textarea,select").forEach(e=>{if(e.id!=="cd0"&&e.type!=="file")e.oninput=prev;if(e.tagName==="SELECT"&&e.id!=="cd0")e.onchange=prev});
 P.q("#cd4").onchange=async e=>{const f=e.target.files[0];photo=null;if(f)try{photo=await createImageBitmap(f)}catch(x){P.st("ছবি খোলা যায়নি।",1)}prev()};
 P.q("#cdb").onclick=guard(P,P.q("#cdb"),async()=>{P.st("কার্ড বানানো হচ্ছে...");const c=document.createElement("canvas");draw(c,1240);await lib("pdflib");const d=await PDFLib.PDFDocument.create(),im=await d.embedJpg(await u8(await cb(c,"image/jpeg",.93))),w=c.width*72/300,h=c.height*72/300;d.addPage([w,h]).drawImage(im,{x:0,y:0,width:w,height:h});
  await showRes(P,[{name:"card.pdf",blob:pb(await d.save())},{name:"card.png",blob:await cb(c,"image/png")}]);P.st("হয়ে গেছে।")});
 fill();reg("card",()=>{P.open();prev()})}

// ---------- Create PDF form
{const P=mkPage({id:"pdfform",title:"Create PDF form",sub:"Build a fillable PDF form with text fields, check boxes and drop-down lists – add the fields you need and save",show:true,
 qa:[["How can I create a PDF form?",'<ol><li>Write a title for the form.</li><li>Add the fields you need: choose the type and write the label.</li><li>Press Create PDF form and save it. People can fill the fields in any PDF reader.</li></ol>']],
 info:[["Fillable fields","The fields of the created PDF can be filled on a computer or phone with a normal PDF reader. Typing in fields supports English letters; for other languages use the labels only."]],
 body:`<label>Form title<input type="text" id="pf0" value="Application form"></label><div id="pfl"></div><div class="tl"><button class="b o" id="pfa">+ Add field</button></div><button class="b" id="pfg">Create PDF form</button><div class="res"></div>`});
 const R=[{k:"text",l:"Full name"},{k:"text",l:"Phone number"},{k:"multi",l:"Address"},{k:"check",l:"I agree to the terms"}];
 const T={text:"Text field",multi:"Multi-line text",check:"Check box",drop:"Drop-down list"};
 const dr=()=>{P.q("#pfl").innerHTML=R.map((r,i)=>`<div class="mgc" style="margin:8px 0"><div class="rw"><select data-i="${i}" data-k="k" style="flex:none;width:150px">${Object.keys(T).map(k=>`<option value="${k}"${r.k===k?" selected":""}>${T[k]}</option>`).join("")}</select><input type="text" data-i="${i}" data-k="l" value="${esc(r.l)}" placeholder="Label"><button class="b o" data-x="${i}" style="min-height:40px;padding:2px 12px;flex:none">✕</button></div>${r.k==="drop"?`<input type="text" data-i="${i}" data-k="o" value="${esc(r.o||"Option 1, Option 2, Option 3")}" placeholder="Options, separated by commas">`:""}</div>`).join("")};
 P.q("#pfl").oninput=e=>{const t=e.target;if(t.dataset.i!==undefined)R[+t.dataset.i][t.dataset.k]=t.value};P.q("#pfl").onchange=e=>{if(e.target.dataset.k==="k")dr()};
 P.q("#pfl").onclick=e=>{const b=e.target.closest("[data-x]");if(b){R.splice(+b.dataset.x,1);dr()}};P.q("#pfa").onclick=()=>{R.push({k:"text",l:""});dr()};
 const lab=async(d,pg,t,x,yTop,sz,H,bold,fonts)=>{if(!t)return 0;if(LAT.test(t)){pg.drawText(t,{x,y:H-yTop-sz,size:sz,font:bold?fonts.b:fonts.r});return fonts.r.widthOfTextAtSize(t,sz)}
  const K=3,[c,cx]=cv(10,10);cx.font=(bold?"bold ":"")+sz*K+"px 'Noto Sans Bengali','Hind Siliguri',Arial,sans-serif";const w=Math.ceil(cx.measureText(t).width)+4,[c2,x2]=cv(w,sz*K*1.5);x2.font=cx.font;x2.fillStyle="#000";x2.textBaseline="top";x2.fillText(t,2,sz*K*.12);
  const im=await d.embedJpg(await u8(await cb(c2,"image/jpeg",.92)));pg.drawImage(im,{x,y:H-yTop-sz*1.4,width:w/K,height:sz*1.5});return w/K};
 P.q("#pfg").onclick=guard(P,P.q("#pfg"),async()=>{const F=R.filter(r=>r.l.trim()||r.k==="check");if(!F.length)throw new Error("কমপক্ষে একটা ঘর যোগ করুন।");await lib("pdflib");const{PDFDocument,StandardFonts}=PDFLib,d=await PDFDocument.create(),fonts={r:await d.embedFont(StandardFonts.Helvetica),b:await d.embedFont(StandardFonts.HelveticaBold)},form=d.getForm(),W=595.28,H=841.89,M=50;
  let pg=d.addPage([W,H]),y=M;await lab(d,pg,P.q("#pf0").value.trim(),M,y,20,H,true,fonts);y+=44;let n=0;
  for(const r of F){const need=r.k==="multi"?100:r.k==="check"?30:56;if(y+need>H-M){pg=d.addPage([W,H]);y=M}const nm="field"+(++n);
   if(r.k==="check"){const cb=form.createCheckBox(nm);cb.addToPage(pg,{x:M,y:H-y-14,width:14,height:14});await lab(d,pg,r.l.trim(),M+24,y,12,H,false,fonts);y+=30}
   else{await lab(d,pg,r.l.trim(),M,y,12,H,false,fonts);y+=18;
    if(r.k==="text"){const f=form.createTextField(nm);f.addToPage(pg,{x:M,y:H-y-24,width:W-2*M,height:24,borderWidth:1});y+=38}
    else if(r.k==="multi"){const f=form.createTextField(nm);f.enableMultiline();f.addToPage(pg,{x:M,y:H-y-80,width:W-2*M,height:80,borderWidth:1});y+=94}
    else{const f=form.createDropdown(nm),o=(r.o||"Option 1, Option 2, Option 3").split(",").map(s=>s.trim()).filter(Boolean).filter(s=>LAT.test(s));f.addOptions(o.length?o:["Option 1"]);f.addToPage(pg,{x:M,y:H-y-24,width:W-2*M,height:24,borderWidth:1});y+=38}}}
  await showRes(P,[{name:"form.pdf",blob:pb(await d.save())}]);P.st("হয়ে গেছে। "+n+"টা ঘর বসেছে।")});
 reg("pdfform",()=>{if(!P.q("#pfl").innerHTML)dr();P.open()})}

// ---------- Create invoice visually
{const P=mkPage({id:"invvis",title:"Create invoice visually",sub:"Fill in your invoice and watch it take shape in the preview – then save it as a PDF",show:true,
 qa:[["How can I create an invoice?",'<ol><li>Fill in the sender, the customer and the invoice details.</li><li>Add the lines of your invoice with quantity and price. The preview and the total update at once.</li><li>Press Create invoice PDF and save it.</li></ol>']],
 info:[["Any language","Names and descriptions can be written in Bangla or any other language."]],
 body:`<canvas id="ivp" style="display:block;margin:6px auto;max-width:100%;border:1px solid #cfd9ee;border-radius:6px"></canvas>
 <div class="gr2"><label>From (your company)<input type="text" id="iv1" value="Jahoss Enterprise Limited"></label><label>Your address / contact<textarea id="iv2" style="min-height:70px">Naya Paltan, Dhaka</textarea></label></div>
 <div class="gr2"><label>Bill to (customer)<input type="text" id="iv3"></label><label>Customer address<textarea id="iv4" style="min-height:70px"></textarea></label></div>
 <div class="gr2"><label>Invoice number<input type="text" id="iv5" value="INV-001"></label><label>Currency<input type="text" id="iv6" value="BDT"></label></div>
 <div class="gr2"><label>Date<input type="date" id="iv7"></label><label>Due date<input type="date" id="iv8"></label></div>
 <div id="ivl"></div><div class="tl"><button class="b o" id="iva">+ Add line</button></div>
 <div class="gr2"><label>Tax (%)<input type="number" id="iv9" value="0" min="0" step="0.1"></label><label>Discount (amount)<input type="number" id="iv10" value="0" min="0"></label></div>
 <label>Notes / payment details<textarea id="iv11" style="min-height:70px"></textarea></label><button class="b" id="ivg">Create invoice PDF</button><div class="res"></div>`});
 const L=[{d:"Service",q:1,p:0}],today=new Date().toISOString().slice(0,10);P.q("#iv7").value=today;
 const dr=()=>{P.q("#ivl").innerHTML=L.map((r,i)=>`<div class="rw"><input type="text" data-i="${i}" data-k="d" value="${esc(r.d)}" placeholder="Description"><input type="number" data-i="${i}" data-k="q" value="${r.q}" min="0" step="any" style="width:64px" aria-label="Qty"><input type="number" data-i="${i}" data-k="p" value="${r.p}" min="0" step="any" style="width:96px" aria-label="Price"><button class="b o" data-x="${i}" style="min-height:40px;padding:2px 12px;flex:none">✕</button></div>`).join("")};
 P.q("#ivl").oninput=e=>{const t=e.target;if(t.dataset.i===undefined)return;L[+t.dataset.i][t.dataset.k]=t.dataset.k==="d"?t.value:(+t.value||0);prev()};
 P.q("#ivl").onclick=e=>{const b=e.target.closest("[data-x]");if(b){L.splice(+b.dataset.x,1);dr();prev()}};P.q("#iva").onclick=()=>{L.push({d:"",q:1,p:0});dr();prev()};
 const money=n=>n.toLocaleString("en-US",{minimumFractionDigits:2,maximumFractionDigits:2});
 function draw(c,Wm){const W=Wm,u=W/794,F='"Noto Sans Bengali","Hind Siliguri",Arial,sans-serif',cur=P.q("#iv6").value.trim();let x=c.getContext("2d");
  const lines=(t,w,sz,b)=>{x.font=(b?"bold ":"")+sz*u+"px "+F;const o=[];for(const para of String(t).split("\n")){let l="";for(const wd of para.split(" ")){const s=l?l+" "+wd:wd;if(x.measureText(s).width>w*u&&l){o.push(l);l=wd}else l=s}o.push(l)}return o};
  // height estimate: draw once on a tall scratch canvas, then crop
  const sc=document.createElement("canvas");sc.width=W;sc.height=Math.round(4000*u);x=sc.getContext("2d");x.fillStyle="#fff";x.fillRect(0,0,sc.width,sc.height);
  const T=(t,px,py,sz,b,al,col)=>{x.font=(b?"bold ":"")+sz*u+"px "+F;x.textAlign=al||"left";x.fillStyle=col||"#111";x.textBaseline="alphabetic";x.fillText(t,px*u,py*u)};
  let y=70;T("INVOICE",50,y,30,true,"left","#0F2765");T("# "+P.q("#iv5").value,744,y-4,14,false,"right","#333");y+=30;
  let ya=y;T(P.q("#iv1").value||"",50,y+10,15,true);let yy=y+30;lines(P.q("#iv2").value,300,11).forEach(l=>{T(l,50,yy,11,false,"left","#444");yy+=15});
  T("Bill to",450,ya+10,11,false,"left","#777");T(P.q("#iv3").value||"",450,ya+28,14,true);let y2=ya+48;lines(P.q("#iv4").value,290,11).forEach(l=>{T(l,450,y2,11,false,"left","#444");y2+=15});
  y=Math.max(yy,y2)+14;T("Date: "+P.q("#iv7").value,50,y,11);if(P.q("#iv8").value)T("Due: "+P.q("#iv8").value,450,y,11);y+=22;
  x.fillStyle="#0F2765";x.fillRect(50*u,y*u,694*u,26*u);T("Description",58,y+18,11,true,"left","#fff");T("Qty",470,y+18,11,true,"right","#fff");T("Price",580,y+18,11,true,"right","#fff");T("Amount",736,y+18,11,true,"right","#fff");y+=26;
  let sub=0;L.forEach((r,i)=>{const a=r.q*r.p;sub+=a;const dl=lines(r.d,390,11),h=Math.max(1,dl.length)*15+10;if(i%2){x.fillStyle="#f4f7fc";x.fillRect(50*u,y*u,694*u,h*u)}
   dl.forEach((l,k)=>T(l,58,y+17+k*15,11));T(String(r.q),470,y+17,11,false,"right");T(money(r.p),580,y+17,11,false,"right");T(money(a),736,y+17,11,false,"right");y+=h});
  x.strokeStyle="#cfd9ee";x.lineWidth=u;x.beginPath();x.moveTo(50*u,y*u);x.lineTo(744*u,y*u);x.stroke();y+=22;
  const tax=sub*(+P.q("#iv9").value||0)/100,dis=+P.q("#iv10").value||0,tot=sub+tax-dis;
  const row=(a,b,bold)=>{T(a,560,y,bold?13:11,bold,"right","#333");T(b,744,y,bold?13:11,bold,"right");y+=bold?24:19};
  row("Subtotal",cur+" "+money(sub));if(tax)row("Tax ("+P.q("#iv9").value+"%)",cur+" "+money(tax));if(dis)row("Discount","- "+cur+" "+money(dis));row("Total",cur+" "+money(tot),true);
  const nt=P.q("#iv11").value.trim();if(nt){y+=14;T("Notes",50,y,11,true);y+=16;lines(nt,694,11).forEach(l=>{T(l,50,y,11,false,"left","#444");y+=15})}
  y+=50;const H=Math.max(Math.round(1123*u),Math.round(y*u));c.width=W;c.height=H;const cx=c.getContext("2d");cx.fillStyle="#fff";cx.fillRect(0,0,W,H);cx.drawImage(sc,0,0,W,H,0,0,W,H);return H/u}
 const prev=()=>draw(P.q("#ivp"),Math.min(window.innerWidth-60,420));
 P.el.querySelectorAll("#iv1,#iv2,#iv3,#iv4,#iv5,#iv6,#iv7,#iv8,#iv9,#iv10,#iv11").forEach(e=>e.oninput=prev);
 P.q("#ivg").onclick=guard(P,P.q("#ivg"),async()=>{P.st("ইনভয়েস বানানো হচ্ছে...");const c=document.createElement("canvas"),hp=draw(c,1588);await lib("pdflib");const d=await PDFLib.PDFDocument.create(),im=await d.embedJpg(await u8(await cb(c,"image/jpeg",.93))),w=595.28,h=hp*595.28/794;d.addPage([w,h]).drawImage(im,{x:0,y:0,width:w,height:h});
  await showRes(P,[{name:"invoice-"+(P.q("#iv5").value||"1").replace(/[^\w-]+/g,"_")+".pdf",blob:pb(await d.save())}]);P.st("হয়ে গেছে।")});
 dr();reg("invvis",()=>{P.open();prev()})}

// ---------- Annotate / Redact / Make fillable : পাতার ওপর আঁকার টুল
function paint(P,host,file,o){ // o:{tools:[[id,label]],start,onDown(pg,x,y),onMove,onUp,redraw(pg,ctx)}
  const S={tool:o.start,pages:[]};const bar=P.q(".tbar");
  const setTool=t=>{S.tool=t;bar.querySelectorAll("[data-t]").forEach(b=>b.classList.toggle("on",b.dataset.t===t));S.pages.forEach(pg=>{pg.ov.style.pointerEvents=t==="scroll"?"none":"auto";pg.ov.style.touchAction=t==="scroll"?"auto":"none"})};
  bar.onclick=e=>{const b=e.target.closest("[data-t]");if(b)setTool(b.dataset.t)};
  S.load=async()=>{P.st("পাতা তৈরি হচ্ছে...");const R=await viewer(host,file,{onPage:(n,t)=>P.st("পাতা "+n+"/"+t+" ...")});S.pages=R;
   R.forEach(pg=>{const ov=document.createElement("canvas");ov.className="ov";ov.width=pg.cw;ov.height=pg.ch;ov.style.width=pg.cw+"px";ov.style.height=pg.ch+"px";pg.wrap.appendChild(ov);pg.ov=ov;
    const pos=e=>{const r=ov.getBoundingClientRect();return[(e.clientX-r.left)*pg.cw/r.width,(e.clientY-r.top)*pg.ch/r.height]};let down=false;
    ov.onpointerdown=e=>{if(S.tool==="scroll")return;e.preventDefault();down=true;ov.setPointerCapture(e.pointerId);const[x,y]=pos(e);o.onDown(pg,x,y,S.tool)};
    ov.onpointermove=e=>{if(!down)return;e.preventDefault();const[x,y]=pos(e);o.onMove&&o.onMove(pg,x,y,S.tool)};
    const up=e=>{if(!down)return;down=false;const[x,y]=pos(e);o.onUp&&o.onUp(pg,x,y,S.tool)};ov.onpointerup=up;ov.onpointercancel=up});
   setTool(o.start);P.st("")};
  S.redraw=pg=>{const x=pg.ov.getContext("2d");x.clearRect(0,0,pg.ov.width,pg.ov.height);o.redraw(pg,x)};S.all=()=>S.pages.forEach(S.redraw);S.setTool=setTool;return S}

// Annotate PDF
{const P=mkPage({id:"annotate",title:"Annotate PDF",sub:"Draw, highlight and write notes on the pages of a PDF, then save the annotated PDF",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I annotate a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Choose a tool: pen, highlighter or text. Use the hand to scroll the pages.</li><li>Write or draw on the pages, then press Save PDF.</li></ol>']],
 body:`<div id="ani" class="spi"></div><div class="tbar"><button class="b o on" data-t="scroll">✋ Scroll</button><button class="b o" data-t="pen">✏️ Pen</button><button class="b o" data-t="hi">🖍 Highlight</button><button class="b o" data-t="text">T Text</button><input type="color" id="anc" value="#d6102f"><select id="anw" style="width:auto;margin:0"><option value="2">Thin</option><option value="4" selected>Medium</option><option value="8">Thick</option></select><button class="b o" id="anu">↶ Undo</button></div><div id="anh"></div><button class="b" id="ang" style="margin-top:12px">Save PDF</button><div class="res"></div>`});
 let F=null,A=[],S=null,cur=null;
 const draw=(pg,x)=>{A.filter(a=>a.p===pg.n).concat(cur&&cur.p===pg.n?[cur]:[]).forEach(a=>{if(a.t==="text"){x.fillStyle=a.c;x.font=a.s+"px 'Noto Sans Bengali','Hind Siliguri',Arial,sans-serif";x.textBaseline="top";x.fillText(a.txt,a.pts[0][0],a.pts[0][1])}
  else{x.strokeStyle=a.c;x.lineWidth=a.t==="hi"?a.w*4:a.w;x.lineCap="round";x.lineJoin="round";x.globalAlpha=a.t==="hi"?.35:1;x.beginPath();a.pts.forEach((p,i)=>i?x.lineTo(p[0],p[1]):x.moveTo(p[0],p[1]));if(a.pts.length===1)x.lineTo(a.pts[0][0]+.1,a.pts[0][1]);x.stroke();x.globalAlpha=1}})};
 P.onFiles=async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;A=[];P.q("#ani").textContent="📄 "+f.name+" · "+kb(f.size);P.q(".res").innerHTML="";P.showBd(true);
  S=paint(P,P.q("#anh"),f,{start:"scroll",redraw:draw,
   onDown(pg,x,y,t){if(t==="text"){const s=prompt("কী লিখবেন?");if(s&&s.trim()){A.push({p:pg.n,t:"text",pts:[[x,y]],c:P.q("#anc").value,s:Math.max(10,+P.q("#anw").value*4+6),txt:s.trim()});S.redraw(pg)}return}cur={p:pg.n,t,pts:[[x,y]],c:P.q("#anc").value,w:+P.q("#anw").value}},
   onMove(pg,x,y){if(cur){cur.pts.push([x,y]);S.redraw(pg)}},onUp(pg){if(cur){A.push(cur);cur=null;S.redraw(pg)}}});
  try{await S.load()}catch(e){P.st("ফাইল খোলা যায়নি: "+e.message,1)}};
 P.q("#anu").onclick=()=>{const a=A.pop();if(a&&S){const pg=S.pages.find(p=>p.n===a.p);if(pg)S.redraw(pg)}};
 P.q("#ang").onclick=guard(P,P.q("#ang"),async()=>{if(!F)return;if(!A.length)throw new Error("আগে পাতার ওপর কিছু আঁকুন বা লিখুন।");P.st("সেভ হচ্ছে...");await lib("pdflib");const{rgb,degrees,LineCapStyle}=PDFLib,d=await ld(F),pgs=d.getPages(),hx=c=>{const n=parseInt(c.slice(1),16);return rgb((n>>16&255)/255,(n>>8&255)/255,(n&255)/255)};
  for(const a of A){const pdfp=pgs[a.p-1],r=rot(pdfp),{width:W,height:H}=pdfp.getSize(),vp=S.pages.find(p=>p.n===a.p),k=vp.k,M=(x,y)=>{const[X,Y]=toPdf(r,W,H,x/k,y/k);return{x:X,y:Y}};
   if(a.t==="text"){const K=3,sz=a.s*K,[c0,x0]=[document.createElement("canvas")],f="px 'Noto Sans Bengali','Hind Siliguri',Arial,sans-serif";const m=c0.getContext("2d");m.font=sz+f;const w=Math.ceil(m.measureText(a.txt).width)+6,h=Math.ceil(sz*1.4);c0.width=w;c0.height=h;const x=c0.getContext("2d");x.font=sz+f;x.fillStyle=a.c;x.textBaseline="top";x.fillText(a.txt,3,sz*.1);
    const im=await d.embedPng(await u8(await cb(c0,"image/png"))),wp=w/K/k,hp=h/K/k,pt=M(a.pts[0][0],a.pts[0][1]+hp*k);pdfp.drawImage(im,{x:pt.x,y:pt.y,width:wp,height:hp,rotate:degrees(r)})}
   else{const th=(a.t==="hi"?a.w*4:a.w)/k;for(let i=1;i<Math.max(2,a.pts.length);i++){const p0=a.pts[i-1],p1=a.pts[Math.min(i,a.pts.length-1)];pdfp.drawLine({start:M(p0[0],p0[1]),end:M(p1[0],p1[1]),thickness:th,color:hx(a.c),opacity:a.t==="hi"?.35:1,lineCap:LineCapStyle.Round})}}}
  await showRes(P,[{name:base(F)+"-annotated.pdf",blob:pb(await d.save())}]);P.st("হয়ে গেছে।")});
 reg("annotate",()=>P.open())}

// Redact PDF
{const P=mkPage({id:"redact",title:"Redact PDF",sub:"Black out sensitive parts of a PDF for good – the covered content is removed, not just hidden",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I redact a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Choose the rectangle tool and drag over the parts you want to black out. Use the hand to scroll.</li><li>Press Redact and save the PDF.</li></ol>']],
 info:[["Truly removed","Every page that has a black box is turned into a picture with the boxes burned in. The text under the boxes cannot be recovered. Pages without boxes stay unchanged."]],
 body:`<div id="rdi" class="spi"></div><div class="tbar"><button class="b o on" data-t="scroll">✋ Scroll</button><button class="b o" data-t="rect">⬛ Black box</button><button class="b o" id="rdu">↶ Undo</button><select id="rdd" style="width:auto;margin:0"><option value="150">150 DPI</option><option value="200" selected>200 DPI</option><option value="300">300 DPI</option></select></div><div id="rdh"></div><button class="b" id="rdg" style="margin-top:12px">Redact PDF</button><div class="res"></div>`});
 let F=null,R=[],S=null,cur=null;
 const draw=(pg,x)=>{x.fillStyle="#000";R.filter(r=>r.p===pg.n).concat(cur&&cur.p===pg.n?[cur]:[]).forEach(r=>x.fillRect(Math.min(r.x0,r.x1),Math.min(r.y0,r.y1),Math.abs(r.x1-r.x0),Math.abs(r.y1-r.y0)))};
 P.onFiles=async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;R=[];P.q("#rdi").textContent="📄 "+f.name+" · "+kb(f.size);P.q(".res").innerHTML="";P.showBd(true);
  S=paint(P,P.q("#rdh"),f,{start:"scroll",redraw:draw,onDown(pg,x,y){cur={p:pg.n,x0:x,y0:y,x1:x,y1:y}},onMove(pg,x,y){if(cur){cur.x1=x;cur.y1=y;S.redraw(pg)}},onUp(pg,x,y){if(cur){cur.x1=x;cur.y1=y;if(Math.abs(cur.x1-cur.x0)>4&&Math.abs(cur.y1-cur.y0)>4)R.push(cur);cur=null;S.redraw(pg)}}});
  try{await S.load()}catch(e){P.st("ফাইল খোলা যায়নি: "+e.message,1)}};
 P.q("#rdu").onclick=()=>{const r=R.pop();if(r&&S){const pg=S.pages.find(p=>p.n===r.p);if(pg)S.redraw(pg)}};
 P.q("#rdg").onclick=guard(P,P.q("#rdg"),async()=>{if(!F)return;if(!R.length)throw new Error("আগে কালো করার জায়গা আঁকুন।");await lib("pdflib");const dpi=+P.q("#rdd").value,src=await ld(F),out=await PDFLib.PDFDocument.create(),pj=await pjs(),doc=await pj.getDocument({data:await F.arrayBuffer()}).promise,n=src.getPageCount(),hit=new Set(R.map(r=>r.p));
  try{for(let i=1;i<=n;i++){P.st("পাতা "+i+"/"+n+" ...");
   if(!hit.has(i)){const[p]=await out.copyPages(src,[i-1]);out.addPage(p);continue}
   const pg=await doc.getPage(i),v=pg.getViewport({scale:1}),k=Math.min(dpi/72,8000/Math.max(v.width,v.height)),vp=pg.getViewport({scale:k}),[c,x]=cv(vp.width,vp.height);await pg.render({canvasContext:x,viewport:vp}).promise;
   const vw=S.pages.find(p=>p.n===i);x.fillStyle="#000";R.filter(r=>r.p===i).forEach(r=>{const s=k/vw.k;x.fillRect(Math.min(r.x0,r.x1)*s,Math.min(r.y0,r.y1)*s,Math.abs(r.x1-r.x0)*s,Math.abs(r.y1-r.y0)*s)});
   const im=await out.embedJpg(await u8(await cb(c,"image/jpeg",.92)));out.addPage([v.width,v.height]).drawImage(im,{x:0,y:0,width:v.width,height:v.height});c.width=c.height=1}}finally{doc.destroy()}
  await showRes(P,[{name:base(F)+"-redacted.pdf",blob:pb(await out.save())}]);P.st("হয়ে গেছে। "+hit.size+"টা পাতার কালো অংশ স্থায়ীভাবে বসানো হয়েছে।")});
 reg("redact",()=>P.open())}

// Make PDF fillable
{const P=mkPage({id:"makefill",title:"Make PDF fillable",sub:"Add text fields and check boxes on top of any PDF so that it can be filled in on a computer or phone",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I make a PDF fillable?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Choose a field type and drag a rectangle where the field should be. Use the hand to scroll.</li><li>Press Save PDF. The new PDF can be filled in any PDF reader.</li></ol>']],
 body:`<div id="mfi" class="spi"></div><div class="tbar"><button class="b o on" data-t="scroll">✋ Scroll</button><button class="b o" data-t="text">▭ Text field</button><button class="b o" data-t="check">☑ Check box</button><button class="b o" id="mfu">↶ Undo</button></div><div id="mfh"></div><button class="b" id="mfg" style="margin-top:12px">Save PDF</button><div class="res"></div>`});
 let F=null,Q=[],S=null,cur=null;
 const draw=(pg,x)=>{Q.filter(r=>r.p===pg.n).concat(cur&&cur.p===pg.n?[cur]:[]).forEach(r=>{x.fillStyle=r.t==="text"?"rgba(21,101,192,.18)":"rgba(10,157,69,.25)";x.strokeStyle=r.t==="text"?"#1565c0":"#0a9d45";x.lineWidth=1.5;const a=Math.min(r.x0,r.x1),b=Math.min(r.y0,r.y1),w=Math.abs(r.x1-r.x0),h=Math.abs(r.y1-r.y0);x.fillRect(a,b,w,h);x.strokeRect(a,b,w,h)})};
 P.onFiles=async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;Q=[];P.q("#mfi").textContent="📄 "+f.name+" · "+kb(f.size);P.q(".res").innerHTML="";P.showBd(true);
  S=paint(P,P.q("#mfh"),f,{start:"scroll",redraw:draw,onDown(pg,x,y,t){cur={p:pg.n,t,x0:x,y0:y,x1:x,y1:y}},onMove(pg,x,y){if(cur){cur.x1=x;cur.y1=y;S.redraw(pg)}},onUp(pg,x,y){if(cur){cur.x1=x;cur.y1=y;const t=cur.t==="check"?8:12;if(Math.abs(cur.x1-cur.x0)>t&&Math.abs(cur.y1-cur.y0)>t)Q.push(cur);cur=null;S.redraw(pg)}}});
  try{await S.load()}catch(e){P.st("ফাইল খোলা যায়নি: "+e.message,1)}};
 P.q("#mfu").onclick=()=>{const r=Q.pop();if(r&&S){const pg=S.pages.find(p=>p.n===r.p);if(pg)S.redraw(pg)}};
 P.q("#mfg").onclick=guard(P,P.q("#mfg"),async()=>{if(!F)return;if(!Q.length)throw new Error("আগে পাতার ওপর ঘর আঁকুন।");P.st("সেভ হচ্ছে...");await lib("pdflib");const d=await ld(F),form=d.getForm(),pgs=d.getPages();let n=0;
  for(const r of Q){const p=pgs[r.p-1],vp=S.pages.find(q=>q.n===r.p),k=vp.k,bx=vbox(p,Math.min(r.x0,r.x1)/k,Math.min(r.y0,r.y1)/k,Math.max(r.x0,r.x1)/k,Math.max(r.y0,r.y1)/k),nm=(r.t==="text"?"text":"check")+"_"+(++n);
   if(r.t==="text"){const f=form.createTextField(nm);f.addToPage(p,{x:bx[0],y:bx[1],width:bx[2],height:bx[3],borderWidth:1,textColor:PDFLib.rgb(0,0,0)})}else{const f=form.createCheckBox(nm);f.addToPage(p,{x:bx[0],y:bx[1],width:Math.max(10,bx[2]),height:Math.max(10,bx[3]),borderWidth:1})}}
  await showRes(P,[{name:base(F)+"-fillable.pdf",blob:pb(await d.save())}]);P.st("হয়ে গেছে। "+n+"টা ঘর বসেছে।")});
 reg("makefill",()=>P.open())}

// Fill out PDF
const ty=x=>{const L=PDFLib;return x instanceof L.PDFTextField?"PDFTextField":x instanceof L.PDFCheckBox?"PDFCheckBox":x instanceof L.PDFDropdown?"PDFDropdown":x instanceof L.PDFOptionList?"PDFOptionList":x instanceof L.PDFRadioGroup?"PDFRadioGroup":""};
{const P=mkPage({id:"fillout",title:"Fill out PDF",sub:"Fill in the form fields of a PDF and save the completed form",drop:{accept:".pdf,application/pdf",help:"ফর্মওয়ালা একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I fill out a PDF form?",'<ol><li>Select the PDF form with the file selection box at the top of the page.</li><li>Fill in the fields shown below.</li><li>Save the filled PDF. You can also flatten it so that nobody can change the entries.</li></ol>']],
 info:[["PDFs without fields","Some PDFs are just pictures of a form and have no fields. For those, first use Make PDF fillable, or write on the page with Annotate PDF or Edit PDF."]],
 body:`<div id="foi" class="spi"></div><div id="fol"></div><label class="ck"><input type="checkbox" id="fof">Flatten after filling (entries can no longer be changed)</label><button class="b" id="fog">Save filled PDF</button><div class="res"></div>`});
 let F=null,D=null,FL=[];
 P.onFiles=async fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;P.q(".res").innerHTML="";P.q("#foi").textContent="📄 "+f.name+" · "+kb(f.size);P.st("ফাইল পড়া হচ্ছে...");
  try{await lib("pdflib");D=await ld(f);const fl=D.getForm().getFields();FL=fl;P.showBd(true);
   if(!fl.length){P.q("#fol").innerHTML='<div class="offn" style="margin:10px 0;width:auto"><b>এই PDF-এ ভরার মতো কোনো ঘর নেই।</b> এটা সম্ভবত শুধু ফর্মের ছবি। আগে "Make PDF fillable" দিয়ে ঘর বসান, অথবা "Annotate PDF" দিয়ে সরাসরি লিখুন।</div>';P.q("#fog").classList.add("hide");P.st("");return}
   P.q("#fog").classList.remove("hide");
   P.q("#fol").innerHTML=fl.map((x,i)=>{const t=ty(x),n=esc(x.getName());
    if(t==="PDFTextField"){const v=esc(x.getText()||"");return`<label>${n}${x.isMultiline()?`<textarea data-i="${i}" style="min-height:80px">${v}</textarea>`:`<input type="text" data-i="${i}" value="${v}">`}</label>`}
    if(t==="PDFCheckBox")return`<label class="ck"><input type="checkbox" data-i="${i}"${x.isChecked()?" checked":""}>${n}</label>`;
    if(t==="PDFDropdown"||t==="PDFOptionList"||t==="PDFRadioGroup"){const sel=t==="PDFRadioGroup"?x.getSelected():(x.getSelected()||[])[0];return`<label>${n}<select data-i="${i}"><option value=""></option>${x.getOptions().map(o=>`<option${o===sel?" selected":""}>${esc(o)}</option>`).join("")}</select></label>`}
    return""}).join("");P.st(fl.length+"টা ঘর পাওয়া গেছে।")}catch(e){P.st("ফাইল খোলা যায়নি: "+e.message,1)}};
 P.q("#fog").onclick=guard(P,P.q("#fog"),async()=>{if(!D)return;const bad=[];P.qa("#fol [data-i]").forEach(el=>{const x=FL[+el.dataset.i],t=ty(x);try{
   if(t==="PDFTextField")x.setText(el.value||undefined);else if(t==="PDFCheckBox")el.checked?x.check():x.uncheck();
   else if(t==="PDFRadioGroup"){if(el.value)x.select(el.value)}else if(t==="PDFDropdown"){if(el.value)x.select(el.value)}else if(t==="PDFOptionList"){if(el.value)x.select(el.value)}}catch(e){bad.push(x.getName())}});
  const form=D.getForm();if(P.q("#fof").checked)form.flatten();
  await showRes(P,[{name:base(F)+"-filled.pdf",blob:pb(await D.save())}]);P.st(bad.length?"হয়ে গেছে। তবে এই ঘরগুলোতে লেখা বসানো যায়নি (অক্ষর সাপোর্ট করে না): "+bad.join(", "):"হয়ে গেছে।",!!bad.length)});
 reg("fillout",()=>P.open())}

// ---------- Assemble PDF
{const P=mkPage({id:"assemble",title:"Assemble PDF",sub:"Pick pages from several PDFs, put them in any order and turn them into one new PDF",drop:{accept:".pdf,application/pdf",multiple:true,help:"এক বা একাধিক PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I assemble a PDF from several files?",'<ol><li>Select the PDF files with the file selection box at the top of the page. All pages are shown.</li><li>Drag the pages into the order you want, rotate them, or remove the ones you do not need.</li><li>Press Assemble PDF and save the new file.</li></ol>']],
 body:`<div id="asc" style="font-weight:600;margin:4px 0"></div><div class="tl"><button class="b o" id="asr">⇅ Reverse order</button><button class="b o" id="asx">✕ Clear all</button></div><div id="asg" class="asg"></div><button class="b" id="asb" style="margin-top:12px">Assemble PDF</button><div class="res"></div>`});
 const sty=document.createElement("style");sty.textContent=`.mmp .asg{display:flex;flex-wrap:wrap;gap:10px;margin:10px 0}.mmp .ast{width:calc(33.333% - 7px);background:#fff;border:1px solid #cfd9ee;border-radius:8px;padding:6px;text-align:center;box-shadow:0 2px 6px rgba(15,39,101,.08)}@media(min-width:700px){.mmp .ast{width:150px}}.mmp .ast.drg{outline:3px solid #d97d0d;opacity:.85}.mmp .ast .im{height:110px;display:grid;place-items:center;background:#f1f4fa;border-radius:4px;overflow:hidden}.mmp .ast img{max-width:100%;max-height:100%;transition:transform .2s}.mmp .ast small{display:block;font-size:11px;color:#556;margin:4px 0;word-break:break-all}.mmp .ast .bt{display:flex;gap:4px;justify-content:center}.mmp .ast .bt button{border:0;background:#eef2fb;border-radius:8px;min-width:34px;height:34px;font-size:16px;color:#0F2765;cursor:pointer}.mmp .ast .bt .asd{touch-action:none;cursor:grab}`;document.head.appendChild(sty);
 const FS=[];let PG=[],id=0,busy=0;
 const dr=()=>{P.q("#asc").textContent=PG.length?PG.length+"টা পাতা":"";P.showBd(PG.length>0);P.q("#asg").innerHTML=PG.map(t=>`<div class="ast" data-id="${t.id}"><div class="im"><img src="${t.th||""}" alt="" style="transform:rotate(${t.rot}deg)"></div><small>${esc(FS[t.fi].name)} · ${t.pi+1}</small><div class="bt"><button class="asd" aria-label="Drag">☰</button><button data-a="rot">↻</button><button data-a="del">✕</button></div></div>`).join("")};
 async function thumbs(){if(busy)return;busy=1;try{const pj=await pjs();const by={};PG.filter(t=>!t.th).forEach(t=>(by[t.fi]=by[t.fi]||[]).push(t));
  for(const fi in by){const doc=await pj.getDocument({data:await FS[fi].arrayBuffer()}).promise;for(const t of by[fi]){const pg=await doc.getPage(t.pi+1),v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:200/Math.max(v.width,v.height)}),[c,x]=cv(vp.width,vp.height);await pg.render({canvasContext:x,viewport:vp}).promise;t.th=c.toDataURL("image/jpeg",.6);const im=P.q(`.ast[data-id="${t.id}"] img`);if(im)im.src=t.th}doc.destroy()}}catch(e){}busy=0}
 P.onFiles=async fs=>{const pj=await pjs();for(const f of fs.filter(isPdf)){try{const doc=await pj.getDocument({data:await f.arrayBuffer()}).promise,fi=FS.push(f)-1;for(let i=0;i<doc.numPages;i++)PG.push({id:++id,fi,pi:i,rot:0});doc.destroy()}catch(e){P.st(f.name+" খোলা যায়নি।",1)}}P.q(".res").innerHTML="";dr();thumbs()};
 P.q("#asg").onclick=e=>{const b=e.target.closest("[data-a]"),c=e.target.closest(".ast");if(!b||!c)return;const i=PG.findIndex(t=>t.id==c.dataset.id);if(b.dataset.a==="del")PG.splice(i,1);else PG[i].rot=(PG[i].rot+90)%360;dr()};
 P.q("#asr").onclick=()=>{PG.reverse();dr()};P.q("#asx").onclick=()=>{if(PG.length&&confirm("সব পাতা সরাবেন?")){PG=[];FS.length=0;dr()}};
 {const L=P.q("#asg");let d=null;L.addEventListener("pointerdown",e=>{const h=e.target.closest(".asd");if(!h)return;e.preventDefault();d=h.closest(".ast");d.classList.add("drg");h.setPointerCapture(e.pointerId)});
  L.addEventListener("pointermove",e=>{if(!d)return;e.preventDefault();const r=P.el.getBoundingClientRect();if(e.clientY<r.top+110)P.el.scrollBy(0,-14);else if(e.clientY>r.bottom-90)P.el.scrollBy(0,14);
   const t=document.elementsFromPoint(e.clientX,e.clientY).map(x=>x.closest&&x.closest(".ast")).find(x=>x&&x!==d&&x.parentNode===L);if(!t)return;const q=t.getBoundingClientRect(),before=e.clientY<q.top||(e.clientY<q.bottom&&e.clientX<q.left+q.width/2);
   if(before){if(d.nextSibling!==t)L.insertBefore(d,t)}else if(t.nextSibling!==d)L.insertBefore(d,t.nextSibling)});
  const end=()=>{if(!d)return;d.classList.remove("drg");const o=[...L.children].map(c=>PG.find(t=>t.id==c.dataset.id)).filter(Boolean);d=null;PG=o;dr()};L.addEventListener("pointerup",end);L.addEventListener("pointercancel",end)}
 P.q("#asb").onclick=guard(P,P.q("#asb"),async()=>{if(!PG.length)return;P.st("তৈরি হচ্ছে...");await lib("pdflib");const out=await PDFLib.PDFDocument.create(),src=[];
  for(let i=0;i<PG.length;i++){const t=PG[i];if(!src[t.fi])src[t.fi]=await ld(FS[t.fi]);const[p]=await out.copyPages(src[t.fi],[t.pi]);if(t.rot)p.setRotation(PDFLib.degrees((p.getRotation().angle+t.rot)%360));out.addPage(p)}
  await showRes(P,[{name:"assembled.pdf",blob:pb(await out.save())}]);P.st("হয়ে গেছে। "+PG.length+"টা পাতা নতুন PDF-এ বসেছে।")});
 reg("assemble",()=>P.open())}

// ---------- পুরোনো টুলগুলোকে পুরো পেজের রূপ দেওয়া (আগের কাজ করা কোডই চলে)
{const sty=document.createElement("style");sty.textContent=`.mmp .ast.pkt{position:relative;cursor:pointer;user-select:none}.mmp .ast.pkt.sel{outline:3px solid #0a9d45;background:#effaf3}.mmp .ast .nb{position:absolute;top:4px;right:6px;min-width:22px;height:22px;border-radius:11px;background:#0a9d45;color:#fff;font-size:13px;line-height:22px;display:none}.mmp .ast.sel .nb{display:block}.mmp .pk{margin:8px 0}.mmp .pkh{font-size:14px;color:#556;margin:4px 0}.mmp .sg{display:block;width:100%;height:150px;background:#fff;border:1px solid #c9d3ea;border-radius:8px;touch-action:none;margin-top:6px}`;document.head.appendChild(sty);
 const compact=a=>{const o=[];let s=null,p=null;for(const i of a.map(x=>x+1)){if(s===null){s=p=i}else if(i===p+1){p=i}else{o.push(s===p?""+s:s+"-"+p);s=p=i}}if(s!==null)o.push(s===p?""+s:s+"-"+p);return o.join(",")};
 async function picker(box,file,inp,order){box.innerHTML='<div class="pkh">'+(order?"পাতাগুলোতে ট্যাপ করুন যে ক্রমে চান (১ম যেটা, ২য় যেটা...)। যেগুলোতে ট্যাপ করবেন না সেগুলো শেষে থাকবে।":"পাতায় ট্যাপ করে বাছুন, অথবা উপরের ঘরে নম্বর লিখুন।")+'</div><div class="asg"></div>';const g=box.querySelector(".asg"),sel=[];
  const pj=await pjs(),doc=await pj.getDocument({data:await file.arrayBuffer()}).promise,tiles=[];
  const upd=()=>{tiles.forEach((t,i)=>{const k=sel.indexOf(i);t.classList.toggle("sel",k>=0);t.querySelector(".nb").textContent=order?k+1:"✓"});inp.value=order?sel.map(i=>i+1).join(","):compact([...sel].sort((a,b)=>a-b))};
  for(let i=1;i<=doc.numPages;i++){const t=document.createElement("div");t.className="ast pkt";t.innerHTML=`<div class="im"><img alt=""></div><small>পাতা ${i}</small><span class="nb"></span>`;t.onclick=()=>{const k=sel.indexOf(i-1);k<0?sel.push(i-1):sel.splice(k,1);upd()};g.appendChild(t);tiles.push(t)}
  for(let i=1;i<=doc.numPages;i++){try{const pg=await doc.getPage(i),v=pg.getViewport({scale:1}),vp=pg.getViewport({scale:200/Math.max(v.width,v.height)}),[c,x]=cv(vp.width,vp.height);await pg.render({canvasContext:x,viewport:vp}).promise;tiles[i-1].querySelector("img").src=c.toDataURL("image/jpeg",.6)}catch(e){}}
  doc.destroy()}
 function sigPad(c){const x=c.getContext("2d");let dr=false,bb=null,px=0,py=0;x.lineWidth=4;x.lineCap="round";x.lineJoin="round";x.strokeStyle="#0a1f6b";c.value="";
  const Pt=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]},gr=(a,b)=>{bb=bb?[Math.min(bb[0],a),Math.min(bb[1],b),Math.max(bb[2],a),Math.max(bb[3],b)]:[a,b,a,b]},
   ex=()=>{if(!bb)return;const pd=8,X=Math.max(0,bb[0]-pd),Y=Math.max(0,bb[1]-pd),W=Math.max(2,Math.min(c.width,bb[2]+pd)-X),H=Math.max(2,Math.min(c.height,bb[3]+pd)-Y),o=document.createElement("canvas");o.width=W;o.height=H;o.getContext("2d").drawImage(c,X,Y,W,H,0,0,W,H);c.value=o.toDataURL("image/png")};
  c.onpointerdown=e=>{e.preventDefault();c.setPointerCapture(e.pointerId);dr=true;[px,py]=Pt(e);x.beginPath();x.moveTo(px,py);x.lineTo(px+.1,py+.1);x.stroke();gr(px,py)};
  c.onpointermove=e=>{if(!dr)return;const[a,b]=Pt(e);x.beginPath();x.moveTo(px,py);x.lineTo(a,b);x.stroke();px=a;py=b;gr(a,b)};
  const up=()=>{if(dr){dr=false;ex()}};c.onpointerup=up;c.onpointercancel=up;c.clr=()=>{x.clearRect(0,0,c.width,c.height);bb=null;c.value=""}}
 const fld=f=>{const l=`<label>${f.l}`;
  if(f.t==="file")return l+`<input type="file" data-k="${f.k}" accept="${f.acc}" ${f.multi?"multiple":""}></label>`;
  if(f.t==="sel")return l+`<select data-k="${f.k}">${f.o.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select></label>`;
  if(f.t==="sig")return l+`<canvas class="sg" data-k="${f.k}" width="640" height="240"></canvas></label><button type="button" class="b o" data-sc="1" style="margin:6px 0 10px;min-height:38px">মুছে আবার আঁকুন</button>`;
  if(f.t==="area")return l+`<textarea data-k="${f.k}" rows="3" placeholder="${esc(f.ph||"")}"></textarea></label>`;
  return l+`<input type="text" data-k="${f.k}" placeholder="${esc(f.ph||"")}"></label>`};
 function xp(c){const S=TOOLS[c.tool],f0=S.in.find(f=>f.t==="file"),rest=S.in.filter(f=>f!==f0),steps=c.steps.map(s=>"<li>"+s+"</li>").join("");
  const P=mkPage({id:c.id,title:c.title,sub:c.sub,drop:f0?{accept:f0.acc,multiple:!!f0.multi,help:c.help||(f0.multi?"এক বা একাধিক ফাইল বাছুন। ফাইল আপনার ফোনেই থাকে।":"একটা ফাইল বাছুন। ফাইল আপনার ফোনেই থাকে।")}:null,show:!f0,
   qa:[[c.q||("How can I use "+c.title+"?"),"<ol>"+steps+"</ol>"]],info:c.info||[],
   body:(f0?'<div class="fl"></div>':"")+(c.pick?'<div class="pk"></div>':"")+rest.map(fld).join("")+`<button class="b xgo">${c.btn}</button><div class="res"></div>`});
  let FS=[];const pgIn=()=>P.q('[data-k="pg"]');
  const draw=()=>{const L=P.q(".fl");if(L)L.innerHTML=FS.map((f,i)=>`<div class="cmf"><span>📄 ${esc(f.name)} · ${kb(f.size)}</span><button class="b o" data-x="${i}">✕</button></div>`).join("");P.showBd(FS.length>0||!f0);
   const pk=P.q(".pk");if(pk){pk.innerHTML="";if(FS.length&&isPdf(FS[0])&&pgIn())picker(pk,FS[0],pgIn(),c.pick==="order").catch(()=>{})}};
  if(f0){P.onFiles=fs=>{const ok=fs.filter(f=>f0.acc.includes("image")?(isPdf(f)||f.type.startsWith("image/")):isPdf(f));if(!ok.length){P.st("এই ধরনের ফাইল এখানে নেওয়া যায় না।",1);return}if(!f0.multi)FS=[ok[0]];else FS.push(...ok);P.st("");P.q(".res").innerHTML="";draw()};
   P.q(".fl").onclick=e=>{const b=e.target.closest("[data-x]");if(b){FS.splice(+b.dataset.x,1);draw()}}}
  P.qa("canvas[data-k]").forEach(sigPad);P.qa("[data-sc]").forEach(b=>b.onclick=()=>P.q("canvas[data-k]").clr());
  P.q(".xgo").onclick=guard(P,P.q(".xgo"),async()=>{const v={};if(f0)v[f0.k]=FS;P.qa("[data-k]").forEach(e=>{v[e.dataset.k]=e.type==="file"?[...e.files]:e.value});
   if(S.in.some(f=>f.t==="file"&&!(v[f.k]&&v[f.k].length)))throw new Error("আগে ফাইল বাছুন।");if(S.in.some(f=>f.t==="sig"&&!v[f.k]))throw new Error("আগে সই আঁকুন।");
   P.st("কাজ চলছে, একটু অপেক্ষা করুন...");P.q(".res").innerHTML="";const ms=$("#ms"),mo=new MutationObserver(()=>P.st(ms.textContent,ms.className==="er"));mo.observe(ms,{childList:true,characterData:true,subtree:true});
   try{await Promise.all((S.lib||["pdflib"]).map(lib));const res=await S.go(v);await showRes(P,res,c.id+".zip");P.st("হয়ে গেছে। নিচের বাটনে চেপে ফাইল নামান."+(res.note?" "+res.note:""))}finally{mo.disconnect()}});
  reg(c.tl||c.id,()=>P.open());return P}
 const I=(h,p)=>[h,p];
 [
 {id:"xextract",tl:"extract",tool:"extract",title:"Extract PDF pages",sub:"Pick the pages you need from a PDF and save them as a new PDF",btn:"Extract pages",pick:"pick",steps:["Select the PDF file with the file selection box at the top of the page.","Tap the pages you want to keep. You can also type their numbers, for example 1-3,5.","Press Extract pages and save the new PDF."],info:[I("Original quality","The chosen pages are copied as they are, so the quality and the text stay exactly the same.")]},
 {id:"xremove",tl:"remove",tool:"remove",title:"Remove PDF pages",sub:"Delete the pages you do not need from a PDF and save the rest as a new PDF",btn:"Remove pages",pick:"pick",steps:["Select the PDF file with the file selection box at the top of the page.","Tap the pages you want to delete. You can also type their numbers, for example 2,4-5.","Press Remove pages and save the new PDF."],info:[I("Original quality","The remaining pages are not changed in any way.")]},
 {id:"xrotate",tl:"rotate",tool:"rotate",title:"Rotate PDF pages",sub:"Turn the pages of a PDF to the right, to the left or upside down – all pages or only the ones you choose",btn:"Rotate pages",pick:"pick",steps:["Select the PDF file with the file selection box at the top of the page.","Tap the pages to rotate. Leave all pages unselected to rotate every page.","Choose the angle, press Rotate pages and save the new PDF."]},
 {id:"xrearrange",tl:"rearrange",tool:"sort",title:"Rearrange PDF pages",sub:"Change the order of the pages of a PDF – tap the pages in the order you want them",btn:"Rearrange pages",pick:"order",steps:["Select the PDF file with the file selection box at the top of the page.","Tap the pages in the new order. The numbers show the new position.","Press Rearrange pages and save the new PDF."],info:[I("Pages you do not tap","Pages you leave unselected are kept and placed after the tapped pages. To also delete pages, use Remove PDF pages.")]},
 {id:"xpagesize",tl:"pagesize",tool:"pagesize",title:"Change PDF page size",sub:"Fit all pages of a PDF to A4, A3, A5 or Letter, so that big and small pages become equal",btn:"Change page size",steps:["Select the PDF files with the file selection box at the top of the page.","Choose the page size you need.","Press Change page size and save the new PDFs."]},
 {id:"xpps",tl:"pps",tool:"pps",title:"Pages per sheet",sub:"Put 2, 4 or 6 pages of a PDF on one sheet, for example to save paper when printing",btn:"Create PDF",steps:["Select the PDF file with the file selection box at the top of the page.","Choose how many pages go on one sheet and whether a thin frame is drawn around each page.","Press Create PDF and save the new file."]},
 {id:"xpnum",tl:"pnum",tool:"pnum",title:"Add page numbers",sub:"Number the pages of a PDF at the bottom of each page",btn:"Add page numbers",steps:["Select the PDF file with the file selection box at the top of the page.","Choose the position, the style (1, 2, 3 or 1 / 10) and the starting number.","Press Add page numbers and save the new PDF."]},
 {id:"xwm",tl:"wm",tool:"wm",title:"Add watermark",sub:"Put a text watermark, for example COPY or DRAFT, across every page of a PDF",btn:"Add watermark",steps:["Select the PDF file with the file selection box at the top of the page.","Write the watermark text and choose how strong it should be.","Press Add watermark and save the new PDF."],info:[I("Letters","The watermark text supports English letters and numbers.")]},
 {id:"xoverlay",tl:"overlay",tool:"overlay",title:"PDF Overlay",sub:"Place the pages of one PDF on top of or behind another PDF, for example a company letterhead",btn:"Overlay PDFs",steps:["Select the main PDF with the file selection box at the top of the page.","Select the second PDF, for example your letterhead, and choose whether it goes behind or on top.","Press Overlay PDFs and save the new PDF."]},
 {id:"xocr",tl:"ocr",tool:"ocr",title:"PDF OCR",sub:"Turn scanned PDFs and pictures into PDFs with text you can search and copy",btn:"Start OCR",steps:["Select the scanned PDF files or pictures with the file selection box at the top of the page.","Choose the language of the text and the reading quality.","Press Start OCR and save the new PDFs. This can take a while for many pages."],info:[I("Internet needed","The text recognition program is loaded from the internet the first time. After that your files stay on your device.")]},
 {id:"xsign",tl:"sign",tool:"sign",title:"Sign PDF",sub:"Draw your signature with your finger or mouse and place it on the pages of a PDF",btn:"Sign PDF",steps:["Select the PDF file with the file selection box at the top of the page.","Draw your signature in the white box and choose the page, the position and the size.","Press Sign PDF and save the signed PDF."],info:[I("Picture signature","The signature is placed as a picture. It is not a digital certificate signature.")]},
 {id:"xcompare",tl:"compare",tool:"compare",title:"Compare PDFs",sub:"Compare two versions of a PDF and see which lines were added or removed",btn:"Compare PDFs",steps:["Select the old PDF with the file selection box at the top of the page.","Select the new PDF.","Press Compare PDFs and save the report."],info:[I("Text only","The comparison looks at the text of the files. Scanned PDFs have no text, so run PDF OCR on them first.")]},
 {id:"xflatten",tl:"flatten",tool:"flatten",title:"Flatten PDF",sub:"Make form fields, notes and signatures of a PDF permanent so that nobody can change them",btn:"Flatten PDF",steps:["Select the PDF file with the file selection box at the top of the page.","Choose whether only the form fields or everything is made permanent.","Press Flatten PDF and save the new PDF."]},
 {id:"xinvoice",tl:"invoice",tool:"invoice",title:"Create invoice",sub:"Fill in the details and get a ready invoice as a PDF",btn:"Create invoice",steps:["Write your details and the details of your customer.","Write the invoice lines, one line each: description | quantity | price.","Press Create invoice and save the PDF."],info:[I("Letters","This quick form supports English letters. For Bangla names use Create invoice visually.")]},
 {id:"xjobapp",tl:"jobapp",tool:"jobapp",title:"Create PDF job application",sub:"Write a job application letter and save it as a clean PDF",btn:"Create application",steps:["Write your name and contact details, and the company's address.","Write the position and fill in the other boxes.","Press Create application and save the PDF."],info:[I("Letters","This form supports English letters.")]},
 {id:"xmeta",tl:"meta",tool:"meta",title:"Change PDF document information",sub:"Change the title, author, subject and keywords stored inside a PDF",btn:"Save information",steps:["Select the PDF file with the file selection box at the top of the page.","Fill in the boxes you want to change.","Press Save information and save the new PDF."]},
 {id:"xrmmeta",tl:"rmmeta",tool:"rmmeta",title:"Remove PDF metadata",sub:"Delete hidden information such as title, author and the program that made the PDF",btn:"Remove metadata",steps:["Select the PDF file with the file selection box at the top of the page.","Press Remove metadata.","Save the cleaned PDF."]},
 {id:"xprotect",tl:"protect",tool:"protect",title:"Protect PDF",sub:"Protect a PDF with a password so that it can only be opened by people who know it",btn:"Protect PDF",steps:["Select the PDF file with the file selection box at the top of the page.","Write the new password and decide if printing is allowed.","Press Protect PDF and save the protected PDF. Keep the password safe, it cannot be recovered."],info:[I("Pages become pictures","To protect the file, every page is turned into a picture. The text can then no longer be selected.")]},
 {id:"xunlock",tl:"unlock",tool:"unlock",title:"Unlock PDF",sub:"Remove the password of a PDF so that it opens without a password",btn:"Unlock PDF",steps:["Select the protected PDF with the file selection box at the top of the page.","Write the password of the PDF.","Press Unlock PDF and save the new PDF."],info:[I("Pages become pictures","The unlocked file is built from pictures of the pages. Use PDF OCR afterwards if you need selectable text.")]},
 {id:"xviewpref",tl:"viewpref",tool:"viewpref",title:"Set PDF viewer preferences",sub:"Decide how a PDF looks when it is opened: full screen, page layout and side panels",btn:"Save preferences",steps:["Select the PDF file with the file selection box at the top of the page.","Choose how the PDF should open and how its pages are arranged.","Press Save preferences and save the new PDF."]},
 {id:"xqr",tl:"qr",tool:"qr",title:"Generate QR code",sub:"Turn a text or a web link into a QR code picture you can save and print",btn:"Create QR code",steps:["Write your text or paste your link.","Choose the size of the picture.","Press Create QR code and save the picture."],info:[I("Internet needed","The QR code program is loaded from the internet the first time you use it.")]}
 ].forEach(xp);
 {const P=mkPage({id:"editpdf",title:"Edit PDF",sub:"Change the text of a PDF, or fix a word in many places at once",show:true,
  qa:[["How can I edit a PDF?",'<ol><li>Choose how you want to edit: type over the text, tap on the page, or find and replace a word.</li><li>Select your PDF file in the editor that opens.</li><li>Make your changes and save the new PDF.</li></ol>']],
  info:[["Three ways to edit","Edit text lets you change whole text blocks. Tap on the page lets you tap a word and replace it. Find and replace changes a word everywhere in the PDF."],["Fonts","Edited text uses a matching font. Some special fonts may look slightly different."]],
  body:`<div class="pcc"><button class="pcd" data-m="pw"><span>✏️</span>Edit text</button><button class="pcd" data-m="pz"><span>👆</span>Tap on the page</button><button class="pcd" data-m="fr"><span>🔁</span>Find &amp; replace</button></div>`});
  P.bd.onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;const m=b.dataset.m;if(m==="pw")$("#pw").classList.remove("hide");else if(m==="pz")$("#pz").classList.remove("hide");else openTool("editpdf")};reg("editpdf",()=>P.open())}
}

Object.assign(XR.__h,{paint,raster,LAT,textToPdf,rzPage});
// সব কার্ড নতুন অবস্থায় আবার আঁকা
if(typeof atDraw==="function")atDraw();

})();
