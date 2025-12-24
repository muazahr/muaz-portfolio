import { NavLink } from "react-router-dom";
import { useTranslation } from "react-i18next";
import LanguageToggle from "./LanguageToggle";

export default function Navbar() {
  const { t } = useTranslation();

  return (
    <header className="nav">
      <div className="nav-inner container">
        <div className="brand">MZ</div>
        <nav className="links">
          <NavLink to="/">{t("nav.home")}</NavLink>
          <NavLink to="/projects">{t("nav.projects")}</NavLink>
          <NavLink to="/contact">{t("nav.contact")}</NavLink>
        </nav>
        <LanguageToggle />
      </div>
    </header>
  );
}
