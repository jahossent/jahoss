// soon2.js: পুরোনো টুলগুলো PDF24-এর মতো পুরো পেজে
(()=>{
const {mkPage,reg,showRes,guard}=XR.__h;
const sty=document.createElement("style");sty.textContent=".md{z-index:80}.mmp .offn.inl{margin:10px 0;width:auto}";document.head.appendChild(sty);
const rIn=f=>{const l=`<label>${f.l}`;
  if(f.t==="file")return l+`<input type="file" data-k="${f.k}" accept="${f.acc}" ${f.multi?"multiple":""}></label>`;
  if(f.t==="sel")return l+`<select data-k="${f.k}">${f.o.map(o=>`<option value="${o[0]}">${o[1]}</option>`).join("")}</select></label>`;
  if(f.t==="sig")return l+`<canvas data-k="${f.k}" width="640" height="240" style="display:block;width:100%;height:150px;margin-top:6px;background:#fff;border:1px solid #c9d3ea;border-radius:8px;touch-action:none"></canvas></label><button type="button" class="b o" data-sc="1" style="margin:6px 0 10px;min-height:38px">মুছে আবার আঁকুন</button>`;
  if(f.t==="area")return l+`<textarea data-k="${f.k}" rows="3" placeholder="${esc(f.ph||"")}"></textarea></label>`;
  return l+`<input type="text" data-k="${f.k}" placeholder="${esc(f.ph||"")}"></label>`};
function wireSig(P){P.qa("canvas[data-k]").forEach(c=>{const x=c.getContext("2d");let dr=false,bb=null,px=0,py=0;c.value="";x.lineWidth=4;x.lineCap="round";x.lineJoin="round";x.strokeStyle="#0a1f6b";
  const pos=e=>{const r=c.getBoundingClientRect();return[(e.clientX-r.left)*c.width/r.width,(e.clientY-r.top)*c.height/r.height]},
   gr=(a,b)=>{bb=bb?[Math.min(bb[0],a),Math.min(bb[1],b),Math.max(bb[2],a),Math.max(bb[3],b)]:[a,b,a,b]},
   ex=()=>{if(!bb)return;const pd=8,X=Math.max(0,bb[0]-pd),Y=Math.max(0,bb[1]-pd),W=Math.max(2,Math.min(c.width,bb[2]+pd)-X),H=Math.max(2,Math.min(c.height,bb[3]+pd)-Y),o=document.createElement("canvas");o.width=W;o.height=H;o.getContext("2d").drawImage(c,X,Y,W,H,0,0,W,H);c.value=o.toDataURL("image/png")};
  c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);dr=true;[px,py]=pos(e);x.beginPath();x.moveTo(px,py);x.lineTo(px+.1,py+.1);x.stroke();gr(px,py)};
  c.onpointermove=e=>{if(!dr)return;const[a,b]=pos(e);x.beginPath();x.moveTo(px,py);x.lineTo(a,b);x.stroke();px=a;py=b;gr(a,b)};
  const up=()=>{if(dr){dr=false;ex()}};c.onpointerup=up;c.onpointercancel=up;c.clr=()=>{x.clearRect(0,0,c.width,c.height);bb=null;c.value=""}});
  P.qa("[data-sc]").forEach(b=>b.onclick=()=>{const c=P.q("canvas[data-k]");if(c&&c.clr)c.clr()})}
function gen(tid,rid,m){const S=TOOLS[tid],ins=S.in,first=ins.find(f=>f.t==="file"),rest=ins.filter(f=>f!==first),nofile=!first;
  const steps=(nofile?"<li>Fill in the fields on this page.</li>":"<li>Select the "+(first.acc.includes("image")&&!first.acc.includes("pdf")?"picture":"PDF file")+"s with the file selection box at the top of the page.</li>".replace("s with","(s) with"))+`<li>${m.step}</li><li>Start with the button and save the result on your computer.</li>`;
  const P=mkPage({id:rid,title:m.title,sub:m.sub,show:nofile,
   drop:first?{accept:first.acc,multiple:!!first.multi,help:first.multi?"এক বা একাধিক ফাইল বাছুন। ফাইল আপনার ফোনেই থাকে।":"একটা ফাইল বাছুন। ফাইল আপনার ফোনেই থাকে।"}:null,
   qa:[[m.q,"<ol>"+steps+"</ol>"]],info:(m.info||[]).concat([["Easy to use","You do not need to install or set up anything. Select your file, choose the settings and press the button."]]),
   body:`<div class="fl"></div>${rest.map(rIn).join("")}<button class="b go">${m.btn}</button><div class="res"></div>`});
  let FS=[];const dr=()=>{P.q(".fl").innerHTML=FS.map((f,i)=>`<div class="cmf"><span>📄 ${esc(f.name)} · ${kb(f.size)}</span><button class="b o" data-x="${i}">✕</button></div>`).join("");P.showBd(FS.length>0)};
  if(first){P.onFiles=fs=>{if(!fs.length)return;if(first.multi)FS.push(...fs);else FS=[fs[0]];P.st("");P.q(".res").innerHTML="";dr()};P.q(".fl").onclick=e=>{const b=e.target.closest("[data-x]");if(b){FS.splice(+b.dataset.x,1);dr()}}}
  wireSig(P);
  P.q(".go").onclick=guard(P,P.q(".go"),async()=>{const v={files:FS.slice()};P.qa("[data-k]").forEach(e=>{v[e.dataset.k]=e.type==="file"?[...e.files]:e.value});
   if(first&&!v.files.length)throw new Error("আগে ফাইল বাছুন।");
   const miss=ins.find(f=>f.t==="file"&&f!==first&&!v[f.k].length);if(miss)throw new Error("আগে ফাইল বাছুন: "+miss.l);
   if(ins.some(f=>f.t==="sig"&&!v[f.k]))throw new Error("আগে সই আঁকুন।");
   P.st("কাজ চলছে, একটু অপেক্ষা করুন...");P.q(".res").innerHTML="";const ms=document.getElementById("ms"),mo=new MutationObserver(()=>{const t=ms.textContent;if(t)P.st(t)});mo.observe(ms,{childList:true,characterData:true,subtree:true});
   try{await Promise.all((S.lib||["pdflib"]).map(lib));const res=await S.go(v);await showRes(P,res,tid+".zip");P.st("হয়ে গেছে।"+(res.note?" "+res.note:""))}finally{mo.disconnect()}});
  return P}
const M=[
["extract","extract","Extract PDF pages","Save only the pages you need from a PDF as a new PDF","How can I extract pages from a PDF?","Enter the pages you want to keep, for example 1-3,5.","Extract pages",[["Choose your pages","Write single pages and ranges separated by commas. Only these pages are put into the new PDF."]]],
["remove","remove","Remove PDF pages","Delete the pages you do not need from a PDF","How can I remove pages from a PDF?","Enter the pages you want to delete, for example 2,4-5.","Remove pages",[["Choose your pages","Write single pages and ranges separated by commas. All other pages stay in the new PDF."]]],
["rotate","rotate","Rotate PDF pages","Turn all pages, or only the pages you choose, of a PDF by 90, 180 or 270 degrees","How can I rotate pages of a PDF?","Enter the pages to rotate (empty means all pages) and choose the angle.","Rotate pages"],
["sort","rearrange","Rearrange PDF pages","Change the order of the pages of a PDF","How can I rearrange the pages of a PDF?","Write the new page order, for example 3,1,2. Pages you do not list are added at the end.","Rearrange pages"],
["pagesize","pagesize","Change PDF page size","Change the page size of a PDF, for example to A4","How can I change the page size of a PDF?","Choose the new page size.","Change page size"],
["pps","pps","Pages per sheet","Place 2, 4 or 6 pages of a PDF on one sheet to save paper when printing","How can I put several pages on one sheet?","Choose how many pages go on one sheet.","Create sheets"],
["pnum","pnum","Add page numbers","Number the pages of a PDF at the bottom of every page","How can I add page numbers to a PDF?","Choose the position, the format and the first number.","Add page numbers"],
["wm","wm","Add watermark","Put a text watermark such as DRAFT or COPY on every page of a PDF","How can I add a watermark to a PDF?","Write the watermark text and choose how strong it should be.","Add watermark",[["Letters","The watermark text can use English letters and numbers."]]],
["meta","meta","Change PDF document information","Change the title, author, subject and keywords stored inside a PDF","How can I change the document information of a PDF?","Fill in the information you want to set. Empty boxes stay as they are.","Save information"],
["rmmeta","rmmeta","Remove PDF metadata","Delete hidden information such as author, title and keywords from a PDF","How can I remove metadata from a PDF?","There is nothing to set. Just start the process.","Remove metadata"],
["flatten","flatten","Flatten PDF","Make form fields, comments and signatures a fixed part of the page","How can I flatten a PDF?","Choose how the PDF should be flattened.","Flatten PDF",[["Two ways","You can fix only the form fields, or turn the whole page into a picture. In the second way the text can no longer be selected."]]],
["overlay","overlay","PDF Overlay","Place one PDF, for example a letterhead, over or under another PDF","How can I overlay two PDFs?","Select the second PDF and choose where it should go.","Overlay PDFs"],
["viewpref","viewpref","Set PDF viewer preferences","Decide how a PDF opens: side panels, page layout and window options","How can I set viewer preferences?","Choose how the PDF should open.","Save preferences"],
["sign","sign","Sign PDF","Draw your signature and place it on a page of your PDF","How can I sign a PDF?","Draw your signature in the white box and choose page, position and size.","Sign PDF"],
["invoice","invoice","Create invoice","Fill in a form and get a ready invoice as PDF","How can I create an invoice?","Fill in the fields. Write each item on its own line.","Create invoice"],
["jobapp","jobapp","Create PDF job application","Write a job application letter and save it as a PDF","How can I create a job application?","Fill in your details and the position you apply for.","Create application"],
["compare","compare","Compare PDFs","Find the differences between two versions of a PDF","How can I compare two PDFs?","Select the second PDF.","Compare PDFs"],
["unlock","unlock","Unlock PDF","Remove the password protection from a PDF","How can I unlock a PDF?","Enter the password of the PDF, if it has one.","Unlock PDF",[["Rebuilt pages","The pages are rebuilt as pictures without the password, so the text can no longer be selected afterwards. Use only on files you are allowed to open."]]],
["protect","protect","Protect PDF","Protect a PDF with a password so that only people who know it can open the file","How can I protect a PDF with a password?","Choose a password and what is allowed after opening.","Protect PDF",[["Rebuilt pages","The pages are rebuilt as pictures and locked with your password, so the text can no longer be selected afterwards. Keep your password safe: it cannot be recovered."]]],
["ocr","ocr","PDF OCR","Recognize the text in scanned PDFs and pictures and get searchable text","How can I recognize the text of a scan?","Choose the language and the reading quality.","Recognize text",[["Internet needed once","The text recognition parts are loaded from the internet the first time you use this tool."]]],
["qr","qr","Generate QR code","Turn a link or a text into a QR code picture","How can I create a QR code?","Choose the picture size.","Create QR code"]];
M.forEach(([tid,rid,title,sub,q,step,btn,info])=>{try{const P=gen(tid,rid,{title,sub,q,step,btn,info});reg(rid,()=>{P.open()})}catch(e){console.error("gen fail",tid,e)}});

// ---------- Edit PDF ও ছবি ঠিক করা: প্রবেশ-পেজ
const feed=(inp,f)=>{const dt=new DataTransfer();dt.items.add(f);inp.files=dt.files;if(inp.onchange)inp.onchange({target:inp})};
{let F=null;const P=mkPage({id:"editpdf",title:"Edit PDF",sub:"Change the text of a PDF, find and replace words everywhere, or add new text and pictures – then save the edited PDF",drop:{accept:".pdf,application/pdf",help:"একটা PDF বাছুন। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I edit a PDF?",'<ol><li>Select the PDF file with the file selection box at the top of the page.</li><li>Choose how you want to edit: all text of the document, a tap on the page, or find and replace.</li><li>Make your changes and save the edited PDF.</li></ol>']],
 info:[["Three ways to edit","Edit all text shows every line of the document in boxes you can type in. Edit by tapping lets you tap a word on the page and change it, and add new text or pictures. Find and replace changes a word everywhere at once."],["Fonts","New text is written with a font that looks like the original. Some special characters are not supported by the PDF fonts."]],
 body:`<div id="epi" class="spi"></div><button class="b" id="ep1">✏️ Edit all text of the document</button><button class="b" id="ep2" style="margin-top:10px">👆 Edit by tapping on the page (add text and pictures)</button><button class="b" id="ep3" style="margin-top:10px">🔎 Find and replace text everywhere</button>`});
 P.onFiles=fs=>{const f=fs.find(isPdf);if(!f){P.st("শুধু PDF ফাইল দিন।",1);return}F=f;P.st("");P.q("#epi").textContent="📄 "+f.name+" · "+kb(f.size);P.showBd(true)};
 P.q("#ep1").onclick=()=>{feed($("#pwf0"),F);$("#pw").classList.remove("hide")};
 P.q("#ep2").onclick=()=>{feed($("#pzf0"),F);$("#pz").classList.remove("hide")};
 P.q("#ep3").onclick=()=>{openTool("editpdf");const i=document.querySelector('#mf input[data-k="files"]');if(i){const dt=new DataTransfer();dt.items.add(F);i.files=dt.files}};
 reg("editpdf",()=>P.open())}
{const P=mkPage({id:"imgedit",title:"Edit image",sub:"Straighten, crop, rotate, brighten and shrink photos and scans – ideal for passport photos and documents",drop:{accept:"image/*",help:"একটা ছবি বাছুন (ক্যামেরা বা গ্যালারি থেকে)। ফাইল আপনার ফোনেই থাকে।"},
 qa:[["How can I edit an image?",'<ol><li>Select the picture with the file selection box at the top of the page.</li><li>Use the buttons of the editor: rotate, crop, straighten with four corners, brightness and more.</li><li>Choose the file size and save the picture.</li></ol>']],
 info:[["Straighten documents","Drag the four corners of a crooked photo of a document and the picture is straightened."],["Smaller files","Set a size in KB to make the picture small enough for uploads."]],show:false,body:""});
 P.onFiles=fs=>{const f=fs.find(x=>x.type.startsWith("image/"));if(!f){P.st("শুধু ছবি দিন।",1);return}P.st("");feed($("#ief"),f);$("#ie").classList.remove("hide")};
 reg("imgfix",()=>P.open())}
if(typeof atDraw==="function")atDraw();
})();
