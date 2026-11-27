export default function Workflow({ title, steps, caption }) {
  return <figure className="workflow"><figcaption className="eyebrow">{title}</figcaption><ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>{caption && <p className="caption">{caption}</p>}</figure>;
}
