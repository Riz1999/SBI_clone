// Mobile nav toggle
(function(){
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.getElementById('primary-nav');
  if(toggle && nav){
    toggle.addEventListener('click', function(){
      var isOpen = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(isOpen));
    });
  }
})();

// Dismiss notice
(function(){
  var dismiss = document.querySelector('.notice__dismiss');
  var notice = document.querySelector('.notice');
  if(dismiss && notice){
    dismiss.addEventListener('click', function(){
      notice.style.display = 'none';
    });
  }
})();


