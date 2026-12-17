import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  { name: 'Sarah Chen', role: 'CTO at TechStart', content: 'Shipped our landing page in 2 hours instead of 2 weeks. The code quality is exceptional.', avatar: 'SC' },
  { name: 'Marcus Johnson', role: 'Founder at DesignLab', content: 'The design inspiration feature is game-changing. Our conversion rates improved 34%.', avatar: 'MJ' },
  { name: 'Emily Rodriguez', role: 'Lead Dev at ScaleUp', content: 'TypeScript strict mode, accessibility, SEO — everything just works out of the box.', avatar: 'ER' },
  { name: 'David Park', role: 'VP Engineering at GrowthCo', content: 'Deployed 50+ micro-sites this quarter. Vercel integration saves us hours every week.', avatar: 'DP' },
  { name: 'Lisa Thompson', role: 'Creative Director at StudioX', content: "Finally, a tool that respects design systems. Our brand stays consistent across all sites.", avatar: 'LT' },
  { name: 'Alex Kim', role: 'Solo Founder', content: "As a non-designer, I can now create professional sites that don't look like templates.", avatar: 'AK' }
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900/50">
      <div className="mx-auto max-w-7xl">
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-sm font-semibold text-primary uppercase tracking-wider">Testimonials</span>
          <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
            Trusted by{' '}
            <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              developers worldwide
            </span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.article
              key={t.name}
              className="p-6 rounded-2xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-primary/50 transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <motion.blockquote className="relative">
                <Quote className="absolute -top-2 -left-2 h-8 w-8 text-primary/10" />
                <p className="text-gray-700 dark:text-gray-300 relative z-10">{t.content}</p>
              </motion.blockquote>
              <div className="mt-6 flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white font-semibold">
                  {t.avatar}
                </div>
                <div>
                  <p className="font-semibold text-gray-900 dark:text-white">{t.name}</p>
                  <p className="text-sm text-gray-500 dark:text-gray-400">{t.role}</p>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}