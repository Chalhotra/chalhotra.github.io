import Layout from '../../components/layout';
import ProjectCard from '../../components/ProjectCard';
import { projects } from '../../data/projects.mjs';
export default function Projects() {
  return <Layout title="Projects" description="Software products, neural network implementations, graphics experiments, and open-source contributions by Soumil Malhotra." path="/projects/">
    <header className="page-intro"><p className="eyebrow">From ideas to implementation</p><h1>Projects<span className="accent">.</span></h1><p>Products I’ve built, architectures I’ve explored, and a few things I’m still figuring out.</p></header>
    <section aria-labelledby="engineering-title"><div className="section-heading"><h2 id="engineering-title">Software & machine learning</h2></div><div className="selected-grid">{projects.filter((p) => ['flagship', 'featured'].includes(p.tier)).map((p) => <ProjectCard project={p} key={p.slug} />)}</div></section>
    <section className="home-section" aria-labelledby="experiments-title"><div className="section-heading"><h2 id="experiments-title">Experiments & ongoing work</h2></div><div className="project-list">{projects.filter((p) => p.tier === 'standard').map((p) => <ProjectCard project={p} compact key={p.slug} />)}</div></section>
    <section className="home-section" aria-labelledby="additional-title"><div className="section-heading"><h2 id="additional-title">Open source & learning</h2></div><div className="project-list">{projects.filter((p) => p.tier === 'additional').map((p) => <ProjectCard project={p} compact key={p.slug} />)}</div></section>
  </Layout>;
}
