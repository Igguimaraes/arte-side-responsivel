import { Link } from "react-router-dom";
import "./project-card.css";
export const ProjectCard = ({ project }) => {
  return (
    <Link to={`/project/${project.id}`} className="project-card">
      <div className="project-card__image">
        <img src={project.cover} alt={project.title} />
      </div>
      <div className="project-card__content">
        <h3>{project.title} </h3>

        <p className="project-card__description">{project.description}</p>
      </div>
      <div className="project-card__tags">
        {project.tags.map((tag) => (
          <span key={tag}>{tag}</span>
        ))}
      </div>
    </Link>
  );
};
export default ProjectCard;
