/* ==========================================================
   HE AVATAR — shared script (all pages)
   Edit the DATA block below to change sliders, brands and
   household products everywhere on the site.
   ========================================================== */

/* ---------- ICONS (inline SVG, stroke style) ---------- */
const ICONS = {
  home:'<path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10"/>',
  bat:'<ellipse cx="9" cy="9" rx="5.5" ry="7" transform="rotate(-38 9 9)"/><path d="M13.2 14.2L20.5 21.5M6 6l6 6M9 3.6l6 6M3.8 9.4l6 6"/>',
  fan:'<circle cx="12" cy="12" r="1.8"/><ellipse cx="12" cy="6" rx="2.2" ry="4"/><ellipse cx="12" cy="18" rx="2.2" ry="4"/><ellipse cx="6" cy="12" rx="4" ry="2.2"/><ellipse cx="18" cy="12" rx="4" ry="2.2"/>',
  hub:'<rect x="3" y="10" width="18" height="7" rx="2"/><path d="M7 13.5h2M11 13.5h2M15 13.5h2M12 10V4M9 4h6"/>',
  bag:'<rect x="4" y="8" width="16" height="12" rx="2"/><path d="M9 8V6a3 3 0 016 0v2M4 13h16M11 13v2h2v-2"/>',
  speaker:'<rect x="6" y="3" width="12" height="18" rx="2"/><circle cx="12" cy="9" r="2.4"/><circle cx="12" cy="16" r="3"/>',
  pad:'<rect x="3" y="7" width="18" height="10" rx="5"/><path d="M8 10v4M6 12h4M15.5 11h.01M18 13h.01"/>',
  plug:'<rect x="2.5" y="13" width="19" height="7" rx="2"/><path d="M6.5 16.5h1M11.5 16.5h1M16.5 16.5h1M7 13V8M17 13V8M7 8h2M15 8h2"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.4 8-8 9-4.6-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
  gel:'<path d="M9 3h6v4l1.5 2v10a2 2 0 01-2 2h-5a2 2 0 01-2-2V9L9 7z"/><path d="M9 7h6M10 13h4"/>',
  chalk:'<rect x="3" y="9" width="18" height="6" rx="1.5" transform="rotate(-20 12 12)"/><path d="M8 12.5l1.5-.6M11 11.5l1.5-.6"/>',
  glue:'<rect x="4" y="5" width="16" height="14" rx="2"/><path d="M4 10l6-5M4 15l11-10M7 19L19 8M13 19l7-6"/>',
  cube:'<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12L4 7.5M12 12v9"/>',
  mosquito:'<g class="f"><ellipse cx="12" cy="13.5" rx="1.5" ry="4.8"/><circle cx="12" cy="7.6" r="1.7"/><ellipse cx="6.8" cy="10.2" rx="4.4" ry="1.6" transform="rotate(-32 6.8 10.2)"/><ellipse cx="17.2" cy="10.2" rx="4.4" ry="1.6" transform="rotate(32 17.2 10.2)"/></g><path class="fs" d="M12 6V2.2M10.8 12L6 14.5 4 20M13.2 12L18 14.5 20 20M11 17l-2 5M13 17l2 5"/>',
  roach:'<g class="f"><ellipse cx="12" cy="14.2" rx="4.3" ry="6.4"/><ellipse cx="12" cy="6.6" rx="2.3" ry="2"/></g><path class="fs" d="M11 5L8 1.5M13 5l3-3.5M8 11L3.5 8.5M7.8 14.5H2.5M8.2 18L3.8 21M16 11l4.5-2.5M16.2 14.5h5.3M15.8 18l4.4 3"/>',
  fly:'<g class="f"><ellipse cx="12" cy="15" rx="3" ry="5.2"/><circle cx="12" cy="8" r="2.6"/><ellipse cx="6" cy="11.5" rx="4.8" ry="2" transform="rotate(-38 6 11.5)"/><ellipse cx="18" cy="11.5" rx="4.8" ry="2" transform="rotate(38 18 11.5)"/></g><path class="fs" d="M10.4 19l-2.2 3M13.6 19l2.2 3M9.5 14L5.5 16.5M14.5 14l4 2.5"/>',
  ant:'<g class="f"><circle cx="12" cy="5.6" r="2.4"/><ellipse cx="12" cy="11.6" rx="2.4" ry="2.6"/><ellipse cx="12" cy="18.4" rx="3.3" ry="3.8"/></g><path class="fs" d="M10.8 4L8 1.5M13.2 4L16 1.5M9.8 10.5L4.5 8M9.6 12.5L4.5 15M14.2 10.5L19.5 8M14.4 12.5l5.1 2.5M9.2 17.5L5 21M14.8 17.5L19 21"/>',
  rat:'<g class="f"><path d="M3 16.5C3 12 7.5 9.5 12 9.5c2.2 0 3.6.6 5 1.4l4.6 2.6c.6.3.6 1.1 0 1.4L17.5 17c-1.6 1-3.6 1.5-5.5 1.5H5.5C4 18.5 3 17.8 3 16.5z"/><circle cx="13.8" cy="8.6" r="2.4"/></g><path class="fs" d="M3.6 16.5C1.5 17 1.2 20 3.5 21.5c1.4.9 3 .3 3.6-.7M8 18.5l-.8 2.5M14 18.5l.8 2.5"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  badge:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14.5L7 21l5-2.5 5 2.5-1.5-6.5M9.5 9l1.8 1.8L15 7.2"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4M9 15l2 2 4-4"/>',
  hourglass:'<path d="M6 3h12M6 21h12M7 3c0 5 5 6 5 9s-5 4-5 9M17 3c0 5-5 6-5 9s5 4 5 9"/>',
  thumbs:'<path d="M7 11v9H4v-9zM7 11l4-8c2 0 3 1.5 2.5 3.5L13 10h6a2 2 0 012 2.3l-1.2 6A2 2 0 0117.8 20H7"/>',
  map:'<path d="M12 21s7-6.2 7-11.5a7 7 0 10-14 0C5 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
  mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
  phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
  support:'<path d="M4 14v-2a8 8 0 0116 0v2"/><rect x="3" y="13" width="4" height="6" rx="1.5"/><rect x="17" y="13" width="4" height="6" rx="1.5"/><path d="M19 19c0 2-2 2.5-5 2.5"/>',
  b2b:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M9 8V5a1 1 0 011-1h4a1 1 0 011 1v3M3 13h18M12 12v3"/>',
  store:'<path d="M4 9l1.5-5h13L20 9M4 9v11h16V9M4 9c0 2 2 2.5 4 2.5S12 11 12 9c0 2 2 2.5 4 2.5S20 11 20 9M10 20v-5h4v5"/>',
  light:'<path d="M12 2v3M8 21h8M9 17h6a5 5 0 10-6 0z"/>',
  bolt:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  battery:'<rect x="3" y="8" width="16" height="9" rx="2"/><path d="M21 11v3M7 11v3M10 11v3"/>',
  fb:'<path d="M14 8h3V4h-3a4 4 0 00-4 4v3H7v4h3v6h4v-6h3l1-4h-4V8z"/>',
  ig:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17.5 6.5h.01"/>',
  in:'<path d="M4 9h4v11H4zM6 4.5h.01M10 9h4v2c1-1.5 2.5-2.3 4-2.3 3 0 4 2 4 5V20h-4v-5.5c0-1.4-.5-2.2-1.7-2.2S14 13.200 14 14.700V20h-4z"/>',
  yt:'<rect x="2.5" y="5.5" width="19" height="13" rx="4"/><path d="M10 9.500l5 2.500-5 2.500z"/>',
  x:'<path d="M4 4l16 16M20 4L4 20"/>',
  arrow:'<path d="M5 12h14M13 6l6 6-6 6"/>',
  up:'<path d="M12 19V5M6 11l6-6 6 6"/>',
  chat:'<path d="M4 5h16v11H9l-5 4z"/>'
};
function icon(name){return `<i data-icon="${name}"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[name]||ICONS.star}</svg></i>`}
function paintIcons(root=document){root.querySelectorAll('i[data-icon]:not([data-done])').forEach(el=>{el.dataset.done=1;el.innerHTML=`<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[el.dataset.icon]||ICONS.star}</svg>`})}

/* ---------- DATA ---------- */
// Slides = brands + household. Each has colour theme, icon and link target.
const SLIDES=[ /* order: All Products, Mosquitoes, Cockroaches, Flies, Ants, Rats */
 {img:'range',name:'Avatar Household Range',pest:'all',link:'products.html'},
 {img:'mosquito-spray',name:'Mosquito Spray Killer',pest:'mosquitoes',link:'products.html#household/mosquito-spray'},
 {img:'mosquito-coil',name:'Mosquito Coil',pest:'mosquitoes',link:'products.html#household/mosquito-coil'},
 {img:'cockroach-spray',name:'Cockroach Spray Killer',pest:'cockroaches',link:'products.html#household/cockroach-spray'},
 {img:'chalk',name:'Cockroach & Ant Killer Chalk',pest:'cockroaches',link:'products.html#household/chalk'},
 {img:'flies',name:'Flies Killer Chalk',pest:'flies',link:'products.html#household/flies-killer-chalk'},
 {img:'ant-chalk',name:'Ant Killer Chalk',pest:'ants',link:'products.html#household/chalk'},
 {img:'rat-glue',name:'Rat Glue Pad',pest:'rats',link:'products.html#household/rat-glue'}
];
const HOUSE={name:'Household Pest Control',tag:'HOUSEHOLD RANGE',blurb:'Sprays, chalk, coils, vaporizers, racquets, gels and rat control for every common household pest.',c1:'#5a1a10',c2:'#c43a22',accent:'#ffd84d',icon:'shield'};
const PESTS=[
 {id:'mosquitoes',name:'Mosquitoes',icon:'mosquito',diseases:'Dengue · Chikungunya · Malaria',strength:'Blood sucker, hides in corners of the home',weak:'Electric racquets, repellents',text:'Mosquitoes breed in stagnant water and can transmit disease. Keeping water covered and using a racquet or lamp helps reduce their numbers indoors. (Sample copy — replace with approved content.)',recs:['mosquito-spray','gangster-racquet','mosquito-coil','mosquito-vaporizer']},
 {id:'cockroaches',name:'Cockroaches',icon:'roach',diseases:'Food contamination',strength:'Survive long without food, hide in dark gaps',weak:'Gels and chalk placed along their path',text:'Cockroaches prefer warm, dark spaces and travel along edges and gaps in kitchens and bathrooms. Targeted gel and chalk are placed where they hide. (Sample copy — replace with approved content.)',recs:['cockroach-spray','roach-gel','chalk']},
 {id:'flies',name:'Flies',icon:'fly',diseases:'Spread germs from waste to food',strength:'Fast, multiply quickly',weak:'Cleanliness and covered food',text:'Flies are attracted to food and waste. Covering food, sealing waste bins and using an electric racquet help keep rooms fly-free. (Sample copy — replace with approved content.)',recs:['flies-killer-chalk','gangster-racquet']},
 {id:'ants',name:'Ants',icon:'ant',diseases:'Contaminate food',strength:'Live in organised colonies',weak:'Chalk lines along entry points',text:'Ants follow trails to food. Drawing a line with chalk along entry points and cleaning spills quickly helps keep them out. (Sample copy — replace with approved content.)',recs:['chalk']},
 {id:'rats',name:'Rats',icon:'rat',diseases:'Spread bacteria through droppings',strength:'Breed fast, chew through materials',weak:'Glue pads and baits in their runs',text:'Rats leave droppings and gnaw wires and food packs. Place glue pads and rat cubes along walls and near entry points as per the label. (Sample copy — replace with approved content.)',recs:['rat-glue','rat-cube']}
];

const HOUSEHOLD=[
 {id:'mosquito-spray',img:'mosquito-spray',banner:'avatar-mosquito-spray-blue-range',name:'Avatar Mosquito Spray Killer',pest:'Mosquitoes · Flies',icon:'shield',c1:'#0b1a33',c2:'#1f3d78',accent:'#5ec8ff',line:'Instant mosquito and flying insect killer spray that reaches the deepest corners of your house.',desc:'Instant-kill aerosol for mosquitoes and houseflies. (Sample copy — replace with approved product description.)',variants:['Spray — 400 ml', 'Spray — Lime fresh'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Under beds', 'Behind sofas', 'Around curtains and cabinets'],HOW:['Close doors and windows', 'Spray towards corners and hiding spots', 'Leave the room for the time stated on the label']}},
 {id:'cockroach-spray',img:'cockroach-spray',banner:'avatar-cockroach-spray-red-banner-3',name:'Avatar Cockroach Spray Killer',pest:'Cockroaches',icon:'shield',c1:'#5a1a10',c2:'#c43a22',accent:'#ffd84d',line:'Kills hidden cockroaches that crawl into your kitchen and other corners.',desc:'Aerosol for cockroaches in cracks, drains and kitchen gaps. (Sample copy — replace with approved product description.)',variants:['Spray — 400 ml'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Kitchen cabinets', 'Drain areas', 'Behind appliances'],HOW:['Spray directly into cracks and gaps', 'Keep food covered while spraying', 'Follow the label for re-application']}},
 {id:'flies-killer-chalk',img:'flies-killer-chalk',banner:'avatar-flies-killer-chalk-red',name:'Avatar Flies Killer Chalk',pest:'Flies',icon:'chalk',c1:'#8a1a0e',c2:'#e0451f',accent:'#ffe27a',line:'Household flies killer. Kills crawling insects.',desc:'Chalk for household pest paths. (Sample copy — replace with approved product description.)',variants:['Chalk — 1 unit'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Window sills', 'Near the dustbin', 'Kitchen corners'],HOW:['Draw a line along the path', 'Keep out of reach of children']}},
 {id:'mosquito-coil',img:'mosquito-coil',banner:'avatar-mosquito-coil-vaporizer-set',name:'Avatar Mosquito Coil',pest:'Mosquitoes',icon:'shield',c1:'#2a1450',c2:'#5b2fa0',accent:'#c9a2ff',line:'Long-lasting protection from mosquitoes. Pack of 10 coils.',desc:'Mosquito coil with stand for rooms and verandas. (Sample copy — replace with approved product description.)',variants:['Coil — 10 coils'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Well-ventilated rooms', 'Verandas'],HOW:['Place the coil on its stand', 'Light one end and let it smoulder', 'Keep away from children and flammables']}},
 {id:'mosquito-vaporizer',img:'mosquito-vaporizer',banner:'avatar-mosquito-vaporizer-orange-pack',name:'Avatar Liquid Vaporizer',pest:'Mosquitoes',icon:'shield',c1:'#ff8a3d',c2:'#c25a10',accent:'#ffd84d',line:'45 nights of protection. Fits all machines.',desc:'Liquid vaporizer refill and machine. (Sample copy — replace with approved product description.)',variants:['Refill — 45 nights'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Bedrooms', 'Living rooms'],HOW:['Fit the refill into the machine', 'Plug in and switch on', 'Use as directed on the label']}},
 {id:'roach-gel',img:'roach-gel',banner:'avatar-household-range-banner-2',name:'HE Avatar Anti Roach Gel',pest:'Cockroaches',icon:'gel',c1:'#7a1a10',c2:'#d9381f',accent:'#ffd84d',line:'Power of pest control without any hassle. Effective. Safe. Easy.',desc:'A cockroach gel designed to be applied in cracks and corners where cockroaches travel. (Sample copy — replace with approved product description.)',variants:['Anti Roach Gel — Pack 1','Anti Roach Gel — Pack 2'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Kitchen corners','Under the sink','Behind cabinets'],HOW:['Click the injection to dispense','Apply small dots in corners','Leave undisturbed'],WHEN:['Whenever cockroach activity is seen','Reapply as per label']}},
 {id:'gangster-racquet',img:'gangster-racquet',banner:'avatar-household-range-banner-1',name:'Gangster Mosquito Racquet',pest:'Mosquitoes · Flies',icon:'bat',c1:'#121212',c2:'#2d2d2d',accent:'#ffd84d',line:'Intelligently designed electric racquet with wide coverage.',desc:'Rechargeable electric racquet for mosquitoes and flies. (Sample copy — replace with approved product description.)',variants:['Racquet — 1 unit'],origin:'Add country of origin',maker:'Add manufacturer name and address',features:[['shield','Strong & durable','Add approved feature copy'],['bolt','Powerful','Add approved feature copy'],['battery','Long battery life','Add approved feature copy'],['light','LED light','Add approved feature copy']],usage:{USAGE:['Press and hold the safety switch','Swing the racquet near the insect','Release the switch after use'],CHARGING:['Plug in charger','Indicator shows charging','Unplug when full'],CAUTION:['Keep away from children','Do not touch the mesh','Do not use near flammables']}},
 {id:'chalk',img:'chalk',banner:'avatar-cockroach-ant-killer-chalk-banner',name:'HE Avatar Chalk',pest:'Cockroaches · Ants',icon:'chalk',c1:'#8a1a0e',c2:'#e0451f',accent:'#ffe27a',line:'Kills crawling insects.',desc:'Chalk used to draw lines along paths that crawling insects follow. (Sample copy — replace with approved product description.)',variants:['Chalk — 1 unit'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Near the dustbin','Near the gas cylinder','In the sink area','In the cabinets'],HOW:['Draw a line along the path','Keep out of reach of children']}},
 {id:'rat-glue',img:'rat-glue',banner:'avatar-household-range-banner-1',name:'HE Avatar Rat Glue Pad',pest:'Rats',icon:'glue',c1:'#6a1a10',c2:'#c9361f',accent:'#ffd84d',line:'Non-toxic solution to capture rats and keep your home safe.',desc:'Glue pad placed along walls and runways to capture rats. (Sample copy — replace with approved product description.)',variants:['Glue Pad (Small)','Glue Pad (Large)'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Near the cabinets','Near the gas cylinder','Under the fridge'],HOW:['Open the pad flat','Place along the wall','Check and replace regularly'],PRECAUTIONS:['Keep away from children and pets','Dispose of as per label']}},
 {id:'rat-cube',img:'rat-cube',banner:'avatar-household-range-banner-2',name:'HE Avatar Rat Cube',pest:'Rats',icon:'cube',c1:'#7a1a10',c2:'#d4381f',accent:'#ffd84d',line:'Keep dangerous rats away from your home.',desc:'Rat cube placed in corners where rats are active. Always follow the label. (Sample copy — replace with approved product description.)',variants:['Rat Cube — 1 pack'],origin:'India',maker:'Add manufacturer name and address',usage:{WHERE:['Near the cabinets','Near the gas cylinder','Under the fridge'],HOW:['Place in corners where rats travel','Keep out of reach of children']}}
];

/* Full-view product images (images/full). bg = panel behind the image. */
const PIMG={
 'mosquito-spray':{src:'images/full/mosquito-spray.png',bg:'radial-gradient(circle at 50% 40%,#12307a,#050a1c 75%)',tone:'dark'},
 'cockroach-spray':{src:'images/full/cockroach-spray.png',bg:'radial-gradient(circle at 50% 40%,#7a1208,#12060a 75%)',tone:'dark'},
 'flies-killer-chalk':{src:'images/full/flies-killer-chalk.png',bg:'radial-gradient(circle at 50% 45%,#1a56c8,#040d2a 80%)',tone:'dark'},
 'mosquito-coil':{src:'images/full/mosquito-coil.png',bg:'linear-gradient(160deg,#efe7ff,#cdb8ff)',tone:'light'},
 'mosquito-vaporizer':{src:'images/full/mosquito-vaporizer.jpg',bg:'#ffffff',tone:'light flat'},
 'roach-gel':{src:'images/full/roach-gel.png',bg:'linear-gradient(160deg,#ffe9e4,#f4b7aa)',tone:'light'},
 'gangster-racquet':{src:'images/full/gangster-racquet.jpg',bg:'#ffffff',tone:'light flat'},
 'chalk':{src:'images/full/chalk.png',bg:'radial-gradient(circle at 50% 45%,#c8101a,#2a0508 80%)',tone:'dark'},
 'rat-glue':{src:'images/full/rat-glue.png',bg:'linear-gradient(160deg,#fff4c9,#ffd23f)',tone:'light'},
 'rat-cube':{src:'images/products/rat-cube.jpg',bg:'linear-gradient(160deg,#fff,#e9e4da)',tone:'light'}
};
/* SAMPLE PRICES (INR) — replace with your real MRP / selling price. */
const PRICES={
 'mosquito-spray':{mrp:249,price:199},'cockroach-spray':{mrp:249,price:199},'flies-killer-chalk':{mrp:30,price:25},
 'mosquito-coil':{mrp:60,price:49},'mosquito-vaporizer':{mrp:99,price:85},'roach-gel':{mrp:120,price:99},
 'gangster-racquet':{mrp:499,price:399},'chalk':{mrp:30,price:25},'rat-glue':{mrp:60,price:49},'rat-cube':{mrp:80,price:65}
};
const fmt=n=>'\u20B9'+Number(n).toLocaleString('en-IN');
const priceOf=p=>PRICES[p.id]||null;
function buybox(p){const pr=priceOf(p);if(!pr)return'';const off=Math.round((1-pr.price/pr.mrp)*100);
  return `<div class="buybox"><div class="bb-price"><b>${fmt(pr.price)}</b><s>${fmt(pr.mrp)}</s><em>${off}% off</em></div>
   <div class="bb-row"><div class="qty"><button type="button" data-qty="-1" aria-label="Decrease quantity">\u2212</button><span class="bq" aria-live="polite">1</span><button type="button" data-qty="1" aria-label="Increase quantity">+</button></div>
   <button type="button" class="btn btn-buy" data-buynow="${p.id}">Buy now</button><button type="button" class="btn btn-cart" data-add="${p.id}">Add to cart</button></div>
   <div class="bb-pay"><span>Pay with</span><i>GPay</i><i>PhonePe</i><i>UPI</i><i>Cards</i><i>Cash on delivery</i></div></div>`}
const pImg=p=>PIMG[p.id]||{src:`images/products/${p.img}.jpg`,bg:'#eee',tone:'photo'};
/* Unique product card: themed panel, whole product visible, name + pest chip + button */
function pcard(p,o={}){const m=pImg(p);
  return `<a class="pcard2 ${m.tone}${o.big?' big':''}" href="${o.href||'#household/'+p.id}" style="--c1:${p.c1};--c2:${p.c2};--accent:${p.accent};transition-delay:${(o.i||0)*50}ms">
    <div class="pc-stage" style="background:${m.bg}"><span class="pc-glow"></span><img src="${m.src}" alt="${p.name}" loading="lazy"><span class="pc-pest">${p.pest}</span></div>
    <div class="pc-body"><h3>${p.name}</h3><p>${p.line}</p><div class="pc-act"><span class="pc-go">${o.label||'Explore'} <i>→</i></span>${priceOf(p)?`<span class="pc-buy" role="button" data-buy="${p.id}">Buy ${fmt(priceOf(p).price)}</span>`:''}</div></div></a>`}



const BLOG_TABS=['Mosquitoes','Cockroaches','Flies','Ants','Rats','Kitchen cleaning'];
const BLOGS=[
 {t:'Mosquitoes',h:'What keeps mosquitoes away? Best mosquito killer for home',img:'avatar-mosquito-spray-blue-banner',link:'products.html#household/mosquito-spray'},
 {t:'Mosquitoes',h:'Mosquitoes in India: how mosquito killer spray helps',img:'avatar-mosquito-spray-black-green',link:'products.html#household/mosquito-spray'},
 {t:'Mosquitoes',h:'Coil or liquid vaporizer: which is right for your bedroom?',img:'avatar-mosquito-coil-vaporizer-set',link:'products.html#household/mosquito-vaporizer'},
 {t:'Cockroaches',h:'Why cockroaches keep coming back to your kitchen',img:'avatar-cockroach-spray-red-banner-1',link:'products.html#household/cockroach-spray'},
 {t:'Cockroaches',h:'Gel, chalk or spray? Picking the right cockroach killer',img:'avatar-cockroach-ant-chalk-dark',link:'products.html#household/chalk'},
 {t:'Flies',h:'Keep flies away from food: simple habits that work',img:'avatar-flies-killer-chalk-fly',link:'products.html#household/flies-killer-chalk'},
 {t:'Ants',h:'Stop ant trails at the entry points',img:'avatar-cockroach-ant-chalk-bedbugs',link:'products.html#household/chalk'},
 {t:'Rats',h:'Signs of rats at home and how to place glue pads safely',img:'avatar-household-range-banner-1',link:'products.html#household/rat-glue'},
 {t:'Kitchen cleaning',h:'A monthly kitchen cleaning routine for a pest-free home',img:'avatar-household-range-green-banner',link:'products.html'}
];
const VID_TABS=['Home pest control solution','Product demos','Brand film'];
// OWN VIDEOS: put your .mp4 in /videos and set file:'videos/name.mp4'. (Optional YouTube: url:'https://www.youtube.com/embed/VIDEO_ID')
// Old note: add a real video link in "url" (YouTube embed link, e.g. https://www.youtube.com/embed/VIDEO_ID)
const VIDEOS=[
 {t:'Home pest control solution',h:'Avatar Cockroach Spray: your home pest control',img:'avatar-cockroach-spray-red-banner-2',file:'videos/cockroach-spray.mp4',url:''},
 {t:'Home pest control solution',h:'Kill hidden cockroaches with Avatar chalk',img:'avatar-cockroach-ant-chalk-lion',file:'videos/cockroach-chalk.mp4',url:''},
 {t:'Home pest control solution',h:'Keep mosquitoes away all night',img:'avatar-mosquito-vaporizer-45-nights',file:'videos/mosquito-night.mp4',url:''},
 {t:'Product demos',h:'How to use Avatar Mosquito Spray Killer',img:'avatar-mosquito-spray-lime-green',file:'videos/mosquito-spray-how.mp4',url:''},
 {t:'Product demos',h:'How to use Avatar Flies Killer Chalk',img:'avatar-flies-killer-chalk-red',file:'videos/flies-chalk-how.mp4',url:''},
 {t:'Product demos',h:'Using a mosquito racquet safely',img:'avatar-household-range-banner-2',file:'videos/racquet-safety.mp4',url:''},
 {t:'Brand film',h:'Avatar: powerful protection for a safer home',img:'avatar-household-range-banner-1',file:'videos/brand-film.mp4',url:''}
];
const TESTIMONIALS=[
 {n:'Sample customer name',t:'Replace this sample with a verified customer review. Add the name, city and rating exactly as given by the customer.'},
 {n:'Sample dealer name',t:'Replace this sample with verified dealer feedback about product quality, delivery or support.'},
 {n:'Sample retailer name',t:'Replace this sample with a verified retailer testimonial. Remove the "Sample" label once real feedback is added.'}
];
const FAQS=[
 ['Which products do you offer?','We offer the Avatar household pest-control range: mosquito and cockroach sprays, chalk, coils, liquid vaporizers, racquets, gels and rat control. Use the Our Products page to browse every product.'],
 ['How do I place an enquiry?','Click "Enquire" on any product card, or open the Enquiry page, choose a product, and send your details. Our team will respond with the information you need.'],
 ['Do you supply to dealers and retailers?','Yes — choose "B2B / Dealer" or "Retail" in the enquiry message, or call the numbers on the Contact page. (Update with your approved policy.)'],
 ['Is there a warranty on the products?','Warranty terms vary by brand and product. Please ask in your enquiry and we will confirm the terms. (Update with your approved policy.)'],
 ['How should I use household pest-control products safely?','Always read and follow the product label. Keep products away from children and pets, and store them as instructed.']
];

/* ---------- COMMON: nav, header, reveal, FAQ, totop ---------- */
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
paintIcons();

// mobile nav
const burger=$('#burger'),mnav=$('#mnav');
if(burger&&mnav){burger.addEventListener('click',()=>{const o=mnav.classList.toggle('open');burger.setAttribute('aria-expanded',o);burger.textContent=o?'×':'☰'});
  $$('a',mnav).forEach(a=>a.addEventListener('click',()=>{mnav.classList.remove('open');burger.textContent='☰'}))}

// header shadow + to-top
const header=$('.header'),totop=$('#totop');
addEventListener('scroll',()=>{header&&header.classList.toggle('scrolled',scrollY>20);totop&&totop.classList.toggle('show',scrollY>500)},{passive:true});
totop&&totop.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));

// reveal on scroll
function initReveal(root=document){
  const items=$$('.reveal:not(.in)',root);
  if(!('IntersectionObserver' in window)){items.forEach(i=>i.classList.add('in'));return}
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.12});
  items.forEach(i=>io.observe(i));
}
initReveal();

// FAQ build + accordion (shared look: grey rows, + / - toggle)
function faqHTML(list){return list.map((f,i)=>`<div class="faq-item${i===0?' open':''}"><button class="faq-q" aria-expanded="${i===0}"><span>${f[0]}</span><span class="pl"></span></button><div class="faq-a"><p>${f[1]}</p></div></div>`).join('')}
const faqList=$('#faqList');
if(faqList)faqList.innerHTML=faqHTML(FAQS);
document.addEventListener('click',e=>{const b=e.target.closest('.faq-q');if(!b)return;const it=b.parentElement,list=it.parentElement;const open=!it.classList.contains('open');$$('.faq-item',list).forEach(x=>{x.classList.remove('open');$('.faq-q',x).setAttribute('aria-expanded',false)});it.classList.toggle('open',open);b.setAttribute('aria-expanded',open)});

// brand dropdown + footer lists
$$('[data-brand-links]').forEach(el=>{el.innerHTML=HOUSEHOLD.map(p=>`<a href="products.html#household/${p.id}">${p.name}</a>`).join('')});
$$('[data-house-li]').forEach(el=>{el.innerHTML=HOUSEHOLD.map(p=>`<li><a href="products.html#household/${p.id}">${p.name}</a></li>`).join('')});
const yr=$('#year');if(yr)yr.textContent=new Date().getFullYear();

/* ---------- SECTION 1 + 2: SLIDERS + ICON STRIP ---------- */
const slidesEl=$('#slides');
if(slidesEl){
  const hero=$('#hero'),strip=$('#iconRow'),dotsEl=$('#dots'),prog=$('#progress');
  slidesEl.innerHTML=SLIDES.map((b,i)=>`
   <a class="slide${i===0?' active':''}" href="${b.link}" aria-roledescription="slide" aria-label="${i+1} of ${SLIDES.length}: ${b.name}"${i===0?'':' tabindex="-1"'}>
     <img class="bgblur" src="images/banners/${b.img}.jpg" alt="" aria-hidden="true"${i<2?'':' loading="lazy"'}>
     <img class="bgimg" src="images/banners/${b.img}.jpg" alt="${b.name} banner"${i<2?'':' loading="lazy"'}></a>`).join('');
  const STRIP=[{id:'all',label:'All Products',icon:'shield'}].concat(PESTS.map(p=>({id:p.id,label:p.name,icon:p.icon})));
  strip.innerHTML=STRIP.map((p,i)=>`<button class="ico-btn${i===0?' on':''}" data-p="${p.id}" aria-label="Show ${p.label}">${icon(p.icon)}<span>${p.label}</span></button>`).join('');
  dotsEl.innerHTML=SLIDES.map((b,i)=>`<button class="${i===0?'on':''}" data-i="${i}" aria-label="Slide ${i+1}"></button>`).join('');
  paintIcons(hero);paintIcons(strip);
  const slides=$$('.slide',slidesEl),dots=$$('button',dotsEl),icos=$$('.ico-btn',strip);
  let cur=0,timer,first=true;

  /* ---- Slide sound effects (synthesised with Web Audio, no audio files) ---- */
  let actx=null,soundOn=true;
  try{soundOn=localStorage.getItem('avatarSound')!=='off'}catch(e){}
  const sBtn=document.createElement('button');sBtn.className='sound-btn';sBtn.type='button';hero.appendChild(sBtn);
  const paintSound=()=>{const locked=!actx||actx.state!=='running';
    sBtn.setAttribute('aria-pressed',soundOn);
    sBtn.innerHTML=(soundOn?'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z"/></svg>':'<svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.6 3L19 9.6 17.6 8.2 15.2 10.6 12.8 8.2 11.4 9.6 13.8 12l-2.4 2.4 1.4 1.4 2.4-2.4 2.4 2.4 1.4-1.4z"/></svg>')+'<span>'+(soundOn?(locked?'Tap for sound':'Sound on'):'Sound off')+'</span>'};
  const ensure=()=>{try{if(!actx){const C=window.AudioContext||window.webkitAudioContext;if(!C)return false;actx=new C()}if(actx.state==='suspended')actx.resume();return true}catch(e){return false}};
  const unlock=()=>{if(soundOn)ensure();setTimeout(paintSound,120)};
  ['pointerdown','keydown','touchstart'].forEach(ev=>addEventListener(ev,unlock,{once:true,passive:true}));
  sBtn.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();soundOn=!soundOn;try{localStorage.setItem('avatarSound',soundOn?'on':'off')}catch(_){}if(soundOn){ensure();SFX[SLIDES[cur].pest]&&setTimeout(()=>play(SLIDES[cur].pest),60)}paintSound()});
  const noise=(d)=>{const n=Math.floor(actx.sampleRate*d),b=actx.createBuffer(1,n,actx.sampleRate),a=b.getChannelData(0);for(let i=0;i<n;i++)a[i]=Math.random()*2-1;const s=actx.createBufferSource();s.buffer=b;return s};
  const env=(g,t,a,peak,hold,rel)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(peak,t+a);g.gain.setValueAtTime(peak,t+a+hold);g.gain.exponentialRampToValueAtTime(0.0001,t+a+hold+rel)};
  const SFX={
    mosquitoes(t){/* thin rising-falling whine */
      const o=actx.createOscillator(),l=actx.createOscillator(),lg=actx.createGain(),g=actx.createGain(),hp=actx.createBiquadFilter();
      o.type='sawtooth';o.frequency.setValueAtTime(480,t);o.frequency.linearRampToValueAtTime(760,t+.6);o.frequency.linearRampToValueAtTime(520,t+1.3);
      l.frequency.value=9;lg.gain.value=26;l.connect(lg);lg.connect(o.frequency);hp.type='highpass';hp.frequency.value=350;
      env(g,t,.15,.05,.8,.4);o.connect(hp);hp.connect(g);g.connect(actx.destination);o.start(t);l.start(t);o.stop(t+1.5);l.stop(t+1.5)},
    cockroaches(t){/* scuttling clicks */
      for(let i=0;i<10;i++){const s=noise(.05),f=actx.createBiquadFilter(),g=actx.createGain(),st=t+i*.09+Math.random()*.04;
        f.type='bandpass';f.frequency.value=2200+Math.random()*2200;f.Q.value=1.4;env(g,st,.004,.16,.01,.04);s.connect(f);f.connect(g);g.connect(actx.destination);s.start(st);s.stop(st+.06)}},
    flies(t){/* fluttering low buzz with fly-by */
      const o=actx.createOscillator(),l=actx.createOscillator(),lg=actx.createGain(),g=actx.createGain(),lp=actx.createBiquadFilter(),am=actx.createGain();
      o.type='sawtooth';o.frequency.setValueAtTime(130,t);o.frequency.linearRampToValueAtTime(230,t+.6);o.frequency.linearRampToValueAtTime(140,t+1.3);
      l.type='square';l.frequency.value=38;lg.gain.value=.5;am.gain.value=.5;l.connect(lg);lg.connect(am.gain);
      lp.type='lowpass';lp.frequency.value=1100;env(g,t,.2,.13,.7,.4);o.connect(am);am.connect(lp);lp.connect(g);g.connect(actx.destination);o.start(t);l.start(t);o.stop(t+1.5);l.stop(t+1.5)},
    ants(t){/* tiny rapid tapping */
      for(let i=0;i<16;i++){const o=actx.createOscillator(),g=actx.createGain(),st=t+i*.055+(i%3)*.012;
        o.type='sine';o.frequency.value=3200+(i%4)*260;env(g,st,.002,.07,.004,.018);o.connect(g);g.connect(actx.destination);o.start(st);o.stop(st+.04)}},
    rats(t){/* squeaks */
      [0,.17,.36].forEach((d,i)=>{const o=actx.createOscillator(),g=actx.createGain(),st=t+d;
        o.type='triangle';o.frequency.setValueAtTime(1700,st);o.frequency.exponentialRampToValueAtTime(3300,st+.07);o.frequency.exponentialRampToValueAtTime(2200,st+.13);
        env(g,st,.01,.09,.05,.07);o.connect(g);g.connect(actx.destination);o.start(st);o.stop(st+.2)})},
    all(t){/* soft chime */
      [880,1320].forEach((f,i)=>{const o=actx.createOscillator(),g=actx.createGain(),st=t+i*.14;o.type='sine';o.frequency.value=f;env(g,st,.01,.08,.02,.6);o.connect(g);g.connect(actx.destination);o.start(st);o.stop(st+.8)})}
  };
  /* Real recordings: put sounds/<pest>.mp3 (mosquitoes, cockroaches, flies, ants, rats, all). Missing file -> synthesised fallback. */
  const rec={};
  function synth(pest){try{(SFX[pest]||SFX.all)(actx.currentTime+.02)}catch(e){}}
  function play(pest){if(!soundOn||!actx||actx.state!=='running')return;
    Object.values(rec).forEach(a=>{if(a&&!a.paused)a.pause()});
    if(rec[pest]===false)return synth(pest);
    let a=rec[pest];
    if(!a){a=rec[pest]=new Audio('sounds/'+pest+'.mp3');a.preload='auto';a.volume=.7;
      a.addEventListener('error',()=>{rec[pest]=false});
      a.addEventListener('timeupdate',()=>{if(a.currentTime>3)a.pause()})}
    try{a.currentTime=0;const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{rec[pest]=false;synth(pest)})}catch(e){rec[pest]=false;synth(pest)}}
  paintSound();
  function go(n){cur=(n+slides.length)%slides.length;
    slides.forEach((s,i)=>{s.classList.toggle('active',i===cur);s.tabIndex=i===cur?0:-1});
    dots.forEach((d,i)=>d.classList.toggle('on',i===cur));
    icos.forEach(d=>d.classList.toggle('on',d.dataset.p===SLIDES[cur].pest));
    prog.classList.remove('run');void prog.offsetWidth;prog.classList.add('run');restart();if(first)first=false;else play(SLIDES[cur].pest)}
  function restart(){clearTimeout(timer);if(matchMedia('(prefers-reduced-motion:reduce)').matches)return;timer=setTimeout(()=>go(cur+1),6000)}
  $('#prev').addEventListener('click',()=>go(cur-1));$('#next').addEventListener('click',()=>go(cur+1));
  dots.forEach(d=>d.addEventListener('click',()=>go(+d.dataset.i)));
  icos.forEach(d=>d.addEventListener('click',()=>{const k=SLIDES.findIndex(x=>x.pest===d.dataset.p);
    if(k>=0){hero.scrollIntoView({behavior:'smooth',block:'nearest'});go(k)}else location.href='products.html#household/rat-glue'}));
  hero.addEventListener('mouseenter',()=>{clearTimeout(timer);prog.style.animationPlayState='paused'});
  hero.addEventListener('mouseleave',()=>{prog.style.animationPlayState='running';restart()});
  let sx=0,moved=false;hero.addEventListener('touchstart',e=>{sx=e.touches[0].clientX;moved=false},{passive:true});
  hero.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50){moved=true;go(cur+(dx<0?1:-1))}});
  slidesEl.addEventListener('click',e=>{if(moved){e.preventDefault();moved=false}});
  hero.addEventListener('keydown',e=>{if(e.key==='ArrowRight')go(cur+1);if(e.key==='ArrowLeft')go(cur-1)});
  go(0);
}

/* ---------- SECTION 7: TESTIMONIALS carousel ---------- */
const tmStage=$('#tmStage');
if(tmStage){
  tmStage.innerHTML=TESTIMONIALS.map((t,i)=>`<div class="tm${i===0?' on':''}"><span class="q">“</span><p>${t.t}</p><div class="who"><span>${t.n}</span><span class="stars">★★★★★</span></div></div>`).join('');
  const dotsT=$('#tmDots');dotsT.innerHTML=TESTIMONIALS.map((t,i)=>`<button class="${i===0?'on':''}" aria-label="Testimonial ${i+1}"></button>`).join('');
  const tms=$$('.tm',tmStage),tds=$$('button',dotsT);let ti=0,tt;
  const show=n=>{ti=(n+tms.length)%tms.length;tms.forEach((x,i)=>x.classList.toggle('on',i===ti));tds.forEach((x,i)=>x.classList.toggle('on',i===ti));clearInterval(tt);tt=setInterval(()=>show(ti+1),5500)};
  tds.forEach((d,i)=>d.addEventListener('click',()=>show(i)));show(0);
}

/* ---------- OUR PRODUCTS PAGE: household range + product pages ---------- */
const subRoot=$('#subRoot');
if(subRoot){
  const brandBanner=b=>`<div class="brand-banner" style="--c1:${b.c1};--c2:${b.c2};--accent:${b.accent}"><div><span class="eyebrow on-dark">${b.tag}</span><h2 style="margin-top:12px">${b.name}</h2><p>${b.blurb}</p></div>${icon(b.icon)}</div>`;

  function showHousehold(){
    const rs=$('#relSec');if(rs)rs.hidden=true;
    subRoot.innerHTML=`<div class="subpage on"><div class="sec-head center"><h1 class="sec-title bold-title">Our products</h1><p class="lead">Explore individual products and pick the right one for your pest.</p></div>
      <div class="choose" id="choose"></div></div>`;
    $('#choose').innerHTML=HOUSEHOLD.map((p,i)=>pcard(p,{i})).join('');
  }

  const prodFaqs=p=>{const w=(p.usage.WHERE||p.usage.USAGE||[]).join(', ').toLowerCase(),c=(p.usage.CAUTION||p.usage.PRECAUTIONS||[]).join('. ');return[
    [`Is ${p.name} effective against ${p.pest.replace(/·/g,'and').toLowerCase()}?`,`Yes, it is made for ${p.pest.replace(/·/g,'and').toLowerCase()}. Use it as directed on the label. (Sample copy — replace with approved answer.)`],
    [`Where should I use ${p.name}?`,w?`Recommended places: ${w}. (Sample copy — replace with approved answer.)`:'Use it where the pest is seen, as per the label. (Sample copy — replace with approved answer.)'],
    [`What precautions should I take when using ${p.name}?`,(c?c+'. ':'Keep out of reach of children and pets. ')+'Always follow the product label. (Sample copy — replace with approved answer.)']]};
  function showProduct(id){
    const p=HOUSEHOLD.find(x=>x.id===id);if(!p)return showHousehold();
    const pests=PESTS.filter(x=>x.recs.includes(id));
    const keys=Object.keys(p.usage);
    const kills=p.pest.split('·').map(s=>s.trim()).join(' & ').toUpperCase();
    const others=HOUSEHOLD.filter(x=>x.id!==id);
    const related=others.filter(x=>pests.some(z=>z.recs.includes(x.id))).concat(others).filter((x,i,arr)=>arr.indexOf(x)===i).slice(0,3);
    const stepIcon=(k,j,t)=>`<span class="pimg">${pencilSVG(t||'',j+1)}</span>`;
    subRoot.innerHTML=`<div class="subpage on pdx">
      <a class="backlink" href="#household">⟵ <b>Go back to all products</b></a>
      <div class="crumbs"><a href="index.html">Home</a> › <a href="products.html">Products</a> › <b>${p.name}</b></div>
      <div class="pdx-hero" style="--c1:${p.c1};--c2:${p.c2};--accent:${p.accent}"><div class="pdx-shape"></div>
        <div class="pdx-copy"><h1>${p.name}</h1><p>${p.line}</p><a class="btn btn-leaf" href="enquiry.html?product=${encodeURIComponent(p.name)}">Enquire now ${icon('arrow')}</a>${buybox(p)}</div>
        <div class="pdx-fig" style="background:${pImg(p).bg}"><img src="${pImg(p).src}" alt="${p.name}"></div></div>
      <div class="pdx-kill"><h2 class="bold-title">Kills ${kills}.</h2><p>${p.desc}</p></div>
      <hr class="pdx-hr">
      <div class="pdx-block"><h2 class="bold-title">Know your enemy</h2><p class="sub">Learn about the pests that infest your home and the diseases they spread.</p>
        ${pests.map(x=>`<div class="pdx-enemy"><div class="ylabel">${icon(x.icon)}<b>${x.name}</b></div><div><p>${x.text}</p><p class="small"><b>Diseases / risks:</b> ${x.diseases}<br><b>Strengths:</b> ${x.strength}<br><b>Weaknesses:</b> ${x.weak}</p></div></div>`).join('')}</div>
      ${p.features?`<div class="pdx-block"><h2 class="bold-title">Features</h2><div class="feats">${p.features.map(f=>`<div>${icon(f[0])}<b>${f[1]}</b>${f[2]}</div>`).join('')}</div></div>`:''}
      <div class="pdx-block"><h2 class="bold-title">Available for</h2><div class="pdx-avail">${p.variants.map(v=>`<div><span class="av-img" style="background:${pImg(p).bg}"><img src="${pImg(p).src}" alt=""></span><span>${v}</span></div>`).join('')}</div></div>
      <div class="pdx-details"><h2 class="bold-title">Other details</h2><p>Country of origin: ${p.origin}</p><p>Manufacturer's address:</p><p class="addr">${p.maker}</p></div>
      <div class="pdx-usage"><h2 class="bold-title">Usage instructions</h2><p class="sub">Each enemy has its own strengths. And weaknesses. If you successfully lock the target, you can kill it.</p>
        <div class="ytabs" id="uTabs">${keys.map((k,i)=>`<button class="${i===0?'on':''}" data-k="${k}">${k}?</button>`).join('')}</div>
        <div class="upanels">${keys.map((k,i)=>`<div class="upanel${i===0?' on':''}" data-k="${k}">${p.usage[k].map((s,j)=>`<div class="ustep">${stepIcon(k,j,s)}<p>${s}</p></div>`).join('')}</div>`).join('')}</div></div>
      <p class="note">Sample content shown. Replace with the approved label text; always follow the official product label.</p>
      <div class="pdx-faq"><h2 class="bold-title">FAQ's</h2><p>Find answers to this product and all your pest control queries</p><button class="ybtn" id="faqToggle" aria-expanded="false" aria-controls="prodFaq">Explore</button><div class="faq-list" id="prodFaq" hidden>${faqHTML(prodFaqs(p))}</div></div></div>`;
    $('#uTabs').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#uTabs button').forEach(x=>x.classList.toggle('on',x===b));$$('.upanel').forEach(x=>x.classList.toggle('on',x.dataset.k===b.dataset.k))});
    $('#faqToggle').addEventListener('click',e=>{const l=$('#prodFaq');l.hidden=!l.hidden;e.currentTarget.setAttribute('aria-expanded',!l.hidden);e.currentTarget.textContent=l.hidden?'Explore':'Close'});
    // related products render after blogs (placed in #relRoot)
    $('#relRoot').innerHTML=`<div class="wrap"><h2 class="bold-title center-t">Explore related products</h2><div class="relgrid">${related.map((r,i)=>pcard(r,{i})).join('')}</div></div>`;
    $('#relSec').hidden=false;
    paintIcons(subRoot);
  }

  function route(first){
    const h=decodeURIComponent(location.hash.slice(1)),[b,p]=h.split('/');
    if(b==='household'&&p)showProduct(p);else showHousehold();
    if(!first)scrollTo({top:0,behavior:'smooth'});
  }
  addEventListener('hashchange',()=>route(false));
  route(true);
}

/* ---------- ENQUIRY FORM ---------- */
const form=$('#enquiryForm');
if(form){
  const sel=$('#product');
  sel.innerHTML='<option value="">Select products</option>'+
    HOUSEHOLD.map(p=>`<option>${p.name}</option>`).join('')+'<option>More than one product</option>';
  const qp=new URLSearchParams(location.search).get('product');
  if(qp){let o=[...sel.options].find(x=>x.value===qp||x.textContent===qp||qp.toLowerCase().startsWith(x.textContent.toLowerCase()+' '));if(!o){o=new Option(qp,qp);sel.add(o)}sel.value=o.value}
  form.addEventListener('submit',e=>{
    e.preventDefault();let ok=true;
    $$('.field',form).forEach(f=>{const c=$('.control',f);if(!c)return;const bad=c.required&&!c.value.trim()||c.type==='email'&&c.value&&!/^\S+@\S+\.\S+$/.test(c.value);f.classList.toggle('bad',!!bad);if(bad)ok=false});
    if(!$('#robot').checked)ok=false,$('#robotErr').style.display='block';else $('#robotErr').style.display='none';
    if(!ok)return;
    const d=new FormData(form);
    const text=['HE AVATAR PRODUCT ENQUIRY','-------------------------',`Name: ${d.get('name')}`,`Email: ${d.get('email')}`,`Phone: ${d.get('phone')||'Not provided'}`,`City: ${d.get('city')||'Not provided'}`,`Product: ${d.get('product')||'Not selected'}`,'','Message:',d.get('message')||'—'].join('\n');
    $('#summary').value=text;$('#result').classList.add('show');$('#result').scrollIntoView({behavior:'smooth',block:'nearest'});
  });
  $('#copyBtn').addEventListener('click',async()=>{const s=$('#copyStatus');try{await navigator.clipboard.writeText($('#summary').value);s.textContent='Enquiry summary copied.'}catch(_){$('#summary').select();s.textContent='Select and copy the text manually.'}});
}

/* ---------- HOME: CHOOSE / EXPLORE / KNOW YOUR ENEMY / BLOGS / VIDEOS ---------- */
const homeChoose=$('#homeChoose');
if(homeChoose){
  const card=(p,i,big)=>pcard(p,{i,big,href:'products.html#household/'+p.id,label:'Know more'});
  homeChoose.innerHTML=HOUSEHOLD.slice(0,2).map((p,i)=>card(p,i,true)).join('');
  $('#homeRange').innerHTML=HOUSEHOLD.slice(2).map((p,i)=>card(p,i,false)).join('');
  const stage=$('#enemyStage'),tiles=$('#homePestWheel');
  tiles.innerHTML=PESTS.map(p=>`<button class="ptile" data-id="${p.id}"><span class="hexw"><img src="images/pests/${p.id}.jpg" alt=""></span><span class="pn">${p.name}</span></button>`).join('');
  const pick=id=>{const p=PESTS.find(x=>x.id===id);$$('.ptile',tiles).forEach(x=>x.classList.toggle('on',x.dataset.id===id));
    stage.innerHTML=`<div class="xl"><div class="xlab">Diseases</div><p>${p.diseases}</p><div class="xlab" style="margin-top:34px">Strengths</div><p>${p.strength}</p></div>
      <div class="xc" key="${id}"><svg class="rings hexring" viewBox="0 0 260 260" aria-hidden="true"><polygon class="h1" points="130,8 236,69 236,191 130,252 24,191 24,69"/><polygon class="h2" points="130,26 220,78 220,182 130,234 40,182 40,78"/><g class="hcells"><polygon points="236,30 250,38 250,54 236,62 222,54 222,38"/><polygon points="24,206 38,214 38,230 24,238 10,230 10,214"/><polygon points="250,206 258,211 258,221 250,226 242,221 242,211"/></g></svg><span class="xpest"><img class="xphoto" src="images/pests/${p.id}.jpg" alt="${p.name}"></span></div>
      <div class="xr"><div class="xlab">Weaknesses</div><p>${p.weak}</p><div class="xprods">${p.recs.map(r=>{const h=HOUSEHOLD.find(x=>x.id===r);return `<a href="products.html#household/${r}"><span class="xp-img" style="background:${pImg(h).bg}"><img src="${pImg(h).src}" alt=""></span><span>${h.name} ›</span></a>`}).join('')}</div></div>`;paintIcons(stage)};
  $$('.ptile',tiles).forEach(x=>x.addEventListener('click',()=>pick(x.dataset.id)));pick('mosquitoes');paintIcons(tiles);

}

/* ---------- SHARED: BLOGS + VIDEOS ---------- */
{
  const tabs=(el,list,cb)=>{el.innerHTML=list.map((t,i)=>`<button role="tab" class="${i===0?'on':''}" data-t="${t}">${t}</button>`).join('');
    el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',el).forEach(x=>x.classList.toggle('on',x===b));cb(b.dataset.t)})};
  if($('#blogGrid')){
  let bt=BLOG_TABS.find(t=>BLOGS.some(b=>b.t===t)),bi=0;
  const grid=$('#blogGrid');grid.classList.add('bcar');const more=$('#blogMore');if(more)more.hidden=true;
  const drawBlogs=(dir=0)=>{const l=BLOGS.filter(b=>b.t===bt);
    if(!l.length){grid.innerHTML='<p class="empty-note">Posts coming soon.</p>';return}
    bi=(bi+l.length)%l.length;const b=l[bi],many=l.length>1;
    grid.innerHTML=`<div class="bc-stage">${many?'<button type="button" class="bc-arrow prev" aria-label="Previous">\u2039</button>':''}
      <a class="bc-slide${dir?(dir>0?' from-r':' from-l'):''}" href="${b.link}"><img class="bc-img" src="images/photos/${b.img}.jpg" alt="${b.h}"></a>
      ${many?'<button type="button" class="bc-arrow next" aria-label="Next">\u203A</button>':''}</div>
      <div class="bc-cap"><h3>${b.h}</h3><a class="btn btn-dark" href="${b.link}">Know more \u2197</a></div>
      ${many?`<div class="bc-dots">${l.map((x,i)=>`<button type="button" class="${i===bi?'on':''}" data-i="${i}" aria-label="Post ${i+1} of ${l.length}"></button>`).join('')}<span class="bc-count">${bi+1} / ${l.length}</span></div>`:''}`};
  grid.addEventListener('click',e=>{const a=e.target.closest('.bc-arrow'),d=e.target.closest('.bc-dots button');
    if(a){e.preventDefault();const dir=a.classList.contains('next')?1:-1;bi+=dir;drawBlogs(dir)}
    else if(d){const n=+d.dataset.i;const dir=n>=bi?1:-1;bi=n;drawBlogs(dir)}});
  let bx=0;grid.addEventListener('touchstart',e=>{bx=e.touches[0].clientX},{passive:true});
  grid.addEventListener('touchend',e=>{const dx=e.changedTouches[0].clientX-bx;if(Math.abs(dx)>50){const dir=dx<0?1:-1;bi+=dir;drawBlogs(dir)}});
  tabs($('#blogTabs'),BLOG_TABS,t=>{bt=t;bi=0;drawBlogs()});drawBlogs();
  }
  if($('#vidGrid')){
  const drawVids=t=>{$('#vidGrid').innerHTML=VIDEOS.map((v,i)=>({v,i})).filter(x=>x.v.t===t).map(({v,i})=>`<button class="mcard vcard" data-i="${i}" aria-label="Play: ${v.h}"><img src="images/photos/${v.img}.jpg" alt="" loading="lazy"><div class="mshade"></div><h3>${v.h}</h3><span class="play"><svg viewBox="0 0 24 24"><path d="M9 7l8 5-8 5z"/></svg></span></button>`).join('')};
  tabs($('#vidTabs'),VID_TABS,drawVids);drawVids(VID_TABS[0]);
  const vm=$('#vmodal'),vf=$('#vframe');
  const closeV=()=>{const v=$('video',vf);if(v)v.pause();vm.hidden=true;vf.innerHTML=''};
  $('#vidGrid').addEventListener('click',e=>{const c=e.target.closest('.vcard');if(!c)return;const v=VIDEOS[+c.dataset.i];
    vf.innerHTML=v.file?`<video controls autoplay playsinline preload="metadata" poster="images/photos/${v.img}.jpg" src="${v.file}"></video>`:v.url?`<iframe src="${v.url}" title="${v.h}" allow="autoplay; encrypted-media" allowfullscreen></iframe>`:`<div class="vsoon"><b>${v.h}</b><p>Video coming soon. Add your file in <code>VIDEOS</code> (file:'videos/name.mp4') in script.js.</p></div>`;vm.hidden=false});
  $('#vclose').addEventListener('click',closeV);vm.addEventListener('click',e=>{if(e.target===vm)closeV()});addEventListener('keydown',e=>{if(e.key==='Escape')closeV()});
  }
}
