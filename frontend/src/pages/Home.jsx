/**
 * Homepage Component
 * Implements a premium, modern, and resume-worthy landing experience.
 * Features an engaging hero section, description banners, and value props
 * styled with glassmorphism panel containers and fluid Framer Motion triggers.
 */
import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShieldCheck, Cpu, Zap, Award, BarChart3, HelpCircle } from 'lucide-react';

const Home = () => {
  // Animation presets
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { y: 30, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: 'spring', stiffness: 100 }
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="space-y-24 py-6"
    >
      
      {/* 1. HERO SECTION */}
      <section className="text-center space-y-8 max-w-4xl mx-auto py-8">
        
        {/* Trust badge */}
        <motion.div
          variants={itemVariants}
          className="inline-flex items-center space-x-2 px-3 py-1.5 rounded-full bg-blue-600/10 border border-blue-500/20 text-xs font-semibold text-blue-400 font-outfit"
        >
          <ShieldCheck size={14} />
          <span>AES-256 Encrypted & Secure</span>
        </motion.div>

        {/* Hero Title */}
        <motion.h1
          variants={itemVariants}
          className="text-4xl md:text-6xl font-extrabold font-outfit tracking-tight leading-tight"
        >
          Secure Online <br />
          <span className="gradient-text font-extrabold">Voting System</span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="text-base md:text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed"
        >
          Cast your ballot securely and transparently. Our platform leverages advanced encryption 
          techniques to guarantee voter anonymity and tamper-proof election outcomes.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4"
        >
          <Link
            to="/login"
            className="w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover:-translate-y-0.5 transition-all text-center"
          >
            Get Started & Vote
          </Link>
          <Link
            to="/results"
            className="w-full sm:w-auto flex items-center justify-center space-x-2 px-8 py-4 glass-panel glass-panel-hover text-white font-semibold rounded-xl hover:-translate-y-0.5 transition-all text-center"
          >
            <BarChart3 size={18} className="text-blue-400" />
            <span>View Live Results</span>
          </Link>
        </motion.div>

      </section>

      {/* 2. VALUE PROPS (GLASSMORPHISM CARDS) */}
      <section className="space-y-12">
        <div className="text-center space-y-2">
          <h2 className="text-2xl md:text-3xl font-bold font-outfit text-white">
            Why Choose SecureVote?
          </h2>
          <p className="text-sm text-gray-400 max-w-lg mx-auto">
            Our technology stack is engineered for maximum reliability, speed, and defense.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Card 1: Cryptographic security */}
          <motion.div
            variants={itemVariants}
            className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col space-y-4"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-600/10 flex items-center justify-center text-blue-400">
              <ShieldCheck size={24} />
            </div>
            <h3 className="text-lg font-bold text-white font-outfit">
              End-to-End Encryption
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Every vote cast is encrypted locally inside the browser using cryptographic protocols 
              before being safely transmitted to our databases.
            </p>
          </motion.div>

          {/* Card 2: Live audits */}
          <motion.div
            variants={itemVariants}
            className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col space-y-4"
          >
            <div className="w-12 h-12 rounded-xl bg-indigo-600/10 flex items-center justify-center text-indigo-400">
              <Cpu size={24} />
            </div>
            <h3 className="text-lg font-bold text-white font-outfit">
              Tamper-Proof Database
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Integrated auditing models trace connection logs and ledger updates, ensuring that
              records cannot be injected, modified, or deleted once published.
            </p>
          </motion.div>

          {/* Card 3: Anonymity */}
          <motion.div
            variants={itemVariants}
            className="glass-panel glass-panel-hover p-8 rounded-2xl flex flex-col space-y-4"
          >
            <div className="w-12 h-12 rounded-xl bg-cyan-600/10 flex items-center justify-center text-cyan-400">
              <Zap size={24} />
            </div>
            <h3 className="text-lg font-bold text-white font-outfit">
              Zero-Knowledge Verification
            </h3>
            <p className="text-sm text-gray-400 leading-relaxed">
              Validate your voting receipt without revealing who you voted for. We strictly detach 
              voter identities from cast ballots.
            </p>
          </motion.div>

        </div>
      </section>

      {/* 3. STEP-BY-STEP PROCESS */}
      <section className="glass-panel p-10 md:p-16 rounded-3xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-blue-600/5 blur-[90px] rounded-full pointer-events-none" />
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <div className="space-y-6">
            <span className="text-xs font-bold uppercase tracking-wider text-blue-400">How It Works</span>
            <h2 className="text-3xl md:text-4xl font-bold font-outfit leading-tight text-white">
              Casting your ballot is just a few steps away.
            </h2>
            <p className="text-sm text-gray-400 leading-relaxed">
              We've streamlined the online voting process to ensure that security doesn't compromise 
              user experience. You can securely vote on any device.
            </p>
            <div className="pt-4">
              <Link
                to="/register"
                className="inline-flex items-center space-x-2 px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-sm font-semibold transition-all shadow-md shadow-blue-500/10"
              >
                <span>Register Now</span>
                <Zap size={14} />
              </Link>
            </div>
          </div>

          <div className="space-y-6">
            
            {/* Step 1 */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full bg-blue-600/10 flex items-center justify-center font-bold text-blue-400 shrink-0">
                1
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Account Verification</h4>
                <p className="text-xs text-gray-400 mt-1">
                  Authenticate your identity using your official voter reference number.
                </p>
              </div>
            </div>

            {/* Step 2 */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full bg-indigo-600/10 flex items-center justify-center font-bold text-indigo-400 shrink-0">
                2
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Select Active Election</h4>
                <p className="text-xs text-gray-400 mt-1">
                  Browse list of elections you are eligible to participate in.
                </p>
              </div>
            </div>

            {/* Step 3 */}
            <div className="flex space-x-4">
              <div className="w-10 h-10 rounded-full bg-cyan-600/10 flex items-center justify-center font-bold text-cyan-400 shrink-0">
                3
              </div>
              <div>
                <h4 className="text-base font-bold text-white">Cast Ballot</h4>
                <p className="text-xs text-gray-400 mt-1">
                  Submit your choices securely and generate your cryptographic vote receipt.
                </p>
              </div>
            </div>

          </div>

        </div>
      </section>

    </motion.div>
  );
};

export default Home;
