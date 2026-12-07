"use client";

import Image from "next/image";
import { FaDownload, FaBriefcase, FaGraduationCap, FaMapMarkerAlt, FaCalendarAlt } from 'react-icons/fa';
import { SiShopify } from 'react-icons/si';

/* ── Experience data from CV ── */
const experience = [
  {
    period: 'Nov 2026',
    duration: '1 month',
    location: 'Remote',
    role: 'Python Programming Intern',
    company: 'Oasis Infobyte',
    type: 'Internship',
    accent: '#00D4FF',
    points: [
      'Selected for a 1-month Python Programming Internship.',
      'Strengthened Python fundamentals through hands-on tasks.',
      'Applied theoretical knowledge to practical programming challenges.',
      'Improved problem-solving and logical thinking skills.',
    ],
  },
  {
    period: 'Oct 2026 — Nov 2026',
    duration: '2 months',
    location: 'Remote',
    role: 'Artificial Intelligence Intern',
    company: 'Decodelabs',
    type: 'Internship',
    accent: '#7B4FFF',
    points: [
      'Explored AI technologies and real-world applications.',
      'Developed AI-powered solutions and automation workflows.',
      'Worked on practical AI projects and intelligent systems.',
      'Built skills in AI tools and problem-solving.',
    ],
  },
  {
    period: 'Aug 2026 — Sep 2026',
    duration: '2 months',
    location: 'Karachi, Pakistan',
    role: 'Frontend Developer Intern',
    company: 'SoftiqTech',
    type: 'Internship',
    accent: '#FF2D78',
    points: [
      'Contributed to the Softiq CRM System frontend.',
      'Built responsive web application interfaces.',
      'Practiced debugging, UI improvements, and component-based development.',
      'Gained experience on a real-world software project.',
    ],
  },
  {
    period: 'Oct 2025 — Jul 2026',
    duration: '10 months',
    location: 'United States (Remote)',
    role: 'Social Media Marketing Manager',
    company: 'Devvys',
    type: 'Part-time',
    accent: '#FFB800',
    points: [
      'Created engaging social media posts aligned with brand goals.',
      'Wrote creative captions and managed content planning.',
      'Contributed to brand promotion through creative digital marketing.',
    ],
  },
  {
    period: 'Jan 2024 — Oct 2026',
    duration: '2 yrs 10 months',
    location: 'Sindh, Pakistan',
    role: 'Freelance Shopify & E-Commerce Developer',
    company: 'Self-Employed',
    type: 'Freelance',
    accent: '#00ff88',
    points: [
      'Designed and developed 3–4 Shopify stores for international clients.',
      'Implemented conversion-focused strategies — upsells, cross-sells, optimised checkout.',
      'Integrated third-party apps, payment gateways, and automation tools.',
      'Customised Shopify themes and assisted with SEO & digital marketing.',
    ],
  },
  {
    period: 'Dec 2024 — May 2026',
    duration: '1 yr 6 months',
    location: 'Pakistan',
    role: 'Social Media Marketing & E-commerce Assistant',
    company: 'EyefinityZone',
    type: 'Part-time',
    accent: '#FF2D78',
    points: [
      'Managed Facebook and Instagram social media pages.',
      'Created promotional creatives, product highlights, and stories using Canva.',
      'Assisted with online store management and product presentation.',
      'Responded to customer inquiries and managed content calendar.',
    ],
  },
];

/* ── Education data from CV ── */
const education = [
  {
    period: 'Nov 2024 — Nov 2025',
    school: 'Governor Sindh Initiative (GIAIC)',
    degree: 'Cloud Applied Generative AI Engineering',
    detail: 'Generative AI & Human Robotics',
    accent: '#00D4FF',
  },
  {
    period: '2023 — 2024',
    school: 'Government Degree College For Women',
    degree: 'Associate Degree of Commerce — ADC Part 2',
    detail: 'Accounting & Business Management',
    accent: '#7B4FFF',
  },
  {
    period: '2022 — 2023',
    school: 'Khadija Girls College',
    degree: 'Icom',
    detail: 'Business Administration & Management',
    accent: '#FFB800',
  },
];

/* ── Certifications ── */
const certs = [
  { label: 'GIAIC — Cloud Applied GenAI Engineering', color: '#00D4FF' },
  { label: 'Claude Academy: AI Fluency for Builders', color: '#7B4FFF' },
  { label: 'Flowmingo Certified Partner', color: '#00ff88' },
  { label: 'ADC Part 2 — Associate Degree of Commerce', color: '#FFB800' },
];

const typeColor: Record<string, string> = {
  Internship: '#00D4FF',
  Freelance:  '#00ff88',
  'Part-time':'#FFB800',
};

export default function About() {
  return (
    <div style={{ background: '#0A0A0F', minHeight: '100vh' }} className="noise">
      <div className="max-w-6xl mx-auto px-6 lg:px-10 pt-28 pb-24">

        {/* ── 01 / Profile ── */}
        <section className="mb-20">
          <p className="section-label mb-6">01 — Profile</p>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_300px] gap-8 items-start">

            {/* Text */}
            <div className="order-2 lg:order-1">
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-3">
                Khanzadi Wazir Ali<span className="gradient-text">.</span>
              </h1>
              <p className="text-base font-semibold mb-1" style={{ color: '#00D4FF' }}>
                Full Stack Developer · AI Automation Engineer · Shopify Expert
              </p>
              <p className="flex items-center gap-1.5 text-sm mb-6" style={{ color: 'rgba(232,232,240,0.4)' }}>
                <FaMapMarkerAlt className="w-3 h-3" /> Karachi Division, Sindh, Pakistan
              </p>

              <p className="text-sm leading-relaxed mb-4" style={{ color: 'rgba(232,232,240,0.6)' }}>
                AI Engineer and Full Stack Developer focused on building intelligent web applications,
                AI-powered systems, automation workflows, and scalable e-commerce solutions.
              </p>
              <p className="text-sm leading-relaxed mb-6" style={{ color: 'rgba(232,232,240,0.6)' }}>
                Technical stack includes Next.js, React, TypeScript, Python, FastAPI, PostgreSQL,
                Prisma, REST APIs, LLM APIs, OpenRouter, and n8n. Also specialise in Shopify —
                store setup, theme customisation, third-party integrations, SEO, and business automation.
              </p>

              {/* Certs */}
              <div className="flex flex-wrap gap-2 mb-8">
                {certs.map(c => (
                  <span key={c.label}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold"
                    style={{ background: `${c.color}12`, border: `1px solid ${c.color}30`, color: c.color }}>
                    <span className="w-1 h-1 rounded-full inline-block" style={{ background: c.color }} />
                    {c.label}
                  </span>
                ))}
              </div>

              {/* Quick stats */}
              <div className="grid grid-cols-3 gap-3 mb-6">
                {[
                  { v: '2+',  l: 'Years exp.' },
                  { v: '10+', l: 'Projects'   },
                  { v: '6+',  l: 'Companies'  },
                ].map(s => (
                  <div key={s.l} className="glass rounded-xl p-4 text-center">
                    <div className="text-2xl font-black gradient-text-cyan mb-1">{s.v}</div>
                    <div className="text-xs" style={{ color: 'rgba(232,232,240,0.35)' }}>{s.l}</div>
                  </div>
                ))}
              </div>

              {/* Resume download */}
              <a
                href="/Khanzadi_Wazir_Ali_Resume.pdf"
                download="Khanzadi_Wazir_Ali_Resume.pdf"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 hover:scale-105"
                style={{
                  background: 'linear-gradient(135deg,#00D4FF,#0099CC)',
                  color: '#0A0A0F',
                  boxShadow: '0 0 20px rgba(0,212,255,0.25)',
                }}
              >
                <FaDownload className="w-3.5 h-3.5" />
                Download Resume
              </a>
            </div>

            {/* Photo */}
            <div className="relative order-1 lg:order-2">
              <div className="absolute inset-0 rounded-2xl blur-3xl opacity-15"
                style={{ background: 'linear-gradient(135deg,#00D4FF,#FF2D78)' }} />
              <div className="relative rounded-2xl overflow-hidden aspect-[3/4]"
                style={{ border: '1px solid rgba(255,255,255,0.08)' }}>
                <Image src="/About.jpg" alt="Khanzadi Wazir Ali" fill className="object-cover object-top" sizes="300px" />
                <div className="absolute inset-x-0 bottom-0 h-1/3 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, #0A0A0F, transparent)' }} />
              </div>
              <div className="absolute bottom-4 left-4 right-4 flex items-center gap-2 px-3 py-2 rounded-xl"
                style={{ background: 'rgba(10,10,15,0.85)', border: '1px solid rgba(255,255,255,0.08)', backdropFilter: 'blur(12px)' }}>
                <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[#00ff88] flex-shrink-0" />
                <span className="text-[11px] font-semibold text-white/70">Open to opportunities · Remote</span>
              </div>
            </div>
          </div>
        </section>

        {/* ── 02 / Experience ── */}
        <section className="mb-20">
          <p className="section-label mb-3">02 — Experience</p>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-10">
            Where I&apos;ve worked<span className="gradient-text">.</span>
          </h2>

          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-0 top-0 bottom-0 w-px hidden md:block"
              style={{ background: 'linear-gradient(to bottom, #00D4FF44, #FF2D7844, transparent)' }} />

            <div className="space-y-4">
              {experience.map((exp, idx) => (
                <div key={idx} className="glass glass-hover rounded-2xl p-6 md:p-8 md:ml-8 relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-[41px] top-8 w-3 h-3 rounded-full border-2 hidden md:block"
                    style={{
                      background: typeColor[exp.type] ?? exp.accent,
                      borderColor: '#0A0A0F',
                      boxShadow: `0 0 10px ${typeColor[exp.type] ?? exp.accent}66`,
                    }} />

                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-4">
                    <div>
                      {/* Type badge */}
                      <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider mb-1.5"
                        style={{
                          background: `${typeColor[exp.type] ?? exp.accent}15`,
                          color: typeColor[exp.type] ?? exp.accent,
                        }}>
                        {exp.type}
                      </span>
                      <h3 className="text-base font-black text-white leading-tight">{exp.role}</h3>
                      <div className="flex items-center gap-1.5 mt-0.5">
                        {exp.company === 'Self-Employed'
                          ? <SiShopify className="w-3 h-3 text-[#00ff88]" />
                          : <FaBriefcase className="w-3 h-3" style={{ color: typeColor[exp.type] ?? exp.accent }} />
                        }
                        <p className="text-sm font-semibold" style={{ color: typeColor[exp.type] ?? exp.accent }}>
                          {exp.company}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col gap-1 sm:items-end flex-shrink-0">
                      <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1 rounded-full glass"
                        style={{ color: 'rgba(232,232,240,0.5)' }}>
                        <FaCalendarAlt className="w-2.5 h-2.5" /> {exp.period}
                      </span>
                      <div className="flex items-center gap-1.5 text-[11px]" style={{ color: 'rgba(232,232,240,0.3)' }}>
                        <FaMapMarkerAlt className="w-2.5 h-2.5" /> {exp.location}
                      </div>
                      <span className="text-[10px] font-mono" style={{ color: 'rgba(232,232,240,0.25)' }}>
                        {exp.duration}
                      </span>
                    </div>
                  </div>

                  <ul className="space-y-2">
                    {exp.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-sm leading-relaxed"
                        style={{ color: 'rgba(232,232,240,0.55)' }}>
                        <span className="w-1 h-1 rounded-full mt-2 flex-shrink-0"
                          style={{ background: typeColor[exp.type] ?? exp.accent }} />
                        {pt}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ── 03 / Education ── */}
        <section>
          <p className="section-label mb-3">03 — Education</p>
          <h2 className="text-2xl md:text-3xl font-black text-white mb-10">
            Where I&apos;ve studied<span className="gradient-text">.</span>
          </h2>

          <div className="space-y-4">
            {education.map((edu, idx) => (
              <div key={idx} className="glass glass-hover rounded-2xl p-6 md:p-8 flex flex-col sm:flex-row sm:items-center gap-5">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: `${edu.accent}18`, border: `1px solid ${edu.accent}30` }}>
                  <FaGraduationCap className="w-5 h-5" style={{ color: edu.accent }} />
                </div>

                <div className="flex-1">
                  <h3 className="text-base font-black text-white leading-tight">{edu.degree}</h3>
                  <p className="text-sm font-semibold mt-0.5" style={{ color: edu.accent }}>{edu.school}</p>
                  <p className="text-xs mt-1" style={{ color: 'rgba(232,232,240,0.4)' }}>{edu.detail}</p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-mono px-3 py-1.5 rounded-full glass flex-shrink-0"
                  style={{ color: 'rgba(232,232,240,0.45)' }}>
                  <FaCalendarAlt className="w-2.5 h-2.5" /> {edu.period}
                </span>
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
