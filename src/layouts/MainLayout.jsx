import { Outlet, Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaEnvelope } from 'react-icons/fa'
import Navbar from '../components/Navbar'

const MainLayout = () => {
  return (
    <div className="relative min-h-screen flex flex-col">
      {/* Ambient Background Canvas */}
      <div className="fixed inset-0 z-[-1] bg-dark-bg overflow-hidden pointer-events-none">
        <div
          className="absolute inset-0 bg-grid-pattern opacity-80"
          style={{
            maskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 80% 60% at 50% 0%, #000 40%, transparent 100%)',
          }}
        />
        <div className="absolute -top-24 left-1/4 w-[28rem] h-[28rem] bg-brand-primary/10 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 -right-24 w-[26rem] h-[26rem] bg-brand-secondary/12 rounded-full blur-[130px]" />
        <div className="absolute -bottom-32 left-1/3 w-[24rem] h-[24rem] bg-brand-accent/8 rounded-full blur-[130px]" />
      </div>

      <Navbar />

      <main className="flex-grow pt-20">
        <Outlet />
      </main>

      <footer className="relative mt-auto border-t border-white/10 bg-dark-bg/60 backdrop-blur-md">
        <div className="container mx-auto px-6 md:px-12 py-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-text-muted">
          <p>&copy; {new Date().getFullYear()} Mohd Faizan. All Rights Reserved.</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a
              href="https://recursor.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-primary transition-colors"
            >
              Recursor Technology
            </a>
            <a
              href="https://bytesoft.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-brand-secondary transition-colors"
            >
              ByteSoft
            </a>
            <Link to="/projects" className="hover:text-white transition-colors">
              Projects
            </Link>
            <Link to="/contact" className="hover:text-white transition-colors">
              Contact
            </Link>
            <div className="h-4 w-px bg-white/10" aria-hidden="true" />
            <div className="flex items-center gap-4 text-base">
              <a
                href="https://github.com/mrfaizan07"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="hover:text-brand-primary transition-colors"
              >
                <FaGithub />
              </a>
              <a
                href="https://www.linkedin.com/in/mohd-faizan-05a435309/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="hover:text-brand-secondary transition-colors"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:umohdfaizan@gmail.com"
                aria-label="Email"
                className="hover:text-brand-accent transition-colors"
              >
                <FaEnvelope />
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default MainLayout
