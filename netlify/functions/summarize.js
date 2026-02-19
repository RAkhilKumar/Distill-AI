// Node.js version of the Python NLP function
// Use this if Python isn't working on your system

// Stopwords
const STOP_WORDS = new Set([
  'a','about','above','after','again','against','all','am','an','and','any','are','as','at',
  'be','because','been','before','being','below','between','both','but','by','can','did','do',
  'does','doing','down','during','each','few','for','from','get','got','had','has','have',
  'having','he','her','here','him','his','how','i','if','in','into','is','it','its','just',
  'me','more','most','my','no','nor','not','now','of','off','on','once','only','or','other',
  'our','out','own','same','she','should','so','some','such','than','that','the','their',
  'them','then','there','they','this','those','through','to','too','up','us','very','was',
  'we','were','what','when','where','which','while','who','whom','why','will','with','you',
  'your','yours'
]);

// Sentiment words
const POSITIVE_WORDS = new Set([
  'good','great','excellent','amazing','wonderful','fantastic','best','love','happy','perfect',
  'beautiful','awesome','brilliant','outstanding','superb','delightful','pleased','positive',
  'success','successful','win','winning','benefit','advantage','improve','impressive',
  'exceptional','extraordinary','remarkable','valuable','effective','efficient','innovative'
]);

const NEGATIVE_WORDS = new Set([
  'bad','terrible','awful','horrible','worst','hate','sad','poor','fail','failure','problem',
  'issue','concern','difficult','hard','challenging','weak','flawed','deficient','inadequate',
  'ineffective','decline','decrease','loss','risk','threat','danger','crisis','disaster',
  'critical','severe','disappointing','negative','worse','harmful','damaging','destructive'
]);

// Tokenize sentences
function tokenizeSentences(text) {
  // Remove common abbreviations
  text = text.replace(/Mr\./g, 'Mr').replace(/Mrs\./g, 'Mrs').replace(/Dr\./g, 'Dr');
  
  // Split on sentence boundaries
  const sentences = text.split(/[.!?]+/).map(s => s.trim()).filter(s => s.length > 10);
  return sentences;
}

// Tokenize words
function tokenizeWords(text, removeStop = true) {
  const words = text.toLowerCase().match(/\b[a-z][a-z'-]*\b/g) || [];
  const filtered = words.filter(w => w.length > 2);
  return removeStop ? filtered.filter(w => !STOP_WORDS.has(w)) : filtered;
}

// Calculate TF-IDF scores
function calculateTFIDF(sentences) {
  const sentWords = sentences.map(s => tokenizeWords(s));
  const allWords = new Set(sentWords.flat());
  const n = sentences.length;
  
  const idf = {};
  allWords.forEach(word => {
    const df = sentWords.filter(ws => ws.includes(word)).length;
    idf[word] = Math.log(n / (df + 1));
  });
  
  return sentWords.map(words => {
    if (words.length === 0) return 0;
    const tf = {};
    words.forEach(w => tf[w] = (tf[w] || 0) + 1);
    const score = Object.keys(tf).reduce((sum, w) => sum + (tf[w] / words.length) * idf[w], 0);
    return score;
  });
}

// Score sentences
function scoreSentences(sentences) {
  if (sentences.length < 2) return sentences.map(() => 1);
  
  const tfidf = calculateTFIDF(sentences);
  const maxScore = Math.max(...tfidf);
  return tfidf.map(score => maxScore > 0 ? score / maxScore : 0);
}

// Select top sentences
function selectSentences(sentences, scores, targetCount) {
  const indexed = scores.map((score, i) => ({ score, index: i }));
  indexed.sort((a, b) => b.score - a.score);
  const topIndices = indexed.slice(0, targetCount).map(item => item.index);
  topIndices.sort((a, b) => a - b);
  return topIndices.map(i => sentences[i]);
}

// Sentiment analysis
function analyzeSentiment(text) {
  const words = tokenizeWords(text, false);
  const posCount = words.filter(w => POSITIVE_WORDS.has(w)).length;
  const negCount = words.filter(w => NEGATIVE_WORDS.has(w)).length;
  const total = posCount + negCount;
  
  if (total === 0) {
    return { label: 'Neutral', score: 0, confidence: 'Medium', positive: 0, negative: 0 };
  }
  
  const score = (posCount - negCount) / total;
  let label, confidence;
  
  if (score > 0.3) {
    label = 'Positive';
    confidence = score > 0.5 ? 'High' : 'Medium';
  } else if (score < -0.3) {
    label = 'Negative';
    confidence = score < -0.5 ? 'High' : 'Medium';
  } else {
    label = 'Neutral';
    confidence = 'Medium';
  }
  
  return { label, score: Math.round(score * 100) / 100, confidence, positive: posCount, negative: negCount };
}

// Extract entities
function extractEntities(text) {
  const entities = {
    people: [],
    organizations: [],
    locations: [],
    dates: [],
    numbers: []
  };
  
  // People (capitalized words)
  const peopleMatches = text.match(/\b[A-Z][a-z]+\s+[A-Z][a-z]+\b/g) || [];
  entities.people = [...new Set(peopleMatches)].slice(0, 5);
  
  // Organizations
  const orgMatches = text.match(/\b[A-Z][a-zA-Z]+(?:\s+[A-Z][a-zA-Z]+)*\s+(?:Inc|Corp|Corporation|Ltd|LLC|Company|Co)\b/g) || [];
  entities.organizations = [...new Set(orgMatches)].slice(0, 5);
  
  // Dates
  const dateMatches = text.match(/\b(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{1,2},?\s+\d{4}\b|\b\d{1,2}[/-]\d{1,2}[/-]\d{2,4}\b|\b(?:19|20)\d{2}\b/g) || [];
  entities.dates = [...new Set(dateMatches)].slice(0, 5);
  
  // Numbers
  const numberMatches = text.match(/\$[\d,]+(?:\.\d+)?|\d+(?:\.\d+)?%/g) || [];
  entities.numbers = [...new Set(numberMatches)].slice(0, 5);
  
  // Locations (simple list)
  const locationKeywords = ['America', 'Europe', 'Asia', 'California', 'Texas', 'New York', 'London', 'Paris', 'China', 'India'];
  entities.locations = locationKeywords.filter(loc => text.includes(loc)).slice(0, 5);
  
  return entities;
}

// Extract key phrases
function extractKeyPhrases(text) {
  const words = tokenizeWords(text);
  const freq = {};
  words.forEach(w => freq[w] = (freq[w] || 0) + 1);
  
  const sorted = Object.entries(freq).sort((a, b) => b[1] - a[1]);
  return sorted.slice(0, 8).map(([word]) => word);
}

// Readability score
function calculateReadability(text) {
  const sentences = tokenizeSentences(text);
  const words = text.split(/\s+/);
  
  if (sentences.length === 0 || words.length === 0) {
    return { score: 0, level: 'Unknown' };
  }
  
  const avgWordsPerSent = words.length / sentences.length;
  const score = Math.max(0, Math.min(100, Math.round(100 - avgWordsPerSent * 2)));
  
  let level;
  if (score >= 90) level = 'Very Easy';
  else if (score >= 80) level = 'Easy';
  else if (score >= 70) level = 'Fairly Easy';
  else if (score >= 60) level = 'Standard';
  else if (score >= 50) level = 'Fairly Difficult';
  else if (score >= 30) level = 'Difficult';
  else level = 'Very Difficult';
  
  return { score, level };
}

// Reading time
function readingTime(text) {
  const words = text.split(/\s+/).length;
  const minutes = Math.max(1, Math.ceil(words / 200));
  return { minutes, words, display: `${minutes} min read` };
}

// Main summarize function
function summarize(text, length = 'medium') {
  const sentences = tokenizeSentences(text);
  
  if (sentences.length <= 2) {
    return {
      summary: text,
      stats: {
        originalSentences: sentences.length,
        summarySentences: sentences.length,
        compressionRatio: 100,
        keyPhrases: extractKeyPhrases(text),
        sentiment: analyzeSentiment(text),
        entities: extractEntities(text),
        readingTime: readingTime(text),
        summaryReadingTime: readingTime(text),
        readabilityScore: calculateReadability(text)
      }
    };
  }
  
  const ratios = { short: 0.15, medium: 0.30, long: 0.45 };
  const ratio = ratios[length] || 0.30;
  const targetCount = Math.max(2, Math.min(Math.ceil(sentences.length * ratio), sentences.length - 1));
  
  const scores = scoreSentences(sentences);
  const selected = selectSentences(sentences, scores, targetCount);
  const summaryText = selected.join('. ') + '.';
  
  const originalWords = text.split(/\s+/).length;
  const summaryWords = summaryText.split(/\s+/).length;
  const compressionRatio = Math.round((summaryWords / originalWords) * 100);
  
  return {
    summary: summaryText,
    stats: {
      originalSentences: sentences.length,
      summarySentences: selected.length,
      compressionRatio,
      keyPhrases: extractKeyPhrases(text),
      sentiment: analyzeSentiment(summaryText),
      entities: extractEntities(text),
      readingTime: readingTime(text),
      summaryReadingTime: readingTime(summaryText),
      readabilityScore: calculateReadability(summaryText)
    }
  };
}

// Netlify function handler
exports.handler = async (event) => {
  // Handle CORS
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers': 'Content-Type'
      },
      body: ''
    };
  }
  
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Method not allowed' })
    };
  }
  
  try {
    const body = JSON.parse(event.body || '{}');
    const text = (body.text || '').trim();
    const length = body.length || 'medium';
    
    if (!text) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'No text provided' })
      };
    }
    
    if (text.length > 50000) {
      return {
        statusCode: 400,
        headers: { 'Access-Control-Allow-Origin': '*' },
        body: JSON.stringify({ error: 'Text too long (max 50,000 characters)' })
      };
    }
    
    const result = summarize(text, length);
    
    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*'
      },
      body: JSON.stringify(result)
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      headers: { 'Access-Control-Allow-Origin': '*' },
      body: JSON.stringify({ error: 'Server error' })
    };
  }
};
