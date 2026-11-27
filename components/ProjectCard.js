export function Tags({ items }) {
  return <ul className="tags" aria-label="Technologies and concepts">{items.map((tag) => <li key={tag}>{tag}</li>)}</ul>;
}
export default function ProjectCard({ project, compact = false }) {
  const flagship = project.tier === 'flagship' && !compact;
  return <article className={`project-card ${flagship ? 'flagship' : ''} ${compact ? 'compact' : ''}`}>
    <div className="project-meta"><span>{project.organization ? `${project.organization} / ` : ''}{project.category}</span>{project.status && !flagship && <span className="status">{project.status}</span>}</div>
    <h3><a href={project.repository} className="project-title">{project.title}</a></h3>
    <p>{project.summary}</p>
    {flagship && <p className="flagship-detail">Course-wise search, community uploads, and resource organization. A modular backend with database and object storage integration.</p>}
    <Tags items={project.tags} />
    {flagship && <div className="card-bottom"><span className="status">MCP extension in development</span><a href={project.repository}>View on GitHub</a></div>}
  </article>;
}
