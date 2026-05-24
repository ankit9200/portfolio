import { motion } from 'framer-motion'
import { Mail, Phone, Github, Linkedin, Twitter, ArrowUp } from 'lucide-react'

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const socialLinks = [
    { icon: Github, url: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, url: 'https://www.linkedin.com/in/ankit-kumar-077694351', label: 'LinkedIn' },
    { icon: Twitter, url: 'https://twitter.com', label: 'Twitter' },
    { icon: Mail, url: 'mailto:anks7132@gmail.com', label: 'Email' },
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.3 },
    },
  }

  return (
    <footer className="relative bg-gradient-to-b from-transparent to-slate-900 border-t border-indigo-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer Content */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12"
        >
          {/* About Section */}
          <motion.div variants={itemVariants}>
            <h3 className="text-xl font-bold gradient-text mb-4">Ankit Kumar</h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Freelance Web Developer specializing in modern web technologies and creating beautiful digital experiences.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li>
                <a href="/" className="hover:text-indigo-400 transition-smooth">Home</a>
              </li>
              <li>
                <a href="/about" className="hover:text-indigo-400 transition-smooth">About</a>
              </li>
              <li>
                <a href="/projects" className="hover:text-indigo-400 transition-smooth">Projects</a>
              </li>
              <li>
                <a href="/contact" className="hover:text-indigo-400 transition-smooth">Contact</a>
              </li>
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div variants={itemVariants}>
            <h4 className="text-lg font-semibold text-white mb-4">Get in Touch</h4>
            <div className="space-y-3 text-sm text-gray-400">
              <div className="flex items-center gap-3 hover:text-indigo-400 transition-smooth cursor-pointer">
                <Phone size={16} className="text-indigo-400" />
                <span>7857887749</span>
              </div>
              <div className="flex items-center gap-3 hover:text-indigo-400 transition-smooth cursor-pointer">
                <Mail size={16} className="text-pink-400" />
                <span>anks7132@gmail.com</span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Social Links */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="flex justify-center gap-6 mb-8"
        >
          {socialLinks.map((social, index) => {
            const Icon = social.icon
            return (
              <motion.a
                key={index}
                variants={itemVariants}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 glass rounded-lg hover:bg-indigo-500/20 transition-smooth group"
                aria-label={social.label}
              >
                <Icon
                  size={20}
                  className="text-indigo-400 group-hover:text-pink-400 transition-smooth"
                />
              </motion.a>
            )
          })}
        </motion.div>

        {/* Divider */}
        <div className="border-t border-indigo-500/20 my-8"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-sm text-gray-400 text-center md:text-left"
          >
            <p>© 2024 Ankit Kumar. All rights reserved.</p>
            <p className="text-xs mt-1">Designed & Built with ❤️</p>
          </motion.div>

          {/* Scroll to Top Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={scrollToTop}
            className="mt-6 md:mt-0 p-3 glass rounded-lg hover:bg-indigo-500/20 transition-smooth"
            aria-label="Scroll to top"
          >
            <ArrowUp size={20} className="text-indigo-400" />
          </motion.button>
        </div>
      </div>
    </footer>
  )
}

export default Footer
