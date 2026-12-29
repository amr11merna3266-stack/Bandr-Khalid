const toggle=document.getElementById('langToggle');
let lang='ar';
toggle.addEventListener('click',()=>{
  lang=lang==='ar'?'en':'ar';
  document.documentElement.lang=lang;
  document.documentElement.dir=lang==='ar'?'rtl':'ltr';
  document.querySelectorAll('[data-ar][data-en]').forEach(el=>{el.textContent=el.dataset[lang]});
  toggle.textContent=lang==='ar'?'EN':'عربي';
});
