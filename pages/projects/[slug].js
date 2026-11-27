import Link from 'next/link';
import Image from 'next/image';
import Layout from '../../components/layout';
import { Tags } from '../../components/ProjectCard';
import Workflow from '../../components/Workflow';
import { projects } from '../../data/projects.mjs';
export default function Project({ project }) {
  return <Layout title={project.title} description={project.summary} path={`/projects/${project.slug}/`}>
    <div className="breadcrumb"><Link href="/projects/">Projects</Link><span aria-hidden="true">/</span><span>{project.title}</span></div>
    <article className="project-detail">
      <header className="page-intro"><p className="eyebrow">{project.category}</p><h1>{project.title}</h1><p className="detail-summary">{project.summary}</p>
        <div className="detail-meta">{project.organization && <span>{project.organization}</span>}{project.duration && <span>{project.duration}</span>}{project.status && <span className="status">{project.status}</span>}</div>
        <Tags items={project.tags} />
        {project.repository && <a className="action" href={project.repository}>View source on GitHub</a>}
      </header>
      {project.sections.map((section, index) => <section className="detail-section" key={section.title}>
        <h2>{section.title}</h2>
        {section.paragraphs?.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
        {section.bullets && <ul className="prose-list">{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul>}
        {index === 1 && project.workflow && <Workflow {...project.workflow} />}
      </section>)}
      {project.extension && <aside className="development-note"><p className="eyebrow">Currently building</p><h2>{project.extension.title}</h2><p>{project.extension.text}</p></aside>}
      {project.image && <figure className="project-figure"><Image src={project.image.src} alt={project.image.alt} width={project.image.width} height={project.image.height} /><figcaption>{project.image.caption}</figcaption></figure>}
      {project.links?.length > 0 && <section className="detail-section"><h2>{project.slug === 'monumento' ? 'Merged pull requests' : 'Further reading & source'}</h2><ul className="resource-links">{project.links.map((link) => <li key={link.href}><a href={link.href}>{link.label}</a></li>)}</ul></section>}
    </article>
    <div className="back-link"><Link href="/projects/">Back to all projects</Link></div>
  </Layout>;
}
export function getStaticPaths() { return { paths: projects.map(({ slug }) => ({ params: { slug } })), fallback: false }; }
export function getStaticProps({ params }) { return { props: { project: projects.find(({ slug }) => slug === params.slug) } }; }
