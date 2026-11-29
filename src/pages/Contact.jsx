import { useState } from 'react'
import { motion } from 'framer-motion'
import { useForm } from 'react-hook-form'
import { FaPaperPlane, FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa'
import SEO from '../components/SEO'

const ContactInfo = ({ icon, title, content, link }) => (
  <div className="glass-card glass-card-hover flex items-start gap-4 p-5 group">
    <div className="p-3.5 rounded-xl bg-brand-primary/15 border border-brand-primary/25 text-brand-primary group-hover:scale-110 transition-transform duration-300 shrink-0">
      {icon}
    </div>
    <div className="min-w-0">
      <h4 className="text-white font-semibold mb-1">{title}</h4>
      {link ? (
        <a
          href={link}
          className="text-text-muted hover:text-brand-primary transition-colors text-sm sm:text-base break-all"
        >
          {content}
        </a>
      ) : (
        <p className="text-text-muted text-sm sm:text-base">{content}</p>
      )}
    </div>
  </div>
)

const Contact = () => {
  const { register, handleSubmit, formState: { errors }, reset } = useForm()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState(null)

  const onSubmit = async (data) => {
    setIsSubmitting(true)

    try {
      const accessKey = '50f78870-cfd6-4fba-93a1-280d79961f63'

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: data.name,
          email: data.email,
          subject: data.subject,
          message: data.message,
          from_name: 'Faizan Portfolio',
        }),
      })

      const result = await response.json()

      if (result.success) {
        setSubmitStatus('success')
        reset()
      } else {
        setSubmitStatus('error')
        console.error('Error sending email:', result)
      }
    } catch (error) {
      console.error('Network error:', error)
      setSubmitStatus('error')
    } finally {
      setIsSubmitting(false)
      setTimeout(() => setSubmitStatus(null), 5000)
    }
  }

  const contactSchema = {
    '@context': 'https://schema.org',
    '@type': 'ContactPage',
    name: 'Contact Mohd Faizan',
    url: 'https://mohd-faizan-phpq.onrender.com/contact',
    about: {
      '@type': 'Person',
      name: 'Mohd Faizan',
      email: 'mailto:umohdfaizan@gmail.com',
      telephone: '+918810743304',
      address: {
        '@type': 'PostalAddress',
        addressLocality: 'Lucknow',
        addressCountry: 'IN',
      },
    },
  }

  return (
    <>
      <SEO
        title="Contact Mohd Faizan | Hire Software Developer"
        description="Contact Mohd Faizan for software development, MERN stack applications, React websites, AI/ML solutions, consulting, internships or collaboration opportunities in Lucknow, Sitapur and Biswan."
        keywords="Contact Mohd Faizan, Hire Mohd Faizan, MohdFaizan07, faizan061, mrfaizan123, mohd faizan dev, Faizan07, mrfaizan07, Hire Software Developer, Hire Full Stack Developer, Integral University developer, Sitapur software developer, Biswan software developer, MERN Developer Lucknow, freelance React developer, AI consultant"
        path="/contact"
        schema={[contactSchema]}
      />

      <div className="container mx-auto px-4 sm:px-6 py-14 sm:py-20 max-w-6xl">
        <div className="text-center mb-12 sm:mb-16">
          <motion.h1
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="text-page-title font-bold mb-4 font-heading text-white"
          >
            Get In <span className="text-gradient">Touch</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="text-text-muted max-w-2xl mx-auto text-base sm:text-lg"
          >
            Have an idea or a project in mind? Let&apos;s build something amazing together.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2 space-y-5"
          >
            <h3 className="text-2xl font-bold text-white mb-5">Contact Information</h3>
            <ContactInfo
              icon={<FaEnvelope size={18} />}
              title="Email"
              content="umohdfaizan@gmail.com"
              link="mailto:umohdfaizan@gmail.com"
            />
            <ContactInfo
              icon={<FaPhoneAlt size={18} />}
              title="Phone"
              content="+91 8810743304"
              link="tel:+918810743304"
            />
            <ContactInfo
              icon={<FaMapMarkerAlt size={18} />}
              title="Location"
              content="Lucknow, India"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-3 glass-card p-6 sm:p-8 md:p-9 rounded-3xl"
          >
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-5 sm:space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-text-muted mb-2">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    {...register('name', { required: true })}
                    className="w-full min-h-[46px] bg-dark-bg/70 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-text-muted/50 focus:border-brand-primary transition-colors"
                    placeholder="John Doe"
                  />
                  {errors.name && <span className="text-red-400 text-xs mt-1.5 block">Name is required</span>}
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-text-muted mb-2">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    {...register('email', { required: true, pattern: /^\S+@\S+$/i })}
                    className="w-full min-h-[46px] bg-dark-bg/70 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-text-muted/50 focus:border-brand-primary transition-colors"
                    placeholder="john@example.com"
                  />
                  {errors.email && <span className="text-red-400 text-xs mt-1.5 block">Valid email is required</span>}
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-text-muted mb-2">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  {...register('subject', { required: true })}
                  className="w-full min-h-[46px] bg-dark-bg/70 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-text-muted/50 focus:border-brand-primary transition-colors"
                  placeholder="Project Inquiry"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-text-muted mb-2">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  {...register('message', { required: true })}
                  rows="5"
                  className="w-full bg-dark-bg/70 border border-white/10 rounded-xl px-4 py-3 text-base text-white placeholder:text-text-muted/50 focus:border-brand-primary transition-colors resize-none"
                  placeholder="Hello, I'd like to talk about..."
                />
                {errors.message && <span className="text-red-400 text-xs mt-1.5 block">Message is required</span>}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn-premium w-full min-h-[52px] bg-gradient-to-r from-brand-primary to-brand-accent text-dark-bg font-bold rounded-xl px-6 py-4 flex items-center justify-center gap-2.5 hover:shadow-[0_0_25px_rgba(0,245,255,0.4)] disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <span className="w-4 h-4 rounded-full border-2 border-dark-bg/30 border-t-dark-bg animate-spin" />
                    Sending...
                  </>
                ) : (
                  <>Send Message <FaPaperPlane size={15} /></>
                )}
              </button>

              {submitStatus === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-brand-accent/15 border border-brand-accent/40 text-brand-accent rounded-xl text-center font-medium mt-4"
                >
                  Message sent successfully! I&apos;ll get back to you soon.
                </motion.div>
              )}

              {submitStatus === 'error' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-4 bg-red-500/15 border border-red-500/40 text-red-400 rounded-xl text-center font-medium mt-4"
                >
                  Failed to send message. Please ensure the Web3Forms Access Key is set!
                </motion.div>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </>
  )
}

export default Contact
