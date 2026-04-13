/* ===== SMOOTH SCROLL ENGINE ===== */
export class SmoothScroll {
  constructor() {
    this.currentScroll = 0;
    this.targetScroll = 0;
    this.ease = 0.08;
    this.isActive = true;
    this.scrollHeight = 0;
    this.windowHeight = 0;
  }

  init() {
    // Lenis-style smooth scroll using CSS and RAF
    document.documentElement.style.scrollBehavior = 'auto';

    // We use a simpler approach that works well cross-browser:
    // Override wheel events for smooth interpolation
    window.addEventListener('wheel', (e) => {
      if (!this.isActive) return;
      e.preventDefault();
      this.targetScroll += e.deltaY;
      this.targetScroll = Math.max(0, Math.min(this.targetScroll, this.getMaxScroll()));
    }, { passive: false });

    // Handle keyboard scrolling
    window.addEventListener('keydown', (e) => {
      if (!this.isActive) return;
      const scrollAmount = 100;
      if (e.key === 'ArrowDown' || e.key === 'PageDown') {
        this.targetScroll += scrollAmount * 3;
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        this.targetScroll -= scrollAmount * 3;
      } else if (e.key === 'Home') {
        this.targetScroll = 0;
      } else if (e.key === 'End') {
        this.targetScroll = this.getMaxScroll();
      }
      this.targetScroll = Math.max(0, Math.min(this.targetScroll, this.getMaxScroll()));
    });

    // Touch support
    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
      touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (!this.isActive) return;
      const touchY = e.touches[0].clientY;
      const delta = touchStartY - touchY;
      touchStartY = touchY;
      this.targetScroll += delta;
      this.targetScroll = Math.max(0, Math.min(this.targetScroll, this.getMaxScroll()));
    }, { passive: true });

    this.animate();
  }

  getMaxScroll() {
    return document.documentElement.scrollHeight - window.innerHeight;
  }

  animate() {
    this.currentScroll += (this.targetScroll - this.currentScroll) * this.ease;

    // Only update if difference is noticeable
    if (Math.abs(this.targetScroll - this.currentScroll) > 0.5) {
      window.scrollTo(0, this.currentScroll);
    } else {
      this.currentScroll = this.targetScroll;
    }

    requestAnimationFrame(() => this.animate());
  }

  scrollTo(target) {
    this.targetScroll = target;
  }

  reset() {
    this.currentScroll = 0;
    this.targetScroll = 0;
    window.scrollTo(0, 0);
  }

  destroy() {
    this.isActive = false;
  }
}
