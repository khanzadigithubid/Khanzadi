'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Breadcrumbs() {
  const pathname = usePathname();
  if (pathname === '/') return null;

  const segments = pathname.split('/').filter(Boolean);
  const crumbs = [
    { name: 'Home', path: '/' },
    ...segments.map((seg, i) => ({
      name: seg.charAt(0).toUpperCase() + seg.slice(1),
      path: '/' + segments.slice(0, i + 1).join('/'),
    })),
  ];

  return (
    <nav
      aria-label="Breadcrumb"
      className="border-b py-2.5"
      style={{ borderColor: 'rgba(255,255,255,0.05)', background: 'rgba(10,10,15,0.5)' }}
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-10">
        <ol className="flex items-center gap-1.5 text-xs overflow-x-auto">
          {crumbs.map((crumb, i) => {
            const isLast = i === crumbs.length - 1;
            return (
              <li key={crumb.path} className="flex items-center flex-shrink-0">
                {i > 0 && (
                  <svg className="w-3 h-3 mx-1.5 flex-shrink-0" viewBox="0 0 12 12" fill="none" aria-hidden="true"
                    style={{ color: 'rgba(232,232,240,0.15)' }}>
                    <path d="M4 2l4 4-4 4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
                {isLast ? (
                  <span className="font-medium" style={{ color: 'rgba(232,232,240,0.6)' }} aria-current="page">
                    {crumb.name}
                  </span>
                ) : (
                  <Link href={crumb.path}
                    className="transition-colors duration-200 hover:text-[#00D4FF]"
                    style={{ color: 'rgba(232,232,240,0.3)' }}>
                    {crumb.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>
    </nav>
  );
}
