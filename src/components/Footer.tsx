import React from 'react'

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    /* Updated background with your specific gradient colors */
    <footer className="relative bg-gradient-to-b from-white via-[#0077FF] to-black text-white py-12 md:py-20 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Main content */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-12">
          
          {/* --- LOGO REPLACED BRAND TEXT --- */}
          <div className="md:col-span-1">
            <img 
              src="/di-logo-dark.png" 
              alt="Distill.AI Logo" 
              className="h-10 md:h-12 w-auto mb-6 object-contain"
              onError={(e) => (e.currentTarget.style.display = 'none')}
            />
            <p className="text-white-300 mb-6 leading-relaxed max-w-sm">
              Advanced text summarization powered by Python NLP. Free, fast, and privacy-focused.
            </p>
          </div>

          {/* Features */}
          <div>
            <h4 className="font-bold mb-4 text-lg text-white">Features</h4>
            <ul className="space-y-3 text-white/70">
              <li className="hover:text-blue-300 transition-colors cursor-default">• 7 NLP Algorithms</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• Sentiment Analysis</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• Entity Recognition</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• Readability Scoring</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• Key Phrase Extraction</li>
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="font-bold mb-4 text-lg text-white">Built With</h4>
            <ul className="space-y-3 text-white/70">
              <li className="hover:text-blue-300 transition-colors cursor-default">• React + TypeScript</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• Tailwind CSS</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• Python 3.9</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• Netlify Functions</li>
              <li className="hover:text-blue-300 transition-colors cursor-default">• 100% Open Source</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8 mb-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Distill.AI. Developed By Team-X
            </p>
            <button
              onClick={scrollToTop}
              className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-full text-sm font-semibold transition-all flex items-center gap-2 group"
            >
              <svg className="w-4 h-4 md:w-5 md:h-5 text-white/70 group-hover:text-white transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
              </svg>
              Back to Top
            </button>
          </div>
        </div>
      </div>

      {/* --- LARGE BACKGROUND TEXT WITH PADDING --- */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none select-none overflow-hidden pb-4 md:pb-8">
        <h2 className="text-[15vw] font-black text-white/10 leading-none text-center whitespace-nowrap tracking-tighter uppercase italic translate-y-1/4">
          Distill.AI
        </h2>
      </div>
    </footer>
  )
}

export default Footer