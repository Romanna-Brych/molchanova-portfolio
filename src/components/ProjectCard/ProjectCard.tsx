import type { CSSProperties } from "react";
import type { Project } from "../../data/projects";
import clip from "../../assets/images/projects/binder-clip.webp";
import styles from "./ProjectCard.module.css";

export default function ProjectCard({ project }: { project: Project }) {
  const style = {
    "--card-angle": `${project.angle}deg`,
    "--clip-angle": `${project.clipAngle}deg`,
    "--mobile-height": `${project.mobileHeight}px`,
    "--desktop-left": `${project.desktop.left}%`,
    "--desktop-top": `${project.desktop.top}px`,
    "--desktop-clip-left": `${(project.desktop.clipLeft / 335 * 100).toFixed(2)}%`,
    "--desktop-clip-top": `${project.desktop.clipTop}px`,
  } as CSSProperties;

  return (
    <li className={styles.item} style={style}>
      <a
        className={styles.card}
        href={project.caseUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${project.title} — ${project.description}. Відкрити кейс у новій вкладці`}
      >
        <img
          className={styles.image}
          src={project.image}
          srcSet={`${project.image} 1x, ${project.image2x} 2x`}
          alt={project.imageAlt}
          width={289}
          height={226}
          loading="lazy"
          decoding="async"
        />
        <div className={styles.caption}>
          <h3 className={styles.title}>{project.title}</h3>
          <p className={styles.description}>{project.description}</p>
        </div>
      </a>
      <img
        className={styles.clip}
        src={clip}
        alt=""
        aria-hidden="true"
        width={62}
        height={85}
        loading="lazy"
        decoding="async"
      />
    </li>
  );
}
