import React from 'react';
import Hero from '../sections/Hero';
import ValueProposition from '../sections/ValueProposition';
import KeyFeatures from '../sections/KeyFeatures';
import BrandsWeEmpower from '../sections/BrandsWeEmpower';
import OurServices from '../sections/OurServices';
import Footer from '../sections/Footer';
import TestimonialSection from '../sections/TestimonialSection';
import FAQSection from '../sections/FAQSection';
import MagicWeUseSection from '../sections/MagicWeUseSection';
import ByNumbersSection from '../sections/ByNumbersSection';

const Home = () => {
  return (
    <div className='relative w-full'>
      <Hero />
      <KeyFeatures />
      <BrandsWeEmpower />
      <ValueProposition />
      <MagicWeUseSection />
      <OurServices />
      <ByNumbersSection />
      <TestimonialSection />
      <FAQSection />


    </div>
  );
}

export default Home;