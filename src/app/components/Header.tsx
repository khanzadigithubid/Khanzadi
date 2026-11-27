'use client';

import Link from "next/link";
import { useState, useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { FaSun, FaMoon } from 'react-icons/fa';
import dynamic from 'next/dynamic';
import LanguageSwitcher from '../../components/LanguageSwitcher';
import { useLanguage } from '../../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';

function ThemeToggle({ size = 'default' }: { size?: 'default' | 'mobile' }) {
  const { theme, toggleTheme } = useTheme();
  const isLarge = size === 'mobile';
  return (
    <button
      onClick={toggleTheme}
      className={`relative ${isLarge ? 'w-10 h-10' : 'w-9 h-9'} rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/8 flex items-center justify-center transition-all duration-200`}
      aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      <div className={`relative ${isLarge ? 'w-5 h-5' : 'w-4 h-4'}`}>
        <FaSun className={`absolute inset-0 text-amber-400 transition-all duration-300 ${theme === 'dark' ? 'opacity-0 scale-50' : 'opacity-100 scale-100'}`} />
        <FaMoon className={`absolute inset-0 text-slate-300 transition-all duration-300 ${theme === 'dark' ? 'opacity-100 scale-100' : 'opacity-0 scale-50'}`} />
      </div>
    </button>
  );
}

const DynamicThemeToggle = dynamic(() => Promise.resolve(ThemeToggle), { ssr: false });

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const mobileNavRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeMobileMenu();
    };
    window.addEventListener('keydown', handleKeyDown);
    mobileNavRef.current?.querySelector<HTMLAnchorElement>('a')?.focus();
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(prev => !prev);
    document.body.style.overflow = isMobileMenuOpen ? 'unset' : 'hidden';
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = 'unset';
  };

  const navItems = [
    { label: t('nav.home'),     path: "/" },
    { label: t('nav.about'),    path: "/About" },
    { label: t('nav.skills'),   path: "/Skills" },
    { label: t('nav.projects'), path: "/Projects" },
    { label: t('nav.services'), path: "/Services" },
    { label: t('nav.contact'),  path: "/Contact" },
  ];

  return (
    <header className={`sticky top-0 z-40 transition-all duration-300 ${isScrolled ? 'bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/[0.06]' : 'bg-transparent border-b border-transparent'}`}>
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-violet-600 focus:text-white focus:rounded-lg focus:text-sm">
        {t('accessibility.skipToMain')}
      </a>

      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Brand */}
          <Link href="/" aria-label="Khanzadi Wazir Ali — Home" className="flex items-center gap-2.5 group">
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-violet-600 to-indigo-600 flex items-center justify-center text-white font-bold text-xs tracking-tight shadow-lg shadow-violet-900/40">
              KW
            </span>
            <span className="hidden sm:block text-sm font-semibold text-white/90 group-hover:text-white transition-colors duration-200">
              Khanzadi
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav aria-label="Primary" className="hidden md:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = pathname === item.path;
              return (
                <Link
                  key={item.path}
                  href={item.path}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                    isActive
                      ? 'text-white bg-white/8'
                      : 'text-white/50 hover:text-white/90 hover:bg-white/5'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-violet-400" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-2">
            <DynamicThemeToggle />
            <LanguageSwitcher />
          </div>

          {/* Mobile hamburger */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg border border-white/10 hover:border-white/20 bg-white/5 hover:bg-white/8 transition-all duration-200"
            onClick={toggleMobileMenu}
            aria-label={isMobileMenuOpen ? t('nav.closeMenu') : t('nav.openMenu')}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
          >
            <div className="relative w-4 h-3.5">
              <span className={`absolute block h-px bg-white/80 transition-all duration-300 ${isMobileMenuOpen ? 'w-4 rotate-45 top-1.5' : 'w-4 top-0'}`} />
              <span className={`absolute block h-px bg-white/80 top-1.5 transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 w-0' : 'opacity-100 w-3'}`} />
              <span className={`absolute block h-px bg-white/80 transition-all duration-300 ${isMobileMenuOpen ? 'w-4 -rotate-45 top-1.5' : 'w-4 top-3'}`} />
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div
        className={`md:hidden fixed inset-0 top-16 z-[45] transition-all duration-300 ${isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible pointer-events-none'}`}
      >
        <div className="absolute inset-0 bg-[#0a0a0a]/98 backdrop-blur-xl" onClick={closeMobileMenu} aria-hidden="true" />
        <nav
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
          ref={mobileNavRef}
          className="relative flex flex-col items-center justify-center h-full gap-2 px-6 pb-16"
        >
          {navItems.map((item, index) => {
            const isActive = pathname === item.path;
            return (
              <Link
                key={item.path}
                href={item.path}
                aria-current={isActive ? 'page' : undefined}
                onClick={closeMobileMenu}
                className={`w-full max-w-xs text-center py-4 text-xl font-semibold rounded-xl transition-all duration-200 ${isActive ? 'text-white bg-white/8' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
                style={{
                  transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms',
                  opacity: isMobileMenuOpen ? 1 : 0,
                  transform: isMobileMenuOpen ? 'translateY(0)' : 'translateY(-12px)',
                }}
              >
                {item.label}
              </Link>
            );
          })}
          <div className="flex items-center gap-3 mt-6">
            <DynamicThemeToggle size="mobile" />
            <LanguageSwitcher />
          </div>
        </nav>
      </div>
    </header>
  );
}
