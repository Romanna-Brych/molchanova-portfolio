import { useEffect, useRef } from "react";
import Container from "../Container/Container";
import styles from "./Process.module.css";

interface Phase {
  number: string;
  title: string;
  details: readonly { title: string; description: string }[];
}

const phases: readonly Phase[] = [
  {
    number: "01",
    title: "Підготовка",
    details: [
      {
        title: "Знайомство та бриф",
        description:
          "Обговорюємо ідею, цілі проєкту та очікуваний результат. Якщо є ТЗ, вивчаю його й уточнюю деталі. Визначаємо обсяг роботи.",
      },
      {
        title: "Дослідження та аналіз",
        description:
          "Вивчаю аудиторію, конкурентів і референси. Шукаю рішення, що відповідатимуть завданням проєкту.",
      },
    ],
  },
  {
    number: "02",
    title: "Створення",
    details: [
      {
        title: "Структура та прототип",
        description:
          "Продумую сценарії взаємодії та структуру сторінок. Створюю прототип для узгодження.",
      },
      {
        title: "Візуальний дизайн",
        description:
          "Розробляю візуальний стиль, компоненти та фінальні екрани. Опрацьовую адаптивні версії.",
      },
    ],
  },
  {
    number: "03",
    title: "Завершення",
    details: [
      {
        title: "Фіналізація та передача",
        description:
          "Узгоджуємо результат, вношу необхідні правки та готую дизайн-макети до передачі в розробку.",
      },
    ],
  },
];

export default function Process() {
  const sectionRef = useRef<HTMLElement>(null);
  const revealedNumbers = useRef(new Set<HTMLElement>());

  useEffect(() => {
    const numbers = sectionRef.current?.querySelectorAll<HTMLElement>(
      "[data-process-number]",
    );
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    // Visible by default: animation is only a progressive enhancement.
    if (!numbers || typeof window.IntersectionObserver !== "function" || reducedMotion.matches) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const number = entry.target as HTMLElement;
          number.dataset.reveal = "visible";
          revealedNumbers.current.add(number);
          observer.unobserve(number);
        });
      },
      { threshold: 0.1 },
    );

    numbers.forEach((number) => {
      if (revealedNumbers.current.has(number)) return;
      number.dataset.reveal = "pending";
      observer.observe(number);
    });

    const handleMotionChange = () => {
      if (!reducedMotion.matches) return;
      observer.disconnect();
      numbers.forEach((number) => {
        delete number.dataset.reveal;
        revealedNumbers.current.add(number);
      });
    };

    reducedMotion.addEventListener("change", handleMotionChange);

    return () => {
      observer.disconnect();
      reducedMotion.removeEventListener("change", handleMotionChange);
      numbers.forEach((number) => {
        if (number.dataset.reveal === "pending") delete number.dataset.reveal;
      });
    };
  }, []);

  return (
    <section id="process" aria-labelledby="process-title" ref={sectionRef}>
      <Container className={styles.container}>
        <h2 id="process-title" className={styles.title}>
          Як я працюю
        </h2>

        <ol className={styles.phases} role="list">
          {phases.map((phase) => (
            <li className={styles.phase} key={phase.number}>
              <div className={styles.phaseHeader}>
                <div
                  className={styles.numberClip}
                  data-process-number={phase.number}
                  aria-hidden="true"
                >
                  <span className={styles.number}>{phase.number}</span>
                </div>
                <div className={styles.rule} aria-hidden="true" />
                <h3 className={styles.phaseTitle}>{phase.title}</h3>
              </div>

              <div className={styles.details}>
                {phase.details.map((detail) => (
                  <div className={styles.detail} key={detail.title}>
                    <h4 className={styles.detailTitle}>{detail.title}</h4>
                    <p className={styles.description}>{detail.description}</p>
                  </div>
                ))}
              </div>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
