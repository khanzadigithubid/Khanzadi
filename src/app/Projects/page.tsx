"use client";

import { useState } from 'react';
import Link from "next/link";
import {
  FaGithub, FaExternalLinkAlt,
  FaPhone, FaBullseye, FaFileContract, FaComments,
  FaLayerGroup, FaBolt, FaSearch, FaFilm, FaChartBar, FaShoppingBag,
  FaRobot, FaSlack,
} from 'react-icons/fa';
import {
  SiN8N, SiGooglecalendar, SiHubspot, SiGmail,
  SiNextdotjs, SiTypescript, SiPython, SiStreamlit, SiPandas,
  SiScikitlearn, SiOpencv, SiFlask,
} from 'react-icons/si';
import { HiOutlineSupport } from 'react-icons/hi';

/* ── icon component for each project ── */
const ProjectIcon = ({ name }: { name: string }) => {
  const cls = "w-6 h-6";
  const icons: Record<string, React.ReactNode> = {
    'AI Voice Receptionist':         <FaPhone className={cls} />,
    'AI Lead Generation Engine':     <FaBullseye className={cls} />,
    'AI Contract Watchdog':          <FaFileContract className={cls} />,
    'AI Customer Support Agent':     <FaComments className={cls} />,
    'Triagely — Support Inbox Triage': <HiOutlineSupport className={cls} />,
    'AutoFlow — Lead Pipeline':      <FaBolt className={cls} />,
    'OCR Image & Text Recognition':  <FaSearch className={cls} />,
    'AI Movie Recommendation System':<FaFilm className={cls} />,
    'AI Data Classification':        <FaChartBar className={cls} />,
    'Shopify Business Intelligence': <FaShoppingBag className={cls} />,
  };
  return <>{icons[name] ?? <FaLayerGroup className={cls} />}</>;
};

/* ── tech stack icon map ── */
const TechIcon = ({ name }: { name: string }) => {
  const cls = "w-3 h-3 flex-shrink-0";
  const map: Record<string, React.ReactNode> = {
    'n8n':              <SiN8N className={cls} />,
    'OpenAI':           <FaRobot className={cls} />,
    'GPT-4o-mini':      <FaRobot className={cls} />,
    'Google Calendar':  <SiGooglecalendar className={cls} />,
    'Slack':            <FaSlack className={cls} />,
    'HubSpot':          <SiHubspot className={cls} />,
    'Gmail':            <SiGmail className={cls} />,
    'Next.js':          <SiNextdotjs className={cls} />,
    'TypeScript':       <SiTypescript className={cls} />,
    'Python':           <SiPython className={cls} />,
    'Streamlit':        <SiStreamlit className={cls} />,
    'Pandas':           <SiPandas className={cls} />,
    'Scikit-learn':     <SiScikitlearn className={cls} />,
    'OpenCV':           <SiOpencv className={cls} />,
    'Flask':            <SiFlask className={cls} />,
  };
  return <>{map[name] ?? null}</>;
};

const projects = [
  /* ── Automation ── */
  {
    title: 'AI Voice Receptionist',
    desc: 'n8n + Vapi AI voice agent that answers calls 24/7, books appointments in Google Calendar, sends reminder calls, and Slack-alerts your team on escalation.',
    impact: '24/7 unattended call handling',
    tech: ['n8n', 'OpenAI', 'Google Calendar', 'Slack'],
    cat: 'Automation',
    accent: '#00D4FF',
    github: 'https://github.com/khanzadigithubid/N8N-AI-Voice-Receptionist',
    demo: '',
    highlights: [
      'Inbound booking + outbound reminder flows',
      'Human escalation with instant Slack alert',
      'Duplicate-safe — same call never booked twice',
    ],
  },
  {
    title: 'AI Lead Generation Engine',
    desc: 'Full outbound B2B pipeline on n8n: sources leads from Apollo, scores them with GPT-4o-mini, sends personalised 3-step cold emails, routes hot leads to HubSpot, and posts daily Slack reports.',
    impact: '25 AI-scored leads + 3-step outreach daily',
    tech: ['n8n', 'GPT-4o-mini', 'HubSpot', 'Gmail', 'Slack'],
    cat: 'Automation',
    accent: '#FF2D78',
    github: 'https://github.com/khanzadigithubid/N8N-AI-Lead-Generation-Engine',
    demo: '',
    highlights: [
      'AI lead scoring 0–100 with fit reason',
      'GPT-4o-mini writes every cold email from scratch',
      'Auto-books meeting on "interested" reply',
    ],
  },
  {
    title: 'AI Contract Watchdog',
    desc: 'n8n workflow that watches Google Drive, reads contract PDFs with Claude AI, extracts renewal dates, and emails you before auto-renewals — with zero duplicates and a full audit trail.',
    impact: 'Never miss a contract deadline',
    tech: ['n8n', 'OpenAI', 'Gmail'],
    cat: 'Automation',
    accent: '#00ff88',
    github: 'https://github.com/khanzadigithubid/AI-Contract-Watchdog-n8n-Workflow',
    demo: '',
    highlights: [
      'Claude reads contract PDFs automatically',
      'Urgency-based alert cadence — no spam',
      'Error handler notifies on any failure',
    ],
  },
  {
    title: 'AI Customer Support Agent',
    desc: 'n8n + GPT-4o-mini workflow that handles customer queries in English, Urdu, or Roman Urdu — with conversation memory and instant human handoff via Gmail when needed.',
    impact: 'Multilingual 24/7 support, auto-escalation',
    tech: ['n8n', 'GPT-4o-mini', 'Gmail'],
    cat: 'Automation',
    accent: '#7B4FFF',
    github: 'https://github.com/khanzadigithubid/N8N-AI-Customer-Support-Agent',
    demo: '',
    highlights: [
      'Remembers last 10 conversation exchanges',
      'Auto-detects anger / refund → escalate',
      'Plug into WhatsApp or Telegram easily',
    ],
  },

  /* ── Full Stack ── */
  {
    title: 'Triagely — Support Inbox Triage',
    desc: 'Full-stack app that auto-classifies every support message, scores sentiment & urgency, routes to the right agent by workload, applies SLA policies, and drafts replies.',
    impact: 'Full SLA tracking + auto-routing',
    tech: ['Next.js', 'TypeScript', 'OpenAI', 'PostgreSQL'],
    cat: 'Full Stack',
    accent: '#00D4FF',
    github: 'https://github.com/khanzadigithubid/Triagely',
    demo: '',
    deployingSoon: true,
    highlights: [
      '7-category classification with confidence score',
      'SLA 15m / 1h / 4h / 24h with breach tracking',
      'Analytics: volume, SLA %, per-agent performance',
    ],
  },
  {
    title: 'AutoFlow — Lead Pipeline',
    desc: 'Zero-touch lead pipeline with Python + Flask: form submission auto-saves to CSV/Excel, fires customer confirmation email and owner alert in parallel, and shows live stats on an animated dashboard.',
    impact: 'Zero manual data entry or reply',
    tech: ['Python', 'Flask'],
    cat: 'Full Stack',
    accent: '#FF2D78',
    github: 'https://github.com/khanzadigithubid/AutoFlow',
    demo: '',
    deployingSoon: true,
    highlights: [
      'Auto-save to CSV + Excel on every submit',
      'Parallel email pipeline — form responds instantly',
      'Live animated dashboard with charts',
    ],
  },

  /* ── AI / Python ── */
  {
    title: 'OCR Image & Text Recognition',
    desc: 'Fully offline OCR app built with OpenCV + Tesseract. Preprocesses through grayscale → Gaussian blur → adaptive thresholding, then extracts text with per-word confidence scores.',
    impact: '90–96% confidence on clean printed text',
    tech: ['Python', 'OpenCV', 'Streamlit'],
    cat: 'AI',
    accent: '#FFB800',
    github: 'https://github.com/khanzadigithubid/DecodeLabs-Image-Text-Recognition-OCR',
    demo: 'https://decodelabs-image-text-recognition-ocr.streamlit.app/',
    highlights: [
      'Full OpenCV preprocessing pipeline',
      'Smart auto-invert for dark/light backgrounds',
      'Per-word colour-coded confidence scores',
    ],
  },
  {
    title: 'AI Movie Recommendation System',
    desc: 'Preference-based movie recommender in pure Python — no ML library. Custom similarity algorithm (Genre Score + Tag Score) ranks 25 movies with match percentages.',
    impact: 'Fully custom algorithm, no paid APIs',
    tech: ['Python', 'Streamlit', 'Pandas'],
    cat: 'AI',
    accent: '#7B4FFF',
    github: 'https://github.com/khanzadigithubid/DecodeLabs-AI-Recommendation-Logic',
    demo: 'https://decodelabs-ai-recommendation-logic.streamlit.app/',
    highlights: [
      'Genre Score + Tag keyword matching (0–100 pts)',
      'Colour-coded result badges (Green / Yellow / Red)',
      'Fully transparent, explainable algorithm',
    ],
  },
  {
    title: 'AI Data Classification',
    desc: 'ML classification app using Python + Scikit-learn. Trains models on uploaded datasets, compares algorithms, and visualises accuracy metrics in an interactive Streamlit UI.',
    impact: 'Multi-algorithm comparison in one click',
    tech: ['Python', 'Scikit-learn', 'Streamlit', 'Pandas'],
    cat: 'AI',
    accent: '#00ff88',
    github: 'https://github.com/khanzadigithubid/DecodeLabs-Data-Classification',
    demo: '',
    highlights: [
      'Train multiple classifiers on any CSV dataset',
      'Side-by-side accuracy comparison',
      'Visual confusion matrix & metrics',
    ],
  },

  /* ── Shopify ── */
  {
    title: 'Shopify Business Intelligence',
    desc: 'End-to-end Shopify automation with AI product recommendations, inventory intelligence, and analytics dashboards for e-commerce brands.',
    impact: '60% more efficient order ops',
    tech: ['Next.js', 'TypeScript', 'Python'],
    cat: 'Shopify',
    accent: '#00ff88',
    github: 'https://github.com/khanzadigithubid/shopify-business-intelligence-automation',
    demo: '',
    highlights: [
      'AI product recommendations engine',
      'Inventory intelligence & auto-alerts',
      'Analytics dashboard for store owners',
    ],
  },
];

const cats = ['All', 'Automation', 'Full Stack', 'AI', 'Shopify'];

const catAccent: Record<string, string> = {
  Automation: '#00D4FF',
  'Full Stack': '#FF2D78',
  AI: '#7B4FFF',
  Shopify: '#00ff88',
};

export default function Projects() {
  const [active, setActive] = useState('All');
  const filtered = active === 'All' ? projects : projects.filter(p => p.cat === active);

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">

        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-4">02 — Work</p>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
            Things I&apos;ve built<span className="gradient-text">.</span>
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: 'rgba(232,232,240,0.45)' }}>
            Real systems deployed for real businesses — n8n automations, full-stack apps, AI pipelines, and Shopify stores.
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {cats.map(c => (
            <button
              key={c}
              onClick={() => setActive(c)}
              className="flex-shrink-0 px-4 py-1.5 rounded-full text-sm font-semibold transition-all duration-200"
              style={
                active === c
                  ? { background: catAccent[c] ?? '#00D4FF', color: '#0A0A0F', boxShadow: `0 0 16px ${catAccent[c] ?? '#00D4FF'}44` }
                  : { background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)', color: 'rgba(232,232,240,0.5)' }
              }
            >
              {c}
              {c !== 'All' && (
                <span className="ml-1.5 text-[10px] opacity-60">
                  {projects.filter(p => p.cat === c).length}
                </span>
              )}
            </button>
          ))}
          <span className="ml-auto text-xs self-center" style={{ color: 'rgba(232,232,240,0.25)' }}>
            {filtered.length} project{filtered.length !== 1 ? 's' : ''}
          </span>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((p) => (
            <div
              key={p.title}
              className="glass glass-hover rounded-2xl overflow-hidden flex flex-col group relative"
            >
              {/* Accent top bar */}
              <div
                className="absolute top-0 left-0 right-0 h-0.5"
                style={{ background: `linear-gradient(to right, ${p.accent}, transparent)` }}
              />

              <div className="p-6 flex flex-col flex-1">

                {/* Icon + category */}
                <div className="flex items-center justify-between mb-5">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ background: `${p.accent}18`, border: `1px solid ${p.accent}30`, color: p.accent }}
                  >
                    <ProjectIcon name={p.title} />
                  </div>
                  <span
                    className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full"
                    style={{
                      background: `${catAccent[p.cat] ?? p.accent}12`,
                      color: catAccent[p.cat] ?? p.accent,
                      border: `1px solid ${catAccent[p.cat] ?? p.accent}30`,
                    }}
                  >
                    {p.cat}
                  </span>
                </div>

                <h2 className="text-base font-black text-white mb-2 leading-snug">{p.title}</h2>

                <p className="text-xs leading-relaxed mb-4" style={{ color: 'rgba(232,232,240,0.5)' }}>
                  {p.desc}
                </p>

                {/* Highlights */}
                <ul className="space-y-1.5 mb-5">
                  {p.highlights.map(h => (
                    <li key={h} className="flex items-start gap-2 text-xs" style={{ color: 'rgba(232,232,240,0.55)' }}>
                      <span className="w-2.5 h-px mt-2 flex-shrink-0" style={{ background: p.accent }} />
                      {h}
                    </li>
                  ))}
                </ul>

                {/* Impact */}
                <div
                  className="flex items-center gap-2 mb-4 text-xs font-semibold mt-auto"
                  style={{ color: p.accent }}
                >
                  <div className="w-4 h-px" style={{ background: p.accent }} />
                  {p.impact}
                </div>

                {/* Tech tags with icons */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {p.tech.map(t => (
                    <span
                      key={t}
                      className="inline-flex items-center gap-1 tag text-[10px]"
                    >
                      <TechIcon name={t} />
                      {t}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-2 pt-4 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
                  <Link
                    href={p.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold glass transition-all duration-200 hover:text-white"
                    style={{ color: 'rgba(232,232,240,0.5)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    <FaGithub className="w-3 h-3" /> GitHub
                  </Link>
                  {p.demo && (
                    <Link
                      href={p.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all duration-200"
                      style={{ background: `${p.accent}18`, border: `1px solid ${p.accent}35`, color: p.accent }}
                    >
                      <FaExternalLinkAlt className="w-2.5 h-2.5" /> Live Demo
                    </Link>
                  )}
                  {!p.demo && (p as {deployingSoon?: boolean}).deployingSoon && (
                    <span
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold"
                      style={{ background: 'rgba(255,184,0,0.08)', border: '1px solid rgba(255,184,0,0.2)', color: '#FFB800' }}
                    >
                      <span className="w-1.5 h-1.5 rounded-full bg-[#FFB800] animate-pulse" />
                      Deploying soon
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* GitHub CTA */}
        <div
          className="mt-12 rounded-2xl p-6 flex flex-col sm:flex-row items-center gap-4 justify-between"
          style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.07)' }}
        >
          <div>
            <p className="text-sm font-bold text-white mb-0.5">Want to see more?</p>
            <p className="text-xs" style={{ color: 'rgba(232,232,240,0.4)' }}>
              All source code is public — including workflow JSONs, READMEs, and architecture diagrams.
            </p>
          </div>
          <Link
            href="https://github.com/khanzadigithubid"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all duration-200 hover:scale-105"
            style={{ background: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.12)' }}
          >
            <FaGithub className="w-4 h-4" />
            View all repos
          </Link>
        </div>
      </div>
    </div>
  );
}
