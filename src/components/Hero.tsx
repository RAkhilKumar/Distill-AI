import React, { useState } from 'react'

const Hero: React.FC = () => {
  const [isLoaded, setIsLoaded] = useState(false);

  const scrollToDemo = () => {
    document.getElementById('ai-demo')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden px-4 sm:px-6 lg:px-8">
      
      {/* 1. FONT IMPORT: Add this link to your index.html or use this CSS import in your global CSS file */}
      <style>
        {`@import url('https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap');`}
      </style>
      
      {/* --- CENTERED LOGO --- */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 z-30 w-full flex justify-center px-4">
        <img 
          src="/di-logo-dark.png" 
          alt="Logo" 
          className="h-10 sm:h-12 md:h-16 w-auto object-contain transition-transform duration-300 hover:scale-105"
          onError={(e) => (e.currentTarget.style.display = 'none')}
        />
      </div>

      {/* Background Image with Blur-Loading UX */}
      <div className="absolute inset-0 z-0 bg-gray-900">
        <img 
          src="/di-bgq.png" 
          alt="Background" 
          onLoad={() => setIsLoaded(true)}
          className={`w-full h-full object-cover transition-all duration-1000 ease-in-out ${
            isLoaded ? 'blur-0 scale-100' : 'blur-2xl scale-110'
          }`}
        />
      </div>

      <div className="relative z-20 max-w-6xl mx-auto text-center pt-24 sm:pt-32">
        
        {/* Status badge */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full mb-6 sm:mb-8 animate-fade-in">
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_#4ade80]"></span>
          <span className="text-[10px] sm:text-xs md:text-sm font-medium text-white/90 uppercase tracking-wider">
            Python NLP Active • Ready to Process
          </span>
        </div>

        {/* 2. FIXED HEADING & FONT FAMILY */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-6xl font-extrabold text-white mb-6 sm:mb-8 leading-[1.1] animate-pop-in tracking-tight">
          Transform Raw Text Into Clear,  <br />
          <span 
            className="text-blue-300 tracking-wide  block mt-2" 
            style={{ 
              fontFamily: "'Great Vibes', cursive",
              fontWeight: 400,
              fontSize: '1.1em' // Cursive fonts often look smaller, so we bump the size slightly
            }}
          >
            Actionable Insights in Seconds.
          </span>
        </h1>

        <p className="text-base sm:text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-10 sm:mb-12 px-4 font-light leading-relaxed">
          Transform any text into clear insights with sentiment analysis 
          and entity recognition—powered by high-performance Python engines.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6 justify-center items-center mb-12 sm:mb-16 px-6">
          <button
            onClick={scrollToDemo}
            className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-white/10 backdrop-blur-lg border border-white/30 text-white text-base md:text-lg font-bold rounded-2xl hover:bg-white/20 hover:scale-105 transition-all duration-300 shadow-2xl"
          >
            Try Python NLP Now
          </button>
          <button
            onClick={scrollToDemo}
            className="w-full sm:w-auto px-8 md:px-10 py-3 md:py-4 bg-transparent border border-white/10 text-white/70 text-base md:text-lg font-semibold rounded-2xl hover:text-white hover:border-white/40 transition-all duration-300"
          >
            See How It Works
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="mt-8 animate-bounce">
          <button onClick={scrollToDemo} className="text-white/40 hover:text-white transition-colors">
            <svg className="w-6 h-6 md:w-8 md:h-8 mx-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}

export default Hero