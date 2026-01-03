
const parseAllowedOrigins = () => {
  const raw = process.env.ALLOWED_ORIGINS || '';
  const trimmed = raw.trim();
  if (!trimmed) return [];
  if (trimmed === '*') return ['*'];
  return trimmed.split(',').map(s => s.trim()).filter(Boolean);
};

const checkOriginHeader = (req, res, next) => {
  const allowed = parseAllowedOrigins();
  if (allowed.includes('*')) return next();

  const origin = req.headers.origin;
  if (!origin) return next();

  if (!allowed.includes(origin)) {
    return res.status(403).json({
      success: false,
      message: 'Заборонений Origin'
    });
  }

  next();
};

module.exports = { checkOriginHeader };
