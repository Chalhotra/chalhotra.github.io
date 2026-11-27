import Link from 'next/link';
import { useRouter } from 'next/router';
import ThemeToggle from './ThemeToggle';
import SEO from './SEO';
import { site } from '../data/site.mjs';

export const siteTitle = site.name;
export function SocialLinks({ resume = false }) {
  return <div className="social-links">
    <a href={site.github}>GitHub</a>
    <a href={site.linkedin}>LinkedIn</a>
    {resume && site.resume && <a href={site.resume} target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span><span className="sr-only"> (PDF, opens in a new tab)</span></a>}
  </div>;
}
export default function Layout({ children, title, description, path }) {
  const router = useRouter();
  return <div className="site-shell">
    <SEO title={title} description={description} path={path || router.asPath} />
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="site-header">
      <Link href="/" className="brand" aria-label="Soumil Malhotra home"><span className="omega" aria-hidden="true">Ω</span></Link>
      <nav aria-label="Main navigation">
        {['Home', 'Projects', 'Research', 'About'].map((label) => {
          const href = label === 'Home' ? '/' : `/${label.toLowerCase()}/`;
          const active = href === '/' ? router.pathname === '/' : router.pathname.startsWith(href.slice(0, -1));
          return <Link href={href} key={label} aria-current={active ? 'page' : undefined}>{label}</Link>;
        })}
        {site.resume && <a href={site.resume} target="_blank" rel="noopener noreferrer">Resume <span aria-hidden="true">↗</span><span className="sr-only"> (PDF, opens in a new tab)</span></a>}
      </nav>
      <ThemeToggle />
    </header>
    <main id="main" tabIndex={-1}>{children}</main>
    <footer className="site-footer">
      <div><span className="footer-name">Soumil Malhotra</span><span className="footer-note">Built with curiosity. Kept simple.</span></div>
      <SocialLinks />
    </footer>
  </div>;
}
