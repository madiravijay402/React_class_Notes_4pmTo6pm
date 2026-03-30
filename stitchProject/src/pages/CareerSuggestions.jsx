import React from 'react';
import { useNavigate } from 'react-router-dom';
import withLayout from '../hoc/withLayout';
import { useCareerData } from '../hooks/useCareerData.jsx';
import { ChevronRight, Target, Zap } from 'lucide-react';

const CareerSuggestions = () => {
  const navigate = useNavigate();
  const { careers, loading } = useCareerData();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[50vh]">
        <div className="animate-pulse flex flex-col items-center gap-4">
          <div className="w-16 h-16 border-4 border-primary/30 border-t-primary rounded-full animate-spin"></div>
          <p className="text-on-surface-variant animate-pulse font-display">Analyzing trajectory...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto">
      <div className="mb-12">
        <h1 className="text-4xl font-display font-bold mb-4">Your Career Trajectories</h1>
        <p className="text-on-surface-variant text-lg">Based on your selected interests, we've calculated these high-probability career paths.</p>
      </div>

      <div className="grid gap-8">
        {careers.map((career) => (
          <div 
            key={career.id} 
            className="group glass-card rounded-xl p-8 hover:-translate-y-1 transition-all duration-300 border border-outline-variant/20 hover:border-primary/30 cursor-pointer relative overflow-hidden"
            onClick={() => navigate(`/career/${career.id}`)}
          >
            {/* Hover Glow */}
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-primary/0 via-primary/5 to-secondary/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>

            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-tertiary flex items-center gap-1">
                    <Target className="w-4 h-4" /> Top Match
                  </span>
                </div>
                <h2 className="text-2xl font-display font-semibold mb-2">{career.title}</h2>
                <div className="flex flex-wrap items-center gap-2 mb-4">
                  {career.tags.map(tag => (
                    <span key={tag} className="px-3 py-1 rounded-md bg-surface-container-high text-on-surface text-xs font-medium">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex items-center gap-8">
                <div className="text-right">
                  <div className="text-3xl font-display font-bold text-primary mb-1 inline-flex items-center gap-1">
                    {career.matchScore}% <Zap className="w-5 h-5" />
                  </div>
                  <div className="text-sm text-on-surface-variant">Algorithmic Match</div>
                </div>
                
                <div className="w-12 h-12 rounded-full bg-surface-container-highest border border-outline-variant/30 flex items-center justify-center group-hover:bg-primary group-hover:text-on-primary group-hover:border-primary transition-colors">
                  <ChevronRight className="w-6 h-6" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default withLayout(CareerSuggestions);
