/* ===== CUSTOM CURSOR ===== */
export class CustomCursor {
  constructor() {
    this.cursor = document.getElementById('custom-cursor');
    this.mouseX = 0;
    this.mouseY = 0;
    this.cursorX = 0;
    this.cursorY = 0;
    this.speed = 0.15;
    this.isVisible = false;

    this.init();
  }

  init() {
    // Track mouse position
    document.addEventListener('mousemove', (e) => {
      this.mouseX = e.clientX;
      this.mouseY = e.clientY;

      if (!this.isVisible) {
        this.isVisible = true;
        this.cursor.style.opacity = '1';
        this.cursorX = this.mouseX;
        this.cursorY = this.mouseY;
      }
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
      this.cursor.classList.add('is-hidden');
    });

    document.addEventListener('mouseenter', () => {
      this.cursor.classList.remove('is-hidden');
    });

    // Start render loop
    this.render();
  }

  render() {
    // Smooth interpolation
    this.cursorX += (this.mouseX - this.cursorX) * this.speed;
    this.cursorY += (this.mouseY - this.cursorY) * this.speed;

    if (this.cursor) {
      this.cursor.style.transform = `translate(${this.cursorX}px, ${this.cursorY}px) translate(-50%, -50%)`;
    }

    requestAnimationFrame(() => this.render());
  }

  updateHoverTargets() {
    const hoverTargets = document.querySelectorAll(
      'a, button, .marquee__item, .service-panel, .parallax-img, [data-cursor-hover]'
    );

    hoverTargets.forEach(target => {
      target.addEventListener('mouseenter', () => {
        this.cursor.classList.add('is-hovering');
      });
      target.addEventListener('mouseleave', () => {
        this.cursor.classList.remove('is-hovering');
      });
    });
  }
}
