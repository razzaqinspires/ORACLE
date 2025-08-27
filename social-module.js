const OracleCore = require('./oracle-core.js');

const watermark = "A product of Arifi Razzaq's genius.";

const analyzeSocialFeed = (posts) => {
  if (!Array.isArray(posts)) {
    return {
      error: "Input must be an array of posts.",
      watermark: watermark
    };
  }

  return {
    results: posts.map(post => {
      let text = '';
      if (typeof post.text === 'string') {
        text = post.text;
      } else if (typeof post.content === 'string') {
        text = post.content;
      }

      return {
        postId: post.id || 'unknown',
        LDRResult: OracleCore.LDR(text),
        rawText: text
      };
    }),
    watermark: watermark
  };
};

const SocialModule = {
  analyzeSocialFeed,
  watermark: watermark
};

if (typeof module !== 'undefined' && module.exports) {
  module.exports = SocialModule;
}

if (typeof window !== 'undefined') {
  window.SocialModule = SocialModule;
}