import Hero from "../components/Hero";
import ProjectGrid from "../components/ProjectsGrid";
import ShortAbout from "../components/ShortAbout/ShortAbout";
import { Projects } from "../data/project";
import "./home.css";

export const Home = () => {
  return (
    <>
      <Hero />
      <ShortAbout />
      <div className="divider" />

      <section className="preview">
        <header className="preview__header">
          <h2>Projetos em destaque</h2>
        </header>

        <ProjectGrid projects={Projects.slice(0, 3)} />
      </section>
    </>
  );
};
export default Home;
