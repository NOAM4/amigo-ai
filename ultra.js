"use strict";

const U={
  $:(s,r=document)=>r.querySelector(s),
  $$:(s,r=document)=>Array.from(r.querySelectorAll(s)),
  toast(t){const el=U.$("#toast");if(!el)return;el.textContent=t;el.classList.add("show");clearTimeout(el._timer);el._timer=setTimeout(()=>el.classList.remove("show"),2600)},
  show(id){U.$$(".view").forEach(v=>v.classList.toggle("active",v.id===id));U.$$(".nav-item").forEach(v=>v.classList.toggle("active",v.dataset.view===id));window.scrollTo({top:0,behavior:"smooth"})}
};

function buildUltra(){
  const app=document.querySelector(".app");
  app.innerHTML=`
  <header class="topbar">
    <button class="circle-btn" id="profileBtn" aria-label="פרופיל">נ</button>
    <button class="brand" id="homeBrand"><span class="brand-mark">A</span><span class="brand-text"><b>AMIGO AI</b><small>ULTRA</small></span></button>
    <button class="circle-btn" id="themeBtn" aria-label="ערכת נושא">◐</button>
  </header>
  <main>
    <section class="view active" id="homeView">
      <div class="hero-line"><div><p>מרכז הסוכן האישי</p><h1>איך מתקדמים היום?</h1></div><div class="status-live"><i></i>ULTRA ONLINE</div></div>
      <div class="agent-shell">
        <div class="agent-head"><div class="agent-orb">A</div><div><b>AMIGO ULTRA</b><small id="agentStatus">מוכן למשימה</small></div><div class="agent-tools"><button id="voiceToggle" title="דיבור">◉</button><button id="stopSpeech" title="עצור הקראה">■</button></div></div>
        <div id="messages" class="messages"><div class="message ai"><div class="bubble">שלום נעם. אני סוכן AMIGO ULTRA. תן לי משימה, ואבחן את הצעדים, אבחר מומחים ואבצע את מה שניתן מאושר.</div></div></div>
        <div class="plan-card" id="planCard"><b>תוכנית ביצוע</b><div class="plan-steps" id="planSteps"></div></div>
        <div class="composer"><button class="attach" id="attachBtn" title="צרף קובץ">＋</button><input id="chatInput" placeholder="כתוב משימה או שאלה..." autocomplete="off"><button class="mic" id="micBtn" title="דיבור">◉</button><button class="send" id="sendBtn" title="שליחה">➤</button><input id="fileInput" type="file" hidden></div>
      </div>
      <div class="section-title"><h2>פעולות מהירות</h2><button data-view-target="toolsView">כל הכלים</button></div>
      <div class="quick-grid">
        <button class="tool-card" data-feature="scan"><span class="icon">▣</span><b>סריקה OCR</b><small>מסמך או תמונה</small></button>
        <button class="tool-card" data-feature="create"><span class="icon">✦</span><b>מעבדת יצירה</b><small>תוכן ועיצוב</small></button>
        <button class="tool-card" data-feature="files"><span class="icon">▰</span><b>קבצים והורדות</b><small>ניהול ושיתוף</small></button>
        <button class="tool-card" data-feature="search"><span class="icon">⌕</span><b>חיפוש אינטרנט</b><small>מידע עדכני</small></button>
      </div>
      <div class="section-title"><h2>מומחים פנימיים</h2></div>
      <div class="expert-row">
        <button class="expert" data-expert="מומחה תכנות"><i>⌨</i><span>תכנות</span></button><button class="expert" data-expert="מומחה מסמכים"><i>▤</i><span>מסמכים</span></button><button class="expert" data-expert="מומחה עיצוב"><i>◇</i><span>עיצוב</span></button><button class="expert" data-expert="מומחה לימודים"><i>🎓</i><span>לימודים</span></button><button class="expert" data-expert="מומחה וידאו"><i>▶</i><span>סרטונים</span></button><button class="expert" data-expert="מומחה טכנולוגיה"><i>⚙</i><span>טכנולוגיה</span></button>
      </div>
    </section>

    <section class="view" id="toolsView"><div class="page-title"><button class="back">›</button><h1>מרכז הכלים</h1></div><div class="search-box"><input id="toolSearch" placeholder="חיפוש כלי..."><button id="toolSearchGo">⌕</button></div><div class="tools-grid" style="margin-top:12px">
      <button data-feature="scan"><span>▣</span><b>סריקה OCR</b></button><button data-feature="barcode"><span>▦</span><b>ברקוד ו־QR</b></button><button data-feature="files"><span>▰</span><b>קבצים</b></button><button data-feature="download"><span>⇩</span><b>הורדות</b></button><button data-feature="tasks"><span>✓</span><b>משימות</b></button><button data-feature="weather"><span>☀</span><b>מזג אוויר</b></button><button data-feature="device"><span>▧</span><b>מידע מכשיר</b></button><button data-feature="search"><span>⌕</span><b>חיפוש אינטרנט</b></button>
    </div></section>

    <section class="view" id="createView"><div class="page-title"><button class="back">›</button><h1>מעבדת יצירה</h1></div><div class="panel"><h2>מה תרצה ליצור?</h2><div class="input-box"><textarea id="creationPrompt" placeholder="תאר קוד, מסמך, אתר, תמונה, שיר או מצגת..."></textarea><button id="creationGenerate">יצירה</button></div></div><div class="section-title"><h2>מסלולי יצירה</h2></div><div class="quick-grid"><button class="tool-card creation-type" data-type="תמונה AI"><span class="icon">🖼</span><b>תמונה</b></button><button class="tool-card creation-type" data-type="אתר אינטרנט"><span class="icon">🌐</span><b>אתר</b></button><button class="tool-card creation-type" data-type="מצגת"><span class="icon">▦</span><b>מצגת</b></button><button class="tool-card creation-type" data-type="תסריט או שיר"><span class="icon">♫</span><b>שיר/תסריט</b></button></div><div id="creationResult" style="margin-top:12px"></div></section>

    <section class="view" id="profileView"><div class="page-title"><button class="back">›</button><h1>פרופיל ULTRA</h1></div><div class="profile"><div class="avatar">נ</div><div><h2 id="profileName">נעם דוד</h2><p>חשבון אישי מקומי</p></div></div><div class="settings-list"><button id="editProfile"><b>פרטים אישיים</b><span>‹</span></button><button id="openMemory"><b>זיכרון העדפות</b><span>‹</span></button><button id="openApi"><b>חיבור AI ומודל</b><span>‹</span></button><button id="privacyBtn"><b>פרטיות והרשאות</b><span>‹</span></button><button id="clearData"><b>מחיקת היסטוריה</b><span>‹</span></button></div></section>

    <section class="view" id="featureView"><div class="page-title"><button class="back">›</button><h1 id="featureTitle">כלי</h1></div><div id="featureContent"></div></section>
  </main>
  <nav class="bottom-nav"><button class="nav-item active" data-view="homeView"><i>⌂</i><b>בית</b></button><button class="nav-item" data-view="toolsView"><i>⊞</i><b>כלים</b></button><button class="nav-center" data-view="createView" aria-label="יצירה">＋</button><button class="nav-item" data-view="createView"><i>✦</i><b>יצירה</b></button><button class="nav-item" data-view="profileView"><i>◉</i><b>פרופיל</b></button></nav>
  <div id="toast" class="toast"></div>`;
}

function expertFor(text){
  const t=text.toLowerCase(); if(t.includes("קוד")||t.includes("אתר")||t.includes("תכנות"))return "מומחה תכנות";
if(t.includes("לוגו")||t.includes("עיצוב"))return "מומחה עיצוב גרפי"; if(t.includes("וידאו")||t.includes("סרט"))return "מומחה סרטונים"; if(t.includes("מסמך")||t.includes("pdf")||t.includes("סכם"))return "מומחה מסמכים"; if(t.includes("לימוד")||t.includes("הסבר"))return "מומחה לימודים"; return "מומחה טכנולוגיה";
}

async function aiReply(prompt){
  const endpoint=localStorage.getItem("amigoEndpoint")||"";
  const key=localStorage.getItem("amigoApiKey")||"";
  const model=localStorage.getItem("amigoModel")||"gpt-4o-mini";
  if(!endpoint||!key) return null;
  const memory=JSON.parse(localStorage.getItem("amigoMemory")||"[]");
  const system="אתה AMIGO AI ULTRA, סוכן אישי עברי רב-יכולות. תכנן צעדים, בחר מומחים לפי הצורך, הקפד על פרטיות ובקש אישור לפעולות רגישות. הזיכרון המוסכם: "+memory.join(" | ");
  try{const response=await fetch(endpoint,{method:"POST",headers:{"Content-Type":"application/json","Authorization":"Bearer "+key},body:JSON.stringify({model,messages:[{role:"system",content:system},{role:"user",content:prompt}],temperature:.7})});if(!response.ok)throw new Error("AI API status "+response.status);const data=await response.json();return data.choices?.[0]?.message?.content||data.output_text||null}catch(error){U.toast("שירות ה־AI נכשל: "+error.message);return null}
}

function addMessage(text,type="ai",save=true){const box=U.$("#messages");if(!box)return;const div=document.createElement("div");div.className="message "+type;div.innerHTML=`<div class="bubble"></div>`;div.querySelector(".bubble").textContent=text;box.appendChild(div);box.scrollTop=box.scrollHeight;if(save){const h=JSON.parse(localStorage.getItem("ultraChat")||"[]");h.push({text,type,time:Date.now()});localStorage.setItem("ultraChat",JSON.stringify(h.slice(-80))) }if(type==="ai"&&voiceEnabled&&"speechSynthesis" in window){const utterance=new SpeechSynthesisUtterance(text);utterance.lang="he-IL";speechSynthesis.speak(utterance)}}

async function sendMessage(){const input=U.$("#chatInput");const text=input.value.trim();if(!text)return;input.value="";addMessage(text,"user");const expert=expertFor(text);U.$("#agentStatus").textContent="משתמש ב־"+expert;showPlan(["ניתוח המשימה","בחירת מומחה וכלים","ביצוע מאושר","בדיקה והצגת תוצאה"]);const waiting=document.createElement("div");waiting.className="message ai";waiting.innerHTML=`<div class="bubble">מנתח את המשימה ומשלים תוכנית...</div>`;U.$("#messages").appendChild(waiting);const answer=await aiReply(text);waiting.remove();if(answer)addMessage(answer,"ai");else{let local="קיבלתי את הבקשה. מומחה מתאים: "+expert+". כדי לבצע תשובה חכמה באמת, חבר מנוע AI בלשונית הפרופיל.";if(text.includes("סכם")||text.includes("סיכום"))local="מוכן לסיכום. צרף קובץ או הדבק את הטקסט, ואז המומחה למסמכים יסדר תמצית ונקודות פעולה.";if(text.includes("משימה")||text.includes("תכנון")||text.includes("יום"))local="תכנית מוצעת: 09:00 מיקוד · 10:30 עבודה עמוקה · 13:00 הפסקה · 14:00 פעולות · 17:00 סיכום ושיפור.";addMessage(local,"ai")}U.$("#agentStatus").textContent="משימה הושלמה"}

function showPlan(steps){const card=U.$("#planCard");const box=U.$("#planSteps");card.classList.add("show");box.innerHTML="";steps.forEach((s,i)=>{const el=document.createElement("div");el.className="plan-step"+(i===0?" done":"");el.innerHTML=`<i>${i+1}</i><span>${s}</span><b></b>`;box.appendChild(el);setTimeout(()=>el.classList.add("done"),500+i*420)});}

function openFeature(type){U.show("featureView");const title=U.$("#featureTitle");const content=U.$("#featureContent");
 const titles={scan:"סריקה OCR",barcode:"ברקוד ו־QR",files:"ניהול קבצים",download:"מרכז הורדות",tasks:"משימות ויומן",weather:"מזג אוויר",device:"מידע מכשיר",search:"חיפוש אינטרנט",create:"מעבדת יצירה",api:"חיבור AI"};title.textContent=titles[type]||"כלי";
 if(type==="scan")content.innerHTML=`<div class="panel"><h2>סריקת מסמך או תמונה</h2><div class="action-grid"><button id="scanCamera">פתח מצלמה</button><button id="scanFile">בחר תמונה</button></div><img id="scanPreview" class="scan-preview" hidden><button class="primary" id="ocrButton" style="margin-top:8px" disabled>זהה טקסט OCR</button><button class="primary" id="pdfButton" style="margin-top:8px" disabled>צור והורד PDF</button><div id="ocrResult" style="margin-top:12px"></div></div>`;
 else if(type==="barcode")content.innerHTML=`<div class="panel"><h2>סריקת ברקוד ו־QR</h2><p>בחר תמונה לקוד. הסורק המקורי של הדפדפן יופעל כאשר נתמך.</p><div class="action-grid"><button id="barcodeCamera">פתח מצלמה</button><button id="barcodeFile">בחר תמונה</button></div><div id="barcodeResult" style="margin-top:12px"></div></div>`;
 else if(type==="files")content.innerHTML=`<div class="panel"><h2>קבצים</h2><p>בחירת קובץ שולחת את המטא־נתונים לניהול מקומי ואינה יוצרת עותק אוטומטי.</p><button class="primary" id="chooseFileFeature">בחר קובץ מהטלפון</button><div id="fileListFeature" style="margin-top:12px"></div></div>`;
 else if(type==="download")content.innerHTML=`<div class="panel"><h2>הורדות</h2><div class="input-box"><input id="downloadUrl" placeholder="https://example.com/file.pdf"><button id="downloadGo">הורדה</button></div><div id="downloadHistory" style="margin-top:12px"></div></div>`;
 else if(type==="tasks")content.innerHTML=`<div class="panel"><h2>משימות ויומן</h2><div id="taskListFeature"></div><button class="primary" id="addTaskFeature" style="margin-top:10px">הוסף משימה</button></div>`;
 else if(type==="weather")content.innerHTML=`<div class="panel"><h2>מזג אוויר לפי מיקום</h2><p id="weatherInfo">לא אותר מיקום.</p><button class="primary" id="locateWeather">אותר את המיקום שלי</button></div>`;
 else if(type==="device")content.innerHTML=`<div class="panel"><h2>מידע מכשיר</h2><div id="deviceInfo"></div></div>`;
 else if(type==="search")content.innerHTML=`<div class="panel"><h2>חיפוש מידע באינטרנט</h2><div class="search-box"><input id="webSearchInput" placeholder="מה לחפש?"><button id="webSearchGo">חפש</button></div><p id="searchStatus" style="margin-top:12px;color:var(--muted)">חיפוש ייפתח בדפדפן הרשמי לשימוש המאובטח.</p></div>`;
 else if(type==="api")content.innerHTML=`<div class="panel"><h2>חיבור מנוע AI</h2><div class="settings-grid"><div class="setting"><label>Endpoint תואם OpenAI</label><input id="apiEndpoint" placeholder="https://api.openai.com/v1/chat/completions"></div><div class="setting"><label>מפתח API</label><input id="apiKey" type="password" placeholder="••••••••"></div><div class="setting"><label>שם מודל</label><input id="apiModel" placeholder="gpt-4o-mini"></div></div><button class="primary" id="saveApi" style="margin-top:12px">שמור חיבור</button><p style="color:var(--muted);font-size:12px">המפתח נשמר רק בדפדפן הנוכחי. לפרסום ציבורי אמין, השתמש בשרת Backend ולא במפתח בדפדפן.</p></div>`;
 bindFeature(type);
}

let selectedImage=null;
let voiceEnabled=false;
async function bindFeature(type){
 if(type==="scan"){
  const fileHandler=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader;r.onload=()=>{selectedImage=r.result;const img=U.$("#scanPreview");img.src=selectedImage;img.hidden=false;U.$("#ocrButton").disabled=false;U.$("#pdfButton").disabled=false};r.readAsDataURL(f)};
  U.$("#scanFile").onclick=()=>{U.$("#fileInput").accept="image/*";U.$("#fileInput").removeAttribute("capture");U.$("#fileInput").onchange=fileHandler;U.$("#fileInput").click()};
  U.$("#scanCamera").onclick=()=>{U.$("#fileInput").accept="image/*";U.$("#fileInput").setAttribute("capture","environment");U.$("#fileInput").onchange=fileHandler;U.$("#fileInput").click()};
  U.$("#ocrButton").onclick=async()=>{if(!selectedImage)return;U.toast("מפענח טקסט...");if(!window.Tesseract){await loadScript("https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js")};try{const job=await Tesseract.recognize(selectedImage,"heb+eng",{logger:m=>{if(m.status==="recognizing text")U.$("#ocrResult").textContent="זיהוי: "+Math.round(m.progress*100)+"%"}});U.$("#ocrResult").textContent=job.data.text||"לא נמצא טקסט"}catch(error){U.toast("OCR נכשל: "+error.message)}};
  U.$("#pdfButton").onclick=async()=>{if(!selectedImage)return;if(!confirm("לאשר יצירת PDF והורדה מהסריקה?"))return;if(!window.jspdf){await loadScript("https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.2/jspdf.umd.min.js")};const {jsPDF}=window.jspdf;const pdf=new jsPDF();pdf.addImage(selectedImage,"JPEG",10,10,190,0);pdf.save("AMIGO-ULTRA-scan.pdf");U.toast("ה־PDF הורד")};
 }
 if(type==="barcode"){const handler=e=>{const f=e.target.files[0];if(!f)return;if(!("BarcodeDetector" in window)){U.$("#barcodeResult").textContent="זיהוי ברקוד מקורי אינו נתמך בדפדפן זה. ניתן לבחור תמונה אך הסורק הדפדפן אינו זמין.";return}const r=new FileReader;r.onload=async()=>{try{const img=new Image;img.src=r.result;await img.decode();const result=await new BarcodeDetector({formats:["qr_code","ean_13","ean_8","code_128"]}).detect(img);U.$("#barcodeResult").textContent=result.length?result.map(v=>v.rawValue).join("\n"):"לא נמצא קוד"}catch(error){U.$("#barcodeResult").textContent="זיהוי נכשל: "+error.message}};r.readAsDataURL(f)};U.$("#barcodeFile").onclick=()=>{U.$("#fileInput").accept="image/*";U.$("#fileInput").onchange=handler;U.$("#fileInput").click()} ;U.$("#barcodeCamera").onclick=async()=>{try{await navigator.mediaDevices.getUserMedia({video:{facingMode:"environment"}});U.toast("המצלמה פועלת בדפדפן") }catch{U.toast("הרשאת מצלמה נדחתה")}}}
 if(type==="files"){U.$("#chooseFileFeature").onclick=()=>{U.$("#fileInput").removeAttribute("capture");U.$("#fileInput").onchange=e=>{const f=e.target.files[0];if(!f)return;const files=JSON.parse(localStorage.getItem("ultraFiles")||"[]");files.unshift({name:f.name,type:f.type,size:f.size,time:Date.now()});localStorage.setItem("ultraFiles",JSON.stringify(files.slice(-50)));renderFileList()};U.$("#fileInput").click()};renderFileList()}
 if(type==="download"){U.$("#downloadGo").onclick=()=>{const url=U.$("#downloadUrl").value.trim();if(!/^https?:\/\//i.test(url))return U.toast("הכנס כתובת HTTPS תקינה");if(confirm("לאשר הורדת קובץ ממקור זה?")){const a=document.createElement("a");a.href=url;a.target="_blank";a.rel="noopener";a.click();U.toast("בקשת הורדה נפתחה")}}}
 if(type==="tasks")renderTasksFeature();
 if(type==="weather")U.$("#locateWeather").onclick=()=>navigator.geolocation?navigator.geolocation.getCurrentPosition(p=>{const lat=p.coords.latitude.toFixed(3),lon=p.coords.longitude.toFixed(3);U.$("#weatherInfo").text=`המיקום אושר: ${lat}, ${lon}. פתח תחזית מעודכנת: `;const a=document.createElement("a");a.href=`https://www.google.com/search?q=${lat},${lon}+מזג+אויר+תחזית`;a.target="_blank";a.textContent="פתיחת תחזית";U.$("#weatherInfo").appendChild(a)},()=>U.toast("לא ניתן לקבל מיקום")):U.toast("מיקום אינו נתמך");
 if(type==="device")U.$("#deviceInfo").innerHTML=`<div class="task-row"><b>משתמש סוכן</b><span>${navigator.userAgent}</span></div><div class="task-row"><b>שפה</b><span>${navigator.language}</span></div><div class="task-row"><b>אונליין</b><span>${navigator.onLine?"כן":"לא"}</span></div><div class="task-row"><b>זיכרון בדפדפן</b><span>${navigator.deviceMemory||"לא זמין"} GB</span></div>`;
 if(type==="search")U.$("#webSearchGo").onclick=()=>{const q=U.$("#webSearchInput").value.trim();if(!q)return U.toast("הזן מונח חיפוש");window.open("https://www.google.com/search?q="+encodeURIComponent(q),"_blank","noopener")};
 if(type==="api"){U.$("#apiEndpoint").value=localStorage.getItem("amigoEndpoint")||"";U.$("#apiKey").value=localStorage.getItem("amigoApiKey")||"";U.$("#apiModel").value=localStorage.getItem("amigoModel")||"gpt-4o-mini";U.$("#saveApi").onclick=()=>{localStorage.setItem("amigoEndpoint",U.$("#apiEndpoint").value.trim());localStorage.setItem("amigoApiKey",U.$("#apiKey").value.trim());localStorage.setItem("amigoModel",U.$("#apiModel").value.trim());U.toast("חיבור ה־AI נשמר בדפדפן")}};
}

function renderFileList(){const el=U.$("#fileListFeature");if(!el)return;const files=JSON.parse(localStorage.getItem("ultraFiles")||"[]");el.innerHTML=files.length?files.map(f=>`<div class="task-row"><b>${escapeHtml(f.name)}</b><span>${Math.max(1,Math.round(f.size/1024))} KB</span></div>`).join(""):"<p>אין קבצים רשומים.</p>"}
function renderTasksFeature(){const el=U.$("#taskListFeature");const tasks=JSON.parse(localStorage.getItem("ultraTasks")||"[]");el.innerHTML=tasks.length?tasks.map((t,i)=>`<div class="task-row"><input type="checkbox" data-i="${i}" ${t.done?"checked":""}><b>${escapeHtml(t.text)}</b></div>`).join(""):"<p>אין משימות.</p>";U.$$("input",el).forEach(ch=>ch.onchange=()=>{const tasks=JSON.parse(localStorage.getItem("ultraTasks")||"[]");tasks[Number(ch.dataset.i)].done=ch.checked;localStorage.setItem("ultraTasks",JSON.stringify(tasks))});U.$("#addTaskFeature").onclick=()=>{const text=prompt("תיאור המשימה:");if(text){const tasks=JSON.parse(localStorage.getItem("ultraTasks")||"[]");tasks.push({text,done:false});localStorage.setItem("ultraTasks",JSON.stringify(tasks));renderTasksFeature()}}}
function escapeHtml(v){const d=document.createElement("div");d.textContent=v;return d.innerHTML}
function loadScript(src){return new Promise((resolve,reject)=>{const s=document.createElement("script");s.src=src;s.onload=resolve;s.onerror=()=>reject(new Error("טעינת ספריית הכלי נכשלה"));document.head.appendChild(s)})}

window.addEventListener("DOMContentLoaded",()=>{
 buildUltra();
 if(localStorage.getItem("ultraTheme")==="light")document.body.classList.add("light");
 U.$$(".nav-item").forEach(b=>b.onclick=()=>U.show(b.dataset.view));U.$$(".back").forEach(b=>b.onclick=()=>U.show("homeView"));U.$$("[data-view-target]").forEach(b=>b.onclick=()=>U.show(b.dataset.viewTarget));
 U.$("#homeBrand").onclick=()=>U.show("homeView");U.$("#profileBtn").onclick=()=>U.show("profileView");U.$(".nav-center").onclick=()=>U.show("createView");
 U.$("#themeBtn").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("ultraTheme",document.body.classList.contains("light")?"light":"dark")};
 U.$("#sendBtn").onclick=sendMessage;U.$("#chatInput").onkeydown=e=>{if(e.key==="Enter")sendMessage()};
 U.$$("[data-feature]").forEach(b=>b.onclick=()=>openFeature(b.dataset.feature));U.$$("[data-expert]").forEach(b=>b.onclick=()=>{U.$("#chatInput").value=b.dataset.expert+": ";U.$("#chatInput").focus()});
 U.$("#attachBtn").onclick=()=>{U.$("#fileInput").removeAttribute("capture");U.$("#fileInput").onchange=e=>{const f=e.target.files[0];if(f)addMessage("קובץ נבחר: "+f.name,"user")};U.$("#fileInput").click()};
 U.$("#micBtn").onclick=()=>{const R=window.SpeechRecognition||window.webkitSpeechRecognition;if(!R)return U.toast("זיהוי דיבור אינו נתמך בדפדפן");const r=new R;r.lang="he-IL";r.onresult=e=>{U.$("#chatInput").value=e.results[0][0].transcript;sendMessage()};r.onerror=()=>U.toast("לא התקבל קלט קולי");r.start();U.toast("מקשיב...")};
 U.$("#voiceToggle").onclick=()=>{voiceEnabled=!voiceEnabled;U.toast(voiceEnabled?"הקראת תשובות הופעלה":"הקראת תשובות הושבתה")};U.$("#stopSpeech").onclick=()=>speechSynthesis.cancel();
 U.$("#creationGenerate").onclick=async()=>{const p=U.$("#creationPrompt").value.trim();if(!p)return U.toast("תאר תחילה את התוצאה");U.$("#creationResult").innerHTML=`<div class="panel"><h2>משימת יצירה</h2><p>${escapeHtml(p)}</p><button class="primary" id="saveCreationUltra">שמור בפרויקטים</button></div>`;U.$("#saveCreationUltra").onclick=()=>{const list=JSON.parse(localStorage.getItem("ultraCreations")||"[]");list.push({text:p,time:Date.now()});localStorage.setItem("ultraCreations",JSON.stringify(list));U.toast("הפרויקט נשמר")};const answer=await aiReply("צור תוכנית ביצוע מפורטת ל: "+p);if(answer)addMessage(answer,"ai")};
 U.$$(".creation-type").forEach(b=>b.onclick=()=>{U.$("#creationPrompt").value="צור "+b.dataset.type+" מקצועי בעברית: ";U.$("#creationPrompt").focus()});
 U.$("#editProfile").onclick=()=>{const n=prompt("שם לתצוגה:",U.$("#profileName").textContent);if(n){U.$("#profileName").textContent=n;localStorage.setItem("ultraName",n)}};U.$("#openApi").onclick=()=>openFeature("api");
 U.$("#openMemory").onclick=()=>{const value=prompt("העדפות לשמירה בזיכרון (ירשמו רק לפי הסכמה):",(JSON.parse(localStorage.getItem("amigoMemory")||"[]")).join(" | "));if(value!==null){const items=value.split("|").map(v=>v.trim()).filter(Boolean);localStorage.setItem("amigoMemory",JSON.stringify(items));U.toast("הזיכרון עודכן")}};
 U.$("#privacyBtn").onclick=()=>U.toast("המצלמה, המיקרופון והקבצים מבקשים אישור רק בעת הפעלה");U.$("#clearData").onclick=()=>{if(confirm("לאשר מחיקה מלאה של ההיסטוריה והפרויקטים המקומיים?")){["ultraChat","ultraFiles","ultraTasks","ultraCreations","amigoChat","amigoMemory"].forEach(k=>localStorage.removeItem(k));U.toast("הנתונים המקומיים נמחקו")}};
 const history=JSON.parse(localStorage.getItem("ultraChat")||"[]");history.forEach(m=>addMessage(m.text,m.type,false));
 const name=localStorage.getItem("ultraName");if(name)U.$("#profileName").textContent=name;
});