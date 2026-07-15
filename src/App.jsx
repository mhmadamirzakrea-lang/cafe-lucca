import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import PopularPicks from './components/PopularPicks'
import Features from './components/Features'
import SiteFooter from './components/SiteFooter'

export default function App() {
  return (
    // reducedMotion="user" makes every Framer animation respect the OS setting.
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-latte">
        <Navbar />
        <main>
          <Hero />
          <About />
          <PopularPicks />
          <Features />
        </main>
        <SiteFooter />
      </div>
    </MotionConfig>
  )
}
