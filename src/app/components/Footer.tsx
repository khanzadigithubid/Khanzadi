'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const links = [
    { label: t('nav.about'),    href: '/About' },
    { label: t('nav.skills'),   href: '/Skills' },
    { label: t('nav.projects'), href: '/Projects' },
    { label: t('nav.services'), href: '/Services' },
    { label: t('nav.contact'),  href: '/Contact' },
  ];

  return (
    <footer className="border-t border-white/[0.05] mt-0">
      <div className="max-w-4xl mx-auto px-5 sm:px-8 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <Link href="/" className="group flex items-center gap-2">
            <span className="w-6 h-6 rounded-md bg-violet-600 flex items-center justify-center text-white font-bold text-[9px]">KW</span>
            <span className="text-xs font-mono text-white/30 group-hover:text-white/60 transition-colors duration-200">khanzadi.dev</span>
          </Link>

          <nav className="flex flex-wrap gap-x-4 gap-y-1.5">
            {links.map(l => (
              <Link key={l.href} href={l.href} className="text-xs text-white/25 hover:text-white/55 transition-colors duration-200">{l.label}</Link>
            ))}
          </nav>

          <div className="flex items-center gap-1.5">
            {[
              { href: 'https://github.com/khanzadigithubid/', icon: FaGithub, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/', icon: FaLinkedin, label: 'LinkedIn' },
              { href: 'https://x.com/Khanzadi0099', icon: FaTwitter, label: 'Twitter' },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-7 h-7 flex items-center justify-center rounded-md border border-white/[0.06] text-white/25 hover:text-white/60 hover:border-white/12 transition-all duration-200"
              ><Icon className="w-3 h-3" /></a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-[11px] font-mono text-white/15">© {year} Khanzadi Wazir Ali</p>
          <div className="flex items-center gap-1.5 text-[11px] font-mono text-white/15">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/50 inline-block" />
            Available for opportunities
          </div>
        </div>
      </div>
    </footer>
  );
}
