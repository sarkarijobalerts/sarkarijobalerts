import Script from 'next/script';
import './globals.css';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import OneSignalInit from '../components/OneSignalInit';
import SiteEntitySchema from '../components/SiteEntitySchema';
import WebMcpTools from '../components/WebMcpTools';

export const metadata = {
  metadataBase: new URL('https://sarkarijobalerts.com'),
  title: {
    default: 'Sarkari Job Alerts: Latest Govt Jobs 2026, Admit Card, Result & Answer Key',
    template: '%s | SarkariJobAlerts',
  },
  description: 'Sarkari Job Alerts: Official updates on Latest Govt Jobs 2026, Admit Cards, Sarkari Results, Answer Keys, and Exam Syllabus across Central and State boards.',
  authors: [{ name: 'SarkariJobAlerts Editorial Team', url: 'https://sarkarijobalerts.com/about/' }],
  creator: 'SarkariJobAlerts Editorial Team',
  publisher: 'SarkariJobAlerts',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Sarkari Job Alerts: Latest Govt Jobs 2026, Admit Card, Result & Answer Key',
    description: 'Sarkari Job Alerts: Official updates on Latest Govt Jobs 2026, Admit Cards, Sarkari Results, Answer Keys, and Exam Syllabus across Central and State boards.',
    url: 'https://sarkarijobalerts.com/',
    siteName: 'SarkariJobAlerts',
    images: [
      {
        url: 'https://sarkarijobalerts.com/sarkari-job.jpg',
        width: 1200,
        height: 675,
        alt: 'Sarkari Job Alerts 2026 – SarkariJobAlerts.com',
      },
    ],
    locale: 'en_IN',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    site: '@SarkariJobAlert',
    creator: '@SarkariJobAlert',
    title: 'Sarkari Job Alerts: Latest Govt Jobs 2026, Admit Card, Result & Answer Key',
    description: 'Sarkari Job Alerts: Official updates on Latest Govt Jobs 2026, Admit Cards, Sarkari Results, Answer Keys, and Exam Syllabus across Central and State boards.',
    images: ['https://sarkarijobalerts.com/sarkari-job.jpg'],
  },
  alternates: {
    canonical: 'https://sarkarijobalerts.com/',
  },
  icons: {
    icon: [
      { url: '/favicon.ico?v=2' },
      { url: '/icon.png?v=2', type: 'image/png' },
    ],
    shortcut: ['/favicon.ico?v=2'],
    apple: [
      { url: '/apple-touch-icon.png?v=2' },
    ],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="shortcut icon" href="/favicon.ico?v=2" />
        <link rel="icon" type="image/png" sizes="32x32" href="/icon.png?v=2" />
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png?v=2" />
        <link rel="alternate" type="text/markdown" href="/llms.txt" title="LLMs.txt" />
        <link rel="alternate" type="application/rss+xml" title="SarkariJobAlerts RSS Feed" href="/rss.xml" />
        <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
        <meta name="author" content="SarkariJobAlerts Editorial Team" />
        <Script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-1815409654667822"
          crossOrigin="anonymous"
          strategy="lazyOnload"
        />
        <Script
          src="https://analytics.ahrefs.com/analytics.js"
          data-key="C9BXfs/kiNaI3aLJ69SADg"
          strategy="lazyOnload"
        />
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-LZX9S60MR4"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-LZX9S60MR4');
          `}
        </Script>
      </head>
      <body className="flex flex-col min-h-screen bg-slate-950 text-slate-100">
        <SiteEntitySchema />
        <OneSignalInit />
        <WebMcpTools />
        <Navbar />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

