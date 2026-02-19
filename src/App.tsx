import React, { useState, useEffect } from 'react'
import IntroScreen from './components/IntroScreen'
import Hero from './components/Hero'
import AIDemo from './components/AIDemo'
import Footer from './components/Footer'
import Features from './components/Features'

export default function App() {
  const [showIntro, setShowIntro] = useState(true)
  const [nlpReady, setNlpReady] = useState(false)

  useEffect(() => {
    // Pre-warm the Python function (optional - makes first call faster)
    const warmUpNLP = async () => {
      try {
        await fetch('/api/summarize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ text: 'Warm up test', length: 'short' }),
        })
        setNlpReady(true)
      } catch {
        // If it fails (e.g., local dev without netlify dev), still mark as ready
        setNlpReady(true)
      }
    }

    warmUpNLP()
  }, [])

  const handleEnter = () => {
    setShowIntro(false)
  }

  if (showIntro) {
    return <IntroScreen onEnter={handleEnter} nlpReady={nlpReady} />
  }

  return (
    <div className="min-h-screen bg-white">
      <Hero />
      <AIDemo />
      <Features />
      <Footer />
    </div>
  )
}
