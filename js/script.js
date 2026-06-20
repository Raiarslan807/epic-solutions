const header = document.querySelector('.header');
const topBtn = document.querySelector('#topBtn');
const loader = document.querySelector('.loader');
const cursor = document.querySelector('.cursor');
const menuBtn = document.querySelector('.menu-btn');
const navPanel = document.querySelector('.nav-panel');
const year = document.querySelector('#year');

if (year) {
  year.textContent = new Date().getFullYear();
}

window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 40);
  topBtn.classList.toggle('show', window.scrollY > 500);
});

const reveals = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('show');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

reveals.forEach((el) => revealObserver.observe(el));

const counters = document.querySelectorAll('.metric-value');
const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;

      const el = entry.target;
      const target = Number(el.dataset.target || 0);
      const duration = 1400;
      const start = performance.now();

      const animate = (now) => {
        const progress = Math.min((now - start) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = value;

        if (progress < 1) {
          requestAnimationFrame(animate);
        } else {
          el.textContent = target;
        }
      };

      requestAnimationFrame(animate);
      counterObserver.unobserve(el);
    });
  },
  { threshold: 0.4 }
);

counters.forEach((counter) => counterObserver.observe(counter));

if (cursor) {
  document.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
  });

  const hoverItems = document.querySelectorAll('a, button, .service-card, .work-card, .testimonial-card, .process-step');

  hoverItems.forEach((item) => {
    item.addEventListener('mouseenter', () => {
      cursor.style.width = '32px';
      cursor.style.height = '32px';
      cursor.style.background = 'rgba(91, 124, 255, 0.24)';
    });

    item.addEventListener('mouseleave', () => {
      cursor.style.width = '18px';
      cursor.style.height = '18px';
      cursor.style.background = 'rgba(91, 124, 255, 0.18)';
    });
  });
}

window.addEventListener('load', () => {
  setTimeout(() => {
    loader.classList.add('hide');
  }, 800);
});

menuBtn.addEventListener('click', () => {
  navPanel.classList.toggle('active');
});

const navLinks = document.querySelectorAll('.nav-links a');
navLinks.forEach((link) => {
  link.addEventListener('click', () => {
    navPanel.classList.remove('active');
  });
});

topBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

