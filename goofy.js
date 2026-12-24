(()=>{
const page=document.body.dataset.page||'index',main=document.querySelector('main');if(!main)return;
const pick=a=>a[Math.random()*a.length|0];
const card=(h,b)=>`<div class="g-card"><h3>${h}</h3>${b}</div>`;
const add=(title,cards)=>main.insertAdjacentHTML('beforeend',`<section class="g-sec"><div class="wrap"><h2>${title}</h2><div class="g-grid">${cards}</div></div></section>`);
const tips={
programs:['Pick like a snack','Try one programme first. You can go back for seconds.','Bring a buddy','Two nervous people make one brave pair.'],
projects:['Name your file properly','“final_v7_REAL_last” is a cry for help.','Ask early','A question on day one beats a mystery on day ten.'],
nutrients:['Teach a potato','If you can explain it to a potato, you can explain it to a panel.','One idea a day','Small bites, happy brain.'],
startup:['The grandma test','Pitch it to grandma. If she offers snacks instead of questions, simplify.','Problem first','Fall in love with the problem, not your logo.'],
immersion:['Pack smart','Comfy shoes, charger, curiosity. Leave the stage fright at home.','Say hi first','The person next to you is also pretending to check their phone.'],
quests:['XP is real (to us)','Finish one quest before your chai gets cold.','No rage quitting','A shaky attempt still counts as an attempt.'],
booth:['Breathe','In for four, out for four. Then unleash the words.','Um counter','Swap one “umm” for a pause and look very wise.'],
streak:['Feed the streak','It is a tiny dragon that eats daily practice.','Missed a day?','Dramatically sigh, then start again.'],
circles:['Find your people','Introverts welcome. Extroverts, please share the mic.','Cheer loudly','Clap for others and they clap back.'],
gallery:['Spot the nerves','Everyone in these frames started somewhere.','Your turn','There is room on this wall for your face.'],
announcements:['Read to the end','The date is usually hiding down there.','Set a reminder','Future you says thank you.'],
committee:['They are human','Yes, you can just message and ask.','Want in?','Show up, help out, repeat.'],
impact:['Tell the story','Numbers are nice. A person who found their voice is nicer.','Spread it','Bring one friend. Start a chain reaction.'],
colleges:['Before you invite us','Note your campus, likely dates and student interests.','Bonus points','A working projector. A legendary thing.'],
companies:['Before you write','Note your goal, audience and timeline.','Plain words win','Leave “synergy” in the drawer.'],
contact:['Good first message','Who you are, what you need, by when.','No pigeons','Sadly we cannot accept mail by bird.']};
if(tips[page]){const t=tips[page];add('Mikey’s unsolicited advice',card(t[0],`<p>${t[1]}</p>`)+card(t[2],`<p>${t[3]}</p>`))}
if(page==='index'){add('The silly corner (serious practice inside)',
card('Wheel of yapping','<p>Speak on this for 30 seconds. No escape.</p><p class="g-out" id="gt" aria-live="polite">Your topic is hiding.</p><button class="btn" id="gs">Spin a topic</button>')+
card('Stage-fright-o-meter','<label for="gr">How wobbly are your knees?</label><input id="gr" type="range" min="0" max="4" value="2"><p class="g-out" id="gm" aria-live="polite">Mild jelly. Very normal.</p>')+
card('Excuse smasher','<p>Press for a comeback to your favourite excuse.</p><p class="g-out" id="ge" aria-live="polite">“I’ll join next week…”</p><button class="btn alt" id="gx">Smash it</button>'));
add('Questions people whisper',card('Before joining','<details><summary>What if I forget my words?</summary><p>Pause, smile, say your last point again. It looks planned.</p></details><details><summary>My English is not perfect.</summary><p>Practice is for practising. Clear beats fancy.</p></details><details><summary>Is it really free?</summary><p>The community is free. Some special programmes may have a fee, so check the programme details.</p></details>')+
card('A 5-minute warm-up','<ol><li>Yawn like a lion.</li><li>Say “red lorry, yellow lorry” five times.</li><li>Stand tall like you own the canteen.</li><li>Describe your breakfast like a movie trailer.</li></ol>'));
const $=i=>document.getElementById(i);
$('gs').onclick=()=>$('gt').textContent=pick(['Why samosas deserve a national holiday','Convince us your pillow is a life coach','Should Mondays be cancelled?','Sell a pen to a cat','Your phone’s 1% battery speaks','The case for nap periods in college','If autos could talk','Pineapple on dosa: genius or crime?']);
$('gr').oninput=e=>$('gm').textContent=['Ice cold. Go mentor someone!','Tiny butterflies. Cute.','Mild jelly. Very normal.','Full jelly. Start with one sentence.','Earthquake knees. Bring a friend and just watch first.'][e.target.value];
$('gx').onclick=()=>$('ge').textContent=pick(['“I’m shy.” Perfect, shy people prepare well.','“No time.” It is 30 seconds.','“I’ll sound silly.” Welcome, so do we.','“I’m not ready.” Nobody ever is. Go!'])}
document.body.insertAdjacentHTML('beforeend','<div id="bubble" role="status" hidden></div><button id="mikey" aria-label="Get a tip from Mikey the mic">🎤</button>');
const m=document.getElementById('mikey'),b=document.getElementById('bubble');let t;
m.onclick=()=>{b.hidden=false;b.textContent=pick(['Hi, I’m Mikey. I only scream a little.','You miss 100% of the speeches you don’t give.','Drink water. Your voice lives there.','Umm… is my catchphrase. Don’t copy me.','Stand tall. Wobble later.']);clearTimeout(t);t=setTimeout(()=>b.hidden=true,4000);
if(!matchMedia('(prefers-reduced-motion:reduce)').matches){const r=m.getBoundingClientRect();for(let i=0;i<10;i++){const s=document.createElement('span');s.className='pop';s.textContent=pick(['✨','🎉','💬','⭐']);s.style.cssText=`left:${r.x+20}px;top:${r.y}px;--x:${Math.random()*-220}px;--y:${Math.random()*-220}px`;document.body.append(s);setTimeout(()=>s.remove(),900)}}};
})();
(()=>{
const hero=document.querySelector('.hero')||document.querySelector('main>section');
if(hero){const w='🎤 Speak up · Wobble proudly · Clap loudly · Try again ✨ '.repeat(4);hero.insertAdjacentHTML('afterend',`<div class="marq" aria-hidden="true"><div><span>${w}</span><span>${w}</span></div></div>`)}
if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;
document.querySelectorAll('.card,.g-card').forEach(el=>{el.onpointermove=e=>{const r=el.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;el.style.transform=`perspective(600px) rotateY(${x*16}deg) rotateX(${-y*16}deg) scale(1.04)`};el.onpointerleave=()=>el.style.transform=''});
const s=document.querySelector('.stack');let last=0;
addEventListener('pointermove',e=>{if(s)s.style.transform=`perspective(900px) rotateY(${(e.clientX/innerWidth-.5)*18}deg) rotateX(${(.5-e.clientY/innerHeight)*12}deg)`;
if(e.pointerType==='mouse'&&Date.now()-last>45){last=Date.now();const d=document.createElement('i');d.className='trail';d.style.cssText=`left:${e.clientX+8}px;top:${e.clientY+8}px`;document.body.append(d);setTimeout(()=>d.remove(),600)}});
const io=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)return;io.unobserve(x.target);x.target.animate([{opacity:0,translate:'0 50px',rotate:'x 40deg'},{opacity:1,translate:'0 0',rotate:'x 0deg'}],{duration:700,easing:'cubic-bezier(.2,1.4,.4,1)'})}),{threshold:.15});
document.querySelectorAll('.card,.g-card').forEach(el=>io.observe(el));
})();
(()=>{const f=document.querySelector('footer'),m=document.getElementById('mikey');if(f&&m)new IntersectionObserver(([e])=>{m.hidden=e.isIntersecting;if(e.isIntersecting)document.getElementById('bubble').hidden=true}).observe(f)})();
