import Layout from '../components/layout';
import Workflow from '../components/Workflow';
import { publications } from '../data/publications.mjs';
export default function Research() {
  return <Layout title="Research & Publications" description="Research by Soumil Malhotra and collaborators on training-free Vision Transformer token compression, accepted at GlobalSouthAI, NeurIPS 2026." path="/research/">
    <header className="page-intro"><p className="eyebrow">At the intersection of mathematics & ML</p><h1>Research<span className="accent">.</span></h1><p>Exploring how neural networks can become more efficient while preserving the information that matters.</p></header>
    {publications.map((paper) => <article className="publication" key={paper.slug} id={paper.slug}>
      <div className="publication-meta"><span>{paper.venue}</span><span className="status">Workshop publication</span></div>
      <h2 className="paper-title">{paper.title}</h2>
      <p className="authors">{paper.authors.map((author, index) => <span key={author}>{index > 0 && ', '}{author === 'Soumil Malhotra' ? <strong>{author}</strong> : author}</span>)}</p>
      <p className="muted role">{paper.role} · {paper.year}</p>
      <div className="paper-actions"><a href={paper.pdf} className="action primary">Download paper PDF</a><a href={paper.arxiv}>arXiv</a><a href={paper.openreview}>OpenReview</a></div>
      <p className="publication-note">Current arXiv title shown above. Workshop title: <cite>{paper.workshopTitle}</cite>.</p>
      <section className="detail-section"><h3>Research summary</h3><p>{paper.abstract}</p></section>
      <Workflow title="Token compression, without retraining" steps={['Pretrained ViT / DeiT tokens', 'Class-attention pruning', 'Similarity-based merging', 'Compressed token sequence']} caption="Conceptual overview of the paper’s sequential reduction strategy." />
      <section className="detail-section"><h3>Method & contributions</h3><div className="method-list">{paper.contributions.map((item) => <div key={item.title}><h4>{item.title}</h4><p>{item.text}</p></div>)}</div></section>
      <p className="research-attribution">This is collaborative work with Vatsal, Priyanshu Chahal, and Sanjeev Kumar. My role is co-author.</p>
      <p><a href={paper.workshop}>GlobalSouthAI workshop on OpenReview</a></p>
      <details className="citation"><summary>Cite this paper · BibTeX</summary><pre tabIndex={0} aria-label="BibTeX citation"><code>{paper.bibtex}</code></pre></details>
    </article>)}
  </Layout>;
}
