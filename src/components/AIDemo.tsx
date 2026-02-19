import React, { useState } from 'react'

interface ApiResult {
  summary: string
  stats: {
    compressionRatio: number
    originalSentences: number
    summarySentences: number
    sentiment: {
      label: string
      confidence: string
      positive: number
      negative: number
    }
    entities: {
      people: string[]
      organizations: string[]
      locations: string[]
      dates: string[]
      numbers: string[]
    }
    keyPhrases: string[]
    readabilityScore: {
      level: string
      score: number
    }
    summaryReadingTime: {
      display: string
    }
  }
}

const AIDemo: React.FC = () => {
  const [input, setInput] = useState('')
  const [result, setResult] = useState<ApiResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const exampleText = "Artificial intelligence has revolutionized the technology industry. Companies like Google, Microsoft, and OpenAI are leading groundbreaking developments in machine learning and natural language processing. In 2024, AI models have achieved unprecedented capabilities in understanding and generating human-like text. The global AI market is expected to reach $190 billion by 2025, with a growth rate of 37% annually. However, experts warn about the ethical implications of advanced AI systems. Dr. Jane Smith from MIT stated that 'responsible AI development requires careful consideration of privacy and bias concerns.' Despite challenges, the future of AI remains incredibly promising."

  const handleExample = () => {
    setInput(exampleText)
  }

  const handleSummarize = async () => {
    if (!input.trim()) {
      alert('Please enter some text')
      return
    }
    
    setLoading(true)
    setError('')
    setResult(null)

    try {
      const response = await fetch('/api/summarize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: input, length: 'medium' }),
      })

      if (!response.ok) throw new Error('Failed to summarize')
      
      const data = await response.json()
      setResult(data)
    } catch (err) {
      setError('Error processing text. Make sure you\'re running with "netlify dev" locally, or that the site is deployed to Netlify.')
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setInput('')
    setResult(null)
    setError('')
  }

  const handleCopy = () => {
    if (result) {
      navigator.clipboard.writeText(result.summary)
      alert('Summary copied to clipboard!')
    }
  }

  const getSentimentColor = (label: string) => {
    if (label === 'Positive') return 'bg-green-100 text-green-700 border-green-300'
    if (label === 'Negative') return 'bg-red-100 text-red-700 border-red-300'
    return 'bg-gray-100 text-gray-600 border-gray-300'
  }

  const wordCount = input.trim() ? input.trim().split(/\s+/).length : 0

  return (
    <section id="ai-demo" className="py-16 md:py-24 bg-gradient-to-b from-white via-[#0077FF]  to-white px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12 md:mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md mb-6">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            <span className="text-sm font-semibold text-gray-700">Python NLP Engine Active</span>
          </div>
          <h2 className="text-3xl text-white sm:text-4xl md:text-5xl font-extrabold font-display mb-4 md:mb-6">
            Live <span className="text-black">AI Demo</span>
          </h2>
          <p className="text-lg sm:text-xl text-white max-w-2xl mx-auto">
            Experience our advanced Python NLP with 7 algorithms, sentiment analysis, and entity recognition
          </p>
        </div>

        {/* Input/Output Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Input Panel */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Input Text</h3>
              <div className="flex items-center gap-2">
                <span className="text-sm font-mono text-gray-500 bg-gray-100 px-3 py-1 rounded-lg">
                  {wordCount} words
                </span>
                <button
                  onClick={handleExample}
                  className="text-sm text-primary hover:text-blue-700 font-semibold"
                >
                  Example
                </button>
              </div>
            </div>
            <textarea
              className="w-full h-72 p-4 border-2 border-gray-200 rounded-xl resize-none focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all text-gray-800 leading-relaxed"
              placeholder="Paste your article, essay, report, or any text here..."
              value={input}
              onChange={(e) => setInput(e.target.value)}
            />
          </div>

          {/* Output Panel */}
          <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900"> AI Summary</h3>
              {result && (
                <button
                  onClick={handleCopy}
                  className="text-sm text-primary hover:text-blue-700 font-semibold flex items-center gap-1"
                >
                  Copy
                </button>
              )}
            </div>
            <div className="h-72 overflow-y-auto p-4 bg-gradient-to-br from-blue-50/50 to-white rounded-xl border-2 border-dashed border-gray-200">
              {loading && (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-12 h-12 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                    <p className="text-gray-500 font-semibold">Python NLP is analyzing...</p>
                    <p className="text-gray-400 text-sm mt-2">Processing with 7 algorithms</p>
                  </div>
                </div>
              )}
              {error && (
                <div className="bg-red-50 text-red-600 p-4 rounded-lg border border-red-200">
                  ⚠️ {error}
                </div>
              )}
              {result && !loading && (
                <div className="text-gray-800 leading-relaxed space-y-4">
                  <p className="font-medium">{result.summary}</p>
                </div>
              )}
              {!result && !loading && !error && (
                <div className="h-full flex items-center justify-center text-gray-400">
  <div className="text-center">
    {/* Replace /your-image-path.png with your actual local file path */}
    <img 
      src="/favicon.png" 
      alt="AI Analysis" 
      className="w-20 h-20 mx-auto mb-4 object-contain opacity-100"
      onError={(e) => (e.currentTarget.style.display = 'none')} 
    />
    <p className="font-medium">Your AI-powered summary will appear here</p>
  </div>
</div>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <button
            onClick={handleSummarize}
            disabled={loading || !input.trim()}
            className="px-12 py-4 gradient-bg text-white text-lg font-bold rounded-xl shadow-xl hover:shadow-2xl hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0 transition-all duration-300 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Processing...
              </>
            ) : (
              <>
                Generate Summary
              </>
            )}
          </button>
          <button
            onClick={handleClear}
            className="px-8 py-4 bg-white text-gray-700 text-lg font-semibold rounded-xl border-2 border-gray-200 hover:border-red-300 hover:text-red-600 transition-all"
          >
            Clear All
          </button>
        </div>

        {/* Results Dashboard */}
        {result && (
          <div className="space-y-6 animate-slide-up">
            {/* Statistics */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
              <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>📊</span> Analysis Results
              </h4>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="text-center p-4 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl border border-blue-200">
                  <div className="text-3xl font-extrabold text-primary mb-1">{result.stats.compressionRatio}%</div>
                  <div className="text-sm text-gray-600 font-medium">Compression</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl border border-purple-200">
                  <div className="text-3xl font-extrabold text-purple-600 mb-1">
                    {result.stats.summarySentences}/{result.stats.originalSentences}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">Sentences</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-green-50 to-green-100 rounded-xl border border-green-200">
                  <div className="text-3xl font-extrabold text-green-600 mb-1">{result.stats.summaryReadingTime.display}</div>
                  <div className="text-sm text-gray-600 font-medium">Read Time</div>
                </div>
                <div className="text-center p-4 bg-gradient-to-br from-orange-50 to-orange-100 rounded-xl border border-orange-200">
                  <div className="text-3xl font-extrabold text-orange-600 mb-1">{result.stats.readabilityScore.level}</div>
                  <div className="text-sm text-gray-600 font-medium">Readability</div>
                </div>
              </div>
            </div>

            {/* Sentiment */}
            <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
              <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                <span>🧠</span> Sentiment Analysis
              </h4>
              <div className="flex flex-wrap items-center gap-4">
                <span className={`px-8 py-3 rounded-full font-bold text-lg border-2 ${getSentimentColor(result.stats.sentiment.label)}`}>
                  {result.stats.sentiment.label}
                </span>
                <div className="flex flex-col gap-1 text-gray-600">
                  <span className="font-semibold">Confidence: {result.stats.sentiment.confidence}</span>
                  <span className="text-sm">
                    Positive words: <strong className="text-green-600">{result.stats.sentiment.positive}</strong> • 
                    Negative words: <strong className="text-red-600"> {result.stats.sentiment.negative}</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Entities */}
            {Object.values(result.stats.entities).some(arr => arr.length > 0) && (
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span>🏷️</span> Named Entities
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {result.stats.entities.people.length > 0 && (
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">People</div>
                      <div className="flex flex-wrap gap-2">
                        {result.stats.entities.people.map((p, i) => (
                          <span key={i} className="px-3 py-1.5 bg-blue-100 text-blue-700 rounded-lg text-sm font-semibold">
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {result.stats.entities.organizations.length > 0 && (
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Organizations</div>
                      <div className="flex flex-wrap gap-2">
                        {result.stats.entities.organizations.map((o, i) => (
                          <span key={i} className="px-3 py-1.5 bg-pink-100 text-pink-700 rounded-lg text-sm font-semibold">
                            {o}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {result.stats.entities.locations.length > 0 && (
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Locations</div>
                      <div className="flex flex-wrap gap-2">
                        {result.stats.entities.locations.map((l, i) => (
                          <span key={i} className="px-3 py-1.5 bg-green-100 text-green-700 rounded-lg text-sm font-semibold">
                            {l}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {result.stats.entities.dates.length > 0 && (
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Dates</div>
                      <div className="flex flex-wrap gap-2">
                        {result.stats.entities.dates.map((d, i) => (
                          <span key={i} className="px-3 py-1.5 bg-yellow-100 text-yellow-700 rounded-lg text-sm font-semibold">
                            {d}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  {result.stats.entities.numbers.length > 0 && (
                    <div>
                      <div className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">Numbers/Stats</div>
                      <div className="flex flex-wrap gap-2">
                        {result.stats.entities.numbers.map((n, i) => (
                          <span key={i} className="px-3 py-1.5 bg-purple-100 text-purple-700 rounded-lg text-sm font-semibold">
                            {n}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Key Phrases */}
            {result.stats.keyPhrases.length > 0 && (
              <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 border border-gray-100">
                <h4 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <span>🔑</span> Key Phrases
                </h4>
                <div className="flex flex-wrap gap-3">
                  {result.stats.keyPhrases.slice(0, 8).map((phrase, i) => (
                    <span
                      key={i}
                      className="px-5 py-2.5 bg-white border-2 border-primary text-primary rounded-full font-semibold hover:bg-primary hover:text-white transition-all cursor-default shadow-md"
                    >
                      {phrase}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {/* Tech badge */}
            <div className="text-center text-sm text-gray-500 font-mono">
              🐍 Powered by Python 3.9 • Running on Netlify Serverless • 100% Free
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

export default AIDemo
