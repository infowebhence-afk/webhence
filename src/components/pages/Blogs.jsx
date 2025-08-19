import React, { useState, useEffect } from "react";
// ...existing code...
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { db } from "../../firebase";
import { collection, getDocs, query, orderBy, where } from "firebase/firestore";

// Add CSS animations
const styles = `
  @keyframes fadeInImage {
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

// Inject styles
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = styles;
  document.head.appendChild(styleSheet);
}

const Blogs = () => {
  const [blogs, setBlogs] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  // Pagination removed; always show all filtered blogs in grid
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState({});

  useEffect(() => {
    fetchBlogs();
  }, []);

  // Auto-rotate images every 4 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex(prev => {
        const newIndex = { ...prev };
        blogs.forEach(blog => {
          if (blog.images && blog.images.length > 1) {
            const currentIdx = newIndex[blog.id] || 0;
            newIndex[blog.id] = (currentIdx + 1) % blog.images.length;
          }
        });
        return newIndex;
      });
    }, 4000); // Change image every 4 seconds

    return () => clearInterval(interval);
  }, [blogs]);

  const fetchBlogs = async () => {
    try {
      setLoading(true);
      // Option 1: Use only where clause, then sort in JavaScript
      const q = query(
        collection(db, "blogs"), 
        where("published", "==", true)
      );
      const querySnapshot = await getDocs(q);
      const blogsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      // Sort by createdAt in JavaScript
      const sortedBlogs = blogsList.sort((a, b) => {
        const dateA = a.createdAt ? (a.createdAt.toDate ? a.createdAt.toDate() : new Date(a.createdAt)) : new Date(0);
        const dateB = b.createdAt ? (b.createdAt.toDate ? b.createdAt.toDate() : new Date(b.createdAt)) : new Date(0);
        return dateB - dateA; // Descending order (newest first)
      });
      
      setBlogs(sortedBlogs);
      
      // Initialize image indices for blogs with multiple images
      const initialIndices = {};
      sortedBlogs.forEach(blog => {
        if (blog.images && blog.images.length > 1) {
          initialIndices[blog.id] = 0;
        }
      });
      setCurrentImageIndex(initialIndices);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      setError("Failed to load blogs. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString('en-US', { 
      year: 'numeric', 
      month: 'long', 
      day: 'numeric' 
    });
  };

  // Search helper
  const filteredBlogs = blogs.filter(blog =>
    blog.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    blog.excerpt?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getCurrentImageUrl = (blog) => {
    if (blog.images && blog.images.length > 1) {
      const currentIdx = currentImageIndex[blog.id] || 0;
      return blog.images[currentIdx]?.url;
    }
    return blog.thumbnailUrl || blog.images?.[0]?.url || 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-16 font-['Plus_Jakarta_Sans']">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center pt-16 md:pt-24 lg:pt-32">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-black mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading blogs...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-16 font-['Plus_Jakarta_Sans']">
        <div className="max-w-6xl mx-auto px-1">
          {/* Search Bar */}
          <div className="flex justify-end mb-6">
            <input
              type="text"
              value={searchTerm}
              onChange={e => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              placeholder="Search blogs..."
              className="w-full max-w-xs px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-700"
            />
          </div>
          <div className="text-center pt-16 md:pt-24 lg:pt-32">
            <div className="text-red-600 text-xl mb-4">{error}</div>
            <button 
              onClick={fetchBlogs}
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
    <div className="min-h-screen bg-gray-50 pt-32 pb-16 font-['Plus_Jakarta_Sans']">
      <div className="max-w-6xl mx-auto px-1">
        {/* Search Bar */}
        <div className="flex justify-end mb-6">
          <input
            type="text"
            value={searchTerm}
            onChange={e => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
            placeholder="Search blogs..."
            className="w-full max-w-xs px-4 py-2 border-2 border-blue-500 outline-blue-500 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-200 text-gray-700 shadow-sm"
            style={{ boxShadow: '0 0 0 2px #3b82f6' }}
          />
        </div>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 pt-8 md:pt-12 lg:pt-16"
        >
          <motion.h1
            initial={{ letterSpacing: "0.1em", scale: 0.98 }}
            animate={{ letterSpacing: "0.02em", scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-6xl font-extrabold mb-6 bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent drop-shadow-lg"
            style={{ WebkitTextStroke: '1px #222' }}
          >
            Our Blogs
          </motion.h1>
          <div className="flex justify-center mb-6">
            <span className="block w-32 h-2 rounded-full bg-gradient-to-r from-black via-gray-700 to-gray-400 opacity-40 animate-pulse"></span>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Read our latest articles on web development, design, and technology trends.
          </p>
        </motion.div>

        {/* Blogs Grid */}
  {filteredBlogs.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center py-16"
          >
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">No blogs published yet</h3>
            <p className="text-gray-600">Check back soon for our latest articles and insights.</p>
          </motion.div>
        ) : (
          <>
            <motion.div
              layout
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10"
            >
              {filteredBlogs.map((blog, index) => (
                <motion.div
                key={blog.id}
                layout
                initial={{ opacity: 0, y: 30, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ 
                  duration: 0.6, 
                  delay: index * 0.1,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  y: -8, 
                  scale: 1.02,
                  transition: { duration: 0.3, ease: "easeOut" }
                }}
                className="group relative bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100/50 backdrop-blur-sm"
                style={{
                  background: 'linear-gradient(145deg, #ffffff 0%, #fafafa 100%)',
                  boxShadow: '0 4px 20px rgba(0,0,0,0.08), 0 1px 3px rgba(0,0,0,0.1)'
                }}
              >
                {/* Enhanced Blog Image with Overlay Effects */}
                <div className="relative overflow-hidden bg-gradient-to-br from-gray-100 to-gray-200">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative w-full h-64 overflow-hidden">
                    <img
                      key={`${blog.id}-${currentImageIndex[blog.id] || 0}`}
                      src={getCurrentImageUrl(blog)}
                      alt={blog.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-all duration-700 ease-out"
                      style={{ 
                        filter: 'brightness(1.05) contrast(1.1)',
                        animation: blog.images && blog.images.length > 1 ? 'fadeInImage 0.8s ease-in-out' : 'none'
                      }}
                      onError={(e) => {
                        e.target.src = 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=400&fit=crop';
                      }}
                    />
                  </div>
                  
                  {/* Enhanced Status Badges */}
                  <div className="absolute top-4 left-4 flex gap-2 z-20">
                    <span className="bg-gradient-to-r from-gray-900 to-black text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md border border-white/10">
                      📚 Blog
                    </span>
                    {blog.published && (
                      <span className="bg-gradient-to-r from-emerald-500 to-green-600 text-white px-3 py-1.5 rounded-full text-xs font-bold shadow-lg backdrop-blur-md border border-white/20">
                        ✨ Published
                      </span>
                    )}
                  </div>

                  {/* Reading Time Badge */}
                  <div className="absolute top-4 right-4 z-20">
                    <span className="bg-white/90 backdrop-blur-md text-gray-700 px-3 py-1.5 rounded-full text-xs font-semibold shadow-lg border border-gray-200/50">
                      {Math.max(1, Math.ceil((blog.content?.length || 500) / 200))} min read
                    </span>
                  </div>

                  {/* Image Counter for Multiple Images */}
                  {blog.images && blog.images.length > 1 && (
                    <div className="absolute bottom-4 left-4 z-20">
                      <div className="flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full">
                        <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                        </svg>
                        <span className="text-white text-xs font-semibold">
                          {(currentImageIndex[blog.id] || 0) + 1}/{blog.images.length}
                        </span>
                      </div>
                    </div>
                  )}

                  {/* Image Navigation Dots */}
                  {blog.images && blog.images.length > 1 && (
                    <div className="absolute bottom-4 right-4 z-20">
                      <div className="flex gap-1.5">
                        {blog.images.map((_, idx) => (
                          <div
                            key={idx}
                            className={`w-2 h-2 rounded-full transition-all duration-300 ${
                              idx === (currentImageIndex[blog.id] || 0)
                                ? 'bg-white shadow-lg scale-125'
                                : 'bg-white/50 hover:bg-white/75'
                            }`}
                          />
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {/* Enhanced Content Section */}
                <div className="p-6 relative">
                  {/* Content */}
                  <div className="space-y-4">
                    {/* Enhanced Title */}
                    <h3 className="text-xl font-bold text-gray-900 leading-tight group-hover:text-gray-700 transition-colors duration-300 line-clamp-2">
                      {blog.title}
                    </h3>
                    
                    {/* Enhanced Metadata */}
                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1.5">
                          <div className="w-8 h-8 bg-gradient-to-br from-gray-700 to-gray-900 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs font-bold">A</span>
                          </div>
                          <span className="text-gray-600 font-medium">Admin</span>
                        </div>
                        <div className="w-1 h-1 bg-gray-300 rounded-full"></div>
                        <div className="flex items-center gap-1 text-gray-500">
                          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="font-medium">{formatDate(blog.createdAt)}</span>
                        </div>
                      </div>
                      
                      {/* Word Count */}
                      <div className="flex items-center gap-1 text-gray-400 text-xs">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                        <span>{(blog.content?.length || 0).toLocaleString()} chars</span>
                      </div>
                    </div>
                    
                    {/* Enhanced Excerpt */}
                    <p className="text-gray-600 leading-relaxed line-clamp-3 text-sm">
                      {blog.excerpt || 'Discover the latest insights and trends in web development, design, and technology. Join us as we explore innovative solutions and best practices.'}
                    </p>

                  </div>

                  {/* Enhanced CTA Button */}
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <Link
                      to={`/blog/${blog.slug || blog.id}`}
                      className="group/btn inline-flex items-center gap-2 text-gray-900 font-semibold text-sm w-full justify-center bg-gradient-to-r from-gray-50 to-gray-100 hover:from-gray-100 hover:to-gray-200 px-4 py-3 rounded-xl border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-md"
                    >
                      <span>Continue Reading</span>
                      <svg 
                        className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform duration-300" 
                        fill="none" 
                        stroke="currentColor" 
                        viewBox="0 0 24 24"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                      </svg>
                    </Link>
                  </div>

                  {/* Decorative Corner Element */}
                  <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-bl from-blue-50 to-transparent opacity-50 group-hover:opacity-70 transition-opacity duration-300"></div>
                </div>

                {/* Enhanced Hover Border Effect */}
                <div className="absolute inset-0 rounded-3xl border-2 border-transparent group-hover:border-gradient-to-r group-hover:from-blue-200 group-hover:to-purple-200 transition-all duration-300 pointer-events-none opacity-0 group-hover:opacity-50"></div>
              </motion.div>
              ))}
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
};

export default Blogs;
