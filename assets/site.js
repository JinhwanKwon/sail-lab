(function(){
function init(){
 const toggle=document.querySelector('.nav-toggle'),nav=document.querySelector('.nav');
 if(toggle&&nav)toggle.addEventListener('click',()=>{let open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));});
 const filters=document.querySelector('#pub-filters');if(!filters)return;
 const fields=['search','area','year','kind'].map(x=>document.getElementById('pub-'+x));
 const items=[...document.querySelectorAll('.pub[data-area]')],count=document.getElementById('pub-count'),empty=document.getElementById('pub-empty');
 function filter(){const [q,a,y,k]=fields.map(x=>x.value.toLowerCase().trim());let n=0;items.forEach(el=>{const ok=(!q||q.split(/\s+/).every(w=>el.textContent.toLowerCase().includes(w)))&&(!a||el.dataset.area===a)&&(!y||el.dataset.year===y)&&(!k||el.dataset.kind===k);el.hidden=!ok;if(ok)n++});count.textContent=n+' / '+items.length+(document.documentElement.lang==='ja'?' 件':document.documentElement.lang==='ko'?' 건':' records');empty.hidden=n!==0;}
 fields.forEach(f=>f.addEventListener('input',filter));document.getElementById('pub-reset').addEventListener('click',()=>{fields.forEach(f=>f.value='');filter()});filter();
}
window.sailInit=init; if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
