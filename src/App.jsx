import React, { Suspense, useState, useEffect } from 'react'
import { animateScroll as scroll } from 'react-scroll'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Metrics from './components/Metrics'
import About from './components/About'
import Experience from './components/Experience'
import Solutions from './components/Solutions'
import CaseStudies from './components/CaseStudies'
import Skills from './components/Skills'
import Certifications from './components/Certifications'
import Contact from './components/Contact'
import Footer from './components/Footer'
import ScrollProgress from './components/ScrollProgress'
import LoadingScreen from './components/LoadingScreen'
import AnimatedBackground from './components/AnimatedBackground'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900)
    return () => clearTimeout(t)
  }, [])

  return (
    <>
      <AnimatedBackground />
      <ScrollProgress />
      <Navbar />
      <Suspense fallback={<LoadingScreen />}>
        {loading ? (
          <LoadingScreen />
        ) : (
          <main>
            <Hero />
            <section id="metrics" className="section container mx-auto px-6">
              <Metrics />
            </section>
            <section id="about" className="section container mx-auto px-6">
              <About />
            </section>
            <section id="experience" className="section container mx-auto px-6">
              <Experience />
            </section>
            <section id="solutions" className="section container mx-auto px-6">
              <Solutions />
            </section>
            <section id="case-studies" className="section container mx-auto px-6">
              <CaseStudies />
            </section>
            <section id="skills" className="section container mx-auto px-6">
              <Skills />
            </section>
            <section id="certifications" className="section container mx-auto px-6">
              <Certifications />
            </section>
            <section id="contact" className="section container mx-auto px-6">
              <Contact />
            </section>
            <Footer />
            <ScrollToTop />
          </main>
        )}
      </Suspense>
    </>
  )
}
