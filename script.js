// Smooth scroll for nav items and footer links
document.addEventListener('click', (e)=>{
  const t = e.target.closest('[data-scroll]') || e.target.closest('.nav-item');
  if(t){
    const sel = t.dataset.scroll || t.getAttribute('data-scroll');
    const el = document.querySelector(sel);
    if(el){ el.scrollIntoView({behavior:'smooth'}); }
    e.preventDefault();
  }
  const link = e.target.closest('[data-url]');
  if(link){
    const url = link.dataset.url;
    if(url){ window.open(url, '_blank', 'noopener'); }
    e.preventDefault();
  }
});

// Simple slider
const slides = document.getElementById('slides');
let idx = 0;
function move(n){
  const total = slides.children.length;
  idx = (idx + n + total) % total;
  slides.style.transform = `translateX(-${idx*100}%)`;
}
document.querySelector('.prev').addEventListener('click', ()=>move(-1));
document.querySelector('.next').addEventListener('click', ()=>move(1));

// Fake stat animation
const stat = document.getElementById('stat-num');
let v = 0;
const target = 1024;
const step = () => {
  v += Math.ceil((target - v)/8);
  stat.textContent = v.toLocaleString();
  if(v < target) requestAnimationFrame(step);
};
requestAnimationFrame(step);

// Theme toggle
const toggle = document.getElementById('theme-toggle');
toggle.addEventListener('click', ()=>{
  const dark = document.documentElement.classList.toggle('dark');
  toggle.setAttribute('aria-pressed', String(dark));
});
