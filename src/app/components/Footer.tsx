'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

export default function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  const navLinks = [
    { label: t('nav.about'),    href: '/About' },
    { label: t('nav.skills'),   href: '/Skills' },
    { label: t('nav.projects'), href: '/Projects' },
    { label: t('nav.services'), href: '/Services' },
    { label: t('nav.contact'),  href: '/Contact' },
  ];

  return (
    <footer className="border-t border-white/[0.06]">
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-8 sm:py-10">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">

          {/* Brand */}
          <Link href="/" className="flex items-center gap-2 group">
            <span className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-[10px]">
              KW
            </span>
            <span className="text-sm font-semibold text-white/60 group-hover:text-white/90 transition-colors duration-200">
              Khanzadi Wazir Ali
            </span>
          </Link>

          {/* Nav */}
          <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-1.5">
            {navLinks.map(link => (
              <Link key={link.href} href={link.href} className="text-xs text-white/35 hover:text-white/70 transition-colors duration-200">
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Social */}
          <div className="flex items-center gap-1.5">
            {[
              { href: 'https://github.com/khanzadigithubid/', icon: FaGithub, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/', icon: FaLinkedin, label: 'LinkedIn' },
              { href: 'https://x.com/Khanzadi0099', icon: FaTwitter, label: 'Twitter' },
            ].map(({ href, icon: Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-8 h-8 flex items-center justify-center rounded-lg border border-white/[0.07] text-white/30 hover:text-white/70 hover:border-white/15 transition-all duration-200"
              >
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-6 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-white/20">© {year} Khanzadi Wazir Ali. All rights reserved.</p>
          <div className="flex items-center gap-1.5 text-xs text-white/20">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500/60 inline-block" />
            Available for opportunities
          </div>
        </div>
      </div>
    </footer>
  );
}
