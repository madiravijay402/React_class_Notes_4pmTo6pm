import React from 'react';
import { useNavigate } from 'react-router-dom';
import withLayout from '../hoc/withLayout';
import { ArrowRight, Star } from 'lucide-react';

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center pt-20 text-center relative max-w-4xl mx-auto">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/10 rounded-full blur-[120px] -z-10 pointer-events-none"></div>

      <div className="px-4 py-1.5 bg-surface-container-high rounded-full border border-outline-variant/30 flex items-center gap-2 mb-8 animate-fade-in-up">
        <Star className="w-4 h-4 text-secondary" />
        <span className="text-sm font-medium tracking-wide">AI-Powered Career Matching</span>
      </div>

      <h1 className="text-6xl sm:text-7xl font-display font-extrabold tracking-tight mb-6 leading-tight">
        Discover Your <br />
        <span className="gradient-text">Luminescent Path</span>
      </h1>
      
      <p className="text-xl text-on-surface-variant max-w-2xl mb-12 font-body leading-relaxed">
        Stop guessing your future. Our AI analyzes your raw interests and algorithmic potential to chart a career trajectory built specifically for you.
      </p>

      <div className="flex flex-wrap items-center justify-center gap-4">
        <button 
          onClick={() => navigate('/interests')}
          className="group relative overflow-hidden bg-gradient-to-r from-primary to-secondary text-primary-fixed rounded-xl px-8 py-4 font-bold tracking-tight shadow-[0_0_40px_rgba(151,169,255,0.2)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 flex items-center gap-3">
          <span className="relative z-10 text-on-primary-fixed">Start Exploring</span>
          <ArrowRight className="w-5 h-5 relative z-10 group-hover:translate-x-1 transition-transform text-on-primary-fixed" />
          <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
        </button>

        <button 
          onClick={() => navigate('/suggestions')}
          className="bg-surface-container-high/40 hover:bg-surface-container-high/80 text-on-surface backdrop-blur-md border border-outline-variant/30 rounded-xl px-8 py-4 font-bold tracking-tight transition-all duration-300">
          View Suggestions
        </button>
      </div>

    </div>
  );
};

export default withLayout(Home);
