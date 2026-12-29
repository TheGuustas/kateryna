// A hundred original compliments, shuffled without repetitions per cycle.
const messages = [
  "Kateryna, you have the most beautiful smile.",
  "Your intelligence is genuinely inspiring, Kateryna.",
  "Your kindness makes the world softer.",
  "You light up every room you walk into.",
  "Kateryna, you are beautiful in your own extraordinary way.",
  "Your laugh is a little piece of happiness.",
  "You have such a lovely soul, Kateryna.",
  "Your curiosity makes you fascinating.",
  "You make ordinary moments feel special.",
  "You deserve every beautiful thing life has to offer.",
  "Kateryna, your eyes have a sparkle all their own.",
  "You are clever, capable, and wonderfully unique.",
  "Your sense of humour is absolutely delightful.",
  "You make people feel seen and appreciated.",
  "There is something truly special about your presence.",
  "Kateryna, you are stronger than you give yourself credit for.",
  "Your ideas deserve to be heard.",
  "You have a heart full of warmth.",
  "You look lovely when you're just being yourself.",
  "Your confidence is beautiful.",
  "You make kindness look effortless.",
  "Your creativity is one of your superpowers, Kateryna.",
  "You bring a little sunshine wherever you go.",
  "There is so much more to admire about you than you realise.",
  "Your smile could brighten the rainiest day.",
  "You have a wonderful way of seeing the world.",
  "You are thoughtful in the sweetest ways.",
  "Your personality is simply lovely.",
  "You are one of a kind.",
  "The world is brighter with you in it, Kateryna.",
  "Your determination is something to admire.",
  "You have such an elegant way about you.",
  "You are absolutely worth getting to know.",
  "Kateryna, your mind is as beautiful as your smile.",
  "You make the people around you feel lucky.",
  "You are wonderfully authentic.",
  "Your imagination is a beautiful thing.",
  "You have a smile that's impossible not to smile back at.",
  "You are full of little surprises and big talents.",
  "Your compassion makes a difference.",
  "You are incredibly easy to admire, Kateryna.",
  "Your energy makes good days even better.",
  "Your intelligence shines through in everything you do.",
  "You have a naturally charming presence.",
  "You are brave enough to be yourself.",
  "Your happiness looks beautiful on you.",
  "You make conversations worth remembering.",
  "You are thoughtful, bright, and genuinely lovely.",
  "Your resilience is quietly remarkable.",
  "You have a beautiful way of making others feel comfortable.",
  "You are more talented than you think.",
  "Your little quirks make you even more wonderful.",
  "Kateryna, you are the kind of friend people treasure.",
  "Your beauty goes far beyond appearances.",
  "You notice little things that others miss.",
  "Your passion is contagious.",
  "You have a lovely sense of style.",
  "You deserve to feel proud of who you are.",
  "You make being yourself look beautiful.",
  "Your thoughtfulness never goes unnoticed.",
  "You are a wonderful combination of sweet and strong.",
  "Your laughter makes the moment better.",
  "Kateryna, you have a bright mind and a gentle heart.",
  "Your kindness is the kind that stays with people.",
  "You are beautiful without even trying, Kateryna.",
  "Your perspective is refreshing.",
  "You handle challenges with admirable courage.",
  "Kateryna, you have a gift for making people smile.",
  "You are more than enough, exactly as you are.",
  "Your dreams are just as lovely as your heart.",
  "You are a walking reminder that good people exist.",
  "Your enthusiasm is a joy to be around.",
  "You have so many reasons to believe in yourself.",
  "You are effortlessly lovely in your own way.",
  "Your clever little observations always stand out.",
  "You make friendship feel like a little blessing.",
  "Your patience is a quiet kind of strength.",
  "You have a beautiful authenticity that cannot be copied.",
  "Your presence turns simple moments into memories.",
  "You are capable of wonderful things, Kateryna.",
  "Your smile is a little work of art.",
  "You have a warm and welcoming spirit.",
  "Your intelligence makes conversations so interesting.",
  "You deserve compliments on the good days and the hard ones.",
  "You have a way of making the world feel less serious.",
  "Your personality is even prettier than your prettiest outfit.",
  "You are sweet without losing your strength.",
  "Your curiosity makes every conversation an adventure.",
  "You are a beautiful person with a beautiful heart.",
  "Your efforts matter more than you know.",
  "You make life feel a little more colourful.",
  "Your uniqueness is something to celebrate.",
  "You are incredibly good at being you.",
  "Your honesty is a wonderful quality.",
  "You have a brilliant mind and so much potential.",
  "Kateryna, you deserve a day as lovely as you are.",
  "You make the smallest moments feel meaningful.",
  "You are appreciated more than words can say.",
  "Kateryna, I am glad our paths crossed.",
  "Kateryna, never forget how beautiful, intelligent, and special you are."
];

const $ = id => document.getElementById(id);
const sky = $('message-sky');
const pause = $('pause');
const music = $('music');
const theme = $('theme');
const dialog = $('gift-dialog');
const themes = ['rose','lilac','peach','mint','blue','sunshine'];
const symbols = ['♡','✦','✿','♥','✧'];
const mobile = matchMedia('(max-width: 700px)');
const wide = matchMedia('(min-width: 1000px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let slots = [], deck = [], last = -1, paused = false, timer, language = 'en', night = false, shown = 0, dialogKind = '', surpriseIndex = -1;
let toastTimer;
const random = (min,max) => Math.random() * (max-min) + min;
const copy = {
 en: {
 heading:'A little reminder <em>for you, Kateryna.</em>', welcome:'Welcome, Kateryna. I hope this makes you smile today.',
 music:'Music',musicOn:'Music on',night:'Night',day:'Day',pause:'Pause',resume:'Resume',letter:'A secret letter',daily:'Daily note',surprise:'Surprise me',signature:'Made with a little extra love by Gustavo ♡',
 volume:'Music volume',hugCaption:'Tap for a hug ♡',hug:'A little virtual hug for you, Kateryna! ♡',hugLabel:'Receive a virtual hug from the teddy bear',close:'Close',done:'Lovely ♡',floating:'Floating compliments',
 letterTitle:'Dear Kateryna,',letterBody:["Sometimes, life gets busy and we forget how wonderful we truly are.","I made this little corner of the world just for you, to remind you how beautiful, intelligent, kind, and special you are.","Whenever you’re having a difficult day or simply need a reason to smile, you can always come back here.","Never forget how amazing you are. ♡"],
 dailyTitle:'A little note for today',surpriseTitle:'A little surprise for you',special:'A golden little reminder',audioError:'Music could not start. Tap the music button again.',
 },
 uk: {
 heading:'Маленьке нагадування <em>для тебе, Катерино.</em>', welcome:'Привіт, Катерино! Сподіваюся, це подарує тобі усмішку сьогодні.',
 music:'Музика',musicOn:'Музика увімкнена',night:'Ніч',day:'День',pause:'Пауза',resume:'Продовжити',letter:'Таємний лист',daily:'Записка дня',surprise:'Сюрприз',signature:'Створено з особливим теплом від Густаво ♡',
 volume:'Гучність музики',hugCaption:'Обійми ♡',hug:'Маленькі віртуальні обійми для тебе, Катерино! ♡',hugLabel:'Отримати віртуальні обійми від ведмедика',close:'Закрити',done:'Чудово ♡',floating:'Компліменти, що пливуть',
 letterTitle:'Дорога Катерино,',letterBody:["Іноді життя стає таким насиченим, що ми забуваємо, наскільки насправді чудові.","Я створив цей маленький куточок світу спеціально для тебе, щоб нагадувати, яка ти красива, розумна, добра й особлива.","Коли в тебе буде важкий день або просто знадобиться причина усміхнутися, ти завжди можеш повернутися сюди.","Ніколи не забувай, яка ти неймовірна. ♡"],
 dailyTitle:'Маленька записка на сьогодні',surpriseTitle:'Маленький сюрприз для тебе',special:'Золоте нагадування',audioError:'Не вдалося відтворити музику. Натисни кнопку ще раз.',
 }
};
function t(key) { return copy[language][key]; }
function compliment(index) {return (language==='uk'?ukrainian:messages)[index];}
function shuffled(array) {
 const result=[...array];
 for(let i=result.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[result[i],result[j]]=[result[j],result[i]];}
 return result;
}
function nextMessage(){
 if(!deck.length){deck=shuffled(messages.map((_,i)=>i));if(deck[deck.length-1]===last)[deck[0],deck[deck.length-1]]=[deck[deck.length-1],deck[0]];}
 return last=deck.pop();
}
function createSlots(){
 sky.replaceChildren();
 slots=Array.from({length:mobile.matches?6:wide.matches?12:9},()=>{const slot=document.createElement('div');slot.className='message-slot';sky.append(slot);return slot;});
}
function spawn(){
 if(paused)return;
 const free=slots.filter(slot=>!slot.firstChild);if(!free.length)return;
 const slot=free[Math.floor(Math.random()*free.length)];
 const card=document.createElement('article');
 const rare=(++shown%13)===0;
 card.className='compliment '+(rare?'golden':themes[Math.floor(Math.random()*themes.length)]);
 card.style.setProperty('--x',random(mobile.matches?-3:-9,mobile.matches?3:9)+'px');
 card.style.setProperty('--y',random(-3,6)+'px');
 card.style.setProperty('--angle',random(-2.2,2.2)+'deg');
 const symbol=document.createElement('span'); symbol.className='symbol';symbol.setAttribute('aria-hidden','true');symbol.textContent=rare?'✦ ♡ ✦':symbols[Math.floor(Math.random()*symbols.length)];
 if(rare)card.setAttribute('aria-label',t('special'));
 const text=document.createElement('span');text.className='compliment-text';card.dataset.index=String(nextMessage());text.textContent=compliment(Number(card.dataset.index));
 card.append(symbol,text);slot.append(card);card.addEventListener('animationend',e=>{if(e.target===card)card.remove();});
}
function start(){clearInterval(timer);timer=setInterval(spawn,mobile.matches?1700:1050);}
function rebuild(){createSlots();if(!paused){spawn();spawn();spawn();}start();}
pause.addEventListener('click',()=>{paused=!paused;sky.classList.toggle('is-paused',paused);pause.classList.toggle('paused',paused);updateLabels();if(!paused&&!sky.querySelector('.compliment'))spawn();});
mobile.addEventListener('change',rebuild);wide.addEventListener('change',rebuild);
function updateLabels(){
 document.documentElement.lang=language;
 $('heading').innerHTML=t('heading');$('welcome').textContent=t('welcome');
 $('music-label').textContent=t(music.paused?'music':'musicOn');$('volume').setAttribute('aria-label',t('volume'));
 $('theme-label').textContent=t(night?'day':'night');$('theme-icon').textContent=night?'☀':'☾';
 $('pause-label').textContent=t(paused?'resume':'pause');pause.setAttribute('aria-label',t(paused?'resume':'pause'));
 $('letter-label').textContent=t('letter');$('daily-label').textContent=t('daily');$('surprise-label').textContent=t('surprise');$('signature').textContent=t('signature');
 $('hug-bear').setAttribute('aria-label',t('hugLabel'));$('hug-caption').textContent=t('hugCaption');$('close-dialog').setAttribute('aria-label',t('close'));$('done-dialog').textContent=t('done');sky.setAttribute('aria-label',t('floating'));
 document.querySelectorAll('.lang').forEach(button=>{const active=button.dataset.lang===language;button.classList.toggle('active',active);button.setAttribute('aria-pressed',String(active));});
 document.querySelectorAll('.compliment').forEach(card=>{card.querySelector('.compliment-text').textContent=compliment(Number(card.dataset.index));if(card.classList.contains('golden'))card.setAttribute('aria-label',t('special'));});
 if(dialog.open)renderDialog(dialogKind);
}
document.querySelectorAll('.lang').forEach(b=>b.addEventListener('click',()=>{language=b.dataset.lang;updateLabels();}));
theme.addEventListener('click',()=>{night=!night;document.body.classList.toggle('night',night);theme.setAttribute('aria-pressed',String(night));updateLabels();});
music.volume=Number($('volume').value);
$('volume').addEventListener('input',()=>{music.volume=Number($('volume').value);});
$('music-toggle').addEventListener('click',async()=>{if(!music.paused){music.pause();return;}try{await music.play();}catch(e){showToast(t('audioError'));}});
['play','pause','error'].forEach(event=>music.addEventListener(event,()=>{$('music-toggle').setAttribute('aria-pressed',String(!music.paused));updateLabels();if(event==='error')showToast(t('audioError'));}));
function showToast(message){clearTimeout(toastTimer);const toast=$('toast');toast.textContent=message;toast.classList.add('visible');toastTimer=setTimeout(()=>toast.classList.remove('visible'),3200);}
function hearts(x,y,count=7){
 if(reduced.matches)count=3;
 for(let i=0;i<count;i++){
  const heart=document.createElement('span');heart.className='burst-heart';heart.textContent=i%3===0?'✦':i%2===0?'♡':'♥';
  heart.style.left=x+'px';heart.style.top=y+'px';heart.style.setProperty('--dx',random(-105,105)+'px');heart.style.setProperty('--dy',random(-120,-24)+'px');heart.style.setProperty('--r',random(-45,45)+'deg');heart.style.setProperty('--heart-size',random(15,28)+'px');
  $('heart-layer').append(heart);heart.addEventListener('animationend',()=>heart.remove(),{once:true});setTimeout(()=>heart.remove(),1500);
 }
}
document.addEventListener('pointerdown',e=>{if(e.target.closest('button,input,dialog'))return;hearts(e.clientX,e.clientY);});
$('hug-bear').addEventListener('click',e=>{const rect=e.currentTarget.getBoundingClientRect();hearts(rect.x+rect.width/2,rect.y+rect.height/2,16);e.currentTarget.classList.remove('hugging');void e.currentTarget.offsetWidth;e.currentTarget.classList.add('hugging');showToast(t('hug'));});
function seedPetals(){
 const layer=$('petals');
 for(let i=0;i<17;i++){
  const petal=document.createElement('span');petal.className='petal';petal.style.left=random(0,100)+'%';petal.style.setProperty('--fall-time',random(12,24)+'s');petal.style.animationDelay=random(-24,0)+'s';petal.style.setProperty('--petal-size',random(7,15)+'px');petal.style.setProperty('--sway',random(-80,80)+'px');layer.append(petal);
 }
}
function dayIndex(){const now=new Date();const day=Math.floor(Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000);return ((day%messages.length)+messages.length)%messages.length;}
const surprises={
 en:["Kateryna, if I could send you a pocketful of sunshine, I would send enough to brighten your whole week.","Some people make life softer just by being in it. You're one of those people.","I hope you never forget how much good you bring into the world.","You deserve a million little reasons to smile, and I hope this is one of them.","Here is a tiny reminder from someone who is very glad to know you."],
 uk:["Катерино, якби я міг надіслати тобі жменьку сонечка, я б надіслав стільки, щоб осяяти весь твій тиждень.","Деякі люди роблять життя ніжнішим просто своєю присутністю. Ти одна з них.","Сподіваюся, ти ніколи не забудеш, скільки добра приносиш у світ.","Ти заслуговуєш на мільйон маленьких приводів для усмішки. Сподіваюся, цей — один із них.","Ось маленьке нагадування від того, хто дуже радий знати тебе."]
};
function renderDialog(kind){
 const box=$('gift-content');box.replaceChildren();let content=[];
 if(kind==='letter'){
  $('gift-icon').textContent='✉';$('gift-title').textContent=t('letterTitle');content=t('letterBody');
  content.forEach(line=>{const p=document.createElement('p');p.textContent=line;box.append(p);});
  const sign=document.createElement('p');sign.className='letter-signature';sign.textContent='— Gustavo';box.append(sign);
 }else{
  $('gift-icon').textContent=kind==='daily'?'☀':'✧';$('gift-title').textContent=t(kind==='daily'?'dailyTitle':'surpriseTitle');
  const p=document.createElement('p');p.className='special-message';p.textContent=kind==='daily'?compliment(dayIndex()):surprises[language][surpriseIndex];box.append(p);
 }
}
function openGift(kind){dialogKind=kind;if(kind==='surprise'){let index=Math.floor(Math.random()*surprises.en.length);if(index===surpriseIndex)index=(index+1)%surprises.en.length;surpriseIndex=index;}renderDialog(kind);dialog.showModal();}
['letter','daily','surprise'].forEach(kind=>$(kind).addEventListener('click',()=>openGift(kind)));
$('close-dialog').addEventListener('click',()=>dialog.close());$('done-dialog').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)dialog.close();}});
seedPetals();updateLabels();rebuild();
