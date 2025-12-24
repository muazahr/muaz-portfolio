import { useParams } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) return <p>Project not found.</p>;

  return (
    <section>
      <h2>{project.title}</h2>
      <p className="muted">{project.subtitle}</p>

      <h3>Highlights</h3>
      <ul>
        {project.highlights.map((h) => <li key={h}>{h}</li>)}
      </ul>

      <h3>Stack</h3>
      <ul>
        {project.stack.map((s) => <li key={s}>{s}</li>)}
      </ul>

      <h3>Links</h3>
      <ul>
        {project.links.map((l) => (
          <li key={l.url}>
            <a href={l.url} target="_blank" rel="noreferrer">{l.label}</a>
          </li>
        ))}
      </ul>
    </section>
  );
}
