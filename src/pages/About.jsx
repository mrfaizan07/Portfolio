import { motion } from 'framer-motion'
import SEO from '../components/SEO'
import SmartImage from '../components/SmartImage'

const TimelineItem = ({ year, title, subtitle, desc, delay }) => (
  <motion.div
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: '-50px' }}
    transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
    className="relative pl-7 sm:pl-8 pb-6 border-l border-white/10 last:pb-0"
  >
    <div className="absolute left-[-7px] top-1.5 w-3.5 h-3.5 rounded-full bg-brand-primary ring-4 ring-brand-primary/20 shadow-[0_0_12px_rgba(0,245,255,0.8)]" />
    <div className="glass-card glass-card-hover p-5">
      <span className="inline-block px-2.5 py-0.5 rounded-full bg-brand-secondary/15 border border-brand-secondary/30 text-brand-secondary font-bold text-xs tracking-wider uppercase mb-2">
        {year}
      </span>
      <h3 className="text-lg font-bold text-white">{title}</h3>
      <h4 className="text-sm text-brand-accent font-medium mt-0.5">{subtitle}</h4>
      <p className="mt-2.5 text-text-muted text-sm sm:text-base leading-relaxed">{desc}</p>
    </div>
  </motion.div>
)

const About = () => {
  return (
    <>
      <SEO
        title="About Mohd Faizan | Integral University Software Developer"
        description="Learn about Mohd Faizan, a software developer, full stack developer and AI/ML enthusiast connected with Integral University, serving Lucknow, Sitapur and Biswan with React, Python and MERN stack skills."
        keywords="About Mohd Faizan, Mohd Faizan developer, MohdFaizan07, faizan061, mrfaizan123, mohd faizan dev, Faizan07, mrfaizan07, Integral University developer, Integral University software developer, Sitapur software developer, Biswan software developer, Full Stack Developer Lucknow, AI ML Developer India, React Developer, Python Developer"
        path="/about"
      />

      <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-20 max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="mb-16 sm:mb-20 grid lg:grid-cols-12 gap-8 lg:gap-12 items-center"
        >
          <div className="lg:col-span-5 relative group flex justify-center">
            <div className="absolute inset-0 bg-gradient-to-tr from-brand-primary to-brand-secondary opacity-25 blur-3xl group-hover:opacity-45 transition-opacity duration-700 rounded-full scale-90" />
            <div className="relative w-full max-w-xs sm:max-w-sm aspect-[4/5] rounded-3xl p-[2px] bg-gradient-to-b from-white/25 via-white/10 to-transparent shadow-2xl z-10">
              <div className="relative w-full h-full rounded-[22px] overflow-hidden bg-dark-bg">
                <SmartImage
                  src="/profile.jpg"
                  alt="Mohd Faizan"
                  eager
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  fallbackNode={
                    <div className="absolute inset-0 bg-dark-bg/80 backdrop-blur-md flex flex-col items-center justify-center text-center p-6 border border-dashed border-white/20 rounded-[22px]">
                      <span className="text-4xl mb-4">📸</span>
                      <p className="text-text-muted text-sm">
                        Place <code className="text-brand-primary font-bold">profile.jpg</code>
                        <br />
                        in your public folder
                      </p>
                    </div>
                  }
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <h1 className="text-page-title font-bold mb-5 sm:mb-6 font-heading text-white text-center lg:text-left">
              About <span className="text-gradient">Me</span>
            </h1>
            <div className="glass-card p-6 sm:p-8 rounded-3xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-36 h-36 bg-brand-primary/10 rounded-bl-full transition-transform duration-500 group-hover:scale-110 pointer-events-none" />
              <p className="text-base sm:text-lg text-text-muted leading-relaxed mb-4 relative z-10">
                Hi, I&apos;m <strong className="text-white">Mohd Faizan</strong> — a Software Developer, Full Stack Developer, and Machine Learning enthusiast currently pursuing my Master of Computer Applications (MCA) at Integral University.
              </p>
              <p className="text-base sm:text-lg text-text-muted leading-relaxed relative z-10 mb-6">
                I build responsive, intelligent web applications for users and businesses across Lucknow, Sitapur, and Biswan. My goal is to create scalable software solutions that merge modern web technologies with artificial intelligence.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 relative z-10 pt-5 border-t border-white/10">
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-primary font-semibold">Current</span>
                  <span className="text-sm font-medium text-white">MCA 1st Year &bull; Integral University</span>
                </div>
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10">
                  <span className="block text-[11px] uppercase tracking-wider text-brand-accent font-semibold">BCA (2026)</span>
                  <span className="text-sm font-medium text-white">Completed &bull; 9.4 CGPA</span>
                </div>
                <a
                  href="https://recursor.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.04] hover:bg-brand-primary/10 border border-white/10 hover:border-brand-primary/40 transition-colors"
                >
                  <span className="block text-[11px] uppercase tracking-wider text-brand-primary font-semibold">CEO &amp; Founder</span>
                  <span className="text-sm font-medium text-white">Recursor Technology (recursor.in)</span>
                </a>
                <a
                  href="https://bytesoft.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3 rounded-xl bg-white/[0.04] hover:bg-brand-secondary/10 border border-white/10 hover:border-brand-secondary/40 transition-colors"
                >
                  <span className="block text-[11px] uppercase tracking-wider text-brand-secondary font-semibold">Previous Venture</span>
                  <span className="text-sm font-medium text-white">ByteSoft (bytesoft.in)</span>
                </a>
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-12">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 font-heading text-white flex items-center gap-3">
              <span className="w-1.5 h-7 rounded-full bg-brand-primary" />
              Education
            </h2>
            <div className="ml-2">
              <TimelineItem
                year="2023-2026"
                title="Bachelor of Computer Applications"
                subtitle="Integral University, Lucknow"
                desc="Completed BCA in 2026 with a 9.4 CGPA, focusing on data structures, algorithms, and software engineering."
                delay={0.05}
              />
              <TimelineItem
                year="Present (1st Year)"
                title="Master of Computer Application"
                subtitle="Integral University, Lucknow"
                desc="Currently in MCA 1st Year, focusing on Advanced Data Structures, Algorithms, AI, and Software Engineering."
                delay={0.1}
              />
              <TimelineItem
                year="2025"
                title="Data Science Training"
                subtitle="Oracle & Internshala"
                desc="Completed comprehensive data science training covering Python, SQL, data analysis, and machine learning."
                delay={0.15}
              />
            </div>
          </div>

          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-6 sm:mb-8 font-heading text-white flex items-center gap-3">
              <span className="w-1.5 h-7 rounded-full bg-brand-secondary" />
              Experience
            </h2>
            <div className="ml-2">
              <TimelineItem
                year="2025"
                title="Python for Data Science"
                subtitle="IBM"
                desc="Specialized training in Python programming for data science applications and analysis."
                delay={0.05}
              />
              <TimelineItem
                year="2026"
                title="Frontend Developer"
                subtitle="Weproztech"
                desc="Completed virtual internship focusing on  modern web technologies, UI/UX design, and responsive web development."
                delay={0.1}
              />
              <TimelineItem
                year="2026-Ongoing"
                title="Software Developer"
                subtitle="Integral University, Lucknow"
                desc="Developing Full Stack Projects, with maintaining the large dataset and improving my AI and web development skills."
                delay={0.15}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default About
