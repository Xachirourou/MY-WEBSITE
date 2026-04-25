import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import About from '../components/About';
import Portfolio from '../components/Portfolio';
import Testimonials from '../components/Testimonials';
import LatestPosts from '../components/LatestPosts';
import ScrollReveal from '../components/ScrollReveal';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  return (
    <>
      <Hero />
      <div className="bg-white dark:bg-slate-900 transition-colors duration-300 relative z-10">
        <Services />
      </div>
      
      <div className="bg-white dark:bg-slate-900 transition-colors duration-300 relative z-10">
        <About />
        <Portfolio />
        <LatestPosts />
        <Testimonials />
      </div>
    </>
  );
};

export default Home;