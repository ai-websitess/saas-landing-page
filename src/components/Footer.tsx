import { motion } from 'framer-motion'
import { Github, Twitter, Linkedin, Mail, Heart } from 'lucide-react'

const links = {
  Product: ['Features', 'Pricing', 'Templates', 'Showcase', 'Changelog', 'Roadmap'],
  Company: ['About', 'Blog', 'Careers', 'Press', 'Contact', 'Partners'],
  Resources: ['Documentation', 'API Reference', 'Community', 'Discord', 'YouTube', 'Newsletter'],
  Legal: ['Privacy', 'Terms', 'Security', 'Cookies', 'Licenses', 'GDPR']
}

export default function Footer() {
  return (
    <footer className="bg-gray-50 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
          <motion.div className="lg:col-span-2" initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <motion.span className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              MotionSite
            </motion.span>
            <p className="mt-4 text-gray-600 dark:text-gray-400 max-w-xs">
              Build stunning websites with AI-powered design generation. Deploy to Vercel or Netlify in minutes.
            </p>
            <div className="mt-6 flex gap-4">
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="Twitter"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="GitHub"><Github size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="LinkedIn"><Linkedin size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-primary transition-colors" aria-label="Email"><Mail size={20} /></a>
            </div>
          </motion.div>

          {Object.entries(links).map(([category, items], i) => (
            <motion.nav key={category} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
              <h4 className="font-semibold text-gray-900 dark:text-white mb-4">{category}</h4>
              <ul className="space-y-3">
                {items.map(item => (
                  <li key={item}>
                    <a href="#" className="text-sm text-gray-600 dark:text-gray-400 hover:text-primary transition-colors">{item}</a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          ))}
        </div>

        <motion.div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            © {new Date().getFullYear()} MotionSite. Built with{' '}
            <Heart className="inline h-4 w-4 text-red-500" />{' '}
            by developers, for developers.
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            Open source under MIT License
          </p>
        </motion.div>
      </div>
    </footer>
  )
}