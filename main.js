const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const menu=$('#menu'),burger=$('#burger'),music=$('#music');
function setMenu(o){menu.classList.toggle('open',o);burger.setAttribute('aria-expanded',o)}
burger.onclick=()=>setMenu(!menu.classList.contains('open'));
menu.onclick=e=>{if(e.target.tagName==='A')setMenu(false)};

let filter='all';
const norm=s=>s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/\u200c/g,' ').toLowerCase();
function apply(){
  const q=norm($('#q').value.trim());let total=0;
  $$('.cat').forEach(c=>{
    let n=0;
    c.querySelectorAll('.card').forEach(k=>{k.hidden=!norm(k.dataset.s).includes(q);if(!k.hidden)n++});
    c.hidden=!n||(filter!=='all'&&c.dataset.k!==filter);
    if(!c.hidden)total+=n;
  });
  $('#none').hidden=total>0;
}
$('#q').oninput=apply;
function pick(f){filter=f;$$('.chips button').forEach(b=>b.classList.toggle('on',b.dataset.f===f));apply()}
$$('.chips button').forEach(b=>b.onclick=()=>pick(b.dataset.f));
$$('.svc a').forEach(a=>a.onclick=()=>{$('#q').value='';pick('all')});

let timer;
function toast(t){const x=$('#toast');x.textContent=t;x.hidden=false;clearTimeout(timer);timer=setTimeout(()=>x.hidden=true,4000)}
function copy(text,ok){navigator.clipboard?.writeText(text).then(()=>toast(ok)).catch(()=>toast('کپی نشد؛ متن را دستی بنویسید.'))}
$$('.order').forEach(a=>a.addEventListener('click',()=>copy('سلام، درخواست سفارش: '+a.dataset.order,'متن سفارش کپی شد؛ در روبیکا بچسبانید.')));
$('#copy').onclick=()=>copy($('#bio').textContent,'متن بیو کپی شد.');

music.volume=.5;
$('#play').onclick=()=>music.paused?music.play().catch(()=>toast('پخش موسیقی ممکن نشد.')):music.pause();
music.onplay=()=>$('#play').textContent='⏸ توقف';
music.onpause=()=>$('#play').textContent='▶ موسیقی';
$('#mute').onclick=e=>{music.muted=!music.muted;e.target.textContent=music.muted?'صدا: قطع':'صدا: روشن';e.target.setAttribute('aria-pressed',music.muted)};
addEventListener('scroll',()=>$('#top').hidden=scrollY<600);
$('#top').onclick=()=>scrollTo({top:0});
