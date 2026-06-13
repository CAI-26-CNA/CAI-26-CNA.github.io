import { useEffect } from 'react'
import { AnimatedBackground } from './components/AnimatedBackground'
import { Navigation } from './components/Navigation'
import { Hero } from './components/Hero'
import { TechStack } from './components/TechStack'
import { Projects } from './components/Projects'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'

function App() {
  useEffect(() => {
    // Subtle card interactions
    const cards = document.querySelectorAll('.glass')
    cards.forEach((card) => {
      const handleTouchStart = () => {
        if (card instanceof HTMLElement) {
          card.style.borderColor = 'rgba(94, 106, 210, 0.4)'
          card.style.backgroundColor = 'rgba(255, 255, 255, 0.06)'
        }
      }
      
      const handleTouchEnd = () => {
        if (card instanceof HTMLElement) {
          card.style.borderColor = 'rgba(255, 255, 255, 0.08)'
          card.style.backgroundColor = 'rgba(255, 255, 255, 0.03)'
        }
      }
      
      card.addEventListener('touchstart', handleTouchStart)
      card.addEventListener('touchend', handleTouchEnd)
    })

    // Intersection Observer for scroll reveal
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px',
    }

    const revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && entry.target instanceof HTMLElement) {
          entry.target.style.opacity = '1'
          entry.target.style.transform = 'translateY(0)'
        }
      })
    }, observerOptions)

    const revealElements = document.querySelectorAll('section > *')
    revealElements.forEach((el) => {
      if (el instanceof HTMLElement) {
        el.style.opacity = '0'
        el.style.transform = 'translateY(20px)'
        el.style.transition = 'all 0.6s cubic-bezier(0.4, 0, 0.2, 1)'
        revealObserver.observe(el)
      }
    })

    return () => {
      revealObserver.disconnect()
    }
  }, [])

  return (
    <div className="relative min-h-screen bg-[#050506] text-on-surface overflow-x-hidden">
      {/* Animated Background */}
      <AnimatedBackground />

      {/* Main Content */}
      <div className="relative">
        <Navigation />
        <main className="relative pt-20">
          <Hero />
          <TechStack />
          <Projects />
          <About />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}

export default App
