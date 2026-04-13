/* ===== SPA ROUTER ===== */
export class Router {
  constructor(container, onBeforeNavigate, onAfterNavigate) {
    this.container = container;
    this.routes = {};
    this.currentRoute = null;
    this.onBeforeNavigate = onBeforeNavigate;
    this.onAfterNavigate = onAfterNavigate;

    window.addEventListener('hashchange', () => this.handleRoute());
    document.addEventListener('click', (e) => {
      const link = e.target.closest('[data-link]');
      if (link) {
        e.preventDefault();
        const href = link.getAttribute('href');
        if (href && href !== window.location.hash) {
          window.location.hash = href.replace('#', '');
        }
      }
    });
  }

  addRoute(path, pageModule) {
    this.routes[path] = pageModule;
  }

  async handleRoute() {
    const hash = window.location.hash.replace('#', '') || '/';
    const route = this.routes[hash];

    if (!route) {
      // Fallback to home
      window.location.hash = '#/';
      return;
    }

    if (this.currentRoute === hash) return;

    // Transition out
    if (this.onBeforeNavigate) {
      await this.onBeforeNavigate();
    }

    this.container.classList.add('is-transitioning');
    await this.wait(400);

    // Render new page
    const html = await route.render();
    this.container.innerHTML = html;
    this.currentRoute = hash;

    // Update active nav link
    document.querySelectorAll('.navbar__link').forEach(link => {
      link.classList.remove('is-active');
      const linkHash = link.getAttribute('href')?.replace('#', '') || '/';
      if (linkHash === hash) link.classList.add('is-active');
    });

    // Scroll to top
    window.scrollTo(0, 0);

    // Transition in
    this.container.classList.remove('is-transitioning');

    // Init page-specific JS
    if (route.init) {
      await route.init();
    }

    if (this.onAfterNavigate) {
      this.onAfterNavigate();
    }
  }

  wait(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  start() {
    if (!window.location.hash) {
      window.location.hash = '#/';
    } else {
      this.handleRoute();
    }
  }
}
