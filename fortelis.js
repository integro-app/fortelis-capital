const header=document.getElementById('siteHeader');
const menuBtn=document.getElementById('menuBtn');
const navLinks=document.getElementById('navLinks');

window.addEventListener('scroll',()=>header.classList.toggle('scrolled',window.scrollY>10),{passive:true});

function closeMenu(){
  navLinks.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded','false');
  menuBtn.textContent='Menu';
}
menuBtn.addEventListener('click',()=>{
  const open=navLinks.classList.toggle('open');
  document.body.classList.toggle('menu-open',open);
  menuBtn.setAttribute('aria-expanded',String(open));
  menuBtn.textContent=open?'Fechar':'Menu';
});
navLinks.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));

const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
},{threshold:.10,rootMargin:'0px 0px -24px'});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));

document.querySelectorAll('.faq-item').forEach(item=>{
  const btn=item.querySelector('.faq-question');
  const answer=item.querySelector('.faq-answer');
  btn.addEventListener('click',()=>{
    const open=item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(other=>{
      if(other!==item){
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight=null;
      }
    });
    item.classList.toggle('open',!open);
    answer.style.maxHeight=open?null:answer.scrollHeight+'px';
  });
});
const first=document.querySelector('.faq-item.open .faq-answer');
if(first) first.style.maxHeight=first.scrollHeight+'px';

const form=document.getElementById('leadForm');
form.addEventListener('submit',async e=>{
  e.preventDefault();
  const resumo=[
    'Olá, Fortelis Capital.','','Gostaria de apresentar uma oportunidade/operação:',
    'Nome: '+document.getElementById('nome').value.trim(),
    'Empresa: '+document.getElementById('empresa').value.trim(),
    document.getElementById('telefone').value.trim()?'Telefone: '+document.getElementById('telefone').value.trim():'',
    'Interesse: '+document.getElementById('interesse').value,
    document.getElementById('valor').value.trim()?'Valor aproximado: '+document.getElementById('valor').value.trim():'',
    document.getElementById('mensagem').value.trim()?'Resumo: '+document.getElementById('mensagem').value.trim():''
  ].filter(Boolean).join('\n');
  try{await navigator.clipboard.writeText(resumo)}catch(err){
    const tmp=document.createElement('textarea');tmp.value=resumo;document.body.appendChild(tmp);tmp.select();document.execCommand('copy');tmp.remove();
  }
  window.open('https://instagram.com/forteliscapital','_blank','noopener');
  const b=form.querySelector('button[type="submit"]');const old=b.textContent;b.textContent='Resumo copiado ✓';setTimeout(()=>b.textContent=old,2200);
});