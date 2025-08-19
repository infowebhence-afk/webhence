import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { db } from "../../firebase";
import { collection, getDocs, query, where, doc, getDoc } from "firebase/firestore";

const BlogDetail = () => {
  const { id } = useParams(); // This can be either slug or document ID
  const navigate = useNavigate();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    fetchBlog();
  }, [id]);

  useEffect(() => {
    if (blog && blog.keywords) {
      let element = document.querySelector('meta[name="keywords"]');
      if (!element) {
        element = document.createElement('meta');
        element.setAttribute('name', 'keywords');
        document.head.appendChild(element);
      }
      element.setAttribute('content', blog.keywords);
    }
  }, [blog]);

  const fetchBlog = async () => {
    try {
      setLoading(true);
      let blogData = null;

      // First try to find by slug
      const slugQuery = query(
        collection(db, "blogs"), 
        where("slug", "==", id),
        where("published", "==", true)
      );
      const slugSnapshot = await getDocs(slugQuery);
      
      if (!slugSnapshot.empty) {
        const doc = slugSnapshot.docs[0];
        blogData = { id: doc.id, ...doc.data() };
      } else {
        // If not found by slug, try by document ID
        try {
          const docRef = doc(db, "blogs", id);
          const docSnap = await getDoc(docRef);
          
          if (docSnap.exists() && docSnap.data().published) {
            blogData = { id: docSnap.id, ...docSnap.data() };
          }
        } catch (docError) {
          console.log("Document not found by ID either");
        }
      }

      if (blogData) {
        setBlog(blogData);
      } else {
        setError("Blog not found or not published");
      }
    } catch (error) {
      console.error("Error fetching blog:", error);
      setError("Failed to load blog. Please try again later.");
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

  const formatContent = (content) => {
    if (!content) return '';
    // Simple formatting - convert line breaks to paragraphs
    return content.split('\n\n').map((paragraph, index) => (
      <p key={index} className="mb-4">
        {paragraph.split('\n').map((line, lineIndex) => (
          <span key={lineIndex}>
            {line}
            {lineIndex < paragraph.split('\n').length - 1 && <br />}
          </span>
        ))}
      </p>
    ));
  };

  const nextImage = () => {
    if (blog?.images && blog.images.length > 1) {
      setCurrentImageIndex((prev) => 
        prev === blog.images.length - 1 ? 0 : prev + 1
      );
    }
  };

  const prevImage = () => {
    if (blog?.images && blog.images.length > 1) {
      setCurrentImageIndex((prev) => 
        prev === 0 ? blog.images.length - 1 : prev - 1
      );
    }
  };

  const goToImage = (index) => {
    setCurrentImageIndex(index);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 pt-32 pb-16 font-['Plus_Jakarta_Sans']">
        <div className="max-w-3xl mx-auto px-6">
          <div className="text-center pt-16 md:pt-24 lg:pt-32">
            <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-black mx-auto"></div>
            <p className="mt-4 text-gray-600">Loading blog...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !blog) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-4 text-gray-900">
            {error || "Blog not found"}
          </h2>
          <p className="text-gray-600 mb-6">
            The blog you're looking for doesn't exist or has been removed.
          </p>
          <div className="flex gap-4 justify-center">
            <button 
              onClick={() => navigate(-1)} 
              className="bg-gray-800 text-white px-6 py-2 rounded-full hover:bg-gray-700 transition-colors"
            >
              Go Back
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-16 font-['Plus_Jakarta_Sans']">
      <div className="max-w-3xl mx-auto px-6 pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <motion.h1
            initial={{ letterSpacing: "0.1em", scale: 0.98 }}
            animate={{ letterSpacing: "0.02em", scale: 1 }}
            transition={{ duration: 0.8, type: "spring" }}
            className="text-5xl font-extrabold mb-6 bg-gradient-to-r from-black via-gray-700 to-gray-400 bg-clip-text text-transparent drop-shadow-lg"
            style={{ WebkitTextStroke: '1px #222' }}
          >
            {blog.title}
          </motion.h1>
          <div className="flex justify-center mb-6 gap-2">
            <span className="bg-black/80 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md backdrop-blur">
              Blog
            </span>
            {blog.published && (
              <span className="bg-green-500/80 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-md backdrop-blur">
                Published
              </span>
            )}
          </div>
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="text-xs text-gray-500 font-medium">By Admin</span>
            <span className="text-xs text-gray-400">•</span>
            <span className="text-xs text-gray-500 font-medium">{formatDate(blog.createdAt)}</span>
            {blog.updatedAt && blog.createdAt !== blog.updatedAt && (
              <>
                <span className="text-xs text-gray-400">•</span>
                <span className="text-xs text-blue-600 font-medium">Updated {formatDate(blog.updatedAt)}</span>
              </>
            )}
          </div>
          {blog.excerpt && (
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed mt-4">
              {blog.excerpt}
            </p>
          )}
        </motion.div>

        {/* Main Blog Images Carousel */}
        {blog.images && blog.images.length > 0 && (
          <div className="mb-8">
            <div className="relative max-w-4xl mx-auto">
              {/* Carousel Container */}
              <div className="relative overflow-hidden rounded-3xl shadow-xl bg-gray-100">
                <div 
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${currentImageIndex * 100}%)` }}
                >
                  {blog.images.map((image, index) => (
                    <div key={index} className="w-full flex-shrink-0">
                      <img 
                        src={image.url} 
                        alt={`${blog.title} - Image ${index + 1}`}
                        className="w-full h-80 object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                        }}
                      />
                    </div>
                  ))}
                </div>

                {/* Navigation Arrows */}
                {blog.images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm"
                      aria-label="Previous image"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-all duration-300 backdrop-blur-sm"
                      aria-label="Next image"
                    >
                      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  </>
                )}

                {/* Image Counter */}
                <div className="absolute top-4 right-4 bg-black/50 text-white px-3 py-1 rounded-full text-sm font-medium backdrop-blur-sm">
                  {currentImageIndex + 1} / {blog.images.length}
                </div>
              </div>

              {/* Dots Indicator */}
              {blog.images.length > 1 && (
                <div className="flex justify-center mt-6 space-x-2">
                  {blog.images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => goToImage(index)}
                      className={`w-3 h-3 rounded-full transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'bg-black scale-125' 
                          : 'bg-gray-300 hover:bg-gray-400'
                      }`}
                      aria-label={`Go to image ${index + 1}`}
                    />
                  ))}
                </div>
              )}

              {/* Thumbnail Navigation */}
              {blog.images.length > 1 && blog.images.length <= 6 && (
                <div className="flex justify-center mt-4 space-x-3 overflow-x-auto pb-2">
                  {blog.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => goToImage(index)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 transition-all duration-300 ${
                        index === currentImageIndex 
                          ? 'border-black shadow-lg scale-110' 
                          : 'border-gray-200 hover:border-gray-400'
                      }`}
                    >
                      <img 
                        src={image.url} 
                        alt={`Thumbnail ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* Blog Content */}
        <div className="prose prose-lg max-w-none text-gray-800 mx-auto mb-12">
          {formatContent(blog.content)}
        </div>

        {/* Navigation */}
        <div className="flex justify-center gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="bg-gray-800 text-white px-8 py-3 rounded-full hover:bg-gray-700 transition-colors duration-300 font-medium"
          >
            Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;
