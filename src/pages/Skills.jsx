import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaReact, FaNodeJs, FaPython, FaDatabase, FaCode } from 'react-icons/fa'
import { SiMongodb, SiFastapi, SiPandas, SiMysql } from 'react-icons/si'
import { GiBrain } from 'react-icons/gi'
import { BsRobot } from 'react-icons/bs'
import skillsData from '../data/skills.json'
import SEO from '../components/SEO'

const ICON_MAP = {
  FaReact,
  FaNodeJs,
  FaPython,
  SiMysql,
  SiMongodb,
  SiFastapi,
  GiBrain,
  BsRobot,
  FaDatabase,
  SiPandas,
}

const CATEGORY_META = {
  'Full Stack & Databases': {
    subtitle: 'Web Applications, APIs & Data Storage',
    accent: 'text-brand-primary',
    border: 'border-brand-primary/25',
    bg: 'bg-brand-primary/10',
    dot: 'bg-brand-primary',
    topBar: 'via-brand-primary/70',
  },
  'AI & Machine Learning': {
    subtitle: 'Models, Pipelines & GenAI',
    accent: 'text-brand-accent',
    border: 'border-brand-accent/25',
    bg: 'bg-brand-accent/10',
    dot: 'bg-brand-accent',
    topBar: 'via-brand-accent/70',
  },
}

const IconLoader = ({ iconName, className }) => {
  const IconComponent = ICON_MAP[iconName] || FaCode
  return <IconComponent size={20} className={className} />
}

const SkillItem = ({ name, icon, style, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 12 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-20px' }}
    transition={{ duration: 0.3, delay, ease: [0.22, 1, 0.36, 1] }}
    className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-white/[0.03] hover:bg-white/[0.07] border border-white/[0.07] hover:border-white/20 transition-all duration-200 group"
  >
    <div
      className={`w-10 h-10 rounded-xl ${style.bg} border ${style.border} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform duration-200`}
    >
      <IconLoader iconName={icon} className={style.accent} />
    </div>
    <span className="font-medium text-sm sm:text-base text-white group-hover:text-brand-primary transition-colors truncate">
      {name}
    </span>
  </motion.div>
)

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All')
  const filterTabs = ['All', ...skillsData.map((c) => c.category)]

  const visibleCategories =
    activeCategory === 'All'
      ? skillsData
      : skillsData.filter((c) => c.category === activeCategory)

  const isSingleView = activeCategory !== 'All'

  return (
    <>
      <SEO
        title="Skills | Mohd Faizan Software Developer Skills"
        description="See Mohd Faizan's software developer skills in React, Node.js, MySQL, MongoDB, Python, FastAPI, machine learning, AI, LLMs, and RAG."
        keywords="Mohd Faizan skills, Mohd Faizan developer skills, React Developer, Node.js, MySQL, MongoDB, Python, FastAPI, Machine Learning, LLMs, RAG, Full Stack Engineer"
        path="/skills"
      />

      <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-20 max-w-6xl">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <motion.h1
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-page-title font-bold mb-4 font-heading text-white"
          >
            Technical <span className="text-gradient">Skills</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-text-muted max-w-2xl mx-auto text-base sm:text-lg mb-8"
          >
            A comprehensive overview of my technical expertise, ranging from full-stack web engineering to machine learning and AI systems.
          </motion.p>

          {/* Category Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.15 }}
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
          >
            {filterTabs.map((tab) => {
              const isActive = activeCategory === tab
              return (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setActiveCategory(tab)}
                  className={`relative px-4 sm:px-6 py-2 min-h-[40px] rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-dark-bg' : 'text-text-muted hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="skills-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent shadow-[0_0_20px_rgba(0,245,255,0.3)]"
                    />
                  )}
                  <span className="relative z-10">{tab}</span>
                </button>
              )
            })}
          </motion.div>
        </div>

        {/* Clean 2-Column Domain Grid (or Centered Single Domain) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className={
              isSingleView
                ? 'max-w-3xl mx-auto'
                : 'grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch'
            }
          >
            {visibleCategories.map((category) => {
              const style =
                CATEGORY_META[category.category] || CATEGORY_META['Full Stack & Databases']
              return (
                <section
                  key={category.category}
                  className="glass-card glass-card-hover p-6 sm:p-7 rounded-3xl relative overflow-hidden"
                >
                  <div
                    className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent ${style.topBar} to-transparent`}
                  />

                  <div className="mb-5 pb-4 border-b border-white/10">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <div className="flex items-center gap-2.5">
                        <span className={`w-2.5 h-2.5 rounded-full ${style.dot}`} />
                        <h2 className="text-lg sm:text-xl font-bold text-white font-heading">
                          {category.category}
                        </h2>
                      </div>
                      <span className="text-xs font-medium text-text-muted px-2.5 py-0.5 rounded-full bg-white/[0.04] border border-white/10">
                        {category.skills.length}
                      </span>
                    </div>
                    <p className="text-xs text-text-muted pl-5">{style.subtitle}</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {category.skills.map((skill, skillIndex) => (
                      <SkillItem
                        key={skill.name}
                        name={skill.name}
                        icon={skill.icon}
                        style={style}
                        delay={skillIndex * 0.04}
                      />
                    ))}
                  </div>
                </section>
              )
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </>
  )
}

export default Skills
