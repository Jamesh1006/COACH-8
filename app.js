const state = {
  tab: "home",
  workoutView: "today",
  selectedExercise: "Bench Press",
  date: "24 May 2024",
  bodyPart: "Chest",
  weight: 60,
  reps: 8,
  sets: 4,
  rir: 2,
  target: "6 - 10 reps",
  notes: "",
  exercises: [
    {name:"Bench Press",meta:"4 sets • 60kg • 6-10 reps",done:true,icon:"🏋️"},
    {name:"Incline Dumbbell Press",meta:"3 sets • 22.5kg • 8-12 reps",done:true,icon:"💪"},
    {name:"Lat Pulldown",meta:"4 sets • 70kg • 8-12 reps",done:true,icon:"🪢"},
    {name:"Seated Row",meta:"3 sets • 60kg • 8-12 reps",done:false,icon:"🚣"},
    {name:"Overhead Press",meta:"3 sets • 40kg • 6-10 reps",done:false,icon:"🏋️"}
  ],
  history: [
    {date:"24 May 2024",name:"Upper Body",detail:"5 exercises • 18 sets"},
    {date:"22 May 2024",name:"Lower Body",detail:"6 exercises • 22 sets"},
    {date:"20 May 2024",name:"Push",detail:"5 exercises • 17 sets"}
  ],
  prs: [
    ["Bench Press","80 kg x 8 reps","22 May 2024","+20%"],
    ["Back Squat","120 kg x 6 reps","18 May 2024","+25%"],
    ["Deadlift","150 kg x 5 reps","15 May 2024","+30%"],
    ["Overhead Press","60 kg x 6 reps","20 May 2024","+15%"],
    ["Incline Dumbbell Press","28 kg x 10 reps","21 May 2024","+18%"],
    ["Lat Pulldown","80 kg x 10 reps","19 May 2024","+22%"],
    ["Barbell Row","100 kg x 8 reps","17 May 2024","+28%"],
    ["Romanian Deadlift","100 kg x 8 reps","16 May 2024","+24%"]
  ]
};

const app = document.getElementById("app");
const toast = document.getElementById("toast");

function esc(v){return String(v).replace(/[&<>"']/g,m=>({"&":"&amp;","<":"&lt;",">":"&gt;","\"":"&quot;","'":"&#039;"}[m]));}
function save(){localStorage.setItem("overloadCoachState",JSON.stringify(state));}
function load(){try{Object.assign(state,JSON.parse(localStorage.getItem("overloadCoachState")||"{}"));}catch(e){}}
function notify(msg){toast.textContent=msg;toast.classList.add("show");setTimeout(()=>toast.classList.remove("show"),1800);}
function rankColor(name){return ({COPPER:"#b66a2f",BRONZE:"#d37b2d",IRON:"#9aa4ad",SILVER:"#c8d0d6",GOLD:"#ffd21d",PLATINUM:"#1bd5df",DIAMOND:"#a64bff"})[name]||"#fff"}

function shell(title,sub,content){
 return `<section class="screen active"><div class="page-title">${title}</div>${sub?`<div class="page-sub">${sub}</div>`:""}${content}</section>`;
}
function home(){
 return shell("OVERALL RANK", "Your training progress at a glance", `
 <div class="grid">
  <div class="col-7">
   <div class="card hero-card">
    <div class="rank-row"><div class="rank-shield">◆</div><div><div class="eyebrow">OVERALL RANK</div><div class="rank-name">GOLD II</div><div class="small muted">2,450 / 3,000 XP to Platinum I</div></div></div>
    <div style="margin:12px 0 16px" class="progress"><i style="width:82%"></i></div>

    <div class="section-title">MUSCLE GROUP RANKINGS</div>
    <div class="muscle-map-wrap">
      <div class="muscle-view">
        <div class="anatomy-label front-label">FRONT</div>
        <div class="muscle-body front">
          <div class="muscle head"></div><div class="muscle neck"></div>
          <div class="muscle chest left" data-muscle="Upper Chest"></div><div class="muscle chest right" data-muscle="Upper Chest"></div>
          <div class="muscle pec lower left" data-muscle="Lower Chest"></div><div class="muscle pec lower right" data-muscle="Lower Chest"></div>
          <div class="muscle delt left" data-muscle="Front Delts"></div><div class="muscle delt right" data-muscle="Front Delts"></div>
          <div class="muscle bicep left" data-muscle="Biceps"></div><div class="muscle bicep right" data-muscle="Biceps"></div>
          <div class="muscle forearm left" data-muscle="Forearms"></div><div class="muscle forearm right" data-muscle="Forearms"></div>
          <div class="muscle ab upper" data-muscle="Abs"></div><div class="muscle ab mid" data-muscle="Abs"></div><div class="muscle ab lower" data-muscle="Abs"></div>
          <div class="muscle oblique left" data-muscle="Obliques"></div><div class="muscle oblique right" data-muscle="Obliques"></div>
          <div class="muscle quad left" data-muscle="Quads"></div><div class="muscle quad right" data-muscle="Quads"></div>
          <div class="muscle inner-thigh left" data-muscle="Adductors"></div><div class="muscle inner-thigh right" data-muscle="Adductors"></div>
          <div class="muscle calf left" data-muscle="Calves"></div><div class="muscle calf right" data-muscle="Calves"></div>
          <div class="body-core"></div><div class="leg-left"></div><div class="leg-right"></div>
        </div>
      </div>
      <div class="muscle-view">
        <div class="anatomy-label back-label">BACK</div>
        <div class="muscle-body back">
          <div class="muscle head"></div><div class="muscle neck"></div>
          <div class="muscle trap left" data-muscle="Traps"></div><div class="muscle trap right" data-muscle="Traps"></div>
          <div class="muscle rear-delt left" data-muscle="Rear Delts"></div><div class="muscle rear-delt right" data-muscle="Rear Delts"></div>
          <div class="muscle lat left" data-muscle="Lats"></div><div class="muscle lat right" data-muscle="Lats"></div>
          <div class="muscle tricep left" data-muscle="Triceps"></div><div class="muscle tricep right" data-muscle="Triceps"></div>
          <div class="muscle lower-back" data-muscle="Lower Back"></div>
          <div class="muscle glute left" data-muscle="Glutes"></div><div class="muscle glute right" data-muscle="Glutes"></div>
          <div class="muscle ham left" data-muscle="Hamstrings"></div><div class="muscle ham right" data-muscle="Hamstrings"></div>
          <div class="muscle calf left" data-muscle="Calves"></div><div class="muscle calf right" data-muscle="Calves"></div>
        </div>
      </div>
    </div>
    <div class="small muted anatomy-hint">Tap any highlighted muscle group for its rank and recent progress.</div>

    <div class="rank-list" style="margin-top:10px">
      ${rankItem("Chest","GOLD I",75,"#ffd21d")}
      ${rankItem("Back","SILVER I",48,"#c7d0d8")}
      ${rankItem("Shoulders","BRONZE II",62,"#d57931")}
      ${rankItem("Arms","GOLD I",71,"#ffd21d")}
      ${rankItem("Legs","PLATINUM I",35,"#1bd5df")}
      ${rankItem("Core","IRON II",40,"#9aa4ad")}
    </div>
    <button class="secondary" style="margin-top:10px" onclick="notify('Detailed muscle progress opened')">View All Muscle Details ›</button>
   </div>
  </div>
  <div class="col-5">
   <div class="card">
    <div class="section-title">TODAY</div>
    <div class="big">Upper Body</div><div class="small muted">5 exercises • 18 sets</div>
    <div style="margin:14px 0" class="progress"><i style="width:60%"></i></div>
    <button class="primary" onclick="setTab('workouts')">Continue Workout</button>
   </div>
   <div class="card" style="margin-top:12px">
    <div class="section-title">NEXT WORKOUT RECOMMENDATION</div>
    <div class="recommend"><div class="thumb">🏋️</div><div><b style="font-size:12px">Bench Press</b><div class="small muted">Target: 62.5 kg x 6-10 reps</div></div><div class="arrow">↑ +2.5 kg</div></div>
   </div>
  </div>
 </div>`);
}
function rankItem(name,rank,pct,color){
 return `<div class="rank-item" onclick="notify('${name}: ${rank} • ${pct}%')"><div class="rname">${name}</div><div class="rpct">${rank} &nbsp; ${pct}%</div><div class="bar"><i style="width:${pct}%;background:${color}"></i></div></div>`;
}
function workouts(){
 let content = state.workoutView==="today" ? `
 <div class="card">
  <div class="tabs">${["today","history","calendar"].map(x=>`<button class="${state.workoutView===x?"active":""}" onclick="state.workoutView='${x}';render()">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div>
  <div class="section-title">TODAY • 24 MAY 2024</div>
  <div class="card tight" style="margin-bottom:10px"><b>Upper Body</b><div class="small muted">5 exercises</div>
   <div class="exercise-list" style="margin-top:8px">${state.exercises.map((e,i)=>`<div class="exercise" onclick="openLog(${i})"><div class="thumb">${e.icon}</div><div class="ex-main"><div class="ex-name">${e.name}</div><div class="ex-meta">${e.meta}</div></div><div class="check ${e.done?"done":""}">${e.done?"✓":""}</div></div>`).join("")}</div>
  </div>
  <button class="primary" onclick="addExercise()">＋ Add Exercise</button>
 </div>
 <div class="card" style="margin-top:12px"><div class="section-title">NEXT WORKOUT RECOMMENDATION</div><div class="recommend"><div class="thumb">🏋️</div><div><b>Bench Press</b><div class="small muted">Target: 62.5 kg x 6-10 reps</div></div><div class="arrow">↑ +2.5 kg</div></div></div>
 ` : state.workoutView==="history" ? `
 <div class="card"><div class="tabs">${["today","history","calendar"].map(x=>`<button class="${state.workoutView===x?"active":""}" onclick="state.workoutView='${x}';render()">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div>
 ${state.history.map(h=>`<div class="list-row"><div class="thumb">✓</div><div class="grow"><b style="font-size:12px">${h.name}</b><div class="small muted">${h.date} • ${h.detail}</div></div><span class="chev">›</span></div>`).join("")}</div>`
 : `
 <div class="card"><div class="tabs">${["today","history","calendar"].map(x=>`<button class="${state.workoutView===x?"active":""}" onclick="state.workoutView='${x}';render()">${x[0].toUpperCase()+x.slice(1)}</button>`).join("")}</div>
 <div style="display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center">${["M","T","W","T","F","S","S"].map(d=>`<div class="small muted">${d}</div>`).join("")}${Array.from({length:35},(_,i)=>`<button class="secondary" style="padding:8px 2px;border-color:${[8,10,15,17,22,24,29].includes(i)?"#087cff":"#203746"};background:${[8,10,15,17,22,24,29].includes(i)?"#0b2c52":"#071622"}" onclick="notify('May ${i+1}: ${[8,10,15,17,22,24,29].includes(i)?'Workout completed':'Rest / no workout'}')">${i+1}</button>`).join("")}</div></div>`;
 return shell("WORKOUTS","Train, log, and review your sessions",content);
}
function logView(index=0){
 const e=state.exercises[index]||state.exercises[0]; state.selectedExercise=e.name;
 return shell("LOG EXERCISE", "Record the set and get your next-time recommendation", `
 <div class="grid">
  <div class="col-7"><div class="card">
   <div class="exercise" style="margin-bottom:12px"><div class="thumb">${e.icon}</div><div class="ex-main"><div class="ex-name">${e.name}</div><div class="ex-meta">Chest • Compound</div></div><button class="icon-btn" onclick="setTab('workouts')">×</button></div>
   <div class="form">
    ${field("Date","date","24 May 2024")}
    ${field("Weight","number",state.weight,"kg","weight")}
    ${field("Reps","number",state.reps,"","reps")}
    ${field("Sets","number",state.sets,"","sets")}
    ${field("RIR (Reps In Reserve)","number",state.rir,"","rir")}
    <div class="field"><label>Target Range</label><select id="target"><option>6 - 10 reps</option><option>8 - 12 reps</option><option>10 - 15 reps</option></select></div>
    <div class="field"><label>Notes (optional)</label><textarea id="notes" placeholder="How did it feel?">${esc(state.notes)}</textarea></div>
    <button class="primary" onclick="saveSet()">Save Set</button>
    <button class="secondary" onclick="saveSet(true)">Save & Add Another Set</button>
   </div>
  </div></div>
  <div class="col-5"><div class="card">
   <div class="section-title">NEXT TIME</div><div class="big">62.5 kg x 6-10 reps</div><div class="green small">Increase weight <b style="float:right">↑ +2.5 kg</b></div>
   <div class="progress" style="margin-top:12px"><i style="width:72%"></i></div>
   <div class="small muted" style="margin-top:8px">Based on your last completed sets and target range.</div>
  </div></div>
 </div>`);
}
function field(label,type,value,suffix,id){
 return `<div class="field"><label>${label}</label><div style="position:relative"><input id="${id||label}" type="${type}" value="${esc(value)}">${suffix?`<span style="position:absolute;right:10px;top:9px;color:#80909b;font-size:11px">${suffix}</span>`:""}</div></div>`;
}
function programs(){
 const programs=[
  ["Push / Pull / Legs","6 days per week","ACTIVE",["P • Push • Mon","P • Pull • Tue","L • Legs • Wed","P • Push • Thu","P • Pull • Fri","L • Legs • Sat","Rest • Sun"]],
  ["Upper / Lower","4 days per week","Activate",["Upper • Mon","Lower • Tue","Rest • Wed","Upper • Thu","Lower • Fri"]],
  ["Full Body 3x","3 days per week","Activate",["Full Body • Mon","Rest • Tue","Full Body • Wed","Rest • Thu","Full Body • Fri"]]
 ];
 return shell("PROGRAMS","Build your training week",`<div class="tabs"><button class="active">My Programs</button><button onclick="notify('Template library opened')">Templates</button></div>${programs.map((p,i)=>`<div class="program"><div class="program-head"><h3>${p[0]}</h3><span class="badge">${p[2]}</span></div><p>${p[1]}</p><div class="schedule">${p[3].map(x=>`<div class="day"><b>${x[0]}</b><span>${x.slice(4)}</span></div>`).join("")}</div><button class="${i===0?"secondary":"primary"}" style="margin-top:10px" onclick="notify('${i===0?"Program viewed":"Program activated"}')">${i===0?"View Program":p[2]}</button></div>`).join("")}`);
}
function prs(){
 return shell("PERSONAL RECORDS","Your best performance improvements",`<div class="tabs"><button class="active">All Exercises</button><button onclick="notify('Body part filter selected')">By Body Part</button></div><div class="card">${state.prs.map(p=>`<div class="list-row"><div class="thumb">${p[0].includes("Press")?"🏋️":"💪"}</div><div class="grow"><b style="font-size:12px">${p[0]}</b><div class="small muted">${p[1]}</div><div class="small muted">${p[2]}</div></div><div class="green" style="text-align:right"><b>${p[3]}</b><div class="small muted">from start</div></div></div>`).join("")}</div>`);
}

function advisor(){
 const records = [
  {name:"Bench Press",muscle:"Chest",weight:60,reps:8,low:6,high:10,rir:2,sets:4,tempo:"Controlled",pain:"None",quality:"Strong",trend:"+2.5 kg"},
  {name:"Incline Dumbbell Press",muscle:"Upper Chest",weight:22.5,reps:10,low:8,high:12,rir:2,sets:3,tempo:"Controlled",pain:"None",quality:"Strong",trend:"+2 kg"},
  {name:"Lat Pulldown",muscle:"Lats",weight:70,reps:12,low:8,high:12,rir:1,sets:4,tempo:"Controlled",pain:"None",quality:"Strong",trend:"Add weight"},
  {name:"Seated Row",muscle:"Back",weight:60,reps:8,low:8,high:12,rir:3,sets:3,tempo:"Controlled",pain:"None",quality:"Good",trend:"Add reps"},
  {name:"Overhead Press",muscle:"Shoulders",weight:40,reps:6,low:6,high:10,rir:1,sets:3,tempo:"Fast",pain:"None",quality:"Good",trend:"Hold"}
 ];
 const recommendation = r => {
   if(r.pain !== "None") return {type:"STICK",cls:"hold",reason:"Pain or discomfort detected — keep the load unchanged and review technique/recovery."};
   if(r.quality==="Poor" || r.tempo==="Fast") return {type:"STICK",cls:"hold",reason:"Rep quality is not consistent enough for an overload increase."};
   if(r.reps >= r.high && r.rir <= 2) return {type:"ADD WEIGHT",cls:"up",reason:`You hit the top of the ${r.low}-${r.high} rep range with about ${r.rir} RIR. Increase load slightly and return to the lower end.`};
   if(r.reps < r.high && r.rir >= 2) return {type:"ADD REPS",cls:"reps",reason:`Stay at ${r.weight} kg and add reps next time while keeping ${r.rir}+ RIR.`};
   if(r.reps >= r.low && r.rir <= 1) return {type:"STICK",cls:"hold",reason:"You're inside the target range but very close to failure. Repeat the load until reps become cleaner."};
   return {type:"STICK",cls:"hold",reason:"Keep the load and aim for a small rep-quality improvement before changing variables."};
 };
 return shell("PROGRESSIVE OVERLOAD","Your decision engine for every exercise",`
 <div class="advisor-hero card">
   <div><div class="eyebrow">AUTOMATIC COACHING RULE</div><div class="big">Earn the increase. Don't chase it.</div>
   <div class="small muted" style="max-width:720px;margin-top:6px">The advisor weighs load, reps, rep range, RIR, set quality, tempo, pain, recovery and recent trends before recommending whether to add weight, add reps, or stick.</div></div>
   <div class="advisor-legend"><span class="decision up">↑ ADD WEIGHT</span><span class="decision reps">＋ ADD REPS</span><span class="decision hold">● STICK</span></div>
 </div>

 <div class="card" style="margin-top:12px">
  <div class="section-title">HOW THE DECISION WORKS</div>
  <div class="factor-grid">
   <div><b>1. Rep range</b><span>Reach the top of the target range first.</span></div>
   <div><b>2. RIR</b><span>Keep most working sets around 1–3 RIR.</span></div>
   <div><b>3. Rep quality</b><span>No load increase if form or tempo breaks down.</span></div>
   <div><b>4. Recovery</b><span>Sleep, soreness and fatigue can override progression.</span></div>
   <div><b>5. Pain</b><span>Discomfort is a stop signal, not a progression signal.</span></div>
   <div><b>6. Trend</b><span>Use several sessions, not one unusually good day.</span></div>
  </div>
 </div>

 <div class="card" style="margin-top:12px">
  <div class="section-title">EXERCISE-BY-EXERCISE ADVICE</div>
  <div class="advisor-list">
   ${records.map((r,i)=>{const d=recommendation(r);return `
    <div class="advisor-row">
      <div class="advisor-ex"><div class="thumb">${r.name.includes("Pulldown")?"🪢":r.name.includes("Row")?"🚣":"🏋️"}</div><div><b>${r.name}</b><div class="small muted">${r.muscle} • ${r.sets} sets</div></div></div>
      <div class="advisor-metrics">
       <span><b>${r.weight} kg</b><small>load</small></span>
       <span><b>${r.reps}</b><small>reps</small></span>
       <span><b>${r.low}-${r.high}</b><small>range</small></span>
       <span><b>${r.rir}</b><small>RIR</small></span>
       <span><b>${r.tempo}</b><small>tempo</small></span>
       <span><b>${r.pain}</b><small>pain</small></span>
      </div>
      <div class="advisor-action"><span class="decision ${d.cls}">${d.type}</span><div>${d.reason}</div><button class="secondary mini-btn" onclick="openLog(${i%state.exercises.length})">Log / adjust</button></div>
    </div>`}).join("")}
  </div>
 </div>

 <div class="card" style="margin-top:12px">
  <div class="section-title">SESSION FACTORS</div>
  <div class="form advisor-form">
   ${field("Sleep quality (1-5)","number",4,"","sleep")}
   ${field("Muscle soreness (1-5)","number",2,"","soreness")}
   ${field("Energy / readiness (1-5)","number",4,"","energy")}
   <div class="field"><label>Technique quality</label><select id="technique"><option>Excellent</option><option selected>Good</option><option>Needs work</option></select></div>
   <button class="primary" onclick="calculateSessionAdvice()">Update today's recommendation</button>
  </div>
  <div id="sessionAdvice" class="session-advice">Enter today's readiness factors to adjust the recommendation.</div>
 </div>`);
}
function calculateSessionAdvice(){
 const sleep=Number(document.getElementById("sleep").value)||3, soreness=Number(document.getElementById("soreness").value)||2, energy=Number(document.getElementById("energy").value)||3;
 const technique=document.getElementById("technique").value;
 let msg="Proceed normally: your readiness supports planned progression.";
 if(sleep<=2 || energy<=2 || soreness>=4) msg="Recovery looks limited today. Stick with the current load, leave 2–3 RIR, and avoid adding weight.";
 else if(technique==="Needs work") msg="Technique is the limiter. Keep the load stable and prioritize controlled reps before progressing.";
 else if(sleep>=4 && energy>=4 && soreness<=2) msg="Strong readiness. If your reps also reach the top of the range at the planned RIR, the advisor can justify a small load increase.";
 document.getElementById("sessionAdvice").textContent=msg;
}

function more(){
 return shell("YOUR PROFILE","Account, analytics, backup, and settings",`<div class="card hero-card"><div class="rank-row"><div class="rank-shield">◆</div><div><div class="rank-name" style="font-size:18px;color:#ffd21d">LEVEL 28</div><div class="small muted">2,450 / 3,000 XP</div></div></div><div class="progress" style="margin-top:12px"><i style="width:82%"></i></div><div class="section-title" style="margin-top:16px">RANK PROGRESS</div><div style="display:flex;justify-content:space-between;align-items:end;gap:5px;margin-top:10px">${["Copper","Bronze","Iron","Silver","Gold","Platinum","Diamond"].map((r,i)=>`<div style="text-align:center;flex:1"><div style="height:${16+i*4}px;width:${16+i*4}px;margin:auto;border-radius:50%;background:${rankColor(r.toUpperCase())};box-shadow:0 0 0 2px #0b1a25"></div><div class="small muted" style="margin-top:4px">${r}</div></div>`).join("")}</div></div>
 <div class="card" style="margin-top:12px"><div class="profile-menu">
 ${menuRow("♧","Body Part Details","View detailed progress")}
 ${menuRow("▥","Analytics & Progress","Charts and insights")}
 ${menuRow("⇧","Export Backup","Save your data","exportData()")}
 ${menuRow("⇩","Import Backup","Restore your data","importData()")}
 ${menuRow("⚙","Settings","Preferences","notify('Settings opened')")}
 ${menuRow("?","Help & Support","Get help","notify('Help & support opened')")}
 ${menuRow("ⓘ","About Overload Coach","v2.1.0","notify('Overload Coach v2.1.0')")}
 </div></div>`);
}
function menuRow(icon,title,sub,action="notify('Opened')"){return `<div class="menu-row" onclick="${action}"><div class="mi">${icon}</div><div class="grow"><b>${title}</b><br><span>${sub}</span></div><div class="chev">›</div></div>`}

function render(){
 let view = state.tab==="home"?home():state.tab==="workouts"?workouts():state.tab==="programs"?programs():state.tab==="prs"?prs():state.tab==="advisor"?advisor():more();
 app.innerHTML=view;
 document.querySelectorAll("#bottomNav button").forEach(b=>b.classList.toggle("active",b.dataset.tab===state.tab));
 save();
}
function setTab(t){state.tab=t;state.workoutView=t==="workouts"?"today":state.workoutView;render();}
function openLog(i){state.tab="log";app.innerHTML=logView(i);document.querySelectorAll("#bottomNav button").forEach(b=>b.classList.remove("active"))}
function addExercise(){const name=prompt("Exercise name");if(!name)return;state.exercises.push({name,meta:"3 sets • 20kg • 8-12 reps",done:false,icon:"🏋️"});notify(name+" added");render();}
function saveSet(again=false){
 state.weight=Number(document.getElementById("weight").value)||60;
 state.reps=Number(document.getElementById("reps").value)||8;
 state.sets=Number(document.getElementById("sets").value)||4;
 state.rir=Number(document.getElementById("rir").value)||2;
 state.target=document.getElementById("target").value;
 state.notes=document.getElementById("notes").value;
 const idx=state.exercises.findIndex(x=>x.name===state.selectedExercise);
 if(idx>=0){state.exercises[idx].done=true;state.exercises[idx].meta=`${state.sets} sets • ${state.weight}kg • ${state.target}`;}
 save();notify(again?"Set saved — ready for another set":"Workout set saved");if(!again)setTab("workouts");
}
function exportData(){
 const blob=new Blob([JSON.stringify(state,null,2)],{type:"application/json"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="overload-coach-backup.json";a.click();URL.revokeObjectURL(a.href);notify("Backup exported");
}
function importData(){const input=document.createElement("input");input.type="file";input.accept=".json";input.onchange=()=>{const f=input.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{try{Object.assign(state,JSON.parse(r.result));save();render();notify("Backup imported")}catch(e){notify("Invalid backup file")}};r.readAsText(f)};input.click();}
document.querySelectorAll("#bottomNav button").forEach(b=>b.addEventListener("click",()=>setTab(b.dataset.tab)));
document.getElementById("notifyBtn").addEventListener("click",()=>notify("No new notifications"));
load();render();
