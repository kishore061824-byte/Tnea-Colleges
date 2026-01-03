import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Results from './pages/Results';
import CollegeDetails from './pages/CollegeDetails';
import Login from './pages/Login';

const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/login" element={<Login />} />
      <Route path="/results" element={<Results />} />
      <Route path="/college/:code" element={<CollegeDetails />} />
    </Routes>
  );
};

export default App;
