// Navbar Component
import React from 'react';
import { Link } from 'react-router-dom';
import { Compass } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 h-20 bg-surface/80 backdrop-blur-xl border-b border-outline-variant/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-full flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-surface-container-high flex items-center justify-center group-hover:bg-primary-container transition-colors duration-300">
            <Compass className="w-6 h-6 text-primary" />
          </div>
          <span className="font-display font-bold text-xl tracking-tight text-on-surface">Luminescent Path</span>
        </Link>
        <div className="flex items-center gap-6">
          <Link to="/" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Home</Link>
          <Link to="/interests" className="text-on-surface-variant hover:text-primary transition-colors text-sm font-medium">Interests</Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
