/**
 * Login Component
 * Renders the login card with clean form inputs.
 * Links to the AppContext mock login handler to demonstrate session creation.
 */
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { motion } from 'framer-motion';
import { Mail, Lock, LogIn, Info } from 'lucide-react';
import { toast } from 'react-hot-toast';

const Login = () => {
  const { login, user } = useApp();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  // Redirect if already logged in
  React.useEffect(() => {
    if (user) {
      if (user.role === 'admin') {
        navigate('/admin');
      } else {
        navigate('/dashboard');
      }
    }
  }, [user, navigate]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const { email, password } = formData;

    if (!email || !password) {
      toast.error('Please fill in all credentials');
      return;
    }

    // Determine mock role based on email keyword
    const role = email.toLowerCase().includes('admin') ? 'admin' : 'voter';
    const name = role === 'admin' ? 'System Administrator' : 'Jane Doe';

    login({
      id: role === 'admin' ? 'admin-id-999' : 'user-id-123',
      name,
      email,
      role,
      token: 'mock-jwt-auth-token-xyz'
    });
  };

  return (
    <div className="flex items-center justify-center py-10 md:py-16">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'easeOut' }}
        className="w-full max-w-md"
      >
        <div className="glass-panel p-8 md:p-10 rounded-3xl shadow-2xl relative overflow-hidden">
          {/* Accent decoration */}
          <div className="absolute top-0 left-0 w-full h-[4px] bg-gradient-to-r from-blue-500 via-indigo-500 to-cyan-500" />
          
          <div className="text-center space-y-2 mb-8">
            <h2 className="text-2xl font-bold font-outfit text-white">Voter Sign In</h2>
            <p className="text-xs text-gray-400">
              Access your digital ballot box and cast your vote
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {/* Email Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                Email Address
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <Mail size={16} />
                </span>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@example.com"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass-input block"
                  required
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-300 uppercase tracking-wider block">
                Password
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-gray-400">
                  <Lock size={16} />
                </span>
                <input
                  type="password"
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                  className="w-full pl-10 pr-4 py-3 rounded-xl text-sm glass-input block"
                  required
                />
              </div>
            </div>

            {/* Action Buttons */}
            <button
              type="submit"
              className="w-full flex items-center justify-center space-x-2 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-lg shadow-blue-500/20 hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all cursor-pointer mt-6"
            >
              <LogIn size={16} />
              <span>Login Securely</span>
            </button>
          </form>

          {/* Dev Hint Box */}
          <div className="mt-8 p-4 rounded-xl bg-indigo-950/40 border border-indigo-500/10 space-y-1.5 text-xs text-indigo-300">
            <div className="flex items-center space-x-1.5 font-bold">
              <Info size={14} className="text-indigo-400" />
              <span>Developer Testing Tips:</span>
            </div>
            <ul className="list-disc list-inside space-y-1 text-indigo-400/90 pl-1">
              <li>Use any standard email to log in as a <strong>Voter</strong>.</li>
              <li>Include <code className="bg-indigo-950 px-1 py-0.5 rounded text-indigo-200">admin</code> in the email to log in as an <strong>Administrator</strong>.</li>
            </ul>
          </div>

          <div className="text-center mt-6 text-xs text-gray-400">
            Don't have an account?{' '}
            <Link to="/register" className="text-blue-400 hover:underline font-semibold">
              Register Here
            </Link>
          </div>

        </div>
      </motion.div>
    </div>
  );
};

export default Login;
