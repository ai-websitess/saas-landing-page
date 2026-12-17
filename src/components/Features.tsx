import { motion } from 'framer-motion'
import { Code, Palette, Rocket, Zap, Shield, Users, Globe, Smartphone } from 'lucide-react'

const features = [
  { icon: Code, title: 'Clean Code', desc: 'TypeScript, ESLint, Prettier configured out of the box' },
  { icon: Palette, title: 'Design System', desc: 'Tailwind CSS with custom theme, dark mode, animations' },
  { icon: Rocket, title: 'Instant Deploy', desc: 'Vercel & Netlify ready with zero config' },
  { icon: Zap, title: 'Performance', desc: 'Vite, code splitting, lazy loading, optimized builds' },
  { icon: Shield, title: 'Type Safety', desc: 'Full TypeScript with strict mode enabled' },
  { icon: Users, title: 'Accessible', desc: 'WCAG AA compliant, semantic HTML, ARIA labels' },
  { icon: Globe, title: 'SEO Ready', desc: 'Meta tags, sitemap, robots.txt, Open Graph' },
  { icon: Smartphone, title: 'Responsive', desc: 'Mobile-first, works on all devices' }
]

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Features</span>
          <motion.h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Everything you need to{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              ship faster
            </span>
          </motion.h2>
          <p className="mt-4 text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Production-ready tooling, beautiful components, and deployment pipelines — all configured.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              className="group p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-primary/50 dark:hover:border-primary/50 transition-all duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -4, boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)' }}
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 dark:bg-primary/20 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
                <feature.icon size={24} />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-gray-900 dark:text-white">{feature.title}</h3>
              <p className="mt-2 text-gray-600 dark:text-gray-400">{feature.desc}</p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}