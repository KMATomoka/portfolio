// Menu mobile
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const open = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', open);
  });
}

// Visionneuse : clic pour agrandir, flèches pour naviguer, Échap pour fermer
const images = [...document.querySelectorAll('.gallery img, .zoom')];
if (images.length) {
  const box = document.createElement('dialog');
  box.className = 'lightbox';
  box.innerHTML =
    '<img alt="">' +
    '<button class="lb-prev" aria-label="Image précédente">‹</button>' +
    '<button class="lb-next" aria-label="Image suivante">›</button>' +
    '<button class="lb-close" aria-label="Fermer">×</button>';
  document.body.appendChild(box);
  const big = box.querySelector('img');
  let current = 0;

  const show = (i) => {
    current = (i + images.length) % images.length;
    big.src = images[current].src;
    big.alt = images[current].alt;
  };
  images.forEach((img, i) => img.addEventListener('click', () => { show(i); box.showModal(); }));
  box.querySelector('.lb-prev').addEventListener('click', (e) => { e.stopPropagation(); show(current - 1); });
  box.querySelector('.lb-next').addEventListener('click', (e) => { e.stopPropagation(); show(current + 1); });
  box.querySelector('.lb-close').addEventListener('click', () => box.close());
  big.addEventListener('click', () => box.close());
  box.addEventListener('click', (e) => { if (e.target === box) box.close(); });
  document.addEventListener('keydown', (e) => {
    if (!box.open) return;
    if (e.key === 'ArrowLeft') show(current - 1);
    if (e.key === 'ArrowRight') show(current + 1);
  });
  if (images.length < 2) box.classList.add('single');
}

// Apparition douce des blocs au défilement
const blocks = document.querySelectorAll('.card, .comp > div, .theme, .timeline li, details');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('shown'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -40px 0px' });
  // Seuls les blocs encore hors de l'écran au chargement sont animés
  blocks.forEach((b) => {
    if (b.getBoundingClientRect().top < window.innerHeight) return;
    b.classList.add('reveal');
    io.observe(b);
  });
}

// Contact : boutons « Copier »
document.querySelectorAll('.copy').forEach((btn) => {
  btn.addEventListener('click', async () => {
    const text = btn.dataset.copy;
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      // Méthode de secours pour les navigateurs qui bloquent le presse-papiers
      const tmp = document.createElement('textarea');
      tmp.value = text;
      tmp.style.position = 'fixed';
      tmp.style.opacity = '0';
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand('copy');
      tmp.remove();
    }
    btn.textContent = 'Copié ✓';
    btn.classList.add('done');
    setTimeout(() => { btn.textContent = 'Copier'; btn.classList.remove('done'); }, 2000);
  });
});

// Contact : le formulaire prépare un e-mail dans la messagerie du visiteur
const form = document.getElementById('contact-form');
if (form) {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const d = new FormData(form);
    const qui = d.get('nom') + (d.get('entreprise') ? ' (' + d.get('entreprise') + ')' : '');
    const sujet = d.get('objet') + ' — ' + qui;
    const corps = d.get('message') + '\n\n' + qui;
    window.location.href = 'mailto:chalumeaunoa@gmail.com?subject=' +
      encodeURIComponent(sujet) + '&body=' + encodeURIComponent(corps);
  });
}

// Année du pied de page
const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
