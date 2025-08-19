import React from "react";
import { Link } from "react-router-dom";
import Aurora from "../animated_components/aurora";
import BlurText from "../animated_components/BlurText";
import GradientText from "../animated_components/GradientText";
import SplashCursor from '../animated_components/SplashCursor';
import ShinyText from "../animated_components/ShinyText";
import StartBusinessModal from "../models/StartBusinessModel";
import { useEffect, useRef } from "react";
import gsap from "gsap";

const handleAnimationComplete = () => {
  console.log("Animation completed!");
};
const Hero = () => {
  const indicatorRef = useRef(null);

  useEffect(() => {
    if (indicatorRef.current) {
      gsap.to(indicatorRef.current, {
        y: 24,
        repeat: -1,
        yoyo: true,
        duration: 1.2,
        ease: "power1.inOut",
      });
    }
  }, []);

  return (
    <div id="hero-section" className="relative w-screen h-screen min-h-[600px]">
      <SplashCursor />
      <Aurora
        colorStops={["#FF4BC0", "#3A29FF", "#FFD166", "#43E97B"]}
        blend={0.5}
        amplitude={1.0}
        className="absolute top-0 left-0 w-full h-full"
        speed={0.5}
      />
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-2 sm:px-4">
        <div className="space-y-6 w-full">
          <BlurText
            text="Empowering Brands with Digital Magic"
            delay={150}
            animateBy="words"
            direction="top"
            onAnimationComplete={handleAnimationComplete}
            className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl mb-4 text-white font-bold font-outfit tracking-tight break-words  flex justify-center"
          />
          <div className="max-w-3xl mx-auto w-full">
            <GradientText
              colors={["#FF4BC0", "#3A29FF", "#FFD166", "#43E97B", "#FF6A00"]}
              animationSpeed={3}
              showBorder={false}
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-cabinet font-medium drop-shadow-lg leading-relaxed"
            >
              WebHence delivers powerful websites, smart strategies, and compelling designs—all from one trusted partner.
            </GradientText>
            <p className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-white/80 font-jakarta font-light leading-relaxed max-w-2xl mx-auto">
              We turn your vision into seamless digital experiences that drive real growth and transform your online presence.
            </p>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6 w-full">
              <StartBusinessModal />
              <Link to="/portfolio" className="px-8 py-4 bg-white/10 text-white rounded-full font-cabinet font-medium text-lg hover:bg-white/20 transition-all duration-300 backdrop-blur-sm transform hover:scale-105">
                View Our Work
              </Link>
            </div>
          </div>
        </div>
        <div className="absolute bottom-16 sm:bottom-24 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center w-full">
          <ShinyText 
            text="Scroll Down" 
            disabled={false} 
            speed={3} 
            className='font-cabinet text-xs sm:text-sm tracking-wider uppercase'
          />
          <div 
            ref={indicatorRef} 
            className="w-5 h-10 flex flex-col items-center justify-center mt-2 sm:mt-4 opacity-75 hover:opacity-100 transition-opacity duration-300"
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path 
                d="M12 5v14m0 0l-6-6m6 6l6-6" 
                stroke="#fff" 
                strokeWidth="2" 
                strokeLinecap="round" 
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
