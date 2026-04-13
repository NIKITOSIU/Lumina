/* ===== CONTACTO PAGE — IMMERSIVE ===== */
import { splitTextIntoChars } from '../textUtils.js';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let pageTriggers = [];

export const ContactoPage = {
  render() {
    return `
      <!-- ===== HERO MINIMAL ===== -->
      <section class="contacto-hero" id="contacto-hero">
        <div class="contacto-hero__content">
          <span class="estudio-hero__label" id="contacto-label">Hablemos</span>
          <h1 class="contacto-hero__title" id="contacto-title">Comencemos tu proyecto</h1>
          <p class="contacto-hero__sub" id="contacto-sub">Completa el formulario y nuestro equipo se pondrá en contacto contigo en menos de 24 horas.</p>
        </div>
        <div class="hero-immersive__scroll-hint" id="contacto-scroll-hint">
          <span>Scroll</span>
          <div class="hero-immersive__scroll-line"></div>
        </div>
      </section>

      <!-- ===== FORM + INFO: SPLIT ===== -->
      <section class="contacto-split section" id="contacto-split">
        <div class="container">
          <div class="contacto-split__grid">

            <!-- Form Side -->
            <div class="contacto-split__form">
              <form class="form-immersive" id="contact-form" onsubmit="event.preventDefault();">

                <div class="form-immersive__group" data-line-reveal>
                  <label class="form-immersive__label" for="nombre">Nombre Completo</label>
                  <input type="text" class="form-immersive__input" id="nombre" name="nombre" required autocomplete="name" placeholder="Tu nombre" />
                </div>

                <div class="form-immersive__row">
                  <div class="form-immersive__group" data-line-reveal>
                    <label class="form-immersive__label" for="telefono">Teléfono</label>
                    <input type="tel" class="form-immersive__input" id="telefono" name="telefono" autocomplete="tel" placeholder="+57 300 000 0000" />
                  </div>
                  <div class="form-immersive__group" data-line-reveal>
                    <label class="form-immersive__label" for="correo">Correo Electrónico</label>
                    <input type="email" class="form-immersive__input" id="correo" name="correo" required autocomplete="email" placeholder="tu@correo.com" />
                  </div>
                </div>

                <div class="form-immersive__row">
                  <div class="form-immersive__group" data-line-reveal>
                    <label class="form-immersive__label" for="tipo-proyecto">Tipo de Proyecto</label>
                    <select class="form-immersive__select" id="tipo-proyecto" name="tipo-proyecto" required>
                      <option value="" disabled selected>Seleccione una opción</option>
                      <option value="residencial">Arquitectura Residencial</option>
                      <option value="comercial">Diseño Comercial y Retail</option>
                      <option value="interiorismo">Interiorismo y Remodelación</option>
                      <option value="bioclimatico">Consultoría Bioclimática</option>
                      <option value="otro">Otro</option>
                    </select>
                  </div>
                  <div class="form-immersive__group" data-line-reveal>
                    <label class="form-immersive__label" for="presupuesto">Presupuesto Estimado</label>
                    <select class="form-immersive__select" id="presupuesto" name="presupuesto">
                      <option value="" disabled selected>Rango de inversión</option>
                      <option value="50-100">$50M - $100M COP</option>
                      <option value="100-300">$100M - $300M COP</option>
                      <option value="300-500">$300M - $500M COP</option>
                      <option value="500-1000">$500M - $1.000M COP</option>
                      <option value="1000+">Más de $1.000M COP</option>
                    </select>
                  </div>
                </div>

                <div class="fade-up">
                  <button type="submit" class="btn btn--accent form-immersive__submit">
                    Enviar solicitud <span class="btn__arrow">→</span>
                  </button>
                </div>
              </form>
            </div>

            <!-- Info Side -->
            <div class="contacto-split__info" data-scale-reveal>
              <h3 class="contacto-split__info-title">Información de Contacto</h3>

              <div class="contacto-info-block">
                <span class="contacto-info-block__label">Dirección</span>
                <p class="contacto-info-block__text">Calle 93B # 11A - 84, Edificio Centro Empresarial 93, Oficina 402, Localidad de Chapinero, Bogotá, D.C., Colombia.</p>
              </div>

              <div class="contacto-info-block">
                <span class="contacto-info-block__label">Teléfono Fijo</span>
                <p class="contacto-info-block__text"><a href="tel:+576015550192">+57 601 555 0192</a></p>
              </div>

              <div class="contacto-info-block">
                <span class="contacto-info-block__label">WhatsApp / Móvil</span>
                <p class="contacto-info-block__text"><a href="https://wa.me/573105558921" target="_blank" rel="noopener">+57 310 555 8921</a></p>
              </div>

              <div class="contacto-info-block">
                <span class="contacto-info-block__label">Correo</span>
                <p class="contacto-info-block__text"><a href="mailto:hola@luminaarquitectura.com.co">hola@luminaarquitectura.com.co</a></p>
              </div>

              <div class="contacto-info-block">
                <span class="contacto-info-block__label">Horario</span>
                <p class="contacto-info-block__text">Lunes a Viernes de 8:00 a.m. a 6:00 p.m.</p>
              </div>
            </div>

          </div>
        </div>
      </section>
    `;
  },

  init() {
    this.initHeroAnimation();
    this.initForm();
  },

  initHeroAnimation() {
    const hero = document.getElementById('contacto-hero');
    const label = document.getElementById('contacto-label');
    const title = document.getElementById('contacto-title');
    const sub = document.getElementById('contacto-sub');
    const scrollHint = document.getElementById('contacto-scroll-hint');
    if (!hero) return;

    // Split title (word-aware wrapping)
    const chars = splitTextIntoChars(title);

    // Entrance
    const entrance = gsap.timeline({ delay: 0.2 });
    entrance
      .fromTo(label, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' })
      .fromTo(chars, { y: '120%', opacity: 0, rotateX: -80 }, { y: '0%', opacity: 1, rotateX: 0, stagger: 0.03, duration: 1, ease: 'power4.out' }, '-=0.4')
      .fromTo(sub, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' }, '-=0.5')
      .fromTo(scrollHint, { opacity: 0 }, { opacity: 1, duration: 0.5 }, '-=0.3');

    // Scroll exit
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: '+=60%',
        pin: true,
        scrub: 1,
      }
    });
    tl.to([label, title, sub], { y: -60, opacity: 0, duration: 0.8 })
      .to(scrollHint, { opacity: 0, duration: 0.3 }, '<');

    pageTriggers.push(tl.scrollTrigger);
  },

  initForm() {
    const form = document.getElementById('contact-form');
    if (form) {
      form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.form-immersive__submit');
        if (btn) {
          btn.textContent = '¡Solicitud enviada!';
          btn.style.pointerEvents = 'none';
          btn.style.opacity = '0.7';
          setTimeout(() => {
            btn.innerHTML = 'Enviar solicitud <span class="btn__arrow">→</span>';
            btn.style.pointerEvents = '';
            btn.style.opacity = '';
            form.reset();
          }, 3000);
        }
      });
    }
  },

  destroy() {
    pageTriggers.forEach(t => t?.kill());
    pageTriggers = [];
  }
};
