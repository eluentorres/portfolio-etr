export default function darkMode() {

  let savedTheme = 'light';

  try {
    savedTheme = localStorage.getItem('theme') || 'light';
  } catch {
    // El sitio funciona aunque el almacenamiento no este disponible.
  }

  document.body.classList.toggle(
    'dark-mode',
    savedTheme === 'dark'
  );

  document.body.addEventListener('click', event => {

    const themeToggle = event.target.closest?.('#theme-toggle');

    if (!themeToggle) return;

    event.preventDefault();

    const isDark = document.body.classList.toggle('dark-mode');

    try {
      localStorage.setItem('theme', isDark ? 'dark' : 'light');
    } catch {
      // El cambio de tema sigue funcionando.
    }

  });
}