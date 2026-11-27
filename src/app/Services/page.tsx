"use client";

import { FaCode, FaPaintBrush, FaMobileAlt, FaCheckCircle, FaArrowRight, FaShoppingCart, FaBullhorn, FaPalette, FaRobot } from 'react-icons/fa';
import Link from "next/link";
import Breadcrumbs from '../components/Breadcrumbs';
import { useLanguage } from '../../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    { icon: FaCode,         title: t('services.webDev'),       desc: t('services.webDevDesc'),       features: [t('services.webDevFeature1'),       t('services.webDevFeature2'),       t('services.webDevFeature3')],       accent: 'hover:border-violet-500/40' },
    { icon: FaPaintBrush,   title: t('services.webDesign'),    desc: t('services.webDesignDesc'),    features: [t('services.webDesignFeature1'),    t('services.webDesignFeature2'),    t('services.webDesignFeature3')],    accent: 'hover:border-pink-500/40' },
    { icon: FaMobileAlt,    title: t('services.responsive'),   desc: t('services.responsiveDesc'),   features: [t('services.responsiveFeature1'),   t('services.responsiveFeature2'),   t('services.responsiveFeature3')],   accent: 'hover:border-teal-500/40' },
    { icon: FaShoppingCart, title: t('services.shopify'),      desc: t('services.shopifyDesc'),      features: [t('services.shopifyFeature1'),      t('services.shopifyFeature2'),      t('services.shopifyFeature3')],      accent: 'hover:border-green-500/40' },
    { icon: FaRobot,        title: t('services.aiAutomation'), desc: t('services.aiAutomationDesc'), features: [t('services.aiAutomationFeature1'), t('services.aiAutomationFeature2'), t('services.aiAutomationFeature3')], accent: 'hover:border-emerald-500/40' },
    { icon: FaBullhorn,     title: t('services.marketing'),    desc: t('services.marketingDesc'),    features: [t('services.marketingFeature1'),    t('services.marketingFeature2'),    t('services.marketingFeature3')],    accent: 'hover:border-purple-500/40' },
    { icon: FaPalette,      title: t('services.canva'),        desc: t('services.canvaDesc'),        features: [t('services.canvaFeature1'),        t('services.canvaFeature2'),        t('services.canvaFeature3')],        accent: 'hover:border-blue-500/40' },
  ];

  return (
    <>
      <Breadcrumbs />
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">

        {/* Header */}
        <div className="mb-14" data-aos="fade-up" data-aos-duration="500">
          <p className="text-xs font-mono text-violet-400 mb-3 tracking-widest uppercase">{t('services.professional')}</p>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3">{t('services.title')}</h1>
          <p className="text-white/45 max-w-xl leading-relaxed">{t('services.subtitle')}</p>
        </div>

        {/* Services grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((svc, i) => (
            <div
              key={i}
              className={`flex flex-col p-6 rounded-xl border border-white/[0.07] bg-white/[0.02] ${svc.accent} hover:bg-white/[0.03] transition-all duration-300 group`}
              data-aos="fade-up" data-aos-duration="500" data-aos-delay={`${i * 50}`}
            >
              <div className="w-9 h-9 rounded-lg bg-white/[0.05] border border-white/[0.08] flex items-center justify-center mb-4 group-hover:border-white/15 transition-all duration-200">
                <svc.icon className="w-4 h-4 text-white/50 group-hover:text-white/80 transition-colors duration-200" />
              </div>
              <h2 className="text-sm font-semibold text-white/85 mb-2">{svc.title}</h2>
              <p className="text-xs text-white/40 leading-relaxed mb-4 flex-1">{svc.desc}</p>
              <ul className="space-y-1.5 mt-auto">
                {svc.features.map((f, j) => (
                  <li key={j} className="flex items-start gap-2 text-xs text-white/35">
                    <FaCheckCircle className="w-3 h-3 text-violet-400/60 flex-shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-14 p-8 sm:p-10 rounded-2xl border border-white/[0.07] bg-white/[0.02] text-center" data-aos="fade-up" data-aos-duration="500">
          <h2 className="text-xl sm:text-2xl font-serif font-bold text-white mb-2">Ready to Build Something?</h2>
          <p className="text-sm text-white/40 mb-6 max-w-md mx-auto">Let&apos;s discuss your project and find the best solution.</p>
          <Link
            href="/Contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-violet-600 hover:bg-violet-500 text-white text-sm font-semibold transition-all duration-200 shadow-lg shadow-violet-900/30 group"
          >
            {t('services.getStarted')}
            <FaArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" />
          </Link>
        </div>
      </div>
    </>
  );
}
