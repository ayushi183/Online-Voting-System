/**
 * Navigation Bar Component
 * Responsive header using Tailwind v4 grid/flex utilities and custom glassmorphism.
 * Includes conditional route links based on user session status and role (Voter/Admin).
 */
import React, { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { Menu, X, Vote, LogIn, LogOut, LayoutDashboard, BarChart3, ShieldAlert, Users } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const { user, logout, toggleMockRole } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  // Nav link active class helper
  const getLinkClass = ({ isActive }) =>
    `flex items-center space-x-1 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
      isActive
        ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
        : 'text-gray-300 hover:text-white hover:bg-gray-800/40'
    }`;

  return (
    <nav className="sticky top-0 z-40 w-full glass-panel border-b border-white/5 py-4 px-6 md:px-12 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        
        {/* Brand Logo */}
        <Link to="/" className="flex items-center space-x-2 text-white font-outfit font-bold text-xl tracking-tight">
          <motion.div
            whileHover={{ rotate: 15, scale: 1.05 }}
            className="p-2 bg-blue-600 rounded-lg shadow-lg shadow-blue-500/30 flex items-center justify-center"
          >
            <Vote size={22} className="text-white" />
          </motion.div>
          <span>
            Secure<span className="text-blue-400">Vote</span>
          </span>
        </Link>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center space-x-2">
          <NavLink to="/" className={getLinkClass}>
            Home
          </NavLink>
          <NavLink to="/results" className={getLinkClass}>
            <BarChart3 size={16} className="mr-1" />
            Live Results
          </NavLink>

          {user && (
            <>
              {user.role === 'voter' ? (
                <NavLink to="/dashboard" className={getLinkClass}>
                  <LayoutDashboard size={16} className="mr-1" />
                  Voter Dashboard
                </NavLink>
              ) : (
                <NavLink to="/admin" className={getLinkClass}>
                  <ShieldAlert size={16} className="mr-1" />
                  Admin Dashboard
                </NavLink>
              )}
            </>
          )}
        </div>

        {/* Authentication Controls (Desktop) */}
        <div className="hidden md:flex items-center space-x-4">
          {user ? (
            <div className="flex items-center space-x-3">
              {/* Dev Shortcut: Switch Role */}
              <button
                onClick={toggleMockRole}
                title="Dev Tool: Toggle Voter vs Admin"
                className="flex items-center space-x-1 px-3 py-1.5 text-xs font-semibold bg-indigo-600/30 hover:bg-indigo-600/50 text-indigo-300 rounded border border-indigo-500/20 transition-all cursor-pointer"
              >
                <Users size={12} />
                <span>Switch Role ({user.role})</span>
              </button>

              <span className="text-sm text-gray-400 font-medium">
                {user.name}
              </span>
              
              <button
                onClick={handleLogout}
                className="flex items-center space-x-1 px-4 py-2 bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 rounded-lg text-sm font-semibold border border-rose-500/20 transition-all cursor-pointer"
              >
                <LogOut size={14} />
                <span>Logout</span>
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <Link
                to="/login"
                className="flex items-center space-x-1 px-4 py-2 text-gray-300 hover:text-white text-sm font-medium transition-all"
              >
                <LogIn size={14} />
                <span>Sign In</span>
              </Link>
              <Link
                to="/register"
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold shadow-lg shadow-blue-500/20 hover:shadow-blue-500/35 transition-all"
              >
                Register
              </Link>
            </div>
          )}
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center space-x-2">
          {user && (
            <button
              onClick={toggleMockRole}
              className="p-1.5 text-[10px] bg-indigo-600/20 text-indigo-300 rounded border border-indigo-500/20"
            >
              Switch Role ({user.role})
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-gray-400 hover:text-white rounded-lg hover:bg-gray-800/50 transition-all cursor-pointer"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden mt-4 overflow-hidden rounded-xl bg-gray-950/90 border border-white/5 shadow-xl"
          >
            <div className="flex flex-col space-y-2 p-4">
              <NavLink
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium ${
                    isActive ? 'bg-blue-600/20 text-blue-400' : 'text-gray-300 hover:bg-gray-900'
                  }`
                }
              >
                Home
              </NavLink>
              
              <NavLink
                to="/results"
                onClick={() => setMobileMenuOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-2.5 rounded-lg text-sm font-medium ${
                    isActive ? 'bg-blue-600/20 text-blue-400' : 'text-gray-300 hover:bg-gray-900'
                  }`
                }
              >
                Live Results
              </NavLink>

              {user && (
                <>
                  {user.role === 'voter' ? (
                    <NavLink
                      to="/dashboard"
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 rounded-lg text-sm font-medium ${
                          isActive ? 'bg-blue-600/20 text-blue-400' : 'text-gray-300 hover:bg-gray-900'
                        }`
                      }
                    >
                      Voter Dashboard
                    </NavLink>
                  ) : (
                    <NavLink
                      to="/admin"
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) =>
                        `block px-4 py-2.5 rounded-lg text-sm font-medium ${
                          isActive ? 'bg-blue-600/20 text-blue-400' : 'text-gray-300 hover:bg-gray-900'
                        }`
                      }
                    >
                      Admin Dashboard
                    </NavLink>
                  )}
                </>
              )}

              <hr className="border-white/5 my-2" />

              {user ? (
                <div className="space-y-2 px-4 py-2">
                  <div className="text-sm font-medium text-gray-400">
                    Logged in as: <span className="text-white">{user.name}</span>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center justify-center space-x-1 py-2 bg-rose-600/20 hover:bg-rose-600/40 text-rose-300 rounded-lg text-sm font-semibold border border-rose-500/20 transition-all cursor-pointer"
                  >
                    <LogOut size={14} />
                    <span>Logout</span>
                  </button>
                </div>
              ) : (
                <div className="flex flex-col space-y-2 pt-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 text-gray-300 hover:text-white text-sm font-medium"
                  >
                    Sign In
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full text-center py-2.5 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold"
                  >
                    Register
                  </Link>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
