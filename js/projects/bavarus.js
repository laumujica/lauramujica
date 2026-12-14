(function(){
  var button = document.querySelector('.project-back-to-top--bavarus');
  var footer = document.querySelector('.bavarus-footer');
  if (!button || !footer) return;
  function keepAboveFooter(){
    var overlap = Math.max(0, window.innerHeight - footer.getBoundingClientRect().top);
    button.style.bottom = (20 + overlap) + 'px';
  }
  window.addEventListener('scroll', keepAboveFooter, {passive:true});
  window.addEventListener('resize', keepAboveFooter);
  keepAboveFooter();
})();
