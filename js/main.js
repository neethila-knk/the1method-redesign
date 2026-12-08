/* Main JavaScript Bundle Initializer */
import { initNav } from './modules/nav.js';
import { initScrollReveal } from './modules/scroll-reveal.js';
import { initAccordion } from './modules/accordion.js';
import { initModals } from './modules/modal.js';
import { initCarousel } from './modules/carousel.js';
import { initCMSInspector } from './modules/cms-inspector.js';
import { initI18n } from './modules/i18n-rtl.js';

function initTabs() {
  const tabGroups = document.querySelectorAll('[data-tab-group]');
  tabGroups.forEach(group => {
    const buttons = group.querySelectorAll('.editorial-tab-btn');
    const panels = group.querySelectorAll('.editorial-tab-panel');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetId = btn.getAttribute('data-tab-target');
        buttons.forEach(b => b.classList.remove('active'));
        panels.forEach(p => p.classList.remove('active'));
        btn.classList.add('active');
        const targetPanel = group.querySelector(`#${targetId}`);
        if (targetPanel) targetPanel.classList.add('active');
      });
    });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initNav();
  initScrollReveal();
  initAccordion();
  initModals();
  initCarousel();
  initCMSInspector();
  initI18n();
  initTabs();

  console.log('⚡ The 1 Method Global Academy App Initialized with CMS-Ready Modules.');
});
