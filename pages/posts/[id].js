// Preserve the original Markdown architecture without publishing tutorial sample posts.
// See README.md for restoring the blog when original articles are ready.
export default function Post() { return null; }
export function getStaticPaths() { return { paths: [], fallback: false }; }
export function getStaticProps() { return { notFound: true }; }
