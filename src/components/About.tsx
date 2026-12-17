import { motion } from 'framer-motion'
import { Rocket, Shield, Zap, Users } from 'lucide-react'

const stats = [
  { value: '500+', label: 'Projects Deployed', icon: Rocket },
  { value: '99.9%', label: 'Uptime Guarantee', icon: Shield },
  { value: '< 100ms', label: 'Avg Response Time', icon: Zap },
  { value: '50+', label: 'Team Members', icon: Users }
]

const process = [
  { step: '01', title: 'Design', desc: 'AI analyzes top designs and creates unique concepts' },
  { step: '02', title: 'Generate', desc: 'Clean, typed React code with Tailwind & Framer Motion' },
  { step: '03', title: 'Deploy', desc: 'One-click deploy to Vercel or Netlify with preview URLs' },
  { step: '04', title: 'Iterate', desc: 'Analytics, A/B testing, continuous improvement' }
]

export default function About() {
  return (
    <section id="about" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="text-sm font-semibold text-primary uppercase tracking-wider">About Us</span>
            <h2 className="mt-4 text-4xl sm:text-5xl font-extrabold text-gray-900 dark:text-white">
              Building the future of{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                web development
              </span>
            </h2>
            <p className="mt-6 text-lg text-gray-600 dark:text-gray-400">
              We believe creating beautiful, performant websites shouldn't be hard.
              Our AI-powered platform analyzes award-winning designs and generates
              production-ready code in seconds.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-4">
              {process.map((p, i) => (
                <motion.div
                  key={p.step}
                  className="flex items-start gap-4 p-4 rounded-xl bg-gray-50 dark:bg-gray-900/50"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <span className="text-2xl font-bold text-primary/50">{p.step}</span>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{p.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{p.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="p-6 rounded-2xl bg-gradient-to-br from-primary/10 to-secondary/10 dark:from-primary/20 dark:to-secondary/20 border border-primary/20 dark:border-primary/30"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <stat.icon className="w-8 h-8 text-primary mb-2" />
                  <div className="text-3xl font-extrabold text-gray-900 dark:text-white">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}