
const csurf = require('csurf');

const csrfProtection = csurf({
  cookie: {
    httpOnly: true,
    sameSite: 'strict',
    secure: process.env.NODE_ENV === 'production'
  }
});

const csrfTokenHandler = (req, res) => {
  res.json({
    success: true,
    csrfToken: req.csrfToken()
  });
};

const csrfErrorHandler = (err, req, res, next) => {
  if (err && err.code === 'EBADCSRFTOKEN') {
    return res.status(403).json({
      success: false,
      message: 'Невірний CSRF токен'
    });
  }
  next(err);
};

module.exports = {
  csrfProtection,
  csrfTokenHandler,
  csrfErrorHandler
};
