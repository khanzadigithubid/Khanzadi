"use client";

import { useState } from 'react';

const categories = [
  {
    id: 'ai',
    label: 'AI & Automation',
    accent: '#00D4FF',
    skills: [
      { name: 'Python',             level: 'Advanced',     pct: 85 },
      { name: 'LangChain',          level: 'Advanced',     pct: 82 },
      { name: 'OpenAI API',         level: 'Advanced',     pct: 88 },
      { name: 'RAG Pipelines',      level: 'Advanced',     pct: 80 },
      { name: 'AI Agents',          level: 'Advanced',     pct: 80 },
      { name: 'n8n',                level: 'Advanced',     pct: 83 },
      { name: 'OpenRouter',         level: 'Advanced',     pct: 78 },
      { name: 'AI Chatbots',        level: 'Advanced',     pct: 85 },
      { name: 'Prompt Engineering', level: 'Intermediate', pct: 75 },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    accent: '#FF2D78',
    skills: [
      { name: 'Next.js',         level: 'Advanced', pct: 88 },
      { name: 'React.js',        level: 'Advanced', pct: 85 },
      { name: 'TypeScript',      level: 'Advanced', pct: 83 },
      { name: 'Tailwind CSS',    level: 'Expert',   pct: 93 },
      { name: 'JavaScript',      level: 'Advanced', pct: 85 },
      { name: 'HTML5 / CSS3',    level: 'Expert',   pct: 95 },
      { name: 'Framer Motion',   level: 'Intermediate', pct: 70 },
      { name: 'Redux',           level: 'Intermediate', pct: 68 },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & DB',
    accent: '#7B4FFF',
    skills: [
      { name: 'Node.js',     level: 'Advanced',     pct: 82 },
      { name: 'FastAPI',     level: 'Intermediate', pct: 72 },
      { name: 'Express.js',  level: 'Intermediate', pct: 70 },
      { name: 'PostgreSQL',  level: 'Intermediate', pct: 68 },
      { name: 'MongoDB',     level: 'Intermediate', pct: 68 },
      { name: 'Prisma',      level: 'Intermediate', pct: 65 },
      { name: 'REST APIs',   level: 'Advanced',     pct: 85 },
    ],
  },
  {
    id: 'ecom',
    label: 'E-Commerce',
    accent: '#00ff88',
    skills: [
      { name: 'Shopify',         level: 'Expert',   pct: 90 },
      { name: 'Shopify API',     level: 'Advanced', pct: 85 },
      { name: 'Shopify Themes',  level: 'Advanced', pct: 82 },
      { name: 'Make.com',        level: 'Intermediate', pct: 72 },
      { name: 'Zapier',          level: 'Advanced', pct: 75 },
    ],
  },
  {
    id: 'tools',
    label: 'Tools & Design',
    accent: '#FFB800',
    skills: [
      { name: 'Git / GitHub',   level: 'Advanced',     pct: 85 },
      { name: 'Figma',          level: 'Intermediate', pct: 68 },
      { name: 'Canva',          level: 'Expert',       pct: 90 },
      { name: 'Meta Ads',       level: 'Advanced',     pct: 75 },
      { name: 'Google Ads',     level: 'Intermediate', pct: 68 },
      { name: 'SEO',            level: 'Intermediate', pct: 70 },
    ],
  },
];

const levelBadge: Record<string, { label: string; color: string; bg: string }> = {
  Expert:       { label: 'Expert',       color: '#00ff88', bg: 'rgba(0,255,136,0.1)'  },
  Advanced:     { label: 'Advanced',     color: '#00D4FF', bg: 'rgba(0,212,255,0.1)'  },
  Intermediate: { label: 'Intermediate', color: '#FFB800', bg: 'rgba(255,184,0,0.1)'  },
};

export default function Skills() {
  const [active, setActive] = useState('ai');
  const cat = categories.find(c => c.id === active) ?? categories[0];

  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">

        {/* Header */}
        <div className="mb-14">
          <p className="section-label mb-4">Tech Stack</p>
          <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
            What I build with<span className="gradient-text">.</span>
          </h1>
          <p className="text-sm max-w-xl leading-relaxed" style={{ color: 'rgba(232,232,240,0.45)' }}>
            Tools and technologies I use in production — from AI pipelines to Shopify storefronts.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[220px_1fr] gap-8">

          {/* Sidebar tabs — horizontal scroll on mobile, vertical on desktop */}
          <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 -mx-6 px-6 lg:mx-0 lg:px-0">
            {categories.map(c => (
              <button
                key={c.id}
                onClick={() => setActive(c.id)}
                className="flex-shrink-0 flex items-center gap-3 px-4 py-2.5 lg:py-3 rounded-xl text-sm font-semibold transition-all duration-200 text-left whitespace-nowrap"
                style={
                  active === c.id
                    ? {
                        background: `${c.accent}12`,
                        border: `1px solid ${c.accent}30`,
                        color: c.accent,
                      }
                    : {
                        background: 'rgba(255,255,255,0.03)',
                        border: '1px solid rgba(255,255,255,0.06)',
                        color: 'rgba(232,232,240,0.45)',
                      }
                }
              >
                <span
                  className="w-2 h-2 rounded-full flex-shrink-0"
                  style={{ background: active === c.id ? c.accent : 'rgba(255,255,255,0.15)' }}
                />
                {c.label}
              </button>
            ))}
          </div>

          {/* Skills panel */}
          <div
            className="rounded-2xl p-6 md:p-8"
            style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
          >
            <h2 className="text-lg font-black mb-6" style={{ color: cat.accent }}>
              {cat.label}
            </h2>
            <div className="space-y-4">
              {cat.skills.map(skill => (
                <div key={skill.name}>
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-sm font-medium text-white/80">{skill.name}</span>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{
                        color: levelBadge[skill.level].color,
                        background: levelBadge[skill.level].bg,
                      }}
                    >
                      {levelBadge[skill.level].label}
                    </span>
                  </div>
                  {/* Progress bar */}
                  <div className="h-1.5 rounded-full overflow-hidden"
                    style={{ background: 'rgba(255,255,255,0.06)' }}>
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${skill.pct}%`,
                        background: `linear-gradient(to right, ${cat.accent}, ${cat.accent}99)`,
                        boxShadow: `0 0 8px ${cat.accent}44`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* All as tags too */}
            <div className="mt-8 pt-6 border-t" style={{ borderColor: 'rgba(255,255,255,0.05)' }}>
              <p className="text-xs uppercase tracking-widest mb-3" style={{ color: 'rgba(232,232,240,0.25)' }}>
                Quick view
              </p>
              <div className="flex flex-wrap gap-2">
                {cat.skills.map(s => (
                  <span key={s.name} className="tag"
                    style={
                      s.level === 'Expert'
                        ? { borderColor: `${cat.accent}40`, color: cat.accent, background: `${cat.accent}10` }
                        : {}
                    }>
                    {s.name}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
