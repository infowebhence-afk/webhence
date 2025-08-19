import React, { useState, useEffect } from "react";
import CardSwap, { Card } from '../animated_components/CardSwap'


const ValueProposition = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isMobile, setIsMobile] = useState(false);

  const cards = [
    {
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=400&fit=crop&crop=entropy&auto=format",
      title: "Powerful Websites",
      description: "Lightning-fast, scalable web solutions built with modern technologies",
      badge: "Performance First",
      badgeColor: "bg-blue-500/30 text-blue-200"
    },
    {
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=500&h=400&fit=crop&crop=entropy&auto=format",
      title: "Smart Strategies",
      description: "Data-driven marketing and growth tactics for maximum ROI",
      badge: "Growth Focused",
      badgeColor: "bg-purple-500/30 text-purple-200"
    },
    {
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=500&h=400&fit=crop&crop=entropy&auto=format",
      title: "Compelling Designs",
      description: "Stunning visuals and seamless UX that convert visitors",
      badge: "User Centered",
      badgeColor: "bg-pink-500/30 text-pink-200"
    }
  ];

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  useEffect(() => {
    if (isMobile) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % cards.length);
      }, 3000);
      
      return () => clearInterval(interval);
    }
  }, [isMobile, cards.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % cards.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + cards.length) % cards.length);
  };
  return (
    <section id="value-proposition" className="w-full min-h-screen h-auto py-12 sm:py-16 lg:py-20 bg-white text-gray-900 relative flex flex-col lg:flex-row items-center justify-center overflow-x-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 sm:top-20 left-4 sm:left-20 w-16 sm:w-32 h-16 sm:h-32 bg-blue-500/5 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 sm:bottom-20 right-4 sm:right-20 w-24 sm:w-48 h-24 sm:h-48 bg-purple-500/5 rounded-full blur-xl"></div>
      </div>
      
      {/* Left Side: Enhanced Heading Section */}
      <div className="flex-1 flex items-center justify-center w-full px-4 sm:px-6 lg:px-8 relative z-10 mb-8 lg:mb-0">
        <div className="text-center lg:text-left max-w-lg w-full">
          <div className="inline-block mb-4 px-3 sm:px-4 py-2 rounded-full bg-blue-500/10 text-blue-600 text-xs sm:text-sm font-medium">
            ✨ Our Expertise
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold mb-4 sm:mb-6 bg-black bg-clip-text text-transparent leading-tight">
            Why Choose WebHence?
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full mb-6 sm:mb-8 mx-auto lg:mx-0"></div>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed mb-6 sm:mb-8">
            We combine cutting-edge technology with creative excellence to deliver digital solutions that drive real business growth.
          </p>
          <div className="flex items-center gap-3 sm:gap-4 justify-center lg:justify-start">
            <div className="flex -space-x-2">
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-blue-500 border-2 border-white shadow-md"></div>
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-purple-500 border-2 border-white shadow-md"></div>
              <div className="w-6 sm:w-8 h-6 sm:h-8 rounded-full bg-pink-500 border-2 border-white shadow-md"></div>
            </div>
            <span className="text-xs sm:text-sm text-gray-500">Trusted by 60+ clients</span>
          </div>
        </div>
      </div>
      
      {/* Right Side: Enhanced Cards */}
      <div className="flex-1 flex items-center justify-center w-full px-2 sm:px-4 lg:px-8 relative z-10">
        {/* Mobile Carousel */}
        {isMobile ? (
          <div className="w-full max-w-sm mx-auto">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <div 
                className="flex transition-transform duration-300 ease-in-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {cards.map((card, index) => (
                  <div key={index} className="w-full flex-shrink-0">
                    <div className="relative h-80 w-full overflow-hidden group">
                      <img 
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                        <p className="text-gray-200 text-sm leading-relaxed">{card.description}</p>
                        <div className={`mt-3 inline-block px-3 py-1 rounded-full ${card.badgeColor} text-xs font-medium`}>
                          {card.badge}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              {/* Navigation Arrows */}
              <button 
                onClick={prevSlide}
                className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/30 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={nextSlide}
                className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/20 backdrop-blur-sm rounded-full p-2 text-white hover:bg-white/30 transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
            
            {/* Dots Indicator */}
            <div className="flex justify-center mt-4 space-x-2">
              {cards.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === currentSlide ? 'bg-blue-500' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Desktop Card Stack */
          <div className="flex justify-center w-full">
            <div style={{ 
              height: '400px', 
              width: '100%', 
              maxWidth: '400px', 
              position: 'relative', 
              paddingBottom: '1rem'
            }}>
              <CardSwap
                cardDistance={40}
                verticalDistance={15}
                delay={4000}
                pauseOnHover={true}
              >
                {cards.map((card, index) => (
                  <Card key={index}>
                    <div className="relative h-full w-full overflow-hidden group rounded-2xl shadow-xl">
                      <img 
                        src={card.image}
                        alt={card.title}
                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-bold text-white mb-2">{card.title}</h3>
                        <p className="text-gray-200 text-sm leading-relaxed">{card.description}</p>
                        <div className={`mt-3 inline-block px-3 py-1 rounded-full ${card.badgeColor} text-xs font-medium`}>
                          {card.badge}
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </CardSwap>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default ValueProposition;
