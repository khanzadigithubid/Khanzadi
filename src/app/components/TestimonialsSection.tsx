'use client';

import { useEffect } from 'react';
import { FaQuoteLeft } from 'react-icons/fa';
import TestimonialCard from './TestimonialCard';
import { testimonials } from '../data/testimonials';
import { useLanguage } from '../../context/LanguageContext';

export default function TestimonialsSection() {
  const { t } = useLanguage();

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    import('aos').then((AOS) => AOS.refresh());
  }, []);

  return (
    <section className="border-t border-white/[0.06] py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">

        {/* Header */}
        <div className="mb-12" data-aos="fade-up" data-aos-duration="500">
          <p className="text-xs font-mono text-violet-400 mb-3 tracking-widest uppercase">{t('testimonials.subtitle')}</p>
          <h2 className="text-2xl sm:text-3xl font-serif font-bold text-white mb-2">{t('testimonials.title')}</h2>
          <p className="text-sm text-white/40 max-w-lg">{t('testimonials.description')}</p>
        </div>

        {/* Grid */}
        {testimonials.length > 0 ? (
          <div className={`grid gap-4 ${testimonials.length >= 2 ? 'md:grid-cols-2' : ''} ${testimonials.length >= 3 ? 'lg:grid-cols-3' : ''}`}>
            {testimonials.map((testimonial, index) => (
              <div key={testimonial.id} data-aos="fade-up" data-aos-duration="500" data-aos-delay={`${index * 50}`}>
                <TestimonialCard
                  name={testimonial.name}
                  role={testimonial.role}
                  content={testimonial.content}
                  linkedinUrl={testimonial.linkedinUrl}
                  date={testimonial.date}
                  avatarUrl={testimonial.avatarUrl}
                />
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-16 gap-3">
            <div className="w-12 h-12 rounded-xl border border-white/[0.07] flex items-center justify-center">
              <FaQuoteLeft className="w-5 h-5 text-white/20" />
            </div>
            <p className="text-sm text-white/30">{t('testimonials.noTestimonials')}</p>
          </div>
        )}
      </div>
    </section>
  );
}
