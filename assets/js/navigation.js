(function(){
  function setupMobileNavigation(){
    var header=document.querySelector('.nav');
    var button=document.querySelector('.mobile-menu-toggle');
    if(!header || !button || button.dataset.ready==='1') return;
    button.dataset.ready='1';
    button.addEventListener('click',function(event){
      event.preventDefault();
      event.stopPropagation();
      var opened=header.classList.toggle('menu-open');
      button.setAttribute('aria-expanded',opened?'true':'false');
      button.setAttribute('aria-label',opened?'بستن منو':'باز کردن منو');
    });
    header.querySelectorAll('nav a[data-page]').forEach(function(link){
      link.addEventListener('click',function(){
        header.classList.remove('menu-open');
        button.setAttribute('aria-expanded','false');
      });
    });
  }
  if(document.readyState==='loading'){
    document.addEventListener('DOMContentLoaded',setupMobileNavigation);
  }else{
    setupMobileNavigation();
  }
})();
