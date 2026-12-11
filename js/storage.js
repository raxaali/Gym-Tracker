'use strict';
/* Data layer. Schema, keys, migration and backup format are unchanged from v2.0. */
const KEY='gym_tracker_v2',OLD='gt101',DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],SHORT=['SUN','MON','TUE','WED','THU','FRI','SAT'];
const CATALOG=[
['Seated chest press machine','Chest','🏋️','8–12',90],['Pec deck machine chest fly','Chest','🪽','10–15',60],['Incline chest press machine','Upper chest','🏋️','8–12',90],['Cable crossover','Chest','〰️','10–15',60],['Shoulder press machine','Shoulders','🏋️','8–12',90],['Machine lateral raise','Side delts','↗️','12–15',60],['Reverse pec deck','Rear delts','🪽','12–15',60],['Cable triceps pushdown','Triceps','💪','10–15',60],['Overhead cable triceps extension','Triceps','💪','10–15',60],['Lat pulldown machine','Lats','↘️','8–12',90],['Neutral grip lat pulldown','Lats','↘️','8–12',90],['Seated cable row','Back','🚣','10–12',90],['Biceps curl machine','Biceps','💪','10–15',60],['Preacher curl machine','Biceps','💪','10–15',60],['Cable Pallof press','Core','🛡️','10–12 / side',45],['Leg press machine','Quads','🦵','8–12',90],['Hack squat machine','Quads','🦵','8–12',90],['Leg extension machine','Quads','🦵','10–15',60],['Seated leg curl machine','Hamstrings','🦵','10–15',60],['Lying leg curl machine','Hamstrings','🦵','10–15',60],['Seated calf raise machine','Calves','🦶','12–15',60],
].map(([name,muscle,icon,reps,rest])=>({name,muscle,icon,reps,rest}));
const SEED=[
{name:'Push',focus:'Chest · Shoulders · Triceps',exercises:['Seated chest press machine','Pec deck machine chest fly','Shoulder press machine','Machine lateral raise','Cable triceps pushdown']},
{name:'Pull',focus:'Back · Rear delts · Biceps · Core',exercises:['Lat pulldown machine','Reverse pec deck','Biceps curl machine','Cable Pallof press']},
{name:'Legs A',focus:'Quads · Hamstrings · Glutes · Calves',exercises:['Leg press machine','Seated leg curl machine']},
{name:'Rest day',focus:'Recovery and mobility',exercises:[]},
{name:'Upper Body',focus:'Chest · Back · Shoulders · Arms',exercises:['Incline chest press machine','Neutral grip lat pulldown','Seated cable row','Machine lateral raise','Reverse pec deck','Preacher curl machine']},
{name:'Lower Body',focus:'Quads · Hamstrings · Glutes · Calves · Core',exercises:['Hack squat machine','Leg extension machine','Lying leg curl machine','Seated calf raise machine']},
{name:'Rest day',focus:'Recovery and mobility',exercises:[]}
];
const uid=()=>Math.random().toString(36).slice(2,10);
const todayFor=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const today=()=>todayFor(new Date());
const dayIndex=()=>new Date().getDay();
const fmtDate=(s,opts={month:'short',day:'numeric'})=>new Date(s+'T12:00:00').toLocaleDateString(undefined,opts);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const makeEx=name=>{const x=CATALOG.find(q=>q.name===name)||{name,muscle:'Custom',icon:'🏋️',reps:'10–12',rest:60};return{id:uid(),name:x.name,muscle:x.muscle,icon:x.icon,sets:3,reps:x.reps,rest:x.rest}};
const defaultState=()=>({version:2,profile:{name:'Ali',height:180,goal:'Recomposition',weight:71},plan:SEED.map((d,i)=>({id:'d'+i,day:i,name:d.name,focus:d.focus,exercises:d.exercises.map(makeEx)})),sessions:[],body:[{date:today(),weight:71}],theme:'dark',active:null,library:[],hiddenLibrary:[]});

function migrate(){let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch{}if(s&&s.version===2)return s;const n=defaultState();try{const old=JSON.parse(localStorage.getItem(OLD));if(old?.pr?.length){const p=old.pr.find(x=>x.id===old.cur)||old.pr[0];n.profile={name:p.n||'Ali',height:+p.h||180,goal:p.g||'Recomposition',weight:71};const oldDays=old.pl?.[p.id]||[];if(oldDays.length===7){const byName={};oldDays.forEach(d=>(d.x||[]).forEach(e=>(byName[e.n]??=[]).push(e)));n.plan=SEED.map((d,i)=>({id:'d'+i,day:i,name:d.name,focus:d.focus,exercises:d.exercises.map(name=>{const prev=(byName[name]||[]).shift();const c=makeEx(name);if(prev){c.id=prev.id;c.sets=3;c.reps=prev.r||c.reps;c.rest=prev.rs||c.rest}return c})}))}const logs=old.lg?.[p.id]||{};Object.entries(logs).forEach(([date,byEx])=>{const entries=[];Object.entries(byEx||{}).forEach(([eid,sets])=>{const ex=n.plan.flatMap(d=>d.exercises).find(e=>e.id===eid);if(ex&&sets?.some(x=>x.d)){const done=sets.filter(x=>x.d);entries.push({exerciseId:eid,name:ex.name,sets:done.map(x=>({weight:+x.w||0,reps:+x.r||0,done:true,type:'normal'}))})}});if(entries.length)n.sessions.push({id:uid(),date,name:'Imported workout',day:new Date(date+'T12:00:00').getDay(),duration:0,exercises:entries,imported:true})});n.body=(old.bd?.[p.id]||[]).filter(x=>x.w).map(x=>({date:x.d,weight:+x.w,waist:+x.c||null}));if(!n.body.length)n.body=[{date:today(),weight:+p.tw||71}];if(old.set?.th==='light')n.theme='light';}}
catch(e){}return n}

/* Fills any missing top-level fields so older/partial backups never break the UI. */
function normalise(d){d.sessions=Array.isArray(d.sessions)?d.sessions:[];d.body=Array.isArray(d.body)?d.body:[];d.theme=d.theme==='light'?'light':'dark';d.active=d.active||null;d.library=Array.isArray(d.library)?d.library:[];d.hiddenLibrary=Array.isArray(d.hiddenLibrary)?d.hiddenLibrary:[];if(d.active&&typeof d.active.notes!=='string')d.active.notes='';return d}

/* Exercises removed from the app. Each batch is stripped once from saved routines (workout history is never touched);
   all batches are also stripped from restored backups. */
const RETIRE_BATCHES=[
{key:'gym_tracker_cleanup_v1',names:['dumbbell exercise','hip thrust machine','reverse crunch','plank','chest-supported row machine']},
{key:'gym_tracker_cleanup_v2',names:['leg press calf raise']}];
const stripNames=(d,names)=>{d.plan.forEach(day=>{day.exercises=(day.exercises||[]).filter(e=>!names.includes(String(e.name).trim().toLowerCase()))});return d};
const retire=d=>stripNames(d,RETIRE_BATCHES.flatMap(b=>b.names));
let state=normalise(migrate());
try{let changed=false;RETIRE_BATCHES.forEach(b=>{if(!localStorage.getItem(b.key)){stripNames(state,b.names);localStorage.setItem(b.key,'1');changed=true}});if(changed)localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){notify('Storage is full. Export a backup and remove large photos/videos from the old app.')}}
function backup(){const blob=new Blob([JSON.stringify({app:'Gym Tracker',version:2,exported:new Date().toISOString(),data:state},null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),a=document.createElement('a');a.href=url;a.download=`gym-tracker-backup-${today()}.json`;a.click();URL.revokeObjectURL(url);notify('Backup downloaded')}
/* Same validation as v2.0 (version 2, plan, profile) plus normalise(). Returns true if restored. */
function restoreFrom(text){const o=JSON.parse(text),d=o.data||o;if(d.version!==2||!d.plan||!d.profile)throw 0;return d}
