'use strict';
const nav=document.querySelector('#site-nav');const toggle=document.querySelector('#menu-toggle');
function closeMenu(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');toggle.setAttribute('aria-label','Buka menu');}
toggle.addEventListener('click',()=>{const open=toggle.getAttribute('aria-expanded')!=='true';nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Tutup menu':'Buka menu');});nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu()});window.matchMedia('(min-width:781px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
const links=[...nav.querySelectorAll('a')];function updateNav(){let active='beranda';for(const link of links){const el=document.querySelector(link.getAttribute('href'));if(el&&el.getBoundingClientRect().top<=150)active=el.id;}links.forEach(a=>{const on=a.hash==='#'+active;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}let queued=false;window.addEventListener('scroll',()=>{if(!queued){queued=true;requestAnimationFrame(()=>{queued=false;updateNav()})}},{passive:true});updateNav();
const data=[{image:'ai-planning',title:'Ceritakan rencanamu',text:'Mulai dari satu pesan, misalnya “Belajar algoritma besok jam 10.00”.'},{image:'ai-draft',title:'Tinjau dan koreksi',text:'Periksa judul aktivitas, tanggal, waktu, serta pengingat. Ubah informasi jika belum sesuai.'},{image:'ai-saved',title:'Konfirmasi jadwal',text:'Setelah disetujui, aktivitas tersimpan dan dapat dibuka kembali dari agenda.'}];let current=0;const steps=[...document.querySelectorAll('.demo-step')];const demoImage=document.querySelector('#demo-image');function showStep(i){current=i;const d=data[i];demoImage.src=`assets/screens/${d.image}.webp`;demoImage.alt=`Pratinjau desain: ${d.title}`;document.querySelector('#demo-title').textContent=d.title;document.querySelector('#demo-text').textContent=d.text;document.querySelector('#demo-index').textContent=`LANGKAH ${i+1} DARI 3`;document.querySelector('#demo-next').firstChild.textContent=i===2?'Ulangi demo ':'Langkah berikutnya ';steps.forEach((b,j)=>{b.classList.toggle('selected',i===j);b.setAttribute('aria-pressed',String(i===j))});}steps.forEach(b=>b.addEventListener('click',()=>showStep(Number(b.dataset.step))));document.querySelector('#demo-next').addEventListener('click',()=>showStep((current+1)%data.length));
const dialog=document.querySelector('#screen-dialog');const lightbox=document.querySelector('#lightbox-image');let returnFocus;document.querySelectorAll('[data-screen]').forEach(b=>b.addEventListener('click',()=>{returnFocus=b;const image=b.querySelector('img');lightbox.src=image.src;lightbox.alt=image.alt;document.querySelector('#screen-title').textContent=b.getAttribute('aria-label').replace('Perbesar ','');dialog.showModal();}));dialog.querySelector('.close').addEventListener('click',()=>dialog.close());dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}});dialog.addEventListener('close',()=>returnFocus?.focus());

// SARA cinematic motion: optional presentation layer, no changes to content.
(() => {
  const root = document.documentElement;
  const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
  const compact = window.matchMedia('(max-width: 780px)');
  const header = document.querySelector('.header');
  const ease = 'cubic-bezier(.22,1,.36,1)';
  const running = new Map(), fans = new Map(), seen = new WeakSet();
  let observer, demoObserver, stage, timer, frame = 0, introActive = false, disposed = false;
  function headerState() { header?.classList.toggle('sara-scrolled', scrollY > 12); }
  window.addEventListener('scroll', headerState, {passive:true});
  headerState();
  if (preference.matches || !Element.prototype.animate || !window.CSS?.supports('translate','0 1px')) return;
  function animate(el, keys, options = {}) {
    if (!el || disposed || preference.matches || document.hidden) return;
    running.get(el)?.cancel();
    const a = el.animate(keys,{duration:650,easing:ease,fill:'backwards',...options});
    running.set(el,a);
    const forget = () => { if (running.get(el) === a) running.delete(el); };
    a.onfinish = forget; a.oncancel = forget;
    return a;
  }
  function reveal(el, delay=0, distance=18) {
    return animate(el,[{opacity:0,translate:`0 ${distance}px`},{opacity:1,translate:'0 0'}],{delay});
  }
  function cancelIntro() {
    if (!introActive && !stage) return;
    introActive = false; clearTimeout(timer);
    stage?.remove(); stage = undefined;
    for (const [el,a] of running) {
      if (el.closest('.hero') || el.closest('.sara-splash-stage')) a.cancel();
    }
    root.classList.remove('sara-opening');
  }
  function fanKeys(el, center, index, count) {
    const x = center - (el.offsetLeft + el.offsetWidth/2);
    return [{translate:`${x*.91}px 12px`,rotate:`${(index-(count-1)/2)*-5}deg`,scale:'.88',opacity:.36},
            {translate:'0 0',rotate:'0deg',scale:'1',opacity:1}];
  }
  function finishFan(group) {
    const state=fans.get(group);
    if (!state) return;
    state.animations.forEach(a=>a.cancel()); fans.delete(group);
  }
  function stop() {
    disposed=true; cancelIntro(); observer?.disconnect(); demoObserver?.disconnect();
    if(frame) cancelAnimationFrame(frame); frame=0;
    for(const a of running.values()) a.cancel(); running.clear();
    for(const group of [...fans.keys()]) finishFan(group);
    root.classList.remove('sara-motion','sara-opening');
  }
  function intro() {
    const phones=[...document.querySelectorAll('.phones .phone')];
    const first=phones[0]; if(!first || phones.length<2) return false;
    const r=first.getBoundingClientRect(), img=first.querySelector('img');
    if(!r.width || !img?.complete || !img.naturalWidth) return false;
    // Clone only the existing splash image; the overlay is decorative and never captures input.
    stage=document.createElement('div'); stage.className='sara-splash-stage'; stage.setAttribute('aria-hidden','true');
    const card=document.createElement('div'); card.className='sara-splash-card';
    card.style.width=`${first.offsetWidth}px`; card.style.height=`${first.offsetHeight}px`;
    const copy=img.cloneNode(false); copy.alt=''; copy.removeAttribute('fetchpriority'); copy.removeAttribute('loading');
    card.append(copy); stage.append(card); document.body.append(stage);
    introActive=true; root.classList.add('sara-opening');
    const cx=innerWidth/2, cy=innerHeight/2;
    const endX=r.left+r.width/2-cx, endY=r.top+r.height/2-cy;
    const large=Math.min(2.15,Math.max(1.02,Math.min(178,innerHeight*.34/2.16)/first.offsetWidth));
    const baseRotation=-4;
    animate(stage,[{backgroundColor:'#f8faf8'},{backgroundColor:'#f8faf8',offset:.38},{backgroundColor:'rgba(248,250,248,0)',offset:.80},{backgroundColor:'rgba(248,250,248,0)'}],{duration:1160,fill:'both',easing:'linear'});
    animate(card,[{transform:`translate(-50%,-50%) translateY(100px) rotate(-13deg) scale(${large*.86})`,opacity:0},
      {transform:`translate(-50%,-50%) rotate(-5deg) scale(${large})`,opacity:1,offset:.36},
      {transform:`translate(-50%,-50%) rotate(-5deg) scale(${large})`,opacity:1,offset:.48},
      {transform:`translate(-50%,-50%) translate(${endX}px,${endY}px) rotate(${baseRotation}deg) scale(1)`,opacity:1,offset:.95},
      {transform:`translate(-50%,-50%) translate(${endX}px,${endY}px) rotate(${baseRotation}deg) scale(1)`,opacity:0}],{duration:1160,fill:'both'});
    // Reveal headline and actions as the splash joins its original hero position.
    document.querySelectorAll('.hero-copy > *').forEach((el,i)=>reveal(el,540+i*85,20));
    animate(document.querySelector('.hero-art .botanical'),[{opacity:0},{opacity:.6}],{delay:610,duration:820});
    animate(first,[{opacity:0},{opacity:1}],{delay:1080,duration:100,easing:'linear'});
    phones.slice(1).forEach((el,i)=>{
      const b=el.getBoundingClientRect();
      const dx=(r.left+r.width/2)-(b.left+b.width/2),dy=(r.top+r.height/2)-(b.top+b.height/2);
      animate(el,[{translate:`${dx*.86}px ${dy+8}px`,rotate:'-8deg',scale:'.92',opacity:0},
        {translate:`${dx*.58}px ${dy*.55}px`,rotate:'-4deg',scale:'.97',opacity:1,offset:.32},
        {translate:'0 0',rotate:'0deg',scale:'1',opacity:1}],{delay:900+i*95,duration:680});
    });
    timer=setTimeout(()=>{stage?.remove();stage=undefined;introActive=false;root.classList.remove('sara-opening');},1880);
    return true;
  }
  function setupFan(group, atTop) {
    const tiles=[...group.querySelectorAll(':scope > .screen-tile')];
    if(tiles.length<2 || compact.matches) return false;
    const r=group.getBoundingClientRect();
    if(r.bottom<=0) return true;
    const center=(tiles[0].offsetLeft+tiles[tiles.length-1].offsetLeft+tiles[tiles.length-1].offsetWidth)/2;
    if(r.top<innerHeight) {
      if(atTop) tiles.forEach((el,i)=>animate(el,fanKeys(el,center,i,tiles.length),{delay:Math.min(i*65,260)+600,duration:760}));
      return true;
    }
    // Scroll-linked fan: advance with scroll position, never pin or intercept scrolling.
    const animations=tiles.map((el,i)=>{
      const a=el.animate(fanKeys(el,center,i,tiles.length),{duration:1000,easing:ease,fill:'both'});a.pause();a.currentTime=0;return a;
    });
    fans.set(group,{animations,progress:0});
    group.addEventListener('pointerenter',()=>finishFan(group),{once:true});
    group.addEventListener('focusin',()=>finishFan(group),{once:true});
    return true;
  }
  function advanceFans() {
    frame=0;
    for(const [group,state] of fans){
      const top=group.getBoundingClientRect().top;
      const p=Math.max(state.progress,Math.max(0,Math.min(1,(innerHeight*.96-top)/(innerHeight*.43))));
      state.progress=p;
      if(p>=1){finishFan(group);continue;}
      state.animations.forEach(a=>a.currentTime=p*1000);
    }
  }
  function scrollTick(){if(!frame && fans.size) frame=requestAnimationFrame(advanceFans);}
  function visible(el){const r=el.getBoundingClientRect();return r.width>0&&r.height>0&&r.bottom>0&&r.top<innerHeight&&r.right>0&&r.left<innerWidth;}
  try {
    root.classList.add('sara-motion');
    const atTop=scrollY<24&&(!location.hash||location.hash==='#beranda');
    const splash=document.querySelector('.phones .phone img');
    if(atTop&&!document.hidden){
      if(splash?.complete && splash.naturalWidth) intro();
      else {
        // Allow a brief local image decode, but do not stall the page for slow connections.
        let pending=true;
        const abort=()=>{pending=false;};
        document.addEventListener('pointerdown',abort,{once:true,capture:true});
        document.addEventListener('keydown',abort,{once:true,capture:true});
        document.addEventListener('wheel',abort,{once:true,passive:true});
        setTimeout(abort,240);
        splash?.addEventListener('load',()=>{if(pending&&!disposed&&scrollY<24&&!document.hidden) intro();pending=false;},{once:true});
      }
    }
    document.addEventListener('pointerdown',cancelIntro,{capture:true});
    document.addEventListener('keydown',cancelIntro,{capture:true});
    window.addEventListener('wheel',cancelIntro,{passive:true});
    window.addEventListener('touchstart',cancelIntro,{passive:true});
    window.addEventListener('scroll',()=>{if(scrollY>32)cancelIntro();scrollTick();},{passive:true});
    window.addEventListener('resize',()=>{cancelIntro();for(const g of [...fans.keys()])finishFan(g);});
    const fanned=new Set([...document.querySelectorAll('.showcase-screens,.more-grid')].filter(g=>setupFan(g,atTop)));
    const selectors='.features .feature,.showcase-copy,.showcase-screens .screen-tile,.how .section-intro,.demo-steps .demo-step,.demo-note,.demo-visual,.more-screens h3,.more-grid .screen-tile,.about-grid > *,.faq .section-intro,.faq-list details,.final-cta,.footer-row';
    if('IntersectionObserver' in window){
      observer=new IntersectionObserver(entries=>{
        entries.filter(e=>e.isIntersecting).sort((a,b)=>a.boundingClientRect.top-b.boundingClientRect.top||a.boundingClientRect.left-b.boundingClientRect.left).forEach((e,i)=>{
          observer.unobserve(e.target); if(seen.has(e.target))return;seen.add(e.target);
          if(!e.target.contains(document.activeElement))reveal(e.target,Math.min(i*55,165),15);
        });
      },{rootMargin:'0px 0px 18px 0px',threshold:0});
      document.querySelectorAll(selectors).forEach((el,i)=>{
        if([...fanned].some(g=>g.contains(el)))return;
        if(visible(el)){seen.add(el);if(atTop)reveal(el,Math.min(i*45,180)+350,12);}
        else if(el.getBoundingClientRect().bottom>0)observer.observe(el);
      });
    }
    const demo=document.querySelector('#demo-image');
    if(demo&&'MutationObserver' in window){demoObserver=new MutationObserver(()=>{if(visible(demo))animate(demo,[{opacity:.35,scale:'.98'},{opacity:1,scale:'1'}],{duration:340});});demoObserver.observe(demo,{attributes:true,attributeFilter:['src']});}
    document.addEventListener('focusin',e=>{cancelIntro();for(const [el,a] of running)if(el.contains(e.target))a.cancel();});
    document.addEventListener('visibilitychange',()=>{if(document.hidden)stop();});
    window.addEventListener('pagehide',stop,{once:true});
    if(preference.addEventListener)preference.addEventListener('change',e=>{if(e.matches)stop();});
    else preference.addListener?.(e=>{if(e.matches)stop();});
    scrollTick();
  }catch(error){stop();console.warn('SARA optional motion unavailable',error);}
})();
