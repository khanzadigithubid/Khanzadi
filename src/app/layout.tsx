import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from '../context/LanguageContext';
import Header from './components/Header';
import WhatsAppButton from './components/WhatsAppButton';
import BackToTop from './components/BackToTop';
import StructuredData from './components/StructuredData';
import ErrorBoundary from './components/ErrorBoundary';
import Footer from './components/Footer';
import ToastWrapper from './components/ToastWrapper';
import 'react-toastify/dist/ReactToastify.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://khanzadi.vercel.app'),
  title: {
    default: 'Khanzadi Wazir Ali — AI Engineer & Full Stack Developer',
    template: '%s | Khanzadi Wazir Ali',
  },
  description: 'AI Engineer and Full Stack Developer specializing in AI agents, RAG pipelines, Next.js, Shopify, and automation workflows. GIAIC certified. Available globally.',
  keywords: ['AI Engineer', 'Full Stack Developer', 'Next.js', 'React', 'TypeScript', 'Python', 'FastAPI', 'Shopify', 'LangChain', 'n8n', 'Automation', 'Khanzadi Wazir Ali', 'GIAIC'],
  authors: [{ name: 'Khanzadi Wazir Ali' }],
  creator: 'Khanzadi Wazir Ali',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://khanzadi.vercel.app',
    title: 'Khanzadi Wazir Ali — AI Engineer & Full Stack Developer',
    description: 'Building AI systems and full-stack applications for real businesses.',
    siteName: 'Khanzadi Wazir Ali Portfolio',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Khanzadi Wazir Ali — AI Engineer & Full Stack Developer',
    description: 'Building AI systems and full-stack applications for real businesses.',
    creator: '@Khanzadi0099',
  },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: '#0A0A0F',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <StructuredData />
      </head>
      <body className="antialiased font-sans" style={{ background: '#0A0A0F' }}>
        <ErrorBoundary>
          <LanguageProvider>
            <Header />
            <main id="main-content">
              {children}
            </main>
            <Footer />
            <WhatsAppButton />
            <BackToTop />
            <ToastWrapper />
          </LanguageProvider>
        </ErrorBoundary>
      </body>
    </html>
  );
}
