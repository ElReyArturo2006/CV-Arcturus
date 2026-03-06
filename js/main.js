/* =========================================
   CV Pablo Ruíz Méndez — main.js
   ========================================= */

'use strict';

// ===== SCROLL PROGRESS BAR =====
const scrollBar = document.createElement('div');
scrollBar.className = 'scroll-bar';
document.body.prepend(scrollBar);

window.addEventListener('scroll', () => {
  const pct = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
  scrollBar.style.width = `${Math.min(pct, 100)}%`;
});

// ===== CUSTOM CURSOR =====
const cursor = document.getElementById('cursor');
const follower = document.getElementById('cursorFollower');
let mx = 0, my = 0, fx = 0, fy = 0;

document.addEventListener('mousemove', e => {
  mx = e.clientX;
  my = e.clientY;
  cursor.style.left = mx + 'px';
  cursor.style.top  = my + 'px';
});

function animateFollower() {
  fx += (mx - fx) * 0.12;
  fy += (my - fy) * 0.12;
  follower.style.left = fx + 'px';
  follower.style.top  = fy + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

// Cursor states
document.querySelectorAll('a, button, .project-card, .tool-bubble, .lang-card, .contact-item').forEach(el => {
  el.addEventListener('mouseenter', () => { cursor.style.transform = 'translate(-50%,-50%) scale(2)'; });
  el.addEventListener('mouseleave', () => { cursor.style.transform = 'translate(-50%,-50%) scale(1)'; });
});

// ===== SCROLL REVEAL =====
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      // Trigger skill bars
      if (entry.target.classList.contains('skill-item')) {
        entry.target.classList.add('visible');
      }
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

document.querySelectorAll('[data-aos], .skill-item').forEach(el => observer.observe(el));

// ===== SECTION NAV — SMOOTH SCROLL + ACTIVE =====
const navPills = document.querySelectorAll('.nav-pill');

navPills.forEach(pill => {
  pill.addEventListener('click', () => {
    const target = document.getElementById(pill.dataset.section);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    navPills.forEach(p => p.classList.remove('active'));
    pill.classList.add('active');
  });
});

// Update active pill on scroll
const sections = document.querySelectorAll('.section');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      navPills.forEach(p => {
        p.classList.toggle('active', p.dataset.section === id);
      });
    }
  });
}, { threshold: 0.35 });
sections.forEach(s => sectionObserver.observe(s));

// ===== PROJECT FILTER =====
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card[data-tags]');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    projectCards.forEach(card => {
      const tags = card.dataset.tags || '';
      const show = filter === 'all' || tags.includes(filter);
      if (show) {
        card.classList.remove('hidden');
        card.style.animation = 'cardEntrance 0.4s cubic-bezier(0.4,0,0.2,1) both';
        setTimeout(() => { card.style.animation = ''; }, 500);
      } else {
        card.classList.add('hidden');
      }
    });
  });
});

// ===== SKILLS TABS =====
const skillTabs = document.querySelectorAll('.skill-tab');
const skillPanels = document.querySelectorAll('.skills-panel');

skillTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    skillTabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const panelId = `tab-${tab.dataset.tab}`;
    skillPanels.forEach(p => {
      p.classList.remove('active');
      if (p.id === panelId) {
        p.classList.add('active');
        // Re-trigger skill bars
        p.querySelectorAll('.skill-item').forEach(item => {
          item.classList.remove('visible');
          setTimeout(() => item.classList.add('visible'), 50);
        });
        // Re-trigger data-aos in panel
        p.querySelectorAll('[data-aos]').forEach(el => {
          el.classList.remove('visible');
          setTimeout(() => el.classList.add('visible'), 100);
        });
      }
    });
  });
});

// ===== 3D CARD TILT =====
document.querySelectorAll('.project-card:not(.project-card--add)').forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width  - 0.5;
    const y = (e.clientY - rect.top)  / rect.height - 0.5;
    card.style.transform = `translateY(-4px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform 0.5s cubic-bezier(0.4,0,0.2,1)';
    setTimeout(() => { card.style.transition = ''; }, 500);
  });
});

// ===== CONTACT FORM =====
const form = document.getElementById('contactForm');
if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('button[type="submit"]');
    btn.textContent = '✓ Enviado — ¡Gracias!';
    btn.style.background = 'var(--green)';
    btn.style.borderColor = 'var(--green)';
    btn.style.color = 'var(--navy)';
    btn.disabled = true;
    setTimeout(() => {
      btn.innerHTML = `Enviar mensaje <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`;
      btn.style.cssText = '';
      btn.disabled = false;
      form.reset();
    }, 3000);
  });
}

// ===== FLOATING LABEL INPUTS =====
document.querySelectorAll('.form-group input, .form-group textarea').forEach(input => {
  input.addEventListener('focus', () => {
    input.parentElement.querySelector('label')?.classList.add('active');
  });
  input.addEventListener('blur', () => {
    if (!input.value) {
      input.parentElement.querySelector('label')?.classList.remove('active');
    }
  });
});

// ===== TIMELINE — CLICK TO EXPAND =====
document.querySelectorAll('.occ-item').forEach(item => {
  item.addEventListener('click', () => {
    document.querySelectorAll('.occ-item').forEach(i => i.classList.remove('occ-item--active'));
    item.classList.add('occ-item--active');
  });
});

// ===== TYPING EFFECT — hero eyebrow =====
const eyebrow = document.querySelector('.hero-eyebrow');
if (eyebrow) {
  const text = eyebrow.textContent;
  eyebrow.textContent = '';
  let i = 0;
  const typeInterval = setInterval(() => {
    eyebrow.textContent += text[i++];
    if (i >= text.length) clearInterval(typeInterval);
  }, 55);
}

// ===== PARALLAX — bg glows on mouse =====
document.addEventListener('mousemove', e => {
  const nx = (e.clientX / window.innerWidth  - 0.5) * 30;
  const ny = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelector('.glow-1').style.transform = `translate(${nx}px, ${ny}px)`;
  document.querySelector('.glow-2').style.transform = `translate(${-nx * 0.7}px, ${-ny * 0.7}px)`;
});

// ===== KEYBOARD NAV =====
document.addEventListener('keydown', e => {
  if (e.key === '1') scrollToSection('proyectos');
  if (e.key === '2') scrollToSection('habilidades');
  if (e.key === '3') scrollToSection('ocupaciones');
  if (e.key === '4') scrollToSection('educacion');
  if (e.key === '5') scrollToSection('contacto');
});

function scrollToSection(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== CONSOLE EASTER EGG =====
console.log(
  '%c👋 ¡Hola! Soy Pablo Ruíz Méndez\n%c💡 Este CV está hecho con HTML, CSS y JS puro.\n%c📫 pablo.ruiz.dev@email.com',
  'font-size:18px;font-weight:bold;color:#00d4ff;',
  'font-size:13px;color:#888;',
  'font-size:13px;color:#aaa;'
);

// ===== INIT =====
// Make first skills panel items visible after load
window.addEventListener('load', () => {
  setTimeout(() => {
    document.querySelectorAll('#tab-tech .skill-item').forEach(item => item.classList.add('visible'));
  }, 800);
});
