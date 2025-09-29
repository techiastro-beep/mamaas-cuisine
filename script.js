// Premium interactions for Mama's Cuisine
document.addEventListener('DOMContentLoaded', () => {
  // slideshow
  const slides = document.querySelectorAll('.hero-slideshow .slide');
  let idx = 0;
  function showSlide(i){
    slides.forEach((s, j) => s.classList.toggle('active', j===i));
  }
  if(slides.length) showSlide(0);
  setInterval(() => { if(slides.length){ idx = (idx+1) % slides.length; showSlide(idx); } }, 5000);

  // mobile hamburger
  const hb = document.getElementById('hamburger');
  const nav = document.getElementById('mainNav');
  hb && hb.addEventListener('click', () => {
    if(nav.style.display==='flex'){ nav.style.display=''; }
    else { nav.style.display='flex'; nav.style.flexDirection='column'; }
  });

  // theme toggle (dark/light)
  const themeToggle = document.getElementById('themeToggle');
  themeToggle && themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark');
    const isDark = document.body.classList.contains('dark');
    themeToggle.textContent = isDark ? '☀️' : '🌙';
    localStorage.setItem('mamas_theme', isDark ? 'dark' : 'light');
  });
  // restore theme
  if(localStorage.getItem('mamas_theme')==='dark'){ document.body.classList.add('dark'); const t = document.getElementById('themeToggle'); if(t) t.textContent='☀️'; }

  // reservation form simple flow
  const reservationForm = document.getElementById('reservationForm');
  reservationForm && reservationForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert('🎉 Reservation requested! We will confirm by phone or email.');
    reservationForm.reset();
  });

  // contact form
  const contactForm = document.getElementById('contactForm');
  contactForm && contactForm.addEventListener('submit', function(e){
    e.preventDefault();
    alert('✅ Thanks! Your message was sent to Mama\'s Cuisine.');
    contactForm.reset();
  });

  // order buttons simple toast
  document.querySelectorAll('.order').forEach(b=> b.addEventListener('click', ()=> showToast('Added to order')));

  // toast util
  function showToast(text){ const t=document.createElement('div'); t.textContent=text; Object.assign(t.style,{position:'fixed',right:'20px',bottom:'140px',background:'rgba(0,0,0,0.8)',color:'#fff',padding:'10px 14px',borderRadius:'8px',zIndex:9999}); document.body.appendChild(t); setTimeout(()=>t.style.opacity='0',1900); setTimeout(()=>t.remove(),2600); }

  // special offer popup
  const offer = document.getElementById('specialOffer');
  const closeOffer = document.getElementById('closeOffer');
  const claimOffer = document.getElementById('claimOffer');
  if(offer){ setTimeout(()=> { offer.style.display='block'; offer.setAttribute('aria-hidden','false'); }, 1200); }
  closeOffer && closeOffer.addEventListener('click', ()=> { offer.style.display='none'; offer.setAttribute('aria-hidden','true'); });
  claimOffer && claimOffer.addEventListener('click', ()=> { alert('Offer claimed! Show this message at the restaurant.'); offer.style.display='none'; });

});
