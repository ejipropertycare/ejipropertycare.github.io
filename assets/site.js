{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const usd=n=>'$'+Math.round(n).toLocaleString('en-US');
const PHONE='+14709717481',EMAIL='ej@ejipropertycare.com';

/* mobile menu */
const mb=$('menu-btn');
if(mb)mb.addEventListener('click',()=>{const l=$('nav-links');const o=l.classList.toggle('open');mb.setAttribute('aria-expanded',o)});

/* footer year */
document.querySelectorAll('.yr').forEach(e=>e.textContent=new Date().getFullYear());

/* price data, straight from the EJI price sheet (Dec 2026) */
const SIZES=['Studio / 1 bed · 1 bath','2 bed · 2 bath','3 bed · 2 bath','4 bed · 3 bath'];
const HSIZES=['1 bed · 1 bath','2 bed · 2 bath','3 bed · 2 bath','4 bed · 3 bath'];
const BNB=['1 bed','2 bed','3 bed / 2 bath','4 bed / 3 bath'];
const MOVE=[120,160,200,280],HMOVE=[130,175,220,295],AIR=[80,110,150,200],HOME=[80,100,125,150],HDEEP=[135,170,215,260];
const WIN={both:[10,'inside and out'],out:[6,'outside only'],in:[5,'inside only']};
const FREQ={w:[.85,'Weekly','15% off'],b:[.9,'Every 2 weeks','10% off'],m:[1,'Monthly',''],o:[1,'One-time deep clean','']};
const COM={com:{rate:.09,min:90,small:65,name:'Office / commercial'},med:{rate:.13,min:130,small:95,name:'Medical / dental office'}};
const visitPrice=(k,sq)=>sq<=500?COM[k].small:Math.max(COM[k].min,sq*COM[k].rate);
const vDisc=v=>v>=4?.9:v>=2?.95:1;

/* full price sheet tables */
const T=(h,rows,cols)=>`<div class="panel"><h3>${h}</h3><table><thead><tr>${cols.map((c,i)=>`<th${i?' class="n"':''}>${c}</th>`).join('')}</tr></thead><tbody>${rows.map(r=>`<tr>${r.map((c,i)=>`<td${i?' class="n"':''}>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
if($('sheet-tables'))$('sheet-tables').innerHTML=
 T('Commercial cleaning (per visit)',[['Up to 500 sq ft (small suite)','$65','$95'],['501–1,000 sq ft','$90','$130'],['2,000 sq ft','$180','$260'],['3,000 sq ft','$270','$390'],['5,000 sq ft','$450','$650'],['Larger spaces','$0.09 / sq ft','$0.13 / sq ft']],['Space size','Office','Medical / dental'])+
 T('Commercial options',[['1 visit per week','Standard'],['2–3 visits per week','5% off each visit'],['4–6 visits per week','10% off each visit'],['First deep clean (new clients)','Regular visit price'],['One-time or occasional clean','1.5× visit price']],['Option','Price'])+
 T('House cleaning',SIZES.map((s,i)=>[s,usd(HOME[i]),usd(HDEEP[i])]).concat([['5+ bedrooms','Call','Call']]),['Size','Regular clean','Deep / one-time'])+
 T('House cleaning options',[['Weekly','15% off regular clean'],['Every 2 weeks','10% off regular clean'],['Monthly','Regular clean price'],['First visit','Deep clean price'],['Extra bathroom','+$20']],['Option','Price'])+
 T('Move-out / move-in',SIZES.map((s,i)=>[s,usd(MOVE[i]),usd(HMOVE[i])]).concat([['5+ bedrooms','Call','Call']]),['Size','Apt / townhome','House'])+
 T('New construction &amp; post-construction (flat rate)',[['Up to 1,000 sq ft','$120','$300','$100'],['1,000–2,000 sq ft','$240','$600','$200'],['2,000–3,000 sq ft','$360','$900','$300'],['Over 3,000 sq ft','Bid','Bid','Bid'],['Builders: 5+ homes or all 3 phases','10% off','10% off','10% off']],['Size','Rough clean','Final clean','Touch-up'])+
 T('Airbnb turnovers',BNB.map((s,i)=>[s,usd(AIR[i])]),['Size','Per turnover'])+
 T('Extra fees &amp; add-ons',[['Extra bathroom (move-out / in)','+$40'],['Basement or third floor','+$25'],['Linen laundry (per turnover)','+$20'],['Carpet shampoo','$35 / room'],['Stain removal','from $25 / area'],['Interior windows (glass, sills, tracks)','$5 / window'],['Window cleaning, inside and out','$99 for up to 10 windows, then $10 each'],['Storefront glass','from $40 / visit']],['Add-on','Price'])+
 T('Trash &amp; heavy jobs',[['Trash removal, a few bags','+$25'],['Trash removal, full load','$50 / load'],['Heavy clean','1.5× standard'],['Extreme conditions','2× standard']],['Item','Price'])+
 T('Fees',[['Late cancellation (under 24 hrs)','$40'],["Can't get in at scheduled time",'$40'],['Late payment (over 7 days)','$25']],['Fee','Amount']);

/* calculator */
const QKEY='eji-quote';
const saveQ=q=>{try{sessionStorage.setItem(QKEY,JSON.stringify(q))}catch(e){}};
const loadQ=()=>{try{return JSON.parse(sessionStorage.getItem(QKEY)||'null')}catch(e){return null}};
if($('c-svc')){
  const SV=[['home','House cleaning'],['com','Office / commercial'],['med','Medical / dental'],['move','Move-out / move-in'],['air','Airbnb turnover'],['win','Window cleaning']];
  const st={svc:'com'};let bath=0;
  const qp=new URLSearchParams(location.search).get('s')||location.hash.slice(1);
  if(['home','com','med','move','air','win'].includes(qp))st.svc=qp;
  $('c-svc').innerHTML=SV.map(([k,n])=>`<button type="button" data-k="${k}">${n}</button>`).join('');
  $('c-carpet').innerHTML=[0,1,2,3,4,5].map(n=>`<option value="${n}">${n?n+' room'+(n>1?'s':'')+' (+'+usd(n*35)+')':'None'}</option>`).join('');
  $('c-stain').innerHTML=[0,1,2,3,4].map(n=>`<option value="${n}">${n?n+' area'+(n>1?'s':'')+' (from '+usd(n*25)+')':'None'}</option>`).join('');
  const fillSize=()=>{const keep=$('c-size').value||'1';$('c-size').innerHTML=(st.svc==='air'?BNB:($('c-home').value==='house'?HSIZES:SIZES)).map((s,i)=>`<option value="${i}">${s}</option>`).join('');$('c-size').value=keep};
  const calc=()=>{
    const s=st.svc,com=s==='com'||s==='med',i=+$('c-size').value,heavy=$('c-heavy').checked&&!com;
    const house=$('c-home').value==='house',M=house?HMOVE:MOVE,SZ=house?HSIZES:SIZES,kind=house?'House':'Apartment / townhome';
    document.querySelectorAll('#c-svc button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===s));
    const show=(id,on)=>{$(id).hidden=!on};
    const hm=s==='home',wn=s==='win';show('w-sqft',com);show('w-visits',com);show('w-home',s==='move');show('w-size',!com&&!wn);show('w-wins',wn);show('w-wside',wn);show('w-carpet',!wn);show('w-stain',!wn);show('w-bath',s==='move'||hm);show('w-moved',s==='move');show('w-freq',hm);
    show('w-base',s==='move'||hm);show('w-linen',s==='air');show('w-heavy',!com&&!wn);show('w-trash',s==='move');
    $('h-bath').textContent=hm?'+$20 each beyond those included':'+$40 each beyond those included';
    const L=[];let base,label='Estimated price',next='',per='',size='',svcName=SV.find(x=>x[0]===s)[1];
    if(com){
      const sq=Math.max(200,Math.min(50000,Math.round(+$('c-sqft').value||0))),vw=+$('c-visits').value,vp=visitPrice(s,sq),d=vDisc(vw),reg=vp*d;
      size=sq.toLocaleString('en-US')+' sq ft';
      L.push([COM[s].name+', '+size,vp]);L.push(['First deep clean at the regular price (new clients)',0]);base=vp;label='Estimated first visit';
      next=`Then <b>${usd(reg)}</b> per visit${d<1?` (${Math.round((1-d)*100)}% off for ${vw} visits a week)`:''}, about <b>${usd(reg*vw*4.33)}</b> a month.`;
      per='Invoiced monthly after the first visit';svcName=COM[s].name+', '+vw+' visit'+(vw>1?'s':'')+' a week';
    }else if(wn){
      const n=Math.max(1,Math.min(100,Math.round(+$('c-wins').value||0))),[r,wd]=WIN[$('c-wside').value],raw=n*r;size=n+' window'+(n>1?'s':'');
      svcName='Window cleaning, '+wd;L.push([size+', '+wd+' ('+usd(r)+' each)',raw]);base=raw;if(raw<99){L.push(['$99 starting price covers up to 10 windows',99-raw]);base=99}
      L.push(['Screens cleaned free on your first window cleaning',0]);per='Paid after the clean';
      next='Single-story and ground-floor windows. Two-story homes and storefront routes: call or text for a quote.';
    }else if(hm){
      const f=$('c-freq').value,[d,fn,fo]=FREQ[f],reg=HOME[i]*d;size=SIZES[i];svcName='House cleaning, '+fn.toLowerCase();
      base=HDEEP[i]+bath*20;L.push([(f==='o'?'One-time deep clean, ':'First visit deep clean, ')+SIZES[i],HDEEP[i]]);if(bath)L.push([bath+' extra bathroom'+(bath>1?'s':''),bath*20]);
      if(f!=='o'){label='Estimated first visit';next=`Then <b>${usd(reg+bath*20)}</b> per clean, ${fn.toLowerCase()}${fo?` (${fo})`:''}.`;per='Card on file, charged after each clean'}else per='Paid after the clean';
    }else if(s==='move'){
      size=kind+', '+SZ[i];L.push([size+' move-out / move-in',M[i]]);base=M[i]+bath*40;if(bath)L.push([bath+' extra bathroom'+(bath>1?'s':''),bath*40]);
      if($('c-moved').checked){L.push(['After a pro move-out clean (15% off)',-base*.15]);base*=.85}
      per='Paid upfront';
    }else{
      size=BNB[i];L.push([BNB[i]+' turnover',AIR[i]]);base=AIR[i];if($('c-linen').checked){L.push(['Linen laundry',20]);base+=20}
      label='Estimated per turnover';per='Card on file, charged after each turnover';
    }
    if(heavy){L.push(['Heavy clean (1.5×)',base*.5]);base*=1.5}
    let tot=base;const add=(c,n,v)=>{if(c){L.push([n,v]);tot+=v}};
    add(s==='move'&&$('c-base').checked,'Basement or third floor',25);
    const tr=s==='move'?+$('c-trash').value:0;add(tr,tr===25?'Trash removal, a few bags':`Trash removal, ${tr/50} full load${tr>50?'s':''}`,tr);
    const cp=wn?0:+$('c-carpet').value;add(cp,`Carpet shampoo, ${cp} room${cp>1?'s':''}`,cp*35);
    const sn=wn?0:+$('c-stain').value;add(sn,`Stain removal, ${sn} area${sn>1?'s':''} (from)`,sn*25);
    $('t-label').textContent=label;$('t-big').textContent=usd(tot);$('t-per').textContent=per;
    $('t-lines').innerHTML=L.map(([n,v])=>`<li><span>${esc(n)}</span><b>${v<0?'−'+usd(-v):usd(v)}</b></li>`).join('');
    $('t-next').hidden=!next;$('t-next').innerHTML=next;if($('t-book')){$('t-book').textContent=com?'Book a free walkthrough':'Book now';$('t-how').textContent=com?' Offices and medical practices start with a free 30-minute walkthrough. We confirm your flat rate, then schedule your after-hours cleaning.':' Tap Book now, pick your unit size and an open time, and you\'ll get a confirmation by text and email.'}
    saveQ({svc:svcName,size,bath:(s==='move'||hm)?bath:0,extras:L.slice(1).map(x=>x[0]),total:usd(tot),label:label.toLowerCase(),next:next.replace(/<\/?b>/g,'')});
  };
  $('c-home').addEventListener('change',()=>{fillSize();calc()});
  $('c-svc').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;st.svc=b.dataset.k;fillSize();calc()});
  $('b-up').addEventListener('click',()=>{bath=Math.min(4,bath+1);$('c-bath').textContent=bath;calc()});
  $('b-dn').addEventListener('click',()=>{bath=Math.max(0,bath-1);$('c-bath').textContent=bath;calc()});
  document.querySelectorAll('.calc select,.calc input').forEach(el=>el.addEventListener('change',calc));
  $('c-sqft').addEventListener('input',calc);
  fillSize();$('c-size').value='1';calc();
}

/* before / after (illustrations until real job photos are added) */
const room=(kind,clean)=>{
  const wall=clean?'#f4fbfa':'#d9d2c0',floor=clean?'#cfe4e0':'#a99f88',cab=clean?'#0f5f58':'#36504d',ctr=clean?'#ffffff':'#c9c0a8';
  let s=`<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><rect width="400" height="300" fill="${wall}"/><rect y="230" width="400" height="70" fill="${floor}"/>`;
  if(kind==='kitchen'){
    s+=`<rect x="250" y="40" width="110" height="80" rx="4" fill="${clean?'#bfe6f2':'#9fa9a4'}"/><path d="M305 40v80M250 80h110" stroke="#fff" stroke-width="4"/><rect x="30" y="40" width="180" height="60" fill="${cab}"/><path d="M90 40v60M150 40v60" stroke="#0004" stroke-width="2"/><rect x="20" y="150" width="360" height="14" fill="${ctr}"/><rect x="20" y="164" width="360" height="66" fill="${cab}"/><path d="M110 164v66M200 164v66M290 164v66" stroke="#0004" stroke-width="2"/><rect x="150" y="140" width="70" height="12" rx="3" fill="#8a9a98"/><path d="M185 140v-18h14" stroke="#8a9a98" stroke-width="5" fill="none"/>`;
    s+=clean?`<rect x="40" y="128" width="26" height="22" rx="4" fill="#2fb3a4"/><circle cx="330" cy="140" r="10" fill="#3aa56c"/><rect x="322" y="140" width="16" height="10" fill="#c78b4f"/>`
      :`<g fill="#7a6a4a" opacity=".8"><ellipse cx="80" cy="152" rx="26" ry="5"/><ellipse cx="300" cy="153" rx="20" ry="4"/><ellipse cx="120" cy="260" rx="40" ry="8"/><ellipse cx="280" cy="250" rx="30" ry="6"/></g><g fill="#f3efe6" stroke="#6b6250"><rect x="160" y="124" width="22" height="16"/><rect x="40" y="126" width="18" height="24"/><circle cx="250" cy="136" r="12"/><rect x="330" y="120" width="16" height="30"/></g><path d="M60 100c10 20-6 30 4 46M340 160c8 20-4 30 6 60" stroke="#5c5440" stroke-width="3" fill="none" opacity=".5"/>`;
  }else{
    s+=`<rect x="40" y="40" width="120" height="110" rx="6" fill="${clean?'#d8f0f5':'#9da3a0'}"/><rect x="48" y="48" width="104" height="94" rx="4" fill="${clean?'#ecfaff':'#b7b3a5'}"/><rect x="200" y="120" width="180" height="110" rx="8" fill="${clean?'#ffffff':'#d6cfbd'}"/><rect x="200" y="112" width="180" height="16" rx="6" fill="${clean?'#e3efed':'#bdb4a0'}"/><rect x="30" y="170" width="140" height="60" fill="${cab}"/><rect x="30" y="160" width="140" height="12" fill="${ctr}"/><ellipse cx="100" cy="166" rx="28" ry="5" fill="${clean?'#e6f1ef':'#a79e86'}"/><rect x="300" y="40" width="10" height="72" fill="#8a9a98"/><circle cx="305" cy="40" r="10" fill="#8a9a98"/>`;
    s+=clean?`<rect x="34" y="150" width="14" height="10" rx="2" fill="#2fb3a4"/><path d="M60 60l30-10M60 80l40-14" stroke="#fff" stroke-width="5" opacity=".8"/>`
      :`<g fill="#6f8a5a" opacity=".65"><circle cx="220" cy="130" r="5"/><circle cx="232" cy="126" r="4"/><circle cx="370" cy="132" r="6"/><circle cx="210" cy="220" r="4"/></g><g stroke="#7a6a4a" stroke-width="2" opacity=".6"><path d="M60 70l10 14M110 60l8 18M90 110l14 6"/></g><ellipse cx="290" cy="262" rx="50" ry="8" fill="#7a6a4a" opacity=".6"/><g fill="#f3efe6" stroke="#6b6250"><rect x="120" y="150" width="14" height="12"/><path d="M240 230h30l-6 10h-20z"/></g>`;
  }
  if(clean)s+=`<g fill="#ffc928"><path d="M330 70l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/><path d="M120 60l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/><path d="M220 140l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/></g>`;
  return s+'</svg>';
};
/* To use real photos: add files to /images and set before/after paths, e.g. ['kitchen','Kitchen','images/kitchen-before.jpg','images/kitchen-after.jpg'] */
const BA=[['kitchen','Kitchen: counters, stovetop, floors'],['bath','Bathroom: tub, sink, mirror, floor']];
if($('ba')){
  $('ba').innerHTML=BA.map(([k,c,b,a],i)=>{
    const before=b?`<img src="${b}" alt="${esc(c)} before cleaning" loading="lazy">`:room(k,false);
    const after=a?`<img src="${a}" alt="${esc(c)} after cleaning" loading="lazy">`:room(k,true);
    return `<figure style="margin:0"><div class="ba">${before}<div class="after">${after}</div><div class="bar"></div><div class="knob">⇆</div><span class="tg tl">Before</span><span class="tg tr">After</span><input type="range" min="0" max="100" value="50" id="ba-${i}" aria-label="Compare before and after: ${esc(c)}"></div><figcaption class="cap">${c}</figcaption></figure>`}).join('');
  document.querySelectorAll('.ba input').forEach(r=>r.addEventListener('input',()=>r.parentElement.style.setProperty('--x',r.value+'%')));
}

/* booking */
if($('qf')){
  const q=loadQ();
  const qText=q?`${q.svc}\n${q.size}${q.bath?`, +${q.bath} bath`:''}\n${q.extras.length?q.extras.join(', '):'No add-ons'}\nEstimate: ${q.total} ${q.label}${q.next?' '+q.next:''}`:'';
  $('q-sum').innerHTML=q?`<b>Your quote:</b> ${esc(q.svc)}, ${esc(q.size)} · <b>${esc(q.total)}</b> ${esc(q.label)}. <a href="pricing.html">Change</a>`:`No quote yet. <a href="pricing.html">Build your price</a> first, or just tell us what you need below.`;
  const d=new Date();d.setDate(d.getDate()+1);const p=n=>String(n).padStart(2,'0');
  $('q-date').min=`${d.getFullYear()}-${p(d.getMonth()+1)}-${p(d.getDate())}`;
  const v=id=>$(id).value.trim();
  $('qf').addEventListener('submit',e=>{
    e.preventDefault();
    if(!v('q-name')||!v('q-phone')){$('q-err').textContent='Please add your name and phone number so we can reach you.';return}
    if(v('q-date')&&new Date(v('q-date')+'T12:00').getDay()===6){$('q-err').textContent="We're closed on Saturdays. Please pick Sunday through Friday.";return}
    $('q-err').textContent='';
    const msg=`EJI Property Care booking request\nName: ${v('q-name')}\nPhone: ${v('q-phone')}\nAddress/ZIP: ${v('q-addr')||'-'}\nService: ${v('q-type')}\nDate: ${v('q-date')||'Flexible'} (${v('q-time')})${qText?'\n\n'+qText:''}\n\nNotes: ${v('q-notes')||'-'}`;
    const sms=`sms:${PHONE}?&body=`+encodeURIComponent(msg);
    const mail=`mailto:${EMAIL}?subject=`+encodeURIComponent('Booking request from '+v('q-name'))+'&body='+encodeURIComponent(msg);
    const o=$('q-out');o.hidden=false;
    o.innerHTML=`<b>Last step: send this to us by text or email.</b><pre>${esc(msg)}</pre><div class="acts"><a class="btn b-sun" href="${esc(sms)}">Text it</a><a class="btn b-teal" href="${esc(mail)}">Email it</a><button class="btn b-line" type="button" id="q-copy">Copy</button></div>`;
    $('q-copy').addEventListener('click',async ev=>{try{await navigator.clipboard.writeText(msg);ev.target.textContent='Copied'}catch(x){ev.target.textContent='Select the text above to copy'}});
    o.scrollIntoView({block:'nearest',behavior:'smooth'});
  });
}
}
