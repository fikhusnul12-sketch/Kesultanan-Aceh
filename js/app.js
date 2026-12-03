{
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FINE=matchMedia('(hover:hover) and (pointer:fine)').matches;
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const store={get(k){try{return localStorage.getItem(k)}catch(e){return null}},set(k,v){try{localStorage.setItem(k,v)}catch(e){}}};
const NS='http://www.w3.org/2000/svg';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));

const C='https://commons.wikimedia.org/wiki/File:';
const PH={
 masjid:{t:'Masjid Raya Baiturrahman',c:'Masjid kebanggaan Banda Aceh. Masjid lama terbakar dalam Perang Aceh 1873; bangunan berkubah hitam ini dibangun ulang pemerintah kolonial pada 1879–1881 dan kini menjadi simbol Aceh.',a:'Dicky Herlambang',l:'CC0',f:'Masjid raya baiturahman aceh.jpg'},
 gunongan:{t:'Gunongan, Banda Aceh',c:'Bangunan taman istana yang menurut tradisi dibangun Sultan Iskandar Muda untuk permaisurinya, Putri Pahang (Putroe Phang), sebagai pengobat rindu akan bukit di negeri asalnya.',a:'Si Gam',l:'CC BY-SA 3.0',f:'Gunongan Putroë Phang.JPG'},
 gunongan1900:{t:'Gunongan pada masa kolonial',c:'Foto lama Gunongan di Koetaradja (Banda Aceh) dari koleksi Tropenmuseum, Belanda, sekitar awal abad ke-20.',a:'Tropenmuseum (pembuat tidak diketahui)',l:'CC BY-SA 3.0',f:'COLLECTIE TROPENMUSEUM De gunongan in Koetaradja TMnr 60023671.jpg'},
 cakradonya:{t:'Lonceng Cakra Donya',c:'Lonceng perunggu hadiah Kaisar Cina (Dinasti Ming) yang dibawa ke Samudra Pasai pada awal abad ke-15. Setelah Aceh menguasai Pasai, lonceng ini dibawa ke Banda Aceh: bukti jaringan diplomasi Selat Malaka.',a:'Si Gam Acèh',l:'CC BY-SA 3.0',f:'Cakra Donya.JPG'},
 kandang12:{t:'Kompleks makam Kandang XII',c:'Tempat dimakamkannya Sultan Ali Mughayat Syah (wafat 12 Zulhijah 936 H / 7 Agustus 1530 M) bersama kerabat kesultanan. Nisannya menjadi sumber sejarah berdirinya Aceh.',a:'Si Gam Acèh',l:'CC BY-SA 4.0',f:'Kandang XII.JPG'},
 makamim:{t:'Makam Sultan Iskandar Muda',c:'Makam sultan terbesar Aceh (bertakhta 1607–1636) di kompleks Baperis, Banda Aceh.',a:'Si Gam Acèh',l:'CC BY-SA 4.0',f:'Jirat Soleutan Eseukanda Muda.JPG'},
 cap:{t:'Cap Sikureueng',c:'Stempel resmi sultan Aceh, disebut "sikureueng" (sembilan) karena memuat nama sultan yang berkuasa di tengah dikelilingi nama sultan-sultan pendahulunya. Dipakai pada surat dan dokumen resmi kerajaan.',a:'Wikimedia Commons',l:'CC BY-SA 4.0',f:'Cap-Sikureueng.jpg'},
 indrapatra:{t:'Benteng Indrapatra',c:'Benteng di pantai Aceh Besar yang berasal dari masa kerajaan Hindu (Indra Patra/Lamuri). Pada masa Islam benteng ini dipakai Aceh untuk menghadapi armada Portugis.',a:'Ayie7791',l:'CC BY-SA 4.0',f:'Indrapatra Fortress building.jpg'},
 indrapuri:{t:'Masjid Tuha Indrapuri',c:'Masjid beratap tumpang bertingkat yang berdiri di atas bekas bangunan suci Kerajaan Hindu Indrapuri: tanda peralihan dari Hindu-Buddha ke Islam di Aceh.',a:'Si Gam',l:'CC BY-SA 4.0',f:'Meuseujid Tuha Indra Puri.jpg'},
 hikayat:{t:'Naskah Hikayat Aceh',c:'Naskah Melayu beraksara Jawi yang mengisahkan kehidupan dan kebesaran Sultan Iskandar Muda. Koleksi Perpustakaan Nasional Republik Indonesia.',a:'Amrullah (tintaemas.net)',l:'CC0',f:'Hikayat Aceh di Perpustakaan Nasional Indonesia.jpg'},
 nisan:{t:'Nisan batu Aceh',c:'Nisan berukir aksara Jawi dan ayat Al-Qur\'an. Nisan bergaya "batu Aceh" tersebar hingga Semenanjung Malaya dan Pattani, bukti pengaruh Aceh dan Pasai dalam penyebaran Islam.',a:'Si Gam',l:'CC BY-SA 4.0',f:'Batu nisan beraksara Jawi di Aceh.jpg'},
 lada:{t:'Buah lada',c:'Lada (Piper nigrum), komoditas ekspor utama Aceh yang diburu pedagang Eropa. Foto ilustrasi tanaman lada.',a:'K Hari Krishnan',l:'CC BY-SA 3.0',f:'Black Pepper (Piper nigrum) fruits.jpg'},
 rencong:{t:'Rencong',c:'Senjata tikam khas Aceh berbentuk menyerupai huruf Arab, simbol keberanian pejuang Aceh. Koleksi Tropenmuseum.',a:'Tropenmuseum',l:'CC BY-SA 3.0',f:'COLLECTIE TROPENMUSEUM Dolk (rencong) met hoornen greep en houten schede TMnr A-3428.jpg'},
 kohler:{t:'Gugurnya Jenderal Köhler (1873)',c:'Gambar cetak Eropa abad ke-19 tentang tewasnya Jenderal J.H.R. Köhler di halaman Masjid Raya Baiturrahman pada 14 April 1873, dalam Ekspedisi Belanda pertama ke Aceh.',a:'Edouard Vermorcken (1820–1906)',l:'Domain publik',f:'Generaal Kohler sneuvelt in de Mesigit.jpg'},
 peta1873:{t:'Peta pengepungan Aceh 1873–1874',c:'Peta perspektif buatan Belanda tentang pertahanan Aceh saat Ekspedisi Kedua (1873–1874), memperlihatkan pesisir, sungai, dan armada kapal Belanda. Koleksi Rijksmuseum.',a:'Rijksmuseum',l:'CC0',f:'Gezicht op Atjeh tijdens de Tweede Atjehexpeditie, 1873-1874 Belegeringskaart van Atchin en zijne Verdedigingswerken. (Vogelvluchtperspectief.) (titel op object), RP-P-1921-2168.jpg'},
 peucut:{t:'Kerkhof Peucut',c:'Kompleks makam ribuan serdadu Belanda yang tewas dalam Perang Aceh, termasuk Jenderal Köhler. Saksi betapa beratnya perang ini bagi Belanda.',a:'Rachmat04',l:'CC BY-SA 3.0',f:'Kerkhof Peucut Cemetery, Banda Aceh; February 2020 (02).jpg'}
};
const GAL=['masjid','gunongan','cakradonya','cap','hikayat','makamim','kandang12','indrapuri','indrapatra','nisan','rencong','lada','kohler','peta1873','gunongan1900','peucut'];




/* ================= MISI & KOIN ================= */
const MIS=[
 ['hero','Ketuk 3 titik emas di gambar pembuka','beranda'],
 ['story','Ikuti cerita peta sampai babak 5','lokasi'],
 ['why','Balik ketiga kartu "alasan"','mengapa'],
 ['arsip','Buka 4 arsip di meja sejarawan','sumber'],
 ['tl','Layari garis waktu sampai 1904','garis'],
 ['coin','Balik 4 keping koin sultan','sultan'],
 ['kj','Jelajahi 5 titik adegan kejayaan','kejayaan'],
 ['kapal','Selesaikan permainan muat kapal','ekonomi'],
 ['ulama','Balik keempat kartu ulama','sosial'],
 ['tower','Runtuhkan menara kemunduran','kemunduran'],
 ['war','Ikuti kelima babak Perang Aceh','perang'],
 ['quiz','Selesaikan kuis 10 soal','evaluasi']
];
let done=new Set();try{done=new Set(JSON.parse(store.get('aceh-misi')||'[]'))}catch(e){}
const coinSvg='<svg viewBox="0 0 40 40"><use href="#koin"/></svg>';
function hudRender(){$('#hudN').textContent=done.size;$('#hpFill').style.width=(done.size/MIS.length*100)+'%';$('#hpSub').textContent=done.size===MIS.length?'Semua misi selesai. Hebat!':`${done.size} dari ${MIS.length} koin terkumpul`;
 $('#hpList').innerHTML=MIS.map(m=>`<li class="${done.has(m[0])?'done':''}"><a href="#${m[2]}"><span class="ck">${done.has(m[0])?coinSvg:''}</span>${m[1]}</a></li>`).join('')}
let toastT;
function toast(html){const t=$('#toast');t.innerHTML=html;t.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('show'),2800)}
function award(id,from){if(done.has(id)||!MIS.some(x=>x[0]===id))return;done.add(id);store.set('aceh-misi',JSON.stringify([...done]));const m=MIS.find(x=>x[0]===id);
 const hud=$('#hud').getBoundingClientRect();let sx=innerWidth/2,sy=innerHeight/2;if(from&&from.getBoundingClientRect){const r=from.getBoundingClientRect();sx=r.left+r.width/2;sy=r.top+r.height/2}
 if(!RM){const c=document.createElement('div');c.className='flycoin';c.innerHTML=coinSvg;c.style.left=(sx-17)+'px';c.style.top=(sy-17)+'px';document.body.appendChild(c);requestAnimationFrame(()=>requestAnimationFrame(()=>{c.style.transform=`translate(${hud.left+14-sx}px,${hud.top+8-sy}px) scale(.7) rotate(540deg)`}));setTimeout(()=>{c.remove();$('#hud').classList.remove('bump');void $('#hud').offsetWidth;$('#hud').classList.add('bump')},950)}
 hudRender();toast(`${coinSvg}<span>Misi selesai: ${m[1]}! (${done.size}/${MIS.length})</span>`);if(done.size===MIS.length)setTimeout(()=>{confetti();cert()},1400)}
const hp=$('#hudPanel');
$('#hud').onclick=e=>{e.stopPropagation();hp.classList.toggle('open')};$('#openHud').onclick=e=>{e.stopPropagation();hp.classList.add('open')};$('#hpX').onclick=()=>hp.classList.remove('open');
document.addEventListener('click',e=>{if(hp.classList.contains('open')&&!e.target.closest('#hudPanel,#hud,#openHud'))hp.classList.remove('open');if(e.target.closest('.hp-list a'))hp.classList.remove('open')});
$('#certBtn').onclick=()=>{hp.classList.remove('open');cert()};
function cert(){const nm=store.get('aceh-nama')||'';const tgl=new Date().toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric'});
 openModal(`<div class="cert"><button class="x" aria-label="Tutup">×</button><div class="frame"><span class="jawi" style="font-size:28px;color:var(--gold)">اچيه دارالسلام</span><p class="muted" style="margin:4px 0 0">Kesultanan Aceh Darussalam memberikan gelar</p><h3>${done.size===MIS.length?'Syahbandar Muda':'Calon Syahbandar'}</h3><p class="muted" style="margin:0 0 8px">kepada</p><div class="nm" id="certNm">${nm?nm.replace(/[<>&]/g,''):'…'}</div><div class="coins-row">${MIS.map(m=>`<svg viewBox="0 0 40 40" class="${done.has(m[0])?'':'off'}"><use href="#koin"/></svg>`).join('')}</div><p style="margin:0">${done.size===MIS.length?'atas keberhasilan menuntaskan seluruh misi pelayaran mempelajari Kerajaan Aceh.':`${done.size} dari ${MIS.length} misi selesai. Selesaikan sisanya untuk gelar Syahbandar Muda.`}</p><p class="muted" style="font-size:13px">${tgl}</p></div><div style="margin-top:16px;display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><input id="certIn" type="text" maxlength="40" placeholder="Tulis namamu" value="${nm.replace(/"/g,'')}" aria-label="Nama"><button class="btn red" id="certSave">Pasang nama</button></div><p class="muted" style="font-size:13px;margin:10px 0 0">Ambil tangkapan layar untuk menyimpan sertifikatmu.</p></div>`,true);
 $('#certSave').onclick=()=>{const v=$('#certIn').value.trim();store.set('aceh-nama',v);$('#certNm').textContent=v||'…'}}

/* ================= MODAL / LIGHTBOX ================= */
const modal=$('#modal'),mBox=$('#mBox');let lbIdx=-1,lastFocus=null;
function openModal(html,noimg){lastFocus=document.activeElement;mBox.className='box'+(noimg?' noimg':'');mBox.innerHTML=html;modal.classList.add('open');document.body.style.overflow='hidden';const x=$('.x',mBox);x&&x.focus()}
function closeModal(){modal.classList.remove('open');document.body.style.overflow='';lbIdx=-1;lastFocus&&lastFocus.focus&&lastFocus.focus({preventScroll:true})}
modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('.x'))closeModal();if(e.target.closest('.lb-nav'))lbGo(+e.target.closest('.lb-nav').dataset.d)});
addEventListener('keydown',e=>{if(!modal.classList.contains('open'))return;if(e.key==='Escape')closeModal();if(lbIdx>-1&&e.key==='ArrowRight')lbGo(1);if(lbIdx>-1&&e.key==='ArrowLeft')lbGo(-1)});
const credit=k=>{const p=PH[k];return `Foto: ${p.a} · ${p.l} · <a href="${C+encodeURIComponent(p.f.replace(/ /g,'_'))}" target="_blank" rel="noopener">Wikimedia Commons</a>`};
function photoModal(k,extra=''){const p=PH[k];return `<div class="mi" style="position:relative"><img src="img/${k}.jpg" alt="${p.t}"></div><div class="mt"><button class="x" aria-label="Tutup">×</button><h3 style="padding-right:44px">${p.t}</h3><p>${p.c}</p>${extra}<div class="credit">${credit(k)}</div></div>`}
function lightbox(k){lbIdx=GAL.indexOf(k);if(lbIdx<0){openModal(photoModal(k));return}lbRender()}
function lbRender(){const k=GAL[lbIdx];openModal(photoModal(k).replace('<div class="mi" style="position:relative">',`<div class="mi" style="position:relative"><button class="lb-nav p" data-d="-1" aria-label="Foto sebelumnya">‹</button><button class="lb-nav n" data-d="1" aria-label="Foto berikutnya">›</button>`))}
function lbGo(d){lbIdx=(lbIdx+d+GAL.length)%GAL.length;lbRender()}
document.addEventListener('click',e=>{const f=e.target.closest('[data-ph]');if(f&&!e.target.closest('.modal'))lightbox(f.dataset.ph)});

/* ================= NAV, PROGRES, PARALLAX ================= */
const secs=$$('main > section[data-title]');
$('#nav').innerHTML=secs.filter(s=>s.id!=='beranda').map(s=>`<a href="#${s.id}" data-s="${s.id}">${s.dataset.title}</a>`).join('');
$('#drawerList').innerHTML=secs.map((s,i)=>`<a href="#${s.id}"><span>${String.fromCharCode(65+i)}</span>${s.dataset.title}</a>`).join('');
const drawer=$('#drawer');$('#menuBtn').onclick=()=>{drawer.classList.add('open');$('#drawerX').focus()};$('#drawerX').onclick=()=>drawer.classList.remove('open');
drawer.addEventListener('click',e=>{if(e.target.closest('a'))drawer.classList.remove('open')});
const navObs=new IntersectionObserver(es=>{es.forEach(en=>{if(en.isIntersecting){$$('#nav a').forEach(a=>a.classList.toggle('on',a.dataset.s===en.target.id));const a=$(`#nav a[data-s="${en.target.id}"]`);if(a){const n=$('#nav');n.scrollTo({left:a.offsetLeft-n.clientWidth/2+a.clientWidth/2,behavior:RM?'auto':'smooth'})}}})},{rootMargin:'-45% 0px -50% 0px'});
secs.forEach(s=>navObs.observe(s));
const vbar=$('#vbar'),vship=$('#vship'),hero=$('#beranda'),layers=$$('#beranda [data-depth]');
let mx=0,my=0,ticking=false;
const scrollFns=[];
function onScroll(){const h=document.documentElement,p=h.scrollTop/(h.scrollHeight-h.clientHeight||1);vbar.style.width=(p*100)+'%';vship.style.left=(p*100).toFixed(2)+'%';
 if(!RM&&h.scrollTop<hero.offsetHeight){layers.forEach(l=>{const d=+l.dataset.depth;l.style.transform=`translate(${(mx*d*40).toFixed(1)}px,${(h.scrollTop*d+my*d*20).toFixed(1)}px)`})}
 scrollFns.forEach(f=>f());ticking=false}
const req=()=>{if(!ticking){ticking=true;requestAnimationFrame(onScroll)}};
addEventListener('scroll',req,{passive:true});addEventListener('resize',req);
if(FINE&&!RM)hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();mx=(e.clientX-r.left)/r.width-.5;my=(e.clientY-r.top)/r.height-.5;req()});
{let s='';for(let y=600;y<800;y+=28){let d=`M-200 ${y}`;for(let x=-200;x<1500;x+=40)d+=` q10 -6 20 0 t20 0`;s+=`<path d="${d}" opacity="${(0.4+(y-600)/400).toFixed(2)}"/>`}$('#waveG').innerHTML=s}
// judul per kata
$$('.sec-head h2').forEach(h=>{let i=0;const walk=n=>{[...n.childNodes].forEach(c=>{if(c.nodeType===3){const f=document.createDocumentFragment();c.textContent.split(/(\s+)/).forEach(w=>{if(!w)return;if(/^\s+$/.test(w)){f.appendChild(document.createTextNode(w));return}const s=document.createElement('span');s.className='w';s.style.setProperty('--i',i++);s.textContent=w;f.appendChild(s)});c.replaceWith(f)}else if(c.nodeType===1)walk(c)})};walk(h)});
const rvObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting){en.target.classList.add('in');rvObs.unobserve(en.target)}}),{rootMargin:'0px 0px -8% 0px'});
const watch=root=>$$('.rv',root).forEach(el=>rvObs.observe(el));watch(document);
const cntObs=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;const el=en.target,to=+el.dataset.count;let t0=null;const step=t=>{t0??=t;const k=Math.min(1,(t-t0)/1200);el.textContent=Math.round(to*(1-Math.pow(1-k,3)));if(k<1)requestAnimationFrame(step)};RM?el.textContent=to:requestAnimationFrame(step);cntObs.unobserve(el)}));
$$('[data-count]').forEach(el=>cntObs.observe(el));
// tilt 3D
if(FINE&&!RM){document.addEventListener('pointermove',e=>{const t=e.target.closest('.tilt');if(!t)return;const r=t.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;t.style.transform=`perspective(800px) rotateX(${(-y*8).toFixed(2)}deg) rotateY(${(x*10).toFixed(2)}deg) translateY(-4px)`});
 document.addEventListener('pointerout',e=>{const t=e.target.closest('.tilt');if(t&&!t.contains(e.relatedTarget))t.style.transform=''})}
// ripple
document.addEventListener('pointerdown',e=>{const b=e.target.closest('.btn,.chip,.tab');if(!b||RM)return;const r=b.getBoundingClientRect(),s=Math.max(r.width,r.height),i=document.createElement('span');i.className='rip';i.style.cssText=`width:${s}px;height:${s}px;left:${e.clientX-r.left-s/2}px;top:${e.clientY-r.top-s/2}px`;b.appendChild(i);setTimeout(()=>i.remove(),650)});
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g){document.getElementById(g.dataset.go).scrollIntoView({behavior:RM?'auto':'smooth'})}});

/* ================= HERO HOTSPOT ================= */
const HH=[['Masjid beratap tumpang','Masjid Aceh masa awal beratap tumpang bertingkat, seperti Masjid Tuha Indrapuri. Masjid Raya Baiturrahman menjadi pusat ibadah sekaligus benteng saat Belanda menyerang pada 1873.','sosial'],
 ['Gunongan','Bangunan taman istana yang menurut tradisi dibuat Sultan Iskandar Muda untuk permaisurinya, Putri Pahang.','kejayaan'],
 ['Kapal perang Aceh','Armada Aceh berkali-kali menyerang Portugis di Malaka: 1537, 1547, 1568, 1573, hingga serangan besar 1629.','garis'],
 ['Kapal dagang Eropa','Belanda (Cornelis de Houtman) dan Inggris (James Lancaster) datang ke Aceh pada 1599 untuk membeli lada.','ekonomi'],
 ['Pasukan gajah','Pada masa Iskandar Muda, Aceh memiliki militer terkuat di kawasan, termasuk pasukan gajah yang disegani.','kejayaan']];
const bubble=$('#bubble');const heroSeen=new Set();
function hhOpen(g){const i=+g.dataset.h,h=HH[i],r=g.getBoundingClientRect(),hr=hero.getBoundingClientRect();heroSeen.add(i);g.classList.add('seen');
 bubble.innerHTML=`<button class="bx" aria-label="Tutup">×</button><b>${h[0]}</b><p>${h[1]}</p><a href="#${h[2]}">Pelajari lebih lanjut →</a>`;bubble.classList.add('open');
 const bw=bubble.offsetWidth,bh=bubble.offsetHeight;let x=r.left-hr.left+r.width/2-bw/2,y=r.top-hr.top-bh-14;x=clamp(x,12,hr.width-bw-12);if(y<70)y=r.bottom-hr.top+14;bubble.style.left=x+'px';bubble.style.top=y+'px';
 if(heroSeen.size>=3)award('hero',g)}
$('#heroHot').addEventListener('click',e=>{const g=e.target.closest('.hh');g&&hhOpen(g)});
$('#heroHot').addEventListener('keydown',e=>{const g=e.target.closest('.hh');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();hhOpen(g)}});
bubble.addEventListener('click',e=>{if(e.target.closest('.bx')||e.target.closest('a'))bubble.classList.remove('open')});

/* ================= PETA: ALAT BERSAMA ================= */
const M=window.MAPDATA||{rd:'',rp:{},wd:'',wp:{}};
{const defs=$('svg defs');const p1=document.createElementNS(NS,'path');p1.id='landR';p1.setAttribute('d',M.rd);p1.setAttribute('vector-effect','non-scaling-stroke');defs.appendChild(p1);const p2=document.createElementNS(NS,'path');p2.id='landW';p2.setAttribute('d',M.wd);p2.setAttribute('vector-effect','non-scaling-stroke');defs.appendChild(p2)}
const P=k=>M.rp[k]||[0,0];
const LP={r:[11,-8,'start'],l:[-11,-8,'end'],t:[0,-15,'middle'],b:[0,24,'middle']};
function mkTag(x,y,c,lbl,i,pos='r',cls='mk pop'){const [tx,ty,ta]=LP[pos]||LP.r;return `<g class="${cls}" data-i="${i}" tabindex="0" role="button" aria-label="${lbl}" style="color:${c};animation-delay:${i*90}ms"><g class="sc" data-x="${x}" data-y="${y}" transform="translate(${x} ${y})"><circle class="ring" r="12"/><circle class="halo" r="13"/><circle class="d" r="7" fill="${c}"/><text x="${tx}" y="${ty}" text-anchor="${ta}">${lbl}</text></g></g>`}
function routePath(a,b){const [x1,y1]=a,[x2,y2]=b,mx=(x1+x2)/2,my=(y1+y2)/2,dx=x2-x1,dy=y2-y1,k=.18;return `M${x1} ${y1} Q${mx-dy*k} ${my+dx*k} ${x2} ${y2}`}
function viewer(svg,onApply){let vb=svg.getAttribute('viewBox').split(' ').map(Number),anim=0;
 const apply=a=>{vb=a;svg.setAttribute('viewBox',a.map(n=>n.toFixed(1)).join(' '));const k=a[2]/(svg.clientWidth||700);$$('.sc',svg).forEach(g=>g.setAttribute('transform',`translate(${g.dataset.x} ${g.dataset.y}) scale(${k.toFixed(4)})`));onApply&&onApply(a,k)};
 return{get vb(){return vb},set(to,an=true,dur=900){cancelAnimationFrame(anim);const from=vb.slice();if(!an||RM){apply(to.slice());return}let t0=null;const st=t=>{t0??=t;const q=Math.min(1,(t-t0)/dur),e=q<.5?4*q*q*q:1-Math.pow(-2*q+2,3)/2;apply(from.map((f,i)=>f+(to[i]-f)*e));if(q<1)anim=requestAnimationFrame(st)};anim=requestAnimationFrame(st)},refresh(){apply(vb)}}}

/* ================= LOKASI: SCROLLYTELLING ================= */
const SM={malaka:{p:'r',s:{0:['#5b6b74','Malaka'],1:['#2a63a8','Malaka · Portugis (1511)'],2:['#2a63a8','Malaka (Portugis)'],3:['#2a63a8','Malaka (Portugis)'],4:['#2a63a8','Malaka (Portugis)']},f:1},
 pasai:{p:'b',s:{0:['#5b6b74','Samudra Pasai'],1:['#5b6b74','Samudra Pasai'],2:['#8a7f78','Pasai melemah (±1350)'],3:['#d99a00','Pasai (direbut Aceh, 1524)'],4:['#d99a00','Pasai']},f:2},
 banda:{p:'t',s:{3:['#a5161d','Aceh (1496)'],4:['#a5161d','Banda Aceh']},f:3},
 pidie:{p:'r',s:{3:['#d99a00','Pedir (Pidie)'],4:['#d99a00','Pedir']}},
 daya:{p:'b',s:{3:['#d99a00','Daya']}},
 lamuri:{p:'t',s:{4:['#6a5853','Indra Patra (Lamuri)']},f:4},
 indrapuri:{p:'b',s:{4:['#6a5853','Indrapuri']},f:4},
 barus:{p:'r',s:{0:['#5b6b74','Barus']}}};
const SVB=[[0,40,1000,1000],[520,330,360,360],[180,130,300,300],[95,150,260,260],[105,165,150,150]];
const SCAP=['Selat Malaka, jalur pelayaran tersibuk','1511 · Malaka direbut Portugis','±1350 · Pasai mulai surut','1496 · Aceh berdiri di bekas Lamuri','Jejak kerajaan Hindu-Buddha'];
const smSvg=$('#storyMap');
{let s=`<rect x="-500" y="-500" width="2000" height="2000" fill="var(--sea)"/>`;for(let x=0;x<=1000;x+=100)s+=`<line class="grid-l" x1="${x}" y1="0" x2="${x}" y2="1000"/>`;for(let y=0;y<=1000;y+=100)s+=`<line class="grid-l" x1="0" y1="${y}" x2="1000" y2="${y}"/>`;
 s+=`<use href="#landR" class="land"/><path id="lane" class="route" d="M-20 120 C 80 120, 120 170, 230 230 S 520 380, 690 500 S 900 560, 1020 600" stroke="#2a63a8" opacity=".8"/>`;
 [0,4.5,9].forEach(d=>{s+=`<g class="lane-ship"><g class="sc" data-x="0" data-y="0"><path d="M-14 -2 Q0 6 14 -3 L11 5 Q0 9 -11 5Z"/><rect x="-1" y="-22" width="2" height="20"/><path d="M1 -21 L12 -5 L1 -5Z" fill="#a5161d"/></g><animateMotion dur="14s" begin="-${d}s" repeatCount="indefinite" rotate="0"><mpath href="#lane"/></animateMotion></g>`});
 s+=`<text class="sea-lbl" x="430" y="470" transform="rotate(32 470 430)">Selat Malaka</text><text class="sea-lbl" x="130" y="700">Samudra Hindia</text>`;
 s+=Object.entries(SM).map(([k,m],i)=>mkTag(P(k)[0],P(k)[1],'#5b6b74','',i,m.p,'mk sm-m off').replace('data-i=',`data-k="${k}" data-i=`)).join('');
 smSvg.innerHTML=s}
const smV=viewer(smSvg,(a)=>{$$('.sea-lbl',smSvg).forEach(t=>t.style.fontSize=(18*Math.max(.3,a[2]/1000))+'px')});
$('#storyDots').innerHTML=SVB.map(()=>'<i></i>').join('');
let smStep=-1;
function smSet(i){if(i===smStep)return;smStep=i;$$('.step').forEach(s=>s.classList.toggle('on',+s.dataset.s===i));$$('#storyDots i').forEach((d,j)=>d.classList.toggle('on',j===i));$('#storyCap').textContent=SCAP[i];
 $$('.sm-m',smSvg).forEach(g=>{const m=SM[g.dataset.k],st=m.s[i];g.classList.toggle('off',!st);g.classList.toggle('focus',m.f===i);if(st){g.style.color=st[0];$('.d',g).setAttribute('fill',st[0]);$('text',g).textContent=st[1]}});
 smV.set(SVB[i]);if(i===4)award('story',$('.step[data-s="4"]'))}
const stObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)smSet(+en.target.dataset.s)}),{rootMargin:innerWidth<860?'-55% 0px -25% 0px':'-45% 0px -45% 0px'});
$$('.step').forEach(s=>stObs.observe(s));smSet(0);
new ResizeObserver(()=>smV.refresh()).observe(smSvg);

/* ================= MENGAPA (flip) ================= */
const flipCard=(front,back,extra='')=>`<div class="flip rv" role="button" tabindex="0" ${extra}><div class="fi"><div class="fa">${front}<span class="hint">↻ Ketuk untuk membalik</span></div><div class="fb">${back}<span class="hint">↻ Ketuk lagi</span></div></div></div>`;
const flipped={};
function onFlip(f){f.classList.toggle('on');const grp=f.dataset.grp;if(!grp)return;(flipped[grp]??=new Set()).add(f.dataset.k);
 const need={why:3,coin:4,ulama:4}[grp];if(need&&flipped[grp].size>=need)award(grp,f)}
document.addEventListener('click',e=>{if(e.target.closest('.flip button,.flip a'))return;const f=e.target.closest('.flip');if(f)onFlip(f)});
document.addEventListener('keydown',e=>{const f=e.target.closest&&e.target.closest('.flip');if(f&&e.target===f&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onFlip(f)}});
$('#whyCards').innerHTML=[
 ['1511','Malaka jatuh ke Portugis','Pedagang Muslim menghindari Malaka yang dikuasai Portugis. Kapal-kapal di Selat Malaka beralih singgah di pelabuhan Aceh, sehingga Aceh berkembang pesat.'],
 ['±1350','Pasai mulai surut','Samudra Pasai melemah sejak diserang Majapahit sekitar 1350. Pada 1524 Pasai menjadi bagian dari Kesultanan Aceh.'],
 ['Kekuatan','Modal dari dalam','Pendidikan militer yang tertata, sikap menentang hegemoni Eropa, pemerintahan yang teratur, pusat kajian ilmu, dan kemampuan menjalin hubungan diplomatik dengan negara lain.']
].map((c,i)=>flipCard(`<span class="kicker" style="font-family:var(--fd);font-size:34px;margin:0">${c[0]}</span><h4>${c[1]}</h4>`,`<h4>${c[1]}</h4><p style="margin:0;font-size:15px">${c[2]}</p>`,`data-grp="why" data-k="${i}"`)).join('');
watch($('#whyCards'));

/* ================= SUMBER: MEJA ARSIP ================= */
const IC={book:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><path d="M8 12h18a6 6 0 0 1 6 6v36a5 5 0 0 0-5-5H8z"/><path d="M56 12H38a6 6 0 0 0-6 6v36a5 5 0 0 1 5-5h19z"/></svg>',
 ship:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><path d="M6 42h52l-8 12H14z"/><path d="M32 8v34M32 10l18 26H32M30 14 16 36h14"/></svg>',
 scroll:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><path d="M16 8h36v42a6 6 0 0 1-6 6H14a6 6 0 0 1-6-6v-6h36v6a6 6 0 0 0 6 6"/><path d="M24 20h20M24 28h20M24 36h12"/></svg>',
 ledger:'<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="3"><rect x="12" y="6" width="40" height="52" rx="4"/><path d="M20 18h24M20 26h24M20 34h24M20 42h14"/></svg>'};
const SRC=[
 {t:'t',h:'Kitab Bustanussalatin',s:'Nuruddin ar-Raniri, 1637',i:'book',b:'<p><i>Bustan as-Salatin</i> berarti "Taman Raja-Raja". Ditulis oleh <b>Nuruddin ar-Raniri</b> mulai tahun 1637 pada masa Sultan Iskandar Tsani.</p><ul class="list"><li>Memuat <b>silsilah sultan-sultan Aceh</b>.</li><li>Menguraikan adat istiadat Aceh dan ajaran Islam.</li><li>Mencatat peristiwa penting, misalnya kebakaran Masjid Baiturrahman dan istana pada masa Sultanah Naqiatuddin, yang dibenarkan oleh catatan Belanda <i>Daghregister</i> 1677.</li><li>Menggambarkan Sultan Alauddin Mansur Syah sebagai raja yang baik, jujur, dan mencintai ulama.</li></ul>'},
 {t:'t',h:'Hikayat Aceh',s:'Naskah Melayu beraksara Jawi',ph:'hikayat',b:'<p>Naskah sastra sejarah yang mengisahkan kebesaran dan masa muda <b>Sultan Iskandar Muda</b>. Seperti hikayat lain, isinya perlu dibandingkan dengan sumber lain karena bercampur unsur legenda.</p>'},
 {t:'t',h:'Adat Makuta Alam',s:'Undang-undang masa Iskandar Muda',i:'scroll',b:'<p>Disebut juga <b>Adat Makeuta Alam</b> atau <b>Kanun Meukuta Alam</b>: undang-undang tata pemerintahan yang disusun pada masa Iskandar Muda, <b>ditulis dengan huruf Arab dan berbentuk syair Melayu</b>.</p><p>Bersama <i>Kitab Adat Aceh</i>, sumber ini juga mencatat daftar barang impor dan ekspor pelabuhan Aceh.</p>'},
 {t:'t',h:'Berita Tomé Pires',s:'Penjelajah Portugis, awal abad ke-16',i:'ship',b:'<p>Dalam karyanya <i>Suma Oriental</i>, Tomé Pires mencatat bahwa <b>sebelum Aceh Darussalam sudah ada kerajaan-kerajaan</b> di pesisir utara Sumatra, serta ramainya perdagangan di Pasai dengan pedagang dari Arab, Persia, Gujarat, Bengal, Jawa, dan Siam.</p><p>Berita Portugis juga menyebut Ali Mughayat Syah dengan nama <b>Raja Ibrahim</b>.</p>'},
 {t:'t',h:'Berita Cina & Negarakertagama',s:'Chau Ju-Kua dan Mpu Prapanca',i:'scroll',b:'<p>Berita Cina dari <b>Chau Ju-Kua</b> dan kitab <b>Negarakertagama</b> karya Prapanca menyebut <b>Lambri (Lamuri/Ramni)</b>, kerajaan yang pada abad ke-13–14 berada di bawah Sriwijaya dan Majapahit. Di bekas wilayah Lamuri inilah Aceh berdiri.</p><p>Para pelayar Arab abad ke-9–11 juga sudah menyebut nama <i>Lambri</i> dan <i>Fansur</i> (Barus).</p>'},
 {t:'t',h:'Daghregister VOC 1677',s:'Catatan harian Belanda',i:'ledger',b:'<p>Buku catatan harian VOC di Batavia. Catatan tahun <b>1677</b> membenarkan kisah <i>Bustanussalatin</i> tentang <b>terbakarnya Masjid Baiturrahman dan istana</b> pada masa Sultanah Nurul Alam Naqiatuddin Syah. Contoh bagaimana sumber lokal dan asing saling menguatkan.</p>'},
 {t:'b',h:'Nisan Sultan Ali Mughayat Syah',s:'Kompleks Kandang XII, Banda Aceh',ph:'kandang12',b:'<p>Batu nisan sang pendiri menyebutkan bahwa <b>Sultan Ali Mughayat Syah wafat pada 12 Zulhijah 936 H atau 7 Agustus 1530 M</b>. Inilah salah satu sumber utama tentang awal Kesultanan Aceh.</p>'},
 {t:'b',h:'Nisan batu Aceh',s:'Tersebar hingga Semenanjung',ph:'nisan',b:'<p>Nisan bergaya <b>"batu Aceh"</b> menjadi nisan raja-raja di Pattani, Malaka, dan Malaysia pada umumnya. Kesamaan jenis batu, huruf, dan ayat Al-Qur\'an yang diukir menunjukkan peran Pasai dan Aceh dalam penyebaran Islam di Asia Tenggara.</p>'},
 {t:'b',h:'Cap Sikureueng',s:'Stempel resmi sultan',ph:'cap',b:'<p>Stempel kerajaan yang memuat nama sultan yang berkuasa di bagian tengah dan delapan nama sultan pendahulu di sekelilingnya. Dipakai untuk mengesahkan surat dan dokumen resmi, termasuk surat kepada pedagang dan raja asing.</p>'},
 {t:'b',h:'Lonceng Cakra Donya',s:'Hadiah dari Cina',ph:'cakradonya',b:'<p>Lonceng hadiah Kaisar Cina untuk Samudra Pasai yang kemudian dibawa ke Aceh setelah Pasai ditaklukkan. Bukti hubungan diplomatik dan perdagangan dengan Cina.</p>'},
 {t:'b',h:'Gunongan',s:'Taman istana masa Iskandar Muda',ph:'gunongan',b:'<p>Bangunan putih bergelombang di taman istana yang dikaitkan dengan Iskandar Muda dan permaisurinya dari Pahang, yang ditaklukkan Aceh pada 1618. Peninggalan arsitektur yang menunjukkan kemakmuran masa kejayaan.</p>'}
];


const desk=$('#desk');const POS=[[2,3],[21,9],[40,2],[59,8],[78,3],[6,50],[25,56],[44,48],[63,55],[80,49],[33,28]];
desk.innerHTML=SRC.map((s,i)=>`<div class="paper" data-t="${s.t}" data-i="${i}" tabindex="0" role="button" aria-label="Buka arsip ${s.h}" style="left:${POS[i][0]}%;top:${POS[i][1]}%;z-index:${i+1};transform:rotate(${((i*37)%13-6).toFixed(0)}deg)"><span class="pin"></span><div class="th">${s.ph?`<img src="img/${s.ph}.jpg" alt="" loading="lazy">`:IC[s.i]}</div><span class="tag ${s.t}">${s.t==='t'?'SUMBER TERTULIS':'SUMBER BENDA'}</span><h4>${s.h}</h4></div>`).join('');
const opened=new Set();let zTop=20;
function openSrc(i){const s=SRC[i];opened.add(i);desk.children[i].classList.add('read');if(opened.size>=4)award('arsip',desk.children[i]);
 if(s.ph)openModal(photoModal(s.ph,`<hr style="border:0;border-top:1px solid var(--line)"><span style="font-size:12.5px;font-weight:800;color:var(--gold)">SUMBER BENDA</span><h4 style="margin-top:6px">${s.h}</h4>${s.b}`));
 else openModal(`<div class="mt"><button class="x" aria-label="Tutup">×</button><div style="width:64px;color:var(--red);margin-bottom:8px">${IC[s.i]}</div><span class="muted" style="font-weight:700">Sumber tertulis · ${s.s}</span><h3 style="margin-top:6px">${s.h}</h3>${s.b}</div>`,true)}
const deskMode=()=>desk.classList.toggle('grid',innerWidth<760);deskMode();addEventListener('resize',deskMode);
{let drag=null;
 desk.addEventListener('pointerdown',e=>{const p=e.target.closest('.paper');if(!p||desk.classList.contains('grid'))return;const r=p.getBoundingClientRect(),d=desk.getBoundingClientRect();drag={p,sx:e.clientX,sy:e.clientY,ox:r.left-d.left,oy:r.top-d.top,moved:false,rot:p.style.transform};p.setPointerCapture(e.pointerId);p.style.zIndex=++zTop});
 desk.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-drag.sx,dy=e.clientY-drag.sy;if(!drag.moved&&Math.hypot(dx,dy)<6)return;drag.moved=true;drag.p.classList.add('lift');const d=desk.getBoundingClientRect();
  const x=clamp(drag.ox+dx,-20,d.width-drag.p.offsetWidth+20),y=clamp(drag.oy+dy,-20,d.height-drag.p.offsetHeight+20);drag.p.style.left=x+'px';drag.p.style.top=y+'px';drag.p.style.transform=`rotate(${clamp(dx/30,-10,10).toFixed(1)}deg)`});
 const end=e=>{if(!drag)return;const p=drag.p;p.classList.remove('lift');if(!drag.moved)openSrc(+p.dataset.i);drag=null};
 desk.addEventListener('pointerup',end);desk.addEventListener('pointercancel',end);
 desk.addEventListener('click',e=>{const p=e.target.closest('.paper');if(p&&desk.classList.contains('grid'))openSrc(+p.dataset.i)});
 desk.addEventListener('keydown',e=>{const p=e.target.closest('.paper');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();openSrc(+p.dataset.i)}})}
$('#srcFilter').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;if(b.id==='deskTidy'){[...desk.children].forEach((p,i)=>{p.style.transition='left .6s,top .6s,transform .6s';p.style.left=((i%6)*16.4)+'%';p.style.top=(i<6?2:52)+'%';p.style.transform='rotate(0deg)';setTimeout(()=>p.style.transition='',650)});return}
 $$('#srcFilter .chip:not(#deskTidy)').forEach(c=>c.classList.toggle('on',c===b));[...desk.children].forEach(p=>p.classList.toggle('dim',b.dataset.f!=='all'&&p.dataset.t!==b.dataset.f))});

/* ================= GARIS WAKTU HORIZONTAL ================= */
const ERAS=['Berdiri','Ekspansi','Kejayaan','Kemunduran','Perang Aceh'];
const TL=[
 [1496,0,'Aceh didirikan','Ali Mughayat Syah mendirikan Aceh di bekas wilayah Lamuri. Saat itu Aceh masih kerajaan bawahan Pedir.',1],
 [1507,0,'Mughayat Syah dilantik sultan','Setelah menaklukkan Pedir, Daya, Lidie, dan Nakur (versi bahan ajar). Sumber lain menyebut tahun 1514.',1],
 [1511,0,'Malaka jatuh ke Portugis','Pedagang Muslim beralih ke pelabuhan Aceh. Peluang besar bagi Aceh.',0],
 [1520,0,'Lepas dari Pedir','Menurut SNI, Aceh melepaskan diri dari Pedir dan menguasai Daya pada tahun yang sama.',1],
 [1524,0,'Pedir dan Pasai ditaklukkan','Portugis yang menguasai Pasai sejak 1521 tersingkir. Kapal Portugis pimpinan Simão de Sousa Galvão diserang di bandar Aceh.',1],
 [1530,0,'Ali Mughayat Syah wafat','Wafat 7 Agustus 1530 dan dimakamkan di Kandang XII. Rencana menyerang Malaka (1529) batal.',1],
 [1537,1,'Al-Kahar naik takhta','Sultan Alauddin Ri\'ayat Syah al-Kahar (1537–1571) memperkuat angkatan perang dan perdagangan. Malaka dan Johor diserang pada 1537, 1547, dan 1568.',2],
 [1563,1,'Utusan ke Konstantinopel','Al-Kahar meminta bantuan Turki Utsmani melawan Portugis. Dua tahun kemudian datang teknisi dan meriam.',2],
 [1575,1,'Serangan ke Perak','Sultan Ali Ri\'ayat Syah menyerang Malaka (1573) dan Perak (1575, 1579), serta menjalin hubungan dengan Ratu Kalinyamat dari Jepara.',2],
 [1599,1,'Inggris dan Belanda datang','Cornelis de Houtman (Belanda) dan James Lancaster (Inggris) datang membeli lada pada masa Sultan Alauddin Ri\'ayat Syah Sayyid al-Mukammil.',2],
 [1607,2,'Iskandar Muda naik takhta','Awal puncak kejayaan Aceh di bidang politik, ekonomi, militer, diplomasi, dan agama.',3],
 [1629,2,'Serangan besar ke Malaka','Armada Aceh menggempur Portugis di Malaka, namun gagal. Malaka baru jatuh pada 1641, direbut VOC.',3],
 [1636,2,'Iskandar Muda wafat','Digantikan Iskandar Tsani (1636–1641). Nuruddin ar-Raniri tiba di Aceh dan kemudian menulis Bustanussalatin.',3],
 [1641,3,'Era sultanah dimulai','Iskandar Tsani wafat tanpa keturunan. Safiatuddin, putri Iskandar Muda, naik takhta. Wilayah Aceh mulai menyempit.',4],
 [1699,3,'Sultanah terakhir diturunkan','Kamalat Syah diturunkan dari takhta. Aceh lalu diperintah keturunan Arab dan Bugis (1699–1735) dan mulai runtuh.',4],
 [1873,4,'Perang Aceh pecah','Jenderal Köhler tewas ditembak di Masjid Raya pada 14 April 1873. Desember 1873 Belanda mendarat lagi.',5],
 [1874,4,'Banda Aceh diduduki','Januari 1874 Letjen J. van Swieten mengumumkan Banda Aceh dikuasai Belanda, tetapi Sultan dan Panglima Polim berhasil mengungsi.',5],
 [1880,4,'Belanda terdesak','Pasukan Aceh menang di Kampung Tunga, Jenderal Pel tewas. Pada 1880 Belanda merasa tidak aman dan mundur.',5],
 [1899,4,'Teuku Umar gugur','Teuku Umar gugur pada 11 Februari 1899. Cut Nyak Dien melanjutkan perlawanan.',5],
 [1903,4,'Sultan menyerah','Setelah istri dan anaknya ditangkap, Sultan Muhammad Daud Syah menyerah (10 Januari 1903). Panglima Polim menyusul pada 6 September 1903.',5],
 [1904,4,'Akhir perang besar','Perang terbuka berakhir, tetapi perlawanan gerilya terus berlangsung. Cut Nyak Dien diasingkan ke Sumedang (1906).',5]
];


const hs=$('#garis'),pin=$('#hsPin'),track=$('#tlTrack'),view=$('#hsView');
track.innerHTML=TL.map((e,i)=>`<article class="tc" data-i="${i}"><span class="era">${ERAS[e[1]]}</span><div class="y">${e[0]}</div><h4>${e[2]}</h4><p>${e[3]}</p><button class="tomap" data-era="${e[4]}">Lihat di peta →</button></article>`).join('');
$('#tlEras').innerHTML=ERAS.map((e,i)=>`<button class="chip" data-e="${i}">${e}</button>`).join('');
let maxShift=0,tlI=-1;const NOPIN=RM;
if(NOPIN)hs.classList.add('nopin');
function hsLayout(){maxShift=Math.max(0,track.scrollWidth-view.clientWidth);if(!NOPIN)hs.style.height=(pin.offsetHeight+maxShift*1.1+80)+'px'}
function tlActive(i){if(i===tlI)return;tlI=i;$('#tlYear').textContent=TL[i][0];$$('.tc',track).forEach((c,j)=>c.classList.toggle('on',j===i));$$('#tlEras .chip').forEach(c=>c.classList.toggle('on',+c.dataset.e===TL[i][1]))}
function hsScroll(){if(NOPIN)return;const top=hs.getBoundingClientRect().top-62,range=hs.offsetHeight-pin.offsetHeight,p=clamp(-top/range,0,1);track.style.transform=`translateX(${(-p*maxShift).toFixed(1)}px)`;$('#hsFill').style.width=(p*100)+'%';$('#hsShip').style.left=(p*100)+'%';
 const cx=view.clientWidth/2+p*maxShift;let best=0,bd=1e9;[...track.children].forEach((c,j)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-cx);if(d<bd){bd=d;best=j}});tlActive(best);if(p>.97)award('tl',track.children[TL.length-1])}
function tlGo(i){if(NOPIN){const c=track.children[i];view.scrollTo({left:c.offsetLeft-20,behavior:'auto'});tlActive(i);return}const c=track.children[i],p=clamp((c.offsetLeft+c.offsetWidth/2-view.clientWidth/2)/maxShift,0,1);const range=hs.offsetHeight-pin.offsetHeight;scrollTo({top:hs.offsetTop-62+p*range+2,behavior:'smooth'})}
$('#tlEras').addEventListener('click',e=>{const b=e.target.closest('.chip');b&&tlGo(TL.findIndex(t=>t[1]===+b.dataset.e))});
track.addEventListener('click',e=>{const m=e.target.closest('.tomap');if(m){goMap(+m.dataset.era);return}const c=e.target.closest('.tc');c&&tlGo(+c.dataset.i)});
if(NOPIN)view.addEventListener('scroll',()=>{const cx=view.scrollLeft+view.clientWidth/2;let best=0,bd=1e9;[...track.children].forEach((c,j)=>{const d=Math.abs(c.offsetLeft+c.offsetWidth/2-cx);if(d<bd){bd=d;best=j}});tlActive(best);if(view.scrollLeft+view.clientWidth>=track.scrollWidth-10)award('tl')});
hsLayout();addEventListener('resize',hsLayout);addEventListener('load',()=>{hsLayout();req()});document.fonts&&document.fonts.ready.then(()=>{hsLayout();req()});scrollFns.push(hsScroll);tlActive(0);

/* ================= SULTAN: KOIN ================= */
const SUL=[
 ['ع','Sultan Ali Mughayat Syah',1507,1530,'1507/1514–1530','Pendiri; disebut Raja Ibrahim oleh Portugis',['Melepaskan diri dari Pedir (1520) dan menaklukkan Daya.','Menaklukkan Pedir dan Samudra Pasai (1524), mengusir Portugis.','Menyiapkan serangan ke Malaka (1529), batal karena wafat 1530.'],1],
 ['ق','Sultan Alauddin Ri\'ayat Syah al-Kahar',1537,1571,'1537–1571','"Al-Kahar" berarti Yang Perkasa',['Mengembangkan angkatan perang dan perdagangan.','Menjalin hubungan dengan Turki, Abisinia, dan Mesir; utusan ke Konstantinopel 1563.','Menaklukkan Batak, Aru, Barus; menempatkan kerabat sebagai Sultan Barus, Sultan Aru (Ghori), dan Sultan Pariaman (Mughal).'],2],
 ['ر','Sultan Ali Ri\'ayat Syah',1571,1579,'± 1571–1579','Keturunan Sultan Pariaman',['Menyerang Malaka (1573) dan Perak (1575, 1579).','Menjalin hubungan dengan Ratu Kalinyamat dari Jepara.','Membawa Mansur, putra Sultan Perak, ke Aceh dan menikahkannya dengan putrinya.'],2],
 ['م','Sultan Alauddin Mansur Syah',1579,1585,'1579–1585','Sultan dari Perak',['Menurut Bustanussalatin: baik, jujur, dan mencintai ulama.','Banyak ulama berdatangan ke Aceh pada masa pemerintahannya.'],2],
 ['ل','Sultan Alauddin Ri\'ayat Syah Sayyid al-Mukammil',1589,1604,'1589–1604','Disebut "ibn Firman Syah" dalam SNI',['Menerima kedatangan Belanda (Cornelis de Houtman, 1599) dan Inggris (James Lancaster, 1599 dan 1602) untuk membeli lada.','Masa tampilnya Laksamana Keumalahayati, panglima armada laut perempuan.'],2],
 ['إ','Sultan Iskandar Muda',1607,1636,'1607–1636','Puncak kejayaan Aceh',['Wilayah meluas dari Deli sampai Semenanjung Malaya.','Menyusun Adat Makuta Alam; membangun militer terkuat di kawasan.','Diplomasi dengan Inggris, Belanda, Turki Utsmani, dan Prancis.'],3],
 ['ث','Sultan Iskandar Tsani',1636,1641,'1636–1641','Menantu Iskandar Muda, dari Pahang',['Mendukung ajaran Nuruddin ar-Raniri.','Masa ditulisnya Bustanussalatin (1637).','Wafat tanpa keturunan, 15 Februari 1641.'],3],
 ['ص','Sultanah Safiatuddin Syah',1641,1675,'1641–1675','Putri Iskandar Muda, sultanah pertama',['Memerintah 34 tahun di tengah menguatnya VOC.','Wilayah Aceh mulai terbatas.','Pelindung para ulama, termasuk Abdurrauf as-Singkili.'],4],
 ['د','Sultan Muhammad Daud Syah',1874,1903,'1874–1903','Sultan terakhir Aceh',['Naik takhta saat Perang Aceh berkecamuk.','Terus memimpin perlawanan dari pengungsian.','Menyerah pada 10 Januari 1903 setelah keluarganya ditangkap Belanda.'],5]
];


const Y0=1496,Y1=1904;
$('#coins').innerHTML=SUL.map((s,i)=>flipCard(`<div class="coin${s[1].startsWith('Sultanah')?' q':''}" aria-hidden="true">${s[0]}</div><div class="yrs">${s[4]}</div><h4>${s[1]}</h4><p class="muted" style="font-size:14px;margin:0">${s[5]}</p>`,`<h4 style="font-size:18px">${s[1]}</h4><ul>${s[6].map(x=>`<li>${x}</li>`).join('')}</ul><div class="span-bar"><i style="left:${((s[2]-Y0)/(Y1-Y0)*100).toFixed(1)}%;width:${Math.max(1.5,(s[3]-s[2])/(Y1-Y0)*100).toFixed(1)}%"></i></div><div class="span-lbl"><span>1496</span><span>1904</span></div><button class="btn sm" data-era="${s[7]}">Lihat di peta</button>`,`data-grp="coin" data-k="${i}"`)).join('');
watch($('#coins'));
$('#coins').addEventListener('click',e=>{const b=e.target.closest('button[data-era]');if(b){e.stopPropagation();goMap(+b.dataset.era)}});

/* ================= KEJAYAAN: ADEGAN ================= */
const KJ=[
 ['Wilayah & politik','makamim','<p>Iskandar Muda menundukkan daerah-daerah di sepanjang <b>pesisir timur dan barat Sumatra</b>. Di Semenanjung Malaya, <b>Johor</b> diserang lalu mengakui kekuasaan Aceh. Menurut kajian sejarawan Denys Lombard, Aceh menguasai Deli (±1612), Johor (1613), Pahang (1618), Kedah (1619), dan Perak (1620).</p><p>Portugis di Malaka terus-menerus diancam dan diserang, meskipun Malaka baru runtuh sebagai pusat dagang pada 1641 oleh VOC Belanda.</p><button class="btn red sm" data-era="3">Lihat ekspansinya di peta</button>'],
 ['Militer','indrapatra','<p>Iskandar Muda sangat memperhatikan <b>kestabilan dan ketahanan</b> kerajaannya. Ia membentuk militer yang kuat, dengan armada kapal perang dan pasukan gajah, sehingga Aceh dianggap <b>kesultanan terkuat</b> pada masanya.</p><p>Tradisi angkatan laut Aceh sudah kuat sebelumnya: Al-Kahar mendatangkan teknisi dan meriam dari Turki, dan pada 1599 <b>Laksamana Keumalahayati</b> memimpin armada Aceh menghadapi kapal Belanda pimpinan Cornelis de Houtman, yang tewas dalam bentrokan itu.</p>'],
 ['Ekonomi','cap','<p>Aceh berkembang menjadi <b>pelabuhan perdagangan yang besar</b>. Komoditasnya melimpah: rempah-rempah, lada, dan timah dari Semenanjung Malaya, juga beras, emas, perak, tekstil, porselen, dan minyak wangi.</p><p>Iskandar Muda diberitakan sebagai raja terkaya dari keuntungan perdagangan dan pajak. Surat-surat resmi kerajaan disahkan dengan stempel <b>Cap Sikureueng</b>.</p><button class="btn red sm" data-go="ekonomi">Main game syahbandar →</button>'],
 ['Diplomasi','cakradonya','<p>Iskandar Muda terkenal piawai berdiplomasi, tidak hanya dengan kerajaan di Nusantara tetapi juga dengan <b>Inggris, Belanda, Turki Utsmani, dan Prancis</b>. Hubungan dengan Timur Tengah makin ditingkatkan, dan perdagangan meluas hingga Afrika, India, Cina, dan Jepang.</p><p>Salah satu buktinya, surat Iskandar Muda kepada Raja Inggris James I (1615) yang berhias emas masih tersimpan di Perpustakaan Bodleian, Oxford.</p><button class="btn red sm" data-era="w">Lihat jaringan diplomasinya</button>'],
 ['Hukum & budaya','gunongan','<p>Disusun undang-undang tata pemerintahan bernama <b>Adat Makuta Alam</b>, ditulis dengan huruf Arab dalam bentuk syair Melayu. Aceh memiliki sistem birokrasi yang baik.</p><p>Iskandar Muda mendukung perkembangan agama yang diajarkan para ulama, terutama <b>tasawuf Wujudiyah</b> yang diajarkan Hamzah Fansuri. Peninggalan masa ini antara lain Gunongan di taman istana.</p>']
];


const KJH=[[370,200,'Wilayah'],[345,275,'Militer'],[618,310,'Ekonomi'],[930,250,'Diplomasi'],[130,170,'Hukum & budaya']];
$('#kjHot').innerHTML=KJH.map((h,i)=>`<g class="kjh" data-k="${i}" tabindex="0" role="button" aria-label="${KJ[i][0]}"><circle class="r" cx="${h[0]}" cy="${h[1]}" r="16"/><circle class="c" cx="${h[0]}" cy="${h[1]}" r="10"/><text x="${h[0]}" y="${h[1]-20}" text-anchor="middle">${h[2]}</text></g>`).join('');
$('#kjChips').innerHTML=KJ.map(k=>`<span>${k[0]}</span>`).join('');
{const ks=$('#kjScene svg');const kjFit=()=>{const w=ks.clientWidth||700,k=1000/w;$$('.kjh',ks).forEach(g=>{$('.c',g).setAttribute('r',Math.max(10,11*k));$('.r',g).setAttribute('r',Math.max(16,17*k));const t=$('text',g);t.style.display=w<560?'none':'';t.style.fontSize=(13*k)+'px';t.setAttribute('y',+$('.c',g).getAttribute('cy')-Math.max(20,20*k))})};new ResizeObserver(kjFit).observe(ks);kjFit()}
const kjSeen=new Set();
function kjOpen(i){kjSeen.add(i);$$('.kjh').forEach(g=>{g.classList.toggle('on',+g.dataset.k===i);if(kjSeen.has(+g.dataset.k))g.classList.add('seen')});const k=KJ[i];
 $('#kjPanel').innerHTML=`<div class="sp-img" data-ph="${k[1]}"><img src="img/${k[1]}.jpg" alt="${PH[k[1]].t}"></div><span class="muted" style="font-size:13px;font-weight:800">${kjSeen.size} dari 5 dijelajahi</span><h3 style="margin:4px 0 8px">${k[0]}</h3><div style="font-size:15.5px">${k[2]}</div>`;
 if(kjSeen.size>=5)award('kj',$('#kjPanel'));if(innerWidth<900)$('#kjPanel').scrollIntoView({behavior:RM?'auto':'smooth',block:'nearest'})}
$('#kjHot').addEventListener('click',e=>{const g=e.target.closest('.kjh');g&&kjOpen(+g.dataset.k)});
$('#kjHot').addEventListener('keydown',e=>{const g=e.target.closest('.kjh');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();kjOpen(+g.dataset.k)}});
$('#kjPanel').addEventListener('click',e=>{const b=e.target.closest('[data-era]');if(!b)return;b.dataset.era==='w'?goMap(3,'w'):goMap(+b.dataset.era)});

/* ================= EKONOMI: MUAT KAPAL ================= */
const GOODS=[['Lada','e'],['Kapur barus','e'],['Kayu cendana','e'],['Damar','e'],['Emas','e'],['Gading','e'],['Getah perca','e'],['Sutra','e'],['Lilin','e'],['Bunga lawang','e'],['Beras','i'],['Guci','i'],['Gula','i'],['Kurma','i'],['Anggur','i'],['Besi','i'],['Timah putih & hitam','i'],['Tekstil katun','i'],['Kain batik mori','i'],['Pinggan & mangkuk','i'],['Kipas','i'],['Kertas','i'],['Air mawar','i']];


let g2={};
const crates=$('#crates');
function g2Reset(){g2={list:shuffle(GOODS).slice(0,12),ok:0,no:0,sel:null};crates.innerHTML=g2.list.map((g,i)=>`<button class="crt" data-i="${i}">${g[0]}</button>`).join('');$('#holdE').innerHTML='';$('#holdI').innerHTML='';$$('.shipzone').forEach(z=>z.classList.remove('sail','got'));$('#g2Fb').textContent='';$('#g2Fb').className='fb-line';g2Upd()}
function g2Upd(){$('#g2Ok').textContent=g2.ok;$('#g2No').textContent=g2.no;$('#g2Left').textContent=crates.children.length}
function g2Place(c,t){const g=g2.list[+c.dataset.i],ok=g[1]===t,z=$(`.shipzone[data-t="${g[1]}"]`);
 if(ok){g2.ok++;c.remove();(t==='e'?$('#holdE'):$('#holdI')).insertAdjacentHTML('beforeend',`<span>${g[0]}</span>`);z.classList.remove('got');void z.offsetWidth;z.classList.add('got');$('#g2Fb').className='fb-line ok';$('#g2Fb').textContent=`Tepat! ${g[0]} ${t==='e'?'diekspor dari':'diimpor ke'} Aceh.`}
 else{g2.no++;c.classList.remove('shake');void c.offsetWidth;c.classList.add('shake');$('#g2Fb').className='fb-line bad';$('#g2Fb').textContent=`Belum tepat: ${g[0]} justru ${g[1]==='e'?'diekspor dari':'diimpor ke'} Aceh. Coba kapal satunya.`}
 c.classList.remove('sel');g2.sel=null;g2Upd();
 if(!crates.children.length){$$('.shipzone').forEach(z=>z.classList.add('sail'));const pct=Math.round(g2.ok/(g2.ok+g2.no)*100);$('#g2Fb').className='fb-line ok';$('#g2Fb').innerHTML=`Semua peti termuat dan kapal berlayar! Ketepatanmu <b>${pct}%</b>. ${pct>=80?'Kamu syahbandar andal!':'Ingat: Aceh mengekspor hasil hutan, tambang, dan rempah; mengimpor pangan dan barang jadi.'}`;award('kapal',$('.ships'));if(pct>=80)confetti()}}
{let dr=null;
 crates.addEventListener('pointerdown',e=>{const c=e.target.closest('.crt');if(!c)return;const r=c.getBoundingClientRect();dr={c,sx:e.clientX,sy:e.clientY,ox:e.clientX-r.left,oy:e.clientY-r.top,moved:false,clone:null};c.setPointerCapture(e.pointerId)});
 crates.addEventListener('pointermove',e=>{if(!dr)return;if(!dr.moved&&Math.hypot(e.clientX-dr.sx,e.clientY-dr.sy)<7)return;
  if(!dr.moved){dr.moved=true;dr.clone=dr.c.cloneNode(true);dr.clone.classList.add('drag');document.body.appendChild(dr.clone);dr.c.classList.add('ghost')}
  dr.clone.style.left=(e.clientX-dr.ox)+'px';dr.clone.style.top=(e.clientY-dr.oy)+'px';const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('.shipzone');$$('.shipzone').forEach(s=>s.classList.toggle('over',s===z))});
 const end=e=>{if(!dr)return;const {c,clone,moved}=dr;dr=null;$$('.shipzone').forEach(s=>s.classList.remove('over'));
  if(!moved){$$('.crt').forEach(x=>x.classList.toggle('sel',x===c&&!c.classList.contains('sel')));g2.sel=c.classList.contains('sel')?c:null;if(g2.sel){$('#g2Fb').className='fb-line';$('#g2Fb').textContent=`"${g2.list[+c.dataset.i][0]}" dipilih. Sekarang ketuk kapalnya.`}return}
  const z=document.elementFromPoint(e.clientX,e.clientY)?.closest('.shipzone');clone.remove();c.classList.remove('ghost');if(z)g2Place(c,z.dataset.t)};
 crates.addEventListener('pointerup',end);crates.addEventListener('pointercancel',end);
 $('.ships').addEventListener('click',e=>{const z=e.target.closest('.shipzone');if(z&&g2.sel)g2Place(g2.sel,z.dataset.t);else if(z&&crates.children.length){$('#g2Fb').className='fb-line';$('#g2Fb').textContent='Pilih atau seret sebuah peti dulu.'}});
 $('.ships').addEventListener('keydown',e=>{const z=e.target.closest('.shipzone');if(z&&g2.sel&&(e.key==='Enter'||e.key===' ')){e.preventDefault();g2Place(g2.sel,z.dataset.t)}});
 crates.addEventListener('keydown',e=>{const c=e.target.closest('.crt');if(c&&(e.key==='Enter'||e.key===' ')){e.preventDefault();$$('.crt').forEach(x=>x.classList.toggle('sel',x===c));g2.sel=c;$('#g2Fb').textContent=`"${g2.list[+c.dataset.i][0]}" dipilih. Tekan Tab ke kapal, lalu Enter.`}})}
$('#g2Reset').onclick=g2Reset;g2Reset();

/* ================= SOSIAL ================= */
const tug=$('#tug');
function tugMsg(){const v=+tug.value;$('#knot').style.left=v+'%';$('.crew.a').style.transform=`translateX(${(50-v)*-.3}px)`;$('.crew.b').style.transform=`translateX(${(v-50)*.3}px)`;
 $('#tugMsg').innerHTML=v<30?'<b style="color:var(--gold)">Bangsawan terlalu dominan.</b> Ulama merasa tersisih, persaingan berebut pengaruh memanas dan masyarakat terbelah.':v>70?'<b style="color:var(--ok)">Ulama terlalu dominan.</b> Bangsawan merasa kedudukannya terancam; perebutan kekuasaan antara teuku dan tengku menjadi salah satu sebab kemunduran Aceh.':'<b>Seimbang dan bersatu.</b> Ketika bangsawan dan ulama bekerja sama, Aceh kuat. Itulah sebabnya Belanda kelak berusaha memecah keduanya.'}
tug.oninput=tugMsg;tugMsg();
const ULAMA=[
 ['Hamzah Fansuri','Penyair sufi dari Fansur (Barus), berkarya sekitar akhir abad ke-16 hingga masa Iskandar Muda.','Tabyan Fi Ma\'rifati al-Adyan','Syair Perahu, Asrar al-Arifin, Syarab al-Asyiqin. Pelopor ajaran Wujudiyah dan sastra sufi Melayu.'],
 ['Syamsuddin as-Sumatrani','Murid Hamzah Fansuri dan ulama berpengaruh di istana Iskandar Muda.','Mi\'raj al-Muhakikin al-Iman','Mir\'at al-Mu\'minin. Mengembangkan ajaran Wujudiyah hingga ke Semenanjung Melayu.'],
 ['Nuruddin ar-Raniri','Ulama dari Ranir (Gujarat, India) yang tiba di Aceh sekitar 1636 dan didukung Iskandar Tsani.','Sirat al-Mustaqim','Bustanussalatin ("Taman Raja-Raja"), berisi silsilah sultan, adat Aceh, dan ajaran Islam.'],
 ['Abdurrauf as-Singkili','Ulama dari Singkil (± 1615–1693), mufti masa para sultanah; dikenal juga sebagai Syiah Kuala.','Mi\'raj al-Tulabb Fi Fashil','Mir\'at at-Tullab dan Tarjuman al-Mustafid, tafsir Al-Qur\'an lengkap pertama dalam bahasa Melayu.']
];


$('#ulamaCards').innerHTML=ULAMA.map((u,i)=>flipCard(`<div class="sil" style="margin-bottom:10px"><svg viewBox="0 0 100 100"><use href="#av-m"/></svg></div><h4>${u[0]}</h4><p class="muted" style="font-size:14.5px;margin:0">${u[1]}</p>`,`<span style="font-size:13px;opacity:.85">Karya menurut buku ajar</span><h4>${u[2]}</h4><span style="font-size:13px;opacity:.85">Karya lain yang terkenal</span><p style="font-size:14.5px;margin:2px 0 0">${u[3]}</p>`,`style="min-height:300px" data-grp="ulama" data-k="${i}"`)).join('');
watch($('#ulamaCards'));
const TSW=['<h4>Wujudiyah (Wahdatul Wujud)</h4><p>Pemikiran tasawuf mistiko-filosofis yang diajarkan <b>Hamzah Fansuri</b> dan <b>Syamsuddin as-Sumatrani</b>, dipengaruhi ajaran Ibnu Arabi dan al-Jili. Didukung Sultan Iskandar Muda dan menyebar hingga Semenanjung Melayu.</p>','<h4>Wahdatul Syuhud (neosufisme)</h4><p><b>Nuruddin ar-Raniri</b> tiba di Aceh sekitar 1636 dan didukung <b>Sultan Iskandar Tsani</b>. Menurut sejarawan Azyumardi Azra, ajarannya adalah <b>neosufisme</b> yang menitikberatkan syariat Islam. Ajaran Wujudiyah pun terdesak. Pengikutnya antara lain Abdurrauf as-Singkili dan Muhammad Yusuf al-Makassari.</p>'];


$('#tsw').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#tsw button').forEach(x=>x.classList.toggle('on',x===b));$('#tswOut').innerHTML=TSW[b.dataset.k]});$('#tswOut').innerHTML=TSW[0];
const Q=[
 ['Taj al-Alam Safiatuddin Syah','1641–1675','Putri Iskandar Muda dan janda Iskandar Tsani. Sejak masanya daerah kekuasaan Aceh mulai terbatas. Ia wafat 23 Oktober 1675. Atas permintaannya, Abdurrauf as-Singkili menulis kitab hukum Mir\'at at-Tullab.'],
 ['Nurul Alam Naqiatuddin Syah','1675–1678','Pada masanya Masjid Baiturrahman dan istana terbakar, seperti dikisahkan Bustanussalatin dan dibenarkan Daghregister 1677. Memerintah hanya dua tahun; wafat 22 Januari 1678.'],
 ['Inayat Syah Zakiatuddin Syah','1678–1688','Putri Muhammad Syah. Memerintah sepuluh tahun hingga wafat pada 3 Oktober 1688.'],
 ['Kamalat Syah','1688–1699','Pengangkatan kembali sultan perempuan menimbulkan ketidaksenangan golongan penentang. Ia diturunkan dari takhta pada Oktober 1699; Aceh lalu diperintah keturunan Arab dan Bugis.']
];


$('#queens').innerHTML=Q.map((q,i)=>`<button class="queen tilt rv" data-i="${i}"><svg class="crown" viewBox="0 0 40 28"><use href="#crown" fill="currentColor"/></svg><b>${q[0]}</b><span>${q[1]}</span></button>`).join('');
watch($('#queens'));
$('#queens').addEventListener('click',e=>{const b=e.target.closest('.queen');if(!b)return;$$('#queens .queen').forEach(x=>x.classList.toggle('on',x===b));const q=Q[b.dataset.i];$('#qInfo').innerHTML=`<b style="font-family:var(--fd);font-size:20px;color:#ffd76a">${q[0]} (${q[1]})</b><p style="margin:6px 0 0">${q[2]}</p>`});

/* ================= MENARA ================= */
const TW=[
 ['Belanda makin kuat','Kekuasaan Belanda di Sumatra dan Selat Malaka makin menguat: Malaka direbut VOC (1641), lalu Minangkabau, Siak, Tapanuli dan Mandailing, Deli, serta Bengkulu jatuh ke tangan Belanda. Jalur dagang dan sekutu Aceh pun hilang.'],
 ['Perebutan kekuasaan','Golongan bangsawan (teuku) dan golongan ulama (tengku) bersaing berebut kekuasaan dan pengaruh di masyarakat.'],
 ['Pertikaian aliran agama','Di antara para ulama sendiri terjadi pertikaian karena perbedaan aliran. Bahan ajar menyebut aliran Syiah dan Sunni; SNI mencatat pertentangan ajaran Wujudiyah dan Wahdatul Syuhud.'],
 ['Wilayah menyempit','Tidak ada lagi penguasa sekuat Iskandar Muda. Sejak masa Sultanah Safiatuddin, daerah kekuasaan Aceh mulai terbatas.'],
 ['Pergolakan takhta','Penentangan terhadap sultanah berujung diturunkannya Kamalat Syah (1699). Pergantian dinasti Arab dan Bugis (1699–1735) menandai awal keruntuhan sejak abad ke-18.']
];


{const tw=$('#tower');tw.innerHTML='<div class="base"></div>'+TW.map((t,i)=>`<button class="blk" data-i="${i}" style="--w:${88-i*7}%">${t[0]}</button>`).join('')+'<div class="roof" aria-hidden="true"></div>';
 let out=0;tw.addEventListener('click',e=>{const b=e.target.closest('.blk');if(!b||b.classList.contains('out'))return;b.classList.add('out');out++;tw.animate&&!RM&&tw.animate([{transform:'rotate(0)'},{transform:`rotate(${out%2?2:-2}deg)`},{transform:'rotate(0)'}],{duration:500});const t=TW[b.dataset.i];
  $('#twInfo').innerHTML=`<span class="num">Faktor ${out} dari ${TW.length}</span><h3 style="margin:6px 0">${t[0]}</h3><p style="margin:0">${t[1]}</p>`;
  if(out===TW.length){setTimeout(()=>{tw.classList.add('fall');setTimeout(()=>tw.classList.add('gone'),650);award('tower',tw);$('#twInfo').insertAdjacentHTML('beforeend',`<p style="margin-top:14px;padding:12px;border-radius:12px;background:var(--paper)"><b>Menara runtuh.</b> Aceh tetap berdiri sebagai kesultanan hingga abad ke-19, tetapi kekuatannya jauh merosot, sampai Belanda menyerbu pada 1873.</p><button class="btn line sm" id="twReset">Bangun ulang menara</button>`);$('#twReset').onclick=()=>{tw.classList.remove('fall','gone');$$('.blk',tw).forEach(x=>x.classList.remove('out'));out=0;$('#twInfo').innerHTML='<span class="num">Ketuk balok mana saja</span><p class="muted" style="margin:6px 0 0">Setiap balok adalah satu faktor kemunduran.</p>'}},700)}})}

/* ================= PERANG: SCROLLY ================= */
const PB=[
 ['1873','Ekspedisi I','kohler','<p>Belanda menyatakan perang pada <b>26 Maret 1873</b> dan mendaratkan pasukan. Pertempuran sengit terjadi di sekitar Masjid Raya Baiturrahman. Pada <b>14 April 1873</b> panglima Belanda, <b>Jenderal J.H.R. Köhler</b>, tewas ditembak. Pasukan Belanda mundur.</p>'],
 ['1873–1874','Ekspedisi II','peta1873','<p>Pada <b>9 Desember 1873</b> Belanda mendarat lagi dengan pasukan lebih besar. Sultan bersama putranya yang masih kecil, keluarganya, dan <b>Panglima Polim</b> berhasil mengungsi.</p><p>Pada <b>Januari 1874</b> Letnan Jenderal <b>J. van Swieten</b> mengumumkan bahwa Banda Aceh telah dikuasai Hindia Belanda. Namun kenyataannya perlawanan terus berlanjut.</p>'],
 ['1874–1884','Perlawanan rakyat','gunongan1900','<p>Serangan pasukan Aceh dipimpin para <b>uleebalang dan ulama</b>: Panglima Polim, Habib Abdurrahman, Teuku Cik Di Tiro, serta Teuku Umar bersama istrinya, Cut Nyak Dien.</p><p>Di <b>Kampung Tunga</b> pasukan Aceh mengalahkan Belanda hingga Jenderal Pel tewas. Pada <b>1880</b> Belanda merasa tidak aman lalu mundur. Tahun 1884 mereka kembali menyerang, tetapi pengerahan pasukan besar tak kunjung berhasil.</p>'],
 ['1890-an','Siasat baru','',`<p>Belanda mengubah politiknya atas nasihat <b>Snouck Hurgronje</b>: memisahkan bangsawan dan ulama. Satu per satu pemimpin Aceh jatuh, seperti Teuku Cik Di Tiro.</p><p><b>Teuku Umar</b> sempat berpura-pura bekerja sama dengan Belanda (1893), lalu kembali berbalik melawan sambil membawa senjata dan bergabung dengan Panglima Polim. Sejak 1898 serangan Belanda makin mendesak; Teuku Umar gugur pada <b>11 Februari 1899</b>.</p>`],
 ['1902–1906','Akhir perang besar','peucut','<p>Istri dan anak Sultan ditangkap pada <b>26 November 1902</b>. Akhirnya <b>Sultan Muhammad Daud Syah menyerah</b> dan menandatangani perjanjian perdamaian pada <b>10 Januari 1903</b>. Panglima Polim ditangkap bersama istrinya pada <b>6 September 1903</b>.</p><p>Perang besar berakhir pada 1904, tetapi perlawanan gerilya masih berlanjut. <b>Cut Nyak Dien</b> ditangkap dan diasingkan ke Sumedang, Jawa Barat, pada 1906.</p>']
];


$('#warSteps').innerHTML=PB.map((p,i)=>`<article class="wstep" data-i="${i}"><span class="ws-n">Babak ${i+1} dari ${PB.length} · ${p[0]}</span><h3>${p[1]}</h3>${p[3]}${i===4?'<button class="btn ghost sm" data-era="5" style="align-self:flex-start">Lihat wilayah perang di peta</button>':''}</article>`).join('');
let warI=-1;const warBox=$('#warBox'),wp=$('#warPhoto');
function warSet(i){if(i===warI)return;warI=i;warBox.className='war-box s'+i;$('#warYear').textContent=PB[i][0];$$('.wstep').forEach(s=>s.classList.toggle('on',+s.dataset.i===i));
 const k=PB[i][2];if(k){wp.classList.add('hide');setTimeout(()=>{$('#warImg').src=`img/${k}.jpg`;$('#warImg').alt=PH[k].t;$('#warCap').textContent=PH[k].t;wp.dataset.ph=k;wp.classList.remove('hide')},RM?0:350)}else wp.classList.add('hide');
 if(i===PB.length-1)award('war',$('.wstep[data-i="4"]'))}
const wObs=new IntersectionObserver(es=>es.forEach(en=>{if(en.isIntersecting)warSet(+en.target.dataset.i)}),{rootMargin:innerWidth<860?'-50% 0px -30% 0px':'-45% 0px -45% 0px'});
$$('.wstep').forEach(s=>wObs.observe(s));warSet(0);
$('#warSteps').addEventListener('click',e=>{const m=e.target.closest('[data-era]');m&&goMap(5)});
$('#splitBtn').onclick=()=>{const s=$('#split'),b=s.classList.toggle('broken');$('#splitBtn').textContent=b?'Satukan kembali':'Jalankan siasat Belanda';$('#splitTxt').textContent=b?'Bangsawan dan ulama terpecah. Belanda merangkul sebagian uleebalang, sementara ulama yang memimpin Perang Sabil diburu. Perlawanan Aceh melemah.':'Selama bangsawan dan ulama bersatu, perlawanan Aceh sangat sulit dipatahkan.'};
const TOK=[
 ['av-m','Teuku Umar','Bangsawan, Meulaboh','Pemimpin perlawanan yang cerdik. Pada 1893 berpura-pura bekerja sama dengan Belanda untuk mendapatkan senjata, lalu berbalik melawan. Gugur di Meulaboh pada 11 Februari 1899. Pahlawan Nasional Indonesia.'],
 ['av-f','Cut Nyak Dien','Istri Teuku Umar','Berjuang bersama suaminya dan melanjutkan perang gerilya setelah Teuku Umar gugur. Ditangkap Belanda lalu diasingkan ke Sumedang (1906) hingga wafat. Pahlawan Nasional Indonesia.'],
 ['av-m','Panglima Polim','Panglima Aceh','Mengawal Sultan mengungsi saat Belanda menduduki Banda Aceh (1873–1874), kemudian bergabung dengan Teuku Umar. Ditangkap bersama istrinya pada 6 September 1903.'],
 ['av-m','Teuku Cik Di Tiro','Ulama, Tiro (Pidie)','Ulama yang memimpin pasukan Perang Sabil dan mengobarkan semangat jihad melawan Belanda. Termasuk pemimpin yang jatuh setelah Belanda menjalankan siasat pecah belah. Pahlawan Nasional Indonesia.'],
 ['av-m','Habib Abdurrahman','Ulama dan pemimpin awal perang','Salah satu pemimpin serangan pasukan Aceh pada tahun-tahun awal Perang Aceh, sebelum akhirnya menyerah kepada Belanda.'],
 ['av-m','Sultan Muhammad Daud Syah','Sultan terakhir','Memimpin perlawanan dari pengungsian. Menyerah pada 10 Januari 1903 setelah istri dan anaknya ditangkap Belanda.']
];


$('#tokoh').innerHTML=TOK.map(t=>flipCard(`<div class="hero-fig"><div class="sil"><svg viewBox="0 0 100 100"><use href="#${t[0]}"/></svg></div><div><h4 style="margin:0">${t[1]}</h4><span class="muted" style="font-size:14px">${t[2]}</span></div></div>`,`<h4>${t[1]}</h4><p style="font-size:14.8px;margin:0">${t[3]}</p>`,'style="min-height:220px"')).join('');
watch($('#tokoh'));

/* ================= PETA INTERAKTIF ================= */
const COL={lawan:'#a5161d',pusat:'#a5161d',takluk:'#d99a00',serang:'#e2401c',eropa:'#2a63a8',info:'#5b6b74'};
const TYPEN={lawan:'Basis perlawanan Aceh',pusat:'Pusat kerajaan',takluk:'Ditaklukkan / di bawah pengaruh Aceh',serang:'Sasaran serangan Aceh',eropa:'Dikuasai bangsa Eropa',info:'Kerajaan / tempat lain'};
const MERA=[
 {n:'Sebelum Aceh',y:'Abad ke-13 – 1511',d:'Pesisir utara Sumatra sudah ramai oleh kerajaan pelabuhan di jalur pelayaran Selat Malaka.',vb:[0,0,1000,1000],lane:1,m:[
  ['lamuri','Lamuri (Lambri)','info','Disebut berita Cina Chau Ju-Kua dan Negarakertagama; pada abad ke-13–14 di bawah Sriwijaya dan Majapahit. Kelak menjadi tempat berdirinya Aceh.','t'],
  ['pidie','Pedir (Pidie)','info','Kerajaan yang semula membawahi Aceh.'],
  ['pasai','Samudra Pasai','info','Kerajaan Islam pertama di Nusantara; surut sejak diserang Majapahit sekitar 1350.','b'],
  ['barus','Barus (Fansur)','info','Bandar kapur barus yang sudah disebut para pelayar Arab sejak abad ke-9.'],
  ['malaka','Malaka','eropa','Bandar terbesar Asia Tenggara; jatuh ke tangan Portugis pada 1511.']],r:[]},
 {n:'Berdiri',y:'1496 – 1530',d:'Ali Mughayat Syah membangun kekuatan Aceh dan menyatukan kerajaan-kerajaan di ujung utara Sumatra.',vb:[60,120,520,520],m:[
  ['banda','Banda Aceh','pusat','Didirikan 1496 di bekas Lamuri; Mughayat Syah dilantik sultan 1507 (versi lain 1514).','t'],
  ['daya','Daya','takluk','Dikuasai Aceh pada 1520, tahun Aceh melepaskan diri dari Pedir.','b'],
  ['pidie','Pedir (Pidie)','takluk','Ditaklukkan pada 1524 (SNI); bahan ajar menyebut Pedir ditaklukkan sebelum 1507.'],
  ['pasai','Samudra Pasai','takluk','Dikuasai Portugis sejak 1521, lalu ditaklukkan Aceh pada 1524.'],
  ['malaka','Malaka (Portugis)','eropa','Rencana serangan Aceh tahun 1529 batal karena Ali Mughayat Syah wafat pada 1530.']],r:[['banda','daya','takluk'],['banda','pidie','takluk'],['banda','pasai','takluk']]},
 {n:'Ekspansi',y:'1537 – 1607',d:'Al-Kahar dan para penerusnya memperluas wilayah dan terus menyerang Portugis di Malaka dengan bantuan meriam Turki.',vb:[0,0,1000,1000],m:[
  ['banda','Bandar Aceh','pusat','Pusat kekuatan; menjalin hubungan dengan Turki Utsmani, Mesir, dan Abisinia.','t'],
  ['aru','Aru','takluk','Ditaklukkan Al-Kahar; putranya menjadi Sultan Aru bergelar Sultan Ghori.'],
  ['batak','Tanah Batak','takluk','Ditaklukkan pada masa Al-Kahar.'],
  ['barus','Barus','takluk','Diperintah ipar Al-Kahar dengan gelar Sultan Barus.','l'],
  ['pariaman','Pariaman','takluk','Putra Al-Kahar menjadi Sultan Pariaman bergelar Sultan Mughal.','l'],
  ['malaka','Malaka (Portugis)','serang','Diserang pada 1537, 1547, 1568, dan 1573.'],
  ['johor','Johor','serang','Diserang pada 1537, 1547, dan 1568.'],
  ['perak','Perak','serang','Diserang pada 1575 dan 1579; Sultan Ahmad gugur, putranya Mansur kelak menjadi Sultan Aceh.']],
  r:[['banda','aru','takluk'],['banda','barus','takluk'],['banda','pariaman','takluk'],['banda','malaka','serang'],['banda','johor','serang'],['banda','perak','serang']]},
 {n:'Kejayaan',y:'1607 – 1636',d:'Masa Iskandar Muda: wilayah Aceh membentang dari Deli sampai Semenanjung Malaya.',vb:[0,0,1000,1000],zone:1,m:[
  ['banda','Banda Aceh','pusat','Ibu kota bandar internasional; Iskandar Muda raja terkaya dari dagang dan pajak.','t'],
  ['aru','Deli (Aru)','takluk','Ditundukkan sekitar 1612.'],
  ['johor','Johor','takluk','Diserang (1613) lalu mengakui kekuasaan Aceh.'],
  ['pahang','Pahang','takluk','Ditaklukkan 1618; asal permaisuri Putri Pahang dan Sultan Iskandar Tsani.'],
  ['kedah','Kedah','takluk','Ditaklukkan 1619.'],
  ['perak','Perak','takluk','Ditaklukkan 1620; kaya timah.'],
  ['barus','Barus','takluk','Pesisir barat Sumatra dikuasai Aceh: pusat kapur barus.','l'],
  ['pariaman','Pariaman','takluk','Pesisir barat Sumatra: pelabuhan lada di bawah Aceh.','l'],
  ['malaka','Malaka (Portugis)','serang','Terus diancam; serangan besar armada Aceh pada 1629 gagal.']],
  r:[['banda','aru','takluk'],['banda','johor','takluk'],['banda','pahang','takluk'],['banda','kedah','takluk'],['banda','perak','takluk'],['banda','malaka','serang']]},
 {n:'Kemunduran',y:'1641 – 1873',d:'Wilayah Aceh menyempit, sementara Belanda menguasai satu per satu daerah di sekitarnya.',vb:[0,0,1000,1000],m:[
  ['banda','Aceh','pusat','Wilayah makin terbatas sejak masa Sultanah Safiatuddin; persaingan teuku dan tengku melemahkan kerajaan.','t'],
  ['malaka','Malaka (VOC)','eropa','Direbut VOC Belanda dari Portugis pada 1641.'],
  ['minang','Minangkabau','eropa','Jatuh ke tangan Belanda.'],
  ['siak','Siak','eropa','Jatuh ke tangan Belanda.'],
  ['tapanuli','Tapanuli dan Mandailing','eropa','Jatuh ke tangan Belanda.'],
  ['aru','Deli','eropa','Jatuh ke tangan Belanda.'],
  ['bengkulu','Bengkulu','eropa','Jatuh ke tangan Belanda.']],r:[]},
 {n:'Perang Aceh',y:'1873 – 1904',d:'Peta diperbesar ke wilayah Aceh. Perang terlama melawan Belanda; Cut Nyak Dien akhirnya diasingkan jauh ke Sumedang, Jawa Barat.',vb:[100,165,200,200],m:[
  ['banda','Kutaraja (diduduki Belanda)','eropa','Masjid Raya: Jenderal Köhler tewas 14 April 1873. Keraton diduduki Januari 1874. Kini ada Kerkhof Peucut, makam serdadu Belanda.','r'],
  ['indrapuri','Aceh Besar (pedalaman)','lawan','Pusat perlawanan para uleebalang dan ulama setelah Kutaraja diduduki; Sultan dan Panglima Polim mengungsi ke pedalaman.','b'],
  ['tiro','Tiro (Pidie)','lawan','Basis Teuku Cik Di Tiro, ulama pemimpin Perang Sabil.'],
  ['meulaboh','Meulaboh','lawan','Wilayah Teuku Umar; ia gugur di sini pada 11 Februari 1899.']],r:[['banda','indrapuri','serang']]}
];
const WD=[
 ['istanbul','Turki Utsmani (Konstantinopel)','Utusan Al-Kahar tiba pada 1563 meminta bantuan melawan Portugis; datang teknisi dan meriam. Iskandar Muda juga menjalin hubungan.'],
 ['kairo','Mesir','Mitra hubungan internasional sejak masa Al-Kahar dan rekan dagang.','l'],
 ['abisinia','Abisinia (Etiopia)','Kerajaan yang dihubungi Al-Kahar.','r'],
 ['mekkah','Arab (Mekkah)','Pusat ilmu dan haji. Ulama berdatangan ke Aceh, sehingga Aceh dijuluki Serambi Mekkah.','b'],
 ['gujarat','Gujarat (India)','Pedagang India ramai di Aceh; Nuruddin ar-Raniri berasal dari Ranir, Gujarat.','l'],
 ['benggala','Benggala','Rekan dagang India: tekstil dan beras.','t'],
 ['cina','Cina','Rekan dagang lama; lonceng Cakra Donya adalah hadiah Kaisar Cina.'],
 ['jepang','Jepang','Disebut SNI sebagai salah satu rekan dagang masa Iskandar Muda.'],
 ['london','Inggris','James Lancaster datang membeli lada (1599, 1602). Iskandar Muda berkirim surat kepada Raja James I (1615).','l'],
 ['amsterdam','Belanda','Cornelis de Houtman tiba 30 Juni 1599 untuk membeli lada. Kelak VOC dan Hindia Belanda menjadi ancaman terbesar Aceh.'],
 ['paris','Prancis','Mitra diplomasi dan dagang Iskandar Muda.','b'],
 ['japara','Jepara','Ratu Kalinyamat menjalin hubungan dengan Sultan Ali Ri\'ayat Syah melawan Portugis.'],
 ['malaka','Malaka','Dikuasai Portugis 1511–1641, lawan utama Aceh.']
];


const svg=$('#mapSvg'),box=$('#mapBox');let mode='r',era=0;const erasSeen=new Set();
const mv=viewer(svg,(a)=>{$$('.labels text',svg).forEach(t=>t.style.fontSize=(18*Math.max(.45,a[2]/1000))+'px')});
$('#eraChips').innerHTML=MERA.map((e,i)=>`<button class="chip" data-e="${i}">${e.n}</button>`).join('');
function drawMap(){
 if(mode==='r'){const e=MERA[era];let s=`<rect x="-500" y="-500" width="2000" height="2000" fill="var(--sea)"/>`;
  for(let x=0;x<=1000;x+=100)s+=`<line class="grid-l" x1="${x}" y1="0" x2="${x}" y2="1000"/>`;for(let y=0;y<=1000;y+=100)s+=`<line class="grid-l" x1="0" y1="${y}" x2="1000" y2="${y}"/>`;
  s+=`<use href="#landR" class="land"/>`;
  if(e.zone)s+=['banda','aru','johor','pahang','kedah','perak','barus','pariaman','pidie','pasai'].map(k=>`<circle cx="${P(k)[0]}" cy="${P(k)[1]}" r="60" fill="#d99a00" opacity=".16"/>`).join('');
  s+=`<g class="labels"><text class="sea-lbl" x="${P('selat')[0]-50}" y="${P('selat')[1]+30}" transform="rotate(32 ${P('selat')[0]} ${P('selat')[1]})">Selat Malaka</text><text class="sea-lbl" x="${P('hindia')[0]-40}" y="${P('hindia')[1]+120}">Samudra Hindia</text><text class="reg-lbl" x="${P('sumatra')[0]-40}" y="${P('sumatra')[1]}">SUMATRA</text><text class="reg-lbl" x="${P('semenanjung')[0]-10}" y="${P('semenanjung')[1]-120}" transform="rotate(64 ${P('semenanjung')[0]} ${P('semenanjung')[1]-120})">SEMENANJUNG MALAYA</text></g>`;
  if(e.lane)s+=`<path class="route" d="M-20 120 C 80 120, 120 170, 230 230 S 520 380, 690 500 S 900 560, 1020 600" stroke="#2a63a8" opacity=".75"/>`;
  s+=e.r.map(r=>`<path class="route" d="${routePath(P(r[0]),P(r[1]))}" stroke="${COL[r[2]]}"/>`).join('');
  s+=e.m.map((m,i)=>mkTag(P(m[0])[0],P(m[0])[1],COL[m[2]],m[1],i,m[4])).join('');
  svg.innerHTML=s;$('#eraTitle').textContent=`${e.n} · ${e.y}`;$('#eraDesc').textContent=e.d;
  const types=[...new Set(e.m.map(m=>m[2]))];$('#legend').innerHTML=types.map(t=>`<span><i style="background:${COL[t]}"></i>${TYPEN[t]}</span>`).join('')+(e.lane?'<span><i style="background:#2a63a8;border-radius:2px;height:4px"></i>Jalur pelayaran internasional</span>':'')+(e.zone?'<span><i style="background:#d99a00;opacity:.4"></i>Kawasan kekuasaan Aceh</span>':'');
  $$('#eraChips .chip').forEach(c=>c.classList.toggle('on',+c.dataset.e===era));$('#eraRange').value=era;
 }else{let s=`<rect x="-500" y="-500" width="2000" height="1500" fill="var(--sea)"/><use href="#landW" class="land"/>`;const A=M.wp.aceh;
  s+=WD.map(w=>`<path class="route" d="${routePath(A,M.wp[w[0]])}" stroke="${w[0]==='amsterdam'||w[0]==='malaka'?COL.eropa:'#d99a00'}"/>`).join('');
  s+=mkTag(A[0],A[1],COL.pusat,'Aceh',0,'l')+WD.map((w,i)=>mkTag(M.wp[w[0]][0],M.wp[w[0]][1],w[0]==='amsterdam'||w[0]==='malaka'?COL.eropa:'#b77a00',w[1].split(' (')[0],i+1,w[3])).join('');
  svg.innerHTML=s;$('#eraTitle').textContent='Jaringan dagang dan diplomasi';$('#eraDesc').textContent='Garis emas: mitra dagang dan diplomasi Aceh abad ke-16–17. Garis biru: bangsa Eropa yang kelak menjadi lawan.';
  $('#legend').innerHTML=`<span><i style="background:${COL.pusat}"></i>Aceh</span><span><i style="background:#b77a00"></i>Mitra dagang / diplomasi</span><span><i style="background:${COL.eropa}"></i>Kekuatan Eropa yang menjadi lawan</span>`}
 mv.refresh()}
const baseVB=()=>mode==='r'?MERA[era].vb.slice():[0,0,1000,449];
function setEra(i){era=i;erasSeen.add(i);if(erasSeen.size>=6)award('peta');$('#placeInfo').innerHTML='Ketuk sebuah titik di peta.';drawMap();mv.set(baseVB())}
function setMode(m){mode=m;svg.setAttribute('viewBox',m==='r'?'0 0 1000 1000':'0 0 1000 449');box.classList.toggle('w',m==='w');
 $$('#mapMode .tab').forEach(t=>t.classList.toggle('on',t.dataset.m===m));$('#eraChips').style.display=$('#eraRange').style.display=$('#mapPlay').style.display=m==='r'?'':'none';$('#placeInfo').innerHTML='Ketuk sebuah titik di peta.';drawMap();mv.set(baseVB(),false)}
function goMap(e,m='r'){document.getElementById('peta').scrollIntoView({behavior:RM?'auto':'smooth'});setTimeout(()=>{if(mode!==m)setMode(m);if(m==='r')setEra(e)},RM?0:500)}
$('#eraChips').addEventListener('click',e=>{const b=e.target.closest('.chip');if(b){stopPlay();setEra(+b.dataset.e)}});
$('#eraRange').oninput=e=>{stopPlay();setEra(+e.target.value)};
$('#mapMode').addEventListener('click',e=>{const b=e.target.closest('.tab');if(b){stopPlay();setMode(b.dataset.m)}});
let playT=null;function stopPlay(){clearInterval(playT);playT=null;$('#mapPlay').classList.remove('on');$('#mapPlay').textContent='▶ Putar semua periode'}
$('#mapPlay').onclick=()=>{if(playT){stopPlay();return}$('#mapPlay').classList.add('on');$('#mapPlay').textContent='❚❚ Jeda';let i=0;setEra(0);playT=setInterval(()=>{i++;if(i>=MERA.length){stopPlay();return}setEra(i)},3200)};
function showPlace(i){let t,n,ty;if(mode==='r'){const m=MERA[era].m[i];n=m[1];t=m[3];ty=TYPEN[m[2]]}else{if(i===0){n='Kesultanan Aceh';t='Bandar internasional di gerbang Selat Malaka yang menghubungkan Timur Tengah, India, Cina, dan Eropa.';ty='Pusat'}else{const w=WD[i-1];n=w[1];t=w[2];ty='Mitra / kontak luar negeri'}}
 $$('.mk',svg).forEach(g=>g.classList.toggle('focus',+g.dataset.i===i));$('#placeInfo').innerHTML=`<span class="muted" style="font-size:13px;font-weight:700">${ty}</span><br><b>${n}</b><p style="margin:6px 0 0">${t}</p>`}
let moved=false;
svg.addEventListener('click',e=>{if(moved)return;const g=e.target.closest('.mk');g&&showPlace(+g.dataset.i)});
svg.addEventListener('keydown',e=>{const g=e.target.closest('.mk');if(g&&(e.key==='Enter'||e.key===' ')){e.preventDefault();showPlace(+g.dataset.i)}});
{const pts=new Map();let startVB=null,startD=0,startMid=null;
 const toSvg=(cx,cy)=>{const r=svg.getBoundingClientRect(),v=mv.vb;return [v[0]+(cx-r.left)/r.width*v[2],v[1]+(cy-r.top)/r.height*v[3]]};
 const zoomAt=(f,cx,cy)=>{const v=mv.vb;const [px,py]=cx==null?[v[0]+v[2]/2,v[1]+v[3]/2]:toSvg(cx,cy);const nw=clamp(v[2]*f,120,1200),k=nw/v[2];mv.set([px-(px-v[0])*k,py-(py-v[1])*k,nw,v[3]*k],false)};
 svg.addEventListener('wheel',e=>{e.preventDefault();zoomAt(e.deltaY>0?1.15:1/1.15,e.clientX,e.clientY)},{passive:false});
 svg.addEventListener('pointerdown',e=>{svg.setPointerCapture(e.pointerId);pts.set(e.pointerId,[e.clientX,e.clientY]);moved=false;startVB=mv.vb.slice();if(pts.size===2){const [a,b]=[...pts.values()];startD=Math.hypot(a[0]-b[0],a[1]-b[1]);startMid=[(a[0]+b[0])/2,(a[1]+b[1])/2]}});
 svg.addEventListener('pointermove',e=>{if(!pts.has(e.pointerId))return;const p0=pts.get(e.pointerId),r=svg.getBoundingClientRect();
  if(pts.size===1){const dx=e.clientX-p0[0],dy=e.clientY-p0[1];if(Math.abs(dx)+Math.abs(dy)>4)moved=true;if(moved)mv.set([startVB[0]-dx/r.width*startVB[2],startVB[1]-dy/r.height*startVB[3],startVB[2],startVB[3]],false)}
  else if(pts.size===2){pts.set(e.pointerId,[e.clientX,e.clientY]);const [a,b]=[...pts.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);moved=true;const nw=clamp(startVB[2]*startD/d,120,1200),kk=nw/startVB[2],mx2=startVB[0]+(startMid[0]-r.left)/r.width*startVB[2],my2=startVB[1]+(startMid[1]-r.top)/r.height*startVB[3];mv.set([mx2-(mx2-startVB[0])*kk,my2-(my2-startVB[1])*kk,nw,startVB[3]*kk],false)}});
 const pend=e=>{pts.delete(e.pointerId);if(pts.size===1){startVB=mv.vb.slice();const k=[...pts.keys()][0];pts.set(k,pts.get(k))}setTimeout(()=>moved=false,30)};
 svg.addEventListener('pointerup',pend);svg.addEventListener('pointercancel',pend);
 $('#zIn').onclick=()=>zoomAt(1/1.35);$('#zOut').onclick=()=>zoomAt(1.35);$('#zReset').onclick=()=>mv.set(baseVB())}
setMode('r');erasSeen.add(0);new ResizeObserver(()=>mv.refresh()).observe(svg);

/* ================= GALERI ================= */
$('#gal').innerHTML=GAL.map(k=>`<figure class="ph tilt rv" data-ph="${k}"><img src="img/${k}.jpg" alt="${PH[k].t}" loading="lazy"><span class="zoom-ic" aria-hidden="true">⤢</span><figcaption><b>${PH[k].t}</b></figcaption></figure>`).join('');
watch($('#gal'));

/* ================= EVALUASI ================= */
$('#evTabs').addEventListener('click',e=>{const b=e.target.closest('.tab');if(!b)return;$$('#evTabs .tab').forEach(t=>t.classList.toggle('on',t===b));$$('#evaluasi .panel').forEach(p=>p.classList.toggle('on',p.id==='ev-'+b.dataset.p))});
const QZ=[
 ['Siapakah pendiri Kesultanan Aceh?',['Sultan Iskandar Muda','Sultan Ali Mughayat Syah','Sultan Malikush Shaleh','Sultan Alauddin al-Kahar'],1,'Ali Mughayat Syah mendirikan Aceh pada 1496 dan dilantik menjadi sultan pada 1507. Malikush Shaleh adalah sultan pertama Samudra Pasai.'],
 ['Peristiwa yang paling mendorong pesatnya perkembangan pelabuhan Aceh pada awal abad ke-16 adalah…',['Jatuhnya Malaka ke tangan Portugis pada 1511','Kedatangan VOC ke Aceh','Runtuhnya Kerajaan Majapahit','Perang Aceh melawan Belanda'],0,'Setelah Malaka dikuasai Portugis, kapal-kapal dagang yang lewat Selat Malaka beralih singgah di pelabuhan Aceh.'],
 ['Aceh mencapai puncak kejayaan pada masa pemerintahan…',['Sultan Iskandar Tsani','Sultanah Safiatuddin','Sultan Iskandar Muda','Sultan Ali Ri\'ayat Syah'],2,'Masa Iskandar Muda (1607–1636): wilayah meluas dari Deli sampai Semenanjung Malaya.'],
 ['Undang-undang tata pemerintahan yang disusun pada masa Iskandar Muda bernama…',['Kutaramanawa','Adat Makuta Alam','Bustanussalatin','Hikayat Raja-Raja Pasai'],1,'Adat Makuta Alam ditulis dengan huruf Arab dan berbentuk syair Melayu.'],
 ['Kitab Bustanussalatin yang memuat silsilah sultan-sultan Aceh ditulis oleh…',['Hamzah Fansuri','Abdurrauf as-Singkili','Nuruddin ar-Raniri','Syamsuddin as-Sumatrani'],2,'Nuruddin ar-Raniri menulisnya pada 1637, masa Sultan Iskandar Tsani.'],
 ['Dalam masyarakat Aceh, golongan ulama bergelar…',['Teuku','Tengku','Raden','Datuk'],1,'Tengku untuk golongan ulama, teuku untuk golongan bangsawan.'],
 ['Untuk melawan Portugis, Sultan Alauddin Ri\'ayat Syah al-Kahar mengirim utusan pada 1563 ke…',['Konstantinopel (Turki Utsmani)','Lisabon (Portugis)','Amsterdam (Belanda)','London (Inggris)'],0,'Dua tahun kemudian datang bantuan dari Turki berupa teknisi, dan pasukan Aceh juga diperkuat meriam.'],
 ['Komoditas yang membuat Belanda (1599) dan Inggris datang ke Aceh adalah…',['Cengkih','Pala','Lada','Kopi'],2,'Cornelis de Houtman dan James Lancaster sama-sama datang untuk membeli lada.'],
 ['Siasat yang disarankan Snouck Hurgronje dalam Perang Aceh adalah…',['Membangun benteng stelsel di seluruh Aceh','Memisahkan kekuatan kaum bangsawan dan kaum ulama','Mengadakan perjanjian damai dengan Turki','Menghentikan perdagangan lada'],1,'Belanda memecah persatuan bangsawan (uleebalang) dan ulama sehingga pemimpin Aceh satu per satu jatuh.'],
 ['Berikut faktor kemunduran Aceh setelah Iskandar Tsani, KECUALI…',['Kekuasaan Belanda di Sumatra dan Selat Malaka makin kuat','Perebutan kekuasaan antara bangsawan dan ulama','Pertikaian antarulama karena perbedaan aliran','Bantuan teknisi dan meriam dari Turki Utsmani'],3,'Bantuan Turki justru memperkuat Aceh pada masa Al-Kahar, bukan penyebab kemunduran.']
];


let qi=0,qs=[],qorder=[];
function qStart(){qorder=shuffle(QZ.map((_,i)=>i));qi=0;qs=[];qRender()}
function qRender(){const bx=$('#quiz');if(qi>=QZ.length){const sc=qs.filter(Boolean).length;const best=Math.max(sc,+(store.get('aceh-best')||0));store.set('aceh-best',best);
  bx.innerHTML=`<div class="result card"><div class="big">${sc*10}</div><p style="font-size:18px;margin:6px 0">${sc} dari ${QZ.length} jawaban benar · skor terbaikmu ${best*10}</p><p class="muted">${sc>=8?'Hebat! Kamu siap menjadi pemandu sejarah Aceh.':sc>=6?'Bagus! Baca lagi bagian yang masih keliru.':'Ayo jelajahi lagi materinya, lalu coba sekali lagi.'}</p><div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap"><button class="btn red" id="qAgain">Ulangi kuis</button><button class="btn gold" id="qCert">Lihat sertifikat</button></div></div>`;$('#qAgain').onclick=qStart;$('#qCert').onclick=cert;award('quiz',bx);if(sc>=8)confetti();return}
 const q=QZ[qorder[qi]];
 bx.innerHTML=`<div class="card"><div class="qhead"><span>Soal ${qi+1} dari ${QZ.length}</span><div class="dots">${QZ.map((_,i)=>`<i class="${i<qs.length?(qs[i]?'ok':'no'):''}${i===qi?' cur':''}"></i>`).join('')}</div></div><div class="qtext">${q[0]}</div><div class="opts">${q[1].map((o,i)=>`<button class="opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span>${o}</button>`).join('')}</div><div class="expl" id="expl"></div><div class="qfoot"><span class="muted" id="qScore">Benar: ${qs.filter(Boolean).length}</span><button class="btn red" id="qNext" style="visibility:hidden">${qi<QZ.length-1?'Soal berikutnya →':'Lihat hasil'}</button></div></div>`;
 $$('.opt',bx).forEach(b=>b.onclick=()=>{const i=+b.dataset.i,ok=i===q[2];qs.push(ok);$$('.opt',bx).forEach(x=>{x.disabled=true;if(+x.dataset.i===q[2])x.classList.add('ok')});if(!ok){b.classList.add('no');b.animate&&!RM&&b.animate([{transform:'translateX(0)'},{transform:'translateX(-8px)'},{transform:'translateX(8px)'},{transform:'translateX(0)'}],{duration:350})}const ex=$('#expl');ex.innerHTML=`<b style="color:${ok?'var(--ok)':'var(--bad)'}">${ok?'Benar!':'Kurang tepat.'}</b> ${q[3]}`;ex.classList.add('on');$('#qNext').style.visibility='visible';$('#qScore').textContent='Benar: '+qs.filter(Boolean).length;$('#qNext').focus({preventScroll:true})});
 $('#qNext').onclick=()=>{qi++;qRender()}}
qStart();
const ORD=[[1511,'Malaka jatuh ke tangan Portugis'],[1524,'Aceh menaklukkan Pedir dan Samudra Pasai'],[1563,'Al-Kahar mengirim utusan ke Konstantinopel'],[1607,'Iskandar Muda naik takhta'],[1641,'Safiatuddin menjadi sultanah pertama'],[1873,'Jenderal Köhler tewas di Masjid Raya'],[1903,'Sultan Muhammad Daud Syah menyerah']];


let oPick=[],oList=[];
function oStart(){oList=shuffle(ORD);oPick=[];oRender()}
function oRender(done2){$('#orderBox').innerHTML=`<p class="muted" style="text-align:center;max-width:640px;margin:0 auto 16px">Ketuk peristiwa dari yang <b>paling awal</b> sampai <b>paling akhir</b>. Ketuk lagi untuk membatalkan.</p><div class="order">${oList.map((o,i)=>{const p=oPick.indexOf(i);const cls=done2?(ORD[p]&&ORD[p][0]===o[0]?' ok':' no'):'';return `<button class="ord${p>-1?' picked':''}${done2?' show':''}${cls}" data-i="${i}"><span class="n">${p>-1?p+1:''}</span>${o[1]}<span class="yr">${o[0]}</span></button>`}).join('')}</div><div style="display:flex;gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap"><button class="btn red" id="oCheck"${oPick.length<oList.length||done2?' disabled style="opacity:.5"':''}>Periksa urutan</button><button class="btn line" id="oReset">Acak ulang</button></div><p id="oMsg" style="text-align:center;margin-top:12px;font-weight:700" aria-live="polite"></p>`;
 $$('#orderBox .ord').forEach(b=>b.onclick=()=>{if(done2)return;const i=+b.dataset.i,p=oPick.indexOf(i);p>-1?oPick.splice(p,1):oPick.push(i);oRender()});
 $('#oReset').onclick=oStart;
 $('#oCheck').onclick=()=>{const ok=oPick.filter((x,p)=>oList[x][0]===ORD[p][0]).length;oRender(true);$('#oMsg').innerHTML=ok===ORD.length?'<span style="color:var(--ok)">Sempurna! Urutanmu tepat seluruhnya.</span>':`<span style="color:var(--bad)">${ok} dari ${ORD.length} posisi tepat.</span> Lihat tahun di setiap kartu.`;if(ok===ORD.length)confetti()}}
oStart();
const WHO=[
 [['Portugis menyebutku Raja Ibrahim.','Aku memerdekakan Aceh dari Pedir.','Nisanku di Kandang XII mencatat wafatku pada 1530.'],['Ali Mughayat Syah','Iskandar Muda','Al-Kahar','Iskandar Tsani'],0],
 [['Aku bertakhta selama 29 tahun.','Johor, Pahang, Kedah, dan Perak tunduk padaku.','Aku menyusun Adat Makuta Alam.'],['Iskandar Tsani','Ali Ri\'ayat Syah','Iskandar Muda','Daud Syah'],2],
 [['Aku datang dari Ranir, Gujarat.','Sultan Iskandar Tsani mendukung ajaranku.','Aku menulis "Taman Raja-Raja".'],['Hamzah Fansuri','Nuruddin ar-Raniri','Snouck Hurgronje','Abdurrauf as-Singkili'],1],
 [['Aku putri Iskandar Muda.','Aku perempuan pertama yang memimpin Aceh.','Aku bertakhta 1641–1675.'],['Cut Nyak Dien','Kamalat Syah','Safiatuddin Syah','Keumalahayati'],2],
 [['Aku bangsawan dari Meulaboh.','Aku pernah berpura-pura bekerja sama dengan Belanda untuk merebut senjata.','Aku gugur pada 11 Februari 1899.'],['Panglima Polim','Teuku Cik Di Tiro','Teuku Umar','Habib Abdurrahman'],2]
];


let wi=0,wScore=0;
function wRender(){const bx=$('#whoBox');if(wi>=WHO.length){bx.innerHTML=`<div class="result card"><div class="big">${wScore}/${WHO.length}</div><p>tokoh berhasil kamu tebak.</p><button class="btn red" id="wAgain">Main lagi</button></div>`;$('#wAgain').onclick=()=>{wi=0;wScore=0;wRender()};if(wScore===WHO.length)confetti();return}
 const w=WHO[wi];bx.innerHTML=`<div class="qhead"><span>Tokoh ${wi+1} dari ${WHO.length}</span><span>Skor ${wScore}</span></div><div class="clue"><b style="font-family:var(--fd)">Siapa aku?</b><ul style="margin:8px 0 0;padding-left:20px">${w[0].map((c,i)=>`<li${i?' style="opacity:.25" class="cl"':''}>${c}</li>`).join('')}</ul></div><div class="opts">${w[1].map((o,i)=>`<button class="opt" data-i="${i}"><span class="l">${'ABCD'[i]}</span>${o}</button>`).join('')}</div><div style="display:flex;gap:10px;margin-top:12px;justify-content:space-between;flex-wrap:wrap"><button class="btn line sm" id="wHint">Buka petunjuk berikutnya</button><button class="btn red sm" id="wNext" style="visibility:hidden">Lanjut →</button></div>`;
 $('#wHint').onclick=()=>{const c=$('.cl',bx);if(c){c.style.opacity=1;c.classList.remove('cl')}if(!$('.cl',bx))$('#wHint').disabled=true};
 $$('.opt',bx).forEach(b=>b.onclick=()=>{const ok=+b.dataset.i===w[2];if(ok)wScore++;$$('.opt',bx).forEach(x=>{x.disabled=true;if(+x.dataset.i===w[2])x.classList.add('ok')});if(!ok)b.classList.add('no');$$('.cl',bx).forEach(c=>c.style.opacity=1);$('#wNext').style.visibility='visible'});
 $('#wNext').onclick=()=>{wi++;wRender()}}
wRender();

/* ================= RANGKUMAN ================= */
const ACC=[
 ['Lokasi dan berdirinya','Aceh terletak di Aceh Rayeuk (Aceh Besar), didirikan Ali Mughayat Syah pada 1496 di bekas Lamuri. Semula bawahan Pedir; Mughayat Syah dilantik sultan pada 1507 (versi lain 1514). Pada 1520 Aceh lepas dari Pedir; pada 1524 Pedir dan Pasai ditaklukkan.'],
 ['Sumber sejarah','Kitab Bustanussalatin (Nuruddin ar-Raniri, 1637), nisan Sultan Ali Mughayat Syah (wafat 7 Agustus 1530), Hikayat Aceh, Adat Makuta Alam, berita Tomé Pires, berita Cina Chau Ju-Kua, Negarakertagama, dan Daghregister VOC 1677.'],
 ['Perkembangan politik','Al-Kahar (1537–1571) memperkuat militer, menjalin hubungan dengan Turki, Mesir, Abisinia, dan menyerang Malaka. Puncak kejayaan dicapai Iskandar Muda (1607–1636): wilayah dari Deli sampai Semenanjung Malaya.'],
 ['Ekonomi','Aceh menjadi bandar dagang besar setelah Malaka jatuh (1511). Ekspor: lada, kapur barus, emas, damar, sutra, dan lainnya. Impor: beras, gula, besi, tekstil, porselen, dan lainnya. Inggris dan Belanda datang membeli lada sejak 1599.'],
 ['Sosial-budaya dan agama','Masyarakat feodal dengan golongan bangsawan (teuku) dan ulama (tengku). Ulama besar: Hamzah Fansuri, Syamsuddin as-Sumatrani, Nuruddin ar-Raniri, Abdurrauf as-Singkili. Terjadi pergeseran dari tasawuf Wujudiyah ke Wahdatul Syuhud.'],
 ['Kemunduran','Belanda makin kuat di Sumatra dan Selat Malaka, perebutan kekuasaan bangsawan dan ulama, pertikaian aliran agama, wilayah menyempit sejak era sultanah (1641–1699), serta pergolakan takhta.'],
 ['Perang Aceh (1873–1904)','Perang terlama dan terbesar melawan Belanda, dikenal sebagai Perang Sabil. Köhler tewas 1873. Siasat Snouck Hurgronje memecah bangsawan dan ulama. Teuku Umar gugur 1899; Sultan Muhammad Daud Syah menyerah 1903; Cut Nyak Dien diasingkan ke Sumedang 1906.']
];


$('#acc').innerHTML=ACC.map((a,i)=>`<details${i?'':' open'}><summary>${a[0]}</summary><div class="ac">${a[1]}</div></details>`).join('');
const GLS=[['Aceh Rayeuk','Aceh Besar; wilayah inti Kesultanan Aceh.'],['Lamuri','Kerajaan di ujung utara Sumatra (abad 13–14) yang bekas wilayahnya menjadi tempat berdirinya Aceh.'],['Bandar','Pelabuhan dagang; Aceh dikenal sebagai Bandar Aceh Darussalam.'],['Syahbandar','Pejabat kepala pelabuhan yang mengatur kapal, pajak, dan perdagangan.'],['Hegemoni','Pengaruh atau kekuasaan dominan suatu bangsa atas bangsa lain.'],['Feodal','Susunan masyarakat yang memberi hak istimewa kepada golongan bangsawan.'],['Teuku','Gelar golongan bangsawan Aceh.'],['Tengku','Gelar golongan ulama Aceh.'],['Uleebalang','Bangsawan penguasa wilayah di bawah sultan.'],['Sultanah','Sebutan untuk sultan perempuan.'],['Adat Makuta Alam','Undang-undang tata pemerintahan masa Iskandar Muda, beraksara Arab berbentuk syair Melayu.'],['Bustanussalatin','"Taman Raja-Raja", kitab karya Nuruddin ar-Raniri tentang silsilah sultan, adat, dan ajaran Islam.'],['Wujudiyah','Ajaran tasawuf mistiko-filosofis (Wahdatul Wujud) yang diajarkan Hamzah Fansuri.'],['Wahdatul Syuhud','Ajaran tasawuf yang dibawa Nuruddin ar-Raniri, menitikberatkan syariat (neosufisme).'],['Perang Sabil','Perang di jalan Allah; semangat agama yang mendorong rakyat Aceh melawan Belanda.'],['Rencong','Senjata tikam tradisional khas Aceh.'],['Gunongan','Bangunan taman istana peninggalan masa Iskandar Muda di Banda Aceh.'],['Cap Sikureueng','Stempel resmi sultan Aceh berisi sembilan nama sultan.'],['Kerkhof Peucut','Makam serdadu Belanda yang tewas dalam Perang Aceh, di Banda Aceh.'],['Serambi Mekkah','Julukan Aceh karena kuatnya kehidupan Islam dan perannya sebagai tempat singgah jemaah haji.'],['Ekspedisi','Pengiriman pasukan untuk menyerang suatu daerah, seperti ekspedisi Belanda ke Aceh 1873.'],['Kutaraja','Nama Banda Aceh pada masa kolonial Belanda.']];

function glsRender(q=''){q=q.toLowerCase().trim();const r=GLS.filter(g=>!q||(g[0]+' '+g[1]).toLowerCase().includes(q));$('#gls').innerHTML=r.length?r.map(g=>`<div class="gl"><b>${g[0]}</b>${g[1]}</div>`).join(''):'<p class="muted">Istilah tidak ditemukan. Coba kata lain.</p>'}
$('#glsQ').oninput=e=>glsRender(e.target.value);glsRender();
$('#credits tbody').innerHTML=GAL.map(k=>`<tr><td><a href="${C+encodeURIComponent(PH[k].f.replace(/ /g,'_'))}" target="_blank" rel="noopener">${PH[k].t}</a></td><td>${PH[k].a}</td><td>${PH[k].l}</td></tr>`).join('');

function confetti(){if(RM)return;const cs=['#a5161d','#f0b62a','#1c7a46','#ffffff','#2a63a8'];for(let i=0;i<70;i++){const d=document.createElement('i');d.className='cf';d.style.left=Math.random()*100+'vw';d.style.background=cs[i%cs.length];d.style.animationDelay=Math.random()*.6+'s';d.style.animationDuration=2+Math.random()*1.6+'s';document.body.appendChild(d);setTimeout(()=>d.remove(),4500)}}
hudRender();onScroll();
}
