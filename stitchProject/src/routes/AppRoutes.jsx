import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from '../pages/Home';
import InterestSelection from '../pages/InterestSelection';
import CareerSuggestions from '../pages/CareerSuggestions';
import CareerDetails from '../pages/CareerDetails';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/interests" element={<InterestSelection />} />
      <Route path="/suggestions" element={<CareerSuggestions />} />
      <Route path="/career/:id" element={<CareerDetails />} />
    </Routes>
  );
};

export default AppRoutes;
