import "./about.css";
import { motion } from "framer-motion";
import { pageTransition } from "../animations/pageTransition";
const About = () => {
  return (
    <motion.section
      className="about"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="container">
        <header className="about__header">
          <h1>About</h1>
          <p>
            Font-end Focado em interfaces visuais, Interação e arquitetura
            limpa.
          </p>
        </header>

        <div className="about__content">
          <p>
            Trabalho feito com React, css e component-driven design interfaces
            balanceada com claresa, performace e estética.
          </p>

          <p>
            Este projeto é experimental e com layout intuitivo, motion e
            mentendo estrutura sem repetição código limpo e escalável. Powered
            br Igor Guimrães Dev.
          </p>
        </div>
      </div>
    </motion.section>
  );
};

export default About;
