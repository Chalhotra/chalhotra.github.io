import Link from 'next/link';
import { publications } from '../data/publications.mjs';
export default function ResearchHighlight() {
  const paper = publications[0];
  return <article className="research-highlight">
    <div className="project-meta"><span>{paper.venue}</span><span className="status">Co-author</span></div>
    <h3><Link href="/research/">{paper.title}</Link></h3>
    <p>{paper.summary}</p>
    <div className="research-links"><Link href="/research/">Read about the research</Link><a href={paper.pdf}>Paper PDF</a></div>
  </article>;
}
