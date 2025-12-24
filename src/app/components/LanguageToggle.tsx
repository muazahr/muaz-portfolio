import { useTranslation } from "react-i18next";

export default function LanguageToggle() {
  const { i18n } = useTranslation();
  const current = i18n.language;

  return (
    <div className="lang">
      <button
        className={current === "en" ? "active" : ""}
        onClick={() => i18n.changeLanguage("en")}
        type="button"
      >
        EN
      </button>
      <button
        className={current === "es" ? "active" : ""}
        onClick={() => i18n.changeLanguage("es")}
        type="button"
      >
        ES
      </button>
    </div>
  );
}
