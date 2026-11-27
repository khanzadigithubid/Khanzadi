"use client";

import { FaGithub, FaLinkedin, FaArrowRight } from 'react-icons/fa';
import { SiNextdotjs, SiPython, SiTypescript, SiShopify, SiLangchain, SiN8N } from 'react-icons/si';
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from 'react';
import TestimonialsSection from '../components/TestimonialsSection';
import { useLanguage } from '../../context/LanguageContext';

export default function Home() {
  const { t } = useLanguage();

  const tools = [
    { icon: SiNextdotjs, label: 'Next.js' },
    { icon: SiPython,    label: 'Python' },
    { icon: SiTypescript,label: 'TypeScript' },
    { icon: SiShopify,   label: 'Shopify' },
    { icon: SiLangchain, label: 'LangChain' },
    { icon: SiN8N,       label: 'n8n' },
  ];

  const stats = [
    { value: '2+',   label: t('home.stats.experience') },
    { value: '3–4',  label: t('home.stats.shopify') },
    { value: '80%+', label: t('home.stats.automation') },
    { value: '40%',  label: t('home.stats.growth') },
  ];

  const targets = [
    { who: 'Businesses', what: 'automating operations with AI' },
    { who: 'E-commerce brands', what: 'scaling with Shopify & automation' },
    { who: 'Startups', what: 'building intelligent web apps' },
    { who: 'International clients', what: 'remote AI & full-stack projects' },
  ];

  return (
    <>
      {/* ── HERO ── */}
      <section className="max-w-4xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24 pb-20">
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-12 lg:gap-16">

          {/* Left */}
          <div className="flex-1 space-y-8" data-aos="fade-up" data-aos-duration="600">
            {/* Status */}
            <div className="inline-flex items-center gap-2 text-xs text-white/35 font-mono">
              <span className="relative flex h-1.5 w-1.5">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              </span>
              {t('home.available')}
            </div>

            {/* Headline */}
            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.05] tracking-tight mb-4">
                {t('home.greeting')}
              </h1>
              <p className="text-lg sm:text-xl text-white/35 font-light leading-relaxed">
                {t('home.title')}
              </p>
            </div>

            {/* Description */}
            <p className="text-base text-white/50 leading-relaxed max-w-lg border-l-2 border-violet-600/40 pl-4">
              {t('home.description')}
            </p>

            {/* Tools */}
            <div className="flex flex-wrap gap-2">
              {tools.map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/[0.07] bg-white/[0.02] text-xs text-white/35 hover:text-white/60 hover:border-white/15 transition-all duration-200 font-mono">
                  <Icon className="w-3 h-3" />
                  {label}
                </span>
              ))}
            </div>

            {/* Target clients */}
            <div className="space-y-2">
              {targets.map(({ who, what }) => (
                <div key={who} className="flex items-baseline gap-2 text-sm">
                  <span className="text-white/70 font-semibold">{who}</span>
                  <span className="text-white/30">—</span>
                  <span className="text-white/35">{what}</span>
                </div>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton>
                <Link href="/Contact"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200"
                >
                  {t('home.cta')}
                  <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </MagneticButton>
              <Link href="/Projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/[0.1] text-white/50 hover:text-white/80 hover:border-white/20 text-sm font-medium transition-all duration-200"
              >
                View Work
              </Link>
              <div className="flex items-center gap-1.5">
                <a href="https://github.com/khanzadigithubid/" target="_blank" rel="noopener noreferrer" aria-label="GitHub"
                  className="w-8 h-8 flex items-center justify-center rounded-md border border-white/[0.07] text-white/30 hover:text-white/70 hover:border-white/15 transition-all duration-200"
                ><FaGithub className="w-3.5 h-3.5" /></a>
                <a href="https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"
                  className="w-8 h-8 flex items-center justify-center rounded-md border border-white/[0.07] text-white/30 hover:text-blue-400 hover:border-blue-500/30 transition-all duration-200"
                ><FaLinkedin className="w-3.5 h-3.5" /></a>
              </div>
            </div>
          </div>

          {/* Right — Photo */}
          <div className="flex justify-center lg:justify-end lg:flex-shrink-0" data-aos="fade-left" data-aos-duration="600" data-aos-delay="150">
            <div className="relative">
              <div className="absolute -inset-6 bg-violet-600/10 rounded-3xl blur-2xl" />
              <div className="relative animate-float">
                <Image
                  src="/About.jpg"
                  alt="Khanzadi Wazir Ali — AI Engineer & Full Stack Developer"
                  width={260} height={260}
                  className="w-48 h-48 sm:w-60 sm:h-60 rounded-2xl object-cover border border-white/[0.07]"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/[0.07] bg-[#080808]/90 backdrop-blur-sm text-xs text-white/40 font-mono whitespace-nowrap">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                GIAIC Certified
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="border-y border-white/[0.05]">
        <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((s, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight font-mono">{s.value}</div>
                <div className="text-xs text-white/30 mt-1 leading-tight">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </>
  );
}

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [off, setOff] = useState({ x: 0, y: 0 });
  const move = (e: React.MouseEvent) => {
    const r = ref.current!.getBoundingClientRect();
    setOff({ x: (e.clientX - (r.left + r.width / 2)) * 0.12, y: (e.clientY - (r.top + r.height / 2)) * 0.12 });
  };
  return (
    <div ref={ref} onMouseMove={move} onMouseLeave={() => setOff({ x: 0, y: 0 })}
      style={{ transform: `translate(${off.x}px,${off.y}px)` }}
      className="transition-transform duration-150 ease-out"
    >{children}</div>
  );
}
