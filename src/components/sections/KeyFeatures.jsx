import React from "react";
import SpotlightCard from "../animated_components/SpotlightCard";
const features = [
  {
    title: "Powerful Websites",
    description: "Custom, high-performance sites built for growth and engagement."
  },
  {
    title: "Smart Digital Strategies",
    description: "Data-driven marketing and SEO to boost your online presence."
  },
  {
    title: "Compelling Designs",
    description: "Modern, creative visuals that make your brand stand out."
  },
  {
    title: "Full-Stack Solutions",
    description: "From branding to development, we handle every digital need."
  },
  {
    title: "Transparent Reporting",
    description: "Clear communication and results you can measure."
  }
];

const iconContainerClasses = [
  "bg-gradient-to-br from-blue-500 to-blue-600",
  "bg-gradient-to-br from-purple-500 to-pink-500",
  "bg-gradient-to-br from-amber-500 to-orange-500",
  "bg-gradient-to-br from-emerald-500 to-teal-500",
  "bg-gradient-to-br from-indigo-500 to-blue-600",
];

const iconSvgs = [
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />,
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />,
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />,
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />,
  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />,
];

const KeyFeatures = () => (
  <section id="keyfeatures-section" className="w-full py-10 sm:py-32 flex flex-col items-center justify-center bg-white relative overflow-hidden">
  {/* Removed colored background overlays for pure white bg */}
    
    <div className="relative z-10 text-center mb-10 sm:mb-24 px-2">
      <h3 className="uppercase tracking-[0.2em] font-medium text-blue-600 mb-2 sm:mb-4 text-xs sm:text-base">What Sets Us Apart</h3>
      <h2 className="text-2xl sm:text-6xl font-extrabold text-center mb-4 sm:mb-6 text-black tracking-tight bg-clip-text">
        Key Features of Our Agency
      </h2>
      <div className="w-12 sm:w-24 h-1 sm:h-2 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto rounded-full"></div>
    </div>
    
    <div className="flex flex-wrap justify-center gap-6 sm:gap-12 w-full max-w-7xl px-2 sm:px-4 z-10">
      {features.map((feature, idx) => (
        <div key={idx} className="flex flex-col items-center justify-center rounded-2xl sm:rounded-3xl bg-white/80 backdrop-blur-lg border border-white/40 p-6 sm:p-12 min-w-[180px] max-w-full sm:min-w-[300px] sm:max-w-[380px] w-full shadow-[0_4px_16px_rgb(0,0,0,0.06)] transition-all duration-300 hover:shadow-[0_15px_60px_rgba(0,0,0,0.1)] hover:-translate-y-1 sm:hover:-translate-y-2 relative group">
          <div className={`w-12 h-12 sm:w-20 sm:h-20 rounded-xl sm:rounded-2xl ${iconContainerClasses[idx]} flex items-center justify-center mb-4 sm:mb-8 shadow-lg group-hover:scale-105 sm:group-hover:scale-110 transition-transform duration-300`}>
            <svg className="w-6 h-6 sm:w-10 sm:h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              {iconSvgs[idx]}
            </svg>
          </div>
          <h3 className="text-base sm:text-2xl font-bold text-gray-800 mb-2 sm:mb-4 text-center">{feature.title}</h3>
          <p className="text-xs sm:text-lg text-gray-600 text-center leading-relaxed">{feature.description}</p>
          
          <div className="absolute top-0 left-0 right-0 h-0.5 sm:h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          <div className="absolute -bottom-1 -right-1 w-8 h-8 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
          <div className="absolute -top-1 -left-1 w-8 h-8 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-400 to-indigo-400 rounded-full blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500" />
        </div>
      ))}
    </div>
    
    <div className="absolute bottom-6 sm:bottom-12 left-1/2 transform -translate-x-1/2 flex items-center justify-center gap-1 sm:gap-2">
      <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-blue-500 animate-pulse"></span>
      <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-purple-500 animate-pulse" style={{ animationDelay: "0.2s" }}></span>
      <span className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-pink-500 animate-pulse" style={{ animationDelay: "0.4s" }}></span>
    </div>
  </section>
);

export default KeyFeatures;
