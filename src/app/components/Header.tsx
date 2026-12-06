'use client';

import Link from "next/link";
import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";

export default function Header() {
  const [open, setOpen]       = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [open]);

  const links = [
    { label: 'About',    href: '/About' },
    { label: 'Work',     href: '/Projects' },
    { label: 'Skills',   href: '/Skills' },
    { label: 'Services', href: '/Services' },
    { label: 'Contact',  href: '/Contact' },
  ];

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
      style={{
        background: scrolled ? 'rgba(10,10,15,0.92)' : 'transparent',
        backdropFilter: scrolled ? 'blur(20px)' : 'none',
        borderBottom: scrolled ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
      }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center text-xs font-black"
              style={{ background: 'linear-gradient(135deg,#00D4FF,#FF2D78)', color: '#0A0A0F' }}
            >
              KW
            </div>
            <span
              className="hidden sm:block text-sm font-semibold transition-colors duration-200 group-hover:text-white"
              style={{ color: 'rgba(232,232,240,0.5)' }}
            >
              khanzadi.dev
            </span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-1">
            {links.map(({ label, href }) => {
              const active = pathname === href || (href !== '/' && pathname.startsWith(href));
              return (
                <Link
                  key={href}
                  href={href}
                  className="relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200"
                  style={{
                    color: active ? '#fff' : 'rgba(232,232,240,0.45)',
                    background: active ? 'rgba(255,255,255,0.06)' : 'transparent',
                  }}
                >
                  {label}
                  {active && (
                    <span
                      className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full"
                      style={{ background: '#00D4FF' }}
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* CTA + mobile toggle */}
          <div className="flex items-center gap-3">
            {/* Available pill */}
            <div
              className="hidden lg:flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-medium"
              style={{ background: 'rgba(0,255,136,0.08)', border: '1px solid rgba(0,255,136,0.18)', color: '#00ff88' }}
            >
              <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[#00ff88]" />
              Available
            </div>

            <Link href="/Contact" className="hidden md:flex btn-primary text-sm px-5 py-2">
              Let&apos;s talk
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                <path d="M1 6h10M6 1l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>

            {/* Mobile hamburger */}
            <button
              onClick={() => setOpen(v => !v)}
              aria-label="Toggle menu"
              className="md:hidden w-9 h-9 flex flex-col items-center justify-center gap-1.5 rounded-lg"
              style={{ background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <span className="block w-4 h-px bg-white/70 transition-all duration-200"
                style={{ transform: open ? 'translateY(4px) rotate(45deg)' : 'none' }} />
              <span className="block w-4 h-px bg-white/70 transition-all duration-200"
                style={{ opacity: open ? 0 : 1, width: open ? 0 : 16 }} />
              <span className="block w-4 h-px bg-white/70 transition-all duration-200"
                style={{ transform: open ? 'translateY(-8px) rotate(-45deg)' : 'none' }} />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className="md:hidden fixed inset-0 top-16 z-40 transition-all duration-300"
        style={{ opacity: open ? 1 : 0, pointerEvents: open ? 'auto' : 'none' }}
      >
        <div
          className="absolute inset-0 cursor-pointer"
          style={{ background: 'rgba(10,10,15,0.95)', backdropFilter: 'blur(20px)' }}
          onClick={() => setOpen(false)}
        />
        <nav className="relative flex flex-col items-center justify-center h-full gap-2 pb-16">
          {links.map(({ label, href }, i) => {
            const active = pathname === href || (href !== '/' && pathname.startsWith(href));
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setOpen(false)}
                className="text-xl font-semibold py-3 px-8 rounded-xl transition-all duration-200"
                style={{
                  color: active ? '#00D4FF' : 'rgba(232,232,240,0.6)',
                  background: active ? 'rgba(0,212,255,0.08)' : 'transparent',
                  transitionDelay: open ? `${i * 50}ms` : '0ms',
                  transform: open ? 'translateY(0)' : 'translateY(-16px)',
                  opacity: open ? 1 : 0,
                }}
              >
                {label}
              </Link>
            );
          })}
          <Link href="/Contact"
            className="btn-primary mt-4"
            onClick={() => setOpen(false)}
          >
            Let&apos;s talk
          </Link>
        </nav>
      </div>
    </header>
  );
}
