import React from 'react';
import Hero from '../components/Hero';
import ProductsSample from '../components/ProductsSample';
import Services from '../components/Services';
import About from '../components/About';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <>
      <Hero />
      <ProductsSample />
      <Services />
      <About />
      <Contact />
    </>
  );
};

export default Home;