DB.load();
const $=s=>document.querySelector(s),app=$("#app");
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(Math.max(s,0)%60).padStart(2,"0");
const user=id=>DB.d.users.find(u=>u.id===id),test=id=>DB.d.tests.find(t=>t.id===id);
const date=t=>new Date(t).toLocaleString("uz-UZ",{dateStyle:"short",timeStyle:"short"});
let me=user(sessionStorage.getItem("uid")),V="home",mode="login",R=null;
let F="all",X=null,draft={title:"",min:10,pass:60,qs:[]};

const A={
  // ---- kirish ----
  tab(f){F=f;draw()},
  theme(){const r=document.documentElement,n=r.dataset.theme==="dark"?"light":"dark";r.dataset.theme=n;try{localStorage.setItem("imtihon_theme",n)}catch(e){}draw()},
  chpw(){const a=$("#p0").value,b=$("#p1").value,c=$("#p2").value;
    if(a!==me.pass)return A.err("Joriy parol notoʻgʻri.");
    if(b.length<6)return A.err("Yangi parol kamida 6 belgidan iborat boʻlsin.");
    if(b!==c)return A.err("Yangi parollar bir xil emas.");
    me.pass=b;DB.save();A.go("home");alert("Parol muvaffaqiyatli oʻzgartirildi.")},
  resetPw(id){const p=prompt("Yangi parolni kiriting (kamida 6 belgi):");if(p===null)return;
    if(p.length<6)return alert("Parol kamida 6 belgidan iborat boʻlsin.");user(id).pass=p;DB.save();alert("Parol yangilandi.")},
  addUser(){const n=$("#u_n").value.trim(),l=$("#u_l").value.trim(),p=$("#u_p").value,r=$("#u_r").value;
    if(!n||l.length<3||p.length<6)return A.err("Ism, login (3+ belgi) va parol (6+ belgi) kerak.");
    if(DB.d.users.some(x=>x.login===l))return A.err("Bu login band.");
    DB.d.users.push({id:DB.id(),name:n,login:l,pass:p,role:r});DB.save();draw()},
  mode(){mode=mode==="login"?"reg":"login";draw()},
  login(){const u=DB.d.users.find(x=>x.login===$("#f_l").value.trim()&&x.pass===$("#f_p").value);
    if(!u)return A.err("Login yoki parol notoʻgʻri.");me=u;sessionStorage.setItem("uid",u.id);V="home";draw()},
  reg(){const n=$("#f_n").value.trim(),l=$("#f_l").value.trim(),p=$("#f_p").value;
    if(!n||l.length<3||p.length<6)return A.err("Ism, login (3+ belgi) va parol (6+ belgi) kerak.");
    if(DB.d.users.some(x=>x.login===l))return A.err("Bu login band.");
    const u={id:DB.id(),name:n,login:l,pass:p,role:"student"};DB.d.users.push(u);DB.save();me=u;sessionStorage.setItem("uid",u.id);draw()},
  out(){clearInterval(X);sessionStorage.clear();me=null;V="home";draw()},
  err(m){$("#err").textContent=m},
  go(v,r){clearInterval(X);V=v;R=r||null;draw()},
  // ---- talaba ----
  start(id){const t0=test(id),t={...t0,qs:t0.qs.map(q=>{const o=q.o.map((x,i)=>[x,i]).sort(()=>Math.random()-.5);return{...q,o:o.map(x=>x[0]),a:o.findIndex(x=>x[1]===q.a)}})};X&&clearInterval(X);
    R={t,i:0,ans:t.qs.map(()=>-1),left:t.min*60};V="take";draw();
    X=setInterval(()=>{R.left--;const e=$("#tm");if(e){e.textContent=fmt(R.left);e.classList.toggle("low",R.left<=60)}if(R.left<=0)A.finish()},1000)},
  pick(k){R.ans[R.i]=k;draw()},
  nav(i){R.i=i;draw()},
  finish(){if(V!=="take")return;clearInterval(X);const t=R.t;let c=0,ball=0,max=0;const by={};
    t.qs.forEach((q,k)=>{const w=q.w||1,g=q.s||"Umumiy",b=by[g]=by[g]||{c:0,n:0,b:0};max+=w;b.n++;
      if(R.ans[k]===q.a){c++;ball+=w;b.c++;b.b+=w}});
    const pct=Math.round(ball/max*100);
    const res={id:DB.id(),uid:me.id,tid:t.id,c,n:t.qs.length,pct,ball:+ball.toFixed(1),max:+max.toFixed(1),by,ok:pct>=t.pass,at:Date.now(),ans:R.ans,qs:t.qs};
    DB.d.results.push(res);DB.save();V="done";R=res;draw()},
  // ---- oʻqituvchi ----
  sync(){draft.title=$("#t_t").value;draft.min=+$("#t_m").value||10;draft.pass=+$("#t_p").value||60},
  addQ(){A.sync();const q=$("#q_t").value.trim(),o=[0,1,2,3].map(i=>$("#q_o"+i).value.trim());
    if(!q||o.some(x=>!x))return A.err("Savol va 4 ta variantni toʻldiring.");
    draft.qs.push({q,o,a:+document.querySelector("input[name=c]:checked").value});draw()},
  delQ(i){A.sync();draft.qs.splice(i,1);draw()},
  save(){A.sync();if(!draft.title.trim()||!draft.qs.length)return A.err("Test nomi va kamida 1 ta savol kerak.");
    DB.d.tests.push({id:DB.id(),owner:me.id,type:"fan",title:draft.title.trim(),min:draft.min,pass:draft.pass,qs:draft.qs});DB.save();
    draft={title:"",min:10,pass:60,qs:[]};A.go("home")},
  delTest(id){if(!confirm("Test va uning natijalari oʻchiriladi. Davom etasizmi?"))return;
    DB.d.tests=DB.d.tests.filter(t=>t.id!==id);DB.d.results=DB.d.results.filter(r=>r.tid!==id);DB.save();draw()},
  delUser(id){if(!confirm("Foydalanuvchi oʻchirilsinmi?"))return;
    DB.d.users=DB.d.users.filter(u=>u.id!==id);DB.d.results=DB.d.results.filter(r=>r.uid!==id);DB.save();draw()}
};

function resTable(rs,showUser,showTest){
  if(!rs.length)return"<p>Hozircha natijalar yoʻq.</p>";
  return`<div class="scroll"><table><tr>${showUser?"<th>Talaba</th>":""}${showTest?"<th>Test</th>":""}<th>Natija</th><th>Ball</th><th>Holat</th><th>Sana</th></tr>`+
  rs.slice().reverse().map(r=>`<tr>${showUser?`<td>${esc(user(r.uid)?.name||"—")}</td>`:""}${showTest?`<td>${esc(test(r.tid)?.title||"—")}</td>`:""}<td>${r.pct}% (${r.c}/${r.n})</td><td>${r.ball??"—"}${r.max?" / "+r.max:""}</td><td><span class="pill ${r.ok?"ok":"bad"}">${r.ok?"Topshirdi":"Topshirmadi"}</span></td><td>${date(r.at)}</td></tr>`).join("")+"</table></div>"}

function authView(){const r=mode==="reg";
  return`<div class="card narrow"><h1>${r?"Roʻyxatdan oʻtish":"Tizimga kirish"}</h1>${r?'<label for="f_n">Ism va familiya</label><input id="f_n">':""}
  <label for="f_l">Login</label><input id="f_l" autocomplete="username"><label for="f_p">Parol</label><input id="f_p" type="password">
  <p id="err" class="err"></p><button class="btn" onclick="A.${r?"reg":"login"}()">${r?"Roʻyxatdan oʻtish":"Kirish"}</button><button class="btn ghost" onclick="A.mode()">${r?"Kirish sahifasi":"Yangi hisob"}</button>
  <p class="hint">Demo hisoblar: admin / admin123, teacher / teacher123, student / student123</p></div>`}

function subjTable(by){return`<div class="scroll"><table><tr><th>Fan</th><th>Toʻgʻri</th><th>Ball</th></tr>${Object.entries(by).map(([k,v])=>`<tr><td>${esc(k)}</td><td>${v.c} / ${v.n}</td><td>${v.b.toFixed(1)}</td></tr>`).join("")}</table></div>`}
function takeView(){const t=R.t,q=t.qs[R.i],n=R.ans.filter(x=>x>=0).length,last=R.i===t.qs.length-1;
  return`<div class="card"><div class="bar"><div><b>${esc(t.title)}</b><p style="margin:0">${n} / ${t.qs.length} javob berildi</p></div><div class="timer${R.left<=60?" low":""}" id="tm">${fmt(R.left)}</div></div>
  <div class="prog"><i style="width:${n/t.qs.length*100}%"></i></div><p>Savol ${R.i+1} / ${t.qs.length}</p>${q.s?`<span class="tag">${esc(q.s)} · ${q.w} ball</span>`:""}<p class="q">${esc(q.q)}</p>
  ${q.o.map((o,k)=>`<label class="opt${R.ans[R.i]===k?" sel":""}"><input type="radio" name="o"${R.ans[R.i]===k?" checked":""} onchange="A.pick(${k})"><span>${esc(o)}</span></label>`).join("")}
  <button class="btn ghost" ${R.i?"":"disabled"} onclick="A.nav(${R.i-1})">Oldingi</button>
  ${last?`<button class="btn" onclick="if(R.ans.includes(-1)&&!confirm('Javob berilmagan savollar bor. Yakunlaysizmi?'))return;A.finish()">Yakunlash</button>`:`<button class="btn" onclick="A.nav(${R.i+1})">Keyingi</button>`}
  <div class="dots">${t.qs.map((_,k)=>`<button class="dot${R.ans[k]>=0?" done":""}" onclick="A.nav(${k})">${k+1}</button>`).join("")}</div></div>`}

function doneView(){const t=test(R.tid);
  return`<div class="card"><p>${esc(t.title)}</p><div class="score">${R.ball??R.pct+"%"}</div><p>${R.max?"ball (maksimal "+R.max+", "+R.pct+"%). ":""}${R.n} ta savoldan ${R.c} tasi toʻgʻri.</p>${R.by?subjTable(R.by):""}
  <span class="pill ${R.ok?"ok":"bad"}">${R.ok?"Test topshirildi":"Test topshirilmadi"}</span><br><button class="btn" onclick="A.go('home')">Bosh sahifa</button></div>
  <div class="card"><h2>Javoblar tahlili</h2>${(R.qs||t.qs).map((q,k)=>`<div class="qi"><p class="q">${k+1}. ${esc(q.q)}</p>`+q.o.map((o,j)=>`<div class="opt ${j===q.a?"right":j===R.ans[k]?"wrong":""}">${esc(o)}${j===q.a?" (toʻgʻri)":j===R.ans[k]?" (sizning javobingiz)":""}</div>`).join("")+"</div>").join("")}</div>`}

function stuView(){if(V==="take")return takeView();if(V==="done")return doneView();
  const mine=DB.d.results.filter(r=>r.uid===me.id),T=DB.d.tests.filter(t=>F==="all"||t.type===F);
  const avg=mine.length?Math.round(mine.reduce((a,r)=>a+r.pct,0)/mine.length):0,nq=DB.d.tests.reduce((a,t)=>a+t.qs.length,0);
  const top=Object.values(DB.d.results.reduce((m,r)=>{if(!m[r.uid]||r.pct>m[r.uid].pct)m[r.uid]=r;return m},{})).sort((a,b)=>b.pct-a.pct).slice(0,10);
  const stat=(n,l)=>`<div class="stat"><b>${n}</b><span>${l}</span></div>`;
  return`<section class="hero"><div><h1>Salom, ${esc(me.name)}! ImtihonOnline “Virtual markaz” test portaliga xush kelibsiz</h1><a class="btn" href="#tests">Testni tanlash</a></div></section>
  <div class="banner"><span>DTM test sinovlari: 2026–2027-oʻquv yiliga tayyorgarlikni hoziroq boshlang</span><a class="btn" href="#tests">Xizmatdan foydalanish →</a></div>
  <div class="stats">${stat(DB.d.tests.length,"Testlar")}${stat(nq,"Savollar banki")}${stat(mine.length,"Urinishlarim")}${stat(avg+"%","Oʻrtacha natija")}</div>
  <h2 class="sec" id="tests">Xizmatlar</h2><div class="tabs">${[["all","Asosiy"],["dtm","DTM blok"],["fan","Fan testlari"]].map(([k,l])=>`<button class="tab${F===k?" on":""}" onclick="A.tab('${k}')">${l}</button>`).join("")}</div>
  <div class="grid">${T.map(t=>{const rs=mine.filter(r=>r.tid===t.id),best=rs.length?Math.max(...rs.map(r=>r.pct)):null;
    return`<div class="svc"><div class="ico">${t.type==="dtm"?"DTM":"Fan"}</div><div class="inf"><b>${esc(t.title)}</b><small>${t.qs.length} savol · ${t.min} daqiqa · oʻtish bali ${t.pass}%</small>${best!==null?`<span class="pill ${best>=t.pass?"ok":"bad"}">Eng yaxshi: ${best}%</span>`:""}</div><button class="btn sm" onclick="A.start('${t.id}')">Boshlash</button></div>`}).join("")}</div>
  <div class="card"><h2>Reyting: eng yaxshi natijalar</h2>${top.length?`<div class="scroll"><table><tr><th>Oʻrin</th><th>Talaba</th><th>Test</th><th>Natija</th></tr>${top.map((r,i)=>`<tr${r.uid===me.id?' class="me"':""}><td>${["🥇","🥈","🥉"][i]||i+1}</td><td>${esc(user(r.uid)?.name||"—")}</td><td>${esc(test(r.tid)?.title||"—")}</td><td>${r.pct}%</td></tr>`).join("")}</table></div>`:"<p>Reyting birinchi natijalardan keyin paydo boʻladi.</p>"}</div>
  <div class="card"><h2>Mening natijalarim</h2>${resTable(mine,false,true)}</div>`}

function teaView(){
  if(V==="new")return`<div class="card"><h1>Yangi test</h1><label for="t_t">Test nomi</label><input id="t_t" value="${esc(draft.title)}">
    <div class="row"><div><label for="t_m">Vaqt (daqiqa)</label><input id="t_m" type="number" min="1" value="${draft.min}"></div><div><label for="t_p">Oʻtish bali (%)</label><input id="t_p" type="number" min="1" max="100" value="${draft.pass}"></div></div></div>
    <div class="card"><h2>Savol qoʻshish</h2><label for="q_t">Savol matni</label><textarea id="q_t" rows="2"></textarea>
    ${[0,1,2,3].map(i=>`<label class="opt" style="margin-top:8px"><input type="radio" name="c" value="${i}"${i?"":" checked"}><input id="q_o${i}" placeholder="${i+1}-variant (belgilangani toʻgʻri javob)"></label>`).join("")}
    <p id="err" class="err"></p><button class="btn ghost" onclick="A.addQ()">Savolni qoʻshish</button></div>
    <div class="card"><h2>Qoʻshilgan savollar: ${draft.qs.length}</h2>${draft.qs.map((q,i)=>`<div class="qi"><b>${i+1}. ${esc(q.q)}</b> <button class="btn danger sm" onclick="A.delQ(${i})">Oʻchirish</button><br><small>Toʻgʻri javob: ${esc(q.o[q.a])}</small></div>`).join("")}
    <button class="btn" onclick="A.save()">Testni saqlash</button><button class="btn ghost" onclick="A.go('home')">Bekor qilish</button></div>`;
  if(V==="res"){const t=test(R);return`<div class="card"><h1>${esc(t.title)}: natijalar</h1>${resTable(DB.d.results.filter(r=>r.tid===t.id),true,false)}<button class="btn ghost" onclick="A.go('home')">Orqaga</button></div>`}
  const mine=DB.d.tests.filter(t=>t.owner===me.id);
  return`<div class="card"><div class="bar"><h1 style="margin:0">Mening testlarim</h1><button class="btn" style="margin:0" onclick="A.go('new')">Yangi test</button></div>
  ${mine.length?`<div class="scroll"><table><tr><th>Test</th><th>Savollar</th><th>Urinishlar</th><th></th></tr>`+mine.map(t=>`<tr><td>${esc(t.title)}</td><td>${t.qs.length}</td><td>${DB.d.results.filter(r=>r.tid===t.id).length}</td><td><button class="btn sm" onclick="A.go('res','${t.id}')">Natijalar</button> <button class="btn danger sm" onclick="A.delTest('${t.id}')">Oʻchirish</button></td></tr>`).join("")+"</table></div>":"<p>Siz hali test yaratmagansiz.</p>"}</div>`}

function admView(){const u=DB.d.users;
  return`<div class="card"><h1>Foydalanuvchilar (${u.length})</h1><div class="scroll"><table><tr><th>Ism</th><th>Login</th><th>Rol</th><th></th></tr>`+
  u.map(x=>`<tr><td>${esc(x.name)}</td><td>${esc(x.login)}</td><td>${ROLE[x.role]}</td><td><button class="btn sm" onclick="A.resetPw('${x.id}')">Parolni oʻzgartirish</button> ${x.id===me.id?"":`<button class="btn danger sm" onclick="A.delUser('${x.id}')">Oʻchirish</button>`}</td></tr>`).join("")+"</table></div></div>"+
  `<div class="card"><h2>Yangi foydalanuvchi qoʻshish</h2><div class="row"><div><label for="u_n">Ism familiya</label><input id="u_n"></div><div><label for="u_l">Login</label><input id="u_l"></div><div><label for="u_p">Parol</label><input id="u_p" type="text"></div><div><label for="u_r">Rol</label><select id="u_r"><option value="student">Talaba</option><option value="teacher">Oʻqituvchi</option><option value="admin">Administrator</option></select></div></div><p id="err" class="err"></p><button class="btn" onclick="A.addUser()">Qoʻshish</button></div>
  <div class="card"><h2>Barcha natijalar</h2>${resTable(DB.d.results,true,true)}</div>`}

function profView(){return`<div class="card narrow"><h1>Profil</h1><p>${esc(me.name)} · ${ROLE[me.role]} · login: ${esc(me.login)}</p><h2>Parolni oʻzgartirish</h2>
  <label for="p0">Joriy parol</label><input id="p0" type="password"><label for="p1">Yangi parol</label><input id="p1" type="password"><label for="p2">Yangi parolni takrorlang</label><input id="p2" type="password">
  <p id="err" class="err"></p><button class="btn" onclick="A.chpw()">Parolni saqlash</button><button class="btn ghost" onclick="A.go('home')">Orqaga</button></div>`}
function draw(){
  const dk=document.documentElement.dataset.theme==="dark";
  $("#top").innerHTML=`<header class="top"><div><div class="brand"><span class="mark"></span><b>Test va imtihon<br>virtual markazi</b></div><div class="who">${me?`<span>${esc(me.name)}<small>${ROLE[me.role]}</small></span><button class="btn ghost sm" onclick="A.go('profile')">Profil</button>`:""}<button class="btn ghost sm" onclick="A.theme()">${dk?"☀ Kunduzgi":"☾ Tungi"}</button>${me?`<button class="btn ghost sm" onclick="A.out()">Chiqish</button>`:""}</div></div></header>`;
  const f=(h,t)=>`<div class="stat"><b style="font-size:20px">${h}</b><span>${t}</span></div>`;
  const hero=`<section class="hero"><div><h1>ImtihonOnline “Virtual markaz” interaktiv test portaliga xush kelibsiz!</h1><p>DTM formatidagi testlar, avtomatik baholash va fanlar boʻyicha batafsil tahlil.</p></div></section><div class="stats">${f("DTM formati","Majburiy va ixtisoslik fanlari, ball bilan baholash")}${f("Tezkor natija","Test tugashi bilan xatolar tahlili")}${f("Reyting","Eng yaxshi natijalar jadvali")}${f("Tungi rejim","Koʻzga qulay qorongʻi mavzu")}</div>`;
  app.innerHTML=!me?hero+authView():V==="profile"?profView():me.role==="student"?stuView():me.role==="teacher"?teaView():admView();
  if(V!=="take")window.scrollTo(0,0)}
draw();
