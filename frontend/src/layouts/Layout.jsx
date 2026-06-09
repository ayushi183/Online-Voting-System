/**
 * Reusable Page Layout Structure
 * Sets up a consistent grid frame with responsive navbar, main content, and footer.
 * Enhances aesthetics with absolute-positioned glowing radial gradient backdrops.
 */
import React from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

const Layout = ({ children }) => {
  return (
    <div className="relative min-h-screen flex flex-col bg-[#030712] text-gray-100 overflow-hidden font-sans">
      
      {/* Background Ambient Glow Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Top-Right Purple Glow */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-indigo-600/15 blur-[120px]" />
        {/* Mid-Left Blue Glow */}
        <div className="absolute top-[30%] left-[-15%] w-[600px] h-[600px] rounded-full bg-blue-600/10 blur-[130px]" />
        {/* Bottom-Right Teal Glow */}
        <div className="absolute bottom-[-10%] right-[10%] w-[500px] h-[500px] rounded-full bg-cyan-600/10 blur-[120px]" />
      </div>

      {/* Navigation Header */}
      <Navbar />

      {/* Main Content Area */}
      <main className="relative z-10 flex-grow w-full max-w-7xl mx-auto px-6 py-10 md:py-16 flex flex-col justify-start">
        {children}
      </main>

      {/* Footer Section */}
      <Footer />
    </div>
  );
};

export default Layout;
