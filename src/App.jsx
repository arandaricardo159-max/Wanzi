import './App.css';

function App() {
  return (
    <div className="website">

      <header className="navbar">
        <a href="#" className="logo">WANZI<span>.</span></a>

        <nav>
          <a href="#services">Servicios</a>
          <a href="#about">Nosotros</a>
          <a href="#contact">Contacto</a>
        </nav>

        <a href="#contact" className="nav-button">
          Hablemos ↗
        </a>
      </header>

      <main>
        <section className="hero" id="about">
          <div className="hero-content">

            <span className="eyebrow">
              TECNOLOGÍA DE IA Y AUTOMATIZACIÓN
            </span>

            <h1>
              Haz que tu negocio
              <span> trabaje de forma más inteligente.</span>
            </h1>

            <p>
              Creamos agentes de IA inteligentes, chatbots y
              sistemas de automatización que ayudan a las empresas a crecer.
            </p>

            <div className="hero-actions">
              <a href="#services" className="primary-button">
                Explorar soluciones ↗
              </a>

              <a href="#about" className="secondary-button">
                Descubre WANZI
              </a>
            </div>

          </div>

          <div className="hero-decoration">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="core">W</div>
          </div>
        </section>

        <section className="services" id="services">
          <span className="eyebrow">QUÉ HACEMOS</span>
          <h2>Tecnología diseñada para tu negocio.</h2>

          <div className="service-grid">
            <article className="service-card">
              <span>01</span>
              <h3>Agentes de IA</h3>
              <p>Asistentes inteligentes que ejecutan tareas reales.</p>
            </article>

            <article className="service-card">
              <span>02</span>
              <h3>Chatbots de IA</h3>
              <p>Atención al cliente y conversaciones automatizadas.</p>
            </article>

            <article className="service-card">
              <span>03</span>
              <h3>Automatización</h3>
              <p>Sistemas conectados que simplifican tus operaciones diarias.</p>
            </article>
          </div>
        </section>

        <section className="process" id="process">
          <span className="eyebrow">NUESTRO PROCESO</span>

          <h2>De la idea a la automatización.</h2>

          <div className="process-grid">
            <article className="process-card">
              <span>01 / ANÁLISIS</span>
              <h3>Entendemos tu negocio.</h3>
              <p>Analizamos tus procesos para detectar oportunidades de mejora y automatización.</p>
            </article>

            <article className="process-card">
              <span>02 / DESARROLLO</span>
              <h3>Diseñamos la solución.</h3>
              <p>Construimos agentes de IA, chatbots y sistemas adaptados a tus necesidades.</p>
            </article>

            <article className="process-card">
              <span>03 / IMPLEMENTACIÓN</span>
              <h3>Conectamos y optimizamos.</h3>
              <p>Integramos la tecnología a tu operación y mejoramos su funcionamiento.</p>
            </article>
          </div>
        </section>

        <section className="why-wanzi" id="why-wanzi">
          <span className="eyebrow">¿POR QUÉ WANZI?</span>
          <h2>Tecnología pensada para resultados reales.</h2>

          <div className="why-grid">
            <article className="why-card">
              <span>01</span>
              <h3>Soluciones a medida</h3>
              <p>No usamos plantillas genéricas. Cada agente y automatización se adapta a cómo trabaja tu negocio.</p>
            </article>

            <article className="why-card">
              <span>02</span>
              <h3>Enfoque práctico</h3>
              <p>Automatizamos tareas repetitivas para que tu equipo ahorre tiempo y se concentre en crecer.</p>
            </article>

            <article className="why-card">
              <span>03</span>
              <h3>Escalable desde el día uno</h3>
              <p>Construimos sistemas preparados para sumar nuevas herramientas y acompañar el crecimiento de tu empresa.</p>
            </article>
          </div>
        </section>
        <section className="contact" id="contact">
          <span className="eyebrow">CONTACTO</span>
          <h2>¿Listo para automatizar tu negocio?</h2>
          <p className="contact-text">
            Contanos qué procesos querés mejorar y te ayudamos a encontrar la mejor solución con IA.
          </p>

          <div className="contact-actions">
            <a
              href="https://wa.me/5491165803661?text=Hola%20WANZI%2C%20quiero%20consultar%20por%20automatizaci%C3%B3n%20e%20IA"
              target="_blank"
              rel="noopener noreferrer"
              className="primary-button"
            >
              Escribinos por WhatsApp ↗
            </a>

            <a
              href="mailto:hola@wanzi.com"
              className="secondary-button"
            >
              Enviar un correo
            </a>
          </div>
        </section>
      </main>

      <footer>
        <span>WANZI © 2026</span>
        <span>CONSTRUYE MÁS INTELIGENTE. AUTOMATIZA MÁS.</span>
      </footer>

    </div>
  );
}

export default App;