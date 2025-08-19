import React from "react";
import { useNavigate } from "react-router-dom";

const CTASection = () => {
  const navigate = useNavigate();
  return (
    <section className="w-full py-16 sm:py-24 bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 text-white flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-1/2 transform -translate-x-1/2 blur-2xl opacity-30 w-[600px] h-[300px] bg-white rounded-full animate-pulse" />
        <div className="absolute bottom-0 right-0 blur-3xl opacity-20 w-[300px] h-[200px] bg-white rounded-full animate-pulse" />
      </div>
      <div className="relative z-10 max-w-3xl w-full mx-auto text-center px-4">
        <h2 className="text-3xl sm:text-5xl font-extrabold mb-4 drop-shadow-xl">
          Ready to Elevate Your Brand?
        </h2>
        <p className="text-lg sm:text-2xl mb-8 font-medium text-white/90">
          Let our team of experts help you achieve digital excellence. Get a free consultation and discover how we can empower your business.
        </p>
        <button
          onClick={() => navigate('/contact')}
          className="inline-block bg-white text-blue-600 font-bold px-8 py-4 rounded-full shadow-lg hover:scale-105 hover:bg-blue-100 transition-transform duration-200 text-xl"
        >
          Get Started
        </button>
      </div>
    </section>
  );
};

export default CTASection;
