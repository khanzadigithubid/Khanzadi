"use client";

import Image from "next/image";
import Link from "next/link";
import { FaGithub, FaLinkedin, FaArrowRight, FaRobot, FaDownload } from 'react-icons/fa';
import {
  SiLangchain, SiShopify, SiN8N, SiFastapi,
  SiNextdotjs, SiReact, SiTypescript, SiPython,
  SiPostgresql, SiNodedotjs,
} from 'react-icons/si';

const tools = [
  { label: 'Next.js',    Icon: SiNextdotjs  },
  { label: 'React',      Icon: SiReact      },
  { label: 'TypeScript', Icon: SiTypescript },
  { label: 'Python',     Icon: SiPython     },
  { label: 'FastAPI',    Icon: SiFastapi    },
  { label: 'LangChain',  Icon: SiLangchain  },
  { label: 'n8n',        Icon: SiN8N        },
  { label: 'OpenAI',     Icon: FaRobot      },
  { label: 'Shopify',    Icon: SiShopify    },
  { label: 'PostgreSQL', Icon: SiPostgresql },
  { label: 'Node.js',    Icon: SiNodedotjs  },
];

const stats = [
  { value: '2+',   sub: 'Years building'          },
  { value: '10+',  sub: 'Projects shipped'         },
  { value: '6+',   sub: 'Companies worked with'    },
  { value: '80%+', sub: 'Manual ops automated'     },
];

const marqueeTags = [
  'AI Engineering','Full Stack Dev','Next.js','TypeScript','Python',
  'Shopify','LangChain','n8n','FastAPI','RAG','AI Agents',
  'Web Automation','PostgreSQL','OpenAI','GIAIC Certified',
];

export default function Home() {
  return (
    <>
      {/* ══ HERO ══ */}
      <section className="relative min-h-screen flex items-center overflow-hidden noise" style={{ background: '#0A0A0F' }}>

        {/* Background orbs */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          <div className="orb-a absolute w-[600px] h-[600px] rounded-full -top-32 -right-32 opacity-[0.07]"
            style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)' }} />
          <div className="orb-b absolute w-[500px] h-[500px] rounded-full bottom-0 -left-24 opacity-[0.06]"
            style={{ background: 'radial-gradient(circle, #FF2D78 0%, transparent 70%)' }} />
          <div className="orb-c absolute w-[300px] h-[300px] rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-[0.04]"
            style={{ background: 'radial-gradient(circle, #7B4FFF 0%, transparent 70%)' }} />
          <div className="absolute inset-0 opacity-[0.025]" style={{
            backgroundImage: `linear-gradient(to right, rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.5) 1px, transparent 1px)`,
            backgroundSize: '80px 80px',
          }} />
        </div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-10 pt-24 pb-16 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            {/* Left — text */}
            <div>
              {/* Status badge */}
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full mb-8 fade-up"
                style={{ background: 'rgba(0,255,136,0.07)', border: '1px solid rgba(0,255,136,0.15)' }}>
                <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[#00ff88] flex-shrink-0" />
                <span className="text-xs font-medium text-[#00ff88] tracking-wide">
                  Open to work · Karachi, Pakistan
                </span>
              </div>

              {/* Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black leading-[1.05] tracking-tight mb-6 fade-up delay-100">
                <span className="text-white">I build</span>{' '}
                <span className="gradient-text">AI systems</span>
                <br />
                <span className="text-white">&amp; full-stack</span>
                <br />
                <span className="text-white">apps that </span>
                <span className="gradient-text">ship.</span>
              </h1>

              {/* Subline */}
              <p className="text-base sm:text-lg leading-relaxed mb-8 max-w-lg fade-up delay-200"
                style={{ color: 'rgba(232,232,240,0.5)' }}>
                GIAIC-certified AI Engineer &amp; Full Stack Developer. I replace manual operations with
                autonomous systems — LangChain RAG pipelines, Shopify storefronts, n8n workflows.
              </p>

              {/* CTAs */}
              <div className="flex flex-wrap items-center gap-3 mb-10 fade-up delay-300">
                <Link href="/Projects" className="btn-primary">
                  View my work <FaArrowRight className="w-3 h-3" />
                </Link>
                <Link href="/Contact" className="btn-outline">
                  Get in touch
                </Link>
                {/* Resume Download */}
                <a
                  href="/Khanzadi_Wazir_Ali_Resume.pdf"
                  download="Khanzadi_Wazir_Ali_Resume.pdf"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
                  style={{
                    background: 'rgba(255,255,255,0.06)',
                    border: '1px solid rgba(255,255,255,0.12)',
                    color: 'rgba(232,232,240,0.8)',
                  }}
                >
                  <FaDownload className="w-3 h-3" /> Resume
                </a>
                <div className="flex gap-2">
                  <a href="https://github.com/khanzadigithubid/" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                    className="w-9 h-9 flex items-center justify-center rounded-lg glass glass-hover text-white/40 hover:text-white transition-colors">
                    <FaGithub className="w-4 h-4" />
                  </a>
                  <a href="https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                    className="w-9 h-9 flex items-center justify-center rounded-lg glass glass-hover text-white/40 hover:text-[#0077B5] transition-colors">
                    <FaLinkedin className="w-4 h-4" />
                  </a>
                </div>
              </div>

              {/* Tools — with real icons */}
              <div className="fade-up delay-400">
                <p className="text-xs uppercase tracking-widest mb-3" style={{ color: 'rgba(232,232,240,0.25)' }}>Stack</p>
                <div className="flex flex-wrap gap-2">
                  {tools.map(({ label, Icon }) => (
                    <span key={label} className="inline-flex items-center gap-1.5 tag">
                      <Icon className="w-3 h-3 flex-shrink-0" />
                      {label}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Right — photo */}
            <div className="relative flex justify-center lg:justify-end fade-up delay-200 mt-8 lg:mt-0">
              <div className="absolute inset-0 rounded-2xl opacity-20 blur-3xl"
                style={{ background: 'linear-gradient(135deg,#00D4FF,#FF2D78)' }} />

              {/* Floating chips — hidden on small mobile, visible sm+ */}
              <div className="float-1 absolute -top-4 left-0 sm:-left-4 z-20 hidden sm:block">
                <span className="glass inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full text-[#00D4FF] border border-[#00D4FF22]">
                  <SiLangchain className="w-3 h-3" /> LangChain
                </span>
              </div>
              <div className="float-2 absolute top-1/4 -right-2 sm:-right-6 z-20 hidden sm:block">
                <span className="glass inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full text-[#FF2D78] border border-[#FF2D7822]">
                  <SiShopify className="w-3 h-3" /> Shopify
                </span>
              </div>
              <div className="float-3 absolute bottom-1/4 left-0 sm:-left-6 z-20 hidden sm:block">
                <span className="glass inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full text-[#7B4FFF] border border-[#7B4FFF22]">
                  <SiN8N className="w-3 h-3" /> n8n
                </span>
              </div>
              <div className="float-1 absolute -bottom-4 right-4 sm:right-8 z-20 hidden sm:block">
                <span className="glass inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full text-[#00ff88] border border-[#00ff8822]">
                  <SiFastapi className="w-3 h-3" /> FastAPI
                </span>
              </div>

              {/* Photo */}
              <div className="relative w-[280px] sm:w-[340px] lg:w-[400px] aspect-[3/4] rounded-2xl overflow-hidden"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <Image
                  src="/About.jpg"
                  alt="Khanzadi Wazir Ali — AI Engineer & Full Stack Developer"
                  fill priority
                  className="object-cover object-top"
                  sizes="(max-width:768px) 280px, (max-width:1024px) 340px, 400px"
                />
                <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, #0A0A0F 0%, transparent 100%)' }} />
                <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 px-3 py-2 rounded-xl"
                  style={{ background: 'rgba(10,10,15,0.85)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
                  <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[#00ff88] flex-shrink-0" />
                  <span className="text-[11px] font-semibold text-white/70">GIAIC Certified · Available for work</span>
                </div>
              </div>
            </div>
          </div>

          {/* Stats strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-16 p-6 rounded-2xl fade-up delay-500"
            style={{ background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)' }}>
            {stats.map((s) => (
              <div key={s.value} className="text-center">
                <div className="text-2xl sm:text-3xl font-black gradient-text-cyan mb-1">{s.value}</div>
                <div className="text-xs" style={{ color: 'rgba(232,232,240,0.35)' }}>{s.sub}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ══ MARQUEE ══ */}
      <div className="border-y py-3 overflow-hidden" style={{
        background: '#0E0E16',
        borderColor: 'rgba(255,255,255,0.05)',
        maskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 8%, black 92%, transparent 100%)',
      }}>
        <div className="inline-flex whitespace-nowrap animate-marquee">
          {[...marqueeTags, ...marqueeTags].map((tag, i) => (
            <span key={i} className="text-[11px] tracking-[0.18em] uppercase font-medium mx-6"
              style={{ color: i % 4 === 0 ? '#00D4FF' : i % 4 === 2 ? '#FF2D78' : 'rgba(232,232,240,0.3)' }}>
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* ══ ABOUT STRIP ══ */}
      <section className="py-20 md:py-28" style={{ background: '#0A0A0F' }}>
        <div className="max-w-6xl mx-auto px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_480px] gap-10 items-start">

            <div>
              <p className="section-label mb-4">About</p>
              <h2 className="text-3xl md:text-4xl font-black text-white leading-tight mb-6">
                Building at the intersection of<br />
                <span className="gradient-text">AI and product.</span>
              </h2>
              <p className="text-base leading-relaxed mb-6" style={{ color: 'rgba(232,232,240,0.55)' }}>
                GIAIC-certified AI Engineer and Full Stack Developer with 2+ years of production experience.
                I build end-to-end systems — intelligent AI agents, RAG pipelines, Shopify stores, and n8n automation workflows.
              </p>
              <p className="text-base leading-relaxed mb-8" style={{ color: 'rgba(232,232,240,0.55)' }}>
                I study at GIAIC while delivering for real clients.{' '}
                <span className="text-white font-semibold">
                  That means I think about outcomes first: what does this cost you, and what does fixing it save?
                </span>
              </p>
              <div className="flex flex-wrap gap-2">
                {['GIAIC Certified', 'Claude Academy', 'Flowmingo Partner', 'ADC Part 2', 'Open to Remote'].map(b => (
                  <span key={b} className="tag">{b}</span>
                ))}
              </div>
            </div>

            {/* Right — service highlights */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: 'AI Agents & RAG',   sub: 'LangChain · OpenAI',    accent: '#00D4FF', Icon: SiLangchain  },
                { label: 'Shopify Dev',        sub: '3–4 stores delivered',  accent: '#00ff88', Icon: SiShopify    },
                { label: 'n8n Automation',     sub: 'End-to-end workflows',  accent: '#7B4FFF', Icon: SiN8N        },
                { label: 'Full Stack Apps',    sub: 'Next.js · FastAPI',     accent: '#FF2D78', Icon: SiNextdotjs  },
              ].map(c => (
                <div key={c.label} className="glass glass-hover rounded-2xl p-5 flex flex-col gap-2">
                  <c.Icon className="w-5 h-5" style={{ color: c.accent }} />
                  <span className="text-sm font-bold text-white leading-tight">{c.label}</span>
                  <span className="text-xs" style={{ color: 'rgba(232,232,240,0.4)' }}>{c.sub}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Who I work with */}
          <div className="mt-12 pt-10" style={{ borderTop: '1px solid rgba(255,255,255,0.05)' }}>
            <p className="text-xs uppercase tracking-widest mb-6" style={{ color: 'rgba(232,232,240,0.25)' }}>
              Who I work with
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {[
                { who: 'Business owners',   what: 'AI ops replacement'    },
                { who: 'E-commerce brands', what: 'Shopify + automation'  },
                { who: 'Startups',          what: 'Intelligent web apps'  },
                { who: 'Global clients',    what: 'Remote · Any timezone' },
              ].map(({ who, what }) => (
                <div key={who} className="glass glass-hover rounded-xl p-4 flex flex-col gap-1.5">
                  <div className="w-6 h-px" style={{ background: 'linear-gradient(to right, #00D4FF, #FF2D78)' }} />
                  <p className="text-sm font-semibold text-white/80">{who}</p>
                  <p className="text-xs" style={{ color: 'rgba(232,232,240,0.4)' }}>{what}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
