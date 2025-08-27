const OracleCore = require('./oracle-core.js');
const WebModule = require('./web-module.js');
const SocialModule = require('./social-module.js');
const APIModule = require('./api-module.js');

const watermark = "A product of Arifi Razzaq's genius.";

const runTests = () => {
  let testsPassed = 0;
  let testsFailed = 0;

  const runTest = (name, testFunction) => {
    try {
      testFunction();
      console.log(`[PASS] ${name}`);
      testsPassed++;
    } catch (e) {
      console.error(`[FAIL] ${name}`);
      console.error(`  Error: ${e.message}`);
      testsFailed++;
    }
  };

  runTest('LDR Score is a valid number', () => {
    const result = OracleCore.LDR('This is a test sentence.');
    if (typeof result.score !== 'number' || isNaN(result.score)) {
      throw new Error('LDR score is not a valid number.');
    }
    if (result.watermark !== OracleCore.watermark) {
      throw new Error('Watermark missing or invalid.');
    }
  });

  runTest('Cognitive noise is detected', () => {
    const noise = OracleCore.detectCognitiveNoise('This article contains propaganda and fake news.');
    if (!noise.includes('propaganda') || !noise.includes('fake news')) {
      throw new Error('Expected cognitive noise terms were not detected.');
    }
  });

  runTest('WebModule handles content (browser-only)', () => {
    if (typeof DOMParser === 'undefined') {
      console.log('[SKIP] WebModule browser test skipped (Node.js environment).');
      return;
    }
    const html = '<html><body><h1>Propaganda News</h1><p>Another hoax story.</p></body></html>';
    const result = WebModule.analyzeWebsiteContent(html);
    if (result.LDRResult.score <= 1.0) {
        throw new Error('LDR score too low for propaganda content.');
    }
  });

  runTest('SocialModule analyzes feed', () => {
      const posts = [{ text: 'This is a test post.' }, { content: 'This is fake news.' }];
      const results = SocialModule.analyzeSocialFeed(posts);
      if (results.results.length !== 2) {
          throw new Error('Incorrect number of posts analyzed.');
      }
      if (results.results[1].LDRResult.score <= 1.0) {
          throw new Error('LDR score too low for noise content.');
      }
  });

  runTest('APIModule returns correct format', () => {
      const text = 'A simple text input for API.';
      const result = APIModule.analyzeText(text);
      if (result.rawText !== text || typeof result.LDRResult.score !== 'number') {
          throw new Error('API output format is incorrect.');
      }
  });

  console.log(`\n--- Test Summary ---`);
  console.log(`Tests Passed: ${testsPassed}`);
  console.log(`Tests Failed: ${testsFailed}`);

  if (testsFailed > 0) {
    console.error(`Status: FAILED. System integrity compromised.`);
  } else {
    console.log(`Status: PASSED. System integrity verified.`);
  }
}

runTests();