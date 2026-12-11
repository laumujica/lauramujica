
(function(){
  /* ---------- Tabs ---------- */
  var tabs = Array.prototype.slice.call(document.querySelectorAll('#views .tab'));
  function select(t, focus){
    tabs.forEach(function(x){
      var on = x === t;
      x.setAttribute('aria-selected', on ? 'true' : 'false');
      x.tabIndex = on ? 0 : -1;
      document.getElementById(x.getAttribute('aria-controls')).hidden = !on;
    });
    if (focus) t.focus();
  }
  tabs.forEach(function(t, i){
    t.addEventListener('click', function(){ select(t); });
    t.addEventListener('keydown', function(e){
      var n = null;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = tabs[(i+1) % tabs.length];
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = tabs[(i-1+tabs.length) % tabs.length];
      else if (e.key === 'Home') n = tabs[0];
      else if (e.key === 'End') n = tabs[tabs.length-1];
      if (n) { e.preventDefault(); select(n, true); }
    });
  });

  /* ---------- Section label highlight ---------- */
  var secs = document.querySelectorAll('[data-sec]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(en){ en.target.classList.toggle('in-view', en.isIntersecting); });
    }, { rootMargin:'-35% 0px -55% 0px' });
    secs.forEach(function(s){ io.observe(s); });
  } else { secs.forEach(function(s){ s.classList.add('in-view'); }); }
})();


(function(){
  var button = document.querySelector('.project-back-to-top--vrs');
  var footer = document.querySelector('.site-footer');
  if (!button || !footer) return;
  function keepAboveFooter(){
    var overlap = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
    button.style.bottom = (20 + overlap) + 'px';
  }
  window.addEventListener('scroll', keepAboveFooter, {passive:true});
  window.addEventListener('resize', keepAboveFooter);
  keepAboveFooter();
})();
