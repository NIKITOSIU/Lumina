/* ===== ESTUDIO PAGE — IMMERSIVE ===== */
import { splitTextIntoChars } from '../textUtils.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const heroImg = 'https://images.unsplash.com/photo-1600573472592-401b489a3cdc?w=1400&h=800&fit=crop&q=80';
const teamImg = 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=1200&h=700&fit=crop&q=80';

let pageTriggers = [];

export const EstudioPage = {
  render() {
    return `
      <!-- ===== HERO PINNED ===== -->
      <section class="estudio-hero" id="estudio-hero">
        <div class="estudio-hero__bg">
          <img src="${heroImg}" alt="Interiores iluminados con luz natural - Estudio Lumina" />
        </div>
        <div class="estudio-hero__overlay"></div>
        <div class="estudio-hero__content">
          <span class="estudio-hero__label" id="estudio-label">Nuestro Estudio</span>
          <h1 class="estudio-hero__title" id="estudio-title">Diseño con propósito, arquitectura con alma.</h1>
        </div>
        <div class="hero-immersive__scroll-hint" id="estudio-scroll-hint">
          <span>Scroll</span>
          <div class="hero-immersive__scroll-line"></div>
        </div>
      </section>

      <!-- ===== IDENTITY: PINNED REVEAL ===== -->
      <section class="estudio-identity section" id="identity-section">
        <div class="container">
          <span class="intro__label" data-line-reveal>Identidad Estratégica</span>

          <div class="estudio-identity__grid">
            <div class="estudio-identity__block" data-scale-reveal>
              <div class="estudio-identity__accent"></div>
              <span class="estudio-identity__label">Misión</span>
              <p class="estudio-identity__text">Transformar las ideas de nuestros clientes en espacios tangibles, funcionales y estéticamente impecables, promoviendo la sostenibilidad y la innovación en cada etapa del proceso constructivo en Colombia.</p>
            </div>
            <div class="estudio-identity__block" data-scale-reveal>
              <div class="estudio-identity__accent"></div>
              <span class="estudio-identity__label">Visión</span>
              <p class="estudio-identity__text">Consolidarnos para el 2030 como la firma líder en diseño bioclimático e interiorismo en la región andina, reconocidos por nuestra integridad, calidad y vanguardia.</p>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== SHOWCASE IMAGE ===== -->
      <section class="showcase" id="estudio-showcase">
        <div class="showcase__image-wrap" data-clip-reveal="circle">
          <img src="${teamImg}" alt="Equipo Lumina Arquitectura" class="showcase__image" />
        </div>
        <div class="showcase__overlay-text showcase__overlay-text--center">
          <span data-char-reveal>Nuestro Equipo</span>
        </div>
      </section>

      <!-- ===== VALUES: STAGGERED CARDS ===== -->
      <section class="estudio-values section" id="values-section">
        <div class="container">
          <div class="estudio-values__header">
            <span class="intro__label" data-line-reveal>Lo que nos define</span>
            <h2 data-char-reveal>Valores Corporativos</h2>
          </div>
          <div class="estudio-values__grid" data-stagger>
            <div class="estudio-value-card">
              <div class="estudio-value-card__number">01</div>
              <div class="estudio-value-card__content">
                <h3 class="estudio-value-card__title">Sostenibilidad</h3>
                <p class="estudio-value-card__desc">Diseño que respeta el medio ambiente.</p>
              </div>
              <div class="estudio-value-card__line"></div>
            </div>
            <div class="estudio-value-card">
              <div class="estudio-value-card__number">02</div>
              <div class="estudio-value-card__content">
                <h3 class="estudio-value-card__title">Vanguardia</h3>
                <p class="estudio-value-card__desc">Uso de nuevas tecnologías y materiales.</p>
              </div>
              <div class="estudio-value-card__line"></div>
            </div>
            <div class="estudio-value-card">
              <div class="estudio-value-card__number">03</div>
              <div class="estudio-value-card__content">
                <h3 class="estudio-value-card__title">Transparencia</h3>
                <p class="estudio-value-card__desc">Relaciones honestas con clientes y proveedores.</p>
              </div>
              <div class="estudio-value-card__line"></div>
            </div>
            <div class="estudio-value-card">
              <div class="estudio-value-card__number">04</div>
              <div class="estudio-value-card__content">
                <h3 class="estudio-value-card__title">Detalle</h3>
                <p class="estudio-value-card__desc">Obsesión por la perfección en los acabados.</p>
              </div>
              <div class="estudio-value-card__line"></div>
            </div>
          </div>
        </div>
      </section>

      <!-- ===== CTA ===== -->
      <section class="cta-immersive section">
        <div class="container" style="text-align: center;">
          <h2 data-char-reveal>Descubre lo que hacemos</h2>
          <p class="fade-up" style="max-width: 550px; margin: 1.5rem auto 2.5rem; font-weight: 300;">Exploramos cada proyecto con pasión, ofreciendo soluciones integrales que van desde el diseño conceptual hasta la ejecución final.</p>
          <a href="#/servicios" class="btn fade-up" data-link>
            Ver servicios <span class="btn__arrow">→</span>
          </a>
        </div>
      </section>
    `;
  },

  init() {
    this.initHeroAnimation();
  },

  initHeroAnimation() {
    const hero = document.getElementById('estudio-hero');
    const label = document.getElementById('estudio-label');
    const title = document.getElementById('estudio-title');
    const scrollHint = document.getElementById('estudio-scroll-hint');
    if (!hero) return;

    // Split title (word-aware wrapping)
    const chars = splitTextIntoChars(title);

    // Entrance animation
    const entrance = gsap.timeline({ delay: 0.2 });
    entrance
      .fromTo(label, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .fromTo(chars, { y: '120%', opacity: 0, rotateX: -80 }, { y: '0%', opacity: 1, rotateX: 0, stagger: 0.02, duration: 1, ease: 'power4.out' }, '-=0.4')
      .fromTo(scrollHint, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.3');

    // Scroll-driven parallax exit
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=80%',
        pin: true,
        scrub: 1.5,
      }
    });
    tl.to(hero.querySelector('.estudio-hero__bg img'), { scale: 1.15, y: '-10%', duration: 1 })
      .to([label, title], { y: -80, opacity: 0, duration: 0.8 }, '<')
      .to(scrollHint, { opacity: 0, duration: 0.3 }, '<');

    pageTriggers.push(tl.scrollTrigger);
  },

  destroy() {
    pageTriggers.forEach(t => t?.kill());
    pageTriggers = [];
  }
};
