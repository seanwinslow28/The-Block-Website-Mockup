/**
 * Lighthouse CI configuration to enforce Core Web Vitals budgets on key
 * routes. Fails the build if budgets are exceeded. See package.json
 * script `lhci` to run.
 */
module.exports = {
  ci: {
    collect: {
      numberOfRuns: 1,
      url: [
        'http://localhost:3000/',
        'http://localhost:3000/prices',
      ],
      startServerCommand: 'npm run build && npm start',
      startServerReadyTimeout: 120000,
    },
    assert: {
      assertions: {
        'largest-contentful-paint': ['error', { maxNumericValue: 2400 }],
        'cumulative-layout-shift': ['error', { maxNumericValue: 0.1 }],
        'interaction-to-next-paint': ['error', { maxNumericValue: 200 }],
        'first-contentful-paint': ['warn', { maxNumericValue: 2000 }],
        'performance': ['warn', { minScore: 0.8 }],
      },
    },
    upload: {
      target: 'temporary-public-storage',
    },
  },
};