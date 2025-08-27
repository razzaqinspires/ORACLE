const watermark = "A product of Arifi Razzaq's genius.";

const cognitiveNoiseDB = [
  "bias", "hoax", "agenda", "fake news", "clickbait", "propaganda"
];

const calculateLinguisticEntropy = (text) => {
  const words = text.toLowerCase().split(/\s+/).filter(Boolean);
  const wordCounts = words.reduce((acc, word) => {
    acc[word] = (acc[word] || 0) + 1;
    return acc;
  }, {});
  
  let entropy = 0;
  for (const word in wordCounts) {
    const probability = wordCounts[word] / words.length;
    entropy -= probability * Math.log2(probability);
  }
  
  return entropy;
};

const detectCognitiveNoise = (text) => {
  const lowercaseText = text.toLowerCase();
  const detectedNoise = new Set();
  
  cognitiveNoiseDB.forEach(noiseTerm => {
    if (lowercaseText.includes(noiseTerm)) {
      detectedNoise.add(noiseTerm);
    }
  });
  
  return Array.from(detectedNoise);
};

const LDR = (text) => {
  const entropy = calculateLinguisticEntropy(text);
  const detectedNoise = detectCognitiveNoise(text);
  const noiseFactor = detectedNoise.length > 0 ? 1.0 + Math.sqrt(detectedNoise.length) : 1.0;
  
  return {
    score: entropy * noiseFactor,
    watermark: watermark
  };
};

const OracleCore = {
  LDR,
  calculateLinguisticEntropy,
  detectCognitiveNoise,
  watermark: watermark
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = OracleCore;
}

if (typeof window !== 'undefined') {
  window.OracleCore = OracleCore;
}