
(function(){
 const $=(s,r=document)=>r.querySelector(s);
 const $$=(s,r=document)=>Array.from(r.querySelectorAll(s));
 window.toggleMenu=function(){const n=$('#primaryNav');if(n){const opened=n.classList.toggle('open');const b=document.querySelector('.menu-toggle');if(b)b.setAttribute('aria-expanded',String(opened));}const side=$('#sidebar');if(side)side.classList.toggle('open')};
 const games=[
  {id:'KR001',name:'Sudoku',icon:'🧩',href:'games/sudoku.html'},
  {id:'KR002',name:'Blackjack Collection',icon:'🃏',href:'games/blackjack.html'},
  {id:'KR003',name:'Mine Sweeper',icon:'💣',href:'games/minesweeper.html'},
  {id:'KR004',name:'Othello Collection',icon:'⚫',href:'games/othello.html'},
  {id:'KR005',name:'Idaline Travel Achievements',icon:'🚃',href:'games/idaline-travel.html'},
  {id:'KR006',name:'Numerical Reasoning',icon:'🔢',href:'games/number-guess.html'},
  {id:'KR007',name:'Sig Project 2026',icon:'🚀',href:'games/sig-project.html'},
  {id:'KR008',name:'Digital Staff Simulation',icon:'🧭',href:'games/digital-staff.html'},
  {id:'KR009',name:'Train Simulator',icon:'🚆',href:'games/train-simulator.html'}
 ];
 window.KR_GAMES=games;
 const keys=['krOfficialProgress','krProgress','krGameProgress','KR_PROGRESS'];
 function readProgress(){
  let merged={};
  keys.forEach(k=>{try{const x=JSON.parse(localStorage.getItem(k)||'{}');if(x&&typeof x==='object')merged={...merged,...x}}catch(e){}});
  // Legacy common.js used krOfficialProgress; retain existing records.
  return merged;
 }
 window.krData=readProgress;
 window.krProgressCount=function(){return games.filter(g=>!!readProgress()[g.id]).length};
 window.krUnlock=function(id){
  const d=readProgress();d[id]=d[id]||new Date().toISOString();
  localStorage.setItem('krOfficialProgress',JSON.stringify(d));
  localStorage.setItem('ypcProgress',JSON.stringify(d));
 };
 window.YPC={
  cartKey:'ypcCart',ordersKey:'ypcOrders',
  cart(){try{return JSON.parse(localStorage.getItem(this.cartKey)||'[]')}catch(e){return[]}},
  orders(){try{return JSON.parse(localStorage.getItem(this.ordersKey)||'[]')}catch(e){return[]}},
  saveCart(v){localStorage.setItem(this.cartKey,JSON.stringify(v));this.updateBadge()},
  updateBadge(){const n=this.cart().reduce((s,x)=>s+(x.qty||1),0);$$('[data-cart-count]').forEach(e=>e.textContent=n)},
  money(v){return new Intl.NumberFormat('ja-JP',{style:'currency',currency:'JPY',maximumFractionDigits:0}).format(v)}
 };
 document.addEventListener('DOMContentLoaded',()=>{
  YPC.updateBadge();
  const y=document.querySelector('[data-year]');if(y)y.textContent=new Date().getFullYear();
  const current=(location.pathname.split('/').pop()||'index.html').toLowerCase();
  $$('#primaryNav a').forEach(a=>{const target=(a.getAttribute('href')||'').toLowerCase();if(target===current){a.classList.add('active');a.setAttribute('aria-current','page')}});
});
})();
