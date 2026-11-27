import Link from 'next/link';
import Layout from '../components/layout';
export default function NotFound() {
  return <Layout title="Page not found" path="/404/"><section className="page-intro"><p className="eyebrow">404</p><h1>Nothing here yet.</h1><p>This page may have moved, or the address may be incorrect.</p><Link href="/">Return home</Link><p><Link href="/projects/">Explore the projects</Link></p></section></Layout>;
}
