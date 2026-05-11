import type { Metadata } from 'next';
import { Caveat, DM_Sans, JetBrains_Mono } from 'next/font/google';
import '../styles/globals.css';
import { Navbar } from '@/components/Navbar';
import { BackToTop } from '@/components/BackToTop';

const caveat = Caveat({
  variable: '--font-heading',
  subsets: ['latin'],
  weight: ['400', '700'],
});

const dmSans = DM_Sans({
  variable: '--font-body',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  weight: ['400', '500'],
});

export const metadata: Metadata = {
  title: 'Harshita - Software Engineer & Full-Stack Developer',
  description:
    'Building systems that scale. Writing code that lasts. Exploring scalable architectures, elegant code, and delightful user experiences.',
  keywords: [
    'Software Engineer',
    'Full-Stack Developer',
    'React',
    'Next.js',
    'TypeScript',
    'Portfolio',
  ],
  authors: [{ name: 'Harshita' }],
  creator: 'Harshita',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://harshita.dev',
    title: 'Harshita - Software Engineer & Full-Stack Developer',
    description:
      'Building systems that scale. Writing code that lasts.',
    siteName: 'Harshita Portfolio',
    images: [
      {
        url: 'https://harshita.dev/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Harshita Portfolio',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Harshita - Software Engineer',
    description: 'Building systems that scale. Writing code that lasts.',
    images: ['https://harshita.dev/og-image.png'],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1,
    },
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${caveat.variable} ${dmSans.variable} ${jetbrainsMono.variable}`}>
      <head>
        <meta charSet="utf-8" />
        <meta name="theme-color" content="#50378a" />
        <link rel="canonical" href="https://harshita.dev" />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <BackToTop />
        <Footer />
      </body>
    </html>
  );
}

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-card border-t border-border-color py-8 px-4 md:px-8 lg:px-16">
      <div className="max-w-7xl mx-auto">
        <div className="text-center text-sm text-text-secondary">
          <p>
            reach out to me -{' '}
            <a
              href="https://linkedin.com/in/harshita"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              LinkedIn
            </a>
            {' • '}
            <a
              href="https://github.com/cdharshita"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              GitHub
            </a>
            {' • '}
            <a
              href="https://twitter.com/harshita"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-primary transition-colors"
            >
              Twitter
            </a>
            {' • '}
            <a
              href="mailto:harshita19062004@gmail.com"
              className="hover:text-primary transition-colors"
            >
              harshita19062004@gmail.com
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
