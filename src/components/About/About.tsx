import Container from "../Container/Container";
import Icon from "../Icon/Icon";
import portrait from "../../assets/images/about/portrait.webp";
import portrait2x from "../../assets/images/about/portrait@2x.webp";
import styles from "./About.module.css";

const principles = [
  {
    title: "Креативність зі змістом",
    description:
      "Шукаю баланс між естетикою, сміливими ідеями та функціональністю.",
  },
  {
    title: "Наполегливість",
    description: "Не зупиняюся на першому рішенні, якщо можна знайти краще.",
  },
  {
    title: "Відкритість до діалогу",
    description: "Ціную конструктивний зворотний зв'язок і співпрацю.",
  },
  {
    title: "Постійний розвиток",
    description: "Кожен проєкт - можливість навчитися нового та стати кращою.",
  },
];

const links = [
  {
    label: "View CV",
    href: "https://drive.google.com/file/d/1L6LR_o4--l8FTn_dBJDImRNJ08MwYDag/view?usp=sharing",
  },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/tetiana-m/" },
  { label: "Behance", href: "https://www.behance.net/tetiana-m" },
];

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title">
      <Container className={styles.container}>
        <div className={styles.copy}>
          <div className={styles.intro}>
            <div>
              <h2 id="about-title" className={styles.title}>
                Про мене
              </h2>
              <p className={styles.subtitle}>Трохи більше, ніж дизайн</p>
            </div>
            <div className={styles.description}>
              <p>Привіт! Я Тетяна Молчанова, UI/UX-дизайнерка.</p>
              <p>
                Найбільше в дизайні мене захоплює пошук ідей та нестандартних
                візуальних рішень. Люблю перетворювати їх на цілісні інтерфейси,
                де за виразною естетикою стоїть продумана логіка.
              </p>
            </div>
          </div>
          <p className={styles.goal}>
            Моя мета - створювати цифрові продукти, якими приємно користуватися
            і до яких хочеться повертатися.
          </p>
          <ul
            className={styles.links}
            role="list"
            aria-label="Професійні посилання"
          >
            {links.map(({ label, href }) => (
              <li key={label}>
                <a href={href} className={styles.link}>
                  {label}
                  <Icon
                    name="arrow-up-right"
                    className={styles.linkIcon}
                    size={21}
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <img
          className={styles.portrait}
          src={portrait}
          srcSet={`${portrait} 1x, ${portrait2x} 2x`}
          alt="Чорно-білий портрет Тетяни Молчанової"
          width={414}
          height={549}
          loading="lazy"
          decoding="async"
        />

        <div className={styles.principles}>
          <h3 className={styles.principlesTitle}>Мої принципи</h3>
          <ul className={styles.principlesList} role="list">
            {principles.map(({ title, description }) => (
              <li className={styles.principle} key={title}>
                <h4 className={styles.principleTitle}>{title}</h4>
                <p>{description}</p>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
