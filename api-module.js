const OracleCore = require('./oracle-core.js');

const watermark = "A product of Arifi Razzaq's genius.";

const analyzeText = (inputText) => {
  if (typeof inputText !== 'string') {
    return {
      error: "Input must be a string.",
      watermark: watermark
    };
  }
  
  return {
    LDRResult: OracleCore.LDR(inputText),
    rawText: inputText,
    watermark: watermark
  };
};

const APIModule = {
  analyzeText,
  watermark: watermark
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = APIModule;
}

if (typeof window !== 'undefined') {
  window.APIModule = APIModule;
}