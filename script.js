const $ = (id) => document.getElementById(id);
const pages = [...document.querySelectorAll('.page')];
const navLinks = [...document.querySelectorAll('.nav-link')];
const pageNames = {dashboard:'الرئيسية',timer:'الكرونو والمؤقت',tasks:'المهام والواجبات',notes:'ملاحظاتي'};
function showPage(name){
  pages.forEach(p=>p.classList.toggle('active',p.id===name));
  navLinks.forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  $('pageTitle').textContent=pageNames[name]||'Edu Maroc';
  $('sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
navLinks.forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.querySelectorAll('[data-go]').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.go)));
$('menuBtn').addEventListener('click',()=>$('sidebar').classList.toggle('open'));
const dashSearch=$('dashboardSearch'); if(dashSearch) dashSearch.addEventListener('keydown',e=>{if(e.key==='Enter'){const q=dashSearch.value.trim();showPage('tasks');toast(q?'يمكنك تنظيم مراجعة '+q+' ضمن المهام':'افتح المهام لتنظيم مراجعتك')}});

// Theme preference: every visible area follows the selected theme.
const themeToggle=$('themeToggle');
function applyTheme(mode){
  const dark=mode==='dark';
  document.body.classList.toggle('dark-mode',dark);
  document.documentElement.dataset.theme=dark?'dark':'light';
  themeToggle.innerHTML=dark?'☀️ <span>وضع النهار</span>':'🌙 <span>وضع الليل</span>';
  themeToggle.setAttribute('aria-label',dark?'تفعيل وضع النهار':'تفعيل وضع الليل');
  themeToggle.title=dark?'تفعيل وضع النهار':'تفعيل وضع الليل';
  const meta=document.querySelector('meta[name="theme-color"]');if(meta)meta.content=dark?'#07151c':'#f3f6f8';
}
let savedTheme=localStorage.getItem('eduMarocTheme')||'dark';
applyTheme(savedTheme);
themeToggle.addEventListener('click',()=>{savedTheme=document.body.classList.contains('dark-mode')?'light':'dark';localStorage.setItem('eduMarocTheme',savedTheme);applyTheme(savedTheme)});

function updateClock(){
 const now=new Date();
 $('todayDate').textContent=now.toLocaleDateString('ar-MA',{day:'numeric',month:'short',year:'numeric'});
 $('liveClock').textContent=now.toLocaleTimeString('en-GB');
}
updateClock(); setInterval(updateClock,1000);

const tips=['قسم الدرس إلى أجزاء صغيرة، وراجع كل جزء قبل الانتقال إلى التالي.','حاول تشرح الدرس بصوتك وكأنك أستاذ، فهذا يساعدك على الفهم.','خصص وقتاً لحل التمارين، فالتطبيق يثبت المعلومات.','ابدأ بالمهمة الأصعب عندما يكون تركيزك في أفضل حالاته.','خذ استراحة قصيرة بعد كل حصة تركيز.'];
$('dailyTip').textContent=tips[new Date().getDate()%tips.length];
function toast(msg){const t=$('toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2400)}

// Stopwatch
let swSeconds=0, swRunning=false, swInterval=null, swTodaySaved=0;
function fmtTime(n){const h=Math.floor(n/3600),m=Math.floor(n%3600/60),s=n%60;return [h,m,s].map(v=>String(v).padStart(2,'0')).join(':')}
function updateSW(){ $('stopwatchDisplay').textContent=fmtTime(swSeconds); $('studyTotal').textContent=String(Math.floor(swTodaySaved/60)).padStart(2,'0')+':'+String(swTodaySaved%60).padStart(2,'0');}
$('startStopwatch').addEventListener('click',()=>{
 if(!swRunning){swRunning=true;$('startStopwatch').textContent='إيقاف مؤقت';$('stopwatchStatus').textContent='يتم احتساب الوقت...';swInterval=setInterval(()=>{swSeconds++;if(swSeconds%60===0){swTodaySaved++;updateSW()}updateSW()},1000)}
 else{swRunning=false;clearInterval(swInterval);$('startStopwatch').textContent='استئناف';$('stopwatchStatus').textContent='متوقف مؤقتاً';}
});
$('resetStopwatch').addEventListener('click',()=>{swRunning=false;clearInterval(swInterval);swSeconds=0;$('startStopwatch').textContent='ابدأ';$('stopwatchStatus').textContent='تمت إعادة الكرونو';updateSW()});

// Countdown
let countdownDuration=25*60, remaining=countdownDuration, cdInterval=null, cdRunning=false;
function updateCD(){$('countdownDisplay').textContent=String(Math.floor(remaining/60)).padStart(2,'0')+':'+String(remaining%60).padStart(2,'0')}
document.querySelectorAll('.mode-btn').forEach(btn=>btn.addEventListener('click',()=>{
 clearInterval(cdInterval);cdRunning=false;countdownDuration=Number(btn.dataset.min)*60;remaining=countdownDuration;
 document.querySelectorAll('.mode-btn').forEach(b=>b.classList.toggle('active',b===btn));
 $('timerModeLabel').textContent=btn.dataset.min==='25'?'وقت التركيز':'وقت الراحة';$('startCountdown').textContent='ابدأ';$('countdownStatus').textContent='جاهز للبداية';updateCD();
}));
$('startCountdown').addEventListener('click',()=>{
 if(!cdRunning){cdRunning=true;$('startCountdown').textContent='إيقاف مؤقت';$('countdownStatus').textContent='المؤقت يعمل';cdInterval=setInterval(()=>{
   remaining--;updateCD();
   if(remaining<=0){clearInterval(cdInterval);cdRunning=false;$('startCountdown').textContent='ابدأ من جديد';$('countdownStatus').textContent='انتهى الوقت! أحسنت 🎉';toast('انتهى الوقت! خذ استراحة قصيرة.');}
 },1000)}
 else{clearInterval(cdInterval);cdRunning=false;$('startCountdown').textContent='استئناف';$('countdownStatus').textContent='متوقف مؤقتاً'}
});
$('resetCountdown').addEventListener('click',()=>{clearInterval(cdInterval);cdRunning=false;remaining=countdownDuration;updateCD();$('startCountdown').textContent='ابدأ';$('countdownStatus').textContent='تمت إعادة المؤقت'});
updateSW();updateCD();

// Tasks stored on this browser
let tasks=[];
try{tasks=JSON.parse(localStorage.getItem('eduMarocTasks')||'[]')}catch(e){tasks=[]}
function saveTasks(){localStorage.setItem('eduMarocTasks',JSON.stringify(tasks));renderTasks()}
function renderTasks(){
 const list=$('taskList'),preview=$('todayTasks');
 $('taskTotal').textContent=tasks.filter(t=>t.done).length;
 $('taskCountLabel').textContent=tasks.length+' مهام';
 if(!tasks.length){list.innerHTML='<div class="empty-state">ما زال ما ضفتي حتى مهمة.</div>';preview.innerHTML='<div class="empty-state">ما كايناش مهام دابا. زِد أول مهمة ديالك!</div>';return}
 list.innerHTML='';preview.innerHTML='';
 tasks.forEach(task=>{
  const row=document.createElement('div');row.className='task-row'+(task.done?' done':'');
  const check=document.createElement('input');check.type='checkbox';check.checked=task.done;check.setAttribute('aria-label','إكمال المهمة');check.addEventListener('change',()=>{task.done=check.checked;saveTasks()});
  const info=document.createElement('div');info.className='task-info';const title=document.createElement('b');title.textContent=task.text;const sub=document.createElement('small');sub.textContent=task.subject;info.append(title,sub);
  const del=document.createElement('button');del.className='delete-task';del.textContent='حذف';del.addEventListener('click',()=>{tasks=tasks.filter(t=>t.id!==task.id);saveTasks()});
  row.append(check,info,del);list.append(row);
  if(!task.done){const p=document.createElement('div');p.className='task-row';p.style.padding='9px 11px';const txt=document.createElement('div');txt.className='task-info';const b=document.createElement('b');b.textContent=task.text;const sm=document.createElement('small');sm.textContent=task.subject;txt.append(b,sm);p.append(txt);preview.append(p)}
 });
 if(!preview.children.length)preview.innerHTML='<div class="empty-state">برافو! كملتي جميع المهام 🎉</div>';
}
$('taskForm').addEventListener('submit',e=>{e.preventDefault();const text=$('taskInput').value.trim();if(!text)return;tasks.unshift({id:Date.now(),text,subject:$('taskSubject').value,done:false});$('taskInput').value='';saveTasks();toast('تزادت المهمة بنجاح')});
renderTasks();

// Notes saved locally
$('notesArea').value=localStorage.getItem('eduMarocNotes')||'';
let noteSaveTimeout;
$('notesArea').addEventListener('input',()=>{clearTimeout(noteSaveTimeout);$('saveStatus').textContent='جاري الحفظ...';noteSaveTimeout=setTimeout(()=>{localStorage.setItem('eduMarocNotes',$('notesArea').value);$('saveStatus').textContent='تم الحفظ على هذا الجهاز ✓'},350)});
$('clearNotes').addEventListener('click',()=>{if(confirm('واش متأكد بغيتي تمسح جميع الملاحظات؟')){$('notesArea').value='';localStorage.removeItem('eduMarocNotes');$('saveStatus').textContent='تم مسح الملاحظات'}});
