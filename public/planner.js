/* EventVerse Event Planner: page behaviour (vendors, packages, invites, planner, 3D stage). */
{
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const inr=n=>'₹'+Math.round(n).toLocaleString('en-IN');
const lakh=n=>n>=10000000?'₹'+(n/10000000).toLocaleString('en-IN',{maximumFractionDigits:2})+' Cr':n>=100000?'₹'+(n/100000).toLocaleString('en-IN',{maximumFractionDigits:1})+' lakh':inr(n);
const pd=s=>{const [y,m,d]=String(s).split('-').map(Number);return new Date(y,(m||1)-1,d||1)};
const fd=(s,o)=>pd(s).toLocaleDateString('en-IN',o||{weekday:'short',day:'numeric',month:'short',year:'numeric'});
const ft=t=>{if(!t)return'';let [h,m]=t.split(':').map(Number);const ap=h>=12?'pm':'am';h=h%12||12;return h+':'+String(m).padStart(2,'0')+' '+ap};
const opt=(v,t,sel)=>`<option value="${esc(v)}"${sel?' selected':''}>${esc(t)}</option>`;

/* ---------- data ---------- */
const GRP={
 wed:{name:'Shaadi & family',kick:'शुभ विवाह',kickHi:1,intro:'With the blessings of our elders, {h} request the pleasure of your company at the',join:'of',scene:'mandap',lead:'Halls, caterers, decorators and pandit ji for every function, with invites, RSVPs and QR gate passes.'},
 cel:{name:'Birthdays & parties',kick:'Let us celebrate',intro:'{h} invite you to the',join:'for',scene:'party',lead:'Venues, cakes, balloon decor, DJs and anchors for birthdays, kids parties, cocktail nights and reunions.'},
 corp:{name:'Corporate',kick:'You are invited',intro:'{h} invite you to the',join:'',scene:'corp',lead:'Ballrooms, stage and LED walls, emcees, badges and QR check-in for conferences, launches and award nights.'},
 show:{name:'Concerts & fests',kick:'Live on stage',intro:'{h} present the',join:'',scene:'concert',lead:'Grounds, line arrays, crowd security and ticket tiers with QR entry for concerts, comedy shows and college fests.'},
 puja:{name:'Puja & festivals',kick:'शुभ आमंत्रण',kickHi:1,intro:'{h} humbly invite you and your family to the',join:'',scene:'mandap',lead:'Pandit ji, samagri, bhajan mandli, tent and prasad for griha pravesh, jagran, garba and Diwali melas.'}};
const GK=Object.keys(GRP);
const CATS=[{id:'venue',name:'Venue'},{id:'caterer',name:'Caterer'},{id:'decor',name:'Decorator'},{id:'av',name:'Sound, light & stage'},{id:'music',name:'DJ, band & artists'},{id:'photo',name:'Photo & video'},{id:'host',name:'Anchor & emcee'},{id:'makeup',name:'Makeup & mehendi'},{id:'pandit',name:'Pandit ji'},{id:'cake',name:'Cakes & desserts'},{id:'print',name:'Badges, merch & print'},{id:'security',name:'Security & staff'}];
const CB=Object.fromEntries(CATS.map(c=>[c.id,c]));
const FNS=[
 {id:'roka',g:'wed',name:'Roka & sagai',dv:'सगाई',needs:['venue','caterer','decor','photo','pandit']},
 {id:'haldi',g:'wed',name:'Haldi',dv:'हल्दी',needs:['decor','music','photo']},
 {id:'mehendi',g:'wed',name:'Mehendi',dv:'मेहंदी',needs:['makeup','decor','music']},
 {id:'sangeet',g:'wed',name:'Sangeet',dv:'संगीत',needs:['venue','music','av','decor','caterer','host']},
 {id:'shaadi',g:'wed',name:'Shaadi',dv:'शुभ विवाह',needs:['venue','caterer','decor','pandit','photo','makeup','music']},
 {id:'reception',g:'wed',name:'Reception',dv:'स्वागत समारोह',needs:['venue','caterer','decor','photo','music','cake']},
 {id:'anniv',g:'wed',name:'Anniversary',dv:'वर्षगाँठ',needs:['venue','caterer','music','cake']},
 {id:'birthday',g:'cel',name:'Birthday party',dv:'जन्मदिन',needs:['venue','caterer','decor','cake','music','host']},
 {id:'kids',g:'cel',name:'Kids party',needs:['decor','cake','host','photo']},
 {id:'godh',g:'cel',name:'Godh bharai',dv:'गोद भराई',needs:['decor','caterer','pandit','photo']},
 {id:'cocktail',g:'cel',name:'Cocktail night',needs:['venue','caterer','music','av']},
 {id:'reunion',g:'cel',name:'Farewell & reunion',needs:['venue','caterer','music','host','print']},
 {id:'conf',g:'corp',name:'Conference',needs:['venue','av','caterer','host','print','photo','security']},
 {id:'launch',g:'corp',name:'Product launch',needs:['venue','av','decor','photo','host','print']},
 {id:'offsite',g:'corp',name:'Team offsite',needs:['venue','caterer','host','print']},
 {id:'awards',g:'corp',name:'Award night',needs:['venue','av','decor','host','caterer','photo']},
 {id:'annual',g:'corp',name:'Annual day',needs:['venue','av','music','caterer','host','print']},
 {id:'concert',g:'show',name:'Concert',needs:['venue','av','music','security','print','photo']},
 {id:'comedy',g:'show',name:'Comedy show',needs:['venue','av','print','host']},
 {id:'fest',g:'show',name:'College fest',needs:['venue','av','music','security','print','caterer','host']},
 {id:'dj',g:'show',name:'DJ night',needs:['venue','av','music','security']},
 {id:'run',g:'show',name:'Marathon & run',needs:['print','security','photo','av','caterer']},
 {id:'griha',g:'puja',name:'Griha pravesh',dv:'गृह प्रवेश',needs:['pandit','caterer','decor']},
 {id:'katha',g:'puja',name:'Satyanarayan katha',dv:'सत्यनारायण कथा',needs:['pandit','caterer','decor']},
 {id:'jagran',g:'puja',name:'Jagran & chowki',dv:'जागरण',needs:['music','av','decor','caterer','pandit']},
 {id:'garba',g:'puja',name:'Navratri garba',dv:'नवरात्रि गरबा',needs:['venue','av','music','security','print']},
 {id:'diwali',g:'puja',name:'Diwali mela',dv:'दीपावली मेला',needs:['venue','decor','av','caterer','security']}];
const FB=Object.fromEntries(FNS.map(f=>[f.id,f]));
const V=[
 {id:1,c:'venue',n:'Shubh Mangal Banquets',city:'Delhi',p:1100,u:'per plate',d:'AC hall for 600 guests, bridal suite, parking for 150 cars.'},
 {id:2,c:'venue',n:'Neem Tree Farmhouse',city:'Delhi',p:250000,u:'per day',d:'Open lawn for 1,000 guests with 20 rooms for family stay.'},
 {id:3,c:'venue',n:'Ganga View Lawns',city:'Varanasi',p:180000,u:'per day',d:'Riverside lawn for 800, generator backup, tent included.'},
 {id:17,c:'venue',n:'The Aerocity Ballroom',city:'Delhi',p:320000,u:'per day',d:'Ballroom for 800 theatre style, built-in AV and two breakout rooms.'},
 {id:18,c:'venue',n:'Skyline Rooftop',city:'Mumbai',p:120000,u:'per evening',d:'Rooftop for 150 with sea view, bar licence and a DJ booth.'},
 {id:19,c:'venue',n:'Lakeside Arena Grounds',city:'Pune',p:450000,u:'per day',d:'Open ground for 8,000 standing, power supply and green rooms.'},
 {id:15,c:'venue',n:'Sapphire Convention',city:'Bengaluru',p:1400,u:'per plate',d:'Two halls for 350 and 900 guests, valet parking.'},
 {id:4,c:'caterer',n:'Annapurna Caterers',city:'Varanasi',p:650,u:'per plate',d:'Pure veg thali, live chaat and jalebi counters, prasad bhojan.'},
 {id:5,c:'caterer',n:'Rasoi Royale',city:'Delhi',p:950,u:'per plate',d:'Veg and non-veg, Mughlai and Punjabi counters, served by staff.'},
 {id:16,c:'caterer',n:'Mehfil Caterers',city:'Hyderabad',p:800,u:'per plate',d:'Hyderabadi biryani, haleem in season, veg menu available.'},
 {id:20,c:'caterer',n:'Boxed & Co Corporate Catering',city:'Bengaluru',p:450,u:'per plate',d:'Hi-tea, working lunches and boxed meals for 50 to 2,000.'},
 {id:6,c:'decor',n:'Genda Phool Decor',city:'Jaipur',p:85000,u:'per event',d:'Marigold mandap, stage backdrop, entry gate and lighting.'},
 {id:7,c:'decor',n:'Kalash Tent & Decor',city:'Lucknow',p:60000,u:'per event',d:'Shamiana, seating, puja and haldi setups with drapes.'},
 {id:21,c:'decor',n:'Pop & Party Balloons',city:'Delhi',p:15000,u:'per event',d:'Balloon arches, theme backdrops and kids party setups.'},
 {id:22,c:'av',n:'Lumen Sound & Light',city:'Delhi',p:150000,u:'per day',d:'Line array, moving heads, LED wall and stage up to 40 × 24 ft.'},
 {id:23,c:'av',n:'Echo AV Rentals',city:'Pune',p:60000,u:'per day',d:'Projectors, wireless mics and conference sound for up to 500.'},
 {id:12,c:'music',n:'Dhol Baaje Crew',city:'Delhi',p:25000,u:'per night',d:'DJ with sound and lights, two dhol players for the baraat.'},
 {id:14,c:'music',n:'Sur Sangam Band',city:'Lucknow',p:35000,u:'per night',d:'Live band for sangeet and corporate evenings, shehnai on request.'},
 {id:24,c:'music',n:'Bhakti Sur Mandli',city:'Varanasi',p:21000,u:'per night',d:'Jagran and chowki bhajans with tabla, dholak and harmonium.'},
 {id:8,c:'photo',n:'Frame by Frame Studio',city:'Mumbai',p:45000,u:'per day',d:'Candid and traditional, drone shots, 40-page album.'},
 {id:9,c:'photo',n:'Lal Dupatta Films',city:'Delhi',p:60000,u:'per day',d:'Two photographers, a cinematic film and a same-day teaser.'},
 {id:25,c:'photo',n:'Stagecraft Media',city:'Bengaluru',p:70000,u:'per day',d:'Event coverage, live streaming and same-day highlight reels.'},
 {id:26,c:'host',n:'MicDrop Anchors',city:'Mumbai',p:30000,u:'per event',d:'Bilingual emcees for sangeets, award nights and college fests.'},
 {id:11,c:'makeup',n:'Glow Up Bridal Studio',city:'Pune',p:18000,u:'per look',d:'HD makeup, hair and draping, trial session included.'},
 {id:10,c:'makeup',n:'Heena by Meena',city:'Jaipur',p:11000,u:'per bride',d:'Full hands and feet for the bride, guests at ₹300 each.'},
 {id:13,c:'pandit',n:'Kashi Vedic Puja Seva',city:'Varanasi',p:11000,u:'per puja',d:'Vivah, griha pravesh and satyanarayan katha, samagri included.'},
 {id:27,c:'cake',n:'Sugar Bloom Cakes',city:'Delhi',p:2200,u:'per kg',d:'Tiered and theme cakes, eggless options and dessert tables.'},
 {id:28,c:'print',n:'Inkwell Print & Merch',city:'Delhi',p:25000,u:'per order',d:'Badges, lanyards, standees, tees and wedding card printing.'},
 {id:29,c:'security',n:'Shield Event Security',city:'Delhi',p:1800,u:'per guard',d:'Trained guards, bouncers and gate frisking, one guard per 150 guests.'}];
const VB=Object.fromEntries(V.map(v=>[v.id,v]));
const CITIES=[...new Set(V.map(v=>v.city))].sort();
const PKS={
 wed:[{n:'Intimate',g:'Up to 150 guests · 2 functions',p:850000,inc:['Banquet hall or lawn for the shaadi','Veg menu with live counters','Mandap and stage decor','One photographer, edited album','Digital invite and QR guest passes']},
  {n:'Grand',tag:'Suits most families',g:'300 to 500 guests · 4 functions',p:2400000,inc:['Venue for sangeet, shaadi and reception','Veg and non-veg counters','Haldi, mehendi and mandap decor','Candid photos and a wedding film','Bridal makeup and mehendi artist','A planner on the wedding day']},
  {n:'Royal',g:'Up to 1,200 guests · 5 functions',p:6500000,inc:['Palace or farmhouse with family rooms','Chef-led menu across all functions','Floral design for every function','Cinematic film, drone and teaser','A dedicated planner from roka to vidaai']}],
 cel:[{n:'Home party',g:'Up to 30 guests',p:35000,inc:['Balloon backdrop and table decor','2 kg theme cake','Snacks and dinner for 30','Two hours of photography']},
  {n:'Banquet party',tag:'Most booked',g:'Up to 100 guests',p:180000,inc:['Party hall for the evening','Buffet with live counters','Theme decor and photo booth','DJ and an anchor for games','Tiered cake and return gifts']},
  {n:'Theme bash',g:'Up to 250 guests',p:600000,inc:['Rooftop or lawn venue','Custom theme with entry tunnel','Live counters and mocktail bar','DJ plus a live artist','Photo and video with a reel']}],
 corp:[{n:'Meetup',g:'Up to 80 attendees',p:250000,inc:['Hall with projector and mics','Hi-tea and working lunch','Branded standees and badges','Photographer for half a day']},
  {n:'Conference',tag:'Most booked',g:'Up to 400 attendees',p:1800000,inc:['Hotel ballroom and two breakouts','Stage with LED wall and sound','Lunch and two tea breaks','Emcee, badges and QR check-in desk','Coverage and a highlight film']},
  {n:'Summit',g:'Up to 1,500 attendees',p:7500000,inc:['Convention centre with five halls','Main stage with LED and live stream','VIP lounge and speaker hospitality','Security, medical and staffing','Merch kits for every attendee']}],
 show:[{n:'Club gig',g:'Up to 300 tickets',p:300000,inc:['Club or rooftop venue','Sound, lights and DJ booth','Ticket tiers with QR entry','Bouncers at the door']},
  {n:'Campus fest',tag:'Most booked',g:'Up to 3,000 passes',p:2200000,inc:['Open-ground stage and line array','Pro-show artist coordination','Passes, wristbands and QR gates','Security and volunteers','Food stalls and an anchor']},
  {n:'Arena show',g:'Up to 15,000 tickets',p:18000000,inc:['Stadium or arena hire','Truss, LED and moving heads','Artist hospitality and green rooms','Tiered ticketing with fan pit','Crowd management and medical']}],
 puja:[{n:'Ghar ki puja',g:'Up to 50 guests',p:25000,inc:['Pandit ji with full samagri','Flower decor at home','Prasad bhojan for 50']},
  {n:'Jagran & chowki',tag:'Most booked',g:'Up to 300 guests',p:160000,inc:['Tent, stage and darbar decor','Bhajan mandli for the night','Sound and lights','Langar and prasad']},
  {n:'Garba night',g:'Up to 2,000 passes',p:1400000,inc:['Open ground with garba ring','Live dhol and singers','Stage, lights and sound','Passes with QR entry','Security and food stalls']}]};
const TPL={
 wed:{sh:{venue:.33,caterer:.28,decor:.14,photo:.08,makeup:.04,music:.04,pandit:.02,print:.01},
  sched:[{fn:'haldi',off:-2,t:'10:00',at:'At home'},{fn:'mehendi',off:-2,t:'16:00',at:'At home'},{fn:'sangeet',off:-1,t:'19:00'},{fn:'shaadi',off:0,t:'20:00'},{fn:'reception',off:2,t:'19:30'}]},
 cel:{sh:{venue:.25,caterer:.3,decor:.15,cake:.06,music:.08,photo:.06,host:.03,print:.01},
  sched:[{n:'Guests arrive, welcome drinks',t:'19:00',cats:['venue','caterer']},{n:'Games with the anchor',t:'19:45',cats:['host','music']},{n:'Cake cutting',t:'20:30',cats:['cake','photo']},{n:'Dinner and dance floor',t:'21:00',cats:['caterer','music']}]},
 corp:{sh:{venue:.3,caterer:.22,av:.18,print:.08,photo:.05,host:.04,security:.03,decor:.04},
  sched:[{n:'Registration and QR check-in',t:'09:00',cats:['print','security']},{n:'Keynote',t:'10:00',cats:['av','host']},{n:'Panels and breakouts',t:'11:30',cats:['venue','av']},{n:'Lunch and networking',t:'13:30',cats:['caterer']},{n:'Awards and closing',t:'17:00',cats:['decor','photo']}]},
 show:{sh:{venue:.2,av:.3,music:.2,security:.08,print:.05,photo:.04,decor:.04,caterer:.03},
  sched:[{n:'Sound check',t:'15:00',cats:['av']},{n:'Gates open',t:'17:30',cats:['security','print']},{n:'Opening act',t:'18:30',cats:['music']},{n:'Headliner',t:'20:00',cats:['photo','venue']},{n:'Exit and clearance',t:'22:30',cats:['caterer']}]},
 puja:{sh:{pandit:.15,caterer:.35,decor:.18,venue:.12,music:.1,av:.04},
  sched:[{n:'Sthapana and sankalp',t:'08:00',cats:['pandit']},{n:'Puja and havan',t:'09:00',cats:['decor']},{n:'Aarti and bhajan',t:'11:30',cats:['music','av']},{n:'Prasad bhojan',t:'12:30',cats:['caterer','venue']}]}};
const amt=(v,g)=>v.u==='per plate'?v.p*g:v.u==='per guard'?v.p*Math.max(2,Math.ceil(g/150)):v.u==='per kg'?v.p*Math.max(1,Math.ceil(g/12)):v.p;
const amtNote=(v,g)=>v.u==='per plate'?`${inr(v.p)} × ${g.toLocaleString('en-IN')} plates`:v.u==='per guard'?`${Math.max(2,Math.ceil(g/150))} guards for ${g.toLocaleString('en-IN')} guests`:v.u==='per kg'?`${Math.max(1,Math.ceil(g/12))} kg for ${g.toLocaleString('en-IN')} guests`:v.u;

/* ---------- state ---------- */
const KEY='ev-all-v1';
let sv={};try{sv=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){sv={}}
const S={grp:sv.grp||'wed',cat:'all',city:'',fn:'',likeOnly:false,date:'',guests:300,
 likes:sv.likes||[1,22],pk:sv.pk||{},budgets:sv.budgets||{wed:2400000,cel:180000,corp:1800000,show:2200000,puja:160000},
 bookings:sv.bookings||[{id:'b1',v:1,fn:'shaadi',date:'2027-02-14',g:450,a:495000},{id:'b2',v:9,fn:'shaadi',date:'2027-02-14',g:450,a:60000},{id:'b3',v:12,fn:'sangeet',date:'2027-02-13',g:200,a:25000},{id:'b4',v:17,fn:'conf',date:'2027-03-18',g:400,a:320000},{id:'b5',v:22,fn:'conf',date:'2027-03-18',g:400,a:150000}],
 inv:sv.inv||{fn:'shaadi',names:'Ananya & Arjun',host:'the Sharma and Mishra families',date:'2027-02-14',time:'20:00',city:'Delhi',venue:'Shubh Mangal Banquets, Rajouri Garden',mode:'invite'},
 tiers:sv.tiers||[{id:'t1',n:'Early bird',p:499,q:200,s:200},{id:'t2',n:'General',p:799,q:600,s:342},{id:'t3',n:'VIP lounge',p:2499,q:80,s:31}],
 guests:sv.guests||[
  {id:'G101',n:'Sharma family (Mausi ji)',s:'Ladki wale',h:4,r:'yes',in:false},
  {id:'G102',n:'Verma uncle and aunty',s:'Ladke wale',h:2,r:'yes',in:true},
  {id:'G103',n:'Dubey ji family',s:'Ladki wale',h:5,r:'yes',in:false},
  {id:'G104',n:'Priya and Rohan',s:'Friends',h:2,r:'wait',in:false},
  {id:'G105',n:'Agarwal parivar, Kanpur',s:'Ladke wale',h:6,r:'wait',in:false},
  {id:'G106',n:'Office team',s:'Colleagues',h:8,r:'wait',in:false},
  {id:'G107',n:'Neha Tiwari',s:'Friends',h:1,r:'no',in:false}]};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify({grp:S.grp,likes:S.likes,pk:S.pk,budgets:S.budgets,bookings:S.bookings,inv:S.inv,tiers:S.tiers,guests:S.guests}))}catch(e){}};
const planG=()=>(FB[S.inv.fn]||FNS[4]).g;

let tt,undoFn=null;
function toast(msg,undo){$('#tmsg').textContent=msg;undoFn=undo||null;$('#tundo').hidden=!undo;$('#toast').hidden=false;clearTimeout(tt);tt=setTimeout(()=>{$('#toast').hidden=true;undoFn=null},5000)}
$('#tundo').addEventListener('click',()=>{if(undoFn)undoFn();$('#toast').hidden=true;undoFn=null});

/* ---------- 2D drawings ---------- */
let seed=11;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
function garland(x,y,len,r,delay){let s=`<g class="sw" style="animation-delay:${delay}s"><line x1="${x}" y1="${y}" x2="${x}" y2="${y+len}" stroke="#8a6a2c" stroke-width="1"/>`;let k=0;
 for(let yy=y+r+2;yy<y+len;yy+=r*1.7){const m=k%6;s+=m===2?`<circle cx="${x}" cy="${yy.toFixed(1)}" r="${r*1.05}" fill="#8e1b33"/><circle cx="${x}" cy="${yy.toFixed(1)}" r="${r*.45}" fill="#b8324d"/>`:m===5?`<circle cx="${x}" cy="${yy.toFixed(1)}" r="${r*.55}" fill="#e3c27a"/>`:`<circle cx="${x}" cy="${yy.toFixed(1)}" r="${r*.85}" fill="${m%2?'#fff6e6':'#e09a35'}"/>`;k++}
 return s+`<path d="M${x-r*.8} ${y+len} L${x} ${y+len+r*2.4} L${x+r*.8} ${y+len}Z" fill="#c9a45c"/></g>`}
function toran(el,w,step,maxLen,r){let s=`<path d="M0 5 H${w}" stroke="url(#foil)" stroke-width="3"/>`;for(let x=7;x<w;x+=14)s+=`<ellipse cx="${x}" cy="15" rx="3.6" ry="10" fill="${x%28<14?'#3c6b3f':'#2f5a33'}" transform="rotate(${x%28<14?7:-7} ${x} 15)"/>`;for(let x=step/2;x<w;x+=step)s+=garland(x,7,maxLen*.55+rnd()*maxLen*.45,r,(rnd()*-3).toFixed(2));el.innerHTML=s}
toran($('#toran'),1200,44,88,5.6);toran($('#ctor'),600,30,56,4.2);

const LG='stroke="#e3c98d" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"';
function icon(c){switch(c){
 case'venue':return`<g ${LG}><path d="M-44 44V-4Q0-54 44-4V44M-20 44V10Q0-12 20 10V44M-56 44H56M-34-2H34"/><circle cx="0" cy="-26" r="4"/></g>`;
 case'caterer':return`<g ${LG}><circle r="44"/><circle r="34"/><circle cx="-14" cy="-12" r="10"/><circle cx="14" cy="-12" r="10"/><circle cx="0" cy="14" r="12"/></g>`;
 case'decor':{let s=`<g ${LG}>`;for(let i=0;i<8;i++)s+=`<ellipse rx="11" ry="27" cy="-22" transform="rotate(${i*45})"/>`;return s+'<circle r="9"/></g>'}
 case'av':return`<g ${LG}><rect x="-30" y="-46" width="60" height="92" rx="6"/><circle cy="-20" r="12"/><circle cy="18" r="20"/><circle cy="18" r="7"/></g>`;
 case'photo':return`<g ${LG}><rect x="-46" y="-26" width="92" height="62" rx="6"/><path d="M-18-26l6-12h24l6 12"/><circle cy="5" r="20"/><circle cy="5" r="11"/></g>`;
 case'host':return`<g ${LG}><rect x="-14" y="-46" width="28" height="48" rx="14"/><path d="M-26-10C-26 16 26 16 26-10M0 16V40M-18 40H18"/></g>`;
 case'makeup':return`<g ${LG}><path d="M2-44C34-40 38 4 10 22C-12 36-38 18-28-4C-20-20 2-16 0-2C-1 8-12 8-12 0"/><circle cx="24" cy="30" r="2.5"/><circle cx="32" cy="18" r="2.5"/><circle cx="30" cy="40" r="2.5"/></g>`;
 case'music':return`<g ${LG}><ellipse cx="-42" rx="10" ry="27"/><ellipse cx="42" rx="10" ry="27"/><path d="M-42-27H42M-42 27H42M-32-27L-14 27M-6-27L12 27M18-27L34 24"/></g>`;
 case'cake':return`<g ${LG}><rect x="-40" y="10" width="80" height="30"/><rect x="-28" y="-14" width="56" height="24"/><path d="M-12-14V-34M0-14V-38M12-14V-34"/><path d="M-40 22Q-30 30-20 22T0 22T20 22T40 22"/></g>`;
 case'print':return`<g ${LG}><rect x="-30" y="-30" width="60" height="78" rx="6"/><path d="M-12-30V-48H12V-30"/><circle cy="-4" r="12"/><path d="M-18 24H18M-12 34H12"/></g>`;
 case'security':return`<g ${LG}><path d="M0-48L38-34V0C38 24 20 40 0 48C-20 40-38 24-38 0V-34Z"/><path d="M-14 0L-4 10L16-12"/></g>`;
 default:return`<g ${LG}><path d="M-30 2C-42 32-20 52 0 52S42 32 30 2Z"/><path d="M-24-8H24V2H-24Z"/><path d="M-22-8L-38-34M0-10V-46M22-8L38-34"/><circle cy="-22" r="12"/></g>`}}
const art=v=>`<svg viewBox="0 0 320 132" aria-hidden="true"><circle cx="160" cy="68" r="58" fill="#c9a45c14" stroke="#c9a45c55"/><g transform="translate(160 70) scale(.82)">${icon(v.c)}</g></svg>`;
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.2-4.4-9.2-8.8C1.4 8.4 3.4 4.8 7 4.8c2.1 0 3.5 1.1 5 2.8 1.5-1.7 2.9-2.8 5-2.8 3.6 0 5.6 3.6 4.2 6.9-2 4.4-9.2 8.8-9.2 8.8z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
const heartOn=heart.replace('fill="none"','fill="currentColor"');

/* ---------- selects ---------- */
const evOpts=(any)=>(any?opt('',any):'')+GK.map(g=>`<optgroup label="${esc(GRP[g].name)}">${FNS.filter(f=>f.g===g).map(f=>opt(f.id,f.name)).join('')}</optgroup>`).join('');
$('#sEv').innerHTML=evOpts('Any event');$('#iFn').innerHTML=evOpts();$('#bFn').innerHTML=evOpts();$('#cEv').innerHTML=evOpts();
$('#sCat').innerHTML=opt('all','Any service')+CATS.map(c=>opt(c.id,c.name)).join('');
$('#sCity').innerHTML=opt('','Any city')+CITIES.map(c=>opt(c,c)).join('');
$('#vCity').innerHTML=opt('','All cities')+CITIES.map(c=>opt(c,c)).join('');
$('#cCity').innerHTML=CITIES.map(c=>opt(c,c,c==='Delhi')).join('')+opt('Other','Other city');
$('#sDate').value=S.inv.date;

/* ---------- group tabs (hero, events, packages) ---------- */
let set3d=()=>{};
const tabsHtml=()=>GK.map(g=>`<button class="chip" data-grp="${g}" aria-pressed="${S.grp===g}">${esc(GRP[g].name)}</button>`).join('');
function renderGroup(){$('#htabs').innerHTML=tabsHtml();$('#etabs').innerHTML=tabsHtml();$('#ptabs').innerHTML=tabsHtml();$('#heroLead').textContent=GRP[S.grp].lead;renderFns();renderPks();set3d(GRP[S.grp].scene)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-grp]');if(!b)return;if(S.grp===b.dataset.grp)return;S.grp=b.dataset.grp;save();renderGroup()});

function renderFns(){$('#fns').innerHTML=FNS.filter(f=>f.g===S.grp).map(f=>`<button class="fn" data-fn="${f.id}" aria-pressed="${S.fn===f.id}"><span class="dv"${f.dv?' lang="hi"':''}>${esc(f.dv||GRP[f.g].kick)}</span><b>${esc(f.name)}</b><small>${f.needs.map(n=>esc(CB[n].name.split(/[ ,&]/)[0])).join(' · ')}</small></button>`).join('')}

function renderPks(){$('#pk').innerHTML=PKS[S.grp].map((p,i)=>{const on=S.pk[S.grp]===i;return`<article class="pc${p.tag?' hi':''}" data-tilt="7">${p.tag?`<span class="tag">${esc(p.tag)}</span>`:''}<h3>${esc(p.n)}</h3><p class="gs">${esc(p.g)}</p><p class="pp"><small>Starting from</small><span class="nw">${lakh(p.p)}</span></p><ul>${p.inc.map(x=>`<li>${esc(x)}</li>`).join('')}</ul><div class="acts"><button class="btn ${p.tag?'gold':'line'} sm" data-pk="${i}">${on?'Budget set from this':'Use as my budget'}</button><button class="link" style="color:var(--gold2)" data-concierge>Talk to a planner</button></div></article>`}).join('')}
$('#pk').addEventListener('click',e=>{const b=e.target.closest('[data-pk]');if(!b)return;const i=+b.dataset.pk,p=PKS[S.grp][i];S.pk[S.grp]=i;S.budgets[S.grp]=p.p;save();renderPks();renderPlanner();
 toast(`${GRP[S.grp].name} budget set to ${lakh(p.p)} from the ${p.n} package.`)});

/* ---------- vendors ---------- */
function renderVendors(){
 $('#cchips').innerHTML=[{id:'all',name:'All'},...CATS].map(c=>`<button class="chip" data-cat="${c.id}" aria-pressed="${S.cat===c.id}">${esc(c.name)}</button>`).join('');
 $('#vCity').value=S.city;$('#likeOnly').textContent=`Shortlist (${S.likes.length})`;$('#likeOnly').setAttribute('aria-pressed',S.likeOnly);
 const need=S.fn?FB[S.fn].needs:null;
 const list=V.filter(v=>(S.cat==='all'||v.c===S.cat)&&(!S.city||v.city===S.city)&&(!need||need.includes(v.c))&&(!S.likeOnly||S.likes.includes(v.id)));
 const bits=[];if(S.fn)bits.push('for '+FB[S.fn].name);if(S.city)bits.push('in '+S.city);
 $('#vsum').innerHTML=`${list.length} vendor${list.length===1?'':'s'} ${esc(bits.join(' '))}, with prices shown up front. `+(S.fn?`<button class="link" id="clrFn">Show vendors for every event</button>`:'');
 $('#vgrid').innerHTML=list.length?list.map(v=>{const liked=S.likes.includes(v.id);return`<article class="vc" data-tilt="9"><div class="art"><span class="ct">${esc(CB[v.c].name)}</span>${art(v)}</div><div class="vb"><p class="vt">${esc(v.city)}</p><h3>${esc(v.n)}</h3><p class="vd">${esc(v.d)}</p><div class="vf"><p class="pr">From<b class="nw">${inr(v.p)}</b>${esc(v.u)}</p><div style="display:flex;gap:8px"><button class="ic" data-like="${v.id}" aria-pressed="${liked}" aria-label="${liked?'Remove from':'Add to'} shortlist: ${esc(v.n)}">${liked?heartOn:heart}</button><button class="btn dark sm" data-book="${v.id}">Book</button></div></div></div></article>`}).join(''):`<div class="empty"><p>No vendor matches these filters yet.</p><button class="btn dark sm" id="clrAll" style="margin-top:14px">Clear filters</button></div>`}
$('#fns').addEventListener('click',e=>{const b=e.target.closest('[data-fn]');if(!b)return;S.fn=S.fn===b.dataset.fn?'':b.dataset.fn;S.cat='all';renderFns();renderVendors();if(S.fn)$('#vendors').scrollIntoView()});
$('#vendors').addEventListener('click',e=>{
 const c=e.target.closest('[data-cat]'),l=e.target.closest('[data-like]'),b=e.target.closest('[data-book]');
 if(c){S.cat=c.dataset.cat;renderVendors()}
 else if(l){const id=+l.dataset.like;S.likes=S.likes.includes(id)?S.likes.filter(x=>x!==id):[...S.likes,id];save();renderVendors()}
 else if(b)openBook(+b.dataset.book);
 else if(e.target.id==='clrFn'){S.fn='';renderFns();renderVendors()}
 else if(e.target.id==='clrAll'){S.fn='';S.cat='all';S.city='';S.likeOnly=false;renderFns();renderVendors()}
 else if(e.target.id==='likeOnly'){S.likeOnly=!S.likeOnly;renderVendors()}});
$('#vCity').addEventListener('change',e=>{S.city=e.target.value;renderVendors()});
$('#sform').addEventListener('submit',e=>{e.preventDefault();S.fn=$('#sEv').value;S.cat=$('#sCat').value;S.city=$('#sCity').value;S.date=$('#sDate').value;S.guests=Math.max(1,+$('#sGuests').value||300);
 if(S.fn&&FB[S.fn].g!==S.grp){S.grp=FB[S.fn].g;save();renderGroup()}else renderFns();renderVendors();$('#vendors').scrollIntoView()});

/* ---------- booking ---------- */
let bv=null;
function est(){const g=Math.max(1,+$('#bGuests').value||0);const a=amt(bv,g);$('#bEst').innerHTML=`Estimated <b class="nw">${inr(a)}</b> <span class="nw">(${esc(amtNote(bv,g))})</span>`;return a}
function openBook(id){bv=VB[id];$('#bkCat').textContent=CB[bv.c].name+' · '+bv.city;$('#bk-h').textContent=bv.n;
 const pf=FB[S.inv.fn];const fn=S.fn&&FB[S.fn].needs.includes(bv.c)?S.fn:pf&&pf.needs.includes(bv.c)?pf.id:(FNS.find(f=>f.g===S.grp&&f.needs.includes(bv.c))||FNS.find(f=>f.needs.includes(bv.c))).id;
 $('#bFn').value=fn;$('#bDate').value=S.date||S.inv.date;$('#bGuests').value=S.guests;est();$('#bookDlg').showModal()}
$('#bGuests').addEventListener('input',est);
$('#bform').addEventListener('submit',e=>{e.preventDefault();const a=est();const nb={id:'b'+Date.now(),v:bv.id,fn:$('#bFn').value,date:$('#bDate').value,g:+$('#bGuests').value,a};S.bookings.push(nb);save();renderPlanner();$('#bookDlg').close();
 toast(`${bv.n} added to your ${FB[nb.fn].name} plan. Demo: nothing was sent.`,()=>{S.bookings=S.bookings.filter(b=>b.id!==nb.id);save();renderPlanner()})});
document.addEventListener('click',e=>{if(e.target.closest('[data-close]'))e.target.closest('dialog').close();
 if(e.target.closest('[data-concierge]')){$('#cEv').value=S.fn||S.inv.fn;$('#cDateIn').value=S.inv.date;$('#conDlg').showModal()}});
$('#cform').addEventListener('submit',e=>{e.preventDefault();$('#conDlg').close();toast(`Thank you, ${$('#cName').value.trim()}. Demo: no callback request was sent.`)});

/* ---------- event setup + card ---------- */
const DEF={wed:{names:'Ananya & Arjun',host:'the Sharma and Mishra families',venue:'Shubh Mangal Banquets, Rajouri Garden',city:'Delhi',time:'20:00'},
 cel:{names:"Kabir's 30th",host:'Neha and friends',venue:'Skyline Rooftop, Bandra',city:'Mumbai',time:'19:30'},
 corp:{names:'Future of Work Summit 2027',host:'Acme Technologies',venue:'The Aerocity Ballroom',city:'Delhi',time:'09:00'},
 show:{names:'Raag to Rock Live',host:'EventVerse Live',venue:'Lakeside Arena Grounds',city:'Pune',time:'18:00'},
 puja:{names:'Sharma parivar',host:'the Sharma family',venue:'Our new home, Indirapuram',city:'Ghaziabad',time:'08:00'}};
const iMap={iFn:'fn',iNames:'names',iHost:'host',iDate:'date',iTime:'time',iCity:'city',iVenue:'venue',iMode:'mode'};
for(const [id,k] of Object.entries(iMap)){$('#'+id).value=S.inv[k];$('#'+id).addEventListener('input',e=>{const old=planG();S.inv[k]=e.target.value;
 if(k==='fn'&&planG()!==old){S.inv.mode=(planG()==='show'||S.inv.fn==='conf')?'tickets':'invite';$('#iMode').value=S.inv.mode;if(S.inv.names===DEF[old].names){Object.assign(S.inv,DEF[planG()]);for(const [i2,k2] of Object.entries(iMap))$('#'+i2).value=S.inv[k2]}}
 save();renderInvite();renderGuests();renderPlanner()})}
function renderInvite(){const i=S.inv,f=FB[i.fn]||FNS[4],g=GRP[f.g];
 const k=f.dv||g.kick;$('#cDev').textContent=k;if(f.dv||g.kickHi)$('#cDev').setAttribute('lang','hi');else $('#cDev').removeAttribute('lang');
 $('#cIntro').textContent=g.intro.replace('{h}',i.host||'we');$('#cFn').textContent=f.name;$('#cJoin').textContent=g.join;$('#cJoin').hidden=!g.join;
 $('#cNames').textContent=i.names||'Your event';
 $('#cDate').textContent=i.date?fd(i.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):'Date to be fixed';$('#cTime').textContent=ft(i.time);
 $('#cVenue').textContent=[i.venue,i.city].filter(Boolean).join(', ');
 const lo=S.tiers.length?Math.min(...S.tiers.map(t=>t.p)):0;$('#cMode').textContent=i.mode==='tickets'?`Tickets from ${inr(lo)} · QR entry`:'Entry by invitation · QR pass';
 $('#copyInv').textContent=i.mode==='tickets'?'Copy event post for WhatsApp':'Copy invite text for WhatsApp'}
const invText=()=>{const i=S.inv,f=FB[i.fn]||FNS[4],g=GRP[f.g];return`${f.dv||g.kick}\n\n${g.intro.replace('{h}',i.host)} ${f.name}${g.join?' '+g.join:''} ${i.names}.\n\n${i.date?fd(i.date,{weekday:'long',day:'numeric',month:'long',year:'numeric'}):''}${i.time?', '+ft(i.time):''}\n${[i.venue,i.city].filter(Boolean).join(', ')}\n\n${i.mode==='tickets'?'Tickets: '+S.tiers.map(t=>`${t.n} ${inr(t.p)}`).join(', '):'Kindly share your RSVP and how many of you will join.'}`};
$('#copyInv').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(invText());toast('Copied. Paste it in WhatsApp.')}catch(e){toast('Copy was blocked here. Select the card text and copy it by hand.')}});

/* ---------- tickets + guests ---------- */
const RS={yes:'Coming',wait:'Not replied',no:'Not coming'};
function renderGuests(){const L=S.guests,sum=r=>L.filter(g=>g.r===r).reduce((a,g)=>a+g.h,0),yes=sum('yes'),inn=L.filter(g=>g.in).reduce((a,g)=>a+g.h,0),tk=S.inv.mode==='tickets';
 $('#tix').hidden=!tk;$('#glh').textContent=tk?'Guest list and complimentary passes':'Guest list';
 if(tk){const sold=S.tiers.reduce((a,t)=>a+t.s,0),cap=S.tiers.reduce((a,t)=>a+t.q,0),rev=S.tiers.reduce((a,t)=>a+t.s*t.p,0);
  $('#tally').innerHTML=`<div><b>${sold.toLocaleString('en-IN')}</b><span>tickets sold</span></div><div><b class="nw">${lakh(rev)}</b><span>ticket revenue</span></div><div><b>${(cap-sold).toLocaleString('en-IN')}</b><span>seats left</span></div><div><b>${inn}</b><span>passes checked in</span></div>`;
  $('#tbody').innerHTML=S.tiers.map(t=>`<tr><td data-l="Tier"><b>${esc(t.n)}</b></td><td data-l="Price" class="num">${inr(t.p)}</td><td data-l="Sold"><span class="nw">${t.s.toLocaleString('en-IN')} / ${t.q.toLocaleString('en-IN')}</span><div class="bar"><i style="width:${(t.q?t.s/t.q*100:0).toFixed(1)}%"></i></div></td><td data-l="Revenue" class="num">${inr(t.s*t.p)}</td><td data-l="Sell"><div class="tact"><button class="btn line sm" data-sell="${esc(t.id)}"${t.s>=t.q?' disabled':''}>${t.s>=t.q?'Sold out':'+1'}</button><button class="x" data-dt="${esc(t.id)}" aria-label="Remove tier ${esc(t.n)}">×</button></div></td></tr>`).join('')||`<tr><td colspan="5" class="note">No tiers yet. Add the first one below.</td></tr>`}
 else $('#tally').innerHTML=`<div><b>${yes}</b><span>people coming</span></div><div><b>${sum('wait')}</b><span>not replied yet</span></div><div><b>${sum('no')}</b><span>not coming</span></div><div><b>${inn}<small style="font-size:.5em"> / ${yes}</small></b><span>checked in at gate</span></div>`;
 $('#gbody').innerHTML=L.length?L.map(g=>`<tr><td data-l="Guest"><b>${esc(g.n)}</b></td><td data-l="Group">${esc(g.s)}</td><td data-l="People" class="num">${g.h}</td><td data-l="RSVP"><select data-rs="${esc(g.id)}" aria-label="RSVP for ${esc(g.n)}">${Object.entries(RS).map(([k,t])=>opt(k,t,g.r===k)).join('')}</select></td><td data-l="Pass"><div class="tact">${g.in?'<span class="ok">Arrived</span>':''}<button class="btn line sm" data-pass="${esc(g.id)}"${g.r==='no'?' disabled':''}>Pass</button><button class="x" data-del="${esc(g.id)}" aria-label="Remove ${esc(g.n)}">×</button></div></td></tr>`).join(''):`<tr><td colspan="5" class="note">No guests yet. Add the first one above.</td></tr>`;
 renderInvite()}
$('#tbody').addEventListener('click',e=>{const s=e.target.closest('[data-sell]'),d=e.target.closest('[data-dt]');
 if(s){const t=S.tiers.find(x=>x.id===s.dataset.sell);if(t.s<t.q){t.s++;save();renderGuests();toast(`1 ${t.n} ticket sold. Demo: no payment was taken.`)}}
 if(d){const i=S.tiers.findIndex(x=>x.id===d.dataset.dt),t=S.tiers[i];S.tiers.splice(i,1);save();renderGuests();toast(`${t.n} tier removed.`,()=>{S.tiers.splice(i,0,t);save();renderGuests()})}});
$('#addt').addEventListener('submit',e=>{e.preventDefault();const n=$('#tName').value.trim();if(!n)return;S.tiers.push({id:'t'+Date.now(),n,p:Math.max(0,+$('#tPrice').value||0),q:Math.max(1,+$('#tQty').value||1),s:0});$('#tName').value='';save();renderGuests()});
$('#addg').addEventListener('submit',e=>{e.preventDefault();const n=$('#gName').value.trim();if(!n)return;const max=S.guests.reduce((a,g)=>Math.max(a,+g.id.slice(1)||100),100);
 S.guests.unshift({id:'G'+(max+1),n,s:$('#gSide').value,h:Math.min(30,Math.max(1,+$('#gHeads').value||1)),r:'wait',in:false});$('#gName').value='';save();renderGuests()});
$('#gbody').addEventListener('change',e=>{const s=e.target.closest('[data-rs]');if(!s)return;const g=S.guests.find(x=>x.id===s.dataset.rs);g.r=s.value;if(g.r==='no')g.in=false;save();renderGuests()});
let pg=null;
$('#gbody').addEventListener('click',e=>{const d=e.target.closest('[data-del]'),p=e.target.closest('[data-pass]');
 if(d){const i=S.guests.findIndex(x=>x.id===d.dataset.del),g=S.guests[i];S.guests.splice(i,1);save();renderGuests();toast(`${g.n} removed.`,()=>{S.guests.splice(i,0,g);save();renderGuests()})}
 if(p)openPass(S.guests.find(x=>x.id===p.dataset.pass))});
function openPass(g){pg=g;const i=S.inv,f=FB[i.fn]||FNS[4];
 $('#psFn').textContent=f.name+' · '+(i.names||'');$('#ps-h').textContent=g.n;$('#psHeads').textContent=g.h+(g.h===1?' person':' people')+' · '+g.s;
 $('#psWhen').textContent=(i.date?fd(i.date):'')+(i.time?' · '+ft(i.time):'')+(i.venue?' · '+i.venue:'');$('#psId').textContent='Pass '+g.id+'-'+(i.date||'').replace(/-/g,'');
 const q=$('#qr');q.innerHTML='';
 if(window.QRCode){try{new QRCode(q,{text:`EVENTVERSE|${g.id}|${g.n}|${g.h}|${i.fn}|${i.date}`,width:180,height:180,colorDark:'#22040b',colorLight:'#fffaf0',correctLevel:QRCode.CorrectLevel.M})}catch(err){q.textContent='QR could not be drawn. Pass '+g.id}}else q.textContent='QR library did not load. Pass '+g.id;
 $('#psIn').textContent=g.in?'Undo check-in':'Mark checked in';$('#passDlg').showModal()}
$('#psIn').addEventListener('click',()=>{if(!pg)return;pg.in=!pg.in;save();renderGuests();$('#psIn').textContent=pg.in?'Undo check-in':'Mark checked in';toast(pg.in?`${pg.n} checked in.`:`Check-in undone for ${pg.n}.`)});

/* ---------- planner ---------- */
function renderPlanner(){const g=planG(),T=TPL[g],f=FB[S.inv.fn],base=pd(S.inv.date||'2027-02-14');
 const bk=S.bookings.filter(b=>FB[b.fn]&&FB[b.fn].g===g&&(g==='wed'||b.fn===S.inv.fn));
 $('#p-h').textContent=g==='wed'?'Your shaadi week, booked and budgeted':`Your ${f.name.toLowerCase()}, booked and budgeted`;
 $('#psub').textContent=g==='wed'?'Dates follow the date of your event. Every vendor you book appears against its function and its budget line.':`Run of show for ${fd(S.inv.date||'2027-02-14',{weekday:'long',day:'numeric',month:'long'})}. Change the event above and this plan changes with it.`;
 $('#sched').innerHTML=T.sched.map(w=>{let big,small,title,where,chips,find;
  if(g==='wed'){const d=new Date(base);d.setDate(d.getDate()+w.off);const t=w.fn==='shaadi'&&S.inv.fn==='shaadi'&&S.inv.time?S.inv.time:w.t;big=d.toLocaleDateString('en-IN',{day:'numeric',month:'short'});small=`${d.toLocaleDateString('en-IN',{weekday:'long'})}<br>${ft(t)}`;title=FB[w.fn].name;where=w.at||[S.inv.venue,S.inv.city].filter(Boolean).join(', ');chips=bk.filter(b=>b.fn===w.fn);find=`data-find="${w.fn}"`}
  else{big=ft(w.t);small=pd(S.inv.date||'2027-02-14').toLocaleDateString('en-IN',{day:'numeric',month:'short'});title=w.n;where=w.cats.map(c=>CB[c].name).join(' · ');chips=bk.filter(b=>w.cats.includes(VB[b.v].c));find=`data-find="${S.inv.fn}" data-fcat="${w.cats[0]}"`}
  return`<li><div class="when"><b class="nw">${esc(big)}</b><span>${small}</span></div><div class="what"><h3>${esc(title)}</h3><p>${esc(where)}</p>${chips.length?`<div class="vchips">${chips.map(b=>`<span>${esc(VB[b.v].n)}</span>`).join('')}</div>`:`<button class="link" ${find}>Nothing booked yet. Find a vendor</button>`}</div></li>`}).join('');
 const spent={};for(const b of bk){const c=VB[b.v].c;spent[c]=(spent[c]||0)+b.a}
 const bud=S.budgets[g],tot=bk.reduce((a,b)=>a+b.a,0),left=bud-tot;
 $('#budtop').innerHTML=`<div class="big"><b class="nw">${inr(tot)}</b><span>booked so far</span></div><div class="big"><b class="nw" style="color:${left<0?'#b4233f':'var(--acc)'}">${inr(Math.abs(left))}</b><span>${left<0?'over budget':'left to spend'}</span></div><label>${esc(GRP[g].name)} budget (₹)<input type="number" id="budIn" min="1000" step="1000" value="${bud}" inputmode="numeric"></label>`;
 const sh=T.sh,rest=1-Object.values(sh).reduce((a,x)=>a+x,0);
 $('#bud').innerHTML=Object.entries(sh).map(([c,s])=>{const plan=bud*s,sp=spent[c]||0,pc=Math.min(100,sp/plan*100);return`<div class="row"><span class="nm">${esc(CB[c].name)}</span><span class="trk"><i class="${sp>plan?'over':''}" style="width:${pc.toFixed(1)}%"></i></span><span class="v">${inr(sp)} of ${inr(plan)}</span></div>`}).join('')+`<p class="note" style="margin-top:8px">${inr(bud*rest)} (${Math.round(rest*100)}%) is kept aside for transport, gifts and last-minute needs.</p>`;
 $('#blist').innerHTML=bk.length?bk.map(b=>`<div><span><b>${esc(VB[b.v].n)}</b> · ${esc(FB[b.fn].name)}, <span class="nw">${b.date?fd(b.date,{day:'numeric',month:'short'}):''}</span></span><span style="display:flex;gap:10px;align-items:center"><span class="nw">${inr(b.a)}</span><button class="x" data-unbook="${esc(b.id)}" aria-label="Cancel booking with ${esc(VB[b.v].n)}">×</button></span></div>`).join(''):`<p class="note" style="padding:12px 0">No bookings for this event yet. Book a vendor to see it here.</p>`;
 $('#budIn').addEventListener('change',e=>{S.budgets[g]=Math.max(1000,+e.target.value||bud);delete S.pk[g];save();renderPlanner();if(S.grp===g)renderPks()})}
$('#planner').addEventListener('click',e=>{const f=e.target.closest('[data-find]'),u=e.target.closest('[data-unbook]');
 if(f){S.fn=f.dataset.find;S.cat=f.dataset.fcat||'all';const g=FB[S.fn].g;if(g!==S.grp){S.grp=g;save();renderGroup()}else renderFns();renderVendors();$('#vendors').scrollIntoView()}
 if(u){const i=S.bookings.findIndex(b=>b.id===u.dataset.unbook),b=S.bookings[i];S.bookings.splice(i,1);save();renderPlanner();toast(`Booking with ${VB[b.v].n} removed.`,()=>{S.bookings.splice(i,0,b);save();renderPlanner()})}});
$('#listBtn').addEventListener('click',()=>toast('Demo: vendor applications are not open yet.'));

/* ---------- 3D tilt ---------- */
const rmq=matchMedia('(prefers-reduced-motion: reduce)');
let tcur=null;const untilt=el=>{el.style.transform='';el.classList.remove('tilting')};
document.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||rmq.matches)return;const el=e.target.closest('[data-tilt]');if(tcur&&tcur!==el)untilt(tcur);tcur=el;if(!el)return;
 const r=el.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5,m=+el.dataset.tilt||8;
 el.classList.add('tilting');el.style.transform=`perspective(1000px) rotateX(${(-py*m).toFixed(2)}deg) rotateY(${(px*m).toFixed(2)}deg) translateY(-4px)`;
 el.style.setProperty('--gx',((px+.5)*100).toFixed(1)+'%');el.style.setProperty('--gy',((py+.5)*100).toFixed(1)+'%')});
document.documentElement.addEventListener('mouseleave',()=>{if(tcur){untilt(tcur);tcur=null}});

/* ---------- 3D stage ---------- */
function stage3d(){
 const box=$('#stage');if(!window.THREE)return;const T=THREE;
 let rd;try{rd=new T.WebGLRenderer({antialias:true,alpha:true});if(!rd.getContext())return}catch(err){return}
 rd.setPixelRatio(Math.min(2,window.devicePixelRatio||1));
 const cv=rd.domElement;cv.setAttribute('role','img');box.prepend(cv);box.classList.add('is3d');
 const sc=new T.Scene(),cam=new T.PerspectiveCamera(32,1,.1,100);
 const M=(c,o)=>new T.MeshStandardMaterial(Object.assign({color:c,roughness:.35,metalness:.35},o||{}));
 const gold=M(0xc9a45c,{emissive:0x140b02,roughness:.3,metalness:.45}),gold2=M(0x6e521f,{roughness:.55}),wine=M(0x4f0c1b,{roughness:.55,metalness:.15,side:T.DoubleSide}),silk=M(0xf3e6cc,{roughness:.8,metalness:0}),mari=M(0xe09a35,{roughness:.7,metalness:0}),steel=M(0x2b2220,{roughness:.4,metalness:.6}),cream=M(0xf6e7d0,{roughness:.85,metalness:0});
 sc.add(new T.AmbientLight(0xffe6c8,.32));sc.add(new T.HemisphereLight(0xffe9c4,0x3f0a16,.35));
 const key=new T.DirectionalLight(0xffe0b0,.95);key.position.set(5,6,7);sc.add(key);
 const rim=new T.DirectionalLight(0xff7088,.55);rim.position.set(-6,3,-5);sc.add(rim);
 const floor=new T.Mesh(new T.CircleGeometry(9,64),M(0x2a0610,{roughness:.95,metalness:0}));floor.rotation.x=-Math.PI/2;sc.add(floor);
 const root=new T.Group();sc.add(root);
 const add=(p,g,m,x,y,z)=>{const o=new T.Mesh(g,m);o.position.set(x||0,y||0,z||0);p.add(o);return o};
 add(root,new T.BoxGeometry(6.6,.28,6.6),gold2,0,.14,0);add(root,new T.BoxGeometry(5.7,.28,5.7),gold,0,.42,0);
 const G={mandap:new T.Group(),party:new T.Group(),corp:new T.Group(),concert:new T.Group()};for(const k in G){G[k].visible=false;root.add(G[k])}
 const gc=document.createElement('canvas');gc.width=gc.height=64;{const x=gc.getContext('2d'),gr=x.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,214,140,1)');gr.addColorStop(.35,'rgba(255,160,64,.45)');gr.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=gr;x.fillRect(0,0,64,64)}
 const gm=new T.SpriteMaterial({map:new T.CanvasTexture(gc),blending:T.AdditiveBlending,transparent:true,depthWrite:false});
 const sprite=(p,s,x,y,z)=>{const o=new T.Sprite(gm);o.scale.set(s,s,1);o.position.set(x,y,z);p.add(o);return o};
 const dm=new T.Object3D(),col=new T.Color();
 /* mandap */
 const Md=G.mandap;
 for(const sx of [-1,1])for(const sz of [-1,1]){const x=sx*2.05,z=sz*2.05;add(Md,new T.BoxGeometry(.52,.24,.52),gold2,x,.68,z);add(Md,new T.CylinderGeometry(.15,.17,3.1,24),gold,x,2.11,z);add(Md,new T.BoxGeometry(.48,.18,.48),gold,x,3.72,z);for(const y of [1.4,2.3,3.2])add(Md,new T.TorusGeometry(.17,.03,8,24),gold,x,y,z).rotation.x=Math.PI/2}
 add(Md,new T.SphereGeometry(2.95,48,18,0,Math.PI*2,0,Math.PI/2),wine,0,3.8,0).scale.y=.62;
 add(Md,new T.TorusGeometry(2.95,.07,10,96),gold,0,3.8,0).rotation.x=Math.PI/2;
 add(Md,new T.SphereGeometry(.22,20,14),gold,0,5.72,0);add(Md,new T.ConeGeometry(.1,.42,16),gold,0,6.1,0);
 const fr=new T.InstancedMesh(new T.SphereGeometry(.085,10,8),gold,48);for(let i=0;i<48;i++){const a=i/48*Math.PI*2;dm.position.set(Math.cos(a)*2.95,3.7,Math.sin(a)*2.95);dm.updateMatrix();fr.setMatrixAt(i,dm.matrix)}Md.add(fr);
 for(let i=0;i<4;i++){const g=new T.Group();g.rotation.y=i*Math.PI/2;Md.add(g);const s1=new T.Mesh(new T.TorusGeometry(2.05,.075,10,48,Math.PI),silk);s1.rotation.z=Math.PI;s1.scale.y=.3;s1.position.set(0,3.62,2.05);g.add(s1);const s2=new T.Mesh(new T.TorusGeometry(2.05,.06,10,48,Math.PI),mari);s2.rotation.z=Math.PI;s2.scale.y=.45;s2.position.set(0,3.62,2.08);g.add(s2)}
 add(Md,new T.CylinderGeometry(.52,.38,.4,4,1),gold2,0,.76,0).rotation.y=Math.PI/4;
 const fl=add(Md,new T.ConeGeometry(.17,.55,20),new T.MeshBasicMaterial({color:0xff9a30,transparent:true,opacity:.95}),0,1.24,0);
 const fl2=add(Md,new T.ConeGeometry(.09,.32,16),new T.MeshBasicMaterial({color:0xfff1c4}),0,1.12,0);
 const glow=sprite(Md,2.4,0,1.2,0);const fire=new T.PointLight(0xffa040,2.2,7,2);fire.position.set(0,1.2,0);Md.add(fire);
 const bowl=new T.SphereGeometry(.12,14,8,0,Math.PI*2,Math.PI/2,Math.PI/2),dfl=new T.ConeGeometry(.035,.11,10),dfm=new T.MeshBasicMaterial({color:0xffd27a});
 for(let i=0;i<16;i++){const a=i/16*Math.PI*2,x=Math.cos(a)*3.05,z=Math.sin(a)*3.05;add(Md,bowl,gold,x,.4,z);add(Md,dfl,dfm,x,.47,z);sprite(Md,.55,x,.48,z)}
 const NS=28,NB=9,PAL=[0xe09a35,0xfff6e6,0xe09a35,0x8e1b33,0xfff6e6,0xe09a35,0xfff6e6,0xe09a35,0xd8b062];
 const gar=new T.InstancedMesh(new T.SphereGeometry(.062,10,8),new T.MeshStandardMaterial({roughness:.7,metalness:0}),NS*NB);for(let s=0;s<NS;s++)for(let k=0;k<NB;k++)gar.setColorAt(s*NB+k,col.setHex(PAL[k]));Md.add(gar);
 /* canvas screens */
 const screen=(draw)=>{const c=document.createElement('canvas');c.width=1024;c.height=512;const tx=new T.CanvasTexture(c);const paint=()=>{draw(c.getContext('2d'),1024,512);tx.needsUpdate=true};paint();if(document.fonts)document.fonts.ready.then(paint);return tx};
 const corpTex=screen((x,w,h)=>{const g=x.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2a050d');g.addColorStop(1,'#6a1426');x.fillStyle=g;x.fillRect(0,0,w,h);x.strokeStyle='#c9a45c';x.lineWidth=3;x.strokeRect(24,24,w-48,h-48);x.fillStyle='#ecd8a2';x.textAlign='center';x.font='600 96px "Cormorant Garamond", Georgia, serif';x.fillText('EventVerse Summit',w/2,h/2-10);x.font='40px Jost, sans-serif';x.fillStyle='#dccab0';x.fillText('Keynote · 10:00 am',w/2,h/2+70)});
 const showTex=screen((x,w,h)=>{x.fillStyle='#12030a';x.fillRect(0,0,w,h);for(let i=0;i<40;i++){const bh=60+Math.abs(Math.sin(i*.7)*Math.cos(i*.31))*320;const g=x.createLinearGradient(0,h-bh,0,h);g.addColorStop(0,'#ff4f8b');g.addColorStop(1,'#c9a45c');x.fillStyle=g;x.fillRect(12+i*25.2,h-bh-20,18,bh)}x.fillStyle='#fff3df';x.textAlign='center';x.font='italic 600 92px "Cormorant Garamond", Georgia, serif';x.fillText('Live tonight',w/2,130)});
 /* corporate */
 const Cp=G.corp;
 add(Cp,new T.BoxGeometry(5.4,2.8,.12),gold2,0,2.35,-2.42);add(Cp,new T.PlaneGeometry(5.2,2.6),new T.MeshBasicMaterial({map:corpTex}),0,2.35,-2.35);
 for(const sx of [-1,1]){add(Cp,new T.BoxGeometry(.5,3.6,.5),steel,sx*3.05,2.36,-2.2);add(Cp,new T.BoxGeometry(.52,.06,.52),gold,sx*3.05,4.18,-2.2);sprite(Cp,.9,sx*3.05,4.3,-2.0)}
 add(Cp,new T.BoxGeometry(.9,1.1,.6),wine,1.8,1.11,.6);add(Cp,new T.BoxGeometry(.92,.1,.62),gold,1.8,1.7,.6);add(Cp,new T.BoxGeometry(.6,.25,.02),gold,1.8,1.2,.91);
 add(Cp,new T.CylinderGeometry(.015,.015,.4,6),steel,1.8,1.92,.55);
 const seat=new T.InstancedMesh(new T.BoxGeometry(.38,.08,.38),wine,24),back=new T.InstancedMesh(new T.BoxGeometry(.38,.45,.06),wine,24);let ci=0;
 for(let r=0;r<3;r++)for(let c=0;c<8;c++){const x=-2.45+c*.7,z=4.1+r*.8;dm.position.set(x,.42,z);dm.rotation.set(0,0,0);dm.scale.set(1,1,1);dm.updateMatrix();seat.setMatrixAt(ci,dm.matrix);dm.position.set(x,.68,z+.18);dm.updateMatrix();back.setMatrixAt(ci,dm.matrix);ci++}
 Cp.add(seat,back);add(Cp,new T.BoxGeometry(.06,.42,.06),steel,0,.2,4.1).visible=false;
 const cpl=new T.PointLight(0xfff1d6,1.1,12,2);cpl.position.set(0,4,3);Cp.add(cpl);
 /* concert */
 const Cn=G.concert;
 for(const sx of [-1,1])for(const sz of [-1,1])add(Cn,new T.BoxGeometry(.16,5.1,.16),steel,sx*3.1,2.85,sz*2.5);
 for(const sz of [-1,1])add(Cn,new T.BoxGeometry(6.4,.16,.16),steel,0,5.4,sz*2.5);for(const sx of [-1,1])add(Cn,new T.BoxGeometry(.16,.16,5.16),steel,sx*3.1,5.4,0);
 add(Cn,new T.PlaneGeometry(5.6,2.8),new T.MeshBasicMaterial({map:showTex}),0,2.3,-2.35);
 for(const sx of [-1,1]){add(Cn,new T.BoxGeometry(.8,1.7,.7),steel,sx*2.4,1.41,1.7);for(const y of [1.0,1.75])add(Cn,new T.TorusGeometry(.2,.03,8,24),gold,sx*2.4,y,2.06)}
 add(Cn,new T.CylinderGeometry(.02,.02,1.4,6),steel,0,1.26,1.0);add(Cn,new T.SphereGeometry(.07,10,8),gold,0,1.98,1.0);
 const beams=[],BC=[0xffd27a,0xff4f8b,0xf3e6cc,0xff4f8b,0xffd27a,0xf3e6cc];
 for(let i=0;i<6;i++){const gg=new T.ConeGeometry(.85,5.2,24,1,true);gg.translate(0,-2.6,0);const b=new T.Mesh(gg,new T.MeshBasicMaterial({color:BC[i],transparent:true,opacity:.14,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide}));b.position.set(-2.5+i,5.3,2.5);Cn.add(b);beams.push(b);sprite(Cn,.7,-2.5+i,5.25,2.5)}
 const cl1=new T.PointLight(0xff3d7f,1.4,12,2);cl1.position.set(-2,4,2);const cl2=new T.PointLight(0xffc870,1.2,12,2);cl2.position.set(2,4,2);Cn.add(cl1,cl2);
 /* party */
 const Pt=G.party;
 add(Pt,new T.CylinderGeometry(1,1,.7,40),wine,0,.91,0);add(Pt,new T.TorusGeometry(1,.04,8,48),gold,0,1.26,0).rotation.x=Math.PI/2;
 let cy=1.26;[[.72,.42],[.52,.38],[.34,.34]].forEach(([r,h])=>{add(Pt,new T.CylinderGeometry(r,r,h,40),cream,0,cy+h/2,0);add(Pt,new T.TorusGeometry(r,.035,8,48),gold,0,cy+.04,0).rotation.x=Math.PI/2;cy+=h});
 const candles=[];for(let i=0;i<5;i++){const a=i/5*Math.PI*2,x=Math.cos(a)*.2,z=Math.sin(a)*.2;add(Pt,new T.CylinderGeometry(.022,.022,.22,8),M(0xc2185b,{metalness:0}),x,cy+.11,z);add(Pt,dfl,dfm,x,cy+.27,z);candles.push(sprite(Pt,.35,x,cy+.28,z))}
 const BP=[0xd8b062,0x7a1a2e,0xf3e6cc,0xc2185b],NA=26*3,arch=new T.InstancedMesh(new T.SphereGeometry(.24,16,12),new T.MeshStandardMaterial({roughness:.25,metalness:.2}),NA);let ai=0;
 for(let i=0;i<26;i++){const a=i/25*Math.PI;for(let j=0;j<3;j++){const r=2.9+(j-1)*.18;dm.position.set(Math.cos(a)*r,.56+Math.sin(a)*r,-1.6+(j-1)*.22);dm.rotation.set(0,0,0);dm.scale.set(1,1.15,1);dm.updateMatrix();arch.setMatrixAt(ai,dm.matrix);arch.setColorAt(ai,col.setHex(BP[(i+j)%4]));ai++}}
 Pt.add(arch);
 const floaters=[];for(let i=0;i<6;i++){const g=new T.Group(),sx=i<3?-1:1;g.position.set(sx*(2.2+(i%3)*.35),2.6+(i%3)*.45,1.2+(i%3)*.5);const b=new T.Mesh(new T.SphereGeometry(.26,16,12),new T.MeshStandardMaterial({color:BP[i%4],roughness:.25,metalness:.2}));b.scale.y=1.15;g.add(b);
  const ln=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(0,-.3,0),new T.Vector3(0,-1.9,0)]),new T.LineBasicMaterial({color:0xc9a45c}));g.add(ln);Pt.add(g);floaters.push(g)}
 for(const [x,z,s,c] of [[-1.5,.8,.45,0x7a1a2e],[1.4,.9,.38,0xd8b062],[-1.1,1.5,.3,0xf3e6cc]]){add(Pt,new T.BoxGeometry(s,s,s),M(c,{metalness:.1,roughness:.6}),x,.56+s/2,z);add(Pt,new T.BoxGeometry(s+.01,s+.01,.06),gold,x,.56+s/2,z);add(Pt,new T.BoxGeometry(.06,s+.01,s+.01),gold,x,.56+s/2,z)}
 const ptl=new T.PointLight(0xffd9a0,1.2,8,2);ptl.position.set(0,2.6,1.5);Pt.add(ptl);
 /* particles */
 const NP=90,pet=new T.InstancedMesh(new T.CircleGeometry(.07,8),new T.MeshBasicMaterial({side:T.DoubleSide}),NP),P=[];
 for(let i=0;i<NP;i++){P.push({x:(rnd()-.5)*8,y:rnd()*6.5+.4,z:(rnd()-.5)*8,v:.006+rnd()*.01,a:rnd()*6,b:rnd()*6,s:.01+rnd()*.03});pet.setColorAt(i,col.setHex(0xe09a35))}root.add(pet);
 const PP={mandap:[0x8e1b33,0xe09a35,0xf3c25a],party:[0xd8b062,0xc2185b,0xf3e6cc,0x7a1a2e],corp:[0xd8b062,0xf3e6cc],concert:[0xff4f8b,0xffd27a,0xf3e6cc]};
 const LBL={mandap:'A 3D gilded mandap with marigold and jasmine strings, silk swags, a havan flame and diyas.',party:'A 3D party stage with a balloon arch, a three-tier cake with candles and gift boxes.',corp:'A 3D conference stage with an LED screen, a podium and rows of seats.',concert:'A 3D concert stage with truss, moving light beams, speakers and an LED wall.'};
 const rm=rmq.matches;let sway=null,cur='',t=0,t0=0,yaw=.55,tyaw=.55,pit=0,tpit=0,R=16,drag=null,vis=true,dirty=true;
 set3d=name=>{if(name===cur)return;cur=name;for(const k in G)G[k].visible=k===name;t0=t;if(name==='corp'||name==='concert'){const base=Math.round(yaw/(Math.PI*2))*Math.PI*2;tyaw=base+.3;sway=base}else sway=null;const pal=PP[name];for(let i=0;i<NP;i++)pet.setColorAt(i,col.setHex(pal[i%pal.length]));pet.instanceColor.needsUpdate=true;cv.setAttribute('aria-label',LBL[name]+' Drag to turn it.');dirty=true};
 cv.addEventListener('pointerdown',e=>{drag={x:e.clientX,y:e.clientY};cv.setPointerCapture(e.pointerId)});
 cv.addEventListener('pointermove',e=>{if(!drag)return;tyaw-=(e.clientX-drag.x)*.008;if(sway!==null)sway-=(e.clientX-drag.x)*.008;tpit=Math.max(-1.2,Math.min(2.2,tpit+(e.clientY-drag.y)*.01));drag={x:e.clientX,y:e.clientY};dirty=true});
 const up=()=>{drag=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
 const size=()=>{const w=box.clientWidth,h=box.clientHeight;if(!w||!h)return;rd.setSize(w,h,false);cam.aspect=w/h;R=cam.aspect<1?21:16;cam.updateProjectionMatrix();dirty=true};
 new ResizeObserver(size).observe(box);size();
 new IntersectionObserver(es=>{vis=es[0].isIntersecting}).observe(box);
 const frame=()=>{requestAnimationFrame(frame);if(!vis||document.hidden)return;if(rm&&!dirty)return;dirty=false;
  if(!rm){t+=.016;if(!drag){if(sway===null)tyaw+=.0022;else tyaw+=(sway+Math.sin(t*.35)*.55-tyaw)*.02}}
  yaw+=(tyaw-yaw)*.08;pit+=(tpit-pit)*.08;
  cam.position.set(Math.sin(yaw)*R,4.2+pit,Math.cos(yaw)*R);cam.lookAt(0,2.9,0);
  const k=rm?1:Math.min(1,(t-t0)/.6),e=1-(1-k)**3;if(G[cur])G[cur].scale.setScalar(.85+.15*e);
  if(cur==='mandap'){for(let s=0;s<NS;s++){const a=s/NS*Math.PI*2,ph=Math.sin(t*1.3+s*.9)*.014;for(let j=0;j<NB;j++){const o=ph*(j+1),r=2.72;dm.position.set(Math.cos(a)*r-Math.sin(a)*o,3.66-(j+1)*.13,Math.sin(a)*r+Math.cos(a)*o);dm.rotation.set(0,0,0);dm.scale.setScalar(j===NB-1?.75:1);dm.updateMatrix();gar.setMatrixAt(s*NB+j,dm.matrix)}}gar.instanceMatrix.needsUpdate=true;
   const f=rm?1:1+Math.sin(t*9)*.08+Math.sin(t*23)*.05;fl.scale.set(1,f,1);fl2.scale.set(1,f,1);fire.intensity=2.2*f;glow.scale.set(2.4*f,2.4*f,1)}
  if(cur==='concert')beams.forEach((b,i)=>{b.rotation.z=Math.sin(t*.9+i)*.45;b.rotation.x=.35+Math.sin(t*.7+i*1.7)*.25});
  if(cur==='party'){floaters.forEach((g,i)=>{g.position.y=2.6+(i%3)*.45+Math.sin(t*1.2+i)*.12;g.rotation.z=Math.sin(t*.8+i)*.08});candles.forEach((c,i)=>{const s=.35*(1+Math.sin(t*11+i*2)*.12);c.scale.set(s,s,1)})}
  for(let i=0;i<NP;i++){const p=P[i];if(!rm){p.y-=p.v;p.x+=Math.sin(t+p.a)*.004;p.a+=p.s;p.b+=p.s*.7;if(p.y<.35){p.y=6.5+rnd();p.x=(rnd()-.5)*8;p.z=(rnd()-.5)*8}}
   dm.position.set(p.x,p.y,p.z);dm.rotation.set(p.a,p.b,0);dm.scale.set(1,cur==='mandap'?.6:.45,1);dm.updateMatrix();pet.setMatrixAt(i,dm.matrix)}
  pet.instanceMatrix.needsUpdate=true;rd.render(sc,cam)};
 frame()}
try{stage3d()}catch(err){set3d=()=>{};$('#stage').classList.remove('is3d');const c=$('#stage canvas');if(c)c.remove()}

renderGroup();renderVendors();renderGuests();renderPlanner();
}
