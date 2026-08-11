(function(){
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>Array.from(r.querySelectorAll(s));
function modal(c){let m=document.createElement('div');m.className='modal';m.innerHTML='<div class="modalbox"><button class="close">×</button>'+c+'</div>';document.body.appendChild(m);m.querySelector('.close').onclick=()=>m.remove();m.onclick=e=>{if(e.target===m)m.remove()}}
document.addEventListener('DOMContentLoaded',()=>{
  if($('#menu'))$('#menu').onclick=()=>$('#side').classList.toggle('open');
  document.addEventListener('keydown',e=>{if(e.key==='/'&&!/input|textarea/i.test(document.activeElement.tagName)){e.preventDefault();$('#globalSearch')?.focus()}});
  if($('#globalSearch'))$('#globalSearch').onkeydown=e=>{if(e.key==='Enter'&&e.target.value.trim())location.href='students.html?q='+encodeURIComponent(e.target.value.trim())};
  if($('#quickAdd'))$('#quickAdd').onclick=()=>modal('<h2>Quick add</h2><div class="modulegrid"><a class="module" href="student-create.html"><span class="icon">🎓</span><b>Student</b></a><a class="module" href="behaviour.html"><span class="icon">⚠</span><b>Behaviour</b></a><a class="module" href="rewards.html"><span class="icon">🏆</span><b>Reward</b></a><a class="module" href="exam-manual.html"><span class="icon">🎓</span><b>Exam</b></a></div>');
});})();