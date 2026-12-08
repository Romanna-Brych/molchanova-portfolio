import Container from "../Container/Container";
import Icon from "../Icon/Icon";
import styles from "./FinalCta.module.css";

const projectTypes = [
  "Лендінг",
  "Вебсайт",
  "Вебсервіс",
  "Мобільний застосунок",
  "Редизайн",
  "Інше",
];

export default function FinalCta() {
  return (
    <section id="contact" aria-labelledby="contact-title">
      <Container className={styles.container}>
        <div className={styles.card}>
          <div className={styles.invitation}>
            <h2 id="contact-title" className={styles.title}>
              Є ідея чи готове ТЗ?
              <em>Обговорімо!</em>
            </h2>
            <p className={styles.description}>
              Навіть якщо ідея ще формується, напишіть мені. Якщо ТЗ вже є,
              прикріпіть його у формі.
            </p>
            <ul className={styles.contacts} role="list" aria-label="Контакти">
              <li>
                <a href="mailto:teemolchasha@gmail.com">
                  Email <Icon name="arrow-up-right" size={21} />
                </a>
              </li>
              <li>
                <a
                  href="https://t.me/mo1chashaaaa"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Telegram <Icon name="arrow-up-right" size={21} />
                </a>
              </li>
            </ul>
          </div>

          <form
            className={styles.form}
            aria-labelledby="enquiry-title"
            onSubmit={(event) => event.preventDefault()}
          >
            <h3 id="enquiry-title" className={styles.formTitle}>
              Почнімо знайомство
            </h3>

            <fieldset className={styles.projectTypes}>
              <legend className={styles.label}>
                Тип проєкту <span className={styles.hint}>необов'язково</span>
              </legend>
              <div className={styles.chips}>
                {projectTypes.map((type) => (
                  <label className={styles.chip} key={type}>
                    <input type="checkbox" name="projectType" value={type} />
                    <span>{type}</span>
                  </label>
                ))}
              </div>
            </fieldset>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="project-description">
                Коротко про задачу <span className={styles.hint}>необов'язково</span>
              </label>
              <div className={styles.descriptionField}>
                <textarea
                  id="project-description"
                  name="description"
                  className={styles.textarea}
                  placeholder="Опишіть задачу або вставте посилання на ТЗ"
                  rows={1}
                />
                <label className={styles.attachment}>
                  <Icon name="attachment" size={17} />
                  Прикріпити ТЗ або файли
                  <input
                    className={styles.hiddenInput}
                    type="file"
                    name="attachments"
                    multiple
                  />
                </label>
              </div>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="contact-details">
                Як з вами зв'язатися?
              </label>
              <input
                id="contact-details"
                name="contact"
                type="text"
                className={styles.input}
                placeholder="Email або @username у Telegram"
                autoCapitalize="none"
                spellCheck={false}
                required
              />
            </div>

            <button type="submit" className={styles.submit}>
              Надіслати запит
            </button>
          </form>
        </div>
      </Container>
    </section>
  );
}
