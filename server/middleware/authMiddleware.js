const jwt = require('jsonwebtoken');

// Protect routes
const protect = (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer TOKEN
    if (!token) {
      return res.status(401).json({ message: 'Not authorized, token missing' });
    }

    const decoded = jwt.verify(token, 'secretkey');
    req.user = decoded; // id and role
    next();
  } catch (error) {
    res.status(401).json({ message: 'Not authorized, token invalid', error });
  }
};

// Check role (example: employer)
const authorize = (role) => {
  return (req, res, next) => {
    if (req.user.role !== role) {
      return res.status(403).json({ message: 'Forbidden: Insufficient rights' });
    }
    next();
  };
};

module.exports = { protect, authorize };
