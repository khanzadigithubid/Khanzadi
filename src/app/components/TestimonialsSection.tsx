'use client';

import Link from 'next/link';
import { testimonials } from '../data/testimonials';
import { FaLinkedin, FaQuoteLeft } from 'react-icons/fa';

const avatarColors = ['#00D4FF', '#FF2D78', '#7B4FFF'];

function getInitials(name: string) {
  return name.split(' ').map(n => n[0]).slice(0, 2).join('').toUpperCase();
}

export default function TestimonialsSection() {
  if (!testimonials.length) return null;

  return (
    <section className="py-20 md:py-28 noise" style={{ background: '#0E0E16' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10">

        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <p className="section-label mb-3">Testimonials</p>
            <h2 className="text-2xl md:text-3xl font-black text-white">
              What clients say<span className="gradient-text">.</span>
            </h2>
          </div>
          {/* LinkedIn CTA */}
          <Link
            href="https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 flex-shrink-0 hover:scale-105"
            style={{
              background: 'rgba(0,119,181,0.1)',
              border: '1px solid rgba(0,119,181,0.25)',
              color: '#0077B5',
            }}
          >
            <FaLinkedin className="w-3.5 h-3.5" />
            View all on LinkedIn
          </Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, idx) => {
            const accent = avatarColors[idx % avatarColors.length];
            return (
              <div
                key={t.id}
                className="glass glass-hover rounded-2xl p-6 flex flex-col relative overflow-hidden"
              >
                {/* Top accent line */}
                <div
                  className="absolute top-0 left-0 right-0 h-0.5"
                  style={{ background: `linear-gradient(to right, ${accent}, transparent)` }}
                />

                {/* Quote icon */}
                <FaQuoteLeft className="w-6 h-6 mb-4 opacity-20" style={{ color: accent }} />

                {/* Content */}
                <p
                  className="text-sm leading-relaxed flex-1 mb-6"
                  style={{ color: 'rgba(232,232,240,0.65)' }}
                >
                  &ldquo;{t.content}&rdquo;
                </p>

                {/* Author */}
                <div
                  className="flex items-center justify-between gap-3 pt-4 border-t"
                  style={{ borderColor: 'rgba(255,255,255,0.06)' }}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {/* Avatar */}
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center text-xs font-black flex-shrink-0"
                      style={{
                        background: `${accent}20`,
                        border: `1px solid ${accent}40`,
                        color: accent,
                      }}
                    >
                      {getInitials(t.name)}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white truncate">{t.name}</p>
                      <p
                        className="text-[11px] truncate"
                        style={{ color: 'rgba(232,232,240,0.4)' }}
                      >
                        {t.company}
                      </p>
                    </div>
                  </div>

                  {t.linkedinUrl && (
                    <a
                      href={t.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${t.name} on LinkedIn`}
                      className="w-8 h-8 flex items-center justify-center rounded-lg flex-shrink-0 transition-all duration-200 hover:scale-110"
                      style={{ background: 'rgba(0,119,181,0.12)', border: '1px solid rgba(0,119,181,0.2)' }}
                    >
                      <FaLinkedin className="w-3.5 h-3.5 text-[#0077B5]" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Request testimonial CTA */}
        <div
          className="mt-10 p-5 rounded-2xl flex flex-col sm:flex-row items-center gap-4 justify-between"
          style={{ background: 'rgba(255,255,255,0.02)', border: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div>
            <p className="text-sm font-semibold text-white mb-0.5">Worked with me?</p>
            <p className="text-xs" style={{ color: 'rgba(232,232,240,0.4)' }}>
              I&apos;d love a LinkedIn recommendation — it helps other clients trust the work.
            </p>
          </div>
          <Link
            href="https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex-shrink-0 inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold transition-all duration-200 hover:scale-105"
            style={{
              background: 'linear-gradient(135deg,#00D4FF,#0099CC)',
              color: '#0A0A0F',
            }}
          >
            Leave a recommendation
          </Link>
        </div>
      </div>
    </section>
  );
}
