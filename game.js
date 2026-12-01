(function(){
'use strict';
var $=function(id){return document.getElementById(id)};
var AR=new Intl.NumberFormat('ar-EG');
function fmt(n){n=Math.floor(n);if(n>=1e9)return trim(n/1e9)+' مليار';if(n>=1e6)return trim(n/1e6)+' مليون';if(n>=1e5)return trim(n/1e3)+' ألف';return AR.format(n)}
function trim(x){return AR.format(Math.round(x*100)/100)}
function clockTxt(m){var h=Math.floor(m/60)%24,mi=Math.floor(m%60);var ap=h>=12?'م':'ص';var h12=h%12;if(h12===0)h12=12;return AR.format(h12)+':'+(mi<10?'٠':'')+AR.format(mi)+' '+ap}

var DAY_START=300,DAY_END=1440,MPS=7.6,DAY_LEN=DAY_END-DAY_START;
var BIZ=[
 {i:'🛒',n:'كشك صغير',base:2500,prof:400,w:1},
 {i:'🏪',n:'محل',base:20000,prof:2500,w:3},
 {i:'🔧',n:'ورشة',base:120000,prof:12000,w:8},
 {i:'🏭',n:'مصنع',base:800000,prof:70000,w:40},
 {i:'🏢',n:'شركة',base:6000000,prof:500000,w:200},
 {i:'🌆',n:'مجموعة شركات',base:60000000,prof:6000000,w:2000}
];
var FIRST=['أول مشروع ليك! كشك صغير وعامل معاك. أمك دعتلك من قلبها 🤲','بقى عندك محل بجد، والناس بدأت تعرفك باسمك.','ورشة بصنايعية بيشتغلوا عندك. بقيت بتأكل بيوت غير بيتك.','مصنع! أبوك كان يتمنى يشوفك كده. عشرات العمال بيتكلوا على رزقك.','شركة باسمك. مهندسين ومحاسبين وعمال، كلهم رزقهم على الله ثم عليك.','مجموعة شركات كاملة. مين كان يصدق إن الولد اللي كان بيشتغل بيومية يوصل لكده؟'];
var SKILLS=['تعلّم الحساب والدفاتر','تعلّم فن البيع والإقناع','تعلّم الإنجليزي للتجارة','تعلّم التسويق','تعلّم الإدارة','تعلّم التفاوض مع الموردين','تعلّم القيادة','تعلّم التخطيط الاستراتيجي'];
var PR=[{n:'الفجر',a:300,b:400},{n:'الظهر',a:720,b:830},{n:'العصر',a:930,b:1030},{n:'المغرب',a:1065,b:1160},{n:'العشاء',a:1170,b:1290}];
var SCENES={
 intro:{ic:'🌅',cls:'',btn:'انزل الشغل 💪',lines:['صوت أذان الفجر بيعلى. صحيت من النوم على صوت أمك بتبكي في المطبخ.','أبوك مات من شهر، وانت الكبير في البيت. إخواتك الصغيرين محتاجين أكل ومدارس، والإيجار على الأبواب.','مفيش وقت للحزن. شيل شنطتك وانزل الشغل، يمكن ربنا يفتحها.']},
 blocked:{ic:'🚫',cls:'',btn:'كمّل',lines:['بقالك أيام بتشتغل وتلم قرشين، لكن الناس مش سايباك في حالك.','صاحب المحل قالك: «ما تقفش قدام محلي يا ابن الغلبانة».','الجيران بيضحكوا: «ده لسه عيل، هيعمل إيه؟»','واحد خد مكانك في السوق وقفل الباب في وشك. مفيش حد سند.']},
 breakdown:{ic:'💔',cls:'dark',btn:'قوم صلّي 🤲',lines:['قعدت على الرصيف ودموعك نزلت. أول مرة تبكي من يوم ما أبوك مات.','«يا رب أنا تعبت. أبويا مش هنا، وكل الأبواب مقفولة في وشي.»','حسيت إن خلاص مفيش فايدة. بس فاكر وصية أبوك: «الصلاة يا ابني، هي سندك».']},
 pray:{ic:'🕌',cls:'',btn:'ارجع للشغل بعزيمة جديدة 🔥',lines:['قمت توضيت وصليت ركعتين في المسجد القريب.','سجدت وقلت: «يا رب إنت وحدك سندي، افتحلي بابًا ما حدش يقدر يقفله.»','حسيت بسكينة في قلبك، والنور رجع لقلبك 🤍','قمت من السجدة وانت إنسان تاني. «حسبي الله ونعم الوكيل».']},
 end:{ic:'🏆',cls:'',btn:'كمّل اللعب',lines:['وقفت قدام مكتبك في أعلى برج في المدينة وبصيت على الناس اللي بتشتغل عندك.','آلاف الأسر بتاكل عيش بسببك. وإخواتك اتعلموا واتجوزوا وبقوا سندك.','أمك بتدعيلك كل صلاة. وأبوك لو شافك كان قال: «ربنا يبارك فيك يا ابني».','الرحلة خلصت، بس تقدر تكمّل وتكبّر أكتر.']}
};
var EVENTS=[
 {id:'tax',t:'جاك مفتش وطلب منك غرامة مفاجئة.',o:[['ادفع وخلّص (-١٠٪ من فلوسك)',function(s){s.money*=0.9;return 'دفعت وريحت دماغك.'}],['ناقش بهدوء (-٥٪ وتعب في البيت)',function(s){s.money*=0.95;s.mood=Math.max(0,s.mood-10);return 'خفّضوا المبلغ، بس اتأخرت عن البيت.'}]]},
 {id:'loan',t:'عامل عندك جالك ودموعه في عينيه: محتاج سلفة لعلاج ابنه.',o:[['ساعده (-٥٪ من فلوسك)',function(s){s.money*=0.95;s.loyal*=1.05;return 'ساعدته، والعمال بقوا بيشتغلوا بحب أكتر. دخلك +٥٪ دايمًا.'}],['اعتذر',function(){return 'اعتذرت. الشغل شغل.'}]]},
 {id:'rival',t:'منافس بيقول عنك كلام وحش في السوق عشان يوقّعك.',o:[['اصبر واشتغل بجودة (دخل ×١٫٥ ليومين)',function(s){s.boost=s.clock+2200;return 'الجودة اتكلمت والناس رجعتلك.'}],['رد عليه وخاصمه (-١٠٪)',function(s){s.money*=0.9;return 'ضيّعت وقت وفلوس في خناقة.'}]]},
 {id:'doors',t:'ناس كتير قالولك مش هتكبر أكتر من كده، وباب اتقفل في وشك تاني.',o:[['صلّي وكمّل (دخل ×١٫٥ ليوم)',function(s){s.boost=s.clock+1140;s.mood=Math.min(100,s.mood+10);return 'اتوكلت على الله وكمّلت.'}],['زعل واقعد شوية (-١٥ في راحة البيت)',function(s){s.mood=Math.max(0,s.mood-15);return 'اتعبت نفسيًا. فكّر في أهلك وقوم.'}]]},
 {id:'deal',t:'تاجر كبير عرض عليك شراكة في صفقة.',o:[['اقبل (مكسب نص يوم من دخلك)',function(s){var g=Math.max(300,perDay(s)*0.5);s.money+=g;s.total+=g;return 'الصفقة نجحت وكسبت '+fmt(g)+' جنيه.'}],['ارفض',function(){return 'رفضت، ربنا يسهّل.'}]]},
 {id:'mom',t:'أمك تعبانة وبتحتاج دكتور وعلاج.',o:[['خدها للدكتور (-٦٪ من فلوسك)',function(s){s.money=Math.max(0,s.money-Math.max(250,s.money*0.06));s.mood=Math.min(100,s.mood+12);return 'الحمد لله، أمك بقت أحسن ودعتلك.'}],['استنى لبكرة (-٢٠ في راحة البيت)',function(s){s.mood=Math.max(0,s.mood-20);return 'أمك تعبت أكتر، وقلبك واجعك.'}]]},
 {id:'supp',t:'المورّد رفع الأسعار عليك فجأة.',o:[['اتفاوض معاه (-٣٪ ومهارة)',function(s){s.money*=0.97;s.loyal*=1.02;return 'اتفقتوا على سعر أحسن. دخلك +٢٪ دايمًا.'}],['اقبل السعر (-٨٪)',function(s){s.money*=0.92;return 'قبلت وكمّلت.'}]]}
];

var s,loaded=false,sound=true,actx=null,lastTick=Date.now(),lastSave=0;
function fresh(){return{day:1,min:DAY_START,clock:DAY_START,money:0,total:0,earnedToday:0,energy:100,mood:80,skill:0,own:[0,0,0,0,0,0],grit:false,loyal:1,boost:0,barakah:0,scene:'intro',si:0,beat:1,event:null,eventAt:0,summary:null,prayed:{},won:false,log:[],seen:Date.now(),toast:''}}
function load(){try{var r=localStorage.getItem('kifah.v2');if(r){var o=JSON.parse(r);if(o&&o.own)return Object.assign(fresh(),o)}}catch(e){}return fresh()}
function save(){s.seen=Date.now();try{localStorage.setItem('kifah.v2',JSON.stringify(s))}catch(e){}}

function perDay(g){var p=0;for(var i=0;i<6;i++)p+=g.own[i]*BIZ[i].prof;return p*(1+0.05*g.skill)*mult(g)}
function mult(g){return(g.grit?1.4:1)*g.loyal*(g.barakah>g.clock?1.1:1)*(g.boost>g.clock?1.5:1)*(g.mood<20?0.6:1)}
function taskPay(g){return(20+g.skill*10)*(g.grit?1.5:1)*(g.boost>g.clock?1.5:1)*(g.barakah>g.clock?1.1:1)*(g.mood<20?0.6:1)}
function workers(g){var w=0;for(var i=0;i<6;i++)w+=g.own[i]*BIZ[i].w;return w}
function expenses(g,day){var e=200+Math.min(day-1,60)*8;if(day%7===0)e+=700+500;return Math.round(e)}
function cost(i,n){return Math.floor(BIZ[i].base*Math.pow(1.15,n))}
function skillCost(l){return Math.floor(200*Math.pow(2.1,l))}
function rankIdx(g){var k=0;for(var i=0;i<6;i++)if(g.own[i]>0)k=i+1;return k}
var RANKS=['عامل يومية','صاحب كشك','صاحب محل','صاحب ورشة','صاحب مصنع','صاحب شركة','رجل أعمال كبير'];
var HEROES=['🧒','🧑‍🌾','🧑‍💼','👨‍🔧','👨‍🏭','🤵','👑'];
function log(t){s.log.unshift('اليوم '+AR.format(s.day)+': '+t);s.log=s.log.slice(0,8)}

function beep(f,d,type){if(!sound)return;try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();var o=actx.createOscillator(),g=actx.createGain();o.type=type||'sine';o.frequency.value=f;g.gain.value=0.05;o.connect(g);g.connect(actx.destination);o.start();g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+d);o.stop(actx.currentTime+d)}catch(e){}}
function vib(n){try{if(navigator.vibrate)navigator.vibrate(n)}catch(e){}}

function paused(){return !!(s.scene||s.event||s.summary)}
function advance(dmin){
  var left=dmin;
  while(left>0&&!paused()){
    var step=Math.min(left,DAY_END-s.min);
    var inc=perDay(s)/DAY_LEN*step;
    s.money+=inc;s.total+=inc;s.earnedToday+=inc;
    s.min+=step;s.clock+=step;left-=step;
    s.energy=Math.min(100,s.energy+0.016*step);
    if(s.min>=DAY_END){endDay();break}
  }
  if(!paused()){
    if(s.beat===1&&s.total>=1500){s.scene='blocked';s.si=0;s.beat=2;log('الناس وقفت في وشك')}
    else if(s.beat===5&&!s.won&&s.own[5]>=1){s.scene='end';s.si=0;s.won=true;log('وصلت لمجموعة شركات!')}
    else if(s.beat===5&&s.clock>=s.eventAt){s.event=EVENTS[Math.floor(Math.random()*EVENTS.length)].id}
  }
}
function endDay(){
  var e=expenses(s,s.day),paid=Math.min(s.money,e),full=s.money>=e;
  s.money-=paid;
  var oldMood=s.mood;
  if(full)s.mood=Math.min(100,s.mood+6);else s.mood=Math.max(0,s.mood-20);
  s.summary={day:s.day,earned:s.earnedToday,exp:e,paid:paid,full:full,bal:s.money,w:workers(s),weekly:s.day%7===0,mood:s.mood,moodOld:oldMood};
  s.day++;s.min=DAY_START;s.earnedToday=0;
  s.energy=s.mood>=50?100:80;
  s.prayed={};
  if(!s.eventAt||s.eventAt<s.clock)s.eventAt=s.clock+1200+Math.random()*900;
  log(full?'غطيت مصاريف البيت':'ماقدرتش أغطي كل المصاريف');
  save();
}

function showToast(t){s.toast=t;$('toast').textContent=t}
function tap(ev){
  if(paused())return;
  if(s.energy<4){showToast('تعبان! ارتاح الأول 😴');return}
  var v=taskPay(s);
  s.energy-=4;s.money+=v;s.total+=v;s.earnedToday+=v;
  showToast('');
  var h=$('hero');h.classList.remove('work');void h.offsetWidth;h.classList.add('work');
  var x=(ev&&ev.clientX)||innerWidth/2,y=(ev&&ev.clientY)||innerHeight/2;
  var p=document.createElement('div');p.className='pop';p.textContent='+'+fmt(v);p.style.left=(x-20)+'px';p.style.top=(y-30)+'px';document.body.appendChild(p);setTimeout(function(){p.remove()},800);
  beep(520+Math.random()*80,0.08,'triangle');vib(8);
  advance(2);
  ui();
}
function rest(){if(paused())return;s.energy=Math.min(100,s.energy+25);advance(60);showToast('ارتحت ساعة وطاقتك رجعت شوية.');beep(300,0.2);ui()}
function eat(){if(paused())return;var c=eatCost();if(s.money<c){showToast('معاكش فلوس للأكل!');return}s.money-=c;s.energy=Math.min(100,s.energy+15);s.mood=Math.min(100,s.mood+2);advance(30);showToast('أكلت وارتحت.');beep(380,0.15);ui()}
function eatCost(){return 25+Math.floor(perDay(s)*0.005)}
function buy(i){if(paused())return;var c=cost(i,s.own[i]);if(s.money<c)return;s.money-=c;s.own[i]++;showToast(s.own[i]===1?FIRST[i]:'اشتريت '+BIZ[i].n+' جديد، وفيه ناس اتشغلت.');if(s.own[i]===1)log('فتحت '+BIZ[i].n);beep(660,0.15,'square');vib(20);ui()}
function learn(){if(paused()||s.skill>=SKILLS.length)return;var c=skillCost(s.skill);if(s.money<c)return;s.money-=c;s.skill++;showToast('اتعلمت حاجة جديدة. شغلك وأرباحك زادت.');log('اتعلمت: '+SKILLS[s.skill-1]);beep(700,0.2,'square');ui()}
function pray(){
  if(paused())return;var k=activePrayer();if(k<0)return;
  s.prayed[k]=s.day;s.mood=Math.min(100,s.mood+6);s.barakah=s.clock+180;
  showToast('صلّيت '+PR[k].n+' وارتاح قلبك. بركة في الدخل ٣ ساعات.');beep(440,0.4);vib(30);ui();
}
function activePrayer(){for(var k=0;k<PR.length;k++){if(s.min>=PR[k].a&&s.min<=PR[k].b&&s.prayed[k]!==s.day)return k}return -1}

/* overlays */
var ov=$('overlay');
function renderOverlay(){
  var key=(s.scene?'s:'+s.scene+s.si:s.event?'e:'+s.event:s.summary?'m:'+s.summary.day:'');
  if(!key){ov.hidden=true;ov.dataset.k='';ov.innerHTML='';return}
  if(ov.dataset.k===key)return;
  ov.dataset.k=key;ov.hidden=false;ov.innerHTML='';
  var m=document.createElement('div');
  if(s.scene){
    var sc=SCENES[s.scene];m.className='modal '+sc.cls;
    m.innerHTML='<div class="m-ic">'+sc.ic+'</div><p class="m-tx"></p><div class="m-dots"></div>';
    m.querySelector('.m-tx').textContent=sc.lines[s.si];
    var d=m.querySelector('.m-dots');sc.lines.forEach(function(_,i){var sp=document.createElement('span');if(i<=s.si)sp.className='on';d.appendChild(sp)});
    var b=document.createElement('button');b.className='btn';b.type='button';b.textContent=s.si<sc.lines.length-1?'كمّل ←':sc.btn;b.onclick=nextScene;m.appendChild(b);
  }else if(s.event){
    var e=EVENTS.filter(function(x){return x.id===s.event})[0];m.className='modal ev';
    m.innerHTML='<div class="m-ic">⚡</div><p class="m-tx" style="min-height:0;font-weight:800"></p>';
    m.querySelector('.m-tx').textContent=e.t;
    e.o.forEach(function(o,k){var b=document.createElement('button');b.type='button';b.className='btn alt';b.textContent=o[0];b.onclick=function(){choose(e,k)};m.appendChild(b)});
  }else{
    var u=s.summary;m.className='modal sum';
    var html='<div class="m-ic" style="text-align:center">🌙</div><h3 style="text-align:center;margin:0">نهاية اليوم '+AR.format(u.day)+'</h3>';
    html+='<div class="sumrow"><span>اللي كسبته النهاردة</span><b>'+fmt(u.earned)+' ج</b></div>';
    html+='<div class="sumrow"><span>مصاريف البيت (أكل وفواتير'+(u.weekly?' وإيجار ومدارس':'')+')</span><b>-'+fmt(u.paid)+' ج</b></div>';
    html+='<div class="sumrow"><span>رصيدك</span><b>'+fmt(u.bal)+' ج</b></div>';
    if(u.w>0)html+='<div class="sumrow"><span>عمال بيشتغلوا معاك</span><b>'+AR.format(u.w)+'</b></div>';
    html+='<p style="margin:4px 0;text-align:center;font-size:14px;color:'+(u.full?'#8fe0b0':'#ff9d8f')+'">'+(u.full?'غطيت المصاريف والبيت مرتاح.':'مقدرتش تغطي المصاريف كلها، والبيت زعلان.')+'</p>';
    m.innerHTML=html;
    var b=document.createElement('button');b.className='btn';b.type='button';b.textContent='يوم جديد ☀️';b.onclick=function(){s.summary=null;showToast('صباح الخير. يوم جديد وفرصة جديدة.');save();ui()};m.appendChild(b);
  }
  ov.appendChild(m);
}
function nextScene(){
  var sc=SCENES[s.scene];
  if(s.si<sc.lines.length-1){s.si++;beep(300,0.05);return ui()}
  if(s.scene==='intro'){s.scene=null;s.si=0}
  else if(s.scene==='blocked'){s.scene='breakdown';s.si=0}
  else if(s.scene==='breakdown'){s.scene='pray';s.si=0}
  else if(s.scene==='pray'){s.scene=null;s.si=0;s.beat=5;s.grit=true;s.eventAt=s.clock+1200;s.mood=Math.min(100,s.mood+15);s.energy=100;showToast('عزيمة جديدة! شغلك وأرباحك زادت للأبد.');log('رجعت أقوى بعد الصلاة')}
  else{s.scene=null;s.si=0}
  save();ui();
}
function choose(e,k){showToast(e.o[k][1](s));s.event=null;s.eventAt=s.clock+1200+Math.random()*900;save();ui()}

/* UI */
var tabs={work:'p-work',biz:'p-biz',skill:'p-skill',life:'p-life'};
document.querySelectorAll('.nav button').forEach(function(b){b.onclick=function(){
  document.querySelectorAll('.nav button').forEach(function(x){x.classList.toggle('on',x===b)});
  Object.keys(tabs).forEach(function(k){$(tabs[k]).classList.toggle('on',k===b.dataset.t)});beep(500,0.04)}});
$('tap').addEventListener('click',tap);
$('restBtn').onclick=rest;$('eatBtn').onclick=eat;$('prayBtn').onclick=pray;
$('snd').onclick=function(){sound=!sound;$('snd').textContent=sound?'🔊':'🔇'};

var bizEls=[],skillEl=null,built=false;
function mk(icon,id){var b=document.createElement('button');b.type='button';b.className='card';b.innerHTML='<span class="ic"></span><span class="tx"><b></b><small></small></span><span class="pr"></span>';b.querySelector('.ic').textContent=icon;return b}
function build(){
  BIZ.forEach(function(b,i){var el=mk(b.i);el.onclick=function(){buy(i)};$('bizList').appendChild(el);bizEls.push(el)});
  skillEl=mk('📚');skillEl.onclick=learn;$('skillList').appendChild(skillEl);
  var note=document.createElement('p');note.style.cssText='font-size:12px;color:#9fb0cc;margin:4px 2px';note.textContent='كل مهارة بتزوّد أجرك في الشغلانة ٥ جنيه وأرباح مشاريعك ٥٪.';$('skillList').appendChild(note);
  built=true;
}
function setCard(el,ic,name,sub,price,dis,lock){el.querySelector('.ic').textContent=ic;el.querySelector('b').textContent=name;el.querySelector('small').textContent=sub;el.querySelector('.pr').textContent=price;el.disabled=dis;el.classList.toggle('lock',!!lock)}

function skyColors(m){
  var h=m/60;
  var K=[[0,[11,16,48],[28,42,90]],[5,[40,50,100],[250,150,110]],[7,[110,180,240],[255,220,170]],[12,[80,165,240],[190,230,255]],[16,[110,175,235],[255,210,150]],[18,[255,130,90],[120,60,120]],[20,[22,26,70],[60,50,110]],[24,[11,16,48],[28,42,90]]];
  for(var i=0;i<K.length-1;i++){if(h>=K[i][0]&&h<=K[i+1][0]){var t=(h-K[i][0])/(K[i+1][0]-K[i][0]);function L(a,b){return a.map(function(v,j){return Math.round(v+(b[j]-v)*t)})}var top=L(K[i][1],K[i+1][1]),bot=L(K[i][2],K[i+1][2]);return[top,bot]}}
  return[K[0][1],K[0][2]];
}
function ui(){
  if(!built)return;
  $('dayTxt').textContent='اليوم '+AR.format(s.day);$('clockTxt').textContent=clockTxt(s.min);
  $('money').textContent=fmt(s.money);
  var sc=skyColors(s.min);$('sky').style.background='linear-gradient(rgb('+sc[0]+'),rgb('+sc[1]+'))';
  var h=s.min/60,night=(h>=19.5||h<5.2);$('stars').style.opacity=night?1:(h>=18.5?0.4:0);
  var sun=h>=5.5&&h<=18;$('orb').textContent=sun?'☀️':'🌙';
  var p=sun?(h-5.5)/12.5:(h>=18?(h-18)/11.5:(h+6)/11.5);
  $('orb').style.left=(8+p*80)+'%';$('orb').style.top=(Math.round(18+Math.abs(p-0.5)*70))+'px';
  var ri=rankIdx(s);$('hero').firstChild?0:0;$('hero').textContent=HEROES[ri];$('rankTag').textContent=RANKS[ri];
  var sk=$('skyline'),sig=s.own.join(',');if(sk.dataset.sig!==sig){sk.dataset.sig=sig;sk.innerHTML='';BIZ.forEach(function(b,i){var n=Math.min(s.own[i],i<3?3:2);for(var k=0;k<n;k++){var sp=document.createElement('span');sp.textContent=b.i;sp.style.fontSize=(26+i*5)+'px';sk.appendChild(sp)}})}
  $('enBar').style.width=s.energy+'%';$('enTxt').textContent=AR.format(Math.floor(s.energy))+'٪';
  $('moodBar').style.width=s.mood+'%';$('moodTxt').textContent=(s.mood<20?'⚠️ ':'')+AR.format(Math.floor(s.mood))+'٪';
  $('moodBar').style.background=s.mood<20?'linear-gradient(90deg,#c0392b,#e66)':'';
  var tp=taskPay(s);$('tapSub').textContent='+'+fmt(tp)+' جنيه';
  $('tap').disabled=paused()||s.energy<4;
  $('eatSub').textContent='-'+fmt(eatCost())+' ج';
  $('perDay').textContent=fmt(perDay(s))+' ج';$('workers').textContent=AR.format(workers(s));$('expDay').textContent=fmt(expenses(s,s.day))+' ج';
  $('toast').textContent=s.toast||'';
  var k=activePrayer();$('prayBanner').hidden=!(k>=0)||paused();if(k>=0)$('prayTxt').textContent='🕌 حان وقت صلاة '+PR[k].n;
  for(var i=0;i<6;i++){var c=cost(i,s.own[i]),lock=s.own[i]===0&&s.total<BIZ[i].base*0.25&&s.money<BIZ[i].base*0.25;
    if(lock)setCard(bizEls[i],'🔒','؟؟؟','اشتغل وكبّر فلوسك عشان تفتحه','',true,true);
    else setCard(bizEls[i],BIZ[i].i,BIZ[i].n+(s.own[i]?' ×'+AR.format(s.own[i]):''),'+'+fmt(BIZ[i].prof)+' جنيه/يوم • بيشغّل '+AR.format(BIZ[i].w),fmt(c)+' ج',s.money<c)}
  if(s.skill>=SKILLS.length)setCard(skillEl,'🎓','خلّصت كل المهارات','أنت دلوقتي خبير','تم',true);
  else setCard(skillEl,'📚',SKILLS[s.skill],'المستوى '+AR.format(s.skill+1)+' من '+AR.format(SKILLS.length),fmt(skillCost(s.skill))+' ج',s.money<skillCost(s.skill));
  var lb=$('lifeBox');var rows=[['الرتبة',RANKS[ri]],['الأيام اللي عدّت',AR.format(s.day-1)],['إجمالي اللي كسبته',fmt(s.total)+' ج'],['العمال اللي بتأكّلهم',AR.format(workers(s))],['أمك وإخواتك','في رعايتك ❤️']];
  var sig2=rows.map(function(r){return r.join('')}).join('|')+s.log.join('|');
  if(lb.dataset.sig!==sig2){lb.dataset.sig=sig2;lb.innerHTML='';rows.forEach(function(r){var d=document.createElement('div');d.className='row';d.innerHTML='<span></span><b></b>';d.children[0].textContent=r[0];d.children[1].textContent=r[1];lb.appendChild(d)});
    var ph=document.createElement('p');ph.textContent=s.log.length?'سجل رحلتك:':'رحلتك لسه بتبدأ.';lb.appendChild(ph);s.log.forEach(function(t){var q=document.createElement('p');q.textContent='• '+t;lb.appendChild(q)})}
  renderOverlay();
}

function init(){
  s=load();
  if(!s.scene&&!s.summary&&!s.event){var away=Math.min(3600,Math.max(0,(Date.now()-s.seen)/1000));var g=perDay(s)/DAY_LEN*MPS*away*0.5;if(g>5){s.money+=g;s.total+=g;showToast('وانت غايب اشتغلوا لحسابك وكسبت '+fmt(g)+' جنيه.')}}
  if(!s.eventAt)s.eventAt=s.clock+1200;
  build();loaded=true;lastTick=Date.now();ui();
  setInterval(function(){var n=Date.now(),dt=Math.min(2,(n-lastTick)/1000);lastTick=n;if(!paused())advance(dt*MPS);ui();if(n-lastSave>4000){lastSave=n;save()}},250);
  document.addEventListener('visibilitychange',function(){if(document.hidden)save();else lastTick=Date.now()});
}
window.addEventListener('beforeunload',function(){if(loaded)save()});
init();
})();
