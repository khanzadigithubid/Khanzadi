'use client';

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { FaSun, FaMoon } from 'react-icons/fa';
import dynamic from 'next/dynamic';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();
  return (
    <button
      onClick={toggleTheme}
      className="w-8 h-8 rounded-md border border-white/[0.08] flex items-center justify-center text-white/40 hover:text-white/70 hover:border-white/15 transition-all duration-200"
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {theme === 'dark'
        ? <FaSun className="w-3.5 h-3.5 text-amber-400" />
        : <FaMoon className="w-3.5 h-3.5 text-slate-300" />
      }
    </button>
  );
}
const DynamicThemeToggle = dynamic(() => Promise.resolve(ThemeToggle), { ssr: false });

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => {
    if (!open) return;
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
    window.addEventListener('keydown', fn);
    navRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => window.removeEventListener('keydown', fn);
  }, [open]);

  const close = () => { setOpen(false); document.body.style.overflow = 'unset'; };
  const toggle = () => { const next = !open; setOpen(next); document.body.style.overflow = next ? 'hidden' : 'unset'; };

  const links = [
    { label: t('nav.home'),     path: '/' },
    { label: t('nav.about'),    path: '/About' },
    { label: t('nav.skills'),   path: '/Skills' },
    { label: t('nav.projects'), path: '/Projects' },
    { label: t('nav.services'), path: '/Services' },
    { label: t('nav.contact'),  path: '/Contact' },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${scrolled ? 'bg-[#080808]/95 backdrop-blur-md border-b border-white/[0.05]' : 'bg-transparent border-b border-transparent'}`}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:px-3 focus:py-1.5 focus:bg-violet-600 focus:text-white focus:rounded-md focus:text-xs">
        {t('accessibility.skipToMain')}
      </a>

      <div className="max-w-4xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-14">

          {/* Brand */}
          <Link href="/" className="group flex items-center gap-2">
            <span className="w-7 h-7 rounded-md bg-violet-600 flex items-center justify-center text-white font-bold text-[10px] tracking-tight">
              KW
            </span>
            <span className="hidden sm:block text-sm font-medium text-white/60 group-hover:text-white/90 transition-colors duration-200 font-mono">
              khanzadi.dev
            </span>
          </Link>

          {/* Desktop nav */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-0.5">
            {links.map(({ label, path }) => {
              const active = pathname === path;
              return (
                <Link key={path} href={path} aria-current={active ? 'page' : undefined}
                  className={`px-3 py-1.5 text-sm rounded-md transition-all duration-150 ${active ? 'text-white bg-white/[0.07]' : 'text-white/40 hover:text-white/80 hover:bg-white/[0.04]'}`}
                >
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Right */}
          <div className="hidden md:flex items-center gap-1.5">
            <DynamicThemeToggle />
            <LanguageSwitcher />
          </div>

          {/* Mobile toggle */}
          <button
            onClick={toggle}
            aria-label={open ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={open}
            aria-controls="mobile-nav"
            className="md:hidden w-8 h-8 flex items-center justify-center rounded-md border border-white/[0.08] text-white/40 hover:text-white/70 transition-all duration-200"
          >
            <div className="relative w-3.5 h-2.5">
              <span className={`absolute block h-px bg-current transition-all duration-250 ${open ? 'w-3.5 rotate-45 top-[5px]' : 'w-3.5 top-0'}`} />
              <span className={`absolute block h-px bg-current top-[5px] transition-all duration-250 ${open ? 'opacity-0 w-0' : 'opacity-100 w-2.5'}`} />
              <span className={`absolute block h-px bg-current transition-all duration-250 ${open ? 'w-3.5 -rotate-45 top-[5px]' : 'w-3.5 top-[10px]'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile nav */}
      <div id="mobile-nav" className={`md:hidden fixed inset-0 top-14 z-[45] transition-all duration-250 ${open ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}>
        <div className="absolute inset-0 bg-[#080808]/98 backdrop-blur-xl" onClick={close} aria-hidden />
        <nav ref={navRef} role="dialog" aria-modal="true" className="relative flex flex-col items-center justify-center h-full gap-1 pb-16">
          {links.map(({ label, path }, i) => {
            const active = pathname === path;
            return (
              <Link key={path} href={path} onClick={close} aria-current={active ? 'page' : undefined}
                className={`w-full max-w-xs text-center py-3.5 text-lg font-medium rounded-xl transition-all duration-150 ${active ? 'text-white bg-white/[0.07]' : 'text-white/40 hover:text-white hover:bg-white/[0.04]'}`}
                style={{ transitionDelay: open ? `${i * 40}ms` : '0ms', opacity: open ? 1 : 0, transform: open ? 'translateY(0)' : 'translateY(-10px)' }}
              >
                {label}
              </Link>
            );
          })}
          <div className="flex gap-2 mt-4">
            <DynamicThemeToggle />
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </header>
  );
}
