import type { Metadata } from 'next';
import Script from 'next/script';
import localFont from 'next/font/local';
import { Analytics } from '@vercel/analytics/next';
import { Footer } from '@/components/layout/Footer';
import { Navbar } from '@/components/layout/Navbar';
import { WelcomeScreen } from '@/components/layout/WelcomeScreen';
import { siteConfig } from '@/config/site';
import './globals.css';

const font0 = localFont({
  src: './fonts/jersey-10.woff2',
  variable: '--jersey-10',
  weight: '400',
  preload: true,
});
const font1 = localFont({
  src: './fonts/caveat.woff2',
  variable: '--caveat',
  weight: '400 700',
  preload: true,
});
const font2 = localFont({
  src: './fonts/space-grotesk.woff2',
  variable: '--space-grotesk',
  weight: '300 700',
  preload: true,
});
const font3 = localFont({
  src: './fonts/ibm-plex-mono.woff2',
  variable: '--ibm-plex-mono',
  weight: '400',
  preload: false,
});
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  verification: {
    google: '_Al58ldUDthjf5p5RWvVYcLsjzPgLedJgOloAeq8Kh4',
  },
  icons: {
    icon: '/icons/sabil.png',
    shortcut: '/icons/sabil.png',
    apple: '/icons/sabil.png',
  },
  title: {
    default: `${siteConfig.name} | ${siteConfig.title}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.name }],
  creator: siteConfig.name,
  openGraph: {
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    locale: 'en_US',
    type: 'website',
    images: [
      {
        url: '/assets/og-image.png',
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} portfolio preview`,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.name} | ${siteConfig.title}`,
    description: siteConfig.description,
    images: ['/assets/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function SiteLayout({
  children,
  id,
}: Readonly<{
  children: React.ReactNode;
  id: boolean;
}>) {
  return (
    <html
      lang={id ? 'id' : 'en'}
      className={`${font0.variable} ${font1.variable} ${font2.variable} ${font3.variable}`}
      suppressHydrationWarning
    >
      <body id="top" className="font-sans antialiased" suppressHydrationWarning>
        <Script id="theme-init" strategy="beforeInteractive">
          {`
            (function () {
              try {
                var theme = localStorage.getItem('theme') === 'dark' ? 'dark' : 'light';
                document.documentElement.classList.toggle('dark', theme === 'dark');
                document.documentElement.dataset.theme = theme;
              } catch (_) {
                document.documentElement.dataset.theme = 'light';
              }
            })();
          `}
        </Script>
        <Script id="extension-attribute-cleanup" strategy="beforeInteractive">
          {`
            (function () {
              var ATTRS = ['bis_skin_checked','bis_register','data-demoway-document-id'];

              function stripAttrs(root) {
                if (!root || !root.attributes) return;
                for (var j = root.attributes.length - 1; j >= 0; j--) {
                  var name = root.attributes[j].name;
                  if (ATTRS.indexOf(name) !== -1 || name.indexOf('__processed_') === 0) {
                    root.removeAttribute(name);
                  }
                }
              }

              function scan(root) {
                if (!root) return;
                stripAttrs(root);
                var nodes = root.querySelectorAll ? root.querySelectorAll('*') : [];
                for (var i = 0; i < nodes.length; i++) stripAttrs(nodes[i]);
              }

              // Strip immediately
              scan(document.documentElement);

              // Watch dynamically — catches attributes before React hydrates
              if (typeof MutationObserver !== 'undefined') {
                var obs = new MutationObserver(function (mutations) {
                  for (var i = 0; i < mutations.length; i++) {
                    var m = mutations[i];
                    if (m.type === 'attributes') stripAttrs(m.target);
                    if (m.addedNodes) {
                      for (var k = 0; k < m.addedNodes.length; k++) {
                        if (m.addedNodes[k].nodeType === 1) scan(m.addedNodes[k]);
                      }
                    }
                  }
                });
                obs.observe(document.documentElement, {
                  attributes: true,
                  childList: true,
                  subtree: true,
                });
                window.addEventListener("load",function(){obs.disconnect()},{once:true});
              }
            })();
          `}
        </Script>
        <div className="notebook">
          <WelcomeScreen id={id} />
          <Navbar id={id} />
          {children}
          <Footer id={id} />
        </div>
        {process.env.VERCEL && <Analytics />}
      </body>
    </html>
  );
}
