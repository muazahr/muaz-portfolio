import { Link } from "react-router-dom";
import type { Project } from "../../data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="card">
      <h3>{project.title}</h3>
      <p className="muted">{project.subtitle}</p>
      <div className="tags">
        {project.stack.slice(0, 5).map((s: string) => (
          <span className="tag" key={s}>{s}</span>
        ))}
      </div>
      <div className="row">
        <Link className="btn small" to={`/projects/${project.slug}`}>Details</Link>
        {project.links[0] && (
          <a className="btn small secondary" href={project.links[0].url} target="_blank" rel="noreferrer">
            Repo
          </a>
        )}
      </div>
    </article>
  );
}
