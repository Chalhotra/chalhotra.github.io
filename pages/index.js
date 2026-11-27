import Link from "next/link";
import Layout, { SocialLinks } from "../components/layout";
import ProjectCard from "../components/ProjectCard";
import ResearchHighlight from "../components/ResearchHighlight";
import { selectedProjects } from "../data/projects.mjs";
import { exploring } from "../data/site.mjs";

export default function Home() {
  return (
    <Layout path="/">
      <section className="hero" aria-labelledby="intro-title">
        <p className="eyebrow">Mathematics · Building things</p>
        <h1 id="intro-title">
          Soumil Malhotra<span className="accent">.</span>
        </h1>
        <p className="hero-academic">
          Pre-final-year BS-MS student at IIT Roorkee,
          <br className="desktop-break" /> majoring in Mathematics and
          Computing.
        </p>
        <p className="hero-intro">
          I build software and like understanding how it works under the hood.
          My interests span mathematics, machine learning, AI and recently,
          systems programming.
        </p>
        <SocialLinks resume />
      </section>
      <section className="home-section" aria-labelledby="selected-title">
        <div className="section-heading">
          <h2 id="selected-title">Selected projects</h2>
          <Link href="/projects/">All projects</Link>
        </div>
        <div className="selected-grid">
          {selectedProjects.map((project) => (
            <ProjectCard project={project} key={project.slug} />
          ))}
        </div>
      </section>
      <section className="home-section" aria-labelledby="research-title">
        <div className="section-heading">
          <h2 id="research-title">Research</h2>
          <span className="section-note">Efficiency meets robustness</span>
        </div>
        <ResearchHighlight />
      </section>
      <section
        className="home-section exploring-section"
        aria-labelledby="exploring-title">
        <h2 id="exploring-title">Currently exploring</h2>
        <p>Ideas I’m spending time with, one project at a time.</p>
        <ul className="exploring-list">
          {exploring.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>
      <section
        className="home-section about-preview"
        aria-labelledby="about-title">
        <h2 id="about-title">A little about me</h2>
        <p>
          I study Mathematics and Computing at IIT Roorkee and build with
          SDSLabs. I enjoy turning ideas into useful software, working through
          neural network architectures, and learning how systems fit together.
        </p>
        <Link href="/about/">More about me</Link>
      </section>
      <section className="home-section contact" aria-labelledby="contact-title">
        <h2 id="contact-title">Let’s connect</h2>
        <p>
          For conversations about software, research, or internship
          opportunities, find me on LinkedIn. My code lives on GitHub.
        </p>
        <SocialLinks resume />
      </section>
    </Layout>
  );
}
