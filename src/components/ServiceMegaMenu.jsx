import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

const ServiceMegaMenu = ({ isVisible, onClose }) => {
  const navigate = useNavigate();
  
  const mainServices = [
    {
      category: "Web Development",
      icon: "🌐",
      services: [
        { name: "Custom Web Applications", desc: "Tailored solutions for your business" },
        { name: "E-commerce Development", desc: "Scalable online stores" },
        { name: "Progressive Web Apps", desc: "Fast, reliable, and engaging" },
        { name: "API Development", desc: "Robust backend solutions" }
      ]
    },
    {
      category: "Design & UX",
      icon: "🎨",
      services: [
        { name: "UI/UX Design", desc: "User-centered design approach" },
        { name: "Brand Identity", desc: "Complete visual identity systems" },
        { name: "Web Design", desc: "Modern and responsive designs" },
        { name: "Mobile App Design", desc: "Intuitive mobile experiences" }
      ]
    },
    {
      category: "Digital Marketing",
      icon: "📈",
      services: [
        { name: "SEO Optimization", desc: "Improve search rankings" },
        { name: "Social Media Marketing", desc: "Engage your audience" },
        { name: "Content Strategy", desc: "Strategic content planning" },
        { name: "PPC Advertising", desc: "Targeted ad campaigns" }
      ]
    },
   
    {
      category: "Graphic Design",
      icon: "🖌️",
      services: [
        { name: "Logo Design & Branding", desc: "Distinctive logos and brand assets" },
        { name: "Social Media Post Designs", desc: "Eye-catching social media graphics" },
        { name: "Business Cards", desc: "Professional business card designs" },
        { name: "Ad Creatives", desc: "Compelling ad visuals" }
      ]
    },
    {
      category: "Video Editing",
      icon: "✂️",
      services: [
        { name: "Social Media Video Edits", desc: "Optimized edits for social platforms" },
        { name: "YouTube Video Editing", desc: "Engaging YouTube content editing" },
        { name: "Promotional & Ad Videos", desc: "Videos for promotions and ads" },
        { name: "Editing Enhancements", desc: "Advanced video enhancements" }
      ]
    }
  ];

  const videographyServices = {
    category: "Videography & Photography",
    icon: "📷",
    services: [
      { name: "Event Photography", desc: "Capture memorable events" },
      { name: "Product Photography", desc: "High-quality product shots" },
      { name: "Corporate Headshots", desc: "Professional headshots" },
      { name: "Promotional Videography", desc: "Videos for promotions" },
      { name: "Drone Shoots", desc: "Aerial photography and videography" },
      { name: "Real Estate Shoots", desc: "Property photography and video" },
      { name: "Editing & Retouching", desc: "Photo and video retouching" },
      { name: "Studio & Outdoor Shoots", desc: "Studio and outdoor sessions" },
      { name: "Short Films & Documentaries", desc: "Creative film production" }
    ]
  };

  if (!isVisible) return null;

  const generateRoute = (serviceName) => {
    if (serviceName === "UI/UX Design") {
      return "/ui-ux-design";
    } else if (serviceName === "Logo Design & Branding") {
      return "/logo-design-branding";
    } else {
      return `/${serviceName.toLowerCase().replace(/ /g, "-").replace(/[^a-z0-9\-]/g, "")}`;
    }
  };

  const ServiceItem = ({ service, onServiceClick }) => (
    <motion.div whileHover={{ x: 2 }}>
      <button
        onClick={() => onServiceClick(service.name)}
        className="block w-full text-left p-2 rounded-lg hover:bg-gray-50 transition-all duration-200 group-hover:translate-x-0.5"
      >
        <h4 className="font-extrabold text-gray-900 text-sm mb-0.5 font-['Plus_Jakarta_Sans'] tracking-wide">
          {service.name}
        </h4>
        <p className="text-[10px] text-gray-600 leading-tight">
          {service.desc}
        </p>
      </button>
    </motion.div>
  );

  const handleServiceClick = (serviceName) => {
    const route = generateRoute(serviceName);
    navigate(route);
    if (onClose) onClose();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.2 }}
      className="fixed top-24 left-[calc(50%-700px)] -translate-x-0 z-[95] w-[96vw] max-w-[1400px] mt-6"
    >
      <div className="bg-white/95 backdrop-blur-xl border border-gray-200/50 rounded-2xl shadow-xl p-4">
        {/* Main Services Grid */}
  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6 mb-4">
          {mainServices.map((category, idx) => (
            <motion.div
              key={category.category}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: idx * 0.1 }}
              className="group"
            >
              {/* Category Header */}
              <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
                <span className="text-lg">{category.icon}</span>
                <h3 className="font-extrabold text-base text-gray-900 font-['Plus_Jakarta_Sans'] tracking-wide">
                  {category.category}
                </h3>
              </div>

              {/* Services List */}
              <div className="space-y-3">
                {category.services.map((service, serviceIdx) => (
                  <ServiceItem
                    key={service.name}
                    service={service}
                    onServiceClick={handleServiceClick}
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Separator Line */}
  <div className="border-t border-gray-900 mb-4"></div>

        {/* Videography & Photography Section - Full Width */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.6 }}
          className="group"
        >
          {/* Category Header */}
          <div className="flex items-center gap-2 mb-2 pb-2 border-b border-gray-100">
            <span className="text-xl">{videographyServices.icon}</span>
            <h3 className="font-bold text-sm text-gray-900 font-['Plus_Jakarta_Sans']">
              {videographyServices.category}
            </h3>
          </div>

          {/* Services Grid - 3 columns for better spacing */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-1 gap-y-1">
            {videographyServices.services.map((service, serviceIdx) => (
              <ServiceItem
                key={service.name}
                service={service}
                onServiceClick={handleServiceClick}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default ServiceMegaMenu;