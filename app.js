{
const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>`&#${c.charCodeAt()};`);
// chemical subscripts: RuO2, Li2CO3, (OH)2, CoxB, C3N4 ...
const chem=s=>esc(s).replace(/NCM\d+|O3-Type|&#\d+;|((?:[A-Z][a-z]?|\)))(\d+(?:[./]\d+)*)(?![\d,-]*-[A-Z][a-z]{3})/g,(m,a,b)=>a?`${a}<sub>${b}</sub>`:m).replace(/\b(Co|Mo|Rh|Fe|Ir|Zr|Mn|Cu|MoO|IrO|ZrNiN|MoOx@)([xy])(?=[A-Z/(,\s@]|Ni|P\b)/g,'$1<sub>$2</sub>').replace(/((?:OH|Cl|HCOO))−/g,'$1<sup>−</sup>').replace('LiPF6-','LiPF<sub>6</sub>-').replace('Niy/','Ni<sub>y</sub>/').replace(')y/NPC',')<sub>y</sub>/NPC').replace('MoS(2−x)Sex','MoS<sub>2−x</sub>Se<sub>x</sub>').replace(/P<sub>3<\/sub>-x-yOxNy/,'P<sub>3-x-y</sub>O<sub>x</sub>N<sub>y</sub>').replace(/InSe∼2/,'InSe<sub>∼2</sub>');
const img=(n,a='',x='')=>`<img src="img/${n}.webp" alt="${esc(a)}" ${x}>`;
const NAV=[['pi','PI'],['members','Members'],['research','Research'],['projects','Projects'],['publications','Publications'],['facilities','Facilities'],['news','News'],['contact','Contact']];
const TOP={E:['Electrocatalysts','#0b5cad'],B:['Battery materials','#12b1a6'],R:['Re/Upcycling','#e28743']};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const D=$('#reader');
$('#nav').innerHTML=NAV.map(([h,n])=>`<a href="#${h}">${n}</a>`).join('');
$('#menu').onclick=()=>{$('#menu').ariaExpanded=$('#nav').classList.toggle('open')};

/* Members Only: links come from MEMBER_LINKS in content.js; access is controlled by Google sharing */
if(typeof MEMBER_LINKS!='undefined'&&$('#mo')){const M=$('#mo'),b=$('#mo-open');
$('#nav').insertAdjacentHTML('beforeend',`<button class="mo" aria-haspopup="dialog">${b.innerHTML}Members Only</button>`);
$('#mo-list').innerHTML=MEMBER_LINKS.map(([n,u])=>`<a class="btn" href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(n)}</a>`).join('');
$$('.mo').forEach(x=>x.onclick=()=>{$('#nav').classList.remove('open');$('#menu').ariaExpanded=false;M.showModal()});
$('#mo-shut').onclick=()=>M.close();
M.addEventListener('click',e=>{if(e.target!=M)return;const r=M.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)M.close()});
M.addEventListener('keydown',e=>e.stopPropagation())}

/* storage ring: electrons circulate, photons run down the chosen beamline */
let cur=0,moving=!calm,auto=!calm;
{const sc=$('#scene'),c=$('#beam'),g=c.getContext('2d'),R=RING.ring,N=R.length;let w=0,h=0,t0=0,ph=0;
RESEARCH.forEach((r,i)=>{const p=RING.st[r.id].pad;const b=document.createElement('button');b.className='st';b.style.cssText=`left:${p[0]*100}%;top:${p[1]*100}%`;b.dataset.i=i;b.innerHTML=`<b>${r.n}</b>`;b.ariaLabel=r.n;sc.append(b)});
$('#chips').innerHTML=RESEARCH.map((r,i)=>`<button data-i="${i}">${r.n}</button>`).join('');
const size=()=>{const d=Math.min(devicePixelRatio||1,2);w=c.clientWidth;h=c.clientHeight;c.width=w*d;c.height=h*d;g.setTransform(d,0,0,d,0,0);draw()};
const at=u=>{u=((u%1)+1)%1*N;const i=u|0,f=u-i,a=R[i%N],b=R[(i+1)%N];return[(a[0]+(b[0]-a[0])*f)*w,(a[1]+(b[1]-a[1])*f)*h]};
const dot=(x,y,r,a)=>{const q=g.createRadialGradient(x,y,0,x,y,r);q.addColorStop(0,`rgba(255,255,255,${a})`);q.addColorStop(.3,`rgba(90,250,232,${a*.85})`);q.addColorStop(1,'rgba(18,177,166,0)');g.fillStyle=q;g.beginPath();g.arc(x,y,r,0,7);g.fill()};
const draw=()=>{if(!w)return;g.clearRect(0,0,w,h);for(let b=0;b<4;b++)for(let k=16;k>=0;k--){const[x,y]=at(-(ph*.11+b/4)+k*.0042);dot(x,y,w*(.013-.0005*k),1-k/17)}
const s=RING.st[RESEARCH[cur].id],[x0,y0]=s.src,[x1,y1]=s.end;g.lineCap='round';for(const[lw,al]of[[w*.013,.16],[w*.006,.4],[w*.0022,1]]){g.strokeStyle=al==1?'#fff':`rgba(24,214,200,${al})`;g.lineWidth=lw;g.beginPath();g.moveTo(x0*w,y0*h);g.lineTo(x1*w,y1*h);g.stroke()}
for(let k=0;k<3;k++){const u=(ph*.8+k/3)%1;dot((x0+(x1-x0)*u)*w,(y0+(y1-y0)*u)*h,w*.014,1)}};
const loop=t=>{const dt=Math.min(.05,(t-t0)/1e3);t0=t;if(moving&&!document.hidden&&!D.open&&scrollY<innerHeight){ph+=dt;draw()}requestAnimationFrame(loop)};
new ResizeObserver(size).observe(c);requestAnimationFrame(loop);
const pick=(i,user)=>{cur=i;if(user)auto=false;const r=RESEARCH[i];$$('#hero [data-i]').forEach(b=>b.ariaPressed=b.dataset.i==i);
$('#screen').innerHTML=`<video src="media/${r.id}.mp4" poster="media/${r.id}.webp" muted loop playsinline ${moving?'autoplay':''} aria-label="${esc(r.n)} animation"></video><button id="hold">${moving?'Pause':'Play'}</button>`;
$('#say').innerHTML=`<h2>${r.n}</h2><p>${chem(r.s)}</p><a href="#research-${r.id}">Read more</a>`;draw();if(user&&innerWidth<1000)$(`#chips [data-i="${i}"]`).scrollIntoView({block:'nearest',inline:'center'})};
$('#hero').onclick=e=>{const b=e.target.closest('[data-i]');if(b)return pick(+b.dataset.i,1);if(e.target.id=='hold'){moving=!moving;auto=false;const v=$('#screen video');moving?v.play().catch(()=>{}):v.pause();e.target.textContent=moving?'Pause':'Play'}};
pick(0);setInterval(()=>{if(auto&&moving&&!document.hidden&&!D.open&&scrollY<innerHeight*.6&&!$('#view').matches(':hover'))pick((cur+1)%RESEARCH.length)},8000)}

/* notices */
const local=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const LIVE=NOTICES.filter(n=>!n.until||n.until>=local());
$('#call ul').innerHTML=LIVE.map(n=>`<li><i>${esc(n.tag)}</i><b>${esc(n.t)}</b><span>${esc(n.d)}</span></li>`).join('');$('#call').hidden=!LIVE.length;
const copyBtn=`<button class="btn" data-copy="${PI.mail}">메일 주소 복사</button>`;
{let seen='';try{seen=localStorage.getItem('aecm-notice')}catch{}const W=$('#popw');
if(POPUP.on&&LIVE.length&&seen!=local()&&/^#?(home)?$/.test(location.hash)){$('#pop').innerHTML=`<button class="x">닫기</button><h2>${esc(POPUP.title)}</h2><p>${esc(POPUP.body)}</p><ul>${LIVE.map(n=>`<li><b>${esc(n.t)}</b> <span>${esc(n.d)}</span></li>`).join('')}</ul><div class="row"><a class="btn main" href="#join">모집 안내</a>${copyBtn}</div><label><input type="checkbox" id="pop-day">오늘 하루 보지 않기</label>`;W.hidden=false}
const shut=()=>{if($('#pop-day')?.checked)try{localStorage.setItem('aecm-notice',local())}catch{}W.hidden=true};
W.onclick=e=>{if(e.target.closest('.x,a'))shut()};W.onchange=()=>setTimeout(shut,250);addEventListener('keydown',e=>{if(e.key=='Escape'&&!D.open)shut()})}
document.addEventListener('click',e=>{const c=e.target.closest('[data-copy]');if(!c)return;const o=c.textContent;Promise.resolve(navigator.clipboard?.writeText(c.dataset.copy)).then(()=>c.textContent='복사했습니다',()=>c.textContent=c.dataset.copy).then(()=>setTimeout(()=>c.textContent=o,2200))});

/* news */
$('#nw').innerHTML=NEWS.slice(0,15).map((n,i)=>`<a href="#news-${n[0]}"><figure>${img(n[4],'',i>3?'loading="lazy"':'')}</figure><small>${n[1]}</small><h3>${chem(n[3])}</h3></a>`).join('');

/* projects */
const mon=s=>{const[y,m]=s.split('-').map(Number);return y*12+m-1},G0=mon('2024-07'),GN=78;
const gRow=p=>{const a=mon(p[1])-G0,b=mon(p[2])+1-G0,now=(()=>{const d=new Date;return d.getFullYear()*12+d.getMonth()+d.getDate()/31-G0})();return `<div class="r"><div><h3>${esc(p[0])}</h3><p>${p[1].replace('-','.')} – ${p[2].replace('-','.')}, ${esc(p[3])}</p></div><div class="b ${p[7]?'me':''}"><i style="left:${a/GN*100}%;width:${(b-a)/GN*100}%" ></i>${now>0&&now<GN?`<u style="left:${now/GN*100}%"></u>`:''}</div></div>`};
const gantt=()=>`<div class="ax"><p></p><div>${[[6,'2025'],[18,'2026'],[30,'2027'],[42,'2028'],[54,'2029'],[66,'2030']].map(([m,t])=>`<span style="left:${m/GN*100}%">${t}</span>`).join('')}</div></div>${PROJECTS.map(gRow).join('')}`;
$('#gt').innerHTML=gantt();
$('#gt').insertAdjacentHTML('afterend','<p class="src"><i class="dot" style="background:var(--blue)"></i>중앙대 책임 장해성 &nbsp; <i class="dot" style="background:#9fb4c6"></i>참여 &nbsp; <i class="dot" style="background:var(--org);width:3px;height:14px;vertical-align:-2px"></i>오늘. </p>');

$('#fc').innerHTML=`Prof. ${PI.name}<br><a href="mailto:${PI.mail}">${PI.mail}</a><br>${PI.tel}`;$('#fa').innerHTML=ADDR.map(esc).join('<br>');

/* papers */
const slug=s=>s.toLowerCase().replace(/[^a-z0-9]+/g,'-').slice(0,48).replace(/-$/,'');
const isC=p=>/Haeseong Jang(\*|†\*)/.test(p.a),isF=p=>/^Haeseong Jang|Haeseong Jang\*?†/.test(p.a);
const gs=p=>'https://scholar.google.com/scholar?q='+encodeURIComponent('"'+p.t.slice(0,180)+'"');
const auth=p=>esc(p.a).replace('Haeseong Jang','<b>Haeseong Jang</b>');
const rec=p=>RECENT.find(r=>r.t.test(p.t));
const ext='target="_blank" rel="noopener"';
const pubLi=p=>`<li><b>${p.y}</b><div><h4>${chem(p.t)}</h4><p>${auth(p)}</p><div class="m"><span class="blue">${esc(p.j)}</span><span>${esc(p.v)}</span><span><i class="dot" style="background:${TOP[p.c][1]}"></i>${TOP[p.c][0]}</span>${rec(p)?`<a class="lnk" href="#paper-${slug(p.t)}">View details</a>`:`<a class="lnk" href="${p.d?'https://doi.org/'+p.d:gs(p)}" ${ext}>${p.d?'Open paper':'Find on Scholar'}</a>`}</div></div></li>`;
const mailTo=m=>`<a class="lnk" href="mailto:${m}">${m}</a>`;

const start=([P,EL])=>{
const Y=[...new Set(P.map(p=>p.y))].sort(),cnt=(L,y)=>L.filter(p=>p.y==y).length;
const RP=RECENT.map(r=>({...r,p:P.find(p=>r.t.test(p.t))}));
$('#pp').innerHTML=RP.map(({p,img:m})=>`<a href="#paper-${slug(p.t)}"><figure>${img(m)}</figure><small><b>${esc(p.j)}</b> ${p.y}</small><h3>${chem(p.t)}</h3></a>`).join('');
/* sliding rows: arrows, swipe, and a slow auto step that stops as soon as the visitor takes over */
$$('.step').forEach((s,k)=>{const r=$('#'+s.dataset.for),n=r.children.length,ic=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;let on=!calm,seen=false;
s.innerHTML=`<button data-d="-1" aria-label="Previous">${ic('M15 5l-7 7 7 7')}</button><span></span><button data-d="1" aria-label="Next">${ic('M9 5l7 7-7 7')}</button><button data-hold></button>`;
const w=()=>r.children[1].offsetLeft-r.children[0].offsetLeft,vis=()=>Math.max(1,Math.round(r.clientWidth/w())),at=()=>Math.round(r.scrollLeft/w());
const paint=()=>{const a=at(),v=vis();s.children[1].textContent=v>1?`${a+1}–${Math.min(n,a+v)} / ${n}`:`${a+1} / ${n}`;const h=s.lastElementChild;h.ariaLabel=on?'Pause automatic sliding':'Start automatic sliding';h.innerHTML=ic(on?'M9 6v12M15 6v12':'M8 5l11 7-11 7z')};
const go=(d,all)=>{const a=at(),v=vis(),last=n-v,t=d>0?(a>=last?0:Math.min(last,a+(all?v:1))):(a<=0?last:Math.max(0,a-(all?v:1)));r.scrollTo({left:t*w(),behavior:calm?'auto':'smooth'})};
s.onclick=e=>{const b=e.target.closest('button');if(!b)return;if('hold'in b.dataset)on=!on;else{on=false;go(+b.dataset.d,1)}paint()};
['pointerdown','wheel','focusin'].forEach(t=>r.addEventListener(t,()=>{on=false;paint()},{passive:true}));
r.addEventListener('scroll',paint,{passive:true});new ResizeObserver(paint).observe(r);new IntersectionObserver(e=>seen=e[0].isIntersecting,{threshold:.5}).observe(r);
setTimeout(()=>setInterval(()=>{if(on&&seen&&!document.hidden&&!D.open&&!r.matches(':hover'))go(1)},5000),k*2500);paint()});

/* statistics as battery cells */
const nf=n=>n.toLocaleString('en-US');
const cells=(rows)=>{const m=Math.max(...rows.map(r=>r.n));return `<div class="cells">${rows.map(r=>`<${r.h?`a href="${r.h}"`:'div'} title="${r.y}: ${nf(r.n)}"><b>${nf(r.n)}</b><span class="cap"></span><span class="can">${r.parts.map(([v,c])=>v?`<i style="height:${v/m*100}%;background:${c}"></i>`:'').join('')}</span><span class="y">${r.y}</span></${r.h?'a':'div'}>`).join('')}</div>`};
const hplot=()=>{const T=SCHOLAR.top,h=SCHOLAR.all[1],W=Math.max(320,$('#plot').clientWidth),H=330,n=T.length,cap=200,l=44,b=34,x=i=>l+(i-.5)/n*(W-l-8),y=v=>H-b-Math.min(v,cap)/cap*(H-b-14),bw=Math.max(2,(W-l-8)/n-2);
return `<div class="leg"><span><i style="background:var(--teal)"></i>${h} papers cited at least ${h} times each</span><span><i style="background:#b6c6d4"></i>The next papers</span></div><svg id="hx" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Citations of each paper by rank; the h-index is ${h}">${[0,50,100,150,200].map(v=>`<path d="M${l} ${y(v)}H${W-8}" stroke="#cfdbe5"/><text x="${l-8}" y="${y(v)+5}" text-anchor="end" fill="#465d78">${v}${v==200?'+':''}</text>`).join('')}${T.map((v,i)=>`<rect x="${x(i+1)-bw/2}" y="${y(v)}" width="${bw}" height="${H-b-y(v)}" fill="${i<h?'#12b1a6':'#b6c6d4'}"/>`).join('')}<path d="M${l} ${y(h)}H${x(h)}V${H-b}" fill="none" stroke="#e28743" stroke-width="2.5"/><circle cx="${x(h)}" cy="${y(h)}" r="6" fill="#e28743"/><text x="${x(h)+12}" y="${y(h)-10}" font-weight="700" font-size="16" fill="#0c2748">h = ${h}</text><text x="${W-8}" y="${H-8}" text-anchor="end" fill="#465d78">Papers, most cited first</text></svg>`};
const VIEWS=[()=>`<div class="leg">${Object.values(TOP).map(t=>`<span><i style="background:${t[1]}"></i>${t[0]}</span>`).join('')}</div>`+cells(Y.map(y=>({y,n:cnt(P,y),h:'#publications-'+y,parts:['R','B','E'].map(k=>[P.filter(p=>p.y==y&&p.c==k).length,TOP[k][1]])}))),
()=>`<div class="leg"><span><i style="background:var(--teal)"></i>Citations received each year</span></div>`+cells(Object.entries(SCHOLAR.years).map(([y,n])=>({y,n,parts:[[n,'linear-gradient(#2fd0c4,#0a8a82)']]}))),hplot];
$('.tabs').innerHTML=[[P.length,'All papers'],[nf(SCHOLAR.all[0]),'Citations'],[SCHOLAR.all[1],'h-index']].map((t,i)=>`<button data-k="${i}"><b>${t[0]}</b><span>${t[1]}</span></button>`).join('');
let sk=0;const setStat=k=>{sk=k;$$('.tabs button').forEach((b,i)=>b.ariaPressed=i==k);$('#plot').innerHTML=VIEWS[k]()};$('.tabs').onclick=e=>{const b=e.target.closest('button');if(b)setStat(+b.dataset.k)};setStat(0);
let pw=0;const pr=new ResizeObserver(e=>{const w=e[0].contentRect.width;if(Math.abs(w-pw)>4){pw=w;if(sk==2)setStat(2)}});pr.observe($('#plot'));
$('#stat .src').innerHTML=`Citations and h-index: <a href="${SCHOLAR.url}" ${ext}>Google Scholar</a>, ${SCHOLAR.date}. Papers are counted from this site’s publication list.`;

/* elements */
{const top=Math.max(...EL.map(e=>e.p?.length||0)),sh=n=>{const t=Math.sqrt(n/top);return `color-mix(in oklab,#3f86a8,#7ff5e6 ${Math.round(t*100)}%)`};
$('.pt').innerHTML=EL.map(e=>e.p?`<button data-e="${e.s}" style="grid-area:${e.r}/${e.c};background:${sh(e.p.length)}" aria-label="${e.n}, ${e.p.length} papers">${e.s}</button>`:`<span style="grid-area:${e.r}/${e.c}">${e.s}</span>`).join('')+'<span class="gap"></span>';
const pick=s=>{const e=EL.find(e=>e.s==s);$$('.pt button').forEach(b=>b.ariaPressed=b.dataset.e==s);const L=e.p.map(i=>P[i]),en=e.e[1];$('#ed').innerHTML=`<h3><b>${s}</b>${e.n[0].toUpperCase()+e.n.slice(1)}</h3><dl><dt>${e.e[0]} edge</dt><dd>${en>=1000?(en/1000).toFixed(3)+' keV':en+' eV'}</dd><dt>Paper titles</dt><dd>${L.length}</dd></dl><ul>${L.slice(0,3).map(p=>`<li>${chem(p.t)}</li>`).join('')}</ul><a class="btn" href="#publications-element-${s.toLowerCase()}">${L.length==1?'See the paper':`See all ${L.length} papers`}</a>`};
$('.pt').onclick=e=>{const b=e.target.closest('button');if(b)pick(b.dataset.e)};pick('Ru')}

/* reader pages: [title, html, wide, after] */
const fig=(m,a)=>`<figure class="fig"><button data-zoom="img/${m}.webp" aria-label="Enlarge">${img(m,a)}</button></figure>`;
const barList=(rows,max)=>`<div class="hb">${rows.map(([n,v,c,h])=>`<${h?`a href="${h}"`:'div class="l"'}><span>${esc(n)}</span><div class="t"><i style="width:${v/max*100}%;background:${c||'#0b5cad'}"></i></div><b>${v}</b></${h?'a':'div'}>`).join('')}</div>`;
const related=re=>{const L=P.filter(p=>re.test(p.t));return L.length?`<h3>Related papers</h3><ul class="pub">${L.slice(0,8).map(pubLi).join('')}</ul>`:''};
const mov=r=>`<video class="mov" src="media/${r.id}.mp4" poster="media/${r.id}.webp" muted loop playsinline ${calm?'controls':'autoplay'} aria-label="${esc(r.n)} animation"></video><p class="note">Schematic 3D animation, not to scale</p>`;
const spectrum=()=>{const W=720,H=250,E=x=>{const e=(x-150)/W;const s=1/(1+Math.exp(-(x-160)/7));const k=Math.max(0,x-185);return s*(1+.62*Math.exp(-(((x-178)/13)**2))+.3*Math.exp(-k/170)*Math.sin(k/19-.6)*(x>185?1:0))+.12*Math.exp(-(((x-128)/7)**2))};let d='';for(let x=20;x<=W-10;x+=2)d+=(d?'L':'M')+x+' '+(H-38-E(x)*112).toFixed(1);return `<h3>Reading an absorption spectrum</h3><figure class="fig"><svg viewBox="0 0 ${W} ${H+12}" style="width:100%;font:15px var(--body)" role="img" aria-label="Schematic X-ray absorption spectrum with XANES and EXAFS regions"><rect x="112" y="12" width="118" height="${H-46}" fill="#e2f5f3"/><rect x="230" y="12" width="${W-240}" height="${H-46}" fill="#edf3f7"/><path d="${d}" fill="none" stroke="#0b5cad" stroke-width="3.5" stroke-linejoin="round"/><path d="M20 ${H-34}H${W-10}" stroke="#8fa3b5"/><text x="122" y="33" font-weight="700" fill="#07736c">XANES</text><text x="244" y="33" font-weight="700" fill="#0a2d5c">EXAFS</text><text x="122" y="${H-12}" fill="#465d78">Oxidation state</text><text x="244" y="${H-12}" fill="#465d78">Distance and number of neighbors</text><text x="${W-10}" y="${H+6}" text-anchor="end" fill="#465d78">X-ray energy</text></svg></figure><p class="note">Schematic curve, not measured data</p>`};
const PAGES={
pi:()=>['Principal Investigator',`<div class="pi">${img('pi','Prof. Haeseong Jang')}<div><p class="big" style="margin:0 0 6px">${PI.name}, Ph.D.</p><p>${PI.kr}</p><p class="mut">${PI.role}<br>${PI.dept}<br>${PI.room}<br>${PI.tel}</p>${mailTo(PI.mail)}<div class="row"><a class="btn main" href="${SCHOLAR.url}" ${ext}>Google Scholar</a><a class="btn" href="#publications">Publications</a></div></div></div><h3>Career</h3><ul class="time">${PI.career.map(c=>`<li><b>${c[0]}</b><span>${esc(c[1])}</span></li>`).join('')}</ul><h3>Education</h3><ul class="time">${PI.edu.map(c=>`<li><b>${c[0]}</b><span>${esc(c[1])}</span></li>`).join('')}</ul><h3>Research experience</h3><ul class="time">${PI.exp.map(t=>`<li style="display:block">${chem(t)}</li>`).join('')}</ul>`],
members:()=>['Members',MEMBERS.map(([g,L])=>`<h3>${g}</h3><div class="cards mem">${L.map(m=>`<div>${img(m[0],m[2])}<b>${m[1]} <span class="mut" style="font-weight:400">${m[2]}</span></b><p class="mut">${m[3]}<br>${m[4]}</p><p style="margin:4px 0">${m[5]}</p>${m[6]?mailTo(m[6]):''}</div>`).join('')}</div>`).join(''),1],
research:()=>['Research',RESEARCH.map(r=>`<a class="area" href="#research-${r.id}"><img src="media/${r.id}.webp" alt=""><div><b>${r.n}</b><p class="mut">${chem(r.s)}</p></div></a>`).join('')+`<h3>Electrocatalysts</h3><p class="mut">ORR, OER, HER and CO<sub>2</sub>RR catalysts run through these areas and make up ${P.filter(p=>p.c=='E').length} of the ${P.length} papers.</p><p style="margin-top:12px"><a class="btn" href="#publications-electrocatalysts">Electrocatalyst papers</a></p>`],
projects:()=>['Projects',`<h3>진행 중</h3><ul class="time">${PROJECTS.map(p=>`<li><b>${p[1].replace('-','.')} – ${p[2].replace('-','.')}</b><div><p style="font-weight:650;font-size:17.5px">${esc(p[0])}</p><p class="mut">${esc(p[3])}<br>${esc(p[4])}<br>${esc(p[5])}</p>${p[6]?`<a class="lnk" href="#research-${p[6]}">${RESEARCH.find(r=>r.id==p[6]).n}</a>`:''}</div></li>`).join('')}</ul><h3>종료</h3><ul class="time">${PAST_PROJECTS.map(p=>`<li><b>${p[1]}</b><div><p style="font-weight:650">${esc(p[0])}</p><p class="mut">${esc(p[2])}<br>${esc(p[3])}</p></div></li>`).join('')}</ul>`],
publications:a=>['Publications',`<div class="ctl"><select id="f-topic" aria-label="Topic"><option value="">All topics</option>${Object.keys(TOP).map(k=>`<option value="${k}">${TOP[k][0]}</option>`).join('')}</select><select id="f-role" aria-label="Author role"><option value="">All author roles</option><option value="c">Corresponding</option><option value="f">First/co-first</option></select><select id="f-year" aria-label="Year"><option value="">All years</option>${[...Y].reverse().map(y=>`<option>${y}</option>`).join('')}</select><input id="f-q" type="search" placeholder="Title, author or journal" aria-label="Search publications"></div><p class="mut" id="f-n" aria-live="polite" style="margin:16px 0 2px"></p><p class="mut" style="font-size:14.5px;margin-bottom:10px">† equal contribution, * corresponding author</p><ul class="pub" id="f-l"></ul>`,1,()=>{let el=/^element-/.test(a)&&EL.find(e=>e.s.toLowerCase()==a.slice(8)&&e.p);if(/^\d{4}$/.test(a))$('#f-year').value=a;for(const k in TOP)if(slug(TOP[k][0])==a)$('#f-topic').value=k;
 const f=()=>{const t=$('#f-topic').value,r=$('#f-role').value,y=$('#f-year').value,q=$('#f-q').value.trim().toLowerCase(),S=P.filter((p,i)=>(!el||el.p.includes(i))&&(!t||p.c==t)&&(!y||p.y==y)&&(!r||(r=='c'?isC(p):isF(p)))&&(!q||(p.t+p.a+p.j).toLowerCase().includes(q)));$('#f-n').innerHTML=`${S.length} publication${S.length==1?'':'s'}${el?` with ${el.n} in the title. <a class="lnk" href="#publications">Show all</a>`:''}`;$('#f-l').innerHTML=S.sort((a,b)=>b.y-a.y).map(pubLi).join('')};
 $$('.ctl select').forEach(e=>e.onchange=f);$('#f-q').oninput=f;f()}],
facilities:()=>['Facilities',FACILITIES.map(([g,L])=>`<h3>${g}</h3><div class="cards fac">${L.map(([n,m])=>`<div>${m?img(m,n):'<div class="none">Photo to be added</div>'}<b>${n}</b></div>`).join('')}</div>`).join(''),1],
news:()=>['News',`<div class="cards nws">${NEWS.map(n=>`<a href="#news-${n[0]}">${img(n[4],'','loading="lazy"')}<small>${n[1]}</small><b>${chem(n[2].length>70?n[3]:n[2])}</b></a>`).join('')}</div>`,1],
stats:()=>{const J={};P.forEach(p=>J[p.j]=(J[p.j]||0)+1);const T=Object.entries(J).sort((a,b)=>b[1]-a[1]),t=(a,b)=>`<div class="l"><span>${a}</span><b style="text-align:left">${nf(b[0])}</b><b>${nf(b[1])}</b></div>`;return ['Research stats',`<h3>Google Scholar, ${SCHOLAR.date}</h3><div class="hb"><div class="l mut"><span></span><span>All</span><span style="text-align:right">Since 2021</span></div>${['Citations','h-index','i10-index'].map((n,i)=>t(n,[SCHOLAR.all[i],SCHOLAR.recent[i]])).join('')}</div><h3>Papers by topic</h3>${barList(Object.keys(TOP).map(k=>[TOP[k][0],P.filter(p=>p.c==k).length,TOP[k][1],'#publications-'+slug(TOP[k][0])]),P.filter(p=>p.c=='E').length)}<h3>Author role</h3>${barList([['Corresponding author',P.filter(isC).length],['First or co-first author',P.filter(isF).length]],P.length)}<h3>Most frequent journals</h3>${barList(T.slice(0,12),T[0][1])}<p class="note">${P.length} papers in ${T.length} journals, 2017–2026, from this site’s publication list.</p><p style="margin-top:16px"><a class="btn main" href="${SCHOLAR.url}" ${ext}>Google Scholar</a></p>`]},
contact:()=>['Contact',`<div class="pi">${img('logo','AECM Lab','style="clip-path:none"')}<div><p class="big" style="margin:0 0 6px">Advanced Energy Conversion Materials Lab.</p><p>첨단 에너지 변환 소재 연구실</p></div></div><h3>Prof. Haeseong Jang</h3><p>${mailTo(PI.mail)}</p><p>${PI.tel}</p><h3>Address</h3>${ADDR.map(a=>`<p>${a}</p>`).join('')}<div class="row" style="margin-top:22px">${copyBtn}<a class="btn" href="#join">모집 안내</a></div>`],
join:()=>['모집 안내',`${img('n3','2026년 추계 전기화학회에 참석한 연구실 구성원','style="clip-path:var(--cut);width:100%;max-height:340px;object-fit:cover;object-position:50% 78%"')}<p class="big" style="margin-top:24px">${esc(POPUP.title)}</p><p>${JOIN}</p><ul class="time" style="margin-top:20px">${LIVE.map(n=>`<li><b>${esc(n.tag)}</b><div><p style="font-weight:650;font-size:17.5px">${esc(n.t)}</p><p class="mut">${esc(n.d)}</p>${n.more?`<dl class="spec">${n.more.map(m=>`<dt>${esc(m[0])}</dt><dd>${esc(m[1])}</dd>`).join('')}</dl>`:''}</div></li>`).join('')}</ul><h3>연구 분야</h3><div class="row">${RESEARCH.map(r=>`<a class="btn" href="#research-${r.id}">${r.n}</a>`).join('')}</div><h3>문의</h3><p>장해성 교수, ${mailTo(PI.mail)}, ${PI.tel}</p><div class="row" style="margin-top:14px">${copyBtn}<a class="btn" href="#members">Members</a></div>`]};
const page=h=>{const [k,...r]=h.split('-'),a=r.join('-');
 if(k=='news'&&a){const n=NEWS.find(n=>n[0]==a);if(n)return ['News',`<p class="mut">${n[1]}</p><p class="big">${chem(n[2])}</p>${fig(n[4],n[2])}${n[5]?`<p style="margin-top:18px"><a class="btn main" href="${esc(n[5])}" ${ext}>기사 보기</a></p>`:''}`]}
 if(k=='paper'){const x=RP.find(x=>slug(x.p.t)==a);if(x)return ['Publication',`<p><span class="blue">${esc(x.p.j)}</span> <span class="mut">${x.p.y}</span></p><p class="big">${chem(x.p.t)}</p>${fig(x.img,x.p.t)}${x.cr?`<p class="mut" style="margin-top:8px;font-size:14px">Figure from the paper, © ${x.p.y} ${x.cr}.</p>`:''}<p style="margin:18px 0">${auth(x.p)}</p><p class="mut">${esc(x.p.j)} ${x.p.y}, ${esc(x.p.v)}. DOI ${x.doi}</p><p style="margin-top:16px"><a class="btn main" href="https://doi.org/${x.doi}" ${ext}>Open paper</a></p>`]}
 if(k=='research'&&a){const r=RESEARCH.find(r=>r.id==a),sy=a=='synchrotron';if(r){const pj=PROJECTS.filter(p=>p[6]==a);return [r.n,`${mov(r)}<p style="margin-top:18px;font-size:18px">${chem(r.s)}</p>${sy?'<p class="mut" style="margin-top:8px">Prof. Jang worked at the PLS-II beamline division of the Pohang Accelerator Laboratory from 2019 to 2022, and X-ray analysis supports the other four research areas.</p>':''}<div class="strat">${r.st.map(([t,L])=>`<div><h4>${chem(t)}</h4><ul>${L.map(x=>`<li>${chem(x)}</li>`).join('')}</ul></div>`).join('')}</div>${sy?spectrum():''}<h3>${sy?'From our work':'Research overview'}</h3>${fig(r.img,r.n)}${r.cap?`<p class="note">${r.cap}</p>`:''}${sy?'<p style="margin-top:18px"><a class="btn" href="#elements">Elements we have studied</a></p>':''}${pj.length?`<h3>Projects</h3><ul class="time">${pj.map(p=>`<li><b>${p[1].replace('-','.')} – ${p[2].replace('-','.')}</b><span>${esc(p[0])}</span></li>`).join('')}</ul>`:''}${related(r.re)}`,1]}}
 return PAGES[k]?.(a)};
const trail=[];
const route=()=>{let h='';try{h=decodeURIComponent(location.hash.slice(1))}catch{}const v=h&&h!='home'&&page(h);$('#zoom').hidden=true;find(0);$('#nav').classList.remove('open');
 const base=v?h.split('-')[0].replace('paper','publications').replace('stats','publications').replace('join','contact'):'';$$('#nav a').forEach(a=>a.hash=='#'+base?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
 document.title=v?`${v[0]} · AECM Lab`:'AECM Lab';if(!v){trail.length=0;if(D.open)D.close();if(h=='elements')$('#ele').scrollIntoView();return}
 $('#popw').hidden=true;if(trail.at(-2)==h)trail.pop();else if(trail.at(-1)!=h)trail.push(h);$('#ttl').textContent=v[0];$('#body').innerHTML=v[1];D.classList.toggle('wide',!!v[2]);$('#back').hidden=trail.length<2;v[3]?.();if(!D.open)D.showModal();$('#body').scrollTop=0;$('#body').focus({preventScroll:true})};
const home=()=>{const y=scrollY;location.hash='home';scrollTo({top:y,behavior:'instant'})};
$('#back').onclick=()=>{location.hash=trail.at(-2)||'home'};$('#shut').onclick=home;D.addEventListener('cancel',e=>{e.preventDefault();$('#zoom').hidden?home():$('#zoom').hidden=true});D.addEventListener('click',e=>{if(e.target==D)home();const z=e.target.closest('[data-zoom]');if(z){$('#zoom img').src=z.dataset.zoom;$('#zoom').hidden=false}else if(e.target.closest('#zoom'))$('#zoom').hidden=true});
$('.logo').onclick=()=>scrollTo({top:0});

/* search */
const DB=[...NAV.map(n=>['Page',n[1],'#'+n[0],'']),['Page','Research stats','#stats','citations h-index'],['Page','모집 안내','#join','join recruit 대학원 학부연구생 포닥 박사후연구원 postdoc'],...RESEARCH.map(r=>['Research',r.n,'#research-'+r.id,r.s+JSON.stringify(r.st)]),...PROJECTS.map(p=>['Project',p[0],'#projects',p.join(' ')]),['People',PI.kr+' '+PI.name,'#pi','professor pi 교수'],...MEMBERS.flatMap(g=>g[1].map(m=>['People',m[1]+' '+m[2],'#members',m.join(' ')])),...EL.filter(e=>e.p).map(e=>['Element',`${e.s}, ${e.n} (${e.p.length})`,'#publications-element-'+e.s.toLowerCase(),'']),...FACILITIES.flatMap(g=>g[1].map(f=>['Facility',f[0],'#facilities',''])),...NEWS.map(n=>['News',n[2],'#news-'+n[0],n[1]]),...P.map(p=>['Paper',p.t,rec(p)?'#paper-'+slug(p.t):gs(p),p.a+' '+p.j+' '+p.y])].map(d=>[...d,(d[1]+' '+d[3]).toLowerCase()]);
const q=$('#find'),H=$('#hits');function find(on){$('#finder').hidden=!on;$('#open-find').ariaExpanded=!!on;if(on)q.focus()}
$('#open-find').onclick=()=>find($('#finder').hidden);
q.oninput=()=>{const w=q.value.trim().toLowerCase().split(/\s+/).filter(Boolean);if(!w.length){H.innerHTML='';return}const L=DB.filter(d=>w.every(x=>d[4].includes(x)));H.innerHTML=`<p>${L.length?L.length+(L.length==1?' result':' results'):'No match. Try an element, a name or a journal.'}</p>`+L.slice(0,40).map(d=>`<a href="${esc(d[2])}" ${d[2][0]=='#'?'':ext}><span>${d[0]}</span>${`<div>${chem(d[1])}</div>`}</a>`).join('')};
$('#finder').onkeydown=e=>{const L=$$('a',H),i=L.indexOf(document.activeElement);if(e.key=='ArrowDown'){e.preventDefault();L[i+1]?.focus()}if(e.key=='ArrowUp'){e.preventDefault();(L[i-1]||q).focus()}if(e.key=='Enter'&&document.activeElement==q)L[0]?.click();if(e.key=='Escape'){find(0);$('#open-find').focus()}};
H.onclick=e=>{if(e.target.closest('a'))find(0)};
addEventListener('keydown',e=>{if(e.key=='/'&&!D.open&&!/INPUT|SELECT/.test(document.activeElement.tagName)){e.preventDefault();find(1)}});
addEventListener('hashchange',route);route();
};
Promise.all(['papers.json','elements.json'].map(f=>fetch(f).then(r=>{if(!r.ok)throw Error(f);return r.json()}))).then(start).catch(e=>{console.error(e);$('#plot').textContent='The publication list could not be loaded. Reload the page to try again.'});
}
