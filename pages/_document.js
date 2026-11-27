import { Html, Head, Main, NextScript } from 'next/document';
const themeScript = `(function(){var t='dark';try{if(localStorage.getItem('theme')==='light')t='light';}catch(e){}document.documentElement.dataset.theme=t;})();`;
export default function Document() {
  return <Html lang="en" data-theme="dark"><Head>
    <script dangerouslySetInnerHTML={{ __html: themeScript }} />
    <meta name="color-scheme" content="dark light" />
    <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
    <link rel="icon" href="/favicon-32.png" type="image/png" sizes="32x32" />
    <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
    <link rel="preload" href="/fonts/jetbrains-mono-regular.ttf" as="font" type="font/ttf" crossOrigin="anonymous" />
  </Head><body><Main /><NextScript /></body></Html>;
}
