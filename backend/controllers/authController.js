/**
 * Auth Controller
 * Contains mock registration and login controller endpoints.
 * Authentication logic (hashing, JWT generation) will be implemented here later.
 */

// @desc    Register a new user
// @route   POST /api/auth/register
// @access  Public
const registerUser = async (req, res, next) => {
  try {
    const { name, email, password, voterId } = req.body;

    // Simple request payload validation
    if (!name || !email || !password || !voterId) {
      res.status(400);
      throw new Error('Please enter all required registration details');
    }

    // Mock successful registration response
    res.status(201).json({
      status: 'success',
      message: 'User registered successfully (Mock API)',
      user: {
        id: 'mock-user-123',
        name,
        email,
        voterId,
        role: 'voter',
        token: 'mock-jwt-token-string-xyz'
      }
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Authenticate a user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400);
      throw new Error('Please enter email and password');
    }

    // Mock successful login response
    // For demonstration, if user logins with "admin@voting.com", mock admin role
    const role = email.toLowerCase().includes('admin') ? 'admin' : 'voter';

    res.status(200).json({
      status: 'success',
      message: 'Login successful (Mock API)',
      user: {
        id: role === 'admin' ? 'mock-admin-999' : 'mock-user-123',
        name: role === 'admin' ? 'System Administrator' : 'Jane Doe',
        email,
        role,
        token: 'mock-jwt-token-string-xyz'
      }
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  registerUser,
  loginUser
};
