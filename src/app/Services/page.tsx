"use client";

import { FaCode, FaPaintBrush, FaMobileAlt, FaCheckCircle, FaArrowRight, FaShoppingCart, FaBullhorn, FaPalette, FaStar, FaAward, FaRegLightbulb, FaRocket, FaRobot } from 'react-icons/fa';
import Link from "next/link";
import Breadcrumbs from '../components/Breadcrumbs';
import { useLanguage } from '../../context/LanguageContext';

export default function Services() {
  const { t } = useLanguage();

  const services = [
    {
      icon: FaCode, title: t('services.webDev'), desc: t('services.webDevDesc'),
      features: [t('services.webDevFeature1'), t('services.webDevFeature2'), t('services.webDevFeature3')],
      border: 'hover:border-indigo-500', checkColor: 'text-indigo-400',
      iconGrad: 'from-indigo-400 to-indigo-600', delay: '0',
    },
    {
      icon: FaPaintBrush, title: t('services.webDesign'), desc: t('services.webDesignDesc'),
      features: [t('services.webDesignFeature1'), t('services.webDesignFeature2'), t('services.webDesignFeature3')],
      border: 'hover:border-pink-500', checkColor: 'text-pink-400',
      iconGrad: 'from-pink-400 to-pink-600', delay: '50',
    },
    {
      icon: FaMobileAlt, title: t('services.responsive'), desc: t('services.responsiveDesc'),
      features: [t('services.responsiveFeature1'), t('services.responsiveFeature2'), t('services.responsiveFeature3')],
      border: 'hover:border-teal-500', checkColor: 'text-teal-400',
      iconGrad: 'from-teal-400 to-teal-600', delay: '100',
    },
    {
      icon: FaShoppingCart, title: t('services.shopify'), desc: t('services.shopifyDesc'),
      features: [t('services.shopifyFeature1'), t('services.shopifyFeature2'), t('services.shopifyFeature3')],
      border: 'hover:border-green-500', checkColor: 'text-green-400',
      iconGrad: 'from-green-400 to-green-600', delay: '150',
    },
    {
      icon: FaRobot, title: t('services.aiAutomation'), desc: t('services.aiAutomationDesc'),
      features: [t('services.aiAutomationFeature1'), t('services.aiAutomationFeature2'), t('services.aiAutomationFeature3')],
      border: 'hover:border-emerald-500', checkColor: 'text-emerald-400',
      iconGrad: 'from-emerald-400 to-emerald-600', delay: '200',
    },
    {
      icon: FaBullhorn, title: t('services.marketing'), desc: t('services.marketingDesc'),
      features: [t('services.marketingFeature1'), t('services.marketingFeature2'), t('services.marketingFeature3')],
      border: 'hover:border-purple-500', checkColor: 'text-purple-400',
      iconGrad: 'from-purple-400 to-purple-600', delay: '250',
    },
    {
      icon: FaPalette, title: t('services.canva'), desc: t('services.canvaDesc'),
      features: [t('services.canvaFeature1'), t('services.canvaFeature2'), t('services.canvaFeature3')],
      border: 'hover:border-blue-500', checkColor: 'text-blue-400',
      iconGrad: 'from-blue-400 to-blue-600', delay: '300',
    },
  ];

  return (
    <>
      <Breadcrumbs />
      <section className="text-gray-300 body-font py-16 sm:py-20 md:py-24 bg-gradient-to-b from-black to-gray-900">
        <div className="container mx-auto px-6 sm:px-8 lg:px-12 max-w-7xl">

          {/* Header */}
          <div className="text-center mb-16 sm:mb-20">
            <div className="inline-block mb-4">
              <div className="flex items-center justify-center space-x-2 text-gray-400">
                <FaRocket className="text-gray-500 text-sm" aria-hidden="true" />
                <span className="text-sm font-medium tracking-wide">{t('services.professional')}</span>
              </div>
              <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 mx-auto mt-2" />
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-4">
              {t('services.title')}
            </h1>
            <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
              {t('services.subtitle')}
            </p>
          </div>

          {/* Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mb-14 sm:mb-16 md:mb-20">
            {[
              { icon: FaStar, label: t('services.quality'), sub: t('services.qualitySub'), grad: 'from-blue-900 to-blue-800', iconColor: 'text-blue-400', border: 'hover:border-blue-500' },
              { icon: FaAward, label: t('services.certified'), sub: t('services.certifiedSub'), grad: 'from-purple-900 to-purple-800', iconColor: 'text-purple-400', border: 'hover:border-purple-500' },
              { icon: FaRegLightbulb, label: t('services.innovative'), sub: t('services.innovativeSub'), grad: 'from-green-900 to-green-800', iconColor: 'text-green-400', border: 'hover:border-green-500' },
            ].map((h, i) => (
              <div key={i} className={`flex items-center gap-4 p-5 bg-gray-800 rounded-xl shadow-lg card-lift border border-gray-700 ${h.border} transition-all duration-300`}>
                <div className={`p-3 bg-gradient-to-br ${h.grad} rounded-lg flex-shrink-0`}>
                  <h.icon className={`${h.iconColor} text-xl`} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-sm sm:text-base font-semibold text-white truncate">{h.label}</h2>
                  <p className="text-xs sm:text-sm text-gray-400 truncate">{h.sub}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Services Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6 md:gap-8">
            {services.map((svc, i) => (
              <div
                key={i}
                className={`group flex flex-col bg-gray-800 rounded-xl sm:rounded-2xl shadow-xl p-6 sm:p-8 card-lift border border-gray-700 ${svc.border} transition-all duration-300 h-full`}
                data-aos="fade-up"
                data-aos-duration="500"
                data-aos-delay={svc.delay}
              >
                {/* Icon */}
                <div className={`w-16 h-16 sm:w-20 sm:h-20 mx-auto flex items-center justify-center rounded-2xl bg-gradient-to-br ${svc.iconGrad} text-white keep-white mb-5 sm:mb-6 shadow-lg transform transition-all duration-300 group-hover:rotate-6 group-hover:scale-110`}>
                  <svc.icon size={28} />
                </div>

                {/* Content */}
                <div className="flex flex-col flex-1 text-center">
                  <h2 className="text-white text-lg sm:text-xl font-semibold mb-3">
                    {svc.title}
                  </h2>
                  <p className="text-gray-400 text-sm sm:text-base leading-relaxed mb-5">
                    {svc.desc}
                  </p>

                  {/* Features at bottom */}
                  <ul className="mt-auto space-y-2.5 text-xs sm:text-sm text-gray-300 text-left">
                    {svc.features.map((f, j) => (
                      <li key={j} className="flex items-start gap-2.5">
                        <FaCheckCircle className={`${svc.checkColor} flex-shrink-0 mt-0.5`} aria-hidden="true" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>

          {/* CTA Banner */}
          <div
            className="mt-16 sm:mt-20 rounded-2xl bg-gradient-to-r from-indigo-500/10 via-purple-500/10 to-fuchsia-500/10 border border-purple-500/25 p-8 sm:p-12 text-center"
            data-aos="fade-up"
            data-aos-duration="500"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-500/15 border border-purple-500/30 text-purple-300 text-xs font-semibold tracking-wide mb-4">
              <span className="w-1.5 h-1.5 rounded-full bg-purple-400 inline-block" />
              Let&apos;s Work Together
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-bold text-white mb-3">
              Ready to Build Something Great?
            </h2>
            <p className="text-gray-400 text-sm sm:text-base mb-8 max-w-xl mx-auto leading-relaxed">
              Let&apos;s discuss your project and create a solution that drives real results for your business.
            </p>
            <Link
              href="/Contact"
              className="group inline-flex items-center gap-2.5 px-8 py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 text-white keep-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/45 transition-all duration-300 hover:-translate-y-0.5 text-sm sm:text-base"
            >
              {t('services.getStarted')}
              <FaArrowRight className="group-hover:translate-x-1.5 transition-transform duration-300" />
            </Link>
          </div>

        </div>
      </section>
    </>
  );
}
