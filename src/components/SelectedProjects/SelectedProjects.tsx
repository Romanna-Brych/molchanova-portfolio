import Container from "../Container/Container";
import ProjectCard from "../ProjectCard/ProjectCard";
import { projects } from "../../data/projects";
import styles from "./SelectedProjects.module.css";

export default function SelectedProjects() {
  return (
    <section id="projects" aria-labelledby="projects-title">
      <Container className={styles.container}>
        <div className={styles.intro}>
          <h2 id="projects-title" className={styles.title}>
            Обрані проєкти
          </h2>
          <p className={styles.description}>
            Від перших ідей до продуманих інтерфейсів. Добірка проєктів, у яких
            поєднуються креативність, логіка та увага до деталей.
          </p>
        </div>
        <ul className={styles.list}>
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </ul>
      </Container>
    </section>
  );
}
