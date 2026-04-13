/* ===== IMMERSIVE PRELOADER ===== */
export class Preloader {
  constructor() {
    this.el = document.getElementById('preloader');
    this.counter = this.el?.querySelector('.preloader__counter');
    this.current = 0;
    this.target = 100;
  }

  async start() {
    document.body.classList.add('is-loading');

    return new Promise((resolve) => {
      const interval = setInterval(() => {
        // Accelerating counter
        const increment = Math.max(1, Math.floor((this.target - this.current) * 0.08));
        this.current = Math.min(this.current + increment, this.target);

        if (this.counter) {
          this.counter.textContent = `${this.current}%`;
        }

        if (this.current >= this.target) {
          clearInterval(interval);
          // Brief pause at 100% before exit
          setTimeout(() => {
            this.exit().then(resolve);
          }, 500);
        }
      }, 30);
    });
  }

  async exit() {
    return new Promise((resolve) => {
      if (this.el) {
        this.el.classList.add('is-loaded');
      }
      document.body.classList.remove('is-loading');

      setTimeout(() => {
        if (this.el) {
          this.el.style.display = 'none';
        }
        resolve();
      }, 1000);
    });
  }
}
