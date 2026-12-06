'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { FaTimes, FaBars } from 'react-icons/fa';

const links = [
  { label: 'About',    href: '/About'    },
  { label: 'Work',     href: '/Projects' },
  { label: 'Skills',   href: '/Skills'   },
  { label: 'Services', href: '/Services' },
  { label: 'Contact',  href: '/Contact'  },
];

export default function Header() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname               = usePathname();

  /* scroll detection */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  /* close on route change */
  useEffect(() => { setOpen(false); }, [pathname]);

  /* lock body scroll when menu open */
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  /* ESC key closes menu */
  useEffect(() => {
    const fn = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(false); };
    window.addEventListener('keydown', fn);
    return () => window.removeEventListener('keydown', fn);
  }, []);

  const isActive = (href: string) =>
    href === '/'
      ? pathname === '/'
      : pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{
          background: scrolled || open ? 'rgba(10,10,15,0.96)' : 'transparent',
          backdropFilter: scrolled || open ? 'blur(20px)' : 'none',
          WebkitBackdropFilter: scrolled || open ? 'blur(20px)' : 'none',
          borderBottom: scrolled ? '1px solid rgba(255,255,255,0.06)' : '1px solid transparent',
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-6 lg:px-10">
          <div className="flex items-center justify-between h-16">

            {/* ── Logo ── */}
            <Link href="/" className="flex items-center gap-2.5 group flex-shrink-0">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black flex-shrink-0"
                style={{ background: 'linear-gradient(135deg,#00D4FF,#FF2D78)', color: '#0A0A0F' }}
              >
                KW
              </div>
              <span
                className="hidden sm:block text-sm font-semibold transition-colors duration-200 group-hover:text-white"
                style={{ color: 'rgba(232,232,240,0.45)' }}
              >
                khanzadi.dev
              </span>
            </Link>

            {/* ── Desktop nav ── */}
            <nav className="hidden md:flex items-center gap-1" aria-label="Main navigation">
              {links.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className="relative px-3.5 py-2 text-sm font-medium rounded-lg transition-all duration-200"
                  style={{
                    color: isActive(href) ? '#fff' : 'rgba(232,232,240,0.45)',
                    background: isActive(href) ? 'rgba(255,255,255,0.07)' : 'transparent',
                  }}
                >
                  {label}
                  {isActive(href) && (
                    <span
                      className="absolute bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: '#00D4FF' }}
                    />
                  )}
                </Link>
              ))}
            </nav>

            {/* ── Desktop right ── */}
            <div className="hidden md:flex items-center gap-3">
              <div
                className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium"
                style={{
                  background: 'rgba(0,255,136,0.08)',
                  border: '1px solid rgba(0,255,136,0.18)',
                  color: '#00ff88',
                }}
              >
                <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
                Available
              </div>

              <Link
                href="/Contact"
                className="btn-primary text-sm px-5 py-2.5"
              >
                Let&apos;s talk
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>

            {/* ── Mobile hamburger ── */}
            <button
              onClick={() => setOpen(v => !v)}
              aria-label={open ? 'Close menu' : 'Open menu'}
              aria-expanded={open}
              className="md:hidden flex items-center justify-center w-10 h-10 rounded-xl transition-all duration-200"
              style={{
                background: open ? 'rgba(0,212,255,0.1)' : 'rgba(255,255,255,0.05)',
                border: `1px solid ${open ? 'rgba(0,212,255,0.3)' : 'rgba(255,255,255,0.08)'}`,
                color: open ? '#00D4FF' : 'rgba(232,232,240,0.7)',
              }}
            >
              {open
                ? <FaTimes  className="w-4 h-4" />
                : <FaBars   className="w-4 h-4" />
              }
            </button>
          </div>
        </div>

        {/* ── Mobile dropdown menu ── */}
        <div
          className="md:hidden transition-all duration-300 overflow-hidden"
          style={{
            maxHeight: open ? '400px' : '0px',
            opacity: open ? 1 : 0,
          }}
        >
          <nav
            className="px-5 pb-5 pt-2 flex flex-col gap-1"
            aria-label="Mobile navigation"
          >
            {links.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="flex items-center justify-between px-4 py-3.5 rounded-xl text-base font-semibold transition-all duration-150"
                style={{
                  color: isActive(href) ? '#00D4FF' : 'rgba(232,232,240,0.7)',
                  background: isActive(href)
                    ? 'rgba(0,212,255,0.08)'
                    : 'rgba(255,255,255,0.03)',
                  border: `1px solid ${isActive(href) ? 'rgba(0,212,255,0.2)' : 'rgba(255,255,255,0.05)'}`,
                }}
              >
                {label}
                {isActive(href) && (
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00D4FF] flex-shrink-0" />
                )}
              </Link>
            ))}

            {/* Mobile CTA */}
            <div className="mt-3 pt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
              <Link
                href="/Contact"
                onClick={() => setOpen(false)}
                className="btn-primary w-full justify-center text-sm py-3"
              >
                Let&apos;s talk
                <svg width="11" height="11" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
}
