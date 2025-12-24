import ProjectCard from "../app/components/ProjectCard";
import { projects } from "../data/projects";
import { useTranslation } from "react-i18next";

export default function Projects() {
  const { t } = useTranslation();

  return (
    <section>
      <h2>{t("projects.title")}</h2>
      <div className="grid">
        {projects.map((p) => (
          <ProjectCard key={p.slug} project={p} />
        ))}
      </div>
    </section>
  );
}
