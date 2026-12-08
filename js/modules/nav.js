/* Navigation, Dropdowns, Mobile Drawer & Active Link Controller */
export function initNav() {
  const navbar = document.querySelector('.navbar');
  const mobileToggle = document.querySelector('.mobile-toggle');
  const mobileDrawer = document.querySelector('.mobile-drawer');
  const drawerOverlay = document.querySelector('.drawer-overlay');

  // Sticky navbar shadow on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 30) {
      navbar?.classList.add('scrolled');
    } else {
      navbar?.classList.remove('scrolled');
    }
  }, { passive: true });

  // Mobile Drawer Toggle
  function openDrawer() {
    mobileDrawer?.classList.add('open');
    drawerOverlay?.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeDrawer() {
    mobileDrawer?.classList.remove('open');
    drawerOverlay?.classList.remove('active');
    document.body.style.overflow = '';
  }

  mobileToggle?.addEventListener('click', openDrawer);
  drawerOverlay?.addEventListener('click', closeDrawer);

  document.querySelectorAll('.drawer-close, .mobile-drawer a.nav-link').forEach(el => {
    el.addEventListener('click', closeDrawer);
  });

  // Desktop Dropdown Click / Keyboard Accessibility
  const dropdowns = document.querySelectorAll('.nav-item-dropdown');
  dropdowns.forEach(dd => {
    const trigger = dd.querySelector('.nav-dropdown-trigger');
    trigger?.addEventListener('click', (e) => {
      // Allow toggle on click for touch / keyboard devices
      if (trigger.getAttribute('href') === '#') {
        e.preventDefault();
      }
      const isOpen = dd.classList.contains('open');
      dropdowns.forEach(other => other.classList.remove('open'));
      if (!isOpen) dd.classList.add('open');
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.nav-item-dropdown')) {
      dropdowns.forEach(dd => dd.classList.remove('open'));
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      dropdowns.forEach(dd => dd.classList.remove('open'));
      closeDrawer();
    }
  });

  // Mobile Drawer Submenu Accordions
  document.querySelectorAll('.drawer-group-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const group = btn.closest('.drawer-group');
      const isOpen = group?.classList.contains('open');
      document.querySelectorAll('.drawer-group').forEach(g => g.classList.remove('open'));
      if (!isOpen && group) {
        group.classList.add('open');
      }
    });
  });

  // Active Link Controller
  initActiveNav();
}

function initActiveNav() {
  const currentPath = window.location.pathname.toLowerCase();
  const rawPage = currentPath.split('/').pop().split('?')[0].split('#')[0];
  const pageName = rawPage || 'index.html';

  const isStorePage = pageName.includes('store') ||
                      pageName.includes('catalog') ||
                      pageName.includes('product') ||
                      pageName.includes('cart') ||
                      pageName.includes('checkout') ||
                      pageName.includes('confirmation');

  const navLinks = document.querySelectorAll('.nav-menu a, .mobile-drawer a');

  // Highlight exact matching page links in desktop nav & dropdowns & mobile drawer
  if (pageName !== 'index.html' && pageName !== '') {
    navLinks.forEach(link => {
      const href = (link.getAttribute('href') || '').toLowerCase().split('#')[0];
      if (!href) return;

      if (isStorePage && href === 'store.html') {
        link.classList.add('active');
      } else if (href === pageName) {
        link.classList.add('active');
        // Also highlight parent dropdown trigger if inside a dropdown
        const parentDropdown = link.closest('.nav-item-dropdown');
        if (parentDropdown) {
          parentDropdown.querySelector('.nav-dropdown-trigger')?.classList.add('active');
        }
        // Also open parent drawer group if inside mobile drawer
        const parentGroup = link.closest('.drawer-group');
        if (parentGroup) {
          parentGroup.classList.add('open');
        }
      } else {
        link.classList.remove('active');
      }
    });
    return;
  }

  // On index.html: highlight Home or active scroll section
  const sectionIds = ['methodology', 'academy', 'healing', 'community', 'journal'];
  const sections = sectionIds.map(id => document.getElementById(id)).filter(Boolean);

  function highlightSection(id) {
    navLinks.forEach(link => {
      const href = link.getAttribute('href') || '';
      if (href === `#${id}` || href.endsWith(`#${id}`)) {
        link.classList.add('active');
      } else if (href.includes('#')) {
        link.classList.remove('active');
      }
    });
  }

  function handleScroll() {
    if (sections.length === 0) return;
    const scrollPosition = window.scrollY + 120;

    if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 50)) {
      highlightSection(sections[sections.length - 1].id);
      return;
    }

    let currentSectionId = null;
    for (let i = 0; i < sections.length; i++) {
      const sec = sections[i];
      const top = sec.getBoundingClientRect().top + window.scrollY;
      const height = sec.offsetHeight;
      if (scrollPosition >= top && scrollPosition < top + height) {
        currentSectionId = sec.id;
        break;
      } else if (scrollPosition >= top) {
        currentSectionId = sec.id;
      }
    }

    if (currentSectionId) {
      highlightSection(currentSectionId);
    } else if (window.scrollY < 200) {
      navLinks.forEach(link => {
        const href = link.getAttribute('href') || '';
        if (href === 'index.html' || href === './') {
          link.classList.add('active');
        } else if (href.includes('#')) {
          link.classList.remove('active');
        }
      });
    }
  }

  handleScroll();

  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        handleScroll();
        ticking = false;
      });
      ticking = true;
    }
  }, { passive: true });
}
