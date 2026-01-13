import { Link } from "react-router-dom";
import "./hero.css";

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero__content">
        <h1>
          Visual
          <br />
          Experiences
        </h1>

        <p>
          Uma seleção com curadoria de projetos criativos que exploram forma,
          espaço e emoção
        </p>
        <Link to="/gallery">
          <button className="hero__cta">Explore Gallery</button>
        </Link>
      </div>
    </section>
  );
};

export default Hero;
