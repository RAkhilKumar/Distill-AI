import React, { useEffect, useState } from 'react'

interface IntroScreenProps {
  onEnter: () => void
  nlpReady: boolean
}

const IntroScreen: React.FC<IntroScreenProps> = ({ onEnter, nlpReady }) => {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 5 // Smoother increments
      })
    }, 150)

    return () => clearInterval(interval)
  }, [])

  return (
    <div 
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-black"
    >
      {/* Background Image Layer */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transform scale-105 animate-subtle-zoom"
        style={{ 
          // Replace with your local background path: backgroundImage: `url('/bg-image.jpg')`
          backgroundImage: ` url('/di-bg.png')` 
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 w-full max-w-md px-6 flex flex-col items-center text-center">
        
        {/* Logo Slot */}
        <div className="mb-12 transition-transform duration-700 hover:scale-110">
          <img 
            src="/di-logo-dark.png" // Ensure your logo is in the /public folder named logo.png
            alt="Distill AI Logo"
            className="w-48 h-48 md:w-80 md:h-80 object-contain "
            onError={(e) => {
              // Fallback if image isn't found during setup
              e.currentTarget.src = "https://via.placeholder.com/150?text=LOGO" 
            }}
          />
        </div>

        {/* Loading Indicator */}
        <div className="w-full mb-8 space-y-3">
          <div className="flex justify-between items-end px-1">
            <span className="text-white/60 text-[10px] uppercase tracking-[0.2em] font-medium">
              {progress < 100 ? 'System Loading' : 'Ready'}
            </span>
            <span className="text-white text-xs font-light">{progress}%</span>
          </div>
          
          <div className="h-[2px] w-full bg-white/10 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full bg-white transition-all duration-300 ease-out shadow-[0_0_15px_rgba(255,255,255,0.8)]"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Action Button */}
        <button
          onClick={onEnter}
          disabled={!nlpReady || progress < 100}
          className={`
            w-full py-4 rounded-lg text-sm font-bold tracking-[0.3em] uppercase transition-all duration-500
            ${nlpReady && progress >= 100 
              ? 'bg-white text-black hover:bg-transparent hover:text-white border border-white opacity-100 cursor-pointer' 
              : 'bg-transparent text-white/30 border border-white/10 cursor-not-allowed opacity-50'
            }
          `}
        >
          {nlpReady && progress >= 100 ? 'Enter' : 'Initialising'}
        </button>

      </div>
    </div>
  )
}

export default IntroScreen