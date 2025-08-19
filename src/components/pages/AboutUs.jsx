import React, { useState, useEffect } from "react";
import { useRef } from "react";
import gsap from "gsap";
import { FaFacebookF, FaTwitter, FaInstagram } from 'react-icons/fa';
import { db } from "../../firebase";
import { 
  collection, 
  getDocs, 
  orderBy,
  query
} from "firebase/firestore";

const director = {
  name: "Tarun Mishra",
  role: "Director",
  img: "https://webhence.com/wp-content/uploads/2025/07/Tarun-sir-copys-669x1024.png",
  quote: "Great leadership is about empowering others to rise with you.",
  bio: `With a visionary mindset and a passion for excellence, Tarun Mishra stands at the helm of our organization, bringing years of experience, insight, and leadership to every aspect of our journey. As the Director, Tarun has been instrumental in shaping the strategic direction, fostering innovation, and driving sustainable growth. Known for his hands-on approach and deep understanding of the industry, Tarun combines business acumen with a strong commitment to quality and integrity. His leadership is marked by a people–first philosophy—empowering teams, nurturing talent, and building lasting relationships with clients and partners.`,
  social: {
    facebook: "#",
    twitter: "#",
    instagram: "#",
  }
};

const AboutUs = () => {
  const [isPaused, setIsPaused] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);
  const carouselRef = useRef(null);
  const [isMobile, setIsMobile] = useState(false);
  const [isTablet, setIsTablet] = useState(false);
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(true);

  // Fetch team members from Firebase
  useEffect(() => {
    const fetchTeamMembers = async () => {
      try {
        const q = query(collection(db, "team"), orderBy("createdAt", "desc"));
        const querySnapshot = await getDocs(q);
        const teamList = querySnapshot.docs.map(doc => ({
          id: doc.id,
          name: doc.data().name,
          role: doc.data().role,
          img: doc.data().imageUrl,
          social: {
            facebook: "#",
            twitter: "#",
            instagram: "#",
          }
        }));
        setTeamMembers(teamList);
      } catch (error) {
        console.error("Error fetching team members:", error);
        // Fallback to empty array if Firebase fails
        setTeamMembers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, []);

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 640);
      setIsTablet(window.innerWidth >= 640 && window.innerWidth < 1024);
    };
    checkScreenSize();
    window.addEventListener('resize', checkScreenSize);
    return () => window.removeEventListener('resize', checkScreenSize);
  }, []);

  // Auto-scroll effect with seamless looping
  useEffect(() => {
    if (teamMembers.length > 1 && !isPaused) {
      const intervalId = setInterval(() => {
        setCurrentSlide((prev) => prev + 1);
      }, 3000);

      return () => clearInterval(intervalId);
    }
  }, [teamMembers.length, isPaused]);

  // Handle seamless reset when reaching the end
  useEffect(() => {
    if (teamMembers.length > 0) {
      // When we reach the end of the duplicated array, reset to the beginning
      if (currentSlide >= teamMembers.length) {
        const timer = setTimeout(() => {
          setIsTransitioning(false);
          setCurrentSlide(0);
          // Re-enable transition after reset
          setTimeout(() => {
            setIsTransitioning(true);
          }, 50);
        }, 1000); // Wait for transition to complete

        return () => clearTimeout(timer);
      }
    }
  }, [currentSlide, teamMembers.length]);

  const nextSlide = () => {
    if (!isTransitioning) setIsTransitioning(true);
    setCurrentSlide((prev) => prev + 1);
  };

  const prevSlide = () => {
    if (!isTransitioning) setIsTransitioning(true);
    setCurrentSlide((prev) => {
      if (prev <= 0) {
        // Jump to the end of the first set without animation
        setIsTransitioning(false);
        setTimeout(() => setIsTransitioning(true), 50);
        return teamMembers.length - 1;
      }
      return prev - 1;
    });
  };

  // Get slides per view based on screen size
  const getSlidesPerView = () => {
    if (isMobile) return 1;
    if (isTablet) return 2;
    return 3;
  };

  const slideWidth = 100 / getSlidesPerView();

  return (
    <section className="bg-white min-h-screen w-full">
     
      {/* Blue Glow Heading Box */}
      <div className="flex justify-center mt-2 mb-8 md:mb-12 pt-20 md:pt-36 px-4">
        <div className="rounded-2xl md:rounded-3xl bg-gradient-to-b from-blue-200 to-white shadow-2xl px-6 md:px-12 py-6 md:py-10 w-full max-w-5xl text-center" style={{boxShadow: "0 8px 40px 0 rgba(59,130,246,0.25)"}}>
          <h1 className="text-4xl md:text-7xl font-extrabold text-[#1a237e] tracking-tight ">About <span className="text-blue-600">Us</span></h1>
        </div>
      </div>

      {/* Director Section */}
      <div className="flex flex-col md:flex-row items-center justify-center max-w-7xl mx-auto gap-8 md:gap-16 mb-12 md:mb-20 py-6 md:py-10 px-4">
        <div className="flex-shrink-0 w-full md:w-auto flex justify-center">
          <img 
            src={director.img} 
            alt={director.name} 
            className="object-cover w-64 h-80 md:w-96 md:h-[32rem] rounded-3xl shadow-2xl border-4 border-white" 
          />
        </div>
        <div className="flex flex-col items-start max-w-2xl px-4 md:px-8 text-center md:text-left">
          <h2 className="text-2xl md:text-5xl font-bold text-[#1a237e] mb-3 md:mb-4">
            {director.name} <span className="text-gray-600 text-lg md:text-4xl">"{director.role}"</span>
          </h2>
          <p className="font-semibold text-lg md:text-2xl text-gray-800 mb-3 md:mb-4">"{director.quote}"</p>
          <p className="text-gray-700 text-base md:text-lg mb-4 md:mb-6">- {director.name}</p>
          <h3 className="text-lg md:text-2xl font-bold text-gray-900 mb-3 md:mb-4">About the Director – Tarun Mishra</h3>
          <p className="text-gray-600 text-sm md:text-lg leading-relaxed mb-4 md:mb-6">{director.bio}</p>
        </div>
      </div>

      {/* What Makes WebHence Different Section */}
      <div className="flex flex-col items-center mb-16 md:mb-24 py-8 md:py-12 px-4">
        <h2 className="text-3xl md:text-6xl font-bold text-center mb-6 md:mb-8">
          What Makes WebHence <span className="text-blue-600">Different ?</span>
        </h2>
        <p className="text-center text-gray-700 max-w-4xl mx-auto mb-3 md:mb-4 text-base md:text-2xl leading-relaxed">
          At WebHence, quality isn't just a task we complete—it's the foundation of everything we do. From the first strategy call to the final product launch, we treat each project like it's our own. Our work is built on passion, precision, and purpose—and that's what sets us apart.
        </p>
        <p className="text-center text-gray-700 max-w-4xl mx-auto mb-3 md:mb-4 text-base md:text-2xl leading-relaxed">
          We don't believe in one-size-fits-all solutions. Every business is unique, and so is our approach. We take the time to understand your brand, your goals, and your audience before writing a single line of code or sketching a wireframe.
        </p>
        <p className="text-center text-gray-700 max-w-4xl mx-auto text-base md:text-2xl leading-relaxed">
          Innovation drives us. Whether it's a cutting-edge web platform, a high-performing marketing campaign, or a beautifully crafted UI/UX design—we strive to push boundaries and create something that doesn't just meet expectations, but exceeds them.
        </p>
      </div>

      {/* Meet the Team Section with Blue Gradient */}
      <div className="w-full py-8 md:py-16 px-4 min-h-[60vh] md:h-[80vh]" style={{background: "linear-gradient(135deg, #0a174e 0%, #1a237e 100%)"}}>
        <div className="flex flex-col items-center mb-6 md:mb-10">
          <h2 className="text-2xl md:text-5xl font-bold text-white mb-2 text-center">"Meet the Team Behind Webhence"</h2>
          <p className="text-sm md:text-lg text-blue-100 text-center">Driven by creativity. United by purpose.</p>
        </div>
        
        {/* Loading State */}
        {loading ? (
          <div className="w-full max-w-6xl mx-auto flex items-center justify-center h-48 md:h-[28rem]">
            <div className="text-white text-lg md:text-xl">Loading team members...</div>
          </div>
        ) : teamMembers.length === 0 ? (
          /* Empty State */
          <div className="w-full max-w-6xl mx-auto flex items-center justify-center h-48 md:h-[28rem]">
            <div className="text-center text-white">
              <div className="w-16 h-16 md:w-24 md:h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 md:w-12 md:h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
                </svg>
              </div>
              <h3 className="text-base md:text-lg font-medium mb-1">No team members found</h3>
              <p className="text-sm md:text-base text-blue-100">Team information will appear here once added.</p>
            </div>
          </div>
        ) : (
          /* Team Carousel */
          <div className="w-full max-w-6xl mx-auto">
            <div className="relative rounded-2xl h-64 md:h-[28rem] flex items-center justify-center">
              <div className="overflow-hidden w-full h-full flex items-center"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
              >
                <div
                  ref={carouselRef}
                  className="flex w-full"
                  style={{
                    transform: `translateX(-${currentSlide * slideWidth}%)`,
                    transition: isTransitioning ? 'transform 1s cubic-bezier(0.77, 0, 0.175, 1)' : 'none'
                  }}
                >
                  {/* Render original team members + copies for seamless loop */}
                  {[...teamMembers, ...teamMembers.slice(0, getSlidesPerView())].map((member, index) => (
                    <div 
                      key={`${member?.id || 'member'}-${index}`} 
                      className="flex-shrink-0 flex items-center justify-center px-2 md:px-4"
                      style={{ width: `${slideWidth}%` }}
                    >
                      <div className="relative h-52 w-40 md:h-[22rem] md:w-[18rem] overflow-hidden group rounded-2xl md:rounded-3xl">
                        <img
                          src={member?.img}
                          alt={member?.name}
                          className="w-full h-full object-cover rounded-2xl md:rounded-3xl border-2 md:border-4 border-blue-900 transition-transform duration-500 group-hover:scale-105"
                          onError={(e) => {
                            e.target.src = "https://via.placeholder.com/300x400/3b82f6/ffffff?text=" + encodeURIComponent(member?.name || "Member");
                          }}
                        />
                        {/* Name and Role Overlay */}
                        <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-2 md:p-4 text-white">
                          <h3 className="font-bold text-sm md:text-lg">{member?.name}</h3>
                          <p className="text-blue-200 text-xs md:text-sm">{member?.role}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {/* Navigation Arrows - Only show if there are team members */}
              {teamMembers.length > 1 && (
                <>
                  <button 
                    onClick={prevSlide}
                    className="absolute -left-4 md:-left-10 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm rounded-full p-3 md:p-3 text-blue-900 hover:bg-white/50 transition-all"
                    aria-label="Previous"
                  >
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button 
                    onClick={nextSlide}
                    className="absolute -right-4 md:-right-10 top-1/2 -translate-y-1/2 bg-white/30 backdrop-blur-sm rounded-full p-3 md:p-3 text-blue-900 hover:bg-white/50 transition-all"
                    aria-label="Next"
                  >
                    <svg className="w-5 h-5 md:w-6 md:h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Vision & Mission Section */}
      <div className="bg-[#f8f8fa] py-8 md:py-16 px-4 min-h-[40vh] md:min-h-[60vh]">
        <div className="flex flex-col lg:flex-row justify-center gap-4 md:gap-8 mb-8 md:mb-12 max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-white shadow-lg rounded-2xl p-6 md:p-10 flex-1 border border-blue-200">
            <div className="text-3xl md:text-4xl text-blue-500 mb-4">
              <span role="img" aria-label="Vision">💡</span>
            </div>
            <h2 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-gray-900">Vision</h2>
            <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
              To redefine the digital experience by becoming a trusted partner for businesses seeking powerful websites, creative design, and growth-focused digital strategies.
            </p>
          </div>
          <div className="bg-gradient-to-br from-blue-50 to-white shadow-lg rounded-2xl p-6 md:p-10 flex-1 border border-blue-200">
            <div className="text-3xl md:text-4xl text-blue-500 mb-4">
              <span role="img" aria-label="Mission">🎯</span>
            </div>
            <h2 className="text-xl md:text-2xl font-semibold mb-3 md:mb-4 text-gray-900">Mission</h2>
            <p className="text-gray-700 text-sm md:text-lg leading-relaxed">
              To empower brands with innovative web solutions, smart execution, and personalized support—delivering results that inspire trust, engagement, and long-term success.
            </p>
          </div>
        </div>
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-2xl md:text-4xl font-bold mb-4 md:mb-6 text-gray-900">
            Empowering Brands Through <span className="text-blue-600">Innovative Web Technology</span>
          </h1>
          <p className="text-sm md:text-xl text-gray-700 leading-relaxed">
            At webhence, we specialize in turning ideas into impactful digital experiences. We are a team of passionate developers, designers, and strategists dedicated to building robust, user-friendly, and future-ready web solutions. From startups to established enterprises, we help businesses grow online through cutting-edge technology, clean design, and performance-driven development.
          </p>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;