"use client";
import { useState } from 'react';
import { FaHtml5, FaSearch, FaShareAlt, FaChevronDown, FaRobot, FaPlug, FaPalette } from 'react-icons/fa';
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
      case 'expert':       return 'text-emerald-400 bg-emerald-500/8 border-emerald-500/20';
      case 'advanced':     return 'text-blue-400 bg-blue-500/8 border-blue-500/20';
      case 'intermediate': return 'text-amber-400 bg-amber-500/8 border-amber-500/20';
      default:             return 'text-white/30 bg-white/5 border-white/10';
    }
  };

  return (
    <div
      className="group flex flex-col items-center p-4 rounded-lg border border-white/[0.06] bg-white/[0.02] hover:bg-white/[0.04] hover:border-white/10 transition-all duration-200 cursor-default"
      data-aos={dataAos}
      data-aos-delay={dataAosDelay}
    >
      <div aria-hidden="true" className={`w-8 h-8 rounded-lg ${colorClass} flex items-center justify-center mb-2.5 transition-transform duration-200 group-hover:scale-110 opacity-90`}>
        <div className="w-4 h-4 text-white">{svgIcon}</div>
      </div>
      <h3 className="text-xs font-medium text-white/60 group-hover:text-white/80 text-center leading-tight mb-1.5 transition-colors duration-200">{title}</h3>
      {level && (
        <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold border ${getLevelStyle(level)}`}>
          {level}
        </span>
      )}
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
      <div className="max-w-5xl mx-auto px-5 sm:px-8 py-16 sm:py-20">

        {/* Header */}
        <div className="mb-12" data-aos="fade-up" data-aos-duration="500">
          <p className="text-xs font-mono text-violet-400 mb-3 tracking-widest uppercase">{t('skills.technical')}</p>
          <h1 className="text-3xl sm:text-4xl font-serif font-bold text-white mb-3">{t('skills.title')}</h1>
          <p className="text-white/45 max-w-xl leading-relaxed text-sm sm:text-base">{t('skills.subtitle')}</p>
        </div>

        {/* Toggle All */}
        <div className="mb-8">
          <button
            onClick={toggleAllCategories}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-white/[0.08] bg-white/[0.03] hover:bg-white/[0.05] hover:border-white/15 text-white/50 hover:text-white/80 text-xs font-medium transition-all duration-200"
          >
            {allExpanded ? t('skills.collapseAll') : t('skills.expandAll')}
            <FaChevronDown className={`w-3 h-3 transition-transform duration-200 ${allExpanded ? 'rotate-180' : ''}`} />
          </button>
        </div>

        {/* Categories */}
        <div className="space-y-2">
          {Object.entries(skillsData).map(([category, skills]) => (
            <div key={category} className="rounded-xl border border-white/[0.07] overflow-hidden hover:border-white/10 transition-all duration-200">
              <button
                onClick={() => toggleCategory(category)}
                aria-expanded={expandedCategories[category]}
                className="w-full px-5 py-4 flex items-center justify-between hover:bg-white/[0.02] transition-colors duration-200 group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <h2 className="text-sm font-semibold text-white/70 group-hover:text-white/90 transition-colors duration-200">
                    {getCategoryTranslation(category)}
                  </h2>
                  <span className="px-2 py-0.5 bg-white/[0.05] text-white/30 rounded text-xs">
                    {skills.length}
                  </span>
                </div>
                <FaChevronDown className={`w-3 h-3 text-white/25 group-hover:text-white/50 transition-all duration-200 flex-shrink-0 ${expandedCategories[category] ? 'rotate-180' : ''}`} />
              </button>
              <div className={`transition-all duration-400 ease-in-out ${expandedCategories[category] ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
                <div className="px-4 pb-4 pt-1 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-2 border-t border-white/[0.05]">
                  {skills.map((skill, index) => (
                    <SkillCard
                      key={skill.title}
                      title={skill.title}
                      skillKey={skill.key}
                      colorClass={skill.colorClass}
                      svgIcon={skill.svgIcon}
                      level={skill.level}
                      dataAos="fade-up"
                      dataAosDelay={`${(index % 5) * 40}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
