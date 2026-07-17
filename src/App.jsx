import { useLayoutEffect } from 'react'
import { MotionConfig } from 'framer-motion'
import { businessConfig } from './businessConfig'
import { LanguageProvider } from './LanguageContext'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import PopularPicks from './components/PopularPicks'
import MenuSection from './components/MenuSection'
import Features from './components/Features'
import SiteFooter from './components/SiteFooter'

// Apply the editable palette from businessConfig onto :root as CSS variables.
// Tailwind's color utilities reference these same --color-* variables, so this
// makes businessConfig.palette the single source of truth for every color.
function applyPalette(palette) {
  const root = document.documentElement
  Object.entries(palette).forEach(([token, value]) => {
    root.style.setProperty(`--color-${token}`, value)
  })
}

export default function App() {
  useLayoutEffect(() => {
    applyPalette(businessConfig.palette)
  }, [])

  return (
    // reducedMotion="user" makes every Framer animation respect the OS setting.
    <MotionConfig reducedMotion="user">
      <LanguageProvider>
        <div className="min-h-screen">
          <Navbar />
          <main>
            <Hero />
            <About />
            <PopularPicks />
            <MenuSection />
            <Features />
          </main>
          <SiteFooter />
        </div>
      </LanguageProvider>
    </MotionConfig>
  )
}
