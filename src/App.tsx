import { motion } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Features from './components/Features'
import About from './components/About'
import Testimonials from './components/Testimonials'
import CTA from './components/CTA'
import Footer from './components/Footer'
import { useTheme } from './hooks/useTheme'

const pageVariants = {
  initial: { opacity: 0 },
  animate: { opacity: 1, transition: { staggerChildren: 0.1 } }
}

function App() {
  const { theme } = useTheme()
  return (
    <motion.div
      className={`min-h-screen ${theme === 'dark' ? 'dark' : ''}`}
      initial="initial"
      animate="animate"
      variants={pageVariants}
    >
      <Navbar />
      <main>
        <Hero />
        <Features />
        <About />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </motion.div>
  )
}

export default App