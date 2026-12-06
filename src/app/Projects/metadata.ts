import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects — Khanzadi Wazir Ali',
  description: 'Real systems built for real businesses: n8n AI automations, full-stack apps, Shopify stores, trading bots, and AI pipelines. All open source on GitHub.',
  keywords: ['AI Projects', 'n8n Automation', 'Next.js', 'Full Stack', 'Shopify', 'LangChain', 'RAG', 'Trading Bot', 'Khanzadi Wazir Ali'],
  openGraph: {
    title: 'Projects — Khanzadi Wazir Ali',
    description: 'n8n automations, full-stack apps, Shopify stores, and AI pipelines.',
    url: 'https://khanzadi.vercel.app/Projects',
    siteName: 'Khanzadi Wazir Ali',
    type: 'website',
  },
  twitter: { card: 'summary_large_image', title: 'Projects — Khanzadi Wazir Ali', creator: '@Khanzadi0099' },
  alternates: { canonical: 'https://khanzadi.vercel.app/Projects' },
};

export default function ProjectsMetadata() { return null; }
