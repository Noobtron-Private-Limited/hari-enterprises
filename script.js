(function(){
var mb=document.getElementById('mb'),nv=document.getElementById('nav');
if(mb){mb.addEventListener('click',function(){var o=nv.classList.toggle('open');mb.setAttribute('aria-expanded',o)})}
var HB=[
 ['h-hegroup','about.html','HE Group'],
 ['h-avatar-mosquito','he_avatar_website/index.html','HE Avatar - Mosquito Spray Killer'],
 ['h-avatar-cockroach','he_avatar_website/index.html','HE Avatar - Cockroach Spray Killer'],
 ['h-avatar-chalk','he_avatar_website/index.html','HE Avatar - Cockroach & Ant Killer Chalk'],
 ['h-avatar-flies','he_avatar_website/index.html','HE Avatar - Flies Killer Chalk'],
 ['h-avatar-spray-blue','he_avatar_website/index.html','HE Avatar - Mosquito Spray Range'],
 ['h-yage','products.html#yage','Yage'],['h-pramie','products.html#pramie','Pramie'],['h-novoo','products.html#novoo','Novoo'],['h-tomtoc','products.html#tomtoc','Tomtoc'],['h-sharp','products.html#sharp','Sharp'],['h-onikuma','products.html#onikuma','Onikuma'],['h-onebeat','products.html#onebeat','One Beat'],['h-ahgha','products.html#ahgha','AHGHA'],['h-bitez','products.html#bitez','BITEz']];
var hk=document.getElementById('hbTrack');
if(hk){var hi=0,ht,hd=document.getElementById('hbDots'),hsx=null;
 hk.innerHTML=HB.map(function(x,n){return '<a class="hb-slide'+(n?'':' on')+'" href="'+x[1]+'" aria-label="'+x[2]+'"'+(n?' tabindex="-1"':'')+'><img src="images/banners/'+x[0]+'.jpg" width="1600" height="500" alt="'+x[2]+'"'+(n?' loading="lazy"':'')+'></a>'}).join('');
 hd.innerHTML=HB.map(function(x,n){return '<button class="'+(n?'':'on')+'" aria-label="Banner '+(n+1)+': '+x[2]+'"></button>'}).join('');
 var hsl=hk.children,hdt=hd.children;
 function hgo(n){hsl[hi].classList.remove('on');hsl[hi].tabIndex=-1;hdt[hi].classList.remove('on');hi=(n+HB.length)%HB.length;hsl[hi].classList.add('on');hsl[hi].tabIndex=0;hdt[hi].classList.add('on');clearInterval(ht);ht=setInterval(function(){hgo(hi+1)},5500)}
 document.getElementById('hbPrev').onclick=function(){hgo(hi-1)};document.getElementById('hbNext').onclick=function(){hgo(hi+1)};
 Array.prototype.forEach.call(hdt,function(b,n){b.onclick=function(){hgo(n)}});
 hk.addEventListener('touchstart',function(e){hsx=e.touches[0].clientX},{passive:true});hk.addEventListener('touchend',function(e){if(hsx===null)return;var dx=e.changedTouches[0].clientX-hsx;if(Math.abs(dx)>40)hgo(hi+(dx<0?1:-1));hsx=null});
 document.getElementById('hb').addEventListener('mouseenter',function(){clearInterval(ht)});document.getElementById('hb').addEventListener('mouseleave',function(){hgo(hi)});
 ht=setInterval(function(){hgo(hi+1)},5500)}
/* ---------- HOME: product coverflow showcase ---------- */
var cfs=document.getElementById('cfStage');
if(cfs){var ALL=[];BRANDS.forEach(function(b){b.items.forEach(function(p){ALL.push({b:b,p:p})})});
 var cur=0,L=ALL,chipsEl=document.getElementById('shChips'),strip=document.getElementById('cfStrip');
 chipsEl.innerHTML='<button class="on" data-s="all">All products<em>'+ALL.length+'</em></button>'+BRANDS.map(function(b){return '<button data-s="'+b.slug+'">'+b.name+'<em>'+b.items.length+'</em></button>'}).join('');
 function drawStrip(){strip.innerHTML=L.map(function(x,k){return '<button data-k="'+k+'" aria-label="'+esc(x.p.n)+'"><img loading="lazy" decoding="async" src="'+x.p.thumb+'" alt=""></button>'}).join('')}
 function cf(){var n=L.length;cfs.innerHTML='';var R=n>=5?2:Math.floor((n-1)/2)+ (n===2?1:0);
  for(var o=-R;o<=R;o++){var k=cur+o;if(n>=5)k=(k%n+n)%n;else if(k<0||k>=n)continue;var x=L[k],a=Math.abs(o);
   var d=document.createElement('div');d.className='cf-card'+(o===0?' front':'');d.dataset.o=o;
   d.style.transform='translateX('+(o*62)+'%) translateZ('+(-a*160)+'px) rotateY('+(o*-28)+'deg) scale('+(1-a*.07)+')';d.style.zIndex=10-a;d.style.filter=a?'brightness('+(1-a*.2)+')':'none';
   d.innerHTML='<img src="'+x.p.thumb+'" alt="'+esc(x.b.name+' '+x.p.n)+'"><span class="cf-b" style="background:'+x.b.color+'">'+esc(x.b.name)+'</span>';cfs.appendChild(d)}
  var c=L[cur],tg=document.getElementById('cfTag');tg.textContent=c.b.name+' \u00b7 '+c.p.cat;tg.style.background=c.b.color;
  document.getElementById('cfName').textContent=c.p.n;document.getElementById('cfLine').textContent=c.p.line;
  document.getElementById('cfBuy').innerHTML=buybox(Object.assign({brand:c.b.name,name:c.p.n},c.p))+'<a class="cf-enq" href="'+enq(c.b.name,c.p.n)+'">Enquire / bulk order &rarr;</a>';
  document.getElementById('cfCount').textContent=(cur+1)+' / '+n;
  Array.prototype.forEach.call(strip.children,function(b,k){b.classList.toggle('on',k===cur)});var ab=strip.children[cur];if(ab)strip.scrollTo({left:ab.offsetLeft-strip.clientWidth/2+ab.offsetWidth/2,behavior:'smooth'})}
 function go(k){var n=L.length;cur=n>=5?(k%n+n)%n:Math.max(0,Math.min(n-1,k));cf()}
 function setF(s){L=s==='all'?ALL:ALL.filter(function(x){return x.b.slug===s});cur=0;drawStrip();cf();Array.prototype.forEach.call(chipsEl.children,function(b){b.classList.toggle('on',b.dataset.s===s)})}
 chipsEl.addEventListener('click',function(e){var b=e.target.closest('button');if(b)setF(b.dataset.s)});
 strip.addEventListener('click',function(e){var b=e.target.closest('button');if(b)go(+b.dataset.k)});
 cfs.addEventListener('click',function(e){var c=e.target.closest('.cf-card');if(!c)return;var o=+c.dataset.o;if(o)go(cur+o);else location.href='products.html#'+L[cur].b.slug});
 document.getElementById('cfPrev').onclick=function(){go(cur-1)};document.getElementById('cfNext').onclick=function(){go(cur+1)};
 var cfe=document.getElementById('cf');cfe.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(cur-1);if(e.key==='ArrowRight')go(cur+1)});
 var csx=null;cfe.addEventListener('touchstart',function(e){csx=e.touches[0].clientX},{passive:true});cfe.addEventListener('touchend',function(e){if(csx===null)return;var dx=e.changedTouches[0].clientX-csx;if(Math.abs(dx)>40)go(cur+(dx<0?1:-1));csx=null});
 drawStrip();cf()}
function cardBuy(x){var pr=typeof PRICES!=='undefined'&&PRICES[x.p.id];return pr?'<div class="pc-buy"><div><b>'+fmt(pr.price)+'</b><s>'+fmt(pr.mrp)+'</s></div><button type="button" class="pc-add" data-add="'+x.p.id+'">Add to cart</button></div>':'<span class="more">View details &rarr;</span>'}
function enq(b,p){return 'enquiry.html?brand='+encodeURIComponent(b)+'&product='+encodeURIComponent(p)}
function esc(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
var dr=document.getElementById('drop');
if(dr){dr.innerHTML='<div class="mm-grid">'+BRANDS.map(function(b){return '<a class="mm-card" href="products.html#'+b.slug+'" style="--bc:'+b.color+'"><img src="'+b.items[0].thumb+'" alt=""><span><b>'+b.name+'</b><small>'+esc(b.tag)+'</small><em>'+b.items.length+' products</em></span></a>'}).join('')+'<a class="mm-card mm-av" href="he_avatar_website/index.html"><span><b>HE Avatar &#8599;</b><small>Household pest control &mdash; on its own website</small><em>Visit site</em></span></a></div><div class="mm-foot"><span>Genuine products &middot; Nationwide delivery &middot; Dealer &amp; bulk pricing</span><a href="products.html">View complete catalogue &rarr;</a></div>'}
var bg=document.getElementById('bgrid');
if(bg){bg.innerHTML=BRANDS.map(function(b,n){return '<a class="bc" href="products.html#'+b.slug+'" style="--bc:'+b.color+'"><div class="bc-im"><img loading="lazy" src="'+b.items[0].thumb+'" alt="'+esc(b.name)+'"><span class="bc-n">'+String(n+1).padStart(2,'0')+'</span></div><div class="bc-bd"><h3>'+esc(b.name)+'</h3><p class="bc-tag">'+esc(b.tag)+'</p><ul>'+b.cats.slice(0,3).map(function(c){return '<li>'+esc(c)+'</li>'}).join('')+'</ul><div class="bc-ft"><span>'+b.items.length+' products</span><b>View range &rarr;</b></div></div></a>'}).join('')}
/* counters */
var tot=BRANDS.reduce(function(a,b){return a+b.items.length},0);
Array.prototype.forEach.call(document.querySelectorAll('[data-count]'),function(e){e.textContent=e.dataset.count==='brands'?BRANDS.length:tot+'+'});
/* certifications / testimonials */
var ce=document.getElementById('certGrid');
if(ce&&window.CERTS){ce.innerHTML=CERTS.map(function(c){return '<div class="cert"><div class="cert-i">'+c.icon+'</div><h3>'+esc(c.t)+'</h3><p>'+esc(c.d)+'</p><small>'+(c.no?esc(c.no):'Certificate details: add here')+'</small></div>'}).join('')}
var te=document.getElementById('tsTrack');
if(te&&window.TESTI){var ti=0,tt;te.innerHTML=TESTI.map(function(t,n){return '<figure class="ts'+(n?'':' on')+'"><blockquote>&ldquo;'+esc(t.q)+'&rdquo;</blockquote><figcaption><b>'+esc(t.n)+'</b><span>'+esc(t.c)+'</span>'+(t.sample?'<em>Sample &mdash; replace with a real review</em>':'')+'</figcaption></figure>'}).join('');
 var tdots=document.getElementById('tsDots');tdots.innerHTML=TESTI.map(function(t,n){return '<button class="'+(n?'':'on')+'" aria-label="Testimonial '+(n+1)+'"></button>'}).join('');
 function tgo(n){te.children[ti].classList.remove('on');tdots.children[ti].classList.remove('on');ti=(n+TESTI.length)%TESTI.length;te.children[ti].classList.add('on');tdots.children[ti].classList.add('on');clearInterval(tt);tt=setInterval(function(){tgo(ti+1)},6000)}
 Array.prototype.forEach.call(tdots.children,function(b,n){b.onclick=function(){tgo(n)}});tt=setInterval(function(){tgo(ti+1)},6000)}
/* ---------- PRODUCTS PAGE ---------- */
var pg=document.getElementById('pgrid');
if(pg){
 var total=BRANDS.reduce(function(a,b){return a+b.items.length},0);
 document.getElementById('sB').textContent=BRANDS.length;document.getElementById('sP').textContent=total;
 var tabs=document.getElementById('btabs'),chips=document.getElementById('chips'),bh=document.getElementById('bhead'),q=document.getElementById('q'),em=document.getElementById('empty');
 var cur='all',cat='All',list=[];
 tabs.innerHTML='<button class="btab" data-s="all" role="tab"><b>All brands</b><span>'+total+'</span></button>'+BRANDS.map(function(b){return '<button class="btab" data-s="'+b.slug+'" role="tab" style="--bc:'+b.color+'"><b>'+b.name+'</b><span>'+b.items.length+'</span></button>'}).join('');
 function brandOf(slug){return BRANDS.filter(function(x){return x.slug===slug})[0]}
 function show(slug,c){cur=(slug==='all'||brandOf(slug))?slug:'all';cat=c||'All';
  Array.prototype.forEach.call(tabs.children,function(t){var on=t.dataset.s===cur;t.classList.toggle('on',on);t.setAttribute('aria-selected',on)});
  var b=brandOf(cur);
  bh.innerHTML=b?'<div class="bh-in" style="--bc:'+b.color+'"><div><span class="eyebrow">Brand</span><h2>'+esc(b.name)+'</h2><p class="btag">'+esc(b.tag)+'</p><p class="bdesc">'+esc(b.desc)+'</p></div>'+(b.video?'<video class="bvid" controls preload="metadata" playsinline poster="'+b.poster+'" src="'+b.video+'"></video>':'')+'</div>':'<div class="bh-in all"><div><span class="eyebrow">Complete range</span><h2>Every brand. Every product.</h2><p class="bdesc">Browse the full HE Best &amp; Trust catalogue or choose a brand above to explore its range.</p></div></div>';
  var cats=b?b.cats:[];
  chips.innerHTML=b&&cats.length>1?['All'].concat(cats).map(function(x){return '<button class="chip'+(x===cat?' on':'')+'" data-c="'+esc(x)+'">'+esc(x)+'</button>'}).join(''):'';
  draw()}
 function draw(){var term=q.value.trim().toLowerCase();
  list=[];(cur==='all'?BRANDS:[brandOf(cur)]).forEach(function(b){b.items.forEach(function(p){if((cat==='All'||p.cat===cat)&&(!term||(p.n+' '+p.cat+' '+b.name).toLowerCase().indexOf(term)>-1))list.push({b:b,p:p})})});
  pg.innerHTML=list.map(function(x,k){return '<article class="pcard" data-k="'+k+'" tabindex="0" role="button" aria-label="View '+esc(x.p.n)+'"><div class="im"><img loading="lazy" src="'+x.p.thumb+'" alt="'+esc(x.b.name+' '+x.p.n)+'"><span class="bdg" style="background:'+x.b.color+'">'+esc(x.b.name)+'</span></div><div class="bd"><small>'+esc(x.p.cat)+'</small><h3>'+esc(x.p.n)+'</h3><p>'+esc(x.p.line)+'</p>'+cardBuy(x)+'</div></article>'}).join('');
  em.hidden=list.length>0}
 tabs.addEventListener('click',function(e){var t=e.target.closest('.btab');if(t){q.value='';location.hash=t.dataset.s;setTimeout(function(){tabs.scrollIntoView({behavior:'smooth',block:'start'})},60)}});
 chips.addEventListener('click',function(e){var c=e.target.closest('.chip');if(c){cat=c.dataset.c;Array.prototype.forEach.call(chips.children,function(x){x.classList.toggle('on',x===c)});draw()}});
 q.addEventListener('input',draw);
 window.addEventListener('hashchange',function(){show(location.hash.slice(1))});show(location.hash.slice(1)||'all');
 var lb=document.getElementById('lb'),li=0;
 function open(k){li=(k+list.length)%list.length;var x=list[li];var gal=[x.p.img].concat(x.p.alts||[]);document.getElementById('lbimg').src=x.p.img;var th=document.getElementById('lbth');th.innerHTML=gal.length>1?gal.map(function(g,n){return '<button class="'+(n?'':'on')+'" data-g="'+g+'"><img src="'+g+'" alt="View '+(n+1)+'"></button>'}).join(''):'';document.getElementById('lbimg').alt=x.p.n;
  var tg=document.getElementById('lbbr');tg.textContent=x.b.name+' · '+x.p.cat;tg.style.background=x.b.color;
  document.getElementById('lbname').textContent=x.p.n;document.getElementById('lbline').textContent=x.p.line;document.getElementById('lbbuy').innerHTML=buybox(Object.assign({brand:x.b.name,name:x.p.n},x.p));document.getElementById('lbenq').href=enq(x.b.name,x.p.n);lb.hidden=false;document.body.style.overflow='hidden'}
 function close(){lb.hidden=true;document.body.style.overflow=''}
 pg.addEventListener('click',function(e){if(e.target.closest('.pc-add'))return;var c=e.target.closest('.pcard');if(c)open(+c.dataset.k)});
 pg.addEventListener('keydown',function(e){if((e.key==='Enter'||e.key===' ')&&!e.target.closest('.pc-add')){var c=e.target.closest('.pcard');if(c){e.preventDefault();open(+c.dataset.k)}}});
 document.getElementById('lbth').addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;document.getElementById('lbimg').src=b.dataset.g;Array.prototype.forEach.call(this.children,function(x){x.classList.toggle('on',x===b)})});document.getElementById('lbx').onclick=close;document.getElementById('lbp').onclick=function(){open(li-1)};document.getElementById('lbnx').onclick=function(){open(li+1)};
 lb.addEventListener('click',function(e){if(e.target===lb)close()});
 document.addEventListener('keydown',function(e){if(lb.hidden)return;if(e.key==='Escape')close();if(e.key==='ArrowLeft')open(li-1);if(e.key==='ArrowRight')open(li+1)})}
var f=document.getElementById('enqform');
if(f){var qq=new URLSearchParams(location.search);
 var sel=document.getElementById('brand');sel.innerHTML=BRANDS.map(function(b){return '<option>'+b.name+'</option>'}).join('');
 if(qq.get('brand'))sel.value=qq.get('brand');if(qq.get('product'))document.getElementById('product').value=qq.get('product');
 f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').style.display='block';f.reset();window.scrollTo({top:f.offsetTop-80,behavior:'smooth'})})}
var cf=document.getElementById('cform');
if(cf){cf.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').style.display='block';cf.reset()})}
})();

/* ===== v5 enhancements: hero FX, square brand images, new products menu ===== */
(function(){
var hb=document.getElementById('hb');
if(hb&&!hb.querySelector('.hb-fx')){
 var mq='<svg viewBox="0 0 100 80"><g transform="rotate(-28 42 24)"><ellipse class="wing" cx="42" cy="24" rx="28" ry="9" fill="rgba(225,242,255,.8)" stroke="#8fb0c4"/></g><g transform="rotate(22 58 22)"><ellipse class="wing" cx="58" cy="22" rx="26" ry="8" fill="rgba(225,242,255,.8)" stroke="#8fb0c4"/></g><g stroke="#161616" stroke-width="2.2" fill="none" stroke-linecap="round"><path d="M40 48L28 66L22 74"/><path d="M50 50L46 68L44 78"/><path d="M60 49L66 66L72 76"/><path d="M70 46L82 60L90 66"/></g><ellipse cx="58" cy="42" rx="24" ry="8.5" fill="#262626"/><path d="M48 35v14M56 34v16M64 35v14M72 37v11" stroke="#d8d8d8" stroke-width="2"/><circle cx="31" cy="40" r="8" fill="#161616"/><circle cx="28" cy="37" r="2.6" fill="#ff3b3b"/><path d="M24 43L5 52" stroke="#111" stroke-width="2.6" stroke-linecap="round"/></svg>';
 hb.insertAdjacentHTML('beforeend','<div class="hb-fx" aria-hidden="true"><div class="mist"><i></i><i></i><i></i><i></i><i></i><i></i></div><div class="sring"></div><div class="sf"></div><div class="pssh">PSSSHH!</div><div class="mq">'+mq+'</div></div>');
}
if(typeof BRANDS==='undefined')return;
/* brand cards: square 1500x1500 frame, use full-size image */
Array.prototype.forEach.call(document.querySelectorAll('#bgrid .bc-im img'),function(im,i){var b=BRANDS[i];if(!b)return;var big=b.items[0].img,th=b.items[0].thumb;im.width=1500;im.height=1500;im.onerror=function(){im.onerror=null;im.src=th};im.src=big});
/* products mega menu */
var dr=document.getElementById('drop');
if(dr){
 var money=function(id){if(typeof PRICES==='undefined'||!PRICES[id])return 'Enquire';return '\u20B9'+Number(PRICES[id].price).toLocaleString('en-IN')};
 var e=function(x){return String(x).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
 dr.innerHTML='<div class="mm2"><ul class="mm2-list">'+BRANDS.map(function(b,n){return '<li><a class="mm2-tab'+(n?'':' on')+'" data-i="'+n+'" href="products.html#'+b.slug+'" style="--bc:'+b.color+'"><span class="dot"></span><b>'+e(b.name)+'</b><em>'+b.items.length+'</em></a></li>'}).join('')+'<li style="margin-top:auto"><a class="mm2-tab mm2-av" href="he_avatar_website/index.html"><b>HE Avatar &#8599;</b><em>Pest control</em></a></li></ul><div class="mm2-panel" id="mm2p"></div></div><div class="mm-foot"><span>Genuine products &middot; Nationwide delivery &middot; Dealer &amp; bulk pricing</span><a href="products.html">View complete catalogue &rarr;</a></div>';
 var pan=document.getElementById('mm2p');
 var paint=function(n){var b=BRANDS[n];pan.style.setProperty('--bc',b.color);
  pan.innerHTML='<div class="mm2-hero"><img src="'+b.items[0].img+'" alt="'+e(b.name)+'" onerror="this.onerror=null;this.src=\''+b.items[0].thumb+'\'"><div><span class="mm2-k">Brand</span><h4>'+e(b.name)+'</h4><p class="mm2-tg">'+e(b.tag)+'</p><p class="mm2-d">'+e(b.desc)+'</p><div class="mm2-cats">'+b.cats.slice(0,5).map(function(c){return '<a href="products.html#'+b.slug+'">'+e(c)+'</a>'}).join('')+'</div><a class="btn" href="products.html#'+b.slug+'">View all '+b.items.length+' products &rarr;</a></div></div><div class="mm2-prods">'+b.items.slice(0,4).map(function(p){return '<a class="mm2-p" href="products.html#'+b.slug+'"><img loading="lazy" src="'+p.thumb+'" alt=""><b>'+e(p.n)+'</b><span>'+money(p.id)+'</span></a>'}).join('')+'</div>'};
 var tabs=dr.querySelectorAll('.mm2-tab[data-i]');
 var pick=function(ev){var t=ev.target.closest('.mm2-tab[data-i]');if(!t)return;Array.prototype.forEach.call(tabs,function(x){x.classList.toggle('on',x===t)});paint(+t.dataset.i)};
 dr.addEventListener('mouseover',pick);dr.addEventListener('focusin',pick);paint(0);
}
})();