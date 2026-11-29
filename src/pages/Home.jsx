import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaEnvelope, FaArrowRight, FaExternalLinkAlt } from 'react-icons/fa'
import SEO from '../components/SEO'
import SmartImage from '../components/SmartImage'
import projectsData from '../data/projects.json'

const TypewriterText = ({ text }) => {
  return (
    <span className="inline-flex items-center">
      <span>
        {text.split('').map((char, index) => (
          <motion.span
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.04, delay: 0.25 + index * 0.035 }}
          >
            {char}
          </motion.span>
        ))}
      </span>
      <motion.span
        aria-hidden="true"
        animate={{ opacity: [1, 0, 1] }}
        transition={{ duration: 0.9, repeat: Infinity, ease: 'linear' }}
        className="ml-1 inline-block w-[2px] h-[1.05em] bg-brand-primary align-middle"
      />
    </span>
  )
}

const Home = () => {
  const [visitors, setVisitors] = useState(1342) // Simulated visitor counter

  const profilePageSchema = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    name: 'Mohd Faizan Portfolio',
    url: 'https://mohd-faizan-phpq.onrender.com',
    mainEntity: {
      '@type': 'Person',
      name: 'Mohd Faizan',
      alternateName: [
        'Mohd Faizan Developer',
        'Mohd Faizan Portfolio',
        'MohdFaizan07',
        'faizan061',
        'mrfaizan123',
        'mohd faizan dev',
        'Faizan07',
        'mrfaizan07',
        'Integral University Developer',
        'Sitapur Software Developer',
        'Biswan Software Developer',
      ],
      jobTitle: 'Full Stack Developer and AI/ML Developer',
      description:
        'Full Stack Developer and Machine Learning enthusiast building React, MERN stack, Python, and AI-powered web applications from Lucknow, Sitapur, and Biswan, Uttar Pradesh, India.',
      image: 'https://mohd-faizan-phpq.onrender.com/profile.jpg',
      sameAs: [
        'https://github.com/mrfaizan07',
        'https://www.linkedin.com/in/mohd-faizan-05a435309/',
      ],
    },
  }

  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.7) {
        setVisitors(v => v + 1)
      }
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <>
      <SEO
        title="Mohd Faizan Portfolio | Software Developer, Full Stack Developer and AI/ML Engineer"
        description="Official portfolio of Mohd Faizan, a software developer and full stack developer connected with Integral University. Explore MERN, React, Python, AI/ML projects from Lucknow, Sitapur and Biswan."
        keywords="Mohd Faizan, Mohd Faizan Portfolio, Mohd Faizan Developer, MohdFaizan07, Faizan07, mrfaizan07, faizan061, mrfaizan123, mohd faizan dev, Mohd Faizan Software Developer, software developer, Integral University developer, Integral University software developer, Sitapur software developer, Biswan software developer, Full Stack Developer, React Developer, MERN Stack Developer, AI ML Developer"
        path="/"
        schema={[profilePageSchema]}
      />

      <div className="relative flex flex-col items-center overflow-hidden">
        {/* ================= HERO SECTION ================= */}
        <section className="relative w-full min-h-[calc(100dvh-5rem)] flex flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-16 text-center">
          {/* Animated Background blobs */}
          <div className="absolute top-1/4 left-1/4 w-64 sm:w-72 h-64 sm:h-72 bg-brand-primary/15 rounded-full mix-blend-screen filter blur-[90px] animate-blob pointer-events-none" />
          <div className="absolute top-1/3 right-1/4 w-64 sm:w-72 h-64 sm:h-72 bg-brand-secondary/15 rounded-full mix-blend-screen filter blur-[90px] animate-blob animation-delay-2000 pointer-events-none" />
          <div className="absolute -bottom-8 left-1/3 w-64 sm:w-72 h-64 sm:h-72 bg-brand-accent/15 rounded-full mix-blend-screen filter blur-[90px] animate-blob animation-delay-4000 pointer-events-none" />

          <div className="z-10 max-w-4xl mx-auto space-y-6 sm:space-y-7">
            <motion.div
              initial={{ opacity: 0, scale: 0.88 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-32 h-32 sm:w-36 sm:h-36 mx-auto mb-2 sm:mb-4 group"
            >
              <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent opacity-60 blur-md group-hover:opacity-90 transition-opacity duration-500" />
              <div className="relative w-full h-full rounded-full p-[3px] bg-gradient-to-tr from-brand-primary via-brand-secondary to-brand-accent">
                <div className="w-full h-full rounded-full overflow-hidden bg-dark-bg relative">
                  <SmartImage
                    src="/profile.jpg"
                    alt="Mohd Faizan"
                    fallback="👨‍💻"
                    eager
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                </div>
              </div>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="text-hero-title font-bold text-white"
            >
              Hi, I&apos;m <span className="text-gradient">Mohd Faizan</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
              className="text-hero-subtitle text-text-muted font-medium min-h-[2.75rem]"
            >
              I build <span className="text-white font-semibold"><TypewriterText text="Intelligent AI Web Apps" /></span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="text-base sm:text-lg text-text-muted max-w-2xl mx-auto leading-relaxed px-2"
            >
              Software Developer, Full Stack Developer, and Machine Learning enthusiast connected with Integral University, crafting modern digital experiences across Lucknow, Sitapur, and Biswan.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-col sm:flex-row flex-wrap justify-center items-center gap-3.5 sm:gap-4 pt-2"
            >
              <Link
                to="/projects"
                role="button"
                className="btn-premium w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-full bg-gradient-to-r from-brand-primary to-brand-accent text-dark-bg font-bold shadow-[0_0_25px_rgba(0,245,255,0.35)] hover:shadow-[0_0_35px_rgba(0,245,255,0.55)]"
              >
                View Projects <FaArrowRight size={14} />
              </Link>
              <Link
                to="/contact"
                role="button"
                className="btn-premium w-full sm:w-auto min-h-[48px] inline-flex items-center justify-center px-8 py-3.5 rounded-full glass-card border border-white/15 text-white font-medium hover:bg-white/10 hover:border-white/25"
              >
                Let&apos;s Talk
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="flex justify-center gap-4 pt-3 text-xl text-text-muted"
            >
              <a
                href="https://github.com/mrfaizan07"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="min-w-[46px] min-h-[46px] flex items-center justify-center rounded-full glass-card hover:text-brand-primary hover:border-brand-primary/40 hover:-translate-y-1 active:scale-95 transition-all duration-300"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/mohd-faizan-05a435309/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="min-w-[46px] min-h-[46px] flex items-center justify-center rounded-full glass-card hover:text-brand-secondary hover:border-brand-secondary/40 hover:-translate-y-1 active:scale-95 transition-all duration-300"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:umohdfaizan@gmail.com"
                aria-label="Email"
                className="min-w-[46px] min-h-[46px] flex items-center justify-center rounded-full glass-card hover:text-brand-accent hover:border-brand-accent/40 hover:-translate-y-1 active:scale-95 transition-all duration-300"
              >
                <FaEnvelope />
              </a>
            </motion.div>
          </div>
        </section>

        {/* ================= QUICK STATS SECTION ================= */}
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              { label: 'Total Projects', value: '8+' },
              { label: 'Technologies', value: '10+' },
              { label: 'Certificates', value: '4' },
              { label: 'Unique Visitors', value: visitors },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.4, delay: i * 0.07 }}
                className="glass-card glass-card-hover p-5 sm:p-6 text-center relative overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-brand-primary/70 to-transparent opacity-70" />
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-white mb-1.5 tabular-nums">
                  {stat.value}
                </h3>
                <p className="text-xs sm:text-sm text-brand-primary uppercase tracking-wider font-medium">
                  {stat.label}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ================= FEATURED PROJECTS PREVIEW ================= */}
        <section className="w-full max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
          <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end mb-10 sm:mb-12 gap-4">
            <div>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold font-heading text-white mb-2">
                Featured <span className="text-brand-secondary">Projects</span>
              </h2>
              <p className="text-text-muted text-sm sm:text-base">Some of my most recent and impactful work.</p>
            </div>
            <Link
              to="/projects"
              className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full glass-card text-sm text-brand-primary hover:text-white hover:border-brand-primary/40 active:scale-95 transition-all font-medium"
            >
              View All <FaArrowRight size={13} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {projectsData.filter(p => p.featured).slice(0, 2).map((project, i) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.45, delay: i * 0.1 }}
                className="glass-card glass-card-hover overflow-hidden group flex flex-col"
              >
                <div className="relative aspect-video overflow-hidden bg-dark-bg">
                  <SmartImage
                    src={project.image}
                    alt={project.title}
                    fallback="💻"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-bg via-dark-bg/30 to-transparent opacity-90 pointer-events-none" />
                  <span className="absolute top-3.5 right-3.5 px-3 py-1 text-xs font-bold rounded-full bg-brand-secondary/90 text-white backdrop-blur-md border border-white/15">
                    {Array.isArray(project.category) ? project.category.join(' • ') : project.category}
                  </span>
                </div>

                <div className="p-5 sm:p-7 flex flex-col flex-grow relative -mt-6 z-10">
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-2 group-hover:text-brand-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-muted text-sm sm:text-base leading-relaxed line-clamp-2 mb-5 flex-grow">
                    {project.description}
                  </p>

                  {project.tech && (
                    <div className="flex flex-wrap gap-2 mb-5">
                      {project.tech.slice(0, 4).map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 text-xs font-medium text-brand-accent bg-brand-accent/10 border border-brand-accent/20 rounded-md"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-4 border-t border-white/10 text-sm font-medium">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 py-1 text-text-muted hover:text-white transition-colors"
                      >
                        <FaGithub /> Source
                      </a>
                    )}
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 py-1 text-brand-primary hover:text-brand-accent transition-colors ml-auto"
                      >
                        Live Demo <FaExternalLinkAlt size={12} />
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-8 text-center md:hidden">
            <Link
              to="/projects"
              className="btn-premium inline-flex items-center justify-center gap-2 min-h-[44px] text-brand-primary font-medium glass-card border border-brand-primary/30 px-6 py-2.5 rounded-full"
            >
              View All Projects <FaArrowRight size={13} />
            </Link>
          </div>
        </section>
      </div>
    </>
  )
}

export default Home
