'use client';

import { useState } from 'react';
import { FaLinkedin, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import Image from 'next/image';
import { useLanguage } from '../../context/LanguageContext';

interface TestimonialCardProps {
  name: string;
  role: string;
  content: string;
  linkedinUrl?: string;
  date: string;
  avatarUrl?: string;
}

export default function TestimonialCard({ name, role, content, linkedinUrl, date, avatarUrl }: TestimonialCardProps) {
  const { t, locale } = useLanguage();
  const [isExpanded, setIsExpanded] = useState(false);
  const shouldTruncate = content.length > 280;
  const displayContent = shouldTruncate && !isExpanded ? content.slice(0, 280) + '…' : content;
  const formattedDate = new Intl.DateTimeFormat(locale, { year: 'numeric', month: 'short' }).format(new Date(date));

  const getInitials = (n: string) => n.split(' ').map(p => p[0]).join('').toUpperCase().slice(0, 2);

  return (
    <div className="p-5 sm:p-6 rounded-xl border border-white/[0.07] bg-white/[0.02] hover:bg-white/[0.03] hover:border-white/10 transition-all duration-300 flex flex-col h-full">

      {/* Content */}
      <blockquote className="text-sm text-white/55 leading-relaxed italic flex-1 mb-5">
        &ldquo;{displayContent}&rdquo;
      </blockquote>

      {shouldTruncate && (
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mb-4 flex items-center gap-1 text-xs text-white/30 hover:text-white/60 transition-colors duration-200"
        >
          {isExpanded ? <><FaChevronUp className="w-3 h-3" />{t('testimonials.readLess')}</> : <><FaChevronDown className="w-3 h-3" />{t('testimonials.readMore')}</>}
        </button>
      )}

      {/* Divider */}
      <div className="w-8 h-px bg-violet-500/40 mb-4" />

      {/* Author */}
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-3 min-w-0">
          {/* Avatar */}
          <div className="flex-shrink-0">
            {avatarUrl ? (
              <Image src={avatarUrl} alt={name} width={36} height={36} className="w-9 h-9 rounded-full object-cover border border-white/[0.08]" />
            ) : (
              <div className="w-9 h-9 rounded-full border border-white/[0.08] bg-white/[0.05] flex items-center justify-center text-xs font-semibold text-white/50">
                {getInitials(name)}
              </div>
            )}
          </div>
          <div className="min-w-0">
            <p className="text-sm font-semibold text-white/80 truncate">{name}</p>
            <p className="text-xs text-white/35 truncate">{role}</p>
            <p className="text-xs text-white/25 mt-0.5">{formattedDate}</p>
          </div>
        </div>

        {linkedinUrl && (
          <a
            href={linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${name}'s LinkedIn`}
            className="flex-shrink-0 w-8 h-8 rounded-lg border border-white/[0.07] bg-white/[0.02] hover:bg-blue-500/15 hover:border-blue-500/30 flex items-center justify-center text-white/30 hover:text-blue-400 transition-all duration-200"
          >
            <FaLinkedin className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </div>
  );
}
