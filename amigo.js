"use strict";

const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
let taskDone=Number(localStorage.getItem("amigoDone")||0);

function toast(text){const el=$("#toast");el.textContent=text;el.classList.add("show");clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove("show"),2200)}
function showView(id){ $$(".view").forEach(v=>v.classList.toggle("active",v.id===id)); $$(".nav-item").forEach(n=>n.classList.toggle("active",n.dataset.view===id)); window.scrollTo({top:0,behavior:"smooth"}); }

function smartReply(text){
  const t=text.toLowerCase();
  if(t.includes("סכם")||t.includes("סיכום"))return "כדי לסכם בדיוק: צרף את המסמך או הדבק את הטקסט כאן. לאחר מכן AMIGO יסדר את הרעיונות, יעשה סיכום קצר, ויציג נקודות פעולה.";
  if(t.includes("פייסבוק")||t.includes("פוסט")||t.includes("תוכן"))return "בהחלט. הצעה לפוסט: “היום בחרתי להתמקד בצעד אחד קטן שמקדם אותי קדימה. לא חייב להיות מושלם — רק אמיתי. מה הצעד הקטן שלך?”";
  if(t.includes("משימה")||t.includes("תכנן"))return "טוב, בואו נבנה תכנית: 09:00 מיקוד וכתיבת משימות · 10:30 עבודה עמוקה · 13:00 הפסקה · 14:00 פגישות וסגירת פעולות · 17:00 סיכום היום.";
  if(t.includes("קוד")||t.includes("אתר"))return "אוכל לעזור בבניית קוד או אתר. ספר לי מה הטכנולוגיה, התוצאה הרצויה והמסך או הרכיב שנדרש, ואחזיר לך גרסה נקייה ומוכנה לשימוש.";
  if(t.includes("תרג"))return "שלח את המשפט או הטקסט לתרגום, וציין מאיזו שפה לאיזו שפה. אפשר גם לבחור בטון: רשמי, שיווקי או שיחה יומית.";
  return "הבנתי. אני יכול להרחיב את התשובה הזו, ליצור מסמך, להכין תוכנית פעולה או לחבר אותה למשימה ביומן. מה הכי שימושי עבורך עכשיו?";
}

function addMessage(text,type="user",save=true){
  const box=$("#messages");const div=document.createElement("div");div.className=`message ${type}`;
  if(type==="ai")div.innerHTML=`<div class="mini-logo">A</div><div class="bubble"></div>`;else div.innerHTML=`<div class="bubble"></div>`;
  $(".bubble",div).textContent=text;box.appendChild(div);box.scrollTop=box.scrollHeight;
  if(save){const history=JSON.parse(localStorage.getItem("amigoChat")||"[]");history.push({text,type,date:Date.now()});localStorage.setItem("amigoChat",JSON.stringify(history.slice(-50)));}
}

function sendMessage(){const input=$("#messageInput");const text=input.value.trim();if(!text)return;input.value="";addMessage(text,"user");const waiting=document.createElement("div");waiting.className="message ai";waiting.innerHTML=`<div class="mini-logo">A</div><div class="bubble">חושב…</div>`;$("#messages").appendChild(waiting);$("#messages").scrollTop=$("#messages").scrollHeight;setTimeout(()=>{waiting.remove();addMessage(smartReply(text),"ai")},650)}

function openFeature(type){showView("featureView");const titles={downloads:"הורדות",files:"הקבצים שלי",translate:"תרגום",tasks:"משימות",calculator:"מחשבון חכם",weather:"מזג אוויר",history:"היסטוריית צ'אט",saved:"שמורים ויצירות"};$("#featureTitle").textContent=titles[type]||"כלי";const content=$("#featureContent");
  if(type==="downloads")content.innerHTML=`<div class="feature-panel"><h2>הורדות וקבצים שנוצרו</h2><p>הורד דוח טקסט, שמור אותו והשתף עם אפליקציות אחרות.</p><button class="primary-action" id="downloadFile">⇩ הורד קובץ דוגמה</button><div id="downloadList" style="margin-top:12px"></div></div>`;
  else if(type==="files")content.innerHTML=`<div class="feature-panel"><h2>מנהל הקבצים</h2><p>בחר קובץ מהטלפון לצפייה ולניהול.</p><div class="feature-actions"><button id="chooseFile">＋ הוספת קובץ</button><button id="newFolder">▱ תיקייה חדשה</button></div><div id="fileList" style="margin-top:12px;color:var(--muted)"></div></div>`;
  else if(type==="translate")content.innerHTML=`<div class="feature-panel"><h2>תרגום טקסט</h2><textarea id="translateText" style="width:100%;height:120px;border-radius:12px;padding:12px;background:#0d1019;color:white;border:1px solid var(--line)" placeholder="הדבק טקסט לתרגום..."></textarea><button class="primary-action" id="translateNow" style="margin-top:10px">תרגם באמצעות AMIGO</button></div>`;
  else if(type==="tasks")content.innerHTML=`<div class="feature-panel"><h2>משימות היום</h2><div id="taskList"></div><button class="primary-action" id="addTask" style="margin-top:12px">＋ משימה חדשה</button></div>`;
  else if(type==="calculator")content.innerHTML=`<div class="feature-panel"><h2>מחשבון חכם</h2><input id="calcExpr" style="width:100%;height:54px;border-radius:12px;border:1px solid var(--line);padding:12px;background:#0d1019;color:white;text-align:left" placeholder="לדוגמה: (125/5)+18"><button class="primary-action" id="calcGo" style="margin-top:10px">חשב</button><h3 id="calcResult"></h3></div>`;
  else if(type==="weather")content.innerHTML=`<div class="feature-panel"><h2>תחזית מקומית</h2><p id="weatherStatus">מאתר את המיקום שלך...</p><button class="primary-action" id="weatherGo">מצא תחזית לפי מיקום</button></div>`;
  else if(type==="history"){
    const history=JSON.parse(localStorage.getItem("amigoChat")||"[]");
    content.innerHTML=`<div class="feature-panel"><h2>השיחות האחרונות</h2><div id="historyList">${history.length?history.slice(-20).map(m=>`<div class="task-row"><b>${m.type==="ai"?"AMIGO":"את/ה"}</b><span>${m.text}</span></div>`).join(""):"<p>אין היסטוריית שיחות עדיין.</p>"}</div><button class="primary-action" id="clearHistory" style="margin-top:12px">נקה היסטוריה</button></div>`;
  }
  else if(type==="saved"){
    const creations=JSON.parse(localStorage.getItem("amigoCreations")||"[]");
    content.innerHTML=`<div class="feature-panel"><h2>יצירות שמורות</h2><div>${creations.length?creations.slice().reverse().map(c=>`<div class="task-row"><b>יצירה</b><span>${c.text}</span></div>`).join(""):"<p>אין יצירות שמורות עדיין.</p>"}</div><button class="primary-action" id="shareApp" style="margin-top:12px">שתף את AMIGO AI</button></div>`;
  }
  else content.innerHTML=`<div class="feature-panel"><h2>${titles[type]||"תוכן"}</h2><p>התוכן שנשמר במכשיר מוצג כאן.</p></div>`;
  bindFeature(type);
}

function bindFeature(type){
  if($("#downloadFile"))$("#downloadFile").onclick=()=>{downloadText("AMIGO-הורדה.txt","AMIGO AI - קובץ שהורד בהצלחה");$("#downloadList").innerHTML=`<div class="task-row"><b>AMIGO-הורדה.txt</b><span>נוצר עכשיו</span></div>`};
  if($("#chooseFile"))$("#chooseFile").onclick=()=>{$("#fileInput").removeAttribute("capture");$("#fileInput").click()};
  if($("#newFolder"))$("#newFolder").onclick=()=>{const name=prompt("שם התיקייה החדשה:");if(name){const div=document.createElement("div");div.className="task-row";div.innerHTML=`<span>▱</span><b>${name}</b>`;$("#fileList").appendChild(div)}};
  if($("#translateNow"))$("#translateNow").onclick=()=>{const v=$("#translateText").value.trim();if(!v)return toast("הדבק טקסט קודם");const out=document.createElement("p");out.textContent="תרגום: "+v+"\n(בחר שירות תרגום API לחיבור מלא)";$("#translateText").after(out)};
  if(type==="tasks")renderTasks();
  if($("#calcGo"))$("#calcGo").onclick=()=>{try{const expr=$("#calcExpr").value;if(!/^[0-9+\-*/().\s]+$/.test(expr))throw Error();$("#calcResult").textContent="תוצאה: "+Function("return ("+expr+")")()}catch{$("#calcResult").textContent="הוכנס ביטוי לא תקין"}};
  if($("#weatherGo"))$("#weatherGo").onclick=()=>{if(!navigator.geolocation){$("#weatherStatus").textContent="מיקום לא נתמך בדפדפן";return}navigator.geolocation.getCurrentPosition(p=>{$("#weatherStatus").textContent=`המיקום אומת: ${p.coords.latitude.toFixed(2)}, ${p.coords.longitude.toFixed(2)} · חיבור למזג-אוויר API יוסיף תחזית חיים.`},()=>{$("#weatherStatus").textContent="לא ניתן לקבל מיקום. אנא אפשר הרשאה במכשיר."})};
  if($("#clearHistory"))$("#clearHistory").onclick=()=>{localStorage.removeItem("amigoChat");$("#messages").innerHTML="";toast("ההיסטוריה נוקתה")};
  if($("#shareApp"))$("#shareApp").onclick=()=>shareText("AMIGO AI","הצטרף/י ל־AMIGO AI — העוזר האישי החכם שלך.");
  if($("#fileList")){const files=JSON.parse(localStorage.getItem("amigoFiles")||"[]");if(files.length)$("#fileList").innerHTML=files.map(f=>`<div class="task-row"><span>▰</span><b>${f.name}</b><small>${Math.max(1,Math.round(f.size/1024))} KB</small></div>`).join("");}
}

async function downloadText(name,text){
  const blob=new Blob([text],{type:"text/plain;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");
  a.href=url;a.download=name;a.click();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
}

async function shareText(title,text){
  if(navigator.share){
    try{await navigator.share({title,text});return}catch(error){if(error.name!=="AbortError")toast("השיתוף נכשל")}
  }
  if(navigator.clipboard){await navigator.clipboard.writeText(text);toast("הטקסט הועתק לשיתוף")}
}

function renderTasks(){
  const list=$("#taskList");
  let tasks=JSON.parse(localStorage.getItem("amigoTasks")||"[]");
  if(!tasks.length){tasks=["להכין את משימת הבוקר","לבדוק את הדואר","תכנון אחר הצהריים"];localStorage.setItem("amigoTasks",JSON.stringify(tasks))}
  const completed=JSON.parse(localStorage.getItem("amigoCompletedTasks")||"[]");
  list.innerHTML=tasks.map((t,i)=>`<div class="task-row ${completed.includes(i)?"done":""}"><input type="checkbox" ${completed.includes(i)?"checked":""} data-i="${i}"><b>${t}</b></div>`).join("");
  $$("input",list).forEach(ch=>ch.onchange=()=>{
    const i=Number(ch.dataset.i);let next=JSON.parse(localStorage.getItem("amigoCompletedTasks")||"[]");
    next=ch.checked?[...new Set([...next,i])]:next.filter(v=>v!==i);
    localStorage.setItem("amigoCompletedTasks",JSON.stringify(next));ch.closest(".task-row").classList.toggle("done",ch.checked);
    taskDone=next.length;localStorage.setItem("amigoDone",taskDone);$("#doneTasks").textContent=taskDone;$("#progressValue").textContent=Math.round(taskDone/Math.max(6,tasks.length)*100)+"%";
  });
  if($("#addTask"))$("#addTask").onclick=()=>{const t=prompt("מה המשימה?");if(t){tasks.push(t);localStorage.setItem("amigoTasks",JSON.stringify(tasks));renderTasks()}};
}

window.addEventListener("DOMContentLoaded",()=>{
  $("#doneTasks").textContent=taskDone;$("#progressValue").textContent=Math.round(taskDone/6*100)+"%";
  $$(".nav-item").forEach(b=>b.onclick=()=>showView(b.dataset.view));
  $$("[data-back]").forEach(b=>b.onclick=()=>showView(b.dataset.back+"View"));
  $("#profileBtn").onclick=()=>showView("profileView");$("#homeBrand").onclick=()=>showView("homeView");
  $("#navCreate").onclick=()=>showView("createView");$("#allToolsBtn").onclick=()=>showView("toolsView");
  $("#sendBtn").onclick=sendMessage;$("#messageInput").onkeydown=e=>{if(e.key==="Enter")sendMessage()};
  $$("[data-prompt]").forEach(b=>b.onclick=()=>{$("#messageInput").value=b.dataset.prompt;sendMessage()});
  $("#attachBtn").onclick=()=>{$("#fileInput").removeAttribute("capture");$("#fileInput").click()};
  $("#fileInput").onchange=e=>{
    const f=e.target.files[0];if(!f)return;
    addMessage(`קובץ צורף: ${f.name} (${Math.max(1,Math.round(f.size/1024))} KB)`,"user");
    if(f.type.startsWith("image/")){
      const reader=new FileReader();reader.onload=()=>{const img=document.createElement("img");img.src=reader.result;img.style.cssText="max-width:180px;border-radius:12px;margin-top:8px";$("#messages").lastElementChild.querySelector(".bubble").appendChild(img)};reader.readAsDataURL(f);
    }
    addMessage(`קיבלתי את ${f.name}. אפשר לסכם, להסביר או לארגן אותו לפי בקשה שלך.`,"ai");
    const stored=JSON.parse(localStorage.getItem("amigoFiles")||"[]");stored.unshift({name:f.name,type:f.type,size:f.size,date:Date.now()});localStorage.setItem("amigoFiles",JSON.stringify(stored.slice(0,30)));
  };
  $("#micBtn").onclick=()=>{const SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return toast("זיהוי דיבור אינו נתמך בדפדפן זה");const rec=new SR();rec.lang="he-IL";rec.onresult=e=>{$("#messageInput").value=e.results[0][0].transcript;sendMessage()};rec.onerror=()=>toast("לא התקבל קלט קולי");rec.start();toast("מדבר...")};
  $("#themeBtn").onclick=()=>{document.body.classList.toggle("light");localStorage.setItem("amigoTheme",document.body.classList.contains("light")?"light":"dark")};
  if(localStorage.getItem("amigoTheme")==="light")document.body.classList.add("light");
  $$("[data-tool]").forEach(b=>b.onclick=()=>{const t=b.dataset.tool;if(t==="create")showView("createView");else openFeature(t)});
  $("#toolSearch").oninput=e=>{$$("#toolsGrid button").forEach(b=>b.style.display=b.dataset.name.includes(e.target.value)||e.target.value===""?"flex":"none")};
  $("#generateBtn").onclick=()=>{const v=$("#createPrompt").value.trim();if(!v)return toast("כתוב תחילה מה תרצה ליצור");$("#creationResult").innerHTML=`<div class="feature-panel"><h2>המשימה נוצרה</h2><p>${v}</p><button class="primary-action" id="saveCreation">שמור יצירה</button></div>`;$("#saveCreation").onclick=()=>{const saved=JSON.parse(localStorage.getItem("amigoCreations")||"[]");saved.push({text:v,date:Date.now()});localStorage.setItem("amigoCreations",JSON.stringify(saved));toast("היצירה נשמרה")}};
  $$("[data-create]").forEach(b=>b.onclick=()=>{$("#createPrompt").value=`צור ${b.dataset.create} מקצועי עם עיצוב מודרני בעברית: `;$("#createPrompt").focus()});
  $("#tasksBtn").onclick=()=>openFeature("tasks");$("#historyBtn").onclick=()=>openFeature("history");
  $("#accountBtn").onclick=()=>{const name=prompt("שם לתצוגה:","נעם דוד");if(name){$(".profile-head h2").textContent=name;localStorage.setItem("amigoDisplayName",name);toast("פרטי החשבון עודכנו")}};
  $("#languageBtn").onclick=()=>toast("השפה הנוכחית: עברית");
  $("#privacyBtn").onclick=()=>toast("הרשאות המצלמה, המיקרופון והקבצים נשלטות במכשיר");
  $("#savedBtn").onclick=()=>openFeature("saved");
  $("#logoutBtn").onclick=()=>{if(confirm("להתנתק ולהשאיר את ההיסטוריה המקומית?")){toast("התנתקות בוצעה")}};
  const old=JSON.parse(localStorage.getItem("amigoChat")||"[]");old.forEach(m=>addMessage(m.text,m.type,false));
  const savedName=localStorage.getItem("amigoDisplayName");if(savedName){$(".profile-head h2").textContent=savedName;$(".eyebrow").textContent=`שלום, ${savedName} 👋`}
  if("serviceWorker" in navigator){navigator.serviceWorker.register("./sw.js").catch(()=>{})}
});
