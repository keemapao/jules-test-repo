// src/App.tsx
import React from 'react';
import './App.css';
import Header from './components/Header';
import Hero from './components/Hero';
import Introduction from './components/Introduction';
import Press from './components/Press';
import Amenities from './components/Amenities';
import Community from './components/Community';
import Testimonials from './components/Testimonials';
import Campuses from './components/Campuses';
import FAQ from './components/FAQ';
import Footer from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Introduction />
      <Press />
      <Amenities />
      <Community />
      <Testimonials />
      <Campuses />
      <FAQ />
      <Footer />
    </div>
  );
};

export default App;
