const { test } = require('node:test');
const assert = require('node:assert/strict');
const { safeRequestUrl, LOG_FORMAT } = require('../src/config/requestLogger');

test('request logging strips OAuth query parameters from logged URLs', () => {
  const safeUrl = safeRequestUrl({
    originalUrl: '/api/auth/google/callback?code=oauth-code-value&state=oauth-state-value',
  });

  assert.equal(safeUrl, '/api/auth/google/callback');
  assert.doesNotMatch(safeUrl, /oauth-code-value|oauth-state-value/);
  assert.match(LOG_FORMAT, /:safe-url/);
  assert.doesNotMatch(LOG_FORMAT, /:url\b/);
});
