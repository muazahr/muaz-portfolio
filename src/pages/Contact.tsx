import { useTranslation } from "react-i18next";

export default function Contact() {
  const { t } = useTranslation();

  return (
    <section>
      <h2>{t("contact.title")}</h2>
      <ul>
        <li>{t("contact.email")}: <a href="mailto:muazah02@gmail.com">muazah02@gmail.com</a></li>
        <li>{t("contact.github")}: <a href="https://github.com/muazahr" target="_blank" rel="noreferrer">github.com/muazahr</a></li>
      </ul>
    </section>
  );
}
