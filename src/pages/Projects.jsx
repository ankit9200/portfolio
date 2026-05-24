import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce platform with product management, shopping cart, and payment integration.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
      image: '🛒',
      liveLink: '#',
      githubLink: '#',
      color: 'from-blue-500 to-purple-500',
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'Collaborative task management application with real-time updates and user authentication.',
      technologies: ['React', 'Firebase', 'Tailwind CSS', 'Redux'],
      image: '✓',
      liveLink: '#',
      githubLink: '#',
      color: 'from-green-500 to-teal-500',
    },
    {
      id: 3,
      title: 'Social Media Dashboard',
      description: 'Analytics dashboard for tracking social media performance across multiple platforms.',
      technologies: ['React', 'Chart.js', 'Node.js', 'PostgreSQL'],
      image: '📊',
      liveLink: '#',
      githubLink: '#',
      color: 'from-pink-500 to-red-500',
    },
    {
      id: 4,
      title: 'Weather Application',
      description: 'Real-time weather app with location search, forecasts, and beautiful UI.',
      technologies: ['React', 'OpenWeather API', 'Tailwind CSS'],
      image: '🌤️',
      liveLink: '#',
      githubLink: '#',
      color: 'from-yellow-500 to-orange-500',
    },
    {
      id: 5,
      title: 'Blog Platform',
      description: 'Full-featured blog platform with markdown editor, user authentication, and comments.',
      technologies: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
      image: '📝',
      liveLink: '#',
      githubLink: '#',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      id: 6,
      title: 'Video Chat Application',
      description: 'Real-time video conferencing application with screen sharing and chat features.',
      technologies: ['React', 'WebRTC', 'Socket.io', 'Node.js'],
      image: '📹',
      liveLink: '#',
      githubLink: '#',
      color: 'from-cyan-500 to-blue-500',
    },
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
      transition: { duration: 0.6 },
    },
  }

  return (
    <div className="min-h-screen pt-32 pb-20 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-5xl md:text-6xl font-bold mb-4">
            My <span className="gradient-text">Projects</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Explore a collection of projects I've built, showcasing my skills in web development and design.
          </p>
        </motion.div>

        {/* Projects Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {projects.map((project) => (
            <motion.div
              key={project.id}
              variants={itemVariants}
              className="group project-card glass rounded-2xl overflow-hidden hover:bg-indigo-500/20 transition-smooth"
            >
              {/* Project Image/Icon */}
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-black/30 transition-smooth"></div>
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity }}
                  className="text-7xl relative z-10"
                >
                  {project.image}
                </motion.div>
              </div>

              {/* Content */}
              <div className="p-6">
                <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-indigo-300 transition-smooth">
                  {project.title}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-2">
                  {project.description}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="px-3 py-1 text-sm bg-indigo-500/20 text-indigo-300 rounded-full hover:bg-indigo-500/40 transition-smooth"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex gap-4 pt-4 border-t border-indigo-500/20">
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.liveLink}
                    className="flex items-center gap-2 px-4 py-2 bg-indigo-500/20 text-indigo-300 rounded-lg hover:bg-indigo-500/40 transition-smooth flex-1 justify-center"
                  >
                    <ExternalLink size={16} />
                    <span>Live Demo</span>
                  </motion.a>
                  <motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    href={project.githubLink}
                    className="flex items-center gap-2 px-4 py-2 bg-pink-500/20 text-pink-300 rounded-lg hover:bg-pink-500/40 transition-smooth flex-1 justify-center"
                  >
                    <Github size={16} />
                    <span>GitHub</span>
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-20 glass rounded-2xl p-12 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Want to work on a project together?
          </h2>
          <p className="text-gray-400 mb-8 max-w-2xl mx-auto">
            I'm always interested in hearing about new projects and opportunities to help businesses improve their online presence.
          </p>
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="/contact"
            className="btn-primary inline-block"
          >
            Let's Talk
          </motion.a>
        </motion.div>
      </div>
    </div>
  )
}

export default Projects
