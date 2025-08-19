import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import ServiceMegaMenu from "../components/ServiceMegaMenu";
import GetQuoteModal from "../components/models/GetQuoteModal";

// Add this font import to your index.css or App.css:
// @import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600&display=swap');

const GlassNavbar = () => {
  const [isServiceMenuOpen, setIsServiceMenuOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobileServicesOpen, setIsMobileServicesOpen] = useState(false);
  const closeTimeout = React.useRef();
  const location = useLocation();

  const handleServiceMouseEnter = () => {
    if (closeTimeout.current) {
      clearTimeout(closeTimeout.current);
    }
    setIsServiceMenuOpen(true);
  };

  const handleServiceMouseLeave = () => {
    closeTimeout.current = setTimeout(() => {
      setIsServiceMenuOpen(false);
    }, 300); // 300ms delay
  };

  const serviceLinks = [
    {
      category: "Development",
      icon: "💻",
      services: [
        { to: "/web-design", label: "Web Design" },
        { to: "/e-commerce-development", label: "E-commerce Development" },
        { to: "/custom-web-applications", label: "Custom Web Applications" },
        { to: "/mobile-app-design", label: "Mobile App Design" },
        { to: "/progressive-web-apps", label: "Progressive Web Apps" },
        { to: "/api-development", label: "API Development" }
      ]
    },
    {
      category: "Design",
      icon: "🎨",
      services: [
        { to: "/ui-ux-design", label: "UI/UX Design" },
        { to: "/brand-identity", label: "Brand Identity" },
        { to: "/content-strategy", label: "Content Strategy" }
      ]
    },
    {
      category: "Marketing",
      icon: "📈",
      services: [
        { to: "/seo-optimization", label: "SEO Optimization" },
        { to: "/ppc-advertising", label: "PPC Advertising" },
        { to: "/social-media-marketing", label: "Social Media Marketing" }
      ]
    },
    {
      category: "Consulting",
      icon: "💡",
      services: [
        { to: "/digital-strategy", label: "Digital Strategy" },
        { to: "/technology-consulting", label: "Technology Consulting" },
        { to: "/business-analysis", label: "Business Analysis" },
        { to: "/growth-consulting", label: "Growth Consulting" }
      ]
    },
    {
      category: "Graphic Design",
      icon: "🖌️",
      services: [
        { to: "/logo-design-branding", label: "Logo Design & Branding" },
        { to: "/social-media-post-designs", label: "Social Media Post Designs" },
        { to: "/business-cards", label: "Business Cards" },
        { to: "/ad-creatives", label: "Ad Creatives" }
      ]
    },
    {
      category: "Video Editing",
      icon: "✂️",
      services: [
        { to: "/social-media-video-edits", label: "Social Media Video Edits" },
        { to: "/youtube-video-editing", label: "YouTube Video Editing" },
        { to: "/promotional-ad-videos", label: "Promotional & Ad Videos" },
        { to: "/editing-enhancements", label: "Editing Enhancements" }
      ]
    },
    {
      category: "Videography & Photography",
      icon: "📷",
      services: [
        { to: "/event-photography", label: "Event Photography" },
        { to: "/product-photography", label: "Product Photography" },
        { to: "/corporate-headshots", label: "Corporate Headshots" },
        { to: "/promotional-videography", label: "Promotional Videography" },
        { to: "/drone-shoots", label: "Drone Shoots" },
        { to: "/real-estate-shoot", label: "Real Estate Shoots" },
        { to: "/editing-retouching", label: "Editing & Retouching" },
        { to: "/studio-outdoor-shoots", label: "Studio & Outdoor Shoots" },
        { to: "/short-film-documentary", label: "Short Films & Documentaries" }
      ]
    }
  ];

  return (
    <>
      {/* Desktop & Mobile Navbar */}
      <nav
        className="fixed top-6 left-1/2 -translate-x-1/2 z-[100] px-4 md:px-12 py-4 flex items-center justify-between w-[98vw] max-w-6xl rounded-full backdrop-blur-md bg-white border border-gray-200 transition-all duration-300 navbar-glass shadow-lg font-['Plus_Jakarta_Sans']"
        style={{
          border: "1.5px solid rgba(0,0,0,0.1)",
          background: "rgba(255,255,255,1)",
        }}
      >
        <div className="flex items-center gap-4">
          <img src="https://webhence.com/wp-content/uploads/2025/06/ccvcv-1024x201.png" alt="WebHence Logo" className="h-10 w-auto object-contain" />
        </div>
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-12">
          {[ 
            { to: "/", label: "Home" },
            { to: "/about", label: "About" },
            { to: "/portfolio", label: "Portfolio" },
            { to: "/blog", label: "Blog" }
          ].map(link => (
            <div key={link.to} className="relative flex flex-col items-center">
              <Link
                to={link.to}
                className={`text-base font-medium transition-colors duration-300 ${location.pathname === link.to ? 'text-black' : 'text-gray-500 hover:text-black'}`}
              >
                {link.label}
              </Link>
              {location.pathname === link.to && (
                <motion.span
                  layoutId="navbar-underline"
                  className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-black rounded-full"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </div>
          ))}
          {/* Services Dropdown */}
          <div 
            className="relative group flex flex-col items-center"
            onMouseEnter={handleServiceMouseEnter}
            onMouseLeave={handleServiceMouseLeave}
          >
            <a
              href="#"
              className={`text-base font-medium transition-colors duration-300 flex items-center gap-1 ${
                ['/web-design', '/e-commerce-development', '/custom-web-applications', '/mobile-app-design', '/progressive-web-apps', '/api-development', '/ui-ux-design', '/brand-identity', '/content-strategy', '/seo-optimization', '/ppc-advertising', '/social-media-marketing', '/digital-strategy', '/technology-consulting', '/business-analysis', '/growth-consulting'].includes(location.pathname) 
                ? 'text-black' : 'text-gray-500 hover:text-black'}`}
            >
              Services
              <svg 
                className={`w-4 h-4 transition-transform duration-200 ${isServiceMenuOpen ? 'rotate-180' : ''}`} 
                fill="none" 
                stroke="currentColor" 
                viewBox="0 0 24 24"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
            {/* Active underline for Services if on services route */}
            {['/web-design', '/e-commerce-development', '/custom-web-applications', '/mobile-app-design', '/progressive-web-apps', '/api-development', '/ui-ux-design', '/brand-identity', '/content-strategy', '/seo-optimization', '/ppc-advertising', '/social-media-marketing', '/digital-strategy', '/technology-consulting', '/business-analysis', '/growth-consulting'].includes(location.pathname) && (
              <motion.span
                layoutId="navbar-underline"
                className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-black rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </div>
          {/* Contact Link */}
          <div className="relative flex flex-col items-center">
            <Link
              to="/contact"
              className={`text-base font-medium transition-colors duration-300 ${location.pathname === '/contact' ? 'text-black' : 'text-gray-500 hover:text-black'}`}
            >
              Contact
            </Link>
            {location.pathname === '/contact' && (
              <motion.span
                layoutId="navbar-underline"
                className="absolute -bottom-1 left-0 right-0 h-[2.5px] bg-black rounded-full"
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </div>
          {/* Get a Quote Button */}
          <button
            onClick={() => setIsQuoteModalOpen(true)}
            className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-colors duration-300 text-sm font-medium"
          >
            Get a Quote
          </button>
        </div>
        {/* Hamburger for Mobile */}
        <button
          className="md:hidden flex items-center justify-center p-2 rounded-full border border-gray-300 bg-white shadow-sm"
          aria-label="Open menu"
          onClick={() => setIsMobileMenuOpen(true)}
        >
          <svg width="28" height="28" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </nav>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-[190] bg-black/50 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="fixed top-0 right-0 z-[200] w-[80vw] max-w-xs h-screen bg-white shadow-2xl flex flex-col py-8 px-6 font-['Plus_Jakarta_Sans']"
            >
            <div className="flex items-center justify-between mb-8">
              <img src="https://webhence.com/wp-content/uploads/2025/06/ccvcv-1024x201.png" alt="WebHence Logo" className="h-8 w-auto object-contain" />
              <button
                className="p-2 rounded-full border border-gray-300 bg-white"
                aria-label="Close menu"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <svg width="24" height="24" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <nav className="flex flex-col gap-6">
              {[ 
                { to: "/", label: "Home" },
                { to: "/about", label: "About" },
                { to: "/portfolio", label: "Portfolio" },
                { to: "/blog", label: "Blog" },
                { to: "/contact", label: "Contact" }
              ].map(link => (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`text-lg font-medium ${location.pathname === link.to ? 'text-black' : 'text-gray-500 hover:text-black'}`}
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              {/* Services Link triggers ServiceMegaMenu */}
              <div className="flex flex-col">
                <button
                  className={`text-lg font-medium text-gray-500 hover:text-black flex items-center gap-1 justify-between w-full text-left py-2 ${
                    ['/web-design', '/e-commerce-development', '/custom-web-applications', '/mobile-app-design', '/progressive-web-apps', '/api-development', '/ui-ux-design', '/brand-identity', '/content-strategy', '/seo-optimization', '/ppc-advertising', '/social-media-marketing', '/digital-strategy', '/technology-consulting', '/business-analysis', '/growth-consulting'].includes(location.pathname) 
                    ? 'text-black' : ''}`}
                  onClick={() => setIsMobileServicesOpen(!isMobileServicesOpen)}
                >
                  Services
                  <svg 
                    className={`w-4 h-4 transition-transform duration-200 ${isMobileServicesOpen ? 'rotate-180' : ''}`} 
                    fill="none" 
                    stroke="currentColor" 
                    viewBox="0 0 24 24"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {/* Mobile Services Dropdown */}
                <AnimatePresence>
                  {isMobileServicesOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <div className="mt-2 bg-gray-50 rounded-lg p-4 max-h-80 overflow-y-auto">
                        {serviceLinks.map((category, categoryIndex) => (
                          <div key={category.category} className={`${categoryIndex > 0 ? 'mt-4' : ''}`}>
                            <div className="flex items-center gap-2 mb-3">
                              <span className="text-base">{category.icon}</span>
                              <h4 className="text-sm font-semibold text-gray-800 uppercase tracking-wide">
                                {category.category}
                              </h4>
                            </div>
                            <div className="grid gap-2 ml-6">
                              {category.services.map(service => (
                                <Link
                                  key={service.to}
                                  to={service.to}
                                  className={`text-sm font-medium transition-colors duration-200 py-1 px-2 rounded-md hover:bg-white ${
                                    location.pathname === service.to 
                                      ? 'text-blue-600 bg-blue-50 font-semibold' 
                                      : 'text-gray-600 hover:text-gray-900'
                                  }`}
                                  onClick={() => {
                                    setIsMobileMenuOpen(false);
                                    setIsMobileServicesOpen(false);
                                  }}
                                >
                                  {service.label}
                                </Link>
                              ))}
                            </div>
                          </div>
                        ))}
                     
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <button
                onClick={() => {
                  setIsQuoteModalOpen(true);
                  setIsMobileMenuOpen(false);
                }}
                className="bg-black text-white px-4 py-2 rounded-full hover:bg-gray-800 transition-colors duration-300 text-base font-medium mt-4"
              >
                Get a Quote
              </button>
            </nav>
          </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Get Quote Modal */}
      <GetQuoteModal 
        isOpen={isQuoteModalOpen} 
        onClose={() => setIsQuoteModalOpen(false)} 
      />

      {/* Service Mega Menu */}
      <div
        onMouseEnter={handleServiceMouseEnter}
        onMouseLeave={handleServiceMouseLeave}
      >
        <ServiceMegaMenu 
          isVisible={isServiceMenuOpen} 
          onClose={() => setIsServiceMenuOpen(false)} 
        />
      </div>
    </>
  );
}

export default GlassNavbar;
