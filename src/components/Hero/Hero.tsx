import Container from "../Container/Container";
import CtaLink from "../CtaLink/CtaLink";

import wordmark from "../../assets/images/hero/wordmark.svg";

import portraitMobile from "../../assets/images/hero/portrait-mobile.webp";
import portraitMobile2x from "../../assets/images/hero/portrait-mobile@2x.webp";
import portraitTablet from "../../assets/images/hero/portrait-tablet.webp";
import portraitTablet2x from "../../assets/images/hero/portrait-tablet@2x.webp";
import portraitDesktop from "../../assets/images/hero/portrait-desktop.webp";
import portraitDesktop2x from "../../assets/images/hero/portrait-desktop@2x.webp";

import styles from "./Hero.module.css";

export default function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <Container className={styles.container}>
        <div className={styles.composition}>
          <div className={styles.identity}>
            <span className={styles.name}>TETIANA MOLCHANOVA</span>

            <span className={styles.role}>UI/UX DESIGNER</span>
          </div>

          <h1 id="hero-title" className={styles.wordmark} aria-label="MOLCHANOVA">
            <span className={styles.wordmarkText} aria-hidden="true">
              MOLCHANOVA
            </span>

            <img
              className={styles.wordmarkImage}
              src={wordmark}
              alt=""
              aria-hidden="true"
            />
          </h1>

          <picture className={styles.portrait}>
            <source
              media="(min-width: 1200px)"
              srcSet={`${portraitDesktop} 1x, ${portraitDesktop2x} 2x`}
              width={842}
              height={726}
            />

            <source
              media="(min-width: 768px)"
              srcSet={`${portraitTablet} 1x, ${portraitTablet2x} 2x`}
              width={373}
              height={407}
            />

            <img
              className={styles.portraitImage}
              src={portraitMobile}
              srcSet={`${portraitMobile} 1x, ${portraitMobile2x} 2x`}
              alt="Портрет дизайнерки Тетяни Молчанової в художньому колажі"
              loading="eager"
              fetchPriority="high"
              width={328}
              height={360}
            />
          </picture>
        </div>

        <div className={styles.copy}>
          <h2 className={styles.title}>
            Ваша ідея заслуговує на <em>особливий дизайн</em>
          </h2>

          <p className={styles.description}>
            Створюю сайти, лендинги та інтерфейси застосунків, поєднуючи виразну
            естетику, продуману логіку та зручність для користувачів.
          </p>

          <div className={styles.actions}>
            <CtaLink href="#contact" className={styles.cta}>
              Обговорити проєкт
            </CtaLink>

            <a href="#projects" className={styles.projectsLink}>
              Переглянути проєкти
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
