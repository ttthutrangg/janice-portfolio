{
  const btn = document.getElementById('menu-btn');
  const nav = document.getElementById('site-nav');
  if (btn && nav) {
    btn.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
  }
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
}

// Contact form: sends to Formspree, shows a thank-you line without leaving the page
(function(){
  var f=document.getElementById('cform'); if(!f) return;
  var done=f.querySelector('.cform-done'), err=f.querySelector('.cform-err'), btn=f.querySelector('button[type=submit]');
  f.addEventListener('submit',function(e){
    e.preventDefault();
    if(!f.checkValidity()){f.reportValidity();return;}
    done.hidden=true; err.hidden=true; btn.disabled=true; btn.textContent='Sending...';
    fetch(f.action,{method:'POST',body:new FormData(f),headers:{'Accept':'application/json'}})
      .then(function(r){ if(!r.ok) throw r; f.reset(); done.hidden=false; })
      .catch(function(){ err.hidden=false; })
      .finally(function(){ btn.disabled=false; btn.textContent='Send message'; });
  });
})();

// Deck viewer (Sprite project page): main page, prev/next, thumbnails, arrow keys
(function(){
  document.querySelectorAll('.dk-viewer').forEach(function(v){
    var n=+v.dataset.count, base=v.dataset.base, i=1;
    var img=v.querySelector('.dk-main'), cnt=v.querySelector('.dk-count');
    var prev=v.querySelector('.dk-prev'), next=v.querySelector('.dk-next'), th=v.querySelector('.dk-thumbs');
    var pad=function(k){return (k<10?'0':'')+k;};
    for(var k=1;k<=n;k++){
      var b=document.createElement('button'); b.type='button'; b.setAttribute('role','listitem');
      b.setAttribute('aria-label','Page '+k); b.dataset.k=k;
      b.style.backgroundImage='url('+base+'thumbs.webp)'; b.style.backgroundPosition=((k-1)/(n-1)*100)+'% 0';
      b.addEventListener('click',function(){go(+this.dataset.k);});
      th.appendChild(b);
    }
    function go(k){
      i=Math.max(1,Math.min(n,k));
      img.src=base+'deck-'+pad(i)+'.webp'; img.alt='Proposal page '+i+' of '+n;
      cnt.textContent=i+' / '+n; prev.disabled=i===1; next.disabled=i===n;
      th.querySelectorAll('button').forEach(function(b){b.setAttribute('aria-current',String(+b.dataset.k===i));});
      var cur=th.children[i-1]; th.scrollTo({left:cur.offsetLeft-th.clientWidth/2+cur.clientWidth/2,behavior:'smooth'});
      if(i<n){var pre=new Image(); pre.src=base+'deck-'+pad(i+1)+'.webp';}
    }
    prev.addEventListener('click',function(){go(i-1);});
    next.addEventListener('click',function(){go(i+1);});
    v.tabIndex=0; v.setAttribute('aria-label','Proposal viewer, use the arrow keys to turn pages');
    v.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')go(i-1);if(e.key==='ArrowRight')go(i+1);});
    go(1);
  });
})();

// Video Portfolio: hover plays muted (mouse only), click plays with sound; one video with sound at a time
(function(){
  var tiles=document.querySelectorAll('.vp-tile'); if(!tiles.length) return;
  var canHover=window.matchMedia('(hover:hover) and (pointer:fine)').matches;
  var live=null;
  function stop(t){var v=t.querySelector('video');v.pause();v.muted=true;v.controls=false;t.classList.remove("is-live","is-preview");}
  tiles.forEach(function(t){
    var v=t.querySelector('video'), b=t.querySelector('.vp-play');
    if(canHover){
      t.addEventListener('mouseenter',function(){ if(t===live) return; v.muted=true; t.classList.add('is-preview'); var p=v.play(); if(p&&p.catch) p.catch(function(){}); });
      t.addEventListener('mouseleave',function(){ if(t===live) return; v.pause(); t.classList.remove('is-preview'); });
    }
    b.addEventListener('click',function(){
      if(live&&live!==t) stop(live);
      live=t; t.classList.remove('is-preview'); t.classList.add('is-live');
      v.muted=false; v.controls=true; v.loop=false; v.currentTime=0; var p=v.play(); if(p&&p.catch) p.catch(function(){});
    });
    v.addEventListener('ended',function(){ if(t===live){ live=null; stop(t); v.loop=true; v.currentTime=0; } });
  });
})();

// Speed: video posters below the first screen load only when they come near the viewport
(function(){
  var vs=document.querySelectorAll('video[data-poster]'); if(!vs.length) return;
  function set(v){v.poster=v.dataset.poster; v.removeAttribute('data-poster');}
  if(!('IntersectionObserver' in window)){vs.forEach(set);return;}
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){set(e.target);io.unobserve(e.target);}});},{rootMargin:'800px 0px'});
  vs.forEach(function(v){io.observe(v);});
})();

// Analytics events (GA4). Page views, scrolls, outbound links and PDF downloads are tracked automatically.
(function(){
  var ga=function(n,p){ if(typeof window.gtag==='function') window.gtag('event',n,p||{}); };
  // Contact clicks: email, LinkedIn, phone/WhatsApp
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a[href]'); if(!a) return;
    var h=a.getAttribute('href')||'', m=null;
    if(/^mailto:/i.test(h)) m='email';
    else if(/linkedin\.com/i.test(h)) m='linkedin';
    else if(/wa\.me|whatsapp/i.test(h)) m='whatsapp';
    else if(/^tel:/i.test(h)) m='phone';
    if(m) ga('contact_click',{method:m,link_text:(a.textContent||'').trim().slice(0,60)});
    if(/resume\.pdf/i.test(h)) ga('resume_download',{file_name:'janice-trinh-resume.pdf'});
  },true);
  // Contact form sent (Formspree success shows .cform-done)
  var f=document.getElementById('cform');
  if(f){ var d=f.querySelector('.cform-done');
    if(d&&window.MutationObserver) new MutationObserver(function(){ if(!d.hidden) ga('generate_lead',{method:'contact_form'}); }).observe(d,{attributes:true,attributeFilter:['hidden']}); }
  // Portfolio video plays (first play of each video per page view)
  var seen={};
  document.addEventListener('play',function(e){
    var v=e.target; if(!v||v.tagName!=='VIDEO') return;
    var src=(v.currentSrc||v.getAttribute('src')||'').split('/').pop().split('?')[0]||'video';
    if(seen[src]) return; seen[src]=1;
    ga('video_play',{video_name:src,page_path:location.pathname});
  },true);
})();
