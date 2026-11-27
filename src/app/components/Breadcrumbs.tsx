'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { FaChevronRight, FaHome } from 'react-icons/fa';
import { useLanguage } from '../../context/LanguageContext';

export default function Breadcrumbs() {
  const pathname = usePathname();
  const { t } = useLanguage();

  // Generate breadcrumb items from pathname
  const generateBreadcrumbs = () => {
    const paths = pathname.split('/').filter(Boolean);

    const breadcrumbs: Array<{ name: string; path: string; icon: JSX.Element | null }> = [
      { name: t('breadcrumbs.home'), path: '/', icon: <FaHome className="w-4 h-4" /> }
    ];

    let currentPath = '';
    paths.forEach((path) => {
      currentPath += `/${path}`;

      // Capitalize and format the path name
      const formattedName = path
        .split('-')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(' ');

      breadcrumbs.push({
        name: formattedName,
        path: currentPath,
        icon: null
      });
    });

    return breadcrumbs;
  };

  const breadcrumbs = generateBreadcrumbs();

  // Don't show breadcrumbs on home page
  if (pathname === '/') {
    return null;
  }

  return (
    <nav aria-label="Breadcrumb" className="border-b border-white/[0.06] py-3 transition-colors duration-300">
      <div className="max-w-5xl mx-auto px-5 sm:px-8">
        <ol className="flex items-center gap-1.5 text-xs overflow-x-auto">
          {breadcrumbs.map((breadcrumb, index) => {
            const isLast = index === breadcrumbs.length - 1;
            const isHome = index === 0;

            return (
              <li key={breadcrumb.path} className="flex items-center flex-shrink-0">
                {index > 0 && (
                  <FaChevronRight className="w-2.5 h-2.5 mx-1.5 text-white/20 flex-shrink-0" />
                )}

                {isLast ? (
                  <span className="font-medium text-white/70 flex items-center gap-1.5" aria-current="page">
                    {breadcrumb.icon && <span className="text-white/30">{breadcrumb.icon}</span>}
                    <span className="truncate max-w-[150px] sm:max-w-none">{breadcrumb.name}</span>
                  </span>
                ) : (
                  <Link
                    href={breadcrumb.path}
                    className="text-white/30 hover:text-white/60 transition-colors duration-200 flex items-center gap-1.5"
                  >
                    {breadcrumb.icon && <span>{breadcrumb.icon}</span>}
                    <span className={isHome ? '' : 'truncate max-w-[100px] sm:max-w-none'}>
                      {breadcrumb.name}
                    </span>
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <style jsx>{`
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </nav>
  );
}
