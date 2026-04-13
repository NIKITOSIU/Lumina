/* ===== LUMINA ARQUITECTURA - MAIN ENTRY ===== */
import { Router } from './router.js';
import { Preloader } from './preloader.js';
import { CustomCursor } from './cursor.js';
import { SmoothScroll } from './smoothScroll.js';
import { ScrollAnimations } from './animations.js';
import { HomePage, destroyHomePage } from './pages/home.js';
import { EstudioPage } from './pages/estudio.js';
import { ServiciosPage } from './pages/servicios.js';
import { ContactoPage } from './pages/contacto.js';

class App {
  constructor() {
    this.container = document.getElementById('page-container');
    this.navbar = document.getElementById('navbar');
    this.navToggle = document.getElementById('nav-toggle');
    this.navMenu = document.getElementById('nav-menu');

    this.cursor = null;
    this.smoothScroll = null;
    this.scrollAnimations = null;
    this.router = null;
  }

  async init() {
    // 1. Start preloader
    const preloader = new Preloader();
    await preloader.start();

    // 2. Initialize cursor
    this.cursor = new CustomCursor();

    // 3. Initialize smooth scroll
    this.smoothScroll = new SmoothScroll();
    this.smoothScroll.init();

    // 4. Initialize scroll animations manager
    this.scrollAnimations = new ScrollAnimations();

    // 5. Setup navbar behavior
    this.setupNavbar();

    // 6. Setup router
    this.router = new Router(
      this.container,
      () => this.onBeforeNavigate(),
      () => this.onAfterNavigate()
    );

    this.router.addRoute('/', HomePage);
    this.router.addRoute('/estudio', EstudioPage);
    this.router.addRoute('/servicios', ServiciosPage);
    this.router.addRoute('/contacto', ContactoPage);

    this.router.start();
  }

  setupNavbar() {
    // Scroll state
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
      const currentScroll = window.scrollY;
      if (currentScroll > 50) {
        this.navbar.classList.add('is-scrolled');
      } else {
        this.navbar.classList.remove('is-scrolled');
      }
      lastScroll = currentScroll;
    });

    // Mobile toggle
    if (this.navToggle && this.navMenu) {
      this.navToggle.addEventListener('click', () => {
        this.navToggle.classList.toggle('is-open');
        this.navMenu.classList.toggle('is-open');
      });

      // Close on link click
      this.navMenu.querySelectorAll('.navbar__link').forEach(link => {
        link.addEventListener('click', () => {
          this.navToggle.classList.remove('is-open');
          this.navMenu.classList.remove('is-open');
        });
      });
    }
  }

  onBeforeNavigate() {
    // Cleanup previous page — destroy all page-level ScrollTriggers
    destroyHomePage();
    if (EstudioPage.destroy) EstudioPage.destroy();
    if (ServiciosPage.destroy) ServiciosPage.destroy();
    if (ContactoPage.destroy) ContactoPage.destroy();
    this.scrollAnimations.cleanup();
  }

  onAfterNavigate() {
    // Reset scroll
    if (this.smoothScroll) {
      this.smoothScroll.reset();
    }

    // Initialize scroll animations for new page
    setTimeout(() => {
      this.scrollAnimations.init();
      if (this.cursor) {
        this.cursor.updateHoverTargets();
      }
    }, 100);
  }
}

// Boot
const app = new App();
app.init();
