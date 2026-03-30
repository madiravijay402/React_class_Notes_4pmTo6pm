import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import withLayout from '../hoc/withLayout';
import { useCareerData } from '../hooks/useCareerData.jsx';
import { ArrowLeft, Rocket, Briefcase, GraduationCap } from 'lucide-react';

const CareerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { careers, loading } = useCareerData();

  if (loading) return null; // Avoid flicker

  const career = careers.find(c => c.id === parseInt(id));

  if (!career) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl text-error mb-4">Trajectory not found</h2>
        <button onClick={() => navigate(-1)} className="text-primary hover:text-primary-dim">Go Back</button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-on-surface-variant hover:text-primary transition-colors mb-10"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Suggestions
      </button>

      <div className="bg-surface-container-low rounded-xl p-10 border border-outline-variant/10 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>

        <h1 className="text-5xl font-display font-bold mb-4 relative z-10">{career.title}</h1>
        <div className="flex items-center gap-4 text-xl text-primary font-medium mb-10 relative z-10">
          <span className="px-4 py-1.5 rounded-full bg-primary/10 border border-primary/20">
            {career.matchScore}% Match
          </span>
          <span className="text-on-surface-variant">Est. Salary: {career.salary}</span>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          <div className="bg-surface-container-high p-6 rounded-xl border border-outline-variant/20">
            <h3 className="text-xl font-display font-semibold mb-4 flex items-center gap-2">
              <Rocket className="w-5 h-5 text-tertiary" /> Day to Day
            </h3>
            <p className="text-on-surface-variant leading-relaxed">
              Design, build, and deploy complex AI models. Work alongside data scientists and software engineers to bring intelligent features to life. A perfect intersection of your selected interests.
            </p>
          </div>
          
          <div className="bg-surface-container-high p-6 rounded-xl border border-outline-variant/20">
            <h3 className="text-xl font-display font-semibold mb-4 flex items-center gap-2">
              <GraduationCap className="w-5 h-5 text-secondary" /> Required Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {career.tags.map(tag => (
                <span key={tag} className="px-3 py-1 rounded-md bg-surface-variant text-sm font-medium">{tag}</span>
              ))}
              <span className="px-3 py-1 rounded-md bg-surface-variant text-sm font-medium text-on-surface-variant">Docker</span>
              <span className="px-3 py-1 rounded-md bg-surface-variant text-sm font-medium text-on-surface-variant">Kubernetes</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default withLayout(CareerDetails);
