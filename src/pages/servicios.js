/* ===== SERVICIOS PAGE — IMMERSIVE ===== */
import { splitTextIntoChars } from '../textUtils.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const IMGS = {
  residencial: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=700&h=400&fit=crop&q=80',
  comercial: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=700&h=400&fit=crop&q=80',
  interiorismo: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=700&h=400&fit=crop&q=80',
  bioclimatico: 'https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=700&h=400&fit=crop&q=80',
  hero: 'https://images.unsplash.com/photo-1486325212027-8081e485255e?w=1400&h=800&fit=crop&q=80',
};

let pageTriggers = [];

export const ServiciosPage = {
  render() {
    return `
      <!-- ===== HERO PINNED ===== -->
      <section class="servicios-hero" id="servicios-hero">
        <div class="servicios-hero__bg">
          <img src="${IMGS.hero}" alt="Arquitectura moderna" />
        </div>
        <div class="estudio-hero__overlay"></div>
        <div class="servicios-hero__content">
          <span class="estudio-hero__label" id="serv-label">Lo que ofrecemos</span>
          <h1 class="estudio-hero__title" id="serv-title">Nuestros Servicios</h1>
          <p class="servicios-hero__desc" id="serv-desc">Ofrecemos soluciones integrales de arquitectura y diseño, acompañando cada proyecto desde la conceptualización hasta la entrega final.</p>
        </div>
        <div class="hero-immersive__scroll-hint" id="serv-scroll-hint">
          <span>Scroll</span>
          <div class="hero-immersive__scroll-line"></div>
        </div>
      </section>

      <!-- ===== SERVICE PANELS: FULLSCREEN REVEAL ===== -->
      <section class="servicios-list section" id="servicios-list">
        <div class="container">

          <div class="servicio-full" id="servicio-1">
            <div class="servicio-full__split">
              <div class="servicio-full__text">
                <span class="servicio-full__number" data-line-reveal>01</span>
                <h2 class="servicio-full__title" data-char-reveal>Arquitectura Residencial</h2>
                <p class="servicio-full__desc" data-line-reveal>Diseño de casas campestres en la Sabana de Bogotá y apartamentos de lujo en la ciudad.</p>
                <a href="#/contacto" class="btn fade-up" data-link style="margin-top: 1.5rem;">Consultar <span class="btn__arrow">→</span></a>
              </div>
              <div class="servicio-full__image" data-scale-reveal>
                <img src="${IMGS.residencial}" alt="Casa campestre en la Sabana de Bogotá" />
              </div>
            </div>
          </div>

          <div class="servicio-full servicio-full--reverse" id="servicio-2">
            <div class="servicio-full__split">
              <div class="servicio-full__text">
                <span class="servicio-full__number" data-line-reveal>02</span>
                <h2 class="servicio-full__title" data-char-reveal>Diseño Comercial y Retail</h2>
                <p class="servicio-full__desc" data-line-reveal>Creación de oficinas modernas, restaurantes y locales comerciales que potencian la identidad de marca de los negocios.</p>
                <a href="#/contacto" class="btn fade-up" data-link style="margin-top: 1.5rem;">Consultar <span class="btn__arrow">→</span></a>
              </div>
              <div class="servicio-full__image" data-scale-reveal>
                <img src="${IMGS.comercial}" alt="Oficina moderna con diseño contemporáneo" />
              </div>
            </div>
          </div>

          <div class="servicio-full" id="servicio-3">
            <div class="servicio-full__split">
              <div class="servicio-full__text">
                <span class="servicio-full__number" data-line-reveal>03</span>
                <h2 class="servicio-full__title" data-char-reveal>Interiorismo y Remodelación</h2>
                <p class="servicio-full__desc" data-line-reveal>Transformación de espacios interiores, selección de mobiliario, diseño de iluminación y acabados.</p>
                <a href="#/contacto" class="btn fade-up" data-link style="margin-top: 1.5rem;">Consultar <span class="btn__arrow">→</span></a>
              </div>
              <div class="servicio-full__image" data-scale-reveal>
                <img src="${IMGS.interiorismo}" alt="Diseño de interiores premium" />
              </div>
            </div>
          </div>

          <div class="servicio-full servicio-full--reverse" id="servicio-4">
            <div class="servicio-full__split">
              <div class="servicio-full__text">
                <span class="servicio-full__number" data-line-reveal>04</span>
                <h2 class="servicio-full__title" data-char-reveal>Consultoría Bioclimática</h2>
                <p class="servicio-full__desc" data-line-reveal>Estudios de asoleación, ventilación natural y eficiencia energética para proyectos en desarrollo.</p>
                <a href="#/contacto" class="btn fade-up" data-link style="margin-top: 1.5rem;">Consultar <span class="btn__arrow">→</span></a>
              </div>
              <div class="servicio-full__image" data-scale-reveal>
                <img src="${IMGS.bioclimatico}" alt="Arquitectura bioclimática y sostenible" />
              </div>
            </div>
          </div>

        </div>
      </section>

      <!-- ===== CTA ===== -->
      <section class="cta-immersive section" style="background-color: var(--color-fondo-secundario);">
        <div class="container" style="text-align: center;">
          <h2 data-char-reveal>¿Listo para tu próximo proyecto?</h2>
          <p class="fade-up" style="max-width: 550px; margin: 1.5rem auto 2.5rem; font-weight: 300;">Cada proyecto comienza con una conversación. Cuéntanos tu visión y juntos la haremos realidad.</p>
          <a href="#/contacto" class="btn btn--accent fade-up" data-link>
            Solicitar cotización <span class="btn__arrow">→</span>
          </a>
        </div>
      </section>
    `;
  },

  init() {
    this.initHeroAnimation();
  },

  initHeroAnimation() {
    const hero = document.getElementById('servicios-hero');
    const label = document.getElementById('serv-label');
    const title = document.getElementById('serv-title');
    const desc = document.getElementById('serv-desc');
    const scrollHint = document.getElementById('serv-scroll-hint');
    if (!hero) return;

    // Split title (word-aware wrapping)
    const chars = splitTextIntoChars(title);

    // Entrance
    const entrance = gsap.timeline({ delay: 0.2 });
    entrance
      .fromTo(label, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .fromTo(chars, { y: '120%', opacity: 0, rotateX: -80 }, { y: '0%', opacity: 1, rotateX: 0, stagger: 0.03, duration: 1, ease: 'power4.out' }, '-=0.4')
      .fromTo(desc, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo(scrollHint, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.3');

    // Scroll exit
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=80%',
        pin: true,
        scrub: 1.5,
      }
    });
    tl.to(hero.querySelector('.servicios-hero__bg img'), { scale: 1.15, y: '-10%', duration: 1 })
      .to([label, title, desc], { y: -80, opacity: 0, duration: 0.8 }, '<')
      .to(scrollHint, { opacity: 0, duration: 0.3 }, '<');

    pageTriggers.push(tl.scrollTrigger);
  },

  destroy() {
    pageTriggers.forEach(t => t?.kill());
    pageTriggers = [];
  }
};
