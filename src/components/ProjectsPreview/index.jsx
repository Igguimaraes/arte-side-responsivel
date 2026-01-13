import "./preview.css";
import { Projects } from "../../data/project";
import ProjectCard from "../ProjectCard/ProjectCard";

const ProjectPreview = () => {
  return (
    <section className="project-preview">
      {Projects.map((project) => (
        <ProjectCard key={project.id} project={project} />
      ))}
    </section>
  );
};

export default ProjectPreview;
