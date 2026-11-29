import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
import SEO from '../components/SEO'
import SmartImage from '../components/SmartImage'
import projectsData from '../data/projects.json'

const Projects = () => {
  const [filter, setFilter] = useState('All')
  const categories = ['All', 'Full Stack', 'AI & ML']

  const filteredProjects = filter === 'All'
    ? projectsData
    : projectsData.filter(p => {
        const cat = Array.isArray(p.category) ? p.category : [p.category]
        if (filter === 'AI & ML') {
          return cat.includes('AI') || cat.includes('ML')
        }
        return cat.includes(filter)
      })

  const projectsSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mohd Faizan Portfolio Projects',
    itemListElement: projectsData.map((project, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'CreativeWork',
        name: project.title,
        description: project.description,
        image: `https://mohd-faizan-phpq.onrender.com${project.image}`,
        url: project.demo || project.github || 'https://mohd-faizan-phpq.onrender.com/projects',
        creator: {
          '@type': 'Person',
          name: 'Mohd Faizan',
        },
        keywords: project.tech.join(', '),
      },
    })),
  }

  return (
    <>
      <SEO
        title="Projects | Mohd Faizan Portfolio and Software Developer Work"
        description="Explore Mohd Faizan's portfolio projects, including MERN stack apps, React websites, AI tools, machine learning systems, e-commerce platforms, uptime monitoring tools and client websites."
        keywords="Mohd Faizan projects, Mohd Faizan portfolio projects, Mohd Faizan developer, MohdFaizan07 projects, faizan061, mrfaizan123, mohd faizan dev, Faizan07 portfolio, mrfaizan07 GitHub, software developer projects, Integral University developer projects, Sitapur software developer portfolio, Biswan software developer portfolio, MERN stack projects, React projects, AI projects, Machine Learning projects, Pinglix, Campus Quest"
        path="/projects"
        schema={[projectsSchema]}
      />

      <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-20 max-w-7xl">
        <div className="flex flex-col items-center mb-12 sm:mb-14 text-center">
          <motion.h1
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-page-title font-bold mb-4 sm:mb-5 font-heading text-white"
          >
            Featured <span className="text-gradient">Projects</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1, duration: 0.45 }}
            className="text-text-muted max-w-2xl mx-auto mb-8 sm:mb-10 text-base sm:text-lg"
          >
            A showcase of my recent work, blending design, robust engineering, and artificial intelligence to solve complex problems.
          </motion.p>

          {/* Animated Filter Tabs */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.45 }}
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md"
          >
            {categories.map((cat) => {
              const isActive = filter === cat
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`relative px-5 sm:px-7 py-2 min-h-[40px] rounded-full text-sm font-semibold transition-colors duration-200 cursor-pointer ${
                    isActive ? 'text-dark-bg' : 'text-text-muted hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      className="absolute inset-0 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent shadow-[0_0_20px_rgba(0,245,255,0.35)]"
                    />
                  )}
                  <span className="relative z-10">{cat}</span>
                </button>
              )
            })}
          </motion.div>
        </div>

        <motion.div
          layout
          className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 lg:gap-10"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => {
              const isAIML = Array.isArray(project.category)
                ? (project.category.includes('AI') || project.category.includes('ML'))
                : (project.category === 'AI' || project.category === 'ML')
              const displayCat = isAIML
                ? 'AI & ML'
                : (Array.isArray(project.category) ? project.category.join(', ') : project.category)

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, delay: idx * 0.05, ease: [0.22, 1, 0.36, 1] }}
                  className="group relative rounded-3xl overflow-hidden glass-card glass-card-hover flex flex-col h-full"
                >
                  {/* Image Section */}
                  <div className="relative w-full aspect-video overflow-hidden bg-black/40">
                    <SmartImage
                      src={project.image}
                      alt={project.title}
                      fallback="🖼️"
                      className="w-full h-full object-cover transform transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/25 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />

                    <div className="absolute top-3.5 right-3.5 z-10">
                      <span className="px-3.5 py-1 text-xs font-bold rounded-full bg-brand-primary/90 text-dark-bg backdrop-blur-md shadow-[0_0_15px_rgba(0,245,255,0.3)]">
                        {displayCat}
                      </span>
                    </div>
                  </div>

                  {/* Content Section */}
                  <div className="p-5 sm:p-7 md:p-8 flex flex-col flex-grow relative z-10 -mt-6">
                    <h3 className="text-xl sm:text-2xl font-bold text-white mb-2.5 group-hover:text-brand-primary transition-colors duration-300 font-heading">
                      {project.title}
                    </h3>
                    <p className="text-text-muted text-sm sm:text-base leading-relaxed mb-6 flex-grow">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tech.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-lg"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-4 border-t border-white/10">
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-premium flex items-center justify-center gap-2 w-full min-h-[44px] py-2.5 rounded-xl text-sm font-semibold text-white bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20"
                        >
                          <FaGithub size={17} /> Source Code
                        </a>
                      )}
                      {project.demo && (
                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          className="btn-premium flex items-center justify-center gap-2 w-full min-h-[44px] py-2.5 rounded-xl text-sm font-bold text-dark-bg bg-gradient-to-r from-brand-primary to-brand-accent hover:shadow-[0_0_20px_rgba(0,245,255,0.4)]"
                        >
                          <FaExternalLinkAlt size={14} /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  )
}

export default Projects
