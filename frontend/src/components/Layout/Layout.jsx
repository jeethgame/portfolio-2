import React from 'react';
import Navigation from './Navigation';
import Footer from './Footer';
import AnimatedBackground from '../UI/AnimatedBackground';

const Layout = ({ children }) => {
  return (
    <div className="min-h-screen bg-black text-white relative overflow-hidden">
      <AnimatedBackground />
      <Navigation />
      <main className="relative z-10">
        {children}
      </main>
      <Footer />
    </div>
  );
};

export default Layout;