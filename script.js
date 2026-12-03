
// ==========================================
// MAX HELL TATTOO — SMOOTH JAVASCRIPT
// ==========================================


// ============ Footer year ============

const yearEl = document.getElementById('year');

if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}


// ============ Mobile navigation ============

const navToggle = document.getElementById('navToggle');
const primaryNav = document.getElementById('primaryNav');

if (navToggle && primaryNav) {

  navToggle.addEventListener('click', () => {

    const isOpen = primaryNav.classList.toggle('is-open');

    navToggle.setAttribute('aria-expanded', String(isOpen));

  });

  primaryNav.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

      primaryNav.classList.remove('is-open');

      navToggle.setAttribute('aria-expanded', 'false');

    });

  });

}


// ============ Contact form ============

const contactForm = document.getElementById('contactForm');
const formNote = document.getElementById('formNote');

if (contactForm && formNote) {

  contactForm.addEventListener('submit', (e) => {

    e.preventDefault();

    formNote.textContent =
      'Formulár zatiaľ nie je napojený na e-mail — kontaktuj radšej priamo telefonicky alebo cez Instagram.';

  });

}


// ============ Smooth gallery filter ============

const filterTabs = document.querySelectorAll('.filter-tab');
const galleryItems = document.querySelectorAll('.gallery-item');

if (filterTabs.length && galleryItems.length) {

  const applyFilter = (category) => {

    galleryItems.forEach(item => {

      clearTimeout(item.filterTimer);

      const match =
        category === 'vsetko' ||
        item.dataset.category === category;

      if (match) {

        if (item.hidden) {

          item.hidden = false;
          item.classList.add('is-hiding');

          requestAnimationFrame(() => {

            requestAnimationFrame(() => {

              item.classList.remove('is-hiding');

            });

          });

        } else {

          item.classList.remove('is-hiding');

        }

      } else {

        item.classList.add('is-hiding');

        item.filterTimer = setTimeout(() => {

          item.hidden = true;

        }, 350);

      }

    });


    filterTabs.forEach(tab => {

      const active = tab.dataset.filter === category;

      tab.classList.toggle('is-active', active);

      tab.setAttribute('aria-selected', String(active));

    });

  };


  filterTabs.forEach(tab => {

    tab.addEventListener('click', () => {

      const category = tab.dataset.filter;

      applyFilter(category);

      history.replaceState(
        null,
        '',
        category === 'vsetko'
          ? 'galeria.html'
          : `#${category}`
      );

    });

  });


  const initial =
    window.location.hash.replace('#', '') || 'vsetko';

  const validInitial =
    [...filterTabs].some(tab => tab.dataset.filter === initial)
      ? initial
      : 'vsetko';

  applyFilter(validInitial);

}


// ============ Smooth page transitions ============

document.addEventListener('click', (e) => {

  const link = e.target.closest('a');

  if (!link) return;

  if (
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey ||
    e.altKey ||
    link.target === '_blank' ||
    link.hasAttribute('download')
  ) return;

  const url = new URL(link.href, window.location.href);

  // Len odkazy na inú stránku v rámci tejto webovej stránky
  if (
    url.origin !== window.location.origin ||
    url.pathname === window.location.pathname ||
    url.protocol !== 'http:' && url.protocol !== 'https:'
  ) return;

  e.preventDefault();

  document.body.classList.add('page-leaving');

  setTimeout(() => {

    window.location.href = url.href;

  }, 250);

});


// ============ Reveal on scroll ============

const revealElements = document.querySelectorAll(
  '.section, .gallery-hero, .divider'
);

if ('IntersectionObserver' in window) {

  const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        entry.target.classList.add('is-visible');

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.08,
    rootMargin: '0px 0px -35px 0px'
  });


  revealElements.forEach(element => {

    element.classList.add('reveal-on-scroll');

    revealObserver.observe(element);

  });

} else {

  revealElements.forEach(element => {

    element.classList.add('is-visible');

  });

}
