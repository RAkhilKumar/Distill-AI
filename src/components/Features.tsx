import React from 'react'

const Features: React.FC = () => {
  const features = [
    {
      title: "Extractive Summarization",
      description: "Our Python engine identifies key sentences directly from the source for 100% factual accuracy.",
      // Icons8 "Target" Icon
      iconUrl: "https://img.icons8.com/?size=100&id=55349&format=png&color=1A1A1A",
      tag: "Accuracy"
    },
    {
      title: "Sentiment Intelligence",
      description: "Automatically detect the emotional tone of any text—from positive praise to critical feedback.",
      // Icons8 "Brain" Icon
      iconUrl: "https://img.icons8.com/?size=100&id=2802&format=png&color=1A1A1A",
      tag: "NLP"
    },
    {
      title: "Entity Extraction",
      description: "Instantly isolate people, places, organizations, and dates using advanced named-entity recognition.",
      // Icons8 "Tag" Icon
      iconUrl: "https://img.icons8.com/?size=100&id=TOVIflT3KAyv&format=png&color=1A1A1A",
      tag: "Data"
    }
  ]

  return (
    <section className="relative py-20 md:py-32 bg-white text-white px-4 sm:px-6 lg:px-8 overflow-hidden">
      

      <div className="relative z-10 max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="text-center mb-16 md:mb-24">
          <h2 className="text-sm font-bold tracking-[0.2em] text-[#0077FF] uppercase mb-4 border border-[#0077FF] inline-block px-3 py-1 rounded-full">
            Powerful Capabilities
          </h2>
          <h3 className="text-4xl md:text-5xl lg:text-6xl text-black font-extrabold tracking-tight mb-6">
            Everything you need for <br />
            <span className="text-[#0077FF]"
            style={{ 
              fontFamily: "'Great Vibes', cursive",
              fontWeight: 400,
              fontSize: '1.1em' // Cursive fonts often look smaller, so we bump the size slightly
            }}>
              Text-driven insights.
            </span>
          </h3>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-relaxed">
            Distill.AI uses a high-performance Python 3.9 stack to process complex data 
            and deliver clear, actionable summaries.
          </p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group relative p-8 rounded-3xl bg-gradient-to-b from-white via-[#0077FF] to-black text-white "
            >
              {/* --- ICONS8 IMAGE --- */}
              <div className="w-16 h-16 flex items-center justify-center bg-white rounded-2xl mb-6 group-hover:scale-110 transition-transform duration-500">
                <img 
                  src={feature.iconUrl} 
                  alt={feature.title} 
                  className="w-10 h-10 object-contain"
                />
              </div>

              {/* Tag */}
              <span className="inline-block px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-blue-400 border border-blue-400/30 rounded-full mb-4">
                {feature.tag}
              </span>

              {/* Content */}
              <h4 className="text-xl font-bold mb-4 text-white group-hover:text-blue-300 transition-colors">
                {feature.title}
              </h4>
              <p className="text-white/80 leading-relaxed text-sm">
                {feature.description}
              </p>

              
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Features