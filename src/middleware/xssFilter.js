
const createDOMPurify = require('dompurify');
const { JSDOM } = require('jsdom');

const window = new JSDOM('').window;
const DOMPurify = createDOMPurify(window);

const xssFilterOutput = (req, res, next) => {
  const originalJson = res.json;

  res.json = function (data) {
    const sanitizeData = (obj) => {
      if (!obj) return obj;

      if (typeof obj === 'string') {
        return DOMPurify.sanitize(obj, {
          ALLOWED_TAGS: [],
          ALLOWED_ATTR: []
        });
      }

      if (Array.isArray(obj)) {
        return obj.map(item => sanitizeData(item));
      }

      if (typeof obj === 'object') {
        const sanitized = {};
        for (const key in obj) {
          if (Object.prototype.hasOwnProperty.call(obj, key)) {
            sanitized[key] = sanitizeData(obj[key]);
          }
        }
        return sanitized;
      }

      return obj;
    };

    if (data && typeof data === 'object') {
      data = sanitizeData(data);
    }

    return originalJson.call(this, data);
  };

  next();
};

const validateContentType = (req, res, next) => {
  const allowed = ['application/json', 'application/x-www-form-urlencoded'];

  if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
    const contentType = req.headers['content-type'];

    if (!contentType || !allowed.some(t => contentType.includes(t))) {
      return res.status(415).json({
        success: false,
        message: 'Непідтримуваний тип контенту'
      });
    }
  }

  next();
};

module.exports = {
  xssFilterOutput,
  validateContentType
};
