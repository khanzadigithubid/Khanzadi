"use client";
import { useState } from 'react';
import { FaHtml5, FaSearch, FaShareAlt, FaCode, FaChevronDown, FaRobot, FaPlug, FaPalette } from 'react-icons/fa';
import { SiTailwindcss, SiTypescript, SiNextdotjs, SiFigma, SiRedux, SiFramer, SiExpress, SiFastapi, SiPostgresql, SiMongodb, SiZapier, SiPrisma, SiMeta, SiJavascript, SiCss, SiPython, SiVuedotjs, SiLangchain, SiN8N, SiOpenrouter, SiGit, SiGithub, SiReact, SiNodedotjs, SiShopify } from 'react-icons/si';
import Breadcrumbs from '../components/Breadcrumbs';
import { useLanguage } from '../../context/LanguageContext';

interface SkillCardProps {
  title: string;
  skillKey: string;
  colorClass: string;
  svgIcon: React.ReactNode;
  dataAos?: string;
  dataAosDelay?: string;
  level?: string;
}

function SkillCard({
  title,
  colorClass,
  svgIcon,
  dataAos,
  dataAosDelay,
  level,
}: SkillCardProps) {
  const getLevelStyle = (level: string) => {
    switch (level?.toLowerCase()) {
      case 'expert':       return 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/40';
      case 'advanced':     return 'bg-blue-500/15 text-blue-300 border border-blue-500/40';
      case 'intermediate': return 'bg-amber-500/15 text-amber-300 border border-amber-500/40';
      default:             return 'bg-gray-600/40 text-gray-300 border border-gray-500/40';
    }
  };

  return (
    <div
      className="group relative bg-gray-800/80 rounded-xl shadow-md card-lift overflow-hidden border border-gray-700/80 hover:border-purple-500/60 backdrop-blur-sm"
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
    >
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/5 to-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      <div className="relative p-4 sm:p-5">
        <div className="flex flex-col items-center">
          <div aria-hidden="true" className={`p-3 sm:p-3.5 rounded-xl ${colorClass} mb-3 transition-all duration-300 group-hover:scale-110 group-hover:rotate-3 shadow-lg`}>
            {svgIcon}
          </div>
          <h3 className="text-sm sm:text-base font-semibold text-white mb-2 text-center leading-tight">{title}</h3>
          {level && (
            <span className={`px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold ${getLevelStyle(level)}`}>
              {level}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}

const skillsData = {
  Frontend: [
    {
      key: "html",
      title: "HTML5",
      colorClass: "bg-orange-500",
      svgIcon: <FaHtml5 size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "css",
      title: "CSS3",
      colorClass: "bg-blue-500",
      svgIcon: <SiCss size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "tailwind",
      title: "Tailwind CSS",
      colorClass: "bg-cyan-500",
      svgIcon: <SiTailwindcss size={28} className="text-white keep-white" />,
      level: "Expert"
    },
    {
      key: "javascript",
      title: "JavaScript",
      colorClass: "bg-yellow-500",
      svgIcon: <SiJavascript size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "react",
      title: "React.js",
      colorClass: "bg-cyan-600",
      svgIcon: <SiReact size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "vuejs",
      title: "Vue.js",
      colorClass: "bg-green-500",
      svgIcon: <SiVuedotjs size={28} className="text-white keep-white" />,
      level: "Intermediate"
    },
    {
      key: "redux",
      title: "Redux",
      colorClass: "bg-purple-600",
      svgIcon: <SiRedux size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "framerMotion",
      title: "Framer Motion",
      colorClass: "bg-pink-500",
      svgIcon: <SiFramer size={28} className="text-white keep-white" />,
      level: "Intermediate"
    }
  ],
  Backend: [
    {
      key: "typescript",
      title: "TypeScript",
      colorClass: "bg-blue-600",
      svgIcon: <SiTypescript size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "nextjs",
      title: "Next.js",
      colorClass: "bg-slate-800",
      svgIcon: <SiNextdotjs size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "nodejs",
      title: "Node.js",
      colorClass: "bg-green-600",
      svgIcon: <SiNodedotjs size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "python",
      title: "Python",
      colorClass: "bg-blue-700",
      svgIcon: <SiPython size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "express",
      title: "Express.js",
      colorClass: "bg-slate-600",
      svgIcon: <SiExpress size={28} className="text-white keep-white" />,
      level: "Intermediate"
    },
    {
      key: "fastapi",
      title: "FastAPI",
      colorClass: "bg-teal-600",
      svgIcon: <SiFastapi size={28} className="text-white keep-white" />,
      level: "Intermediate"
    },
    {
      key: "restApi",
      title: "REST API",
      colorClass: "bg-indigo-500",
      svgIcon: <FaPlug size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "postgresql",
      title: "PostgreSQL",
      colorClass: "bg-cyan-700",
      svgIcon: <SiPostgresql size={28} className="text-white keep-white" />,
      level: "Intermediate"
    },
    {
      key: "prisma",
      title: "Prisma",
      colorClass: "bg-teal-700",
      svgIcon: <SiPrisma size={28} className="text-white keep-white" />,
      level: "Intermediate"
    },
    {
      key: "mongodb",
      title: "MongoDB",
      colorClass: "bg-green-700",
      svgIcon: <SiMongodb size={28} className="text-white keep-white" />,
      level: "Intermediate"
    }
  ],
  Design: [
    {
      key: "canva",
      title: "Canva",
      colorClass: "bg-cyan-500",
      svgIcon: <FaPalette size={28} className="text-white keep-white" />,
      level: "Expert"
    },
    {
      key: "figma",
      title: "Figma",
      colorClass: "bg-purple-500",
      svgIcon: <SiFigma size={28} className="text-white keep-white" />,
      level: "Intermediate"
    }
  ],
  Tools: [
    {
      key: "aiTools",
      title: "AI Tools",
      colorClass: "bg-indigo-600",
      svgIcon: <FaRobot size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "shopify",
      title: "Shopify",
      colorClass: "bg-green-500",
      svgIcon: <SiShopify size={28} className="text-white keep-white" />,
      level: "Expert"
    }
  ],
  "AI & Automation": [
    {
      key: "openai",
      title: "OpenAI / LLMs",
      colorClass: "bg-emerald-600",
      svgIcon: <FaRobot size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "openrouter",
      title: "OpenRouter",
      colorClass: "bg-purple-500",
      svgIcon: <SiOpenrouter size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "aiAgents",
      title: "AI Agents",
      colorClass: "bg-violet-600",
      svgIcon: <FaRobot size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "chatbots",
      title: "AI Chatbots",
      colorClass: "bg-cyan-500",
      svgIcon: <FaRobot size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "langchain",
      title: "LangChain / RAG",
      colorClass: "bg-sky-600",
      svgIcon: <SiLangchain size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "n8n",
      title: "n8n",
      colorClass: "bg-orange-500",
      svgIcon: <SiN8N size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "zapier",
      title: "Zapier",
      colorClass: "bg-orange-600",
      svgIcon: <SiZapier size={28} className="text-white keep-white" />,
      level: "Advanced"
    }
  ],
  "Version Control": [
    {
      key: "git",
      title: "Git",
      colorClass: "bg-orange-600",
      svgIcon: <SiGit size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "github",
      title: "GitHub",
      colorClass: "bg-slate-700",
      svgIcon: <SiGithub size={28} className="text-white keep-white" />,
      level: "Advanced"
    }
  ],
  Marketing: [
    {
      key: "seo",
      title: "SEO",
      colorClass: "bg-teal-600",
      svgIcon: <FaSearch size={28} className="text-white keep-white" />,
      level: "Intermediate"
    },
    {
      key: "socialMedia",
      title: "Social Media",
      colorClass: "bg-pink-500",
      svgIcon: <FaShareAlt size={28} className="text-white keep-white" />,
      level: "Advanced"
    },
    {
      key: "metaAds",
      title: "Meta & Google Ads",
      colorClass: "bg-indigo-600",
      svgIcon: <SiMeta size={28} className="text-white keep-white" />,
      level: "Advanced"
    }
  ]
};

export default function Skills() {
  const { t } = useLanguage();
  const [expandedCategories, setExpandedCategories] = useState<Record<string, boolean>>({
    Frontend: true,
    Backend: true,
    Design: false,
    Tools: false,
    "Version Control": false,
    Marketing: false,
    "AI & Automation": false
  });

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => ({
      ...prev,
      [category]: !prev[category]
    }));
  };

  const toggleAllCategories = () => {
    const allExpanded = Object.values(expandedCategories).every(v => v);
    const newState = Object.keys(expandedCategories).reduce((acc, key) => {
      acc[key] = !allExpanded;
      return acc;
    }, {} as Record<string, boolean>);
    setExpandedCategories(newState);
  };

  const allExpanded = Object.values(expandedCategories).every(v => v);

  const getCategoryTranslation = (category: string) => {
    const categoryMap: { [key: string]: string } = {
      "Frontend": t('skills.categories.frontend'),
      "Backend": t('skills.categories.backend'),
      "Design": t('skills.categories.design'),
      "Tools": t('skills.categories.tools'),
      "Version Control": t('skills.categories.versionControl'),
      "Marketing": t('skills.categories.marketing'),
      "AI & Automation": t('skills.categories.aiAutomation')
    };
    return categoryMap[category] || category;
  };

  return (
    <>
      <Breadcrumbs />
      <section className="bg-gradient-to-b from-black to-gray-900 py-16 sm:py-20 md:py-24">
      <div className="container px-6 sm:px-8 lg:px-12 mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="text-center mb-16 sm:mb-20">
          <div className="inline-block mb-4">
            <div className="flex items-center justify-center space-x-2 text-gray-400">
              <FaCode className="text-gray-500 text-sm" />
              <span className="text-sm font-medium tracking-wide">{t('skills.technical')}</span>
            </div>
            <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 mx-auto mt-2"></div>
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-serif font-bold text-white mb-4">
            {t('skills.title')}
          </h1>
          <p className="text-lg sm:text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed">
            {t('skills.subtitle')}
          </p>
        </div>

        {/* Toggle All Button */}
        <div className="text-center mb-10 sm:mb-12 md:mb-16">
          <button
            onClick={toggleAllCategories}
            className="inline-flex items-center gap-2 px-6 py-3 sm:px-8 sm:py-3.5 rounded-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-fuchsia-500 text-white keep-white font-semibold shadow-lg shadow-purple-500/25 hover:shadow-purple-500/45 transition-all duration-300 hover:-translate-y-0.5 text-sm sm:text-base"
          >
            {allExpanded ? t('skills.collapseAll') : t('skills.expandAll')}
            <FaChevronDown className={`w-3.5 h-3.5 transition-transform duration-300 ${allExpanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Categorized Skills */}
        <div className="space-y-6 sm:space-y-8">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="bg-gray-800/60 rounded-xl sm:rounded-2xl shadow-lg overflow-hidden border border-gray-700/80 hover:border-purple-500/40 transition-all duration-300 backdrop-blur-sm">
              {/* Category Header */}
              <button
                onClick={() => toggleCategory(category)}
                aria-expanded={expandedCategories[category]}
                className="w-full px-5 py-4 sm:px-7 sm:py-5 flex items-center justify-between hover:bg-white/5 transition-colors duration-300 group"
              >
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  <div className="w-1 h-6 rounded-full bg-gradient-to-b from-indigo-400 to-purple-500 flex-shrink-0" />
                  <h2 className="text-lg sm:text-xl md:text-2xl font-semibold text-white truncate group-hover:text-purple-200 transition-colors duration-300">
                    {getCategoryTranslation(category)}
                  </h2>
                  <span className="px-2.5 py-0.5 bg-purple-500/15 text-purple-300 border border-purple-500/30 rounded-full text-xs font-semibold flex-shrink-0">
                    {skills.length} {t('skills.skillsCount')}
                  </span>
                </div>
                <FaChevronDown
                  className={`text-gray-400 group-hover:text-purple-400 text-sm flex-shrink-0 transition-all duration-300 ${expandedCategories[category] ? 'rotate-180 text-purple-400' : ''}`}
                />
              </button>

              {/* Skills Grid */}
              <div
                className={`transition-all duration-500 ease-in-out ${
                  expandedCategories[category]
                    ? 'max-h-[2000px] opacity-100'
                    : 'max-h-0 opacity-0 overflow-hidden'
                }`}
              >
                <div className="p-4 sm:p-5 md:p-6 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4 border-t border-gray-700/50">
                  {skills.map((skill, index) => (
                    <SkillCard
                      key={skill.title}
                      title={skill.title}
                      skillKey={skill.key}
                      colorClass={skill.colorClass}
                      svgIcon={skill.svgIcon}
                      level={skill.level}
                      dataAos="fade-up"
                      dataAosDelay={`${(index % 4) * 50}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </>
  );
}


