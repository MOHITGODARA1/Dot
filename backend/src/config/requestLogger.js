const morgan = require('morgan');

function safeRequestUrl(req) {
  const requestUrl = req.originalUrl || req.url || '/';
  const queryIndex = requestUrl.indexOf('?');
  return queryIndex === -1 ? requestUrl : requestUrl.slice(0, queryIndex);
}

morgan.token('safe-url', safeRequestUrl);

const LOG_FORMAT =
  ':remote-addr - :remote-user [:date[clf]] ":method :safe-url HTTP/:http-version" :status :res[content-length] ":user-agent"';

function createRequestLogger() {
  return morgan(LOG_FORMAT);
}

module.exports = { createRequestLogger, safeRequestUrl, LOG_FORMAT };
