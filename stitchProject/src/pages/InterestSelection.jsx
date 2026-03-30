import React, { useRef, useEffect } from 'react';
import { Search } from 'lucide-react';
import withLayout from '../hoc/withLayout';

const InterestSelection = () => {
  const searchInputRef = useRef(null);

  // Focus the input when entering this page automatically
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl bg-surface-container-low p-8 rounded-xl relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
        
        <h1 className="text-4xlfont-bold mb-4 font-display">What interests you?</h1>
        <p className="text-on-surface-variant mb-8 text-lg">
          Select areas of interest to guide our AI in finding the highest matching careers for you.
        </p>

        <div className="relative mb-8 z-10">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-outline" />
          </div>
          <input
            ref={searchInputRef}
            type="text"
            className="w-full bg-surface-container-lowest text-on-surface border-none rounded-xl h-14 pl-12 pr-4 focus:ring-2 focus:ring-tertiary focus:bg-surface-bright glow-shadow transition-all"
            placeholder="Search for subjects, skills, or fields..."
          />
        </div>

        <div className="flex flex-wrap gap-3">
          {['Artificial Intelligence', 'Cybersecurity', 'User Research', 'Data Science', 'Graphic Design'].map(skill => (
            <button key={skill} className="px-4 py-2 bg-surface-variant rounded-md text-sm hover:bg-primary-container hover:text-on-primary-fixed transition-colors">
              {skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default withLayout(InterestSelection);
