const languageSwitch = document.getElementById('sinhala-setting');
const languageKey = 'tenseStudio.sinhalaExplanations';
try {
  languageSwitch.checked = localStorage.getItem(languageKey) !== 'off';
} catch {}
function applyLanguageSetting() {
  document.documentElement.classList.toggle('english-only', !languageSwitch.checked);
}
applyLanguageSetting();
languageSwitch.addEventListener('change', () => {
  applyLanguageSetting();
  try {
    localStorage.setItem(languageKey, languageSwitch.checked ? 'on' : 'off');
  } catch {}
});

const app=document.querySelector('#app');
const si = text => '<span class="sinhala" lang="si">' + text + '</span>';
const pair = (english, sinhala) => english + si(sinhala);
const lessonText = (index, field) => pair(lessons[index][field], sinhalaLessons[index][field]);
const groups=['All tenses','Present','Past','Future'];
const colors=[['#e7edcd','#adca76'],['#dce9f5','#9fc3ed'],['#eae1f4','#bda5da'],['#f8eac4','#e6bd63'],['#f8dfce','#e9a67c'],['#daede5','#99cbb8']];
const paths=['<circle cx="12" cy="12" r="8"/><path d="M12 6v6l4 2"/>','<path d="M4 8h15l-4-4m5 12H5l4 4"/>','<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M8 3v5m8-5v5M4 10h16m-12 5 3 3 5-5"/>','<path d="M4 5h16M4 20h16M6 5c0 8 12 7 12 15M18 5c0 8-12 7-12 15"/>'];
const svg=p=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">'+p+'</svg>';
const bookIcon=svg('<path d="M3 5c4-1 6-1 9 1 3-2 5-2 9-1v14c-4-1-6-1-9 1-3-2-5-2-9-1zM12 6v14"/>');
const escapeHtml=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const levelNames = ['Foundation Level','Preliminary Level','Intermediate Level','Final Level'];
const levelSkills = [
  ['Describe everyday actions with the right tense.', 'නිවැරදි කාල රටාවෙන් දිනපතා කරන දේ ගැන ලියන්න.'],
  ['Make negative statements. Choose the correct helping verb and place “not” after it.', 'යමක් සිදු නොවන බව කියන්න. ගැළපෙන උපකාරක ක්‍රියාපදයට පසුව not යොදන්න.'],
  ['Ask questions. Put the helping verb before the subject and choose a question word when needed.', 'ප්‍රශ්න අසන්න. උපකාරක ක්‍රියාපදය කර්තෘට පෙර යොදන්න. අවශ්‍ය විට ප්‍රශ්න වචනයකින් අරඹන්න.'],
  ['Connect events in two clauses. Show their timing, cause, condition, or contrast.', 'වාක්‍ය කොටස් දෙකකින් සිදුවීම් සම්බන්ධ කරන්න. කාලය, හේතුව, කොන්දේසිය හෝ වෙනස පෙන්වන්න.']
];
const writingTasks = [
  null,
  ['Write a negative sentence in this tense about your own life.', 'මේ කාල රටාවෙන් ඔබේ ජීවිතය ගැන නැත යන අදහස ඇති වාක්‍යයක් ලියන්න.'],
  ['Ask someone a question in this tense about work, school, or home.', 'රැකියාව, පාසල හෝ නිවස ගැන මේ කාල රටාවෙන් කෙනෙකුගෙන් ප්‍රශ්නයක් අසන්න.'],
  ['Use this tense in a sentence with two connected clauses. Show how the events are related.', 'මේ කාල රටාව යොදා වාක්‍ය කොටස් දෙකක් එකට සම්බන්ධ කර සිදුවීම් අතර සම්බන්ධය පෙන්වන්න.']
];
function readProgress(n){
  try{return JSON.parse(localStorage.getItem(storageKey(n)))||{}}catch{return {}}
}
const storageKey=n=>n===1?'tenseStudio1':'tenseStudio.level.'+n;
let level=1;
try{const saved=Number(localStorage.getItem('tenseStudio.activeLevel'));if([1,2,3,4].includes(saved))level=saved}catch{}
let db=readProgress(level);
const save=()=>{try{localStorage.setItem(storageKey(level),JSON.stringify(db))}catch{}};
const levelLabel=n=>'Level '+n+' · '+levelNames[n-1];
const countDone=data=>Object.values(data).filter(s=>s?.done).length;
function levelMenu(other=false){
  const items=levelNames.map((name,i)=>{
    const n=i+1;
    if(other && n===level)return '';
    const done=countDone(n===level?db:readProgress(n));
    return '<a class="card" style="'+tone(i)+'" href="#study-'+n+'"><span class="meta">Level '+n+'</span><h3>'+name+'</h3><p>'+pair(...levelSkills[i])+'</p><div class="foot">'+done+' / 12 lessons completed</div></a>';
  }).join('');
  return '<section class="library"><h2>'+ (other?pair('Other levels','අනෙකුත් මට්ටම්'):pair('Choose your level','ඔබේ මට්ටම තෝරන්න'))+'</h2><div class="level-grid">'+items+'</div></section>';
}
function levelBar(){return '<div class="level-bar"><strong>'+levelLabel(level)+'</strong><a class="back" href="#levels">'+pair('Change level','මට්ටම වෙනස් කරන්න')+'</a></div>'}
function result(){return '<section class="panel"><h2>'+pair(levelNames[level-1]+' complete!','මෙම මට්ටම සම්පූර්ණයි!')+'</h2><p>'+pair('You completed all 12 tense lessons.','ඔබ කාල රටා 12ට අදාළ පාඩම් සියල්ල අවසන් කළා.')+'</p></section>'+levelMenu(true)}
function practiceItem(index,q){return level===1?lessons[index][6][q]:advancedPractice[index][level-2][q]}
function levelExample(index){
  if(level===1)return lessonText(index,2);
  const [sl,en]=practiceItem(index,3);
  return pair(en.split('|')[0],sl);
}
const state=i=>db[i]??={q:0,stage:0,drafts:{},own:'',done:false};
let filter=0,feedback='',id=0;
const tone=i=>'--wash:'+colors[i%6][0]+';--accent:'+colors[i%6][1];
function cards(indices){return '<div class="grid">'+indices.map(i=>'<a class="card" style="'+tone(i)+'" href="#lesson-'+(i+1)+'"><div class="cardtop"><span class="icon">'+svg(paths[i%4])+'</span><span class="meta">Lesson '+String(i+1).padStart(2,'0')+'</span></div><h3>'+lessonText(i, 0)+'</h3><p>'+lessonText(i, 1)+'</p><div class="foot"><span>'+ (db[i]?.done?pair("\u2713 Completed","✓ සම්පූර්ණයි"):db[i]?pair("Continue lesson","පාඩම කරගෙන යන්න"):pair("Start lesson","පාඩම අරඹන්න"))+'</span><span class="go">'+bookIcon+'</span></div></a>').join('')+'</div>'}
const indices=lessons.map((_,i)=>i);
function library(){const next=indices.find(i=>db[i]&&!db[i].done)??indices.find(i=>!db[i]?.done)??0;app.innerHTML='<section class="hero"><div class="herocopy"><div class="eyebrow">English for Sinhala speakers</div><h1>English tenses,<br>made simple.</h1><p>Learn the 12 tenses, translate from Sinhala, and put each one into your own words.<span class="sinhala" lang="si">කාල රටා 12 ඉගෙන ගන්න. සිංහල වාක්‍ය ඉංග්‍රීසියට පරිවර්තනය කර ඒ රටාවලින් ඔබේම වාක්‍ය ලියන්න.</span></p><a class="solid" href="#levels">'+pair('Start learning','ඉගෙනීම අරඹන්න')+'</a></div><div class="art" aria-hidden="true"><div class="scene"><div class="bubble">අ</div><div class="book"><div class="page"><div class="letter">A</div><div class="rule"></div></div><div class="page"><div class="letter">a</div><div class="rule"></div></div></div><div class="pencil"></div><i class="spark s1">✧</i><i class="spark s2">✦</i><i class="spark s3">✧</i></div></div></section><section class="library">'+levelBar()+'<h2>Lesson library<span class="sinhala" lang="si">පාඩම් එකතුව</span></h2><p class="sub">Choose a tense to learn and practice.<span class="sinhala" lang="si">ඉගෙන ගැනීමට සහ පුහුණු වීමට කාල රටාවක් තෝරන්න.</span></p><div class="toolbar"><div class="filters">'+groups.map((g,i)=>'<button data-filter="'+i+'" class="'+(i===filter?'sel':'')+'" aria-pressed="'+(i===filter)+'">'+pair(g,['සියල්ල','වර්තමාන','අතීත','අනාගත'][i])+'</button>').join('')+'</div><span class="count">'+(filter?4:12)+' lessons</span></div>'+cards(indices.filter(i=>!filter||Math.floor(i/4)===filter-1))+'</section>';app.querySelectorAll('[data-filter]').forEach(b=>b.onclick=()=>{filter=+b.dataset.filter;library();app.querySelector('[data-filter="'+filter+'"]').focus()})}
function normalizeAnswer(text) {
  const numbers = {'1':'one','2':'two','3':'three','5':'five','8':'eight','10':'ten'};
  return text.toLowerCase().replace(/[’‘]/g, "'").trim()
    .replace(/\bi'm\b/g, 'i am')
    .replace(/\b(i|you|he|she|it|we|they)'ll\b/g, '$1 will')
    .replace(/\b(i|we|you|they)'ve\b/g, '$1 have')
    .replace(/\b(we|you|they)'re\b/g, '$1 are')
    .replace(/\bo'clock\b/g, 'oclock')
    .replace(/\b(travel)ing\b/g, '$1ling').replace(/\btraveled\b/g,'travelled')
    .replace(/\b(1|2|3|5|8|10):00\b/g, '$1').replace(/\b(1|2|3|5|8|10)\b/g, n => numbers[n])
    .replace(/[.!]+$/g,'').replace(/,/g,' ').replace(/\s+/g,' ').trim();
}
function correctTranslation(lessonIndex, question, text) {
  if(level>1){
    const canonical=value=>normalizeAnswer(value)
      .replace(/[?!.]+$/g,'').replace(/\bwon't\b/g,'will not')
      .replace(/\b(can't|cannot)\b/g,'can not').replace(/n't\b/g,' not')
      .replace(/practicing/g,'practising').replace(/\b(?:purchase|purchased)\b/g,w=>w==='purchase'?'buy':'bought')
      .replace(/\ba bit tired\b/g,'a little tired').replace(/\b(?:the store|the shop)\b/g,'the shop')
      .replace(/\b(?:right now|at the moment)\b/g,'now').replace(/\bcomplete(d)?\b/g,(_,d)=>d?'finished':'finish')
      .replace(/\b(?:started to rain|the rain started)\b/g,'it started raining').replace(/\bit it started/g,'it started')
      .replace(/\bwhat time did\b/g,'when did').replace(/\bfor how long\b/g,'how long')
      .replace(/\b(?:came|arrived)\b/g,'arrived').trim();
    const answer=canonical(text);
    return practiceItem(lessonIndex,question)[1].split('|').some(x=>canonical(x)===answer);
  }
  const [clause, time] = translationForms[lessonIndex][question];
  const body = time ? '(?:(?:'+clause+') (?:'+time+')|(?:'+time+') (?:'+clause+'))' : '(?:'+clause+')';
  const pattern = new RegExp('^'+body+'$');
  const answer = normalizeAnswer(text);
  // The full exercise grammar resolves ambiguous contractions such as she's and she'd.
  const variants = [answer];
  for (const auxiliary of ['is','has']) variants.push(answer.replace(/\b(he|she|it)'s\b/g,'$1 '+auxiliary));
  variants.push(answer.replace(/\b(i|you|he|she|it|we|they)'d\b/g,'$1 had'));
  const samples = lessons[lessonIndex][6][question][1].split('|').map(normalizeAnswer);
  return variants.some(value => pattern.test(value) || samples.includes(value));
}
// Give a retry for recognisable tense mistakes in personal writing; other writing stays self-reviewed.
function writingHint(index, text) {
  const value = normalizeAnswer(text);
  if (!/^[a-z]/.test(value) || !/\b[a-z]+\s+[a-z]+/.test(value)) {
    return pair('Try again with a complete English sentence.', 'සම්පූර්ණ ඉංග්‍රීසි වාක්‍යයක් ලියා නැවත උත්සාහ කරන්න.');
  }
  if(level===2 && !/\bnot\b|n't\b|\bnever\b/.test(value))return pair('Use a negative form and try again.','නැත යන අදහස දෙන රටාවක් යොදා නැවත ලියන්න.');
  if(level===3 && !text.trim().endsWith('?') && !/^(what|which|who|whom|whose|why|when|where|how|do|does|did|am|is|are|was|were|have|has|had|will|shall)\b/.test(value))return pair('Try asking a question in this tense.','මේ කාල රටාවෙන් ප්‍රශ්නයක් අසන්න.');
  const badAgreement = /\b(?:i (?:is|are|has)|(?:she|he|it) (?:are|have been)|(?:we|they|you) (?:is|has))\b/;
  const badVerb = /\b(?:will (?:goes|went|working)|(?:has|have|had) (?:went|ate|wrote)|(?:am|is|are) (?:study|read a book now|eat breakfast now))\b/;
  if (badAgreement.test(value) || badVerb.test(value)) {
    return pair('Incorrect verb form. Check the subject and verb, then try again.', 'ක්‍රියාපදයේ රූපය වැරදියි. කර්තෘට ගැළපෙන ක්‍රියාපදය යොදා නැවත උත්සාහ කරන්න.');
  }
  const timeForm = [
    null, /\b(?:am|is|are|'m|'s|'re)\b/, /\b(?:have|has|'ve|'s)\b/,
    /(?:\b(?:have|has)|'ve|'s) (?:\w+ ){0,2}been\b/,
    null, /\b(?:was|were)\b/, /(?:\bhad\b|'d\b)/,
    /(?:\bhad|'d) (?:\w+ ){0,2}been\b/,
    /(?:\b(?:will|shall|won't)\b|'ll\b)/, /(?:\b(?:will|shall|won't)|'ll) (?:\w+ ){0,2}be\b/,
    /(?:\b(?:will|shall|won't)|'ll) (?:\w+ ){0,2}have\b/,
    /(?:\b(?:will|shall|won't)|'ll) (?:\w+ ){0,2}have (?:\w+ ){0,2}been\b/
  ];
  const expanded = value.replace(/\b(is|are|was|were|has|have|had)n't\b/g,'$1 not');
  // Apply the auxiliary check only to ordinary affirmative statements with a pronoun.
  if (/^(?:i|she|he|we|they|it|you)\s/.test(expanded) && timeForm[index] && !timeForm[index].test(expanded)) {
    return pair('Try again using the tense pattern for this lesson.', 'මේ පාඩමේ කාල රටාව යොදා නැවත ලියන්න.')+'<div class="model">'+lessonText(index,3)+'</div>';
  }
  return '';
}
const btn=(action,label,solid=true)=>'<button class="'+(solid?'solid':'outline')+'" data-action="'+action+'">'+label+'</button>';
function lesson(){const d=lessons[id],s=state(id),stage=s.stage,q=s.q,ex=practiceItem(id,q),answers=ex[1].split('|');let body='';
if(stage===0){
  const [explanation, phrases] = beginnerNotes[id];
  const phraseList = phrases.map(([english, sinhala]) =>
    '<li><strong lang="en">'+english+'</strong><span lang="si">'+sinhala+'</span></li>'
  ).join('');
  body = `<h2><span lang="si">මේ කාල රටාව යොදන්නේ කොහොමද?</span><small>How to use it</small></h2>
    <p class="beginner-explanation" lang="si">${explanation}</p>
    <p>${lessonText(id,4)}</p>
    <div class="model"><small>Example ${si('උදාහරණය')}</small>${lessonText(id,2)}
      <h3 class="phrase-heading"><span lang="si">වාක්‍යය කොටස් වශයෙන් තේරුම් ගනිමු</span><small>Phrase by phrase</small></h3>
      <ul class="phrases">${phraseList}</ul></div>
    <div class="model"><small>Sentence pattern ${si('වාක්‍ය රටාව')}</small>${lessonText(id,3)}</div>
    <div class="actions">${btn('translate',pair('Practice translating','පරිවර්තනය පුහුණු වන්න'))}</div>`;
}
if(stage===0 && level>1){
  body='<h2>'+pair('How to use it','මේ රටාව යොදන්නේ කොහොමද?')+'</h2><p>'+lessonText(id,4)+'</p><div class="model"><small>'+levelNames[level-1]+'</small>'+pair(...levelSkills[level-1])+'</div><div class="model"><small>'+pair('Worked example','උදාහරණය')+'</small>'+levelExample(id)+'</div><div class="actions">'+btn('translate',pair('Practice translating','පරිවර්තනය පුහුණු වන්න'))+'</div>';
}
if(stage===1){body='<h2>Translate into English<span class="sinhala" lang="si">ඉංග්‍රීසියට පරිවර්තනය කරන්න</span></h2><p>Use the '+d[0].toLowerCase()+' tense.'+si('මෙම පාඩමේ කාල රටාව යොදා පහත සිංහල වාක්‍යය ඉංග්‍රීසියෙන් ලියන්න.')+'</p><p class="prompt" lang="si">'+ex[0]+'</p><label for="answer">Your translation<span class="sinhala" lang="si">ඔබේ පරිවර්තනය</span></label><textarea id="answer" placeholder="Write your English translation…">'+escapeHtml(s.drafts[q])+'</textarea><div id="msg" role="status">'+(feedback?'<div class="feedback">'+feedback+'</div>':'')+'</div><div class="actions">'+btn('check',pair("Check answer","පිළිතුර බලන්න"))+btn('model',pair("Show model answer","ආදර්ශ පිළිතුර බලන්න"),false)+(s.passed===q && correctTranslation(id,q,s.drafts[q]||'')?btn('next',q===2?pair("Write your own sentence","ඔබේම වාක්‍යයක් ලියන්න"):pair("Next translation","ඊළඟ පරිවර්තනය")):'')+'</div>'}
if(stage===2)body='<h2>Write your own sentence<span class="sinhala" lang="si">ඔබේම වාක්‍යයක් ලියන්න</span></h2><p>'+(level===1?lessonText(id,5):pair(...writingTasks[level-1]))+'</p><div class="model"><small>Use this pattern<span class="sinhala" lang="si">මේ රටාව යොදාගන්න</span></small>'+(level===1?lessonText(id,3):levelExample(id))+'</div><label for="own">Your original sentence<span class="sinhala" lang="si">ඔබ ලියන වාක්‍යය</span></label><textarea id="own" placeholder="Write about your own life…">'+escapeHtml(s.own)+'</textarea><div role="status">'+(feedback?'<div class="feedback">'+feedback+'</div>':'')+'</div><div class="actions">'+btn('review',pair("Review my sentence","මගේ වාක්‍යය පරීක්ෂා කරන්න"))+(s.checked?btn('finish',pair("I checked my sentence \u00b7 Finish lesson","වාක්‍යය බැලුවා · පාඩම අවසන් කරන්න"),false):'')+'</div>';
const nextLesson=indices.find(i=>i>id&&!db[i]?.done)??indices.find(i=>!db[i]?.done);
if(stage===3)body='<h2>Lesson complete!<span class="sinhala" lang="si">පාඩම අවසන්!</span></h2><p>You practiced three translations and wrote your own sentence.<span class="sinhala" lang="si">ඔබ වාක්‍ය තුනක් පරිවර්තනය කර ඔබේම වාක්‍යයක් ලිව්වා.</span></p><div class="model"><small>Your sentence<span class="sinhala" lang="si">ඔබේ වාක්‍යය</span></small>'+escapeHtml(s.own)+'</div><div class="actions"><a class="solid" href="'+(nextLesson!==undefined?'#lesson-'+(nextLesson+1):'#progress')+'">'+(nextLesson!==undefined?pair("Start next lesson","ඊළඟ පාඩම අරඹන්න"):pair("View my progress","මගේ ප්‍රගතිය බලන්න"))+'</a>'+btn('restart',pair("Practice again","නැවත පුහුණු වන්න"),false)+'</div>';
app.innerHTML='<article class="less">'+levelBar()+'<a class="back" href="#library">Lesson library<span class="sinhala" lang="si">පාඩම් එකතුව</span></a><section class="intro" style="'+tone(id)+'"><span class="meta">Lesson '+String(id+1).padStart(2,'0')+' / 12</span><h1>'+lessonText(id, 0)+'</h1><p>'+lessonText(id, 1)+'</p></section><section class="panel"><div class="step">'+[pair("1 of 3 \u00b7 Learn","පියවර 1 · ඉගෙන ගන්න"),pair('2 of 3 · Translation '+(q+1)+' of 3','පියවර 2 · පරිවර්තන 3න් '+(q+1)+ ' වැනි වාක්‍යය'),pair("3 of 3 \u00b7 Your writing","පියවර 3 · ඔබේම වාක්‍යය ලියන්න"),pair("\u2713 Completed","✓ සම්පූර්ණයි")][stage]+'</div>'+body+'</section>'+(stage===1||stage===2?btn('back',pair("Previous step","පෙර පියවර"),false):'')+'</article>';
if(stage===3 && countDone(db)===12)app.insertAdjacentHTML('beforeend',result());
const input=app.querySelector('textarea');if(input)input.oninput=()=>{if(stage===1){s.drafts[q]=input.value;delete s.passed}else{s.own=input.value;s.checked=false}feedback='';app.querySelectorAll('.feedback,[data-action="finish"],[data-action="next"]').forEach(e=>e.remove());save()};
app.querySelectorAll('[data-action]').forEach(b=>b.onclick=()=>{const act=b.dataset.action;feedback='';if(act==='translate'){s.stage=1}if(act==='model'){
  feedback=pair('Model answer','ආදර්ශ පිළිතුර')+'<strong>'+answers[0]+'</strong>';
}
if(act==='check'){
  if(correctTranslation(id,q,s.drafts[q]||'')){
    s.passed=q;
    feedback='<strong class="right">'+pair('✓ Correct!','✓ නිවැරදියි!')+'</strong>';
  }else{
    delete s.passed;
    feedback=s.drafts[q]?.trim()
      ? '<strong class="wrong">'+pair('Incorrect — try again.','පිළිතුර වැරදියි. නැවත උත්සාහ කරන්න.')+'</strong>'+pair('Check who is doing the action, the verb form, and the time expression.','ක්‍රියාව කරන්නේ කවුද, ක්‍රියාපදයේ රූපය සහ කාලය දක්වන වචන නැවත බලන්න.')
      : pair('Type your English translation and try again.','ඔබේ ඉංග්‍රීසි පරිවර්තනය ලියා නැවත උත්සාහ කරන්න.');
  }
}
if(act==='next' && s.passed===q && correctTranslation(id,q,s.drafts[q]||'')){
  delete s.passed;
  if(q<2)s.q++;else s.stage=2;
}
if(act==='review'){const hint=writingHint(id,s.own);if(hint){s.checked=false;feedback=hint}else{s.checked=true;feedback='<strong>'+pair('Self-check','ඔබම පරීක්ෂා කරන්න')+'</strong>'+pair('Compare your verb with the pattern above. Does the tense fit the time you mean?', 'ඔබේ වාක්‍යයේ ක්‍රියාපදය ඉහත රටාවට ගැළපෙනවාද? එයින් ඔබ අදහස් කරන කාලය පැහැදිලි වෙනවාද?')+'<div class="model"><em>'+levelExample(id)+'</em></div>'+pair('Edit your sentence or mark the lesson complete.', 'ඔබේ වාක්‍යය සංස්කරණය කරන්න හෝ පාඩම අවසන් කළ බව සලකුණු කරන්න.')}}if(act==='finish'&&s.checked){s.done=true;s.stage=3}if(act==='restart'){s.q=0;s.stage=0;delete s.passed;s.checked=false}if(act==='back'){if(stage===2){s.stage=1;s.q=2}else if(q>0)s.q--;else s.stage=0;delete s.passed}save();lesson();if(act==='check' && s.passed!==q)app.querySelector('#answer')?.focus();if(['translate','next','finish','restart','back'].includes(act))window.scrollTo(0,0)})}
function progress(){let done=indices.filter(i=>db[i]?.done),started=indices.filter(i=>db[i]&&!db[i].done);app.innerHTML='<section class="library"><h2>My progress<span class="sinhala" lang="si">මගේ ප්‍රගතිය</span></h2><p class="sub">Your learning record on this browser.<span class="sinhala" lang="si">ඔබේ ප්‍රගතිය මේ බ්‍රවුසරයේ සුරැකෙනවා.</span></p><div class="panel"><h3>'+done.length+' of 12 lessons completed</h3><div class="progressbar"><i style="width:'+done.length/12*100+'%"></i></div><p>'+started.length+' in progress</p></div>'+(started.length||done.length?cards([...started,...done]):'<p>Start your first lesson to track your progress.<span class="sinhala" lang="si">ඔබේ ප්‍රගතිය දැක ගැනීමට පළමු පාඩම අරඹන්න.</span></p><div class="actions"><a class="solid" href="#lesson-1">Start Present Simple<span class="sinhala" lang="si">සරල වර්තමාන කාලය අරඹන්න</span></a></div>')+'</section>'}
function route(){feedback='';const h=location.hash;
 const chosen=/^#study-([1-4])$/.exec(h);
 if(chosen){
   level=Number(chosen[1]);db=readProgress(level);filter=0;
   try{localStorage.setItem('tenseStudio.activeLevel',level)}catch{}
   const next=indices.find(i=>db[i]&&!db[i].done)??indices.find(i=>!db[i]?.done);
   location.replace(next===undefined?'#progress':'#lesson-'+(next+1));return;
 }
 const match=/^#lesson-(\d+)$/.exec(h);document.querySelector('#navlib').classList.toggle('active',h!=='#progress');document.querySelector('#navprog').classList.toggle('active',h==='#progress');if(match&&+match[1]>=1&&+match[1]<=12){id=+match[1]-1;state(id);save();lesson()}else if(h==='#levels'){app.innerHTML=levelMenu()}else if(h==='#progress'){progress();app.insertAdjacentHTML('afterbegin',levelBar());if(countDone(db)===12)app.insertAdjacentHTML('beforeend',result())}else library();window.scrollTo(0,0)}
window.addEventListener('hashchange',route);route();
