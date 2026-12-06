'use client';

import Link from 'next/link';
import { FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  const year = new Date().getFullYear();

  const links = [
    { label: 'About',    href: '/About' },
    { label: 'Work',     href: '/Projects' },
    { label: 'Skills',   href: '/Skills' },
    { label: 'Services', href: '/Services' },
    { label: 'Contact',  href: '/Contact' },
  ];

  return (
    <footer style={{ background: '#080810', borderTop: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-6xl mx-auto px-6 lg:px-10 py-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">

          {/* Brand */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-7 h-7 rounded-lg flex items-center justify-center text-xs font-black text-[#0A0A0F]"
              style={{ background: 'linear-gradient(135deg,#00D4FF,#FF2D78)' }}>
              KW
            </div>
            <span className="text-sm font-semibold transition-colors duration-200 group-hover:text-white"
              style={{ color: 'rgba(232,232,240,0.35)' }}>
              khanzadi-portfolio-ten.vercel.app
            </span>
          </Link>

          {/* Nav */}
          <nav className="flex flex-wrap gap-x-5 gap-y-1.5">
            {links.map(l => (
              <Link key={l.href} href={l.href}
                className="text-xs transition-colors duration-200 hover:text-[#00D4FF]"
                style={{ color: 'rgba(232,232,240,0.3)' }}>
                {l.label}
              </Link>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-2">
            {[
              { href: 'https://github.com/khanzadigithubid/', Icon: FaGithub, label: 'GitHub' },
              { href: 'https://www.linkedin.com/in/khanzadi-wazir-ali-7a97832b6/', Icon: FaLinkedin, label: 'LinkedIn' },
              { href: 'https://x.com/Khanzadi0099', Icon: FaTwitter, label: 'Twitter' },
            ].map(({ href, Icon, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                className="w-8 h-8 flex items-center justify-center rounded-lg transition-all duration-200 hover:text-[#00D4FF]"
                style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.07)', color: 'rgba(232,232,240,0.3)' }}>
                <Icon className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-2"
          style={{ borderTop: '1px solid rgba(255,255,255,0.04)' }}>
          <p className="text-[11px] font-mono" style={{ color: 'rgba(232,232,240,0.2)' }}>
            © {year} Khanzadi Wazir Ali
          </p>
          <div className="flex items-center gap-1.5 text-[11px] font-mono" style={{ color: 'rgba(232,232,240,0.2)' }}>
            <span className="pulse-dot w-1.5 h-1.5 rounded-full bg-[#00ff88] flex-shrink-0" />
            Available for work
          </div>
        </div>
      </div>
    </footer>
  );
}
