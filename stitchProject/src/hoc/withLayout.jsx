// Layout HOC
import React from 'react';
import Navbar from '../components/Navbar';

const withLayout = (WrappedComponent) => {
  return (props) => {
    return (
      <div className="min-h-screen bg-surface font-body text-on-surface antialiased overflow-x-hidden selection:bg-primary/30 selection:text-primary-fixed">
        <Navbar />
        <main className="relative z-10 mx-auto max-w-7xl pt-24 pb-16 px-4 sm:px-8 spacing-16 spacing-20">
          <WrappedComponent {...props} />
        </main>
      </div>
    );
  };
};

export default withLayout;
