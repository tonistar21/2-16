
const rateLimit = require('express-rate-limit');

const standardResponse = (message) => ({
  success: false,
  message
});

const apiRateLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 100,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => res.status(429).json(standardResponse('Занадто багато запитів (API). Спробуйте пізніше.'))
});

const authRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => res.status(429).json(standardResponse('Занадто багато спроб авторизації. Спробуйте пізніше.'))
});

const createRateLimiter = rateLimit({
  windowMs: 60 * 60 * 1000,
  limit: 10,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req, res) => res.status(429).json(standardResponse('Ліміт створення вичерпано. Спробуйте пізніше.'))
});

module.exports = {
  apiRateLimiter,
  authRateLimiter,
  createRateLimiter
};
