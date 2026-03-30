import React, { useRef, useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import withLayout from '../hoc/withLayout';
import { PARSED_CAREERS } from '../hooks/useCareerData.jsx';

const InterestSelection = () => {
  const searchInputRef = useRef(null);
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [error, setError] = useState('');

  // Focus the input when entering this page automatically
  useEffect(() => {
    if (searchInputRef.current) {
      searchInputRef.current.focus();
    }
  }, []);

  const handleSearch = () => {
    if (!query.trim()) return;
    
    const q = query.toLowerCase().trim();
    
    // Check if query exists in any career title or tags
    const match = PARSED_CAREERS.find(c => 
      c.title.toLowerCase().includes(q) || 
      c.tags.some(tag => tag.toLowerCase() === q)
    );

    if (match) {
      setError('');
      navigate(`/career/${match.id}`);
    } else {
      setError("Sorry, didn't exist in our database. Try 'AI', 'Design', or 'AWS'.");
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearch();
    }
  };

  const handleSkillClick = (skill) => {
    // Treat clicking a skill like searching for it
    setQuery(skill);
    setError('');
    const q = skill.toLowerCase();
    const match = PARSED_CAREERS.find(c => 
      c.title.toLowerCase().includes(q) || 
      c.tags.some(tag => tag.toLowerCase() === q)
    );
    if (match) {
      navigate(`/career/${match.id}`);
    }
  };

  return (
    <div className="flex flex-col items-center">
      <div className="w-full max-w-2xl bg-surface-container-low p-8 rounded-xl relative overflow-hidden">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
        
        <h1 className="text-4xl font-bold mb-4 font-display">What interests you?</h1>
        <p className="text-on-surface-variant mb-8 text-lg">
          Select areas of interest to guide our AI in finding the highest matching careers for you.
        </p>

        <div className="relative mb-2 z-10">
          <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
            <Search className="h-5 w-5 text-outline" />
          </div>
          <input
            ref={searchInputRef}
            type="text"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setError(''); }}
            onKeyDown={handleKeyDown}
            className="w-full bg-surface-container-lowest text-on-surface border-none rounded-xl h-14 pl-12 pr-4 focus:ring-2 focus:ring-tertiary focus:bg-surface-bright glow-shadow transition-all"
            placeholder="Search for subjects, skills, or fields..."
          />
        </div>
        
        {error && (
          <div className="text-error text-sm mb-6 font-medium animate-fade-in-up">
            {error}
          </div>
        )}
        {!error && <div className="mb-8" />}

        <div className="flex flex-wrap gap-3">
          {['AI', 'Cybersecurity', 'Design', 'Data Science', 'AWS'].map(skill => (
            <button 
              key={skill} 
              onClick={() => handleSkillClick(skill)}
              className="px-4 py-2 bg-surface-variant rounded-md text-sm hover:bg-primary-container hover:text-on-primary-fixed transition-colors"
            >
              {skill}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default withLayout(InterestSelection);
