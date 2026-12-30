/* The English version is complete but switched off. Change false to true to bring back its button and its pages. */
const ENGLISH=false;
/* Night mode follows the phone's or computer's own setting: photos on a plain light backdrop get a dimmed backdrop, and the black marks turn white. */
const dusk=matchMedia('(prefers-color-scheme:dark)'),DAY={...IMG},DAYTONE={...TONE},MARK={'mark_k.svg':'mark_w.svg','hanja_k.svg':'hanja_w.svg'};
/* phones get their own smaller copies of the photos, still as sharp as the screen can show */
const SMALL=typeof PHONE==='object'?PHONE:{},few=()=>innerWidth*devicePixelRatio<=1480&&innerWidth<=900;let small=few();
function daylight(){for(const n in DAY){const m=dusk.matches&&(MARK[n]||(DAY['n_'+n]?'n_'+n:'')),f=m||n;IMG[n]=small&&!/^(n_)?th_|_t\.webp$/.test(f)&&SMALL[f]||DAY[f];if(DAYTONE[n])TONE[n]=m?'#6B645C':DAYTONE[n]}}
daylight();dusk.addEventListener('change',()=>{daylight();draw()});addEventListener('resize',()=>{if(small&&!few()){small=false;daylight();draw()}});
const money=n=>'$'+n.toLocaleString('en-US',{minimumFractionDigits:n%1?2:0,maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const P={};
for(const [id,k,n,price,sku] of [['a10','a',10,500,'YGCM10'],['a30','a',30,1400,'YGCM30'],['a50','a',50,2160,'YGCM50'],['b10','b',10,600,'YG00310'],['b30','b',30,1650,'YG003303'],['b50','b',50,2500,'YG00350'],['g500','g',500,800,'YKOK500'],['g1200','g',1200,1200,'YKOG1200'],['c60','c',60,500,''],['h80','h',80,60,''],['o1','o',1,50,'YOO250'],['o2','o',2,95,'YOO500'],['o30','o',30,60,'']])P[id]={id,k,n,price,sku};
/* photo, alt key, how it sits in its frame */
const GAL={a:[['stage','box'],['bowl.webp','bare'],['caps.webp','caps'],['basket.webp','basket','wide']],
 b:[['stage','box'],['caps.webp','caps'],['i_cordy.webp','cordy','low'],['basket.webp','basket','wide'],['certp.webp','cert','doc']],
 g500:[['g500.webp','g500','jt'],['g_open.webp','gopen'],['g_lid.webp','glid'],['gkb.webp','gkb','wide']],
 g1200:[['g1200.webp','g1200','jt'],['g_set.webp','gset'],['g_lidr.webp','glidr'],['gk.webp','gk','wide tall3']],
 o1:[['o1.webp','o1'],['i_branch.webp','obranch'],['i_sapling.webp','ogrove','grove'],['i_bread.webp','obread','wide']],o2:[['o2.webp','o2'],['obox.webp','obox'],['i_branch.webp','obranch'],['i_bread.webp','obread','wide']],
 o30:[['o30.webp','o30','ob'],['ostk.webp','ostk'],['i_branch.webp','obranch'],['i_bread.webp','obread','wide']],
 c60:[['c60.webp','c60','jt'],['c_jar.webp','cjar'],['i_cup.webp','ccup'],['cw2.webp','cw','wide mid2']],
 h80:[['h80.webp','h80','jt'],['h_jar.webp','hjar'],['i_cuph.webp','hcup'],['hw.webp','hw','wide mid2']]};
const gal=p=>GAL[p.id]||GAL[p.k];
const PEEK={a10:'peek_a.webp',a30:'i_musk.webp',a50:'i_antler.webp',b10:'i_cordy.webp',b30:'i_ginseng.webp',b50:'peek_basket.webp',g500:'peek_gking.webp',g1200:'peek_honey.webp',o1:'i_branch.webp',o2:'i_bread.webp',o30:'ostk.webp',c60:'c_jar.webp',h80:'h_jar.webp'};
const HOMEOF={a:'gongjindan',b:'gongjindan',g:'gyeongokgo',c:'cordyceps',h:'herb',o:'olive'};
/* sold in one size only: no size rows */
const ONE={c:1,h:1},nm=p=>t().name[p.id]||t().name[p.k];
const ING=['antler','ginseng','musk','cordy','cornus','angelica','agar','honey'];
/* only real products, and only 1 to 99 of each, come back from the saved cart */
const has=(o,k)=>Object.prototype.hasOwnProperty.call(o,k);
const store={get(){let c;try{c=JSON.parse(localStorage.getItem('yael-cart'))||{}}catch{c={}}return Object.fromEntries(Object.entries(c).map(([k,v])=>[k,Math.min(99,Math.floor(+v))]).filter(([k,v])=>has(P,k)&&v>0))},set(c){try{localStorage.setItem('yael-cart',JSON.stringify(c))}catch{}}};
const S={lang:'en',page:'home',arg:'',kind:'a',size:30,gs:500,os:1,cart:store.get(),note:'',ship:'g',filter:'all',sort:'rec',shot:0,qty:1,menu:false,stuck:false,qv:null,qvShot:0,qvQty:1,last:null};
const app=document.getElementById('app'),D=id=>document.getElementById(id);
const link=(p,a)=>`#/${S.lang}${p&&p!=='home'?'/'+p:''}${a?'/'+a:''}`;
const t=()=>T[S.lang];
const full=p=>`${nm(p)}, ${t().size(p)}`;
const lines=()=>Object.entries(S.cart).map(([id,q])=>({p:P[id],q}));
const count=()=>lines().reduce((a,l)=>a+l.q,0),sum=()=>lines().reduce((a,l)=>a+l.q*l.p.price,0);
const svg=(d,s=24)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" aria-hidden="true"><path d="${d}" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>`;
const ico={x:svg('M5 5l14 14M19 5L5 19'),l:svg('M21 12H3.5M10 5.5L3.5 12l6.5 6.5',26),r:svg('M3 12h17.5M14 5.5l6.5 6.5-6.5 6.5',26),m:svg('M5 12h14',20),p:svg('M5 12h14M12 5v14',20)};
const step=(q,fn,label)=>`<div class="step" role="group" aria-label="${esc(label)}"><button type="button" data-on="${fn}:-1" aria-label="${t().less}" ${q<2&&!fn.startsWith('line')?'disabled':''}>${ico.m}</button><output>${q}</output><button type="button" data-on="${fn}:1" aria-label="${t().more}" ${q>98?'disabled':''}>${ico.p}</button></div>`;
/* pictures */
const boxImg=(p,on)=>{if(/[goch]/.test(p.k))return `<img class="ful" data-k="${p.id}" src="${IMG[p.id+'.webp']}" alt="${esc(full(p))}">`;return `<img class="ful mid" data-k="${p.id}" src="${IMG[(on?'st_':'cd_')+p.id+'.webp']}" alt="${esc(full(p))}">`};
/* photos on a plain wall, with the height of the product's middle: these are sized so the product always keeps air around it (.tn in lux.css) */
const PLAIN={g500:.497,g1200:.504,g_open:.548,g_lid:.529,g_lidr:.529,g_set:.589,c60:.541,h80:.546,c_jar:.54,h_jar:.54};
const shot=(p,i)=>{const [f,a,m]=gal(p)[i];const n=f.split('.')[0],tn=PLAIN[n];return f==='stage'?`<span class="shot stg">${boxImg(p,true)}</span>`:`<span class="shot ${m||''}${tn?' tn':''}"${TONE[f]||tn?` style="${TONE[f]?`background:${TONE[f]};`:''}${tn?`--cy:${tn}`:''}"`:''}><img data-f="${n}" src="${IMG[f]}" alt="${esc(t().g[a])}"></span>`};
const TH={o1:'o1_t.webp',o2:'o2_t.webp',o30:'o30_t.webp'};
const thumb=p=>`<span class="th full"><img src="${IMG[TH[p.id]||'th_'+p.id+'.webp']}" alt=""></span>`;
/* on phones these rows swipe sideways, with a thin line that shows how far along you are */
const pg='<div class="pline" aria-hidden="true"><i></i></div>',phone=()=>matchMedia('(max-width:900px)').matches,tab=()=>phone()?' tabindex="0"':'';
const tile=(g,i)=>`<li><img src="${IMG[ING[i]==='cordy'?'i_cordyc.webp':'i_'+ING[i]+'.webp']}" alt="${esc(g[4])}" loading="lazy"><p><span class="hj" lang="zh-Hant">${g[0]}</span><span class="nm">${g[1]}</span></p></li>`;
/* headline lines, one after another */
const rise=l=>l.map((s,i)=>`<span class="ln" style="--i:${i}">${s}</span>`).join(' ');
/* shared parts */
const skip=()=>`<button type="button" class="skip" data-on="skip">${t().skip}</button>`;
function header(over){const x=t(),o=S.lang==='en'?'ko':'en',here=location.hash.replace(/^#\/(en|ko)/,'')||'',lang=!ENGLISH?'':`<a class="lg" href="#/${o}${/^\//.test(here)?here:''}" lang="${o}">${x.other}</a>`;
 const far=['about','contact'],na=(k,v,c)=>`<a href="${link(k)}" ${c?`class="${c}"`:''} ${S.page===k||(S.page==='product'&&k===HOMEOF[P[S.arg].k])?'aria-current="page"':''}>${v}</a>`,nav=Object.entries(x.nav).map(([k,v])=>na(k,v,far.includes(k)?'only-m':'')).join(''),side=far.map(k=>na(k,x.nav[k],'not-m')).join('');
 return skip()+`<header class="hd ${!over||S.menu?'plain':S.stuck?'plain float'+(S.drop?' drop':''):'over'} ${S.menu?'open':''} ${over?'':'flow'}"><button type="button" class="mb only-m" data-on="menu" aria-expanded="${S.menu}" aria-controls="nav">${S.menu?x.close:x.menu}</button><nav id="nav" aria-label="${x.mainnav}">${nav}${lang&&`<span class="only-m">${lang}</span>`}<button type="button" class="only-m" data-on="login">${x.login}</button><span class="only-m mft"><a href="tel:+18445003333">844-500-3333</a><a href="mailto:yaelgongjindan@gmail.com">yaelgongjindan@gmail.com</a></span></nav><a class="logo" href="${link('home')}"><img src="${IMG[S.menu||over&&!S.stuck?'mark_w.svg':'mark_k.svg']}" alt="YAEL" width="110" height="52"></a><div class="tools">${side}${lang&&`<span class="not-m">${lang}</span>`}<button type="button" class="not-m" data-on="login">${x.login}</button><button type="button" data-on="openCart">${x.cart} <span class="num">${count()}</span></button></div></header>`}
const field=(id,label,type='text',ac='',opt)=>`<div class="fld"><label for="${id}">${label}</label><input id="${id}" name="${id}" type="${type}" ${ac?`autocomplete="${ac}"`:''} ${opt?'':'required'} aria-describedby="${id}-e"><p class="err" id="${id}-e"></p></div>`;
const ask=()=>{const x=t();return `<form class="ask" data-form="ask" novalidate>${field('fn',x.full,'text','name')}${field('em',x.email,'email','email')}<div class="fld"><label for="ms">${x.msg}</label><textarea id="ms" rows="4" required aria-describedby="ms-e"></textarea><p class="err" id="ms-e"></p></div><button type="submit" class="b1">${x.send}</button><p role="status"></p></form>`};
const call=()=>{const x=t();return `<section class="call"><div class="in"><div><h2>${x.callT}</h2><a class="tel" href="tel:+18445003333">844-500-3333</a><a class="mail" href="mailto:yaelgongjindan@gmail.com">yaelgongjindan@gmail.com</a><a class="b1 only-m wr" href="${link('contact')}">${x.callB}</a></div>${ask()}</div></section>`};
function footer(){const x=t();
 return `<footer class="ft"><div class="in"><div class="fbrand"><img src="${IMG['mark_w.svg']}" alt="YAEL" width="150" height="71"><img class="hj3" src="${IMG['hanja_w.svg']}" alt="供辰丹" width="118" height="37"></div>
 <nav aria-label="${x.hm.fnav}"><ul>${Object.entries(x.nav).map(([k,v])=>`<li><a href="${link(k)}">${v}</a></li>`).join('')}</ul><ul>${Object.entries(x.legal).map(([k,v])=>`<li><a href="${link('policy',k)}">${v}</a></li>`).join('')}</ul></nav>
 <address><a href="tel:+18445003333">844-500-3333</a><a href="mailto:yaelgongjindan@gmail.com">yaelgongjindan@gmail.com</a><span>3624 164th St., Suite A<br>Flushing, NY 11358</span></address>
 <p class="verse">${x.verse}</p><p class="cr">© 2026 ${x.co}</p></div></footer>`}
function card(p,w){const x=t();
 return `<li class="card ${w===true?'w2':''}" data-id="${p.id}"><div class="pic"${PLAIN[p.id]?` style="background:${TONE[p.id+'.webp']};--cy:${PLAIN[p.id]}"`:''}><a href="${link('product',p.id)}" tabindex="-1" aria-hidden="true">${boxImg(p)}<img class="peek" src="${IMG[PEEK[p.id]]}" alt="" loading="lazy"></a><button type="button" class="qvb" data-on="quick:${p.id}" aria-label="${x.quick}, ${esc(full(p))}"><span>${x.quick}</span></button></div>
 <div class="cinfo"><h2><a href="${link('product',p.id)}">${nm(p).replace('공진단','<wbr>공진단')}</a></h2><p class="sz">${x.size(p)}</p><p class="pr"><b>${money(p.price)}</b>${x.each(p)?`<span>${x.each(p)}</span>`:''}</p></div><button type="button" class="b2" data-on="add:${p.id}" aria-label="${x.add}, ${esc(full(p))}">${x.add}</button></li>`}
/* gyeongokgo: size, price and add to cart, on the home page and its own page */
const opress=(bare)=>{const x=t();return `<section class="opress"><div class="tx"><h2>${x.ol.press}</h2><p>${x.ol.pressP}</p>${bare===true?'':`<button type="button" class="tl" data-on="ocert">${x.op.cert}</button>`}</div><img src="${IMG['i_press.webp']}" alt="${x.g.opress}" loading="lazy"></section>`};
const gbuy=()=>{const x=t(),p=P['g'+S.gs];return `<div class="gb"><div class="rows" role="group" aria-label="${x.gp.sizeL}">${[P.g500,P.g1200].map(q=>`<button type="button" data-on="gsize:${q.n}" aria-pressed="${q.id===p.id}"><span class="rs">${x.size(q)}</span>${x.each(q)?`<span class="re">${x.each(q)}</span>`:''}<span class="rp">${money(q.price)}</span></button>`).join('')}</div><button type="button" class="b1" data-on="add:${p.id}">${x.add}</button><div class="more"><a class="tl" href="${link('product',p.id)}">${x.details}</a><button type="button" class="tl" data-on="quick:${p.id}">${x.quick}</button></div></div>`};
const obuy=(home)=>{const x=t(),p=P['o'+S.os];return `<div class="gb"><div class="rows" role="group" aria-label="${x.op.sizeL}">${[P.o1,P.o2,P.o30].map(q=>`<button type="button" data-on="osize:${q.n}" aria-pressed="${q.id===p.id}"><span class="rs">${x.size(q)}</span>${x.each(q)?`<span class="re">${x.each(q)}</span>`:''}<span class="rp">${money(q.price)}</span></button>`).join('')}</div><button type="button" class="b1" data-on="add:${p.id}">${x.add}</button><div class="more">${home?`<a class="tl" href="${link('olive')}">${x.ol.more}</a>`:`<a class="tl" href="${link('product',p.id)}">${x.details}</a>`}<button type="button" class="tl" data-on="quick:${p.id}">${x.quick}</button></div></div>`};
const ohome=()=>{const x=t();return `<section class="ol olt"><div class="stage">${boxImg(P['o'+S.os])}</div><div class="panel"><h2>${x.ol.homeH}</h2><p>${x.ol.homeP}</p>${obuy(1)}</div></section>`};
/* one-size powders: price and add to cart */
const pbuy=(p,home)=>{const x=t(),pg=HOMEOF[p.k],w=p.k==='c'?x.cp:x.hp;return `<div class="gb one"><p class="opr"><span>${x.size(p)}</span><b>${money(p.price)}</b></p><button type="button" class="b1" data-on="add:${p.id}">${x.add}</button><div class="more">${home?`<a class="tl" href="${link(pg)}">${w.more}</a>`:`<a class="tl" href="${link('product',p.id)}">${x.details}</a>`}<button type="button" class="tl" data-on="quick:${p.id}">${x.quick}</button></div></div>`};
const pair2=()=>{const x=t();return `<section class="pw">${[[P.c60,x.cp],[P.h80,x.hp]].map(([p,w])=>`<article><div class="pwi" style="background:${TONE[p.id+'.webp']}">${boxImg(p)}</div><div class="tx"><h2>${nm(p)}</h2><p>${w.p}</p>${pbuy(p,1)}</div></article>`).join('')}</section>`};
const ptop=(p,w,f,wide)=>`<section class="split gj pt ${p.k}"><div class="tx"><h1>${w.h.join('<br>')}</h1><p>${w.p}</p><button type="button" class="b1" data-on="toPick">${w.cta}</button></div><img src="${IMG[f]}" alt="${w.heroAlt}"></section>`;
const ppick=(p,w)=>{const x=t();return `<section class="pick gkp" id="pick"><div class="stage" style="background:${TONE[p.id+'.webp']}">${boxImg(p)}</div><div class="panel"><h2>${nm(p)}</h2><p class="note">${x.note[p.k]}</p>${pbuy(p)}<p class="del">${x.ship}<br>${w.fin} <a href="${link('policy','returns')}">${x.retl}</a></p></div></section>`};
const puse=(w,f)=>`<section class="how puse"><img src="${IMG[f]}" alt="${w.cupAlt}" loading="lazy"><div class="tx"><h2>${w.useH}</h2><ol>${w.use.map(s=>`<li>${s}</li>`).join('')}</ol></div></section>`;
const ctwo=()=>{const x=t(),w=x.cp;return `<section class="ings ctwo"><h2>${w.twoH}</h2><ul class="feats">${w.two.map(([h,n,d],i)=>`<li><img src="${IMG[i?'i_ginseng.webp':'i_cordy.webp']}" alt="${esc(x.hm.ing[i?1:3][4])}" loading="lazy"><span class="hj" lang="zh-Hant">${h}</span><h3>${n}</h3><p>${d}</p></li>`).join('')}</ul></section>`};
const leaf=()=>{const w=t().hp;return `<section class="ofarm leaf"><img src="${IMG['i_leaf.webp']}" alt="${w.leafAlt}" loading="lazy"><div class="tx"><h2>${w.leafH}</h2>${w.leafP.map(s=>`<p>${s}</p>`).join('')}</div></section>`};
/* one quiet line in the cart when it holds no olive oil */
const upsell=()=>!lines().some(l=>l.p.k==='o')?`<div class="up">${thumb(P.o1)}<p>${t().op.up}<br><span>${t().size(P.o1)}, ${money(P.o1.price)}</span></p><button type="button" class="tl" data-on="upadd" aria-label="${t().op.upB}, ${esc(full(P.o1))}">${t().op.upB}</button></div>`:'';
const five=()=>{const x=t(),g=x.gk;return `<section class="ings gk"><h2>${g.five}</h2><img class="lay" src="${IMG['i_gking.webp']}" alt="${x.hm.gkIngAlt}" loading="lazy"><ul class="hcols">${g.ing.map(([h,n])=>`<li><span class="hj" lang="zh-Hant">${h}</span><span class="nm">${n}</span></li>`).join('')}</ul></section>`};
/* gongjindan: kind, size, price and add to cart, on the home page and its own page */
const jbuy=()=>{const x=t(),h=x.hm,k=S.kind,z=S.size,p=P[k+z];return `<section class="pick" id="pick"><div class="stage">${boxImg(p,true)}</div>
  <div class="panel"><h2>${x.name[k]}</h2><div class="kinds" role="group" aria-label="${h.kindL}">${['a','b'].map(q=>`<button type="button" data-on="kind:${q}" aria-pressed="${k===q}">${x.kind[q]}</button>`).join('')}</div>
  <div class="rows" role="group" aria-label="${h.sizeL}">${[10,30,50].map(n=>{const q=P[k+n];return `<button type="button" data-on="size:${n}" aria-pressed="${z===n}"><span class="rs">${x.size(q)}</span>${x.each(q)?`<span class="re">${x.each(q)}</span>`:''}<span class="rp">${money(q.price)}</span></button>`}).join('')}</div>
  <button type="button" class="b1" data-on="add:${p.id}">${x.add}</button><div class="more"><a class="tl" href="${link('product',p.id)}">${x.details}</a><button type="button" class="tl" data-on="quick:${p.id}">${x.quick}</button></div><p class="del">${x.ship}<br>${x.fin}</p></div></section>`};
const gold=(img,more)=>{const h=t().hm;return `<section class="ng1"><img src="${IMG[img]}" alt="${h.bareAlt}" loading="lazy"><div class="tx"><h2>${h.ngH.join('<br>')}</h2>${h.ngP.map(s=>`<p>${s}</p>`).join('')}${more}</div></section>`};
/* pages */
const PAGES={
 home(){const x=t(),h=x.hm;
  return `<main id="main"><section class="hero"><img class="bg" src="${IMG['hero.webp']}" alt="${h.heroAlt}"><div class="hx"><h1 class="${S.lang==='ko'?'vert':''}">${rise(h.h.map((s,i)=>(S.lang==='ko'?'\u3000'.repeat(i):'')+s))}</h1><button type="button" class="lnk" data-on="toPick">${h.cta}</button></div></section>
  <section class="say"><img src="${IMG['hanja_k.svg']}" alt="供辰丹" width="140" height="44"><p>${h.say.map(s=>`<span>${s}</span>`).join(' ')}</p></section>
  ${jbuy()}
  ${gold('bare.webp',`<a class="tl" href="${link('gongjindan')}">${h.gjL}</a>`)}
  <section class="gkt"><div class="tx"><h2>${x.gk.h}</h2><p>${x.gk.p}</p>${gbuy()}</div><img src="${IMG['gk.webp']}" alt="${x.gk.alt}" loading="lazy"></section>${pair2()}${ohome()}${call()}</main>`},
 shop(){const x=t();let l=Object.values(P).filter(p=>S.filter==='all'||p.k===S.filter);if(S.sort!=='rec')l=[...l].sort((a,b)=>S.sort==='low'?a.price-b.price:b.price-a.price);
  const pair=p=>/[gch]/.test(p.k),one=/[ch]/.test(S.filter),six=S.filter==='g'||one||S.filter==='all'&&S.sort==='rec';
  return `<main class="wrap" id="main"><div class="top"><h1>${x.shopT}</h1></div><div class="bar"><div role="group" aria-label="${x.shopT}">${Object.entries(x.kind).map(([k,v])=>`<button type="button" data-on="filter:${k}" aria-pressed="${S.filter===k}">${v}</button>`).join('')}</div><div class="srt"><span aria-live="polite">${x.count(l.length)}</span><label>${x.sort} <select data-sel="sort">${Object.entries(x.sorts).map(([k,v])=>`<option value="${k}" ${S.sort===k?'selected':''}>${v}</option>`).join('')}</select></label></div></div>
  <ul class="grid ${six?'six':''}">${l.map(p=>card(p,pair(p)&&six)).join('')}</ul></main>`},
 product(){const x=t(),p=P[S.arg],g=gal(p),sib=Object.values(P).filter(q=>q.k===p.k),ok=p.k==='a'?'b':'a',isG=p.k==='g',isO=p.k==='o',isS=p.id==='o30',isP=!!ONE[p.k],w=isS?x.sp:p.k==='c'?x.cp:p.k==='h'?x.hp:null,pair=isG||isO||isP,o=k=>w?w[k]:isO?x.op[k]:isG?x.gp[k]:x[k],rel=p.k==='c'?[P.h80,P.a30,P.g1200]:p.k==='h'?[P.c60,P.o30,P.g500]:isO?[isS?P.o2:P.o30,P.a30,P.g1200]:isG?[P.a30,P.c60,P.o2]:[P[ok+p.n],P.g1200,P.o2];
  const acc=(h,b,open)=>`<details ${open?'open':''}><summary>${h}</summary><div>${b}</div></details>`;
  return `<main id="main" class="${isO?'ol':''}"><div class="pdp"><section class="gal" aria-label="${x.hm.galL}"><ul${tab()}>${g.map((s,i)=>`<li class="${s[2]||''}"><div class="zb">${shot(p,i)}</div></li>`).join('')}</ul><div class="gl" aria-hidden="true">${g.map(()=>'<i></i>').join('')}</div></section>
  <section class="buy"><h1>${nm(p)}</h1>${isP?`<p class="sz1">${x.size(p)}</p>`:''}
  ${pair?'':`<div class="kinds" role="group" aria-label="${x.hm.kindL}">${['a','b'].map(k=>`<button type="button" data-on="goto:${k+p.n}" aria-pressed="${p.k===k}">${x.kind[k]}</button>`).join('')}</div>`}
  ${isP?'':`<div class="rows" role="group" aria-label="${isO?x.op.sizeL:pair?o('sizeL'):x.hm.sizeL}">${sib.map(q=>`<button type="button" data-on="goto:${q.id}" aria-pressed="${q.id===p.id}"><span class="rs">${x.size(q)}</span>${x.each(q)?`<span class="re">${x.each(q)}</span>`:''}<span class="rp">${money(q.price)}</span></button>`).join('')}</div>`}
  <div class="price"><p aria-live="polite">${money(p.price)}</p>${x.each(p)?`<p>${x.each(p)}</p>`:''}</div>
  <div class="act"><div class="qt"><span>${x.qty}</span>${step(S.qty,'qty',x.qty)}</div><button type="button" class="b1" data-on="addq:${p.id}">${x.add}</button><button type="button" class="b2" data-on="buy:${p.id}">${x.buy}</button></div>
  <p class="del">${x.ship}<br>${o('fin')} <a href="${link('policy','returns')}">${x.retl}</a></p>
  <div class="acc">${acc(w?w.inT:isO?x.op.inT:x.acc.in,`<p>${x.inn[p.id]||x.inn[p.k]}</p>${pair?'':`<p>${x.ferm[p.k]}</p>`}${isO&&!isS?`<p><button type="button" class="tl" data-on="ocert">${x.op.cert}</button></p>`:''}`,1)+acc(x.acc.how,`<p>${o('how')}</p>`)+(isG?acc(x.gp.mindT,`<p>${x.gp.mind}</p>`):w?acc(w.mindT,`<p>${w.mind}</p>${isP?`<p class="fine">${x.disc}</p>`:''}`):'')+acc(x.acc.keep,`<p>${o('keep')}</p>`)+(isO||isP?'':acc(x.acc.trad,`<p>${o('trad')}</p><p class="fine">${x.disc}</p>`))}${acc(x.acc.ship,`<p>${x.shipacc}</p><p>${o('fin')}</p><p><a href="${link('policy','shipping')}">${x.shipl}</a> <a href="${link('policy','returns')}">${x.retl}</a></p>`)}</div>
  ${p.sku?`<p class="sku">${x.sku} ${p.sku}</p>`:''}</section></div>
  ${isO?opress(isS):p.k==='c'?ctwo():p.k==='h'?leaf():isG?five():`<section class="ings pd"><h2>${x.every}</h2><ul class="tiles rail ${p.k}"${tab()}>${x.hm.ing.map((g,i)=>p.k==='a'&&i===3?'':tile(g,i)).join('')}</ul>${pg}</section>`}
  <div class="bb"><div><span>${x.size(p)}</span><b>${money(p.price)}</b></div><button type="button" class="b1" data-on="addq:${p.id}">${x.add}</button></div>
  <section class="wrap rel"><h2>${x.also}</h2><ul class="grid rail"${tab()}>${rel.map(p=>card(p)).join('')}</ul>${pg}</section></main>`},
 gongjindan(){const x=t(),h=x.hm;return `<main id="main"><section class="split gj"><div class="tx"><h1>${x.gj.h.join('<br>')}</h1><p>${x.gj.p}</p><button type="button" class="b1" data-on="toPick">${h.cta}</button></div>${wideTop('capsw.webp')}<img src="${IMG['caps.webp']}" alt="${x.g.caps}"></picture></section>
  ${jbuy()}
  <section class="ings"><h2>${h.ingH}</h2><div class="feats rail" role="group" aria-label="${x.more4}"${tab()}>${h.ing.slice(0,4).map((g,i)=>`<article class="feat f${i}"><figure><img src="${IMG['i_'+ING[i]+'.webp']}" alt="${esc(g[4])}" loading="lazy"><figcaption class="hj" lang="zh-Hant">${g[0]}</figcaption></figure><div class="tx"><h3>${g[2]}</h3><p>${g[3]}</p></div></article>`).join('')}</div>${pg}
  <ul class="tiles">${h.ing.slice(4).map((g,i)=>tile(g,i+4)).join('')}</ul></section>
  <section class="hist"><img src="${IMG['books.webp']}" alt="${h.hiAlt}" loading="lazy"><div class="in"><h2>${h.hiH}</h2><div>${h.hiP.map(s=>`<p>${s}</p>`).join('')}</div></div></section>
  <section class="how"><img src="${IMG['basket.webp']}" alt="${x.g.basket}" loading="lazy"><div class="tx"><h2>${h.howH}</h2><ol>${h.howP.map(s=>`<li>${s}</li>`).join('')}</ol></div></section>
  ${gold('bowl.webp','')}
  <section class="ng2"><img class="rm" src="${IMG['box50.webp']}" alt="${x.g.room}" loading="lazy"><button type="button" class="tl" data-on="cert">${h.ngL}</button></section>${call()}</main>`},
 gyeongokgo(){const x=t(),g=x.gk;return `<main id="main"><section class="split gj gk"><div class="tx"><h1>${g.h}</h1><p>${g.p}</p><button type="button" class="b1" data-on="toPick">${g.cta}</button></div>${wideTop('gkw.webp')}<img src="${IMG['gk.webp']}" alt="${g.alt}"></picture></section>
  <section class="pick gkp" id="pick"><div class="stage" style="background:${TONE['g500.webp']}">${boxImg(P['g'+S.gs])}</div><div class="panel"><h2>${x.name.g}</h2>${gbuy()}<p class="del">${x.ship}<br>${x.gp.fin} <a href="${link('policy','returns')}">${x.retl}</a></p></div></section>
  ${five()}
  <section class="proc"><div class="wrap"><h2>${g.st}</h2><ol class="steps">${g.steps.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
  <div class="duo"><img src="${IMG['i_onggi.webp']}" alt="${x.hm.onggiAlt}" loading="lazy"><img src="${IMG['hanok.webp']}" alt="${g.alt2}" loading="lazy"></div>${call()}</main>`},
 cordyceps(){const x=t(),w=x.cp;return `<main id="main">${ptop(P.c60,w,'cw.webp')}${ppick(P.c60,w)}${ctwo()}
  <section class="proc pf"><div class="wrap"><ol class="steps">${w.facts.map(([a,b])=>`<li><h3>${a}</h3><p>${b}</p></li>`).join('')}</ol></div></section>
  ${puse(w,'i_cup.webp')}${call()}</main>`},
 herb(){const x=t(),w=x.hp;return `<main id="main">${ptop(P.h80,w,'hw.webp')}${ppick(P.h80,w)}${leaf()}${puse(w,'i_cuph.webp')}${call()}</main>`},
 olive(){const x=t(),o=x.ol;return `<main id="main" class="ol"><section class="oh"><img class="bg" src="${IMG['ohero.webp']}" alt="${o.heroAlt}"><div class="tx"><img class="nm" src="${IMG['negev_g.svg']}" alt="NEGEV" width="92" height="98"><h1>${rise(o.h)}</h1><p>${o.p}</p><button type="button" class="lnk" data-on="toPick">${o.cta}</button></div></section>
  <section class="pick" id="pick"><div class="stage">${boxImg(P['o'+S.os])}</div><div class="panel"><h2>${nm(P['o'+S.os])}</h2>${obuy()}<p class="del">${x.ship}<br>${x.op.fin} <a href="${link('policy','returns')}">${x.retl}</a></p></div></section>
  <section class="ofarm"><img src="${IMG['i_branch.webp']}" alt="${x.g.obranch}" loading="lazy"><div class="tx"><h2>${o.farm}</h2>${o.farmP.map(s=>`<p>${s}</p>`).join('')}</div></section>
  ${opress()}
  <section class="how ouse"><img src="${IMG['i_bread.webp']}" alt="${x.g.obread}" loading="lazy"><div class="tx"><h2>${o.useH}</h2><ol>${o.use.map(s=>`<li>${s}</li>`).join('')}</ol></div></section>
  <section class="ovis"><img src="${IMG['i_sapling.webp']}" alt="${o.sapAlt}" loading="lazy"><div class="in"><h2>${o.vis}</h2><p>${o.visP}</p></div></section>
  <section class="wrap makes omore"><h2>${o.also}</h2><ul>${[['gongjindan','caps.webp',x.gong],['gyeongokgo','gk.webp',x.nav.gyeongokgo]].map(([l,i,n])=>`<li><a href="${link(l)}"><img src="${IMG[i]}" alt="" loading="lazy"><span>${n}</span></a></li>`).join('')}</ul></section>${call()}</main>`},
 about(){const x=t(),a=x.ab;return `<main id="main" class="ab"><section class="split"><div class="tx"><h1>${a.h}</h1>${a.p.map(p=>`<p>${p}</p>`).join('')}</div><picture><source media="(min-width:901px)" srcset="${IMG['box50w.webp']}"><img src="${IMG['box50.webp']}" alt="${x.g.room}"></picture></section>
  <section class="wrap why"><h2>${a.why}</h2><p>${a.whyP}</p></section>
  <section class="wrap makes five5"><h2>${a.make}</h2><ul>${[['gongjindan','bare.webp',x.gong],['gyeongokgo','hanok.webp',x.nav.gyeongokgo],['cordyceps','cw.webp',x.nav.cordyceps],['herb','hw.webp',x.nav.herb],['olive','ohero.webp',x.nav.olive]].map(([l,i,n])=>`<li><a href="${link(l)}"><img src="${IMG[i]}" alt="" loading="lazy"><span>${n}</span></a></li>`).join('')}</ul></section></main>`},
 contact(){const x=t();return `<main id="main" class="wrap ctp"><div><h1>${x.ct.h}</h1><a class="tel" href="tel:+18445003333">844-500-3333</a><p><a href="mailto:yaelgongjindan@gmail.com">yaelgongjindan@gmail.com</a></p><h2>${x.ct.where}</h2><address>3624 164th St., Suite A<br>Flushing, NY 11358</address></div>${ask()}</main>`},
 cart(){const x=t(),l=lines();return `<main id="main" class="wrap"><div class="top"><h1>${x.cartT}</h1></div>${l.length?`<div class="cartp"><div><ul class="lines">${l.map(line).join('')}</ul>${upsell()}</div><aside>${totals()}<div class="fld"><label for="note">${x.noteL}</label><textarea id="note" rows="3" data-note>${esc(S.note)}</textarea></div><a class="b1" href="${link('checkout')}">${x.checkout}</a><a class="tl" href="${link('shop')}">${x.keepshop}</a></aside></div>`:empty()}</main>`},
 checkout(){const x=t(),l=lines();if(!l.length)return `<main id="main" class="wrap"><div class="top"><h1>${x.coT}</h1></div>${empty()}</main>`;
  return `<main id="main" class="wrap"><div class="top"><h1>${x.coT}</h1></div><div class="cartp co"><form data-form="order" novalidate><fieldset><legend>${x.c1}</legend>${field('email',x.email,'email','email')}${field('phone',x.phone,'tel','tel')}</fieldset><fieldset><legend>${x.c2}</legend>${field('name',x.full,'text','name')}${field('addr',x.addr,'text','address-line1')}${field('apt',x.apt,'text','address-line2',1)}<div class="three">${field('city',x.city,'text','address-level2')}${field('state',x.state,'text','address-level1')}${field('zip',x.zip,'text','postal-code')}</div></fieldset>
  <fieldset class="rad"><legend>${x.c3}</legend><label><input type="radio" name="ship" value="g" ${S.ship==='g'?'checked':''}><span>${x.ground}</span><b>${x.free}</b></label><label><input type="radio" name="ship" value="p" ${S.ship==='p'?'checked':''}><span>${x.prio}</span><b>${x.prioP}</b></label></fieldset><fieldset class="rad"><legend>${x.c4}</legend><label><input type="radio" name="paym" value="c" checked><span>${x.card}</span></label><p class="fine">${x.pay}</p></fieldset><div class="plc"><button type="submit" class="b1">${x.place}</button><p class="fine">${x.samp}</p></div></form>
  <aside><h2>${x.yourorder}</h2><ul class="mini">${l.map(mini).join('')}</ul>${totals()}<a class="tl" href="${link('cart')}">${x.edit}</a></aside></div></main>`},
 thanks(){const x=t(),l=S.last||[];return `<main id="main" class="wrap thanks"><h1>${x.thT}</h1><p>${x.thP}</p><p class="fine">${x.samp}</p>${l.length?`<ul class="mini">${l.map(mini).join('')}</ul>`:''}<a class="b1" href="${link('home')}">${x.home}</a></main>`},
 policy(){const x=t(),[h,s]=x.pol[S.arg];return `<main id="main" class="wrap pol"><nav aria-label="${h}">${Object.entries(x.legal).map(([k,v])=>`<a href="${link('policy',k)}" ${k===S.arg?'aria-current="page"':''}>${v}</a>`).join('')}</nav><article><h1>${h}</h1>${s.map(([a,b])=>`<h2>${a}</h2>${b.map(p=>`<p>${p.replace('844-500-3333','<span class="nb">$&</span>')}</p>`).join('')}`).join('')}</article></main>`}};
const mini=({p,q})=>`<li>${thumb(p)}<div><p>${nm(p)}</p><p>${t().size(p)}, ${t().qty.toLowerCase()} ${q}</p></div><b>${money(p.price*q)}</b></li>`;
const empty=()=>`<div class="empty"><p>${t().empty}</p><a class="b1" href="${link('shop')}">${t().goshop}</a></div>`;
const line=({p,q})=>`<li>${thumb(p)}<div class="li"><p class="ln"><a href="${link('product',p.id)}">${nm(p)}</a></p><p class="ls">${t().size(p)}, ${money(p.price)}</p><div class="lr">${step(q,'line:'+p.id,t().qty+', '+full(p))}<button type="button" class="tl" data-on="drop:${p.id}" aria-label="${t().remove}, ${esc(full(p))}">${t().remove}</button></div></div><b>${money(p.price*q)}</b></li>`;
const totals=()=>{const x=t(),pr=S.page==='checkout'&&S.ship==='p';return `<dl class="tot"><div><dt>${x.sub_}</dt><dd>${money(sum())}</dd></div><div><dt>${x.shipping}</dt><dd>${pr?x.prioP:x.free}</dd></div><div class="sumr"><dt>${x.total}</dt><dd>${money(sum())}</dd></div></dl><p class="fine">${x.tax}</p>`};
const shut=`<button type="button" class="shut" data-on="close" aria-label="@@">${ico.x}</button>`;
const DLG={
 cartd(){const x=t(),l=lines();return `<div class="dh"><h2>${x.cartT}</h2>${shut.replace('@@',x.close)}</div>${l.length?`<ul class="lines">${l.map(line).join('')}${upsell()?`<li class="upl">${upsell()}</li>`:''}</ul><div class="df"><p>${x.ship}</p><p class="st"><span>${x.sub_}</span><b>${money(sum())}</b></p><a class="b1" href="${link('checkout')}">${x.checkout}</a><a class="b2" href="${link('cart')}">${x.view}</a></div>`:empty()}`},
 quickd(){const x=t(),p=P[S.qv];if(!p)return '';const g=gal(p);return `${shut.replace('@@',x.close)}<div class="qg"><div class="main">${shot(p,S.qvShot)}</div><div class="nv"><button type="button" class="ar l" data-on="qshot:-1" aria-label="${x.prev}">${ico.l}</button><div class="dots">${g.map((_,i)=>`<button type="button" data-on="qpick:${i}" aria-label="${x.photo(i+1,g.length)}" ${i===S.qvShot?'aria-current="true"':''}></button>`).join('')}</div><button type="button" class="ar r" data-on="qshot:1" aria-label="${x.next}">${ico.r}</button></div></div>
  <div class="qi"><h2 id="qvt">${nm(p)}</h2><p>${x.size(p)}</p><div class="price"><p>${money(p.price)}</p>${x.each(p)?`<p>${x.each(p)}</p>`:''}</div>${p.sku?`<p class="sku">${x.sku} ${p.sku}</p>`:''}<p>${x.note[p.id]||x.note[p.k]}</p><div class="qt"><span>${x.qty}</span>${step(S.qvQty,'qqty',x.qty)}</div><button type="button" class="b1" data-on="qadd:${p.id}">${x.add}</button><a class="tl" href="${link('product',p.id)}">${x.details}</a></div>`},
 ocertd(){const x=t();return `${shut.replace('@@',x.close)}<div class="zc" tabindex="0" role="group" aria-label="${x.op.certT}"><img src="${IMG['ocert1.webp']}" alt="${x.op.certA[0]}"></div>`},
 certd(){const x=t();return `${shut.replace('@@',x.close)}<div class="zc"><img src="${IMG['certB.webp']}" alt="${x.hm.certAlt}"></div>`},
 logind(){const x=t();return `${shut.replace('@@',x.close)}<h2>${x.loginT}</h2><p>${x.loginP}</p><a class="b1" href="https://www.yaelgongjindan.com" target="_blank" rel="noopener">${x.loginB}</a>`}};
/* update the page in place */
function morph(a,b){
 if(a.nodeType!==b.nodeType||a.nodeName!==b.nodeName||(a.nodeType===1&&a.dataset.k!==b.dataset.k)){a.replaceWith(b.cloneNode(true));return}
 if(a.nodeType===3){if(a.data!==b.data)a.data=b.data;return}
 if(a.nodeType!==1)return;
 for(const n of b.attributes)if(a.getAttribute(n.name)!==n.value)a.setAttribute(n.name,n.value);
 for(const n of [...a.attributes])if(!b.hasAttribute(n.name)&&n.name!=='lit'&&!(n.name==='open'&&a.nodeName==='DETAILS'))a.removeAttribute(n.name);
 if(/^(TEXTAREA|INPUT)$/.test(a.nodeName))return;
 kids(a,b)}
function kids(a,b){const x=[...a.childNodes],y=[...b.childNodes];y.forEach((n,i)=>x[i]?morph(x[i],n):a.append(n.cloneNode(true)));x.slice(y.length).forEach(n=>n.remove())}
const make=h=>{const e=document.createElement('template');e.innerHTML=h;return e.content};
/* a changed photo melts into the next one */
const pic=b=>{const i=b.querySelector('img:not(.old,.old *)');return i?i.getAttribute('src'):''};
function draw(fresh){
 if(S.menu)S.drop=false; /* the bar slides in only when scrolling brings it, not on going back or closing the menu */
 const c=make(`<div class="${S.lang} pg ${S.menu?'menu-open':''}" lang="${S.lang}">${header(S.page==='home')+PAGES[S.page]()+footer()}</div>`);
 const shut=!S.menu&&!calm()&&app.querySelector('.hd.open'),gone=shut&&phone()&&shut.cloneNode(true);
 const was=fresh||calm()?[]:[...document.querySelectorAll('.stage,.gal .zb,dialog[open] .main')].map(b=>[b,b.firstElementChild,pic(b)]).map(([b,n,p])=>[b,n.cloneNode(true),p]);
 fresh?app.replaceChildren(c):kids(app,c);
 for(const k in DLG){const d=D(k);d.className=S.lang+(k==='quickd'&&P[S.qv]&&P[S.qv].k==='o'?' ol':'');d.lang=S.lang;d.setAttribute('aria-label',k==='ocertd'?t().op.certT:t().dl[k.slice(0,-1)]);if(d.open)kids(d,make(DLG[k]()))}
 for(const [b,n,p] of was)if(b.isConnected&&p!==pic(b)){n.classList.add('old');n.setAttribute('aria-hidden','true');b.append(n);const a=n.animate([{opacity:1},{opacity:0}],{duration:520,easing:'ease-in-out',fill:'both'}),i=b.querySelector('img:not(.old,.old *)');a.onfinish=()=>n.remove();
  if(i&&todo(i)){a.pause();const on=()=>a.play();i.addEventListener('load',on,{once:true});setTimeout(on,6000)}} /* the old photo stays until the next one is in */
 if(S.menu)document.querySelectorAll('.bye').forEach(e=>e.remove());if(gone)fadeMenu(gone);
 for(const e of app.querySelectorAll('.skip,#main,.ft'))e.toggleAttribute('inert',S.menu);document.documentElement.lang=S.lang;fit();ink();rails();buybar();ahead()}
/* Photos. Once the ones on screen are in, the rest of the page loads three at a time, so scrolling and swiping never wait. A photo that fails, or hangs, is asked for again. */
const refetch=i=>{if(i.isConnected&&!i.naturalWidth)i.src=i.getAttribute('src')},tries=new WeakMap(),since=new WeakMap(),wide=e=>e.clientWidth>1,todo=i=>!(i.complete&&i.naturalWidth);
const near=i=>{const r=i.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth},thrifty=()=>{const c=navigator.connection;return !!c&&(c.saveData||/2g/.test(c.effectiveType||''))};
let turn=0,busy=null;const got=new Map();
/* the photos of the other sizes on the page, so choosing one shows it at once */
const sizes=()=>{const k=new Set([...app.querySelectorAll('.stage .ful,.gal .ful')].map(i=>P[i.dataset.k]?.k));for(const p of Object.values(P))if(k.has(p.k))for(const i of make(boxImg(p,true)).querySelectorAll('img')){const f=i.getAttribute('src');if(f&&!got.has(f)){const n=new Image();got.set(f,n);n.src=f}}};
/* the first photos of the pages in the menu, so the next page is ready when it opens */
let tabs=null;const doors=()=>{if(tabs)return;tabs=document.createElement('div');for(const k of ['home','gongjindan','gyeongokgo','cordyceps','herb','olive'])if(k!==S.page){const i=make(PAGES[k]()).querySelector('main img:not([loading=lazy])');if(i)tabs.append(i.closest('picture')||i)}};
function ahead(){const me=++turn,all=[...app.querySelectorAll('img')].filter(i=>wide(i)&&todo(i));
 if(typeof AVG==='object')for(const i of document.querySelectorAll('img'))if(todo(i)){const f=(i.getAttribute('src')||'').split('/').pop(),c=TONE[f.replace(/^n_/,'')]||AVG[f];if(c)i.style.backgroundColor=c}
 if(busy)busy.disconnect();if('IntersectionObserver' in window){busy=new IntersectionObserver(l=>{for(const e of l)if(e.isIntersecting){busy.unobserve(e.target);e.target.querySelectorAll('img').forEach(i=>{if(wide(i))i.loading='eager'})}},{rootMargin:'500px 0px'});app.querySelectorAll('.rail,.gal ul').forEach(e=>busy.observe(e))}
 if(thrifty())return;const line=all.filter(i=>i.loading==='lazy'&&!i.matches('.peek')),done=i=>new Promise(r=>{if(!todo(i))return r();for(const k of ['load','error'])i.addEventListener(k,r,{once:true})}),
  next=()=>{if(me!==turn)return;const i=line.find(i=>!i.busy&&i.isConnected&&todo(i));if(!i){sizes();doors();return}i.busy=true;i.loading='eager';done(i).then(next)};
 Promise.race([Promise.all(all.filter(near).map(done)),new Promise(r=>setTimeout(r,5000))]).then(()=>{next();next();next()})}
document.addEventListener('error',e=>{const i=e.target;if(i.nodeName!=='IMG')return;const n=tries.get(i)||0;if(n<5){tries.set(i,n+1);setTimeout(refetch,[400,1500,4000,9000,20000][n],i)}},true);
document.addEventListener('load',e=>{const i=e.target;if(i.nodeName==='IMG'){tries.delete(i);i.style.backgroundColor=''}},true);
const revive=()=>{if(!document.hidden)for(const i of document.images)if(i.complete&&i.getAttribute('src')&&!i.naturalWidth){tries.delete(i);refetch(i)}};
addEventListener('online',revive);addEventListener('pageshow',revive);document.addEventListener('visibilitychange',revive);
setInterval(()=>{if(document.hidden)return;for(const i of document.images)if(!i.complete&&wide(i)&&near(i)){const t=since.get(i);if(!t)since.set(i,Date.now());else if(Date.now()-t>25000&&t>0){since.set(i,-1);refetch(i)}}},5000);
/* the phone menu's words leave first, then the dark panel fades to show the new page */
function fadeMenu(h){document.querySelectorAll('.bye').forEach(e=>e.remove());const w=document.createElement('div');w.className=S.lang+' bye';w.setAttribute('aria-hidden','true');w.inert=true;h.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));w.append(h);document.body.append(w);
 for(const e of w.querySelectorAll('.hd>:not(nav),nav>*'))e.animate([{opacity:1},{opacity:0}],{duration:130,easing:'ease-out',fill:'both'});
 w.animate([{opacity:1},{opacity:0}],{duration:300,delay:110,easing:'ease-in-out',fill:'both'}).onfinish=()=>w.remove()}
/* the arrows and lines on a photo turn dark or light to suit what is behind them */
const lum=(r,g,b)=>{const f=v=>(v/=255)<=.03928?v/12.92:((v+.055)/1.055)**2.4;return .2126*f(r)+.7152*f(g)+.0722*f(b)};
/* how light or dark the photo is behind each control: [contrast in black, contrast in white] */
function tones(...a){try{return tone(...a)}catch{return null}}
function tone(i,els,cut){
 const m=i.getBoundingClientRect(),f=i.parentNode.getBoundingClientRect();if(!m.width)return null;
 const cs=getComputedStyle(i),px=parseFloat(cs.paddingLeft),py=parseFloat(cs.paddingTop),w=m.width-2*px,h=m.height-2*py,k=Math[cs.objectFit==='contain'?'min':'max'](w/i.naturalWidth,h/i.naturalHeight),[ox,oy]=cs.objectPosition.split(' ').map(v=>parseFloat(v)/100),iw=i.naturalWidth*k,ih=i.naturalHeight*k;
 const c=document.createElement('canvas');c.width=f.width;c.height=f.height;const g=c.getContext('2d',{willReadFrequently:true});g.fillStyle=getComputedStyle(i.parentNode).backgroundColor;g.fillRect(0,0,f.width,f.height);g.translate(m.left-f.left,m.top-f.top);g.drawImage(i,px+(w-iw)*ox,py+(isNaN(oy)?i.closest('.jo')?(w-ih)/2-Math.max(0,.95*w-h):i.closest('.jj')?(w-ih)/2-Math.min(.16*w,1.03*w-h):i.closest('.jb')?h-ih+Math.max(0,.98*w-h):Math.max(h-ih,(h-ih)/2-.0775*w-(i.closest('#quickd')&&phone()&&innerHeight>500?(w-h)/2:0)):(h-ih)*oy),iw,ih);
 const D0=lum(23,17,15),L0=lum(237,238,233);
 return els.map(e=>{const r=e.getBoundingClientRect(),s=e.matches('.ar,.shut')?11:0,d=g.getImageData(cut?0:r.left-f.left+s,r.top-f.top+cut0(cut),cut?f.width:r.width-2*s,Math.max(1,r.height-2*cut0(cut))).data,v=[];for(let n=0;n<d.length;n+=16)v.push(lum(d[n],d[n+1],d[n+2]));v.sort((a,b)=>a-b);return [(v[v.length*.1|0]+.05)/(D0+.05),(L0+.05)/(v[v.length*.9|0]+.05)]})}
const cut0=c=>c?0:14;
/* black or white marks, and how strongly the photo's edge must be shaded (or lifted) for all of them to stand out clearly */
function shade(z){const D0=lum(23,17,15)+.05,L0=lum(237,238,233)+.05,grey=l=>255*((l=Math.max(0,l))<=.0031308?l*12.92:1.055*l**(1/2.4)-.055),
  lo=grey(Math.min(...z.map(v=>v[0]))*D0-.05),hi=grey(L0/Math.max(.01,Math.min(...z.map(v=>v[1])))-.05),need=(g,to,ok)=>{let a=0;while(a<.8){const m=g+(to-g)*a;if(ok(lum(m,m,m)+.05))break;a+=.05}return +a.toFixed(2)},
  dk=need(lo,236,l=>l/D0>=5.5),lt=need(hi,18,l=>1.05/l>=5.5);
 return dk<=.2&&dk<=lt?['dk',dk]:['lt',lt]}
function ink(){const q=D('quickd').querySelector('.qg'),i=q&&q.querySelector('.main img:not(.old,.old *)');if(!i)return;
 if(!i.complete||!i.naturalWidth){i.addEventListener('load',ink,{once:true});return}
 const d=D('quickd'),els=[...q.querySelectorAll('.nv .ar,.nv .dots')],over=phone()&&innerHeight>500,z=tones(i,over?[...els,d.querySelector('.shut')]:els);if(!z)return;
 if(over){const [k,v]=shade([z.pop()]);d.dataset.x=k;d.style.setProperty('--vx',v)}else{delete d.dataset.x;d.style.setProperty('--vx',0)}
 const [k,v]=shade(z);d.dataset.ink=k;d.style.setProperty('--vn',v);if(d.classList.contains('now')){d.offsetWidth;getComputedStyle(els[0]).color;requestAnimationFrame(()=>requestAnimationFrame(()=>d.classList.remove('now')))}}
/* phone rails and the product gallery */
function rails(){if(!phone())return;
 for(const e of app.querySelectorAll('.rail')){const l=e.nextElementSibling.firstElementChild,w=e.scrollWidth;if(!w)continue;l.style.width=e.clientWidth/w*100+'%';l.style.transform=`translateX(${e.scrollLeft/e.clientWidth*100}%)`}
 const u=app.querySelector('.gal ul');if(!u)return;const n=Math.min(u.children.length-1,Math.round(u.scrollLeft/u.clientWidth)),g=u.nextElementSibling,i=u.children[n].querySelector('img:not(.old,.old *)');
 [...g.children].forEach((e,j)=>e.toggleAttribute('data-now',j===n));
 if(!i||Math.abs(u.scrollLeft-n*u.clientWidth)>2)return;if(!i.complete||!i.naturalWidth){i.addEventListener('load',rails,{once:true});return}
 const z=g.dataset.key===i.src?null:tones(i,[g],1);if(z){g.dataset.key=i.src;g.dataset.ink=z[0][0]>=z[0][1]?'dk':'lt';g.dataset.veil=+(Math.max(...z[0])<3)}}
let rq=0;const railq=()=>{if(!rq)rq=requestAnimationFrame(()=>{rq=0;rails()})};
document.addEventListener('scroll',e=>{if(e.target.matches&&e.target.matches('.rail,.gal ul'))railq()},{capture:true,passive:true});addEventListener('resize',railq);
/* phone buy bar: appears once the main buttons have scrolled away */
const buybar=()=>{const a=app.querySelector('.buy .act'),f=app.querySelector('.ft'),h=document.documentElement;h.toggleAttribute('data-bar',!!a&&phone()&&a.getBoundingClientRect().bottom<64&&f.getBoundingClientRect().top>innerHeight)};
addEventListener('scroll',buybar,{passive:true});addEventListener('resize',buybar);
addEventListener('resize',()=>{if(S.menu&&!phone()){S.menu=false;draw()}ink()});
/* a change to the cart in one tab shows in the others */
const sync=()=>{S.cart=store.get();draw()};addEventListener('storage',sync);addEventListener('pageshow',e=>{if(e.persisted)sync()});
const fit=()=>{const b=app.querySelector('.buy');if(b)b.style.setProperty('--bh',b.offsetHeight+'px')};
addEventListener('resize',fit);document.addEventListener('toggle',fit,true);
const show=k=>{const d=D(k);d.className=S.lang+(k==='quickd'&&P[S.qv]&&P[S.qv].k==='o'?' ol':'');d.replaceChildren(make(DLG[k]()));if(!d.open){d.dataset.key=byKey?1:'';d.showModal()}if(k==='quickd'){d.classList.add('now');ink()}};
for(const d of document.querySelectorAll('dialog'))d.addEventListener('close',()=>{if(!d.dataset.key&&document.activeElement)document.activeElement.blur()});
let byKey=false;addEventListener('keydown',()=>byKey=true,true);addEventListener('pointerdown',()=>byKey=false,true);
const closeAll=()=>document.querySelectorAll('dialog[open]').forEach(d=>d.close());
const put=(id,q)=>{S.cart[id]=Math.min(99,(S.cart[id]||0)+q);if(S.cart[id]<1)delete S.cart[id];store.set(S.cart)};
const wrapi=(i,n)=>(i+n)%n;
/* opening photo across the whole window on wide screens; the usual photo elsewhere */
const wideTop=n=>`<picture><source media="(min-width:901px) and (min-aspect-ratio:13/10)" srcset="${IMG[n]}">`;
const calm=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
/* motion: below the first screen, each photo uncovers and each text rises once, as it comes into view */
let seen=null;
const PHOTO='.ings .lay,.feat img,.tiles:not(.rail) img,.hist>img,.how>img,.ng1>img,.ng2 .rm,.gkt>img,.split>img,.duo img,.ofarm>img,.opress>img,.ovis>img,.makes img,.pwi>img,.ctwo img',TEXT='.pw .tx,.ctwo li>:not(img),.say>*,.panel,.ings>h2,.feat .tx,.hist .in,.how .tx,.ng1 .tx,.gkt .tx,.proc h2,.steps li,.hcols li,.tiles:not(.rail) p,.ofarm .tx,.opress .tx,.ovis .in,.why,.makes h2,.rel h2,.grid:not(.rail) .card,.pline,.call .in';
/* the big photos start slightly closer and ease back to full view; the clip keeps the photo inside its own frame meanwhile */
const BIG='.hist>img,.how>img,.ng2 .rm,.opress>img,.ovis>img',back=(z,o)=>[0,.25,.5,.75,1].map(t=>{const s=1+z*(1-t);return{offset:t,transform:`scale(${s})`,clipPath:`inset(${50*(1-1/s)}%)`,...(o?{opacity:Math.min(1,t*2)}:{})}});
function motion(first){
 if(seen)seen.disconnect();if(calm()||!('IntersectionObserver' in window))return;
 const m=D('main'),hold=new Map(),ease='cubic-bezier(.2,.65,.2,1)';const top=m.querySelector('.split img'),big=m.querySelector('.pdp')?[]:[...m.querySelectorAll(BIG)];if(top&&top.getBoundingClientRect().bottom>0){const a=top.animate(back(.07),{duration:2800,easing:'cubic-bezier(.2,.6,.2,1)',fill:'both'});a.onfinish=()=>a.cancel();if(!top.complete){a.pause();top.addEventListener('load',()=>a.play(),{once:true})}}
 for(const [q,photo] of[[PHOTO,1],[TEXT,0]])for(const e of m.querySelectorAll(q)){const b=e.getBoundingClientRect();if(b.top<innerHeight*.96||!b.width)continue;
  const n=photo?0:Math.min(3,[...e.parentNode.children].filter(c=>c.matches(q)&&Math.abs(c.getBoundingClientRect().top-b.top)<8).indexOf(e));
  const far=big.includes(e),a=e.animate(far?back(.06,1):photo?[{opacity:0,clipPath:'inset(9% 0 0 0)'},{opacity:1,clipPath:'inset(0 0 0 0)'}]:[{opacity:0,transform:'translateY(18px)'},{opacity:1,transform:'none'}],{duration:far?2600:photo?1100:900,delay:Math.max(0,n)*90,easing:ease,fill:'both'});a.pause();a.onfinish=()=>a.cancel();hold.set(e,a)}
 seen=new IntersectionObserver(l=>{for(const i of l)if(i.isIntersecting||i.boundingClientRect.top<0){const a=hold.get(i.target);if(a){hold.delete(i.target);i.boundingClientRect.bottom<0?a.cancel():a.play()}seen.unobserve(i.target)}},{rootMargin:'0px 0px -7% 0px'});
 for(const e of hold.keys())seen.observe(e);
 onbeforeprint=()=>hold.forEach(a=>a.cancel())}
const grid=()=>{const g=app.querySelector('.grid');if(g&&!calm())g.animate([{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'none'}],{duration:480,easing:'cubic-bezier(.2,.65,.2,1)'})};
const A={
 add(id){put(id,1);closeAll();draw();show('cartd')},addq(id){put(id,S.qty);S.qty=1;draw();show('cartd')},qadd(id){put(id,S.qvQty);closeAll();draw();show('cartd')},
 buy(id){put(id,S.qty);S.qty=1;go(link('checkout'))},
 size(n){S.size=+n;draw()},gsize(n){S.gs=+n;draw()},osize(n){S.os=+n;draw()},upadd(){put('o1',1);draw()},kind(k){S.kind=k;draw()},filter(k){S.filter=k;draw();grid();const b=app.querySelector('.bar [aria-pressed=true]'),g=b.parentNode;g.scrollTo({left:b.offsetLeft-g.clientWidth/2+b.offsetWidth/2,behavior:calm()?'auto':'smooth'})},
 goto(id){S.arg=id;history.replaceState(null,'',link('product',id));here=location.hash;prev='product'+id;spot[here]=scrollY;draw();const u=app.querySelector('.gal ul');if(u&&phone())u.scrollTo({left:0,behavior:calm()?'auto':'smooth'});document.title=title()},
 qty(d){S.qty=Math.max(1,Math.min(99,S.qty+ +d));draw()},qqty(d){S.qvQty=Math.max(1,Math.min(99,S.qvQty+ +d));draw()},
 line(id,d){if((S.cart[id]||0)+ +d<1)return A.drop(id);put(id,+d);draw()},drop(id){const end=()=>{l.forEach(e=>e.remove());delete S.cart[id];store.set(S.cart);draw();if(S.page==='cart'&&!lines().length)scrollTo({top:0,behavior:'instant'});if(byKey){const m=document.querySelector('dialog[open]')||D('main'),n=m.querySelector('[data-on^=drop],.empty a');if(n)n.focus()}},l=[...document.querySelectorAll(`[data-on="drop:${id}"]`)].map(b=>b.closest('li')).filter(e=>e.offsetHeight);if(calm()||!l.length)return end();Promise.all(l.map(e=>{e.style.overflow='hidden';return e.animate([{opacity:1,height:e.offsetHeight+'px'},{opacity:0,height:e.offsetHeight+'px',offset:.45},{opacity:0,height:0,paddingTop:0,paddingBottom:0}],{duration:420,easing:'ease',fill:'forwards'}).finished})).then(end,end)},
 qshot(d){S.qvShot=wrapi(S.qvShot+ +d,gal(P[S.qv]).length);draw()},qpick(i){S.qvShot=+i;draw()},
 quick(id){for(const [f] of gal(P[id]))if(IMG[f])new Image().src=IMG[f];S.qv=id;S.qvShot=0;S.qvQty=1;show('quickd')},cert(){show('certd')},ocert(){show('ocertd')},login(){S.menu=false;draw();show('logind')},openCart(){show('cartd')},menu(){S.menu=!S.menu;draw()},close(){closeAll()},
 toPick(){const go=()=>{const m=D('pick');if(!m)return;m.scrollIntoView({behavior:calm()?'auto':'smooth'});m.querySelector('h2').tabIndex=-1;m.querySelector('h2').focus({preventScroll:true})};app.querySelector('[lit]')?setTimeout(go,150):go()},
 skip(){const m=D('main');m.tabIndex=-1;m.focus()}};
/* back and forward return to the same spot; a new link starts at the top */
if('scrollRestoration' in history)history.scrollRestoration='manual';let spot={},again=false;
try{spot=JSON.parse(sessionStorage.getItem('yael-spot'))||{};again=/reload|back_forward/.test(performance.getEntriesByType('navigation')[0].type)}catch{}
addEventListener('pagehide',()=>{try{sessionStorage.setItem('yael-spot',JSON.stringify(spot))}catch{}});
let here='',linked=false;
function go(h){if(S.menu){S.menu=false;draw()}if(link(S.page,S.arg)===h){if(location.hash!==h){history.replaceState(null,'',h);here=location.hash}scrollTo({top:0,behavior:calm()?'auto':'smooth'})}else{linked=true;location.hash=h}}
const bar=()=>{if(S.page!=='home')return;const on=scrollY>innerHeight*.82;if(on!==S.stuck){S.stuck=S.drop=on;draw()}};
addEventListener('scroll',()=>{if(here===location.hash)spot[here]=scrollY;bar()},{passive:true});
/* a popup holds the page still without hiding its scrollbar, so nothing shifts sideways */
for(const ev of ['wheel','touchmove'])document.addEventListener(ev,e=>{const d=e.target.closest&&e.target.closest('dialog[open]');if(!d||e.ctrlKey||e.touches&&e.touches.length>1)return;for(let n=e.target;n;n=n.parentElement){if(n.scrollHeight>n.clientHeight+1&&/auto|scroll/.test(getComputedStyle(n).overflowY)||n.scrollWidth>n.clientWidth+1&&/auto|scroll/.test(getComputedStyle(n).overflowX))return;if(n===d)break}e.preventDefault()},{passive:false});
/* plus and minus: the text opens and closes with the sign */
document.addEventListener('click',e=>{const m=e.target.closest('.acc summary');if(!m||calm())return;e.preventDefault();const d=m.parentNode,b=m.nextElementSibling,shut=d.open&&!d.classList.contains('shutting'),h0=d.open?b.offsetHeight:0;
 b.getAnimations().forEach(a=>a.cancel());d.open=true;d.classList.toggle('shutting',shut);const h1=shut?0:b.offsetHeight;b.style.overflow='hidden';
 const a=b.animate([{height:h0+'px',opacity:shut?1:Math.min(1,h0/Math.max(h1,1)),paddingBottom:h0?null:0},{height:h1+'px',opacity:shut?0:1,paddingBottom:shut?0:null}].map(k=>{if(k.paddingBottom===null)delete k.paddingBottom;return k}),{duration:shut?380:460,easing:'cubic-bezier(.3,.7,.1,1)'});
 a.onfinish=()=>{b.style.overflow='';if(shut){d.open=false;d.classList.remove('shutting')}}});
/* Press colour. A finger has no hover, so whatever it presses takes its mouse-over look at once and fades back on release. A quick tap still shows it, a swipe that starts on a button does not. A mouse only needs it on the opening button. */
{let b=null,t0=0,end=0,out=0,wait=0,kind='';const HOLD=140,TAP=280,
 at=e=>{const q=e.target.closest&&e.target.closest(kind==='mouse'||!kind?'.hero .lnk':'a,button,summary');return q&&!q.disabled?q:null},
 clear=q=>document.querySelectorAll('[lit]').forEach(x=>x!==q&&x.removeAttribute('lit')),
 on=q=>{clearTimeout(out);clear(q);b=q;t0=performance.now();q.setAttribute('lit','')},
 off=min=>{clearTimeout(wait);if(!b)return;b=null;end=performance.now();out=setTimeout(clear,Math.max(0,min-(end-t0)))};
 document.addEventListener('pointerdown',e=>{kind=e.pointerType;const q=at(e);if(!q||e.button)return;clearTimeout(wait);kind==='mouse'?on(q):wait=setTimeout(()=>on(q),70)},true);
 addEventListener('pointerup',()=>off(TAP),true);addEventListener('pointercancel',()=>off(0),true);addEventListener('blur',()=>off(0));addEventListener('pageshow',()=>{b=null;clear()});
 addEventListener('keydown',()=>kind='',true);
 document.addEventListener('click',e=>{if(!e.isTrusted)return;const q=at(e);if(!q)return;if(!q.hasAttribute('lit')&&performance.now()-end>150||kind!=='mouse'&&kind&&!q.hasAttribute('lit')){on(q);off(TAP)}
  /* what makes the pressed thing itself disappear waits a moment, or it would be gone before the colour is seen */
  const left=HOLD-(performance.now()-t0);if(kind!=='mouse'&&left>0&&q.matches('a[href^="#/"],[data-on^="buy:"],[data-on^="upadd"],[data-on^="drop:"]')){e.preventDefault();e.stopImmediatePropagation();setTimeout(()=>q.isConnected&&q.click(),left)}},true)}
document.addEventListener('click',e=>{
 if(e.target.nodeName==='DIALOG'){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close();return}
 const b=e.target.closest('[data-on]');if(b){const [f,...a]=b.dataset.on.split(':');A[f](...a);return}
 const l=e.target.closest('a[href^="#/"]');if(l){e.preventDefault();closeAll();go(l.getAttribute('href'))}});
document.addEventListener('change',e=>{if(e.target.dataset.sel==='sort'){S.sort=e.target.value;draw();grid()}else if(e.target.name==='ship'){S.ship=e.target.value;draw()}});
document.addEventListener('input',e=>{if('note' in e.target.dataset)S.note=e.target.value;const er=D(e.target.id+'-e');if(er&&er.textContent&&e.target.checkValidity()){er.textContent='';e.target.removeAttribute('aria-invalid')}});
/* Swiping. A swipe only counts when it is clearly sideways and goes about a third of the way, or is a quick flick of real length. */
const swiped=(dx,dy,ms,w)=>{const a=Math.abs(dx);return a>Math.abs(dy)*1.4&&(a>w*.3||a>56&&a/ms>.4)};
{let x0=null,y0=0,t0=0,sw=false,finger=false;const d=D('quickd'),m=e=>e.target.closest('.main');d.addEventListener('dragstart',e=>e.preventDefault());
 d.addEventListener('pointerdown',e=>{sw=false;finger=e.pointerType==='touch';x0=m(e)&&e.isPrimary?e.clientX:null;y0=e.clientY;t0=e.timeStamp});d.addEventListener('pointercancel',()=>x0=null);
 d.addEventListener('pointerup',e=>{if(x0===null)return;const b=m(e)||d.querySelector('.main'),dx=e.clientX-x0;if(Math.abs(dx)>8)sw=true;if(swiped(dx,e.clientY-y0,e.timeStamp-t0,b.clientWidth))A.qshot(dx<0?1:-1);x0=null});
 d.addEventListener('click',e=>{const b=m(e);if(!b||sw||finger){sw=false;return}const q=b.getBoundingClientRect();A.qshot(e.clientX<q.left+q.width/2?-1:1)})}
/* The photo rows on phones follow the finger, then settle on one photo. One swipe is never more than one photo. */
{let g=null,run=0;const stops=u=>{const f=u.children[0].offsetLeft,m=u.scrollWidth-u.clientWidth,o=[];for(const c of u.children){const v=Math.min(c.offsetLeft-f,m);if(!o.length||v>o[o.length-1]+1)o.push(v)}return o};
 const near=(o,x)=>o.reduce((b,v,i)=>Math.abs(v-x)<Math.abs(o[b]-x)?i:b,0);
 const settle=(u,to)=>{const from=u.scrollLeft,t=performance.now(),ms=calm()?1:Math.min(520,300+Math.abs(to-from)*.6),me=++run;u.style.scrollSnapType='none';const f=n=>{if(me!==run)return;const k=Math.min(1,(n-t)/ms);u.scrollLeft=from+(to-from)*(1-(1-k)**3);if(k<1)requestAnimationFrame(f);else u.style.scrollSnapType=''};requestAnimationFrame(f)};
 const end=(e,ok)=>{if(!g||e.pointerId!==g.id)return;const {u,o,at,x,y,t,on}=g,dx=e.clientX-x,step=o.length>1?o[1]-o[0]:1;g=null;if(!on)return;let to=at;if(ok&&swiped(dx,e.clientY-y,e.timeStamp-t,step))to=at-Math.sign(dx);settle(u,o[Math.max(0,Math.min(o.length-1,to))])};
 app.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'||!e.isPrimary||!phone())return;const u=e.target.closest('.rail,.gal ul');if(!u)return;const o=stops(u);g={u,o,id:e.pointerId,x:e.clientX,y:e.clientY,t:e.timeStamp,from:u.scrollLeft,at:near(o,u.scrollLeft),on:false}});
 app.addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const dx=e.clientX-g.x,dy=e.clientY-g.y;if(!g.on){if(Math.abs(dx)<10||Math.abs(dx)<Math.abs(dy)*1.2)return;g.on=true;g.t=Math.max(g.t,e.timeStamp-60);run++;g.from=g.u.scrollLeft+dx;g.u.style.scrollSnapType='none'}const {o,at}=g;g.u.scrollLeft=Math.max(o[Math.max(0,at-1)],Math.min(o[Math.min(o.length-1,at+1)],g.from-dx))});
 app.addEventListener('pointerup',e=>{const on=g&&g.on;end(e,true);if(on){const no=c=>{c.preventDefault();c.stopPropagation()};addEventListener('click',no,{capture:true,once:true});setTimeout(()=>removeEventListener('click',no,true),60)}});app.addEventListener('pointercancel',e=>end(e,false))}
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&S.menu){S.menu=false;draw();return}if(/^Arrow(Left|Right)$/.test(e.key)&&!/INPUT|TEXTAREA|SELECT/.test(e.target.nodeName)){const d=e.key==='ArrowLeft'?-1:1;if(D('quickd').open)A.qshot(d)}});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,x=t();let bad=null;
 for(const i of f.querySelectorAll('input,textarea')){const er=D(i.id+'-e');if(!er)continue;const ok=i.checkValidity()&&(!i.required||i.value.trim());er.textContent=ok?'':i.type==='email'&&i.value?x.needmail:x.need;if(!ok)i.setAttribute('aria-invalid','true');else i.removeAttribute('aria-invalid');if(!ok&&!bad)bad=i}
 if(bad){bad.focus({preventScroll:true});bad.closest('.fld').scrollIntoView({block:'center',behavior:calm()?'auto':'smooth'});return}
 if(f.dataset.form==='ask'){const v=i=>D(i).value.trim();f.querySelector('[role=status]').textContent=x.sent;location.href='mailto:yaelgongjindan@gmail.com?subject='+encodeURIComponent(x.subj)+'&body='+encodeURIComponent(v('ms')+'\n\n'+v('fn')+'\n'+v('em'));return}
 S.last=lines();S.cart={};S.note='';S.ship='g';store.set(S.cart);go(link('thanks'))});
const title=()=>{const x=t(),{page,arg}=S;return(page==='home'?'':(page==='product'?full(P[arg]):page==='policy'?x.pol[arg][0]:({shop:x.shopT,gongjindan:x.nav.gongjindan,gyeongokgo:x.nav.gyeongokgo,cordyceps:x.nav.cordyceps,herb:x.nav.herb,olive:x.nav.olive,about:x.nav.about,contact:x.nav.contact,cart:x.cartT,checkout:x.coT,thanks:x.thT})[page])+' | ')+(S.lang==='en'?'Yael Gongjindan':'야엘공진단')};
let prev='',started=false;
function read(){
 let h=location.hash.slice(1);try{h=decodeURIComponent(h)}catch{}const old={en:'/en',ko:'/ko','en-product':'/en/product/a30','ko-product':'/ko/product/a30'};h=has(old,h)?old[h]:h||'/ko';
 if(!ENGLISH&&/^\/en(\/|$)/.test(h)){location.replace('#'+h.replace('/en','/ko'));return}
 let [,lang,page='home',arg='']=h.split('/');if(!has(T,lang))lang='ko';if(!has(PAGES,page))page='home';
 if(page==='product'){if(!has(P,arg))arg='a30'}else if(page==='policy'){if(!has(T.en.legal,arg))arg='shipping'}else arg='';
 const key=page+arg,same=key===prev,y=scrollY,back=!linked&&(started||again)?spot[location.hash]||0:0;linked=false;here=location.hash;S.stuck=page==='home'&&(same?y:back)>innerHeight*.82;if(!same)S.qty=1
 Object.assign(S,{lang,page,arg,menu:false,drop:false});prev=key;draw(true);document.title=title();
 scrollTo(0,same?y:back);if(!same)motion(!started);if(started&&!same){const h=app.querySelector('h1');h.tabIndex=-1;h.focus({preventScroll:true})}started=true}
/* one page melts straight into the next, with no blank moment in between; the old page stays until the new page's first photos are in, for a third of a second at most */
let swiping=false;addEventListener('popstate',e=>{swiping=!!e.hasUAVisualTransition});
function turnTo(){const plain=swiping||calm()||!document.startViewTransition||document.querySelector('.bye');swiping=false;if(plain)return read();
 document.startViewTransition(()=>{read();const top=[...app.querySelectorAll('img')].filter(i=>wide(i)&&near(i));return Promise.race([Promise.all(top.map(i=>{i.decoding='sync';return i.decode().catch(()=>{})})),new Promise(r=>setTimeout(r,330))])}).ready.catch(()=>{})}
addEventListener('hashchange',()=>{closeAll();turnTo()});read();
/* iPhone Safari shows :active styles only when the page listens for touches */
document.addEventListener('touchstart',()=>{},{passive:true});
/* the site's own lettering covers every word on it; the full set is fetched only when someone starts typing */
const typing=e=>{if(!e.target.matches('input:not([type=radio],[type=checkbox]),textarea'))return;document.removeEventListener('focusin',typing);const l=document.createElement('link');l.rel='stylesheet';l.href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+KR:wght@400;500&family=Noto+Serif+KR:wght@300;400&family=Noto+Serif+TC:wght@300&family=Libre+Caslon+Display&display=swap";document.head.append(l)};document.addEventListener('focusin',typing);
