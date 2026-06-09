/**
 * Authentication Middleware Placeholder
 * In the future, this will verify the JWT token sent in headers.
 * Currently, it attaches a mock user object to the request for testing.
 */
const protect = async (req, res, next) => {
  let token;

  // Check for Authorization Header starting with Bearer
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    try {
      token = req.headers.authorization.split(' ')[1];
      // Mock parsing user from token
      req.user = {
        id: 'mock-user-id-123',
        name: 'John Doe',
        email: 'voter@example.com',
        role: 'voter'
      };
      return next();
    } catch (error) {
      res.status(401);
      return next(new Error('Not authorized, token validation failed'));
    }
  }

  // Pass-through for development: Attach standard voter mock user
  req.user = {
    id: 'mock-user-id-123',
    name: 'Jane Doe',
    email: 'voter@example.com',
    role: 'voter' // Set to 'admin' to simulate admin actions
  };
  next();
};

/**
 * Admin role verification middleware
 */
const admin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    res.status(403);
    next(new Error('Access denied: Requires administrator credentials'));
  }
};

module.exports = { protect, admin };
