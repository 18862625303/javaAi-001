// backend/middleware/auth.js
require('dotenv').config();

const { API_TOKEN_SECRET, ADMIN_TOKEN_SECRET } = process.env;

if (!API_TOKEN_SECRET || !ADMIN_TOKEN_SECRET) {
  throw new Error('API_TOKEN_SECRET and ADMIN_TOKEN_SECRET must be defined in your .env file');
}

/**
 * Middleware to authenticate requests.
 * It checks for a Bearer token in the Authorization header.
 * Differentiates between 'admin' and 'user' roles.
 */
const authenticate = (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Unauthorized: No token provided.' });
  }

  const token = authHeader.split(' ')[1];

  if (token === ADMIN_TOKEN_SECRET) {
    req.user = { role: 'admin' };
    return next();
  }
  
  if (token === API_TOKEN_SECRET) {
    req.user = { role: 'user' };
    return next();
  }
  
  return res.status(403).json({ message: 'Forbidden: Invalid token.' });
};

/**
 * Middleware to ensure the user has 'admin' privileges.
 * This should be used after the `authenticate` middleware.
 */
const isAdmin = (req, res, next) => {
    if (req.user && req.user.role === 'admin') {
        return next();
    }
    return res.status(403).json({ message: 'Forbidden: Admin access required.' });
}

module.exports = {
    authenticate,
    isAdmin,
};
