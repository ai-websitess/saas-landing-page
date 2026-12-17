import { motion } from 'framer-motion'
import { ArrowRight, Github, Twitter, Linkedin } from 'lucide-react'

export default function CTA() {
  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10" />
      <div className="relative mx-auto max-w-4xl text-center">
        <motion.div
          className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary dark:bg-primary/20 mb-6"
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <span className="relative flex h-2 w-2 mr-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-primary" />
          </span>
          Ready to build something amazing?
        </motion.div>

        <motion.h2
          className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-gray-900 dark:text-white text-balance"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Start building in{' '}
          <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
            minutes
          </span>
          , not days
        </motion.h2>

        <motion.p
          className="mt-6 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
        >
          Join thousands of developers shipping faster with AI-powered design generation.
          Free to start, no credit card required.
        </motion.p>

        <motion.div
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <motion.a
            href="#"
            className="group px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-primary to-secondary rounded-xl hover:from-primary/90 hover:to-secondary/90 transition-all shadow-lg shadow-primary/25"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            Start Free <ArrowRight className="ml-2 inline-block group-hover:translate-x-1 transition-transform" size={18} />
          </motion.a>
          <motion.a
            href="#"
            className="px-8 py-4 text-base font-semibold text-gray-700 dark:text-gray-300 bg-white/80 dark:bg-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 transition-all"
            whileHover={{ scale: 1.02, y: -2 }}
            whileTap={{ scale: 0.98 }}
          >
            View on GitHub <Github className="ml-2 inline-block" size={18} />
          </motion.a>
        </motion.div>

        <motion.div
          className="mt-16 flex items-center justify-center gap-8 text-gray-400"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
        >
          <a href="#" className="hover:text-primary transition-colors" aria-label="Twitter"><Twitter size={20} /></a>
          <a href="#" className="hover:text-primary transition-colors" aria-label="GitHub"><Github size={20} /></a>
          <a href="#" className="hover:text-primary transition-colors" aria-label="LinkedIn"><Linkedin size={20} /></a>
        </motion.div>
      </div>
    </section>
  )
}