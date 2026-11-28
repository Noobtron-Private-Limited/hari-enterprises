const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const ICO={bag:'<path d="M6 8h12l1 12H5L6 8z"/><path d="M9 8V6a3 3 0 016 0v2"/>'};
const icon=n=>'<i data-icon="'+n+'"><svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round">'+(ICO[n]||ICO.bag)+'</svg></i>';
const fmt=n=>'\u20B9'+Number(n).toLocaleString('en-IN');
const PROD=[];BRANDS.forEach(b=>b.items.forEach(p=>PROD.push(Object.assign({brand:b.name,slug:b.slug,name:p.n},p))));
const pImg=p=>({src:p.thumb,bg:'#fff'});
const priceOf=p=>PRICES[p.id]||null;
function buybox(p){const pr=priceOf(p);if(!pr)return'<a class="btn btn-dark" href="enquiry.html?brand='+encodeURIComponent(p.brand)+'&product='+encodeURIComponent(p.name)+'">Enquire for price</a>';const off=Math.round((1-pr.price/pr.mrp)*100);
  return `<div class="buybox"><div class="bb-price"><b>${fmt(pr.price)}</b><s>${fmt(pr.mrp)}</s><em>${off}% off</em></div>
   <div class="bb-row"><div class="qty"><button type="button" data-qty="-1" aria-label="Decrease quantity">\u2212</button><span class="bq" aria-live="polite">1</span><button type="button" data-qty="1" aria-label="Increase quantity">+</button></div>
   <button type="button" class="btn btn-buy" data-buynow="${p.id}">Buy now</button><button type="button" class="btn btn-cart" data-add="${p.id}">Add to cart</button></div>
   <div class="bb-pay"><span>Pay with</span><i>GPay</i><i>PhonePe</i><i>UPI</i><i>Cards</i><i>Cash on delivery</i></div></div>`}
/* ==========================================================
   HE BEST & TRUST SHOP — cart, customer particulars and payment options.
   FRONT-END ONLY: no payment is processed here. To go live:
     1. set PAY.upiId        -> GPay / PhonePe / UPI buttons open the app with the amount filled in
     2. set PAY.gatewayUrl   -> Card payments open your gateway page (Razorpay / PayU / Cashfree payment link)
     3. set PAY.orderEndpoint-> every order is POSTed here as JSON (your server, Apps Script, Formspree...)
     4. set PAY.demo=false   -> removes the "demo checkout" notice
   Card numbers are never typed on this site (gateway page handles them).
   Prices live in PRICES (script.js).
   ========================================================== */
const PAY={
  demo:true, upiId:'', payee:'HE Best & Trust', orderEndpoint:'', gatewayUrl:'',
  freeShipOver:499, shipFee:49,
  coupons:{HE10:{type:'pct',v:10,label:'10% off'},WELCOME50:{type:'flat',v:50,label:'\u20B950 off'}} /* sample codes */
};
const STATES=['Andhra Pradesh','Arunachal Pradesh','Assam','Bihar','Chhattisgarh','Goa','Gujarat','Haryana','Himachal Pradesh','Jharkhand','Karnataka','Kerala','Madhya Pradesh','Maharashtra','Manipur','Meghalaya','Mizoram','Nagaland','Odisha','Punjab','Rajasthan','Sikkim','Tamil Nadu','Telangana','Tripura','Uttar Pradesh','Uttarakhand','West Bengal','Andaman and Nicobar Islands','Chandigarh','Dadra and Nagar Haveli and Daman and Diu','Delhi','Jammu and Kashmir','Ladakh','Lakshadweep','Puducherry'];
const esc=v=>String(v==null?'':v).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));

(function(){
  let cart={};try{cart=JSON.parse(localStorage.getItem('heCart')||'{}')||{}}catch(e){}
  Object.keys(cart).forEach(id=>{if(!PROD.some(p=>p.id===id)||!(cart[id]>0))delete cart[id]});
  const st={step:1,cust:{},pay:'gpay',upi:'',coupon:'',couponErr:'',err:{},done:null,busy:false};
  const save=()=>{try{localStorage.setItem('heCart',JSON.stringify(cart))}catch(e){}};
  const count=()=>Object.values(cart).reduce((a,b)=>a+b,0);
  const prod=id=>PROD.find(p=>p.id===id);

  function calc(){
    let sub=0,mrp=0;Object.entries(cart).forEach(([id,q])=>{const pr=PRICES[id];if(pr){sub+=pr.price*q;mrp+=pr.mrp*q}});
    const c=PAY.coupons[st.coupon];let disc=0;if(c)disc=c.type==='pct'?Math.round(sub*c.v/100):Math.min(c.v,sub);
    const after=sub-disc,ship=!after?0:(after>=PAY.freeShipOver?0:PAY.shipFee);
    return{sub,mrp,disc,ship,total:after+ship,save:mrp-sub+disc};
  }

  /* ---------- header cart button ---------- */
  const bar=$('header .bar');
  if(bar){const b=document.createElement('button');b.type='button';b.className='cart-btn';b.id='cartBtn';b.setAttribute('aria-label','Open cart');
    b.innerHTML=icon('bag')+'<b id="cartCount">0</b>';bar.insertBefore(b,$('#mb',bar));b.addEventListener('click',()=>open(1))}
  const paintCount=()=>{const n=count(),el=$('#cartCount');if(el){el.textContent=n;el.classList.toggle('on',n>0)}};

  /* ---------- panel shell ---------- */
  document.body.insertAdjacentHTML('beforeend',`<div class="shop" id="shop" hidden><div class="shop-back" data-close></div>
   <aside class="shop-panel" role="dialog" aria-modal="true" aria-labelledby="shopTitle" tabindex="-1">
    <header><h3 id="shopTitle">Your cart</h3><button type="button" class="shop-x" data-close aria-label="Close">\u00D7</button></header>
    <ol class="shop-steps" id="shopSteps"><li data-s="1">Cart</li><li data-s="2">Your details</li><li data-s="3">Payment</li></ol>
    <div class="shop-body" id="shopBody"></div><footer id="shopFoot"></footer></aside></div><div class="toast" id="toast" role="status" aria-live="polite"></div>`);
  const shop=$('#shop'),panel=$('.shop-panel',shop),body=$('#shopBody'),foot=$('#shopFoot');
  let lastFocus=null;
  function open(step){lastFocus=document.activeElement;st.step=st.done?4:(step||1);shop.hidden=false;document.documentElement.classList.add('shop-open');render();panel.focus()}
  function close(){shop.hidden=true;document.documentElement.classList.remove('shop-open');st.done=null;lastFocus&&lastFocus.focus&&lastFocus.focus()}
  function toast(t){const e=$('#toast');e.textContent=t;e.classList.add('show');clearTimeout(toast.t);toast.t=setTimeout(()=>e.classList.remove('show'),2200)}

  function add(id,q=1){if(!prod(id)||!PRICES[id])return;cart[id]=Math.min(20,(cart[id]||0)+q);save();paintCount()}

  /* ---------- steps ---------- */
  const demoNote=()=>PAY.demo?'<p class="shop-demo"><b>Demo checkout.</b> No payment is taken and nothing is shipped until you connect a payment method (see shop.js).</p>':'';
  function summaryHTML(t){return `<div class="sum"><div><span>Subtotal</span><b>${fmt(t.sub)}</b></div>${t.disc?`<div class="g"><span>Coupon ${esc(st.coupon)}</span><b>\u2212${fmt(t.disc)}</b></div>`:''}<div><span>Delivery</span><b>${t.ship?fmt(t.ship):'FREE'}</b></div><div class="tot"><span>Total</span><b>${fmt(t.total)}</b></div>${t.save>0?`<p class="save">You save ${fmt(t.save)} on this order</p>`:''}${t.sub&&t.sub-t.disc<PAY.freeShipOver?`<p class="hint">Add ${fmt(PAY.freeShipOver-(t.sub-t.disc))} more for free delivery</p>`:''}</div>`}

  function r1(){
    const ids=Object.keys(cart),t=calc();
    $('#shopTitle').textContent='Your cart';
    if(!ids.length){body.innerHTML='<div class="empty"><div>'+icon('bag')+'</div><b>Your cart is empty</b><p>Pick a product and tap Buy or Add to cart.</p><a class="btn btn-dark" href="products.html">Browse products</a></div>';foot.innerHTML='';return}
    body.innerHTML=`<ul class="citems">${ids.map(id=>{const p=prod(id),m=pImg(p),pr=PRICES[id];return `<li><span class="ci-img" style="background:${m.bg}"><img src="${m.src}" alt=""></span>
      <div class="ci-info"><b>${esc(p.name)}</b><small>${fmt(pr.price)} each</small><div class="qty sm"><button type="button" data-cq="${id}" data-d="-1" aria-label="Decrease">\u2212</button><span>${cart[id]}</span><button type="button" data-cq="${id}" data-d="1" aria-label="Increase">+</button></div></div>
      <div class="ci-end"><b>${fmt(pr.price*cart[id])}</b><button type="button" class="lnk" data-rm="${id}">Remove</button></div></li>`}).join('')}</ul>
      <div class="coupon"><input id="cpn" placeholder="Coupon code" value="${esc(st.coupon)}" autocomplete="off"><button type="button" class="btn btn-dark sm" id="cpnBtn">Apply</button></div>
      ${st.couponErr?`<p class="err-t">${esc(st.couponErr)}</p>`:(st.coupon&&PAY.coupons[st.coupon]?`<p class="ok-t">${esc(PAY.coupons[st.coupon].label)} applied</p>`:'')}
      ${summaryHTML(t)}`;
    foot.innerHTML='<button type="button" class="btn btn-buy wide" data-go="2">Continue \u2192</button>';
  }

  const F=(id,label,o={})=>`<div class="fld${st.err[id]?' bad':''}${o.full?' full':''}"><label for="c_${id}">${label}${o.opt?'':'*'}</label>${o.sel?`<select id="c_${id}" data-c="${id}"><option value="">Select</option>${STATES.map(s=>`<option${st.cust[id]===s?' selected':''}>${s}</option>`).join('')}</select>`:`<input id="c_${id}" data-c="${id}" value="${esc(st.cust[id]||'')}" ${o.type?`type="${o.type}"`:''} ${o.mode?`inputmode="${o.mode}"`:''} ${o.max?`maxlength="${o.max}"`:''} ${o.ac?`autocomplete="${o.ac}"`:''}>`}<span class="e">${st.err[id]||''}</span></div>`;
  function r2(){
    $('#shopTitle').textContent='Your details';
    body.innerHTML=`<p class="shop-sub">Delivery particulars</p><form class="cform" id="shopForm" novalidate>${F('name','Full name',{ac:'name'})}${F('phone','Mobile number',{type:'tel',mode:'numeric',max:10,ac:'tel-national'})}${F('email','Email',{type:'email',ac:'email',full:1})}${F('addr','Address (house, street, area)',{full:1,ac:'street-address'})}${F('landmark','Landmark',{opt:1,full:1})}${F('city','City',{ac:'address-level2'})}${F('pin','PIN code',{mode:'numeric',max:6,ac:'postal-code'})}${F('state','State',{sel:1,full:1})}${F('note','Order note (optional)',{opt:1,full:1})}</form>`;
    foot.innerHTML='<button type="button" class="btn btn-ghost-d" data-go="1">\u2190 Cart</button><button type="button" class="btn btn-buy" data-go="3">Continue to payment \u2192</button>';
  }
  function validate(){
    const c=st.cust,e={};
    if(!(c.name||'').trim())e.name='Enter your name';
    if(!/^[6-9]\d{9}$/.test(c.phone||''))e.phone='Enter a valid 10-digit mobile number';
    if(!/^\S+@\S+\.\S+$/.test(c.email||''))e.email='Enter a valid email';
    if(!(c.addr||'').trim())e.addr='Enter your address';
    if(!(c.city||'').trim())e.city='Enter your city';
    if(!/^[1-9]\d{5}$/.test(c.pin||''))e.pin='Enter a 6-digit PIN';
    if(!c.state)e.state='Select your state';
    st.err=e;return !Object.keys(e).length;
  }

  const METHODS=[['gpay','Google Pay','Opens the GPay app with the amount filled in'],['phonepe','PhonePe','Opens the PhonePe app with the amount filled in'],['upi','Other UPI app / UPI ID','Paytm, BHIM, bank apps or type your UPI ID'],['card','Debit / Credit card','Secure gateway page \u2014 card details are not entered on this site'],['cod','Cash on delivery','Pay in cash when the order arrives']];
  function r3(){
    const t=calc();$('#shopTitle').textContent='Payment';
    body.innerHTML=`${demoNote()}<div class="paylist" role="radiogroup" aria-label="Payment method">${METHODS.map(m=>`<label class="pm${st.pay===m[0]?' on':''}"><input type="radio" name="pm" value="${m[0]}"${st.pay===m[0]?' checked':''}><span class="pm-dot"></span><span><b>${m[1]}</b><small>${m[2]}</small></span></label>`).join('')}</div>
     ${st.pay==='upi'?`<div class="fld${st.err.upi?' bad':''}"><label for="upiId">Your UPI ID (optional if you pay from an app)</label><input id="upiId" value="${esc(st.upi)}" placeholder="name@bank" autocomplete="off"><span class="e">${st.err.upi||''}</span></div>`:''}
     ${st.pay==='card'&&!PAY.gatewayUrl?'<p class="shop-demo">Card payments need a payment gateway. Set <code>PAY.gatewayUrl</code> in shop.js; until then the order is saved as <b>payment pending</b>.</p>':''}
     ${['gpay','phonepe','upi'].includes(st.pay)&&!PAY.upiId?'<p class="shop-demo">Merchant UPI ID is not set (<code>PAY.upiId</code>). The order will be recorded as <b>payment pending</b>.</p>':''}
     <div class="paysum"><div><small>Deliver to</small><b>${esc(st.cust.name)}</b><span>${esc(st.cust.addr)}, ${esc(st.cust.city)} ${esc(st.cust.pin)}</span></div><button type="button" class="lnk" data-go="2">Edit</button></div>${summaryHTML(t)}`;
    foot.innerHTML=`<button type="button" class="btn btn-ghost-d" data-go="2">\u2190 Details</button><button type="button" class="btn btn-buy" id="placeBtn"${st.busy?' disabled':''}>${st.pay==='cod'?'Place order':'Pay '+fmt(t.total)} \u2192</button>`;
  }

  function orderText(o){return ['HE BEST & TRUST ORDER '+o.id,'--------------------------',...o.items.map(i=>`${i.qty} x ${i.name} = ${fmt(i.line)}`),'',`Subtotal: ${fmt(o.t.sub)}`,o.t.disc?`Discount: -${fmt(o.t.disc)}`:null,`Delivery: ${o.t.ship?fmt(o.t.ship):'FREE'}`,`TOTAL: ${fmt(o.t.total)}`,'',`Payment: ${o.methodLabel} (${o.status})`,'',`Name: ${o.cust.name}`,`Phone: ${o.cust.phone}`,`Email: ${o.cust.email}`,`Address: ${o.cust.addr}${o.cust.landmark?', '+o.cust.landmark:''}, ${o.cust.city}, ${o.cust.state} - ${o.cust.pin}`,o.cust.note?'Note: '+o.cust.note:null].filter(x=>x!==null).join('\n')}

  async function place(){
    if(st.busy)return;
    if(st.pay==='upi'&&st.upi&&!/^[\w.\-]{2,}@[a-zA-Z]{2,}$/.test(st.upi.trim())){st.err={upi:'Enter a valid UPI ID, e.g. name@bank'};return r3()}
    st.err={};st.busy=true;r3();
    const t=calc(),id='HE'+Date.now().toString(36).toUpperCase();
    const items=Object.entries(cart).map(([pid,qty])=>({id:pid,name:prod(pid).name,qty,line:PRICES[pid].price*qty}));
    const method=METHODS.find(m=>m[0]===st.pay),upiLive=['gpay','phonepe','upi'].includes(st.pay)&&PAY.upiId,cardLive=st.pay==='card'&&PAY.gatewayUrl;
    const status=st.pay==='cod'?'pay on delivery':((upiLive||cardLive)?'awaiting payment':'payment pending');
    const o={id,items,t,cust:{...st.cust},pay:st.pay,methodLabel:method[1],status,created:new Date().toISOString()};
    let sent=null;
    if(PAY.orderEndpoint){try{const r=await fetch(PAY.orderEndpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(o)});sent=r.ok}catch(e){sent=false}}
    st.done={o,sent,cleared:true};cart={};save();paintCount();st.busy=false;st.coupon='';st.step=4;render();
    const q=`pa=${encodeURIComponent(PAY.upiId)}&pn=${encodeURIComponent(PAY.payee)}&am=${t.total.toFixed(2)}&cu=INR&tn=${encodeURIComponent('Order '+id)}&tr=${id}`;
    if(upiLive){location.href=(st.pay==='gpay'?'tez://upi/pay?':st.pay==='phonepe'?'phonepe://pay?':'upi://pay?')+q}
    if(cardLive){window.open(PAY.gatewayUrl+(PAY.gatewayUrl.includes('?')?'&':'?')+'order='+id+'&amount='+t.total,'_blank','noopener')}
  }
  function r4(){
    const {o,sent}=st.done;$('#shopTitle').textContent='Order received';
    const pend=o.status!=='pay on delivery';
    body.innerHTML=`<div class="okbox"><div class="tick">\u2713</div><h4>Thank you, ${esc(o.cust.name.split(' ')[0])}!</h4><p>Order <b>${o.id}</b> \u00B7 ${fmt(o.t.total)}</p>
      <p class="status ${pend?'p':'g'}">${pend?'Payment status: '+o.status:'Pay '+fmt(o.t.total)+' in cash on delivery'}</p>
      ${PAY.demo?'<p class="shop-demo"><b>Demo mode:</b> this order was not sent to anyone. Copy the summary below or connect <code>PAY.orderEndpoint</code>.</p>':''}
      ${sent===false?'<p class="err-t">We could not reach the order server. Please copy the summary and contact us.</p>':''}
      <textarea id="ordTxt" readonly rows="11">${esc(orderText(o))}</textarea><div class="okrow"><button type="button" class="btn btn-dark" id="ordCopy">Copy summary</button><span id="ordMsg" class="note"></span></div></div>`;
    foot.innerHTML='<button type="button" class="btn btn-buy wide" data-close>Continue shopping</button>';
  }

  function render(){
    $$('#shopSteps li').forEach(li=>{const n=+li.dataset.s;li.classList.toggle('on',n===st.step);li.classList.toggle('past',n<st.step)});
    $('#shopSteps').hidden=st.step===4;
    ({1:r1,2:r2,3:r3,4:r4})[st.step]();
    body.scrollTop=0;
  }
  function go(n){
    if(n===2&&!count())return;
    if(n===3){if(!validate()){r2();const f=$('.fld.bad input,.fld.bad select',body);f&&f.focus();return}}
    st.step=n;st.err={};render();
  }

  /* ---------- events ---------- */
  document.addEventListener('click',e=>{
    const t=e.target;let el;
    if(el=t.closest('[data-buy]')){e.preventDefault();e.stopPropagation();add(el.dataset.buy);open(2);return}
    if(el=t.closest('[data-buynow]')){const bb=el.closest('.buybox'),q=bb?(+($('.bq',bb)||{}).textContent||1):1;add(el.dataset.buynow,q);open(2);return}
    if(el=t.closest('[data-add]')){const bb=el.closest('.buybox'),q=bb?(+($('.bq',bb)||{}).textContent||1):1;add(el.dataset.add,q);toast('Added to cart \u2014 '+prod(el.dataset.add).name);return}
    if(el=t.closest('.buybox [data-qty]')){const b=$('.bq',el.closest('.buybox'));b.textContent=Math.max(1,Math.min(20,(+b.textContent||1)+ +el.dataset.qty));return}
    if(!shop.contains(t))return;
    if(t.closest('[data-close]')){close();return}
    if(el=t.closest('[data-go]')){go(+el.dataset.go);return}
    if(el=t.closest('[data-cq]')){const id=el.dataset.cq;cart[id]=(cart[id]||0)+ +el.dataset.d;if(cart[id]<=0)delete cart[id];if(cart[id]>20)cart[id]=20;save();paintCount();render();return}
    if(el=t.closest('[data-rm]')){delete cart[el.dataset.rm];save();paintCount();render();return}
    if(t.closest('#cpnBtn')){const v=($('#cpn').value||'').trim().toUpperCase();if(!v){st.coupon='';st.couponErr=''}else if(PAY.coupons[v]){st.coupon=v;st.couponErr=''}else{st.coupon='';st.couponErr='That coupon code is not valid'}render();return}
    if(t.closest('#placeBtn')){place();return}
    if(t.closest('#ordCopy')){const m=$('#ordMsg'),x=$('#ordTxt');navigator.clipboard.writeText(x.value).then(()=>m.textContent='Copied.').catch(()=>{x.select();m.textContent='Select and copy manually.'})}
  });
  document.addEventListener('input',e=>{const t=e.target;
    if(t.dataset&&t.dataset.c){let v=t.value;if(t.dataset.c==='phone'||t.dataset.c==='pin'){v=v.replace(/\D/g,'');t.value=v}st.cust[t.dataset.c]=v;if(st.err[t.dataset.c]){delete st.err[t.dataset.c];const f=t.closest('.fld');f&&f.classList.remove('bad')}}
    if(t.id==='upiId')st.upi=t.value});
  document.addEventListener('change',e=>{const t=e.target;
    if(t.dataset&&t.dataset.c==='state'){st.cust.state=t.value}
    if(t.name==='pm'){st.pay=t.value;st.err={};r3()}});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!shop.hidden)close();
    if(e.key==='Tab'&&!shop.hidden){const f=$$('button:not([disabled]),input,select,textarea,a[href]',panel).filter(x=>x.offsetParent!==null);if(!f.length)return;const a=f[0],z=f[f.length-1];if(e.shiftKey&&document.activeElement===a){e.preventDefault();z.focus()}else if(!e.shiftKey&&document.activeElement===z){e.preventDefault();a.focus()}}});
  paintCount();
})();
