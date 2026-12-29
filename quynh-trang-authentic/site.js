/* Quà của Bà
   Giá và tên món nằm trong index.html, ở các dòng <div class="lua" data-ten data-gia ...>.
   Sửa giá ở đó (cả chữ hiển thị và data-gia); phần đơn hàng đọc lại từ đó. */
{
const ZALO='https://zalo.me/0915506709', SOM_NHAT=1, SO_NGAY=6;
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const kep=(v,a=0,b=1)=>Math.min(b,Math.max(a,v)), muot=t=>t*t*(3-2*t);
const goc=document.documentElement;
const dong=!matchMedia('(prefers-reduced-motion:reduce)').matches;
if(dong) goc.classList.add('mo');

/* ---------- chuyển động theo cuộn ---------- */
const me=$('.me'), gio=$('.gio'), chuyen=$('.ke');
const lop=$$('.gio .lop'), mon=$$('.mon li'), buoc=$$('.buoc li'), muc=$$('.muc button');
if(dong) $$('p',chuyen).forEach(p=>{p.innerHTML=p.textContent.trim().split(/\s+/).map(w=>`<i>${w}</i>`).join(' ')});
const chuKe=$$('i',chuyen);
const tienDo=el=>{const r=el.getBoundingClientRect();return kep(-r.top/(r.height-innerHeight))};
const mucDau=$$('.dau nav a').map(a=>[a,$(a.getAttribute('href'))]);
let pMe=0, cho=false;
function cuon(){
  cho=false;
  let o=null; mucDau.forEach(([a,e])=>{if(e.getBoundingClientRect().top<innerHeight*.4)o=a}); mucDau.forEach(([a])=>a===o?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
  if(!dong) return;
  const h=innerHeight, rk=chuyen.getBoundingClientRect();
  if(rk.top<h&&rk.bottom>-h){const p=kep((h*.82-rk.top)/(rk.height+h*.25))*(chuKe.length+8);chuKe.forEach((w,i)=>w.style.setProperty('--s',kep((p-i)/8)))}
  pMe=tienDo(me); $('.vach').style.setProperty('--p',pMe);
  const b=Math.round(pMe*(buoc.length-1)); buoc.forEach((x,i)=>x.classList.toggle('on',i===b));
  const t=tienDo(gio)*lop.length; let dang=0;
  lop.forEach((x,i)=>{if(t>=i)dang=i}); if(dang>=lop.length)dang=lop.length-1;
  lop.forEach((x,i)=>x.style.setProperty('--k',i<=dang?1:0));
  $('.bao').style.setProperty('--x',dang>=3?1:0);
  mon.forEach((x,i)=>x.classList.toggle('on',i===dang));
  muc.forEach((x,i)=>x.setAttribute('aria-current',i===dang));
}
const goi=()=>{if(!cho){cho=true;requestAnimationFrame(cuon)}};
addEventListener('scroll',goi,{passive:true}); addEventListener('resize',goi);
muc.forEach((b,i)=>b.onclick=()=>{const y=gio.getBoundingClientRect().top+scrollY;scrollTo({top:y+(gio.offsetHeight-innerHeight)*((i+(i===lop.length-1?.8:.5))/lop.length),behavior:'smooth'})});

/* ---------- một mẻ mứt: cùng những sợi dừa đi qua 5 việc ---------- */
const cv=$('.me canvas'), c=cv.getContext('2d');
let hat=7; const rnd=()=>(hat=(hat*16807)%2147483647)/2147483647;
const T=Math.PI*2, soi=[];
[[.5,20],[.6,26],[.695,34]].forEach(([r,n])=>{for(let i=0;i<n;i++){
  const a=i/n*T+r*9, k=soi.length, cot=k%5, hang=Math.floor(k/5), R4=.12+.56*Math.sqrt(rnd()), a4=rnd()*T, r5=.6*Math.sqrt(rnd()), a5=rnd()*T, l=.24+rnd()*.1;
  soi.push({tre:rnd(),s:[
    {x:r*Math.cos(a),y:r*Math.sin(a),a:a+T/4,l:T*r/n*1.04,b:-2*r*(1-Math.cos(Math.PI/n)),w:.106},
    {x:-.66+cot*.33+(rnd()-.5)*.03,y:-.72+hang*.09,a:(rnd()-.5)*.12,l:.25,b:(rnd()-.5)*.05,w:.046},
    {x:(-.66+cot*.33)*.8+(rnd()-.5)*.12,y:(-.72+hang*.09)*.8+(rnd()-.5)*.06,a:(rnd()-.5)*1.1,l:.25,b:(rnd()-.5)*.14,w:.046},
    {r:R4,g:a4,x:0,y:0,a:0,l,b:.09+rnd()*.05,w:.042},
    {x:r5*Math.cos(a5),y:r5*Math.sin(a5)*.96,a:rnd()*T,l,b:(rnd()-.5)*.42,w:.05}]});
}});
const duong=Array.from({length:150},()=>({x:(rnd()-.5)*1.5,y:rnd(),v:.25+rnd()*.35,r:.004+rnd()*.006}));
const pha=(a,b,t)=>a+(b-a)*t;
function dia(r,mau){c.fillStyle=mau;c.beginPath();c.arc(0,0,r,0,T);c.fill()}
function ve(p,ms){
  const w=cv.clientWidth,h=cv.clientHeight,d=Math.min(devicePixelRatio||1,2);
  if(cv.width!==Math.round(w*d)||cv.height!==Math.round(h*d)){cv.width=Math.round(w*d);cv.height=Math.round(h*d)}
  const R=Math.min(w,h)/2*.98; c.setTransform(R*d,0,0,R*d,w*d/2,h*d/2); c.clearRect(-9,-9,18,18);
  const t=p*4, i=Math.min(3,Math.floor(t)), f=kep((t-i-.22)/.56), gan=k=>kep(1-Math.abs(i+muot(f)-k)*1.25);
  /* vỏ dừa tách đôi */
  const vo=i===0?muot(f):1;
  if(vo<1)[-1,1].forEach(s=>{c.save();c.translate(s*vo*.55,vo*.12);c.rotate(s*vo*.5);c.globalAlpha=1-vo;c.lineWidth=.13;c.strokeStyle='#4a2b18';c.beginPath();c.arc(0,0,.815,s>0?-T/4:T/4,s>0?T/4:T*.75);c.stroke();c.lineWidth=.03;c.strokeStyle='#2e190d';c.beginPath();c.arc(0,0,.885,s>0?-T/4:T/4,s>0?T/4:T*.75);c.stroke();c.restore()});
  if(i===0){c.globalAlpha=1-vo;dia(.46,'#d9dccb');dia(.4,'#e9ebdf');c.globalAlpha=1}
  /* chảo */
  const ch=gan(3); if(ch>0){c.save();c.globalAlpha=ch;c.scale(.9+.1*ch,.9+.1*ch);c.fillStyle='#1d1715';c.beginPath();c.roundRect(-.07,.78,.14,.5,.05);c.fill();dia(.86,'#1d1715');dia(.8,'#39302c');dia(.7,'#453a35');c.restore()}
  /* mâm nhôm */
  const no=gan(4); if(no>0){c.save();c.globalAlpha=no;dia(.9,'#8f9496');dia(.88,'#d5d8d8');dia(.76,'#aeb4b6');dia(.745,'#c3c8c9');c.lineWidth=.006;c.strokeStyle='rgba(255,255,255,.5)';for(const q of[.82,.68,.5,.3]){c.beginPath();c.arc(0,0,q,0,T);c.stroke()}c.restore()}
  c.lineCap='round';
  for(const o of soi){
    const A=o.s[i],B=o.s[i+1],e=muot(kep(f*1.5-o.tre*.5));
    const vt=S=>{if(S.r===undefined)return S;const g=S.g+ms/1000*(.9-S.r*.7);return{...S,x:S.r*Math.cos(g),y:S.r*Math.sin(g),a:g+T/4}};
    const a=vt(A),b=vt(B); let da=(b.a-a.a)%(T/2); if(da>T/4)da-=T/2; if(da<-T/4)da+=T/2;
    const x=pha(a.x,b.x,e),y=pha(a.y,b.y,e),g=a.a+da*e,l=pha(a.l,b.l,e)/2,u=pha(a.b,b.b,e),W=pha(a.w,b.w,e);
    const cs=Math.cos(g),sn=Math.sin(g),net=(dy)=>{c.beginPath();c.moveTo(x-cs*l,y-sn*l+dy);c.quadraticCurveTo(x-sn*u,y+cs*u+dy,x+cs*l,y+sn*l+dy);c.stroke()};
    if(i>0||f>.2){c.lineWidth=W;c.strokeStyle='rgba(40,8,8,.28)';net(.014)}
    c.lineWidth=W;c.strokeStyle=ch>.4?'#f6ecd0':'#fffdf6';net(0);
    if(i>0){c.lineWidth=W*.28;c.strokeStyle='rgba(214,200,172,.6)';net(W*.16)}
  }
  /* đường rắc */
  const du=gan(2); if(du>0){c.fillStyle='#fff';c.globalAlpha=du;for(const q of duong){const y=((q.y+ms/1000*q.v)%1)*1.9-1;c.fillRect(q.x,y,q.r*2,q.r*2)}c.globalAlpha=1}
}
let thay=false;
new IntersectionObserver(([e])=>{const cu=thay;thay=e.isIntersecting;if(thay&&!cu)chay(performance.now())}).observe(me);
let pv=0;
function chay(ms){if(!dong){ve(1,0);return}pv+=(pMe-pv)*.16;ve(pv,ms);if(thay)requestAnimationFrame(chay)}
if(!dong) addEventListener('resize',()=>ve(1,0));
cuon(); pv=pMe;

/* ---------- video trong bếp: tự phát không tiếng khi cuộn tới ---------- */
$$('.phim').forEach(f=>{
  const v=$('video',f), nut=$('.nut-phim',f), phat=$('[data-phat]',f), tieng=$('[data-tieng]',f); let tuDung=!dong;
  v.addEventListener('loadeddata',()=>nut.hidden=false);
  v.addEventListener('error',()=>nut.hidden=true);
  const chayPhim=()=>v.play().catch(()=>{});
  v.addEventListener('play',()=>phat.textContent='Dừng'); v.addEventListener('pause',()=>phat.textContent='Phát');
  phat.onclick=()=>{if(v.paused){tuDung=false;chayPhim()}else{tuDung=true;v.pause()}};
  tieng.onclick=()=>{v.muted=!v.muted;tieng.textContent=v.muted?'Bật tiếng':'Tắt tiếng';if(!v.muted){$$('.phim video').forEach(x=>{if(x!==v){x.muted=true;$('[data-tieng]',x.closest('.phim')).textContent='Bật tiếng'}});tuDung=false;chayPhim()}};
  if(!dong)v.preload='metadata';
  new IntersectionObserver(([e])=>{if(e.isIntersecting){if(!tuDung)chayPhim()}else if(!v.paused)v.pause()},{threshold:.35}).observe(v);
});

/* ---------- đơn hàng ---------- */
const MON=$$('.lua[data-ten]').map(e=>({ten:e.dataset.ten,gia:+e.dataset.gia,dv:e.dataset.dv,ngan:e.dataset.ngan||e.dataset.ten.toLowerCase(),el:e}));
const tim=n=>MON.find(m=>m.ten===n), tien=n=>n.toLocaleString('vi-VN')+'đ';
const don=new Map(); let hinhThuc='Giao tận nơi', ngay;
try{JSON.parse(localStorage.getItem('qcb-order')||'[]').forEach(([n,q])=>tim(n)&&q>0&&don.set(n,q));$('#ph').value=localStorage.getItem('qcb-ph')||''}catch{}
const luu=(k,v)=>{try{localStorage.setItem(k,v)}catch{}};
const nutSl=n=>`<span class="sl"><button type="button" data-doi="-1" data-n="${n}" aria-label="Bớt ${n}">−</button><output aria-live="polite">${don.get(n)||0}</output><button type="button" class="them" data-doi="1" data-n="${n}" aria-label="Thêm ${n}">+</button></span>`;
MON.forEach(m=>m.el.insertAdjacentHTML('beforeend',nutSl(m.ten)));
const tong=()=>[...don].reduce((s,[n,q])=>s+tim(n).gia*q,0);
const hopDon=$('#hop-don'), hopGui=$('#hop-gui');
function hien(){
  MON.forEach(m=>$('output',m.el).textContent=don.get(m.ten)||0);
  $('.don').classList.toggle('an',!don.size);
  $('.don .gia').textContent=$('.tong .gia').textContent=tien(tong());
  $('.don small').textContent=[...don].map(([n,q])=>`${q} ${tim(n).ten}`).join(', ');
  $('#ds').innerHTML=[...don].map(([n])=>`<div class="lua"><span><b>${n}</b><small>${tien(tim(n).gia)} một ${tim(n).dv}</small></span>${nutSl(n)}</div>`).join('');
}
function moDon(){if(don.size&&!hopDon.open)hopDon.showModal()}
document.addEventListener('click',e=>{
  const b=e.target.closest('button,a'); if(!b)return;
  if(b.dataset.doi){const n=b.dataset.n,q=(don.get(n)||0)+ +b.dataset.doi;q>0?don.set(n,q):don.delete(n);luu('qcb-order',JSON.stringify([...don]));
    const trong=hopDon.contains(b); hien();
    if(trong){if(!don.size)hopDon.close();else ($(`[data-n="${n}"][data-doi="${b.dataset.doi}"]`,hopDon)||$('.dong',hopDon)).focus()}
    else{const o=$('output',b.parentNode);o.classList.remove('nay');void o.offsetWidth;o.classList.add('nay')}}
  if(b.dataset.datgio!==undefined){const n=b.dataset.datgio;if(!don.has(n))don.set(n,1);luu('qcb-order',JSON.stringify([...don]));hien();moDon()}
  if(b.dataset.modon!==undefined)moDon();
  if(b.classList.contains('dong'))b.closest('dialog').close();
});
[hopDon,hopGui].forEach(h=>h.addEventListener('click',e=>{if(e.target===h)h.close()}));
const THU=['Chủ nhật','Thứ Hai','Thứ Ba','Thứ Tư','Thứ Năm','Thứ Sáu','Thứ Bảy'];
$('#ngay').innerHTML=Array.from({length:SO_NGAY},(_,i)=>{const d=new Date();d.setDate(d.getDate()+SOM_NHAT+i);const s=`${THU[d.getDay()]} ${String(d.getDate()).padStart(2,'0')}/${String(d.getMonth()+1).padStart(2,'0')}`;if(i===1)ngay=s;return`<button type="button" data-v="${s}" aria-pressed="${i===1}">${s}</button>`}).join('');
const chonNhom=(id,cb)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('button',$(id)).forEach(x=>x.setAttribute('aria-pressed',x===b));cb(b.dataset.v)});
chonNhom('#ngay',v=>ngay=v);
chonNhom('#cach-nhan',v=>{hinhThuc=v;const lay=v==='Tự đến lấy';$('#ad-ten').textContent=lay?'Giờ đến lấy tại 64 Lý Thường Kiệt':'Địa chỉ nhận';$('#ad').placeholder=lay?'VD: 17 giờ':'VD: 12 Lê Lợi, Đồng Hới'});
const dungSo=()=>/^(0|\+?84)\d{9}$/.test($('#ph').value.replace(/[\s.\-]/g,''));
$('#ph').addEventListener('input',()=>{luu('qcb-ph',$('#ph').value);if(dungSo()){$('#ph').removeAttribute('aria-invalid');$('#ph-loi').hidden=true}});
function soan(){
  const v=id=>$(id).value.trim(), nm=v('#nm'),ad=v('#ad'),nt=v('#nt');
  return['Chào Quà của Bà, mình đặt hàng:',...[...don].map(([n,q])=>`• ${q} ${tim(n).ngan}: ${tien(tim(n).gia*q)}`),`Tạm tính: ${tien(tong())} (chưa gồm ship)`,`Ngày nhận: ${ngay}`,`${hinhThuc}${ad?': '+ad:''}`,`Người nhận: ${nm?nm+', ':''}${v('#ph')}`,nt?`Ghi chú: ${nt}`:''].filter(Boolean).join('\n');
}
async function chep(t){try{await navigator.clipboard.writeText(t);return true}catch{const a=document.createElement('textarea');a.value=t;a.style.cssText='position:fixed;opacity:0';($('dialog[open]')||document.body).append(a);a.select();let ok=false;try{ok=document.execCommand('copy')}catch{}a.remove();return ok}}
$('#form-don').addEventListener('submit',e=>{e.preventDefault();
  if(!dungSo()){$('#ph').setAttribute('aria-invalid','true');$('#ph-loi').hidden=false;$('#ph').focus();return}
  $('.tin').textContent=soan();$('#chep').textContent='Chép tin nhắn';hopDon.close();hopGui.showModal();$('#chep').focus()});
$('#chep').onclick=async()=>{$('#chep').textContent=await chep($('.tin').textContent)?'Đã chép, giờ mở Zalo':'Nhấn giữ vào khung tin để chép'};
$('#mo-zalo').href=ZALO;
hien();
}
