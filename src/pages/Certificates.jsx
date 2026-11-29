import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaTimes, FaExpandAlt } from 'react-icons/fa'
import SEO from '../components/SEO'
import SmartImage from '../components/SmartImage'
import certificatesData from '../data/certificates.json'

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setSelectedCert(null)
    }
    if (selectedCert) {
      window.addEventListener('keydown', handleKeyDown)
    }
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [selectedCert])

  const certificatesSchema = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: 'Mohd Faizan Certifications',
    itemListElement: certificatesData.map((cert, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      item: {
        '@type': 'EducationalOccupationalCredential',
        name: cert.title,
        credentialCategory: 'Certificate',
        recognizedBy: {
          '@type': 'Organization',
          name: cert.issuer,
        },
        dateCreated: cert.date,
      },
    })),
  }

  return (
    <>
      <SEO
        title="Certificates | Mohd Faizan Software Developer Certifications"
        description="View Mohd Faizan's professional certificates in data science, Python, software engineering, frontend development and technology training."
        keywords="Mohd Faizan certificates, Mohd Faizan developer certificates, software developer certification, Data Science certificate, Python certificate, IBM certificate, Oracle certificate, Software Engineering certificate, Frontend Developer certification"
        path="/certificates"
        schema={[certificatesSchema]}
      />

      <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-20 max-w-7xl">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-page-title font-bold mb-4 font-heading text-white"
          >
            My <span className="text-gradient">Certificates</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-text-muted max-w-2xl mx-auto text-base sm:text-lg"
          >
            Formal recognition of my skills and knowledge from industry leaders.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
          {certificatesData.map((cert, index) => (
            <motion.button
              key={cert.id}
              type="button"
              onClick={() => setSelectedCert(cert)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: index * 0.08 }}
              className="glass-card glass-card-hover group overflow-hidden text-left flex flex-col cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full bg-dark-bg overflow-hidden flex items-center justify-center">
                <SmartImage
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
                  fallbackNode={
                    <div className="absolute inset-0 bg-white/5 flex flex-col items-center justify-center text-text-muted">
                      <span className="text-4xl mb-2">🎓</span>
                      <span className="text-xs">Image missing</span>
                    </div>
                  }
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-bg/80 via-transparent to-transparent pointer-events-none" />
                <span className="absolute top-3 right-3 p-2.5 rounded-full bg-dark-bg/75 backdrop-blur-md border border-white/15 text-white/85 opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <FaExpandAlt size={12} />
                </span>
              </div>

              <div className="p-5 sm:p-6 flex flex-col flex-grow w-full">
                <h3 className="text-lg sm:text-xl font-bold text-white mb-3 group-hover:text-brand-primary transition-colors">
                  {cert.title}
                </h3>
                <div className="flex justify-between items-center text-sm text-text-muted mt-auto pt-3 border-t border-white/10">
                  <span className="text-brand-secondary font-semibold">{cert.issuer}</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-xs">
                    {cert.date}
                  </span>
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Certificate Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-3xl w-full glass-card overflow-hidden border border-white/15 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 p-4 sm:p-5 border-b border-white/10 bg-dark-bg/80">
                <div className="min-w-0">
                  <h3 className="text-base sm:text-lg font-bold text-white truncate">{selectedCert.title}</h3>
                  <p className="text-xs text-text-muted">
                    {selectedCert.issuer} &bull; {selectedCert.date}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label="Close certificate preview"
                  onClick={() => setSelectedCert(null)}
                  className="min-w-[40px] min-h-[40px] flex items-center justify-center rounded-full bg-white/5 hover:bg-white/15 text-text-muted hover:text-white transition-colors cursor-pointer shrink-0"
                >
                  <FaTimes size={16} />
                </button>
              </div>
              <div className="bg-dark-bg p-3 sm:p-4 flex items-center justify-center max-h-[75dvh]">
                <img
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  className="max-h-[68dvh] w-auto object-contain rounded-xl"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Certificates
