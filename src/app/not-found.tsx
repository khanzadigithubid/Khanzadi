import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: '404 — Page Not Found | Khanzadi Wazir Ali',
  description: 'The page you are looking for does not exist.',
};

export default function NotFound() {
  return (
    <div
      className="min-h-screen flex items-center justify-center px-6 noise"
      style={{ background: '#0A0A0F' }}
    >
      {/* Background glow */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full opacity-[0.06]"
          style={{ background: 'radial-gradient(circle, #00D4FF 0%, transparent 70%)' }} />
      </div>

      <div className="relative text-center max-w-md mx-auto">
        {/* Big 404 */}
        <p
          className="text-[8rem] sm:text-[10rem] font-black leading-none select-none mb-2"
          style={{
            background: 'linear-gradient(135deg, #00D4FF 0%, #FF2D78 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
          }}
        >
          404
        </p>

        <h1 className="text-xl sm:text-2xl font-black text-white mb-3">
          Page not found
        </h1>
        <p className="text-sm mb-8 leading-relaxed" style={{ color: 'rgba(232,232,240,0.45)' }}>
          The page you&apos;re looking for doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-[#0A0A0F] transition-all duration-200 hover:scale-105"
          style={{
            background: 'linear-gradient(135deg, #00D4FF 0%, #0099CC 100%)',
            boxShadow: '0 0 24px rgba(0,212,255,0.3)',
          }}
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
            <path d="M11 7H3M6 4L3 7l3 3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to home
        </Link>
      </div>
    </div>
  );
}
