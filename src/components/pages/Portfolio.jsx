import React, { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { db } from "../../firebase";
import { collection, getDocs, query, orderBy, where } from "firebase/firestore";

// Add CSS animations for portfolio images
const portfolioStyles = `
  @keyframes fadeInPortfolioImage {
    0% {
      opacity: 0;
      transform: scale(1.05);
    }
    100% {
      opacity: 1;
      transform: scale(1);
    }
  }
`;

// Inject styles for portfolio
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = portfolioStyles;
  document.head.appendChild(styleSheet);
}

const Portfolio = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentImageIndex, setCurrentImageIndex] = useState({});

  // Get unique categories from projects
  const getCategories = () => {
    const uniqueCategories = [...new Set(projects.map(project => project.category))];
    return ["All", ...uniqueCategories.sort()];
  };

  const categories = getCategories();

  useEffect(() => {
    fetchProjects();
  }, []);

  // Auto-rotate images every 5 seconds for portfolio projects
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => {
        const newIndex = { ...prev };
        projects.forEach(project => {
          if (project.images && project.images.length > 1) {
            const currentIdx = newIndex[project.id] || 0;
            newIndex[project.id] = (currentIdx + 1) % project.images.length;
          }
        });
        return newIndex;
      });
    }, 5000); // Change image every 5 seconds (slightly slower than blogs)

    return () => clearInterval(interval);
  }, [projects]);

  const fetchProjects = async () => {
    try {
      setLoading(true);
      // Fetch all projects, prioritizing completed and featured ones
      const q = query(
        collection(db, "portfolio"), 
        orderBy("createdAt", "desc")
      );
      const querySnapshot = await getDocs(q);
      const projectsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      // Sort projects: featured first, then by status (completed first), then by creation date
      const sortedProjects = projectsList.sort((a, b) => {
        // Featured projects first
        if (a.featured && !b.featured) return -1;
        if (!a.featured && b.featured) return 1;
        
        // Then by status (completed first)
        if (a.status === 'completed' && b.status !== 'completed') return -1;
        if (a.status !== 'completed' && b.status === 'completed') return 1;
        
        // Finally by creation date (newest first)
        const dateA = a.createdAt ? (a.createdAt.toDate ? a.createdAt.toDate() : new Date(a.createdAt)) : new Date(0);
        const dateB = b.createdAt ? (b.createdAt.toDate ? b.createdAt.toDate() : new Date(b.createdAt)) : new Date(0);
        return dateB - dateA;
      });
      
      setProjects(sortedProjects);
      
      // Initialize image indices for projects with multiple images
      const initialIndices = {};
      sortedProjects.forEach(project => {
        if (project.images && project.images.length > 1) {
          initialIndices[project.id] = 0;
        }
      });
      setCurrentImageIndex(initialIndices);
    } catch (error) {
      console.error("Error fetching projects:", error);
      setError("Failed to load projects. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory);

  const getCurrentImageUrl = (project) => {
    if (project.images && project.images.length > 1) {
      const currentIdx = currentImageIndex[project.id] || 0;
      return project.images[currentIdx]?.url;
    }
    return project.thumbnailUrl || project.images?.[0]?.url || 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-16 font-['Plus_Jakarta_Sans']">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center pt-16 md:pt-24 lg:pt-32">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-black mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading portfolio...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-16 font-['Plus_Jakarta_Sans']">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center pt-16 md:pt-24 lg:pt-32">
            <div className="text-red-600 text-xl mb-4">{error}</div>
            <button 
              onClick={fetchProjects}
              className="bg-black text-white px-6 py-2 rounded-full hover:bg-gray-800 transition-colors"
            >
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="min-h-screen bg-gray-50 pt-32 pb-16 font-['Plus_Jakarta_Sans']">
        <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12 sm:mb-16 pt-4 sm:pt-8 md:pt-12 lg:pt-16"
        >
          <motion.h1
            initial={{ letterSpacing: "0.1em", scale: 0.98 }}
            animate={{ letterSpacing: "0.02em", scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-extrabold mb-4 sm:mb-6 bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent drop-shadow-lg px-4"
            style={{ WebkitTextStroke: '1px #222' }}
          >
            Our Portfolio
          </motion.h1>
          <div className="flex justify-center mb-4 sm:mb-6">
            <span className="block w-20 sm:w-32 h-1.5 sm:h-2 rounded-full bg-gradient-to-r from-black via-gray-700 to-gray-400 opacity-40 animate-pulse"></span>
          </div>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed px-4">
            Explore our diverse collection of successful projects that showcase our expertise 
            in web development, design, and digital marketing.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 sm:mb-12"
        >
          {/* Mobile Design */}
          <div className="block sm:hidden px-4">
            <div className="flex overflow-x-auto scrollbar-hide gap-3 pb-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 whitespace-nowrap ${
                    selectedCategory === category
                      ? "bg-black text-white shadow-lg"
                      : "bg-white text-gray-600 border border-gray-200 hover:border-gray-300"
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* Desktop Design */}
          <div className="hidden sm:flex justify-center px-4">
            <div className="flex flex-wrap gap-1 sm:gap-2 md:gap-3 bg-white/60 backdrop-blur-lg p-1 sm:p-2 md:p-3 rounded-full shadow-xl border border-gray-200 relative">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`relative px-2 sm:px-4 md:px-7 py-1 sm:py-1.5 md:py-2 rounded-full text-xs sm:text-xs md:text-sm font-semibold transition-all duration-300 tracking-wide focus:outline-none overflow-hidden whitespace-nowrap ${
                    selectedCategory === category
                      ? "text-white bg-black shadow-lg"
                      : "text-gray-700 hover:bg-gray-100"
                  }`}
                  style={{
                    boxShadow: selectedCategory === category ? '0 4px 24px rgba(0,0,0,0.10)' : undefined,
                    border: selectedCategory === category ? '2px solid #222' : '2px solid transparent',
                  }}
                >
                  <span className="relative z-10">{category}</span>
                  {selectedCategory === category && (
                    <motion.div
                      layoutId="tab-indicator"
                      className="absolute inset-0 rounded-full bg-black/80"
                      style={{ zIndex: 0 }}
                      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Projects Grid */}
        {projects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No projects available yet</h3>
            <p className="text-gray-600">Check back soon for our latest work and case studies.</p>
          </motion.div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 lg:gap-10 px-4 sm:px-0"
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-white rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300 group border border-gray-100 hover:-translate-y-1 sm:hover:-translate-y-2 hover:scale-[1.02] sm:hover:scale-[1.03] relative"
              >
                {/* Featured Badge */}
                {project.featured && (
                  <div className="absolute top-3 right-3 z-10">
                    <span className="bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-bold flex items-center shadow-lg">
                      <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      Featured
                    </span>
                  </div>
                )}

                {/* Project Image */}
                <div className="relative overflow-hidden">
                  <div className="relative w-full h-48 sm:h-60 md:h-72 overflow-hidden">
                    <img
                      key={`${project.id}-${currentImageIndex[project.id] || 0}`}
                      src={getCurrentImageUrl(project)}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-all duration-400 rounded-t-2xl sm:rounded-t-3xl"
                      style={{ 
                        boxShadow: '0 8px 32px rgba(0,0,0,0.08)',
                        animation: project.images && project.images.length > 1 ? 'fadeInPortfolioImage 0.8s ease-in-out' : 'none'
                      }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=500&h=300&fit=crop';
                      }}
                    />
                  </div>
                  
                  <div className="absolute top-3 sm:top-5 left-3 sm:left-5">
                    <span className="bg-black/80 text-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full text-xs font-semibold shadow-md backdrop-blur">
                      {project.category}
                    </span>
                  </div>

                  {/* Status Badge */}
                  {project.status && project.status !== 'completed' && (
                    <div className="absolute bottom-3 left-3">
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        project.status === 'in-progress' 
                          ? 'bg-blue-100 text-blue-800 border border-blue-200'
                          : project.status === 'upcoming'
                          ? 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                          : 'bg-gray-100 text-gray-800 border border-gray-200'
                      }`}>
                        {project.status === 'in-progress' ? 'In Progress' : 
                         project.status === 'upcoming' ? 'Coming Soon' : 
                         project.status.charAt(0).toUpperCase() + project.status.slice(1)}
                      </span>
                    </div>
                  )}

                  {/* Enhanced Image Counter for Multiple Images */}
                  {project.images && project.images.length > 1 && (
                    <div className="absolute bottom-3 right-3 z-20">
                      <div className="flex items-center gap-1.5 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full shadow-lg">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-xs font-bold">
                          {(currentImageIndex[project.id] || 0) + 1}/{project.images.length}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Image Navigation Dots for Portfolio */}
                  {project.images && project.images.length > 1 && (
                    <div className="absolute top-3 right-3 z-20">
                      <div className="flex flex-col gap-1.5">
                        {project.images.map((_, idx) => (
                          <div
                            key={idx}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              idx === (currentImageIndex[project.id] || 0)
                                ? 'bg-white shadow-lg scale-125'
                                : 'bg-white/50 hover:bg-white/75'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Auto-cycling indicator */}
                  {project.images && project.images.length > 1 && (
                    <div className="absolute bottom-3 left-3 z-20">
                      <div className="flex items-center gap-1 bg-blue-500/80 backdrop-blur-md px-2 py-1 rounded-full">
                        <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                        <span className="text-white text-xs font-medium">Auto</span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <div className="p-5 sm:p-6 md:p-7">
                  <h3 className="text-xl sm:text-2xl font-extrabold text-gray-900 mb-2 sm:mb-3 group-hover:text-black transition-colors tracking-tight line-clamp-2">
                    {project.title}
                  </h3>
                  <p className="text-gray-600 mb-4 sm:mb-5 text-sm sm:text-base leading-relaxed line-clamp-3">
                    {project.description}
                  </p>

                  {/* Technologies */}
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-5">
                      {project.technologies.slice(0, 4).map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="bg-gray-100 text-gray-700 px-2 sm:px-3 py-1 rounded-lg text-xs font-semibold shadow-sm border border-gray-200"
                        >
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 4 && (
                        <span className="bg-gray-100 text-gray-500 px-2 sm:px-3 py-1 rounded-lg text-xs font-semibold shadow-sm border border-gray-200">
                          +{project.technologies.length - 4}
                        </span>
                      )}
                    </div>
                  )}

                  {/* Action Buttons */}
                  <div className="flex items-center gap-2 sm:gap-3">
                    {project.projectUrl && (
                      <a
                        href={project.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-2 text-black font-semibold hover:gap-3 sm:hover:gap-4 transition-all duration-300 text-xs sm:text-sm bg-gray-100 px-3 sm:px-4 py-2 rounded-full shadow hover:bg-gray-200"
                      >
                        View Live
                        <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    )}
                    
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 text-gray-700 font-semibold hover:text-black transition-all duration-300 text-xs sm:text-sm bg-gray-50 border border-gray-200 px-3 sm:px-4 py-2 rounded-full shadow hover:bg-gray-100"
                        title="View Code"
                      >
                        <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                        </svg>
                        Code
                      </a>
                    )}

                    {/* Fallback button if no external links */}
                    {!project.projectUrl && !project.githubUrl && (
                      <div className="flex-1 inline-flex items-center justify-center gap-2 text-gray-500 font-semibold text-xs sm:text-sm bg-gray-50 px-3 sm:px-4 py-2 rounded-full shadow">
                        View Details
                        <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* CTA Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="text-center mt-16 sm:mt-20 bg-white rounded-2xl sm:rounded-3xl p-8 sm:p-12 shadow-lg mx-4 sm:mx-0"
        >
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
            Ready to Start Your Project?
          </h2>
          <p className="text-gray-600 mb-6 sm:mb-8 max-w-2xl mx-auto text-sm sm:text-base">
            Let's collaborate to bring your vision to life. Our team is ready to deliver 
            exceptional results that exceed your expectations.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <a
              href="#"
              className="w-full sm:w-auto bg-black text-white px-6 sm:px-8 py-3 sm:py-4 rounded-full hover:bg-gray-800 transition-colors duration-300 font-medium text-sm sm:text-base"
            >
              Start Your Project
            </a>
            <a
              href="#"
              className="w-full sm:w-auto text-gray-700 hover:text-black transition-colors duration-300 font-medium text-sm sm:text-base py-3 sm:py-0"
            >
              Get in Touch
            </a>
          </div>
        </motion.div>
      </div>
    </div>
    </>
  );
};

export default Portfolio;
