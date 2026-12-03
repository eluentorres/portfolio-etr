import { header, footer } from './templates/template.js';
import menu from './utils/menu.js';
import darkMode from './utils/darkmode.js';
import skillsList from './utils/skillsList.js';
import cheatsheetsList from './utils/cheatsheetsList.js';
import resourcesGenerator from './utils/resourcesGenerator.js';

document.addEventListener('DOMContentLoaded', () => {

  const headerRoot = document.getElementById('header-root');
  const footerRoot = document.getElementById('footer-root');

  if (headerRoot) headerRoot.innerHTML = header;
  if (footerRoot) footerRoot.innerHTML = footer;

  darkMode();
  menu();

  if (document.getElementById('skills-container')) {
    skillsList();
  }

  if (document.getElementById('cheatsheets-container')) {
    cheatsheetsList();
  }

  if (window.location.pathname.endsWith('/recursos.html')) {
    resourcesGenerator();
  }

  const backToMenuBtn = document.getElementById('back-to-menu-btn');

  if (backToMenuBtn) {
    backToMenuBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

});