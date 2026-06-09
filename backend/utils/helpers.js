/**
 * Helper Utility Functions
 * Contains functions for response formatting and token generation.
 */

// Generate a JSON Web Token (JWT) placeholder
const generateToken = (id) => {
  // In the future: return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });
  return `mock-jwt-token-for-user-${id}`;
};

// Format API response standard payload
const formatResponse = (status, message, data = null) => {
  return {
    status,
    message,
    data,
    timestamp: new Date().toISOString()
  };
};

module.exports = {
  generateToken,
  formatResponse
};
