export const header = `
  <header>
    <nav>
      <a href="index.html" aria-label="Inicio">
        <img class="logo"
             src="./assets/logo-etr.png"
             alt="Logo ETR"
             width="80">
      </a>

      <ul class="nav-links">
        <li><a href="index.html">Inicio</a></li>
        <li><a href="about.html">Trayectoria</a></li>
        <li><a href="about.html#formacion">Formación</a></li>
        <li><a href="about.html#competencias">Competencias</a></li>
        <li><a href="index.html#projects">Proyectos</a></li>
        <li><a href="assets/CV_Eluen_Torres.pdf" download>CV</a></li>
        <li><a href="contacto.html">Contacto</a></li>
      </ul>

      <div class="nav-actions">

        <button id="theme-toggle" class="theme-btn" aria-label="Cambiar tema">
          <span class="mode-icon icon-sun">☀️</span>
          <span class="mode-icon icon-luna">🌙</span>
        </button>

        <button class="hamburger" type="button"
                aria-label="Abrir menú"
                aria-expanded="false">
          ☰
        </button>

      </div>
    </nav>
  </header>
`;

export const footer = `
  <footer>
    <p>Eluen Ariel Torres Rivera</p>
    <p>Gestión de proyectos | Dirección de operaciones | Logística y comercio internacional</p>
    <p>La Línea de la Concepción, Cádiz, España</p>
    <p>© ${new Date().getFullYear()} · Todos los derechos reservados.</p>
  </footer>
`;