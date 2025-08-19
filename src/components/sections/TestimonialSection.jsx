import React, { useState, useEffect, useRef } from "react";
import { db } from '../../firebase';
import { collection, getDocs, query, orderBy } from 'firebase/firestore';

const TestimonialSection = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [current, setCurrent] = useState(0);
  const [loading, setLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    const fetchTestimonials = async () => {
      setLoading(true);
      try {
        const q = query(collection(db, 'testimonials'), orderBy('createdAt', 'desc'));
        const snapshot = await getDocs(q);
        const testimonialList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setTestimonials(testimonialList);
      } catch (error) {
        setTestimonials([]);
      } finally {
        setLoading(false);
      }
    };
    fetchTestimonials();
  }, []);

  // Auto slide effect, disabled when video is playing
  useEffect(() => {
    if (testimonials.length <= 1 || isPlaying) return;
    const interval = setInterval(() => {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrent((prev) => (prev + 1) % testimonials.length);
        setIsTransitioning(false);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, [testimonials, isPlaying]);

  // Reset video when testimonial changes
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.currentTime = 0;
      setIsPlaying(false);
    }
  }, [current]);

  const handleDotClick = (index) => {
    if (index !== current) {
      setIsTransitioning(true);
      setTimeout(() => {
        setCurrent(index);
        setIsTransitioning(false);
      }, 300);
    }
  };

  if (loading) {
    return (
      <section className="w-full py-20 bg-white min-h-[90vh] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-blue-400 rounded-full animate-pulse opacity-20"></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-purple-400 rounded-full animate-pulse opacity-30"></div>
          <div className="absolute bottom-1/4 left-1/3 w-3 h-3 bg-cyan-400 rounded-full animate-pulse opacity-15"></div>
        </div>
        <div className="text-center relative z-10">
          <div className="inline-flex items-center gap-4 mb-4">
            <div className="w-8 h-8 border-4 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
            <h2 className="text-3xl md:text-4xl font-bold text-black">
              Loading testimonials...
            </h2>
          </div>
          <div className="w-32 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto animate-pulse"></div>
        </div>
      </section>
    );
  }

  if (testimonials.length === 0) {
    return (
      <section className="w-full py-20 bg-white min-h-[90vh] flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-1/4 left-1/4 w-2 h-2 bg-red-400 rounded-full animate-pulse opacity-20"></div>
          <div className="absolute top-3/4 right-1/4 w-1 h-1 bg-orange-400 rounded-full animate-pulse opacity-30"></div>
        </div>
        <div className="text-center relative z-10">
          <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r from-blue-100 to-blue-300 flex items-center justify-center">
            <span className="text-2xl">📝</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-black">
            No testimonials found.
          </h2>
        </div>
      </section>
    );
  }

  return (
    <section className="w-full py-10 sm:py-20 bg-white min-h-[90vh] items-center relative overflow-hidden">
      <div className="relative z-10">
        <div className="text-center mb-10 sm:mb-16 px-2">
          <h2 className="text-2xl sm:text-4xl md:text-6xl font-bold text-center mb-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500">
            Trusted by Businesses,
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500">
              Loved by Clients
            </span>
          </h2>
          <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mx-auto"></div>
        </div>

        <div className="flex flex-col lg:flex-row items-center justify-center max-w-7xl mx-auto gap-8 sm:gap-16 px-2 sm:px-6">
          {/* Left: Video/Image */}
          <div className="w-full lg:w-1/2 flex items-center justify-center">
            <div className={`relative group transition-all duration-500 ${isTransitioning ? 'opacity-0 scale-95' : 'opacity-100 scale-100'}`}> 
              <div className="absolute -inset-1 bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-1000"></div>
              <div className="relative bg-gray-900 rounded-2xl overflow-hidden">
                {testimonials[current].videoUrl ? (
                  <div className="relative">
                    <video
                      ref={videoRef}
                      src={testimonials[current].videoUrl}
                      className="rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-md md:max-w-lg h-48 sm:h-64 md:h-[500px] object-cover bg-black transition-transform duration-500 group-hover:scale-[1.02]"
                      style={{ pointerEvents: isPlaying ? 'auto' : 'none' }}
                      controls={false}
                      autoPlay={isPlaying}
                      onEnded={() => setIsPlaying(false)}
                      playsInline
                      muted={false}
                    />
                    {!isPlaying && (
                      <button
                        className="absolute inset-0 flex items-center justify-center z-10"
                        style={{ background: 'rgba(0,0,0,0.25)' }}
                        onClick={() => {
                          setIsPlaying(true);
                          videoRef.current && videoRef.current.play();
                        }}
                      >
                        <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-cyan-500 p-5 rounded-full shadow-lg hover:scale-110 transition-transform duration-200 flex items-center justify-center">
                          <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 24 24">
                            <circle cx="12" cy="12" r="12" fill="currentColor" opacity="0.2" />
                            <polygon points="10,8 16,12 10,16" fill="white" />
                          </svg>
                        </span>
                      </button>
                    )}
                    {isPlaying && (
                      <button
                        className="absolute top-4 right-4 z-20 bg-gradient-to-r from-purple-500 to-blue-500 p-3 rounded-full shadow-lg hover:scale-110 transition-transform duration-200 flex items-center justify-center"
                        onClick={() => {
                          setIsPlaying(false);
                          videoRef.current && videoRef.current.pause();
                        }}
                        title="Pause"
                      >
                        <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
                          <rect x="7" y="6" width="3" height="12" rx="1" />
                          <rect x="14" y="6" width="3" height="12" rx="1" />
                        </svg>
                      </button>
                    )}
                  </div>
                ) : testimonials[current].imageUrl ? (
                  <img
                    src={testimonials[current].imageUrl}
                    alt="testimonial visual"
                    className="rounded-2xl shadow-2xl w-full max-w-xs sm:max-w-md md:max-w-lg h-48 sm:h-64 md:h-[500px] object-cover bg-gray-200 transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center w-full max-w-xs sm:max-w-md md:max-w-lg h-48 sm:h-64 md:h-[500px] bg-gradient-to-br from-gray-800 via-gray-900 to-black rounded-2xl shadow-2xl transition-transform duration-500 group-hover:scale-[1.02]">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center mb-4 sm:mb-6">
                      <span className="text-2xl sm:text-3xl">🎬</span>
                    </div>
                    <span className="text-gray-300 text-base sm:text-lg font-medium">Visual Content</span>
                    <span className="text-gray-500 text-xs sm:text-sm mt-2">Coming Soon</span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Right: Testimonial Text */}
          <div className="w-full lg:w-1/2 flex flex-col justify-center items-center lg:items-start text-center lg:text-left">
            <div className={`transition-all duration-500 ${isTransitioning ? 'opacity-0 translate-y-8' : 'opacity-100 translate-y-0'}`}> 
              <div className="mb-4 sm:mb-6">
                <div className="w-8 h-8 sm:w-12 sm:h-12 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 flex items-center justify-center mb-2 sm:mb-4 mx-auto lg:mx-0">
                  <span className="text-white text-lg sm:text-xl">"</span>
                </div>
              </div>

              <div className="mb-2 sm:mb-4">
                <h3 className="text-lg sm:text-2xl font-bold text-black mb-1 sm:mb-2">
                  {testimonials[current].name}
                </h3>
                {testimonials[current].designation && (
                  <div className="text-sm sm:text-base text-gray-500 mb-1">{testimonials[current].designation}</div>
                )}
                <div className="w-10 sm:w-16 h-0.5 bg-gradient-to-r from-blue-400 to-transparent mx-auto lg:mx-0"></div>
              </div>

              <blockquote className="text-base sm:text-2xl md:text-3xl font-bold text-black mb-4 sm:mb-8 leading-relaxed max-w-xs sm:max-w-lg mx-auto lg:mx-0">
                "{testimonials[current].quote}"
              </blockquote>

              <p className="text-sm sm:text-lg text-gray-600 mb-4 sm:mb-8 max-w-xs sm:max-w-md leading-relaxed mx-auto lg:mx-0">
                {testimonials[current].details}
              </p>

              {testimonials.length > 1 && (
                <div className="flex justify-center lg:justify-start gap-2 sm:gap-3 mb-2 sm:mb-4">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleDotClick(idx)}
                      className={`relative w-3 h-3 sm:w-4 sm:h-4 rounded-full transition-all duration-300 ${
                        current === idx 
                          ? "bg-gradient-to-r from-blue-400 to-purple-400 scale-110 sm:scale-125 shadow-lg shadow-blue-400/50" 
                          : "bg-gray-600 hover:bg-gray-500 hover:scale-105 sm:hover:scale-110"
                      }`}
                      aria-label={`Go to testimonial ${idx + 1}`}
                    >
                      {current === idx && (
                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-400 to-purple-400 animate-ping opacity-20"></div>
                      )}
                    </button>
                  ))}
                </div>
              )}

              {testimonials.length > 1 && (
                <div className="text-xs sm:text-sm text-gray-500">
                  {current + 1} of {testimonials.length}
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-8 sm:mt-16">
          <div className="flex gap-1 sm:gap-2">
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-400 rounded-full animate-bounce"></div>
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-purple-400 rounded-full animate-bounce delay-100"></div>
            <div className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-cyan-400 rounded-full animate-bounce delay-200"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
