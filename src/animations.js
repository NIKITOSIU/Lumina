/* ===== ADVANCED SCROLL-DRIVEN ANIMATIONS ===== */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export class ScrollAnimations {
  constructor() {
    this.triggers = [];
  }

  init() {
    this.cleanup();
    requestAnimationFrame(() => {
      this.initCharacterReveal();
      this.initLineReveal();
      this.initFadeUp();
      this.initParallaxImages();
      this.initStaggerChildren();
      this.initPinnedSections();
      this.initScaleReveal();
      this.initClipPathReveal();
      this.initHorizontalMarquee();
      ScrollTrigger.refresh();
    });
  }

  /* ===== CHARACTER-BY-CHARACTER STAGGER REVEAL ===== */
  initCharacterReveal() {
    const els = document.querySelectorAll('[data-char-reveal]');
    els.forEach(el => {
      const text = el.textContent;
      el.innerHTML = '';
      el.style.visibility = 'visible';

      // Split into words, then wrap each word + its chars
      const words = text.split(/(\s+)/);
      words.forEach(word => {
        if (/^\s+$/.test(word)) {
          // Whitespace — add a space span
          const space = document.createElement('span');
          space.innerHTML = '&nbsp;';
          space.style.display = 'inline-block';
          space.style.width = '0.3em';
          el.appendChild(space);
        } else {
          // Word wrapper — keeps all chars in the same word together
          const wordWrap = document.createElement('span');
          wordWrap.style.display = 'inline-block';
          wordWrap.style.whiteSpace = 'nowrap';

          [...word].forEach(char => {
            const span = document.createElement('span');
            span.className = 'char-reveal__char';
            span.textContent = char;
            span.style.display = 'inline-block';
            span.style.opacity = '0';
            span.style.transform = 'translateY(100%) rotateX(-80deg)';
            span.style.transformOrigin = 'bottom';
            wordWrap.appendChild(span);
          });

          el.appendChild(wordWrap);
        }
      });

      const chars = el.querySelectorAll('.char-reveal__char');
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1,
        }
      });

      tl.to(chars, {
        opacity: 1,
        y: '0%',
        rotateX: 0,
        stagger: 0.02,
        duration: 0.8,
        ease: 'power3.out'
      });

      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== LINE-BY-LINE REVEAL (CLIP-PATH) ===== */
  initLineReveal() {
    const els = document.querySelectorAll('[data-line-reveal]');
    els.forEach(el => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 85%',
          end: 'top 50%',
          scrub: 1,
        }
      });

      tl.fromTo(el,
        { clipPath: 'inset(0 0 100% 0)', opacity: 0, y: 30 },
        { clipPath: 'inset(0 0 0% 0)', opacity: 1, y: 0, duration: 1, ease: 'power3.out' }
      );

      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== CLASSIC REVEAL (overflow hidden + slide up) ===== */
  initFadeUp() {
    const fadeEls = document.querySelectorAll('.fade-up');
    fadeEls.forEach(el => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 90%',
          end: 'top 60%',
          scrub: 1,
        }
      });

      tl.fromTo(el,
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'power2.out' }
      );

      this.triggers.push(tl.scrollTrigger);
    });

    // Also handle reveal__inner (legacy)
    const reveals = document.querySelectorAll('.reveal__inner');
    reveals.forEach(el => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el.parentElement,
          start: 'top 85%',
          end: 'top 55%',
          scrub: 1,
        }
      });
      tl.fromTo(el,
        { y: '105%', opacity: 0 },
        { y: '0%', opacity: 1, duration: 1, ease: 'power3.out' }
      );
      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== PARALLAX IMAGES ===== */
  initParallaxImages() {
    const parallaxEls = document.querySelectorAll('.parallax-img img');
    parallaxEls.forEach(img => {
      const tl = gsap.to(img, {
        y: '-20%',
        ease: 'none',
        scrollTrigger: {
          trigger: img.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5
        }
      });
      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== STAGGER CHILDREN ===== */
  initStaggerChildren() {
    const staggerGroups = document.querySelectorAll('[data-stagger]');
    staggerGroups.forEach(group => {
      const children = group.children;
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: group,
          start: 'top 80%',
          end: 'top 40%',
          scrub: 1,
        }
      });
      tl.fromTo(children,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.1, duration: 0.6, ease: 'power2.out' }
      );
      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== PINNED / SCRUBBED SECTIONS ===== */
  initPinnedSections() {
    const pinnedSections = document.querySelectorAll('[data-pin]');
    pinnedSections.forEach(section => {
      const st = ScrollTrigger.create({
        trigger: section,
        start: 'top top',
        end: `+=${section.dataset.pinDistance || '100%'}`,
        pin: true,
        scrub: true,
      });
      this.triggers.push(st);
    });

    // Pinned with inner animation
    const pinnedAnimated = document.querySelectorAll('[data-pin-animate]');
    pinnedAnimated.forEach(section => {
      const inner = section.querySelector('[data-pin-content]');
      if (!inner) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: `+=${section.dataset.pinDistance || '150%'}`,
          pin: true,
          scrub: 1,
        }
      });

      // Scale up from center
      if (inner.dataset.pinContent === 'scale') {
        tl.fromTo(inner,
          { scale: 0.6, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1, ease: 'power2.out' }
        );
      }

      // Slide content in
      if (inner.dataset.pinContent === 'slide') {
        const children = inner.children;
        tl.fromTo(children,
          { y: 80, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'power3.out' }
        );
      }

      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== SCALE REVEAL (Image/element scales from small to fill) ===== */
  initScaleReveal() {
    const scaleEls = document.querySelectorAll('[data-scale-reveal]');
    scaleEls.forEach(el => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 80%',
          end: 'top 20%',
          scrub: 1.5,
        }
      });
      tl.fromTo(el,
        { scale: 0.7, opacity: 0, borderRadius: '20px' },
        { scale: 1, opacity: 1, borderRadius: '0px', duration: 1, ease: 'power2.out' }
      );
      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== CLIP-PATH CIRCLE/ARCH REVEAL ===== */
  initClipPathReveal() {
    const clipEls = document.querySelectorAll('[data-clip-reveal]');
    clipEls.forEach(el => {
      const shape = el.dataset.clipReveal || 'circle';
      let from, to;

      if (shape === 'circle') {
        from = 'circle(0% at 50% 50%)';
        to = 'circle(75% at 50% 50%)';
      } else {
        from = 'inset(40% 30% 40% 30% round 50%)';
        to = 'inset(0% 0% 0% 0% round 0%)';
      }

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: el,
          start: 'top 70%',
          end: 'top 10%',
          scrub: 1.5,
        }
      });

      tl.fromTo(el,
        { clipPath: from },
        { clipPath: to, duration: 1, ease: 'power2.inOut' }
      );
      this.triggers.push(tl.scrollTrigger);
    });
  }

  /* ===== HORIZONTAL MARQUEE SPEED CONTROL ===== */
  initHorizontalMarquee() {
    const marquees = document.querySelectorAll('[data-marquee-scroll]');
    marquees.forEach(marquee => {
      const tl = gsap.to(marquee, {
        x: '-30%',
        ease: 'none',
        scrollTrigger: {
          trigger: marquee.parentElement,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 2,
        }
      });
      this.triggers.push(tl.scrollTrigger);
    });
  }

  cleanup() {
    this.triggers.forEach(trigger => {
      if (trigger) trigger.kill();
    });
    this.triggers = [];
    ScrollTrigger.getAll().forEach(t => t.kill());
    ScrollTrigger.refresh();
  }
}
