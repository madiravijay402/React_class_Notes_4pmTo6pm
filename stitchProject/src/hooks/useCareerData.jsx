import { useState, useEffect } from 'react';

// Simulated database
export const PARSED_CAREERS = [
  { id: 1, title: 'Machine Learning Engineer', matchScore: 98, salary: '$140k - $210k', tags: ['AI', 'Python', 'Math'] },
  { id: 2, title: 'UX/UI Designer', matchScore: 85, salary: '$90k - $145k', tags: ['Figma', 'Design', 'Psychology'] },
  { id: 3, title: 'Cloud Solutions Architect', matchScore: 78, salary: '$120k - $180k', tags: ['AWS', 'Infrastructure', 'DevOps'] }
];

export const useCareerData = () => {
  const [careers, setCareers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate API fetch delay
    const timer = setTimeout(() => {
      setCareers(PARSED_CAREERS);
      setLoading(false);
    }, 1200);

    return () => clearTimeout(timer);
  }, []);

  return { careers, loading };
};
