
const header = document.getElementById('siteHeader');
const menuBtn = document.getElementById('menuBtn');
const navLinks = document.getElementById('navLinks');

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 8);
}, { passive: true });

function closeMenu(){
  navLinks.classList.remove('open');
  document.body.classList.remove('menu-open');
  menuBtn.setAttribute('aria-expanded','false');
  menuBtn.textContent = '☰';
}

menuBtn.addEventListener('click', () => {
  const open = navLinks.classList.toggle('open');
  document.body.classList.toggle('menu-open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? '×' : '☰';
});
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: .12, rootMargin: '0px 0px -30px' });

document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

document.querySelectorAll('.faq-item').forEach(item => {
  const btn = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  btn.addEventListener('click', () => {
    const open = item.classList.contains('open');
    document.querySelectorAll('.faq-item.open').forEach(other => {
      if(other !== item){
        other.classList.remove('open');
        other.querySelector('.faq-answer').style.maxHeight = null;
      }
    });
    item.classList.toggle('open', !open);
    answer.style.maxHeight = open ? null : answer.scrollHeight + 'px';
  });
});

const firstFaq = document.querySelector('.faq-item.open .faq-answer');
if(firstFaq) firstFaq.style.maxHeight = firstFaq.scrollHeight + 'px';

const form = document.getElementById('leadForm');
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const nome = document.getElementById('nome').value.trim();
  const empresa = document.getElementById('empresa').value.trim();
  const telefone = document.getElementById('telefone').value.trim();
  const interesse = document.getElementById('interesse').value;
  const valor = document.getElementById('valor').value.trim();
  const mensagem = document.getElementById('mensagem').value.trim();

  const resumo = [
    'Olá, Fortelis Capital.',
    '',
    'Gostaria de apresentar uma oportunidade/operação:',
    'Nome: ' + nome,
    'Empresa: ' + empresa,
    telefone ? 'Telefone: ' + telefone : '',
    'Interesse: ' + interesse,
    valor ? 'Valor aproximado: ' + valor : '',
    mensagem ? 'Resumo: ' + mensagem : ''
  ].filter(Boolean).join('\\n');

  try{
    await navigator.clipboard.writeText(resumo);
  }catch(e){
    const tmp = document.createElement('textarea');
    tmp.value = resumo;
    document.body.appendChild(tmp);
    tmp.select();
    document.execCommand('copy');
    tmp.remove();
  }

  window.open('https://instagram.com/forteliscapital', '_blank', 'noopener');
  const btn = form.querySelector('button[type="submit"]');
  const old = btn.textContent;
  btn.textContent = 'Resumo copiado ✓';
  setTimeout(() => btn.textContent = old, 2400);
});

const heroMedia = document.querySelector('.hero-media img');
if(heroMedia && !window.matchMedia('(prefers-reduced-motion: reduce)').matches){
  window.addEventListener('scroll', () => {
    const y = Math.min(window.scrollY * .035, 14);
    heroMedia.style.transform = 'scale(1.04) translateY(' + y + 'px)';
  }, { passive: true });
}
