import Head from 'next/head';
import { site } from '../data/site.mjs';

export default function SEO({ title, description = site.description, path = '/' }) {
  const pageTitle = title ? `${title} | ${site.name}` : `${site.name} — Software, systems & machine learning`;
  const canonical = `${site.url}${path}`;
  return <Head>
    <title>{pageTitle}</title>
    <meta name="description" content={description} key="description" />
    <link rel="canonical" href={canonical} />
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content={site.name} />
    <meta property="og:title" content={pageTitle} />
    <meta property="og:description" content={description} />
    <meta property="og:url" content={canonical} />
    <meta property="og:image" content={`${site.url}/social-preview.png`} />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:image:alt" content="Soumil Malhotra — Mathematics and Computing, IIT Roorkee. Software, systems, and machine learning." />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={pageTitle} />
    <meta name="twitter:description" content={description} />
    <meta name="twitter:image" content={`${site.url}/social-preview.png`} />
  </Head>;
}
