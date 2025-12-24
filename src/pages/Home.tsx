import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function Home() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <h1>{t("home.title")}</h1>
      <p className="muted">{t("home.subtitle")}</p>

      <div className="row">
        <Link className="btn" to="/projects">{t("home.ctaProjects")}</Link>
        <Link className="btn secondary" to="/contact">{t("home.ctaContact")}</Link>
      </div>
    </section>
  );
}
