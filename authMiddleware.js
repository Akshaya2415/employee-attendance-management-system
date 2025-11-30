// backend/middleware/authMiddleware.js
const jwt = require('jsonwebtoken');

module.exports = function (req, res, next) {
  try {
    const authHeader = req.header('Authorization') || '';
    // Expect header: Authorization: Bearer <token>
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7) : null;
    if (!token) return res.status(401).json({ message: 'No token provided' });

    const decoded = jwt.verify(token, process.env.JWT_SECRET || process.env.JWT_SECRET || 'some_super_secret_here');
    if (!decoded || !decoded.id) return res.status(401).json({ message: 'Invalid token' });

    // Attach user data (id) to req
    req.user = { id: decoded.id };
    next();
  } catch (err) {
    console.error('authMiddleware error:', err);
    return res.status(401).json({ message: 'Invalid token' });
  }
};