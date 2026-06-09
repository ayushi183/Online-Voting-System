/**
 * NotFound Component
 * Handles the fallback routing when a voter accesses an invalid URL paths.
 * Renders a glassmorphic 404 block with navigation redirect triggers.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldAlert, Home } from 'lucide-react';

const NotFound = () => {
  return (
    <div className="flex items-center justify-center py-12 md:py-24 text-center">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4 }}
        className="max-w-md w-full"
      >
        <div className="glass-panel p-10 md:p-12 rounded-3xl space-y-6 shadow-2xl relative overflow-hidden">
          {/* Glowing accent circle */}
          <div className="absolute -top-10 -left-10 w-24 h-24 bg-rose-500/10 blur-xl rounded-full" />
          
          <div className="w-16 h-16 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-400 mx-auto">
            <ShieldAlert size={36} />
          </div>

          <div className="space-y-2">
            <h1 className="text-5xl font-extrabold font-outfit text-white">404</h1>
            <h2 className="text-xl font-bold font-outfit text-white">Security Route Blocked</h2>
            <p className="text-xs text-gray-400 leading-relaxed max-w-xs mx-auto">
              The requested address does not exist or has been archived due to cryptographic verification guidelines.
            </p>
          </div>

          <hr className="border-white/5" />

          <Link
            to="/"
            className="inline-flex items-center justify-center space-x-2 px-6 py-3 w-full bg-blue-600 hover:bg-blue-500 text-white rounded-xl text-xs font-semibold shadow-lg shadow-blue-500/10 hover:shadow-blue-500/20 transition-all cursor-pointer"
          >
            <Home size={14} />
            <span>Return to Secure Home</span>
          </Link>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;
