// Enkel interaktivitet: sätt årtal i footern och hantera mobilmeny & knapp
document.addEventListener('DOMContentLoaded', ()=>{
    // Sätt aktuellt år
    const yearEl = document.getElementById('year');
    if(yearEl) yearEl.textContent = new Date().getFullYear();
    
    
    // Mobilmeny
    const nav = document.getElementById('mainNav');
    const toggle = document.getElementById('navToggle');
    toggle.addEventListener('click', ()=>{
    nav.classList.toggle('show');
    });
    
    
    // CTA-knappen
    const cta = document.getElementById('ctaButton');
    cta.addEventListener('click', ()=>{
    // Byt gärna ut till verklig länk eller formulär
    alert('Tack! Vi hör av oss snart.');
    });
    });
    // Tema-växling
const toggleTheme = document.getElementById('themeToggle');
toggleTheme.addEventListener('click', ()=>{
document.body.classList.toggle('dark');
toggleTheme.textContent = document.body.classList.contains('dark') ? '☀️' : '🌙';
});