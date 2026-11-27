"use client";

import { FaGithub, FaLinkedin, FaArrowRight, FaBriefcase, FaChartLine, FaShopify, FaRobot } from 'react-icons/fa';
import { SiNextdotjs, SiPython, SiTypescript } from 'react-icons/si';
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from 'react';
import TestimonialsSection from '../components/TestimonialsSection';
import { useLanguage } from '../../context/LanguageContext';

const Home = () => {
  const { t } = useLanguage();

  return (
    <>
      {/* ── Hero ── */}
      <section className="min-h-[92svh] flex flex-col justify-center max-w-5xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-12 md:gap-16">

          {/* Text */}
          <div className="flex-1 space-y-7" data-aos="fade-up" data-aos-duration="600">

            {/* Status */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] text-xs text-white/50">
              <span className="relative flex h-2 w-2">
                <span className="pulse-dot absolute inline-flex h-full w-full rounded-full bg-emerald-400" />
              </span>
              {t('home.available')}
            </div>

            {/* Name + Title */}
            <div className="space-y-3">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-serif font-bold text-white leading-[1.05] tracking-tight">
                {t('home.greeting')}
              </h1>
              <p className="text-lg sm:text-xl text-white/40 font-light leading-relaxed max-w-xl">
                {t('home.title')}
              </p>
            </div>

            {/* Description */}
            <p className="text-base sm:text-lg text-white/55 leading-relaxed max-w-lg">
              {t('home.description')}
            </p>

            {/* Tech stack row */}
            <div className="flex flex-wrap items-center gap-2.5">
              {[
                { icon: SiNextdotjs, label: 'Next.js' },
                { icon: SiPython,    label: 'Python' },
                { icon: SiTypescript,label: 'TypeScript' },
                { icon: FaShopify,   label: 'Shopify' },
                { icon: FaRobot,     label: 'AI/LLMs' },
              ].map(({ icon: Icon, label }) => (
                <span key={label} className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-white/[0.07] bg-white/[0.03] text-xs text-white/40 hover:text-white/70 hover:border-white/15 transition-all duration-200">
                  <Icon className="w-3 h-3" />
                  {label}
                </span>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <MagneticButton>
                <Link
                  href="/Contact"
                  className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-violet-900/40"
                >
                  {t('home.cta')}
                  <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
                </Link>
              </MagneticButton>

              <Link
                href="/Projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg border border-white/[0.1] bg-white/[0.03] hover:bg-white/[0.06] hover:border-white/20 text-white/70 hover:text-white text-sm font-medium transition-all duration-200"
              >
                View Projects
              </Link>

              <div className="flex items-center gap-2 ml-1">
                <a
                  href="https://github.com/khanzadigithubid/"
                  target="_blank" rel="noopener noreferrer"
                  aria-label="GitHub"
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/20 text-white/50 hover:text-white/90 transition-all duration-200"
                >
                  <FaGithub className="w-4 h-4" />
                </a>
                <a
                  href="https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/"
                  target="_blank" rel="noopener noreferrer"
                  aria-label="LinkedIn"
                  className="w-9 h-9 flex items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/20 text-white/50 hover:text-blue-400 transition-all duration-200"
                >
                  <FaLinkedin className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Profile image */}
          <div className="flex justify-center md:justify-end flex-shrink-0" data-aos="fade-left" data-aos-duration="600" data-aos-delay="100">
            <div className="relative">
              {/* Glow */}
              <div className="absolute -inset-4 bg-violet-600/15 rounded-full blur-2xl" />
              <div className="relative animate-float">
                <Image
                  src="/About.jpg"
                  alt="Khanzadi Wazir Ali — AI Engineer & Full Stack Developer"
                  width={280}
                  height={280}
                  className="w-52 h-52 sm:w-64 sm:h-64 md:w-72 md:h-72 rounded-2xl object-cover border border-white/[0.08]"
                  priority
                  placeholder="blur"
                  blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
                />
              </div>
              {/* Badge */}
              <div className="absolute -bottom-3 -left-3 flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/[0.08] bg-[#0a0a0a]/90 backdrop-blur-sm text-xs text-white/60">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-emerald-400" />
                {t('home.certified')}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Stats ── */}
      <section className="border-y border-white/[0.06]" data-aos="fade-up" data-aos-duration="500">
        <div className="max-w-5xl mx-auto px-5 sm:px-8 py-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-0 md:divide-x md:divide-white/[0.06]">
            {[
              { icon: FaBriefcase, value: '2+',   label: t('home.stats.experience') },
              { icon: FaShopify,   value: '3–4',  label: t('home.stats.shopify') },
              { icon: FaRobot,     value: '80%+', label: t('home.stats.automation') },
              { icon: FaChartLine, value: '40%',  label: t('home.stats.growth') },
            ].map((s, i) => (
              <div key={i} className="flex flex-col items-center md:items-start gap-1 md:px-10 first:md:pl-0 last:md:pr-0">
                <s.icon className="w-4 h-4 text-white/25 mb-1" aria-hidden="true" />
                <div className="text-2xl sm:text-3xl font-bold text-white tracking-tight">{s.value}</div>
                <div className="text-xs text-white/35 leading-tight text-center md:text-left">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </>
  );
};

function MagneticButton({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    setOffset({ x: (e.clientX - (r.left + r.width / 2)) * 0.15, y: (e.clientY - (r.top + r.height / 2)) * 0.15 });
  };
  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={() => setOffset({ x: 0, y: 0 })}
      style={{ transform: `translate(${offset.x}px, ${offset.y}px)` }}
      className="transition-transform duration-150 ease-out"
    >{children}</div>
  );
}

export default Home;
