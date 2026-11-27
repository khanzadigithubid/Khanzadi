"use client";

import Image from "next/image";
import { useState } from "react";
import { FaDownload, FaBriefcase, FaCalendarAlt, FaBuilding, FaChevronDown, FaCheckCircle } from 'react-icons/fa';
import Breadcrumbs from '../components/Breadcrumbs';
import { useLanguage } from '../../context/LanguageContext';

const About = () => {
  const { t } = useLanguage();
  const [showAllExp, setShowAllExp] = useState(false);

  const allExperiences = [
    { key: "exp1", points: 5 },
    { key: "exp2", points: 3 },
    { key: "exp3", points: 3 },
    { key: "exp4", points: 3 },
    { key: "exp5", points: 3 },
    { key: "exp6", points: 3 },
  ];
  const displayed = showAllExp ? allExperiences : allExperiences.slice(0, 3);

  return (
    <>
      <Breadcrumbs />
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20 space-y-20 sm:space-y-24">

        {/* ── Profile ── */}
        <div className="flex flex-col md:flex-row gap-10 md:gap-16 items-start" data-aos="fade-up" data-aos-duration="500">
          {/* Image */}
          <div className="flex-shrink-0 flex justify-center md:justify-start w-full md:w-auto">
            <div className="relative">
              <div className="absolute -inset-3 bg-violet-600/10 rounded-2xl blur-xl" />
              <Image
                src="/About.jpg"
                alt="Khanzadi Wazir Ali — AI Engineer & Full Stack Developer"
                width={220} height={220}
                className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-2xl object-cover border border-white/[0.08]"
                priority
                placeholder="blur"
                blurDataURL="data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFQABAQAAAAAAAAAAAAAAAAAAAAb/xAAhEAACAQMDBQAAAAAAAAAAAAABAgMABAUGIWEREiMxUf/aAAwDAQACEQMRAD8AltJagyeH0AthI5xdrLcNM91BF5pX2HaH9bcfaSXWGaRmknyJckliyjqTzSlT54b6bk+h0R//2Q=="
              />
            </div>
          </div>

          {/* Info */}
          <div className="flex-1 space-y-5">
            <div>
              <p className="text-xs font-mono text-violet-400 mb-2 tracking-widest uppercase">{t('about.profile')}</p>
              <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3 leading-tight">{t('about.title')}</h1>
              <p className="text-white/55 leading-relaxed text-base sm:text-lg">{t('about.intro')}</p>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2">
              {[
                { label: t('about.certified'), color: 'border-violet-500/30 text-violet-300 bg-violet-500/8' },
                { label: t('about.expert'),    color: 'border-amber-500/30 text-amber-300 bg-amber-500/8' },
                { label: 'ADC PART 2',         color: 'border-blue-500/30 text-blue-300 bg-blue-500/8' },
                { label: t('about.flowmingo'), color: 'border-teal-500/30 text-teal-300 bg-teal-500/8' },
              ].map(b => (
                <span key={b.label} className={`px-2.5 py-1 text-xs font-medium rounded-md border ${b.color}`}>{b.label}</span>
              ))}
            </div>

            {/* Skills tags */}
            <div className="flex flex-wrap gap-2">
              {[t('about.frontendDev'), 'Next.js', t('about.aiEng')].map(tag => (
                <span key={tag} className="px-2.5 py-1 text-xs text-white/40 border border-white/[0.07] rounded-md hover:border-white/15 hover:text-white/60 transition-all duration-200">{tag}</span>
              ))}
            </div>

            {/* Resume */}
            <div>
              <a
                href="/Khanzadi_Wazir_Ali_Resume.pdf"
                download="Khanzadi_Wazir_Ali_Resume.pdf"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-violet-900/30"
              >
                <FaDownload className="w-3.5 h-3.5" />
                {t('about.downloadResume')}
              </a>
            </div>
          </div>
        </div>

        {/* ── Expertise + Education ── */}
        <div className="grid sm:grid-cols-2 gap-5" data-aos="fade-up" data-aos-duration="500">
          {[
            { title: t('about.techExpertise'), body: t('about.techDesc'), accent: 'border-violet-500/20 hover:border-violet-500/40' },
            { title: t('about.education'),     body: t('about.educationDesc'), accent: 'border-indigo-500/20 hover:border-indigo-500/40' },
          ].map(card => (
            <div key={card.title} className={`p-6 rounded-xl border border-white/[0.07] ${card.accent} bg-white/[0.02] hover:bg-white/[0.03] transition-all duration-300`}>
              <h3 className="text-sm font-semibold text-white/80 mb-3">{card.title}</h3>
              <p className="text-sm text-white/45 leading-relaxed">{card.body}</p>
            </div>
          ))}
        </div>

        {/* ── Certifications ── */}
        <div data-aos="fade-up" data-aos-duration="500">
          <p className="text-xs font-mono text-violet-400 mb-4 tracking-widest uppercase">{t('about.certifications')}</p>
          <div className="flex flex-wrap gap-3">
            {[
              { label: t('about.cert1'), color: 'text-violet-300 border-violet-500/25 bg-violet-500/5' },
              { label: t('about.cert2'), color: 'text-teal-300 border-teal-500/25 bg-teal-500/5' },
              { label: t('about.certified'), color: 'text-indigo-300 border-indigo-500/25 bg-indigo-500/5' },
            ].map(c => (
              <div key={c.label} className={`flex items-center gap-2 px-3.5 py-2 rounded-lg border ${c.color} text-sm`}>
                <FaCheckCircle className="w-3.5 h-3.5 opacity-70 flex-shrink-0" />
                {c.label}
              </div>
            ))}
          </div>
        </div>

        {/* ── Experience ── */}
        <div data-aos="fade-up" data-aos-duration="500">
          <div className="mb-10">
            <p className="text-xs font-mono text-violet-400 mb-2 tracking-widest uppercase">{t('about.experience.title')}</p>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white">{t('about.experience.title')}</h2>
            <p className="text-white/40 text-sm mt-2">{t('about.experience.subtitle')}</p>
          </div>

          {/* Timeline */}
          <div className="relative space-y-0">
            <div className="absolute left-3 top-2 bottom-2 w-px bg-white/[0.06]" />
            {displayed.map((exp) => (
              <div key={exp.key} className="relative pl-10 pb-10 last:pb-0 group">
                {/* dot */}
                <div className="absolute left-[10px] top-1.5 w-2.5 h-2.5 rounded-full border-2 border-violet-500 bg-[#0a0a0a] group-hover:border-violet-400 transition-colors duration-200" />
                <div className="p-5 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-300">
                  <div className="flex flex-wrap items-start justify-between gap-2 mb-3">
                    <div>
                      <h3 className="text-sm font-semibold text-white">{t(`about.experience.${exp.key}.title`)}</h3>
                      <div className="flex items-center gap-1.5 mt-1 text-xs text-white/35">
                        <FaBuilding className="w-3 h-3" />
                        {t(`about.experience.${exp.key}.company`)}
                      </div>
                    </div>
                    <div className="flex items-center gap-1.5 text-xs text-white/30">
                      <FaCalendarAlt className="w-3 h-3" />
                      {t(`about.experience.${exp.key}.period`)}
                    </div>
                  </div>
                  <ul className="space-y-1.5">
                    {Array.from({ length: exp.points }, (_, i) => i + 1).map(i => (
                      <li key={i} className="flex items-start gap-2 text-xs text-white/40 leading-relaxed">
                        <span className="w-1 h-1 rounded-full bg-violet-500/50 mt-1.5 flex-shrink-0" />
                        {t(`about.experience.${exp.key}.p${i}`)}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* Show more/less */}
          <button
            onClick={() => setShowAllExp(!showAllExp)}
            className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.04] text-white/40 hover:text-white/70 text-xs font-medium transition-all duration-200"
          >
            {showAllExp ? 'Show less' : `Show ${allExperiences.length - 3} more experiences`}
            <FaChevronDown className={`w-3 h-3 transition-transform duration-200 ${showAllExp ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* ── Goals ── */}
        <div data-aos="fade-up" data-aos-duration="500">
          <p className="text-xs font-mono text-violet-400 mb-4 tracking-widest uppercase">{t('about.goals')}</p>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { title: t('about.shortTerm'), goals: [t('about.goal1'), t('about.goal2')], accent: 'border-violet-500/20' },
              { title: t('about.longTerm'),  goals: [t('about.goal3'), t('about.goal4')], accent: 'border-indigo-500/20' },
            ].map(section => (
              <div key={section.title} className={`p-5 rounded-xl border border-white/[0.06] ${section.accent} bg-white/[0.02]`}>
                <h4 className="text-xs font-semibold text-white/60 mb-3 uppercase tracking-wider">{section.title}</h4>
                <ul className="space-y-2">
                  {section.goals.map(g => (
                    <li key={g} className="flex items-start gap-2 text-sm text-white/45">
                      <span className="w-1 h-1 rounded-full bg-violet-400/60 mt-2 flex-shrink-0" />
                      {g}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

      </div>
    </>
  );
};

export default About;
