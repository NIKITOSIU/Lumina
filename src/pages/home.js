/* ===== HOME PAGE — IMMERSIVE SCROLL EXPERIENCE ===== */
import { Canvas3D } from '../canvas3d.js';
import { splitTextIntoChars } from '../textUtils.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let canvas3d = null;
let heroTimeline = null;

const IMG = {
  p1: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop&q=80',
  p2: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&h=600&fit=crop&q=80',
  p3: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&h=600&fit=crop&q=80',
  p4: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=800&h=600&fit=crop&q=80',
  p5: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=800&h=600&fit=crop&q=80',
  arch1: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=1200&h=800&fit=crop&q=80',
  arch2: 'https://images.unsplash.com/photo-1545558014-8692077e9b5c?w=1200&h=800&fit=crop&q=80',
};

export const HomePage = {
  render() {
    return `
      <!-- ===== HERO: IMMERSIVE PINNED ===== -->
      <section class="hero-immersive" id="hero-immersive">
        <div class="hero-immersive__canvas" id="hero-canvas"></div>

        <!-- Layer 1: Main title (character stagger) -->
        <div class="hero-immersive__layer hero-immersive__titles" id="hero-titles">
          <h1 class="hero-immersive__heading" id="hero-heading">Lumina</h1>
          <div class="hero-immersive__line"></div>
          <h2 class="hero-immersive__sub" id="hero-sub">Arquitectura & Diseño</h2>
        </div>

        <!-- Layer 2: Tagline (fades in mid-scroll) -->
        <div class="hero-immersive__layer hero-immersive__tagline" id="hero-tagline">
          <p>Donde la luz y el espacio convergen.</p>
        </div>

        <!-- Layer 3: Scroll indicator -->
        <div class="hero-immersive__scroll-hint" id="hero-scroll-hint">
          <span>Scroll</span>
          <div class="hero-immersive__scroll-line"></div>
        </div>

        <!-- Expanding shape (light circle that fills viewport) -->
        <div class="hero-immersive__expand" id="hero-expand"></div>
      </section>

      <!-- ===== INTRO: PINNED WITH TEXT REVEAL ===== -->
      <section class="intro-immersive section" id="intro-section">
        <div class="container">
          <div class="intro-immersive__wrapper">
            <span class="intro__label" data-line-reveal>Sobre Nosotros</span>
            <h2 class="intro-immersive__title" data-char-reveal>Arquitectura que eleva la calidad de vida</h2>
            <p class="intro-immersive__text" data-line-reveal>Somos un estudio de arquitectura contemporánea con sede en Bogotá. Nos especializamos en la creación de espacios habitables y comerciales que combinan diseño bioclimático, estética minimalista y funcionalidad absoluta. Creemos que la arquitectura debe elevar la calidad de vida e integrarse de manera respetuosa con su entorno.</p>
            <a href="#/estudio" class="btn fade-up" data-link style="margin-top: 2.5rem;">
              Conocer más <span class="btn__arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      <!-- ===== FEATURED IMAGE: CLIP-PATH REVEAL ===== -->
      <section class="showcase" id="showcase-section">
        <div class="showcase__image-wrap" data-clip-reveal="rect">
          <img src="${IMG.arch1}" alt="Arquitectura contemporánea Lumina" class="showcase__image" />
        </div>
        <div class="showcase__overlay-text">
          <span data-line-reveal>Diseño Bioclimático</span>
        </div>
      </section>

      <!-- ===== FEATURED PROJECTS: HORIZONTAL SCROLL MARQUEE ===== -->
      <section class="featured-immersive section" id="featured-section">
        <div class="container">
          <div class="featured-immersive__header">
            <span class="intro__label" data-line-reveal>Portafolio</span>
            <h2 data-char-reveal>Proyectos Destacados</h2>
          </div>
        </div>
        <div class="marquee-track">
          <div class="marquee-scroll" data-marquee-scroll>
            <a href="#/servicios" class="marquee-card" data-link data-cursor-hover>
              <div class="marquee-card__img">
                <img src="${IMG.p1}" alt="Casa Serranía" loading="lazy" />
              </div>
              <div class="marquee-card__info">
                <span class="marquee-card__num">01</span>
                <h3 class="marquee-card__title">Casa Serranía</h3>
                <p class="marquee-card__cat">Residencial</p>
              </div>
            </a>
            <a href="#/servicios" class="marquee-card" data-link data-cursor-hover>
              <div class="marquee-card__img">
                <img src="${IMG.p2}" alt="Oficinas Nexus" loading="lazy" />
              </div>
              <div class="marquee-card__info">
                <span class="marquee-card__num">02</span>
                <h3 class="marquee-card__title">Oficinas Nexus</h3>
                <p class="marquee-card__cat">Comercial</p>
              </div>
            </a>
            <a href="#/servicios" class="marquee-card" data-link data-cursor-hover>
              <div class="marquee-card__img">
                <img src="${IMG.p3}" alt="Residencia Ámbar" loading="lazy" />
              </div>
              <div class="marquee-card__info">
                <span class="marquee-card__num">03</span>
                <h3 class="marquee-card__title">Residencia Ámbar</h3>
                <p class="marquee-card__cat">Residencial</p>
              </div>
            </a>
            <a href="#/servicios" class="marquee-card" data-link data-cursor-hover>
              <div class="marquee-card__img">
                <img src="${IMG.p4}" alt="Centro Bioclimático" loading="lazy" />
              </div>
              <div class="marquee-card__info">
                <span class="marquee-card__num">04</span>
                <h3 class="marquee-card__title">Centro Bioclimático</h3>
                <p class="marquee-card__cat">Consultoría</p>
              </div>
            </a>
            <a href="#/servicios" class="marquee-card" data-link data-cursor-hover>
              <div class="marquee-card__img">
                <img src="${IMG.p5}" alt="Restaurante Tierra" loading="lazy" />
              </div>
              <div class="marquee-card__info">
                <span class="marquee-card__num">05</span>
                <h3 class="marquee-card__title">Restaurante Tierra</h3>
                <p class="marquee-card__cat">Interiorismo</p>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- ===== SECOND SHOWCASE IMAGE ===== -->
      <section class="showcase showcase--alt" id="showcase-2">
        <div class="showcase__image-wrap" data-clip-reveal="circle">
          <img src="${IMG.arch2}" alt="Espacio arquitectónico iluminado" class="showcase__image" />
        </div>
        <div class="showcase__overlay-text showcase__overlay-text--center">
          <span data-char-reveal>Estética & Funcionalidad</span>
        </div>
      </section>

      <!-- ===== CTA ===== -->
      <section class="cta-immersive section" id="cta-section">
        <div class="container" style="text-align: center;">
          <h2 data-char-reveal>¿Tienes un proyecto en mente?</h2>
          <p class="fade-up" style="max-width: 600px; margin: 1.5rem auto 2.5rem; font-weight: 300;">Conversemos sobre cómo podemos transformar tu visión en un espacio único que combine diseño, funcionalidad y sostenibilidad.</p>
          <a href="#/contacto" class="btn btn--accent fade-up" data-link>
            Contáctanos <span class="btn__arrow">→</span>
          </a>
        </div>
      </section>
    `;
  },

  init() {
    // 1. Initialize 3D canvas
    if (canvas3d) canvas3d.destroy();
    canvas3d = new Canvas3D('hero-canvas');
    canvas3d.init();

    // 2. Initialize immersive hero scroll animation
    this.initHeroAnimation();
  },

  initHeroAnimation() {
    const hero = document.getElementById('hero-immersive');
    const heading = document.getElementById('hero-heading');
    const sub = document.getElementById('hero-sub');
    const tagline = document.getElementById('hero-tagline');
    const scrollHint = document.getElementById('hero-scroll-hint');
    const expand = document.getElementById('hero-expand');
    const line = hero?.querySelector('.hero-immersive__line');

    if (!hero) return;

    // Split heading & sub characters (word-aware wrapping)
    const headingChars = splitTextIntoChars(heading);
    const subChars = splitTextIntoChars(sub);

    // Entrance animation (not scroll-driven — initial load)
    const entranceTl = gsap.timeline({ delay: 0.3 });

    entranceTl
      .fromTo(headingChars,
        { y: '120%', opacity: 0, rotateX: -90 },
        { y: '0%', opacity: 1, rotateX: 0, stagger: 0.04, duration: 1.2, ease: 'power4.out' }
      )
      .fromTo(line,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.8, ease: 'power3.inOut' },
        '-=0.6'
      )
      .fromTo(subChars,
        { y: '100%', opacity: 0 },
        { y: '0%', opacity: 1, stagger: 0.02, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )
      .fromTo(tagline,
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.8, ease: 'power2.out' },
        '-=0.3'
      )
      .fromTo(scrollHint,
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.3'
      );

    // Scroll-driven hero exit: when scrolling, hero elements fade/scale out, expand shape fills
    heroTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=150%',
        pin: true,
        scrub: 1.5,
      }
    });

    heroTimeline
      .to([heading, sub, line], {
        scale: 1.3,
        opacity: 0,
        y: -60,
        duration: 1,
        ease: 'power2.in'
      })
      .to(tagline, {
        opacity: 0,
        y: -40,
        duration: 0.6,
        ease: 'power2.in'
      }, '<')
      .to(scrollHint, {
        opacity: 0,
        duration: 0.3,
      }, '<')
      .fromTo(expand, {
        scale: 0,
        opacity: 0,
        borderRadius: '50%',
      }, {
        scale: 25,
        opacity: 1,
        borderRadius: '50%',
        duration: 1.5,
        ease: 'power2.inOut',
      }, '-=0.5');
  }
};

export function destroyHomePage() {
  if (canvas3d) {
    canvas3d.destroy();
    canvas3d = null;
  }
  if (heroTimeline) {
    heroTimeline.scrollTrigger?.kill();
    heroTimeline.kill();
    heroTimeline = null;
  }
}
