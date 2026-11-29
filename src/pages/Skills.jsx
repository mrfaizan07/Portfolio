import { motion } from 'framer-motion'
import skillsData from '../data/skills.json'
import SEO from '../components/SEO'
import * as FaIcons from 'react-icons/fa'
import * as SiIcons from 'react-icons/si'
import * as TbIcons from 'react-icons/tb'
import * as GiIcons from 'react-icons/gi'
import * as BsIcons from 'react-icons/bs'
import * as IoIcons from 'react-icons/io5'
import * as DiIcons from 'react-icons/di'

const IconLoader = ({ iconName }) => {
  const IconComponent =
    FaIcons[iconName] ||
    SiIcons[iconName] ||
    TbIcons[iconName] ||
    GiIcons[iconName] ||
    BsIcons[iconName] ||
    IoIcons[iconName] ||
    DiIcons[iconName] ||
    FaIcons.FaCode
  return <IconComponent size={20} className="text-brand-primary" />
}

const SkillBar = ({ name, level, icon, delay }) => (
  <motion.div
    initial={{ opacity: 0, y: 18 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-30px' }}
    transition={{ duration: 0.4, delay }}
    className="glass-card glass-card-hover p-5 group"
  >
    <div className="flex justify-between items-center mb-3.5">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-brand-primary/10 border border-brand-primary/20 flex items-center justify-center group-hover:scale-110 group-hover:bg-brand-primary/15 transition-all duration-300">
          <IconLoader iconName={icon} />
        </div>
        <span className="font-semibold text-white group-hover:text-brand-primary transition-colors">
          {name}
        </span>
      </div>
      <span className="text-sm font-bold text-brand-secondary tabular-nums">{level}%</span>
    </div>

    <div className="h-2 w-full bg-dark-bg/90 rounded-full overflow-hidden border border-white/5">
      <motion.div
        initial={{ width: 0 }}
        whileInView={{ width: `${level}%` }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.9, delay: delay + 0.1, ease: [0.22, 1, 0.36, 1] }}
        className="h-full bg-gradient-to-r from-brand-primary via-brand-secondary to-brand-accent rounded-full shadow-[0_0_12px_rgba(0,245,255,0.45)]"
      />
    </div>
  </motion.div>
)

const Skills = () => {
  return (
    <>
      <SEO
        title="Skills | Mohd Faizan Software Developer Skills"
        description="See Mohd Faizan's software developer skills in React, Node.js, MongoDB, Python, machine learning, AI, data science, frontend development, backend development and full stack engineering."
        keywords="Mohd Faizan skills, Mohd Faizan developer skills, MohdFaizan07, faizan061, mrfaizan123, mohd faizan dev, Faizan07, mrfaizan07, software developer skills, Integral University developer skills, Sitapur software developer skills, Biswan software developer skills, React Developer, MERN Stack Developer, Python Developer, Machine Learning, AI Developer, Data Science, Full Stack Engineer"
        path="/skills"
      />

      <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-20 max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-page-title font-bold mb-4 font-heading text-white"
          >
            My <span className="text-gradient">Skills</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-text-muted max-w-2xl mx-auto text-base sm:text-lg"
          >
            A comprehensive overview of my technical expertise, ranging from modern web development to advanced machine learning concepts.
          </motion.p>
        </div>

        <div className="space-y-14">
          {skillsData.map((category, catIndex) => (
            <section key={catIndex}>
              <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <span className="w-1.5 h-6 rounded-full bg-brand-accent" />
                {category.category}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar
                    key={skillIndex}
                    name={skill.name}
                    level={skill.level}
                    icon={skill.icon}
                    delay={skillIndex * 0.05}
                  />
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </>
  )
}

export default Skills
