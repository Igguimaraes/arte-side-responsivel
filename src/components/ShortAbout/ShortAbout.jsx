import { Link } from "react-router-dom";
import "./shortabout.css";

const ShortAbout = () => {
  return (
    <section className="short-about">
      <div className="container short-about__grid">
        <div className="short-about__text">
          <span className="short-about__eyebrow">Powered by Igor Dev.</span>

          <h2>
            Eu desenho e construo interfaces focadas em clareza, estrutura e
            desempenho.
          </h2>

          <p>
            Desenvolvedor frontend com foco em React e CSS moderno. Eu me
            importo consistência visual, reutilização de componentes e
            arquitetura escalável.
          </p>
        </div>

        <div className="short-about__skills">
          <div className="skill-card">React</div>
          <div className="skill-card">CSS / Flexbox / Grid</div>
          <div className="skill-card">Component Architecture</div>
          <div className="skill-card">Responsive Design</div>
        </div>
      </div>

      <div className="short-about__actions">
        <Link to="/about" className="short-about__link">
          About Me
        </Link>
        <Link to="/gallery" className="short-about__link muted">
          View Projects
        </Link>
      </div>
    </section>
  );
};

export default ShortAbout;
