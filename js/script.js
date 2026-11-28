// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target.tagName === 'A') nav.classList.remove('open');
  });
}

// Agrandir les captures d'écran au clic
const box = document.createElement('dialog');
box.className = 'lightbox';
box.innerHTML = '<img alt="">';
document.body.appendChild(box);
box.addEventListener('click', () => box.close());
document.querySelectorAll('.gallery img, .zoom').forEach((img) => {
  img.addEventListener('click', () => {
    box.querySelector('img').src = img.src;
    box.querySelector('img').alt = img.alt;
    box.showModal();
  });
});

// Année du pied de page
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
