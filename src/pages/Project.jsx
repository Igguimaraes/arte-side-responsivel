import { Link, useParams } from "react-router-dom";
import { Projects } from "../data/project";
import "./project.css";

const Project = () => {
  const { id } = useParams();
  const project = Projects.find((p) => p.id === id);
  if (!project) {
    return <p> Projeto não enconstrado</p>;
  }

  const currentIndex = Projects.findIndex((project) => project.id === id);

  const prevProject = Projects[currentIndex - 1];
  const nextProject = Projects[currentIndex + 1];
  return (
    <section className="project">
      <div className="project__nav">
        <Link to="/gallery" className="back-link">
          ← Back to Gallery
        </Link>
      </div>
      <div className="project__hero">
        <img src={project.cover} alt={project.title} />
      </div>
      <div className="container project__content">
        <h1>{project.title}</h1>
        <p className="project__description"> {project.description} </p>
        <div className="project__tags">
          {project.tags.map((tag, index) => (
            <span key={index}> {tag}</span>
          ))}
        </div>
        <nav className="project-navigation">
          {prevProject && (
            <Link
              to={`/project/${prevProject.id}`}
              className="project-navigation__link prev"
            >
              <span className="label">Previous</span>
              <span className="title">{prevProject.title} </span>
            </Link>
          )}
          {nextProject && (
            <Link
              to={`/project/${nextProject.id}`}
              className="project-navigation__link next"
            >
              <span className="label">Next</span>
              <span className="title"> {nextProject.title}</span>
            </Link>
          )}
        </nav>
      </div>
    </section>
  );
};
export default Project;
