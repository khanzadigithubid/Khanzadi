import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About — Khanzadi Wazir Ali',
  description: 'GIAIC-certified AI Engineer & Full Stack Developer. 2+ years building AI agents, RAG pipelines, Shopify stores, and n8n automations for global clients.',
  keywords: ['About Khanzadi Wazir Ali', 'AI Engineer', 'Full Stack Developer', 'GIAIC Certified', 'Shopify Expert', 'n8n Automation', 'LangChain', 'Python'],
  openGraph: {
    title: 'About — Khanzadi Wazir Ali',
    description: 'AI Engineer & Full Stack Developer — building AI systems and apps that ship.',
    url: 'https://khanzadi.vercel.app/About',
    siteName: 'Khanzadi Wazir Ali',
    type: 'profile',
    images: [{ url: 'https://khanzadi.vercel.app/About.jpg', width: 1200, height: 630, alt: 'Khanzadi Wazir Ali' }],
  },
  twitter: { card: 'summary_large_image', title: 'About — Khanzadi Wazir Ali', creator: '@Khanzadi0099', images: ['https://khanzadi.vercel.app/About.jpg'] },
  alternates: { canonical: 'https://khanzadi.vercel.app/About' },
};

export default function AboutMetadata() { return null; }
