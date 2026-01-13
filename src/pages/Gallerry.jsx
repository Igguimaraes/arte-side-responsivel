import ProjectGrid from "../components/ProjectsGrid";
import { Projects } from "../data/project";
import { motion } from "framer-motion";
import "./gallery.css";
import { pageTransition } from "../animations/pageTransition";

const Gallerry = () => {
  return (
    <motion.section
      className="gallery"
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
    >
      <div className="container">
        <header className="gallery__header">
          <h1>Gallery</h1>
          <p> A collection of visual experiments and creative projects. </p>
        </header>
        <div className="projects-grid">
          <ProjectGrid projects={Projects} />
        </div>
        <div className="divider" />
      </div>
    </motion.section>
  );
};
export default Gallerry;
