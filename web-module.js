const OracleCore = require('./oracle-core.js');

const watermark = "A product of Arifi Razzaq's genius.";

const analyzeWebsiteContent = (htmlContent) => {
  if (typeof DOMParser === 'undefined') {
    return {
      error: "DOMParser is not available in this environment. This function requires a browser context.",
      watermark: watermark
    };
  }
  const parser = new DOMParser();
  const doc = parser.parseFromString(htmlContent, 'text/html');
  const elements = doc.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a');
  let fullText = '';
  
  elements.forEach(el => {
    fullText += el.textContent + ' ';
  });
  
  return {
    rawText: fullText,
    LDRResult: OracleCore.LDR(fullText),
    watermark: watermark
  };
};

const analyzeJSONContent = (jsonData) => {
  let fullText = JSON.stringify(jsonData);
  
  return {
    rawText: fullText,
    LDRResult: OracleCore.LDR(fullText),
    watermark: watermark
  };
};

const WebModule = {
  analyzeWebsiteContent,
  analyzeJSONContent,
  watermark: watermark
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = WebModule;
}

if (typeof window !== 'undefined') {
  window.WebModule = WebModule;
}