"use client";

import Link from "next/link";
import {
  FaRobot, FaCode, FaShoppingBag,
  FaComments, FaBullhorn,
} from 'react-icons/fa';
import { SiN8N } from 'react-icons/si';

const services = [
  {
    num: '01',
    title: 'AI Agent Development',
    desc: 'Custom AI agents and multi-agent systems that automate entire workflows — from data ingestion to decisions to reporting.',
    features: ['LangChain / LlamaIndex agents', 'RAG pipelines + ChromaDB', 'Multi-model orchestration'],
    accent: '#00D4FF',
    Icon: FaRobot,
  },
  {
    num: '02',
    title: 'Full Stack Web Dev',
    desc: 'Production-grade web apps with Next.js, TypeScript, and FastAPI — fast, accessible, built to scale.',
    features: ['Next.js + TypeScript', 'FastAPI / Node.js backends', 'PostgreSQL + Prisma'],
    accent: '#FF2D78',
    Icon: FaCode,
  },
  {
    num: '03',
    title: 'Shopify Development',
    desc: 'End-to-end Shopify stores with custom themes, apps, and AI-powered product discovery.',
    features: ['Custom Shopify themes', 'Shopify APIs & webhooks', 'AI product recommendations'],
    accent: '#00ff88',
    Icon: FaShoppingBag,
  },
  {
    num: '04',
    title: 'Workflow Automation',
    desc: 'Replace manual ops with n8n and Make.com pipelines — connecting your tools, APIs, and AI models.',
    features: ['n8n / Make.com flows', 'Zapier integrations', 'Custom API connectors'],
    accent: '#7B4FFF',
    Icon: SiN8N,
  },
  {
    num: '05',
    title: 'AI Chatbot & Support',
    desc: 'Intelligent chatbots trained on your data — handling queries, booking, and qualifying leads 24/7.',
    features: ['RAG-powered knowledge base', 'WhatsApp / Web integration', 'Human handoff logic'],
    accent: '#FFB800',
    Icon: FaComments,
  },
  {
    num: '06',
    title: 'Digital Marketing',
    desc: 'Data-driven marketing combining AI content, Meta/Google Ads, and SEO to grow your brand.',
    features: ['Meta & Google Ads', 'AI-powered SEO content', 'Analytics & reporting'],
    accent: '#FF2D78',
    Icon: FaBullhorn,
  },
];

export default function Services() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10 pt-24 sm:pt-28 pb-16 sm:pb-24">

        {/* ── Header ── */}
        <div className="mb-10 sm:mb-14">
          <p className="section-label mb-3 sm:mb-4">What I offer</p>
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-black text-white leading-tight mb-3 sm:mb-4">
            Services<span className="gradient-text">.</span>
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: 'rgba(232,232,240,0.45)' }}>
            End-to-end solutions for real business problems. Tell me what hurts — I&apos;ll tell you how to fix it.
          </p>
        </div>

        {/* ── Services grid ── */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {services.map((svc) => (
            <div
              key={svc.num}
              className="glass glass-hover rounded-2xl p-5 sm:p-6 flex flex-col relative overflow-hidden group"
            >
              {/* Top accent line */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                style={{ background: `linear-gradient(to right, ${svc.accent}, transparent)` }}
              />

              {/* Icon + number */}
              <div className="flex items-center justify-between mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{
                    background: `${svc.accent}18`,
                    border: `1px solid ${svc.accent}30`,
                    color: svc.accent,
                  }}
                >
                  <svc.Icon className="w-5 h-5" />
                </div>
                <span className="num-label">{svc.num}</span>
              </div>

              <h2 className="text-base font-black text-white mb-2">{svc.title}</h2>
              <p
                className="text-xs sm:text-sm leading-relaxed mb-5 flex-1"
                style={{ color: 'rgba(232,232,240,0.5)' }}
              >
                {svc.desc}
              </p>

              <ul className="space-y-1.5">
                {svc.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-xs" style={{ color: 'rgba(232,232,240,0.5)' }}>
                    <span className="w-3 h-px flex-shrink-0" style={{ background: svc.accent }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* ── CTA card ── */}
        <div
          className="rounded-2xl p-7 sm:p-10 relative overflow-hidden"
          style={{
            background: 'linear-gradient(135deg, rgba(0,212,255,0.07) 0%, rgba(255,45,120,0.07) 100%)',
            border: '1px solid rgba(255,255,255,0.08)',
          }}
        >
          {/* Background glows */}
          <div
            className="absolute -top-12 -right-12 w-40 h-40 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ background: '#00D4FF' }}
          />
          <div
            className="absolute -bottom-12 -left-12 w-40 h-40 rounded-full blur-3xl opacity-20 pointer-events-none"
            style={{ background: '#FF2D78' }}
          />

          <div className="relative">
            <h2 className="text-lg sm:text-2xl md:text-3xl font-black text-white mb-3">
              Have a project in mind?
            </h2>
            <p
              className="text-sm mb-7 max-w-lg leading-relaxed"
              style={{ color: 'rgba(232,232,240,0.5)' }}
            >
              Tell me your most painful manual operation. I&apos;ll tell you honestly whether AI or automation can solve it — and how long it would take.
            </p>
            <Link href="/Contact" className="btn-primary inline-flex">
              Start the conversation
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}
