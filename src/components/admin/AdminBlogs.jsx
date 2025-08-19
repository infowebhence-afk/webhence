import React, { useState, useEffect } from "react";
import Sidebar from "../../utils/Sidebar";
import { db, storage } from "../../firebase";
import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  orderBy,
  query,
  serverTimestamp 
} from "firebase/firestore";
import { 
  ref, 
  uploadBytes, 
  getDownloadURL, 
  deleteObject 
} from "firebase/storage";

function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingBlog, setEditingBlog] = useState(null);
  const [formData, setFormData] = useState({
    title: '',
    slug: '',
    content: '',
    excerpt: '',
    keywords: '', // Blog-specific keywords
    imageFiles: [], // Changed to array for multiple files
    images: [], // Array of image objects with url and id
    thumbnailIndex: 0, // Index of selected thumbnail
    published: false
  });
  const [uploading, setUploading] = useState(false);
  const [manualSlug, setManualSlug] = useState(false);

  // Fetch blogs from Firestore
  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
      const querySnapshot = await getDocs(q);
      const blogsList = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      setBlogs(blogsList);
    } catch (error) {
      console.error("Error fetching blogs:", error);
      alert("Error fetching blogs: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const generateSlug = (title) => {
    return title
      .toLowerCase()
      .trim()
      .replace(/[^\w\s-]/g, '') // Remove special characters
      .replace(/[\s_-]+/g, '-') // Replace spaces and underscores with hyphens
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  };

  const validateSlug = (slug) => {
    // Allow only lowercase letters, numbers, and hyphens
    return slug
      .toLowerCase()
      .replace(/[^a-z0-9-]/g, '') // Remove invalid characters
      .replace(/-+/g, '-') // Replace multiple hyphens with single
      .replace(/^-+|-+$/g, ''); // Remove leading/trailing hyphens
  };

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name === 'title' && !manualSlug) {
      // Auto-generate slug when title changes (only if manual slug is not enabled)
      const newSlug = generateSlug(value);
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value,
        slug: newSlug
      }));
    } else if (name === 'slug' && manualSlug) {
      // Validate and sanitize manual slug input
      const sanitizedSlug = validateSlug(value);
      setFormData(prev => ({
        ...prev,
        slug: sanitizedSlug
      }));
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const maxImages = 5;
    
    if (files.length + formData.images.length > maxImages) {
      alert(`You can only upload up to ${maxImages} images total.`);
      return;
    }
    
    if (files.length > 0) {
      setFormData(prev => ({
        ...prev,
        imageFiles: [...prev.imageFiles, ...files]
      }));
    }
  };

  const handleSingleFileChange = (e, slotIndex) => {
    const file = e.target.files[0];
    if (!file) return;

    // Check if slot is already occupied
    if (formData.images[slotIndex] || (slotIndex >= formData.images.length && formData.imageFiles[slotIndex - formData.images.length])) {
      alert('This slot is already occupied. Remove the existing image first.');
      return;
    }

    // Add file to the appropriate position
    setFormData(prev => {
      const newImageFiles = [...prev.imageFiles];
      const targetIndex = slotIndex - prev.images.length;
      
      if (targetIndex >= 0) {
        // Fill empty slots if needed
        while (newImageFiles.length < targetIndex) {
          newImageFiles.push(null);
        }
        newImageFiles[targetIndex] = file;
      }
      
      return {
        ...prev,
        imageFiles: newImageFiles.filter(f => f !== null)
      };
    });
  };

  const handleDrop = (e, slotIndex) => {
    e.preventDefault();
    const files = Array.from(e.dataTransfer.files);
    if (files.length > 0 && files[0].type.startsWith('image/')) {
      const fakeEvent = {
        target: {
          files: [files[0]]
        }
      };
      handleSingleFileChange(fakeEvent, slotIndex);
    }
  };

  const removeNewImage = (index) => {
    setFormData(prev => ({
      ...prev,
      imageFiles: prev.imageFiles.filter((_, i) => i !== index)
    }));
  };

  const removeExistingImage = (slotIndex) => {
    setFormData(prev => {
      const newImages = prev.images.filter((_, i) => i !== slotIndex);
      let newThumbnailIndex = prev.thumbnailIndex;
      
      // Adjust thumbnail index if needed
      if (prev.thumbnailIndex === slotIndex) {
        newThumbnailIndex = 0; // Reset to first image or 0 if no images
      } else if (prev.thumbnailIndex > slotIndex) {
        newThumbnailIndex = prev.thumbnailIndex - 1;
      }
      
      // If no images left, reset thumbnail index
      const totalRemainingImages = newImages.length + prev.imageFiles.length;
      if (totalRemainingImages === 0) {
        newThumbnailIndex = 0;
      } else if (newThumbnailIndex >= totalRemainingImages) {
        newThumbnailIndex = totalRemainingImages - 1;
      }
      
      return {
        ...prev,
        images: newImages,
        thumbnailIndex: newThumbnailIndex
      };
    });
  };

  const uploadImages = async (files) => {
    if (!files || files.length === 0) return [];
    
    const uploadPromises = files.map(async (file) => {
      const fileName = `blog-images/${Date.now()}-${Math.random().toString(36).substring(7)}-${file.name}`;
      const storageRef = ref(storage, fileName);
      
      try {
        const snapshot = await uploadBytes(storageRef, file);
        const downloadURL = await getDownloadURL(snapshot.ref);
        return {
          url: downloadURL,
          name: file.name,
          id: Math.random().toString(36).substring(7)
        };
      } catch (error) {
        console.error("Error uploading image:", error);
        throw error;
      }
    });

    return await Promise.all(uploadPromises);
  };

  const setThumbnail = (index) => {
    const totalImages = formData.images.length + formData.imageFiles.length;
    if (index < totalImages) {
      setFormData(prev => ({
        ...prev,
        thumbnailIndex: index
      }));
    }
  };

  const getThumbnailUrl = () => {
    const allImages = [
      ...formData.images,
      ...formData.imageFiles.map(file => ({ url: URL.createObjectURL(file) }))
    ];
    
    if (allImages.length > 0 && formData.thumbnailIndex < allImages.length) {
      return allImages[formData.thumbnailIndex].url;
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setUploading(true);

    try {
      let allImages = [...formData.images];
      
      // Upload new images if any
      if (formData.imageFiles.length > 0) {
        const newUploadedImages = await uploadImages(formData.imageFiles);
        allImages = [...allImages, ...newUploadedImages];
      }

      const thumbnailUrl = allImages.length > 0 && formData.thumbnailIndex < allImages.length 
        ? allImages[formData.thumbnailIndex].url 
        : null;

      const blogData = {
        title: formData.title,
        slug: formData.slug,
        content: formData.content,
        excerpt: formData.excerpt,
        keywords: formData.keywords,
        images: allImages, // Array of image objects
        thumbnailUrl: thumbnailUrl, // Selected thumbnail URL
        thumbnailIndex: formData.thumbnailIndex,
        published: formData.published,
        updatedAt: serverTimestamp()
      };

      if (editingBlog) {
        // Update existing blog
        await updateDoc(doc(db, "blogs", editingBlog.id), blogData);
        alert("Blog updated successfully!");
      } else {
        // Create new blog
        blogData.createdAt = serverTimestamp();
        await addDoc(collection(db, "blogs"), blogData);
        alert("Blog created successfully!");
      }

      // Reset form and close modal
      setFormData({
        title: '',
        slug: '',
        content: '',
        excerpt: '',
        keywords: '',
        imageFiles: [],
        images: [],
        thumbnailIndex: 0,
        published: false
      });
      setEditingBlog(null);
      setShowModal(false);
      fetchBlogs(); // Refresh the list
    } catch (error) {
      console.error("Error saving blog:", error);
      alert("Error saving blog: " + error.message);
    } finally {
      setUploading(false);
    }
  };

  const handleEdit = (blog) => {
    setEditingBlog(blog);
    setFormData({
      title: blog.title || '',
      slug: blog.slug || '',
      content: blog.content || '',
      excerpt: blog.excerpt || '',
      keywords: blog.keywords || '',
      imageFiles: [],
      images: blog.images || [],
      thumbnailIndex: blog.thumbnailIndex || 0,
      published: blog.published || false
    });
    // If the blog has a custom slug (different from auto-generated), enable manual mode
    const autoGeneratedSlug = generateSlug(blog.title || '');
    setManualSlug(blog.slug !== autoGeneratedSlug);
    setShowModal(true);
  };

  const handleDelete = async (blog) => {
    if (!window.confirm('Are you sure you want to delete this blog post?')) {
      return;
    }

    try {
      // Delete all images from storage if they exist
      if (blog.images && blog.images.length > 0) {
        const deletePromises = blog.images.map(async (image) => {
          try {
            const imageRef = ref(storage, image.url);
            await deleteObject(imageRef);
          } catch (error) {
            console.log("Image may not exist in storage:", image.url);
          }
        });
        await Promise.all(deletePromises);
      }

      // Delete blog document
      await deleteDoc(doc(db, "blogs", blog.id));
      alert("Blog deleted successfully!");
      fetchBlogs(); // Refresh the list
    } catch (error) {
      console.error("Error deleting blog:", error);
      alert("Error deleting blog: " + error.message);
    }
  };

  const formatDate = (timestamp) => {
    if (!timestamp) return 'Unknown date';
    const date = timestamp.toDate ? timestamp.toDate() : new Date(timestamp);
    return date.toLocaleDateString();
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-xl text-gray-600">Loading blogs...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-bold text-gray-800">Blog Management</h1>
            <button 
              onClick={() => {
                setEditingBlog(null);
                setFormData({
                  title: '',
                  slug: '',
                  content: '',
                  excerpt: '',
                  imageFiles: [],
                  images: [],
                  thumbnailIndex: 0,
                  published: false
                });
                setManualSlug(false);
                setShowModal(true);
              }}
              className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition"
            >
              Create New Post
            </button>
          </div>
          
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-semibold text-white">Blog Posts</h2>
                <div className="flex items-center space-x-4">
                  <span className="bg-white bg-opacity-20 text-white text-sm px-3 py-1 rounded-full">
                    {blogs.length} {blogs.length === 1 ? 'Post' : 'Posts'}
                  </span>
                </div>
              </div>
            </div>
            
            <div className="p-6">
              {blogs.length === 0 ? (
                <div className="text-center py-12">
                  <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-medium text-gray-900 mb-1">No blog posts yet</h3>
                  <p className="text-gray-500 mb-6">Get started by creating your first blog post</p>
                  <button 
                    onClick={() => {
                      setEditingBlog(null);
                      setFormData({
                        title: '',
                        slug: '',
                        content: '',
                        excerpt: '',
                        imageFiles: [],
                        images: [],
                        thumbnailIndex: 0,
                        published: false
                      });
                      setShowModal(true);
                    }}
                    className="bg-purple-600 text-white px-6 py-2 rounded-lg hover:bg-purple-700 transition-colors"
                  >
                    Create Your First Post
                  </button>
                </div>
              ) : (
                <div className="grid gap-6">
                  {blogs.map((blog, index) => (
                    <div key={blog.id} className="group bg-white border border-gray-200 rounded-xl hover:shadow-xl transition-all duration-300 overflow-hidden">
                      <div className="flex">
                        {/* Thumbnail Section */}
                        <div className="flex-shrink-0 w-48 h-36 bg-gradient-to-br from-purple-100 to-blue-100 relative overflow-hidden">
                          {blog.thumbnailUrl ? (
                            <img 
                              src={blog.thumbnailUrl} 
                              alt={blog.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center">
                              <svg className="w-16 h-16 text-purple-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                              </svg>
                            </div>
                          )}
                          
                          {/* Image Count Badge */}
                          {blog.images && blog.images.length > 0 && (
                            <div className="absolute top-2 left-2 bg-black bg-opacity-60 text-white text-xs px-2 py-1 rounded-full flex items-center space-x-1">
                              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M4 3a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V5a2 2 0 00-2-2H4zm12 12H4l4-8 3 6 2-4 3 6z" clipRule="evenodd" />
                              </svg>
                              <span>{blog.images.length}</span>
                            </div>
                          )}
                        </div>

                        {/* Content Section */}
                        <div className="flex-1 p-6 flex flex-col justify-between">
                          <div>
                            {/* Header */}
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center space-x-3 mb-2">
                                  <h3 className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors line-clamp-2">
                                    {blog.title}
                                  </h3>
                                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                                    blog.published 
                                      ? 'bg-green-100 text-green-800 border border-green-200' 
                                      : 'bg-yellow-100 text-yellow-800 border border-yellow-200'
                                  }`}>
                                    <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
                                      blog.published ? 'bg-green-400' : 'bg-yellow-400'
                                    }`}></div>
                                    {blog.published ? 'Published' : 'Draft'}
                                  </span>
                                </div>
                                
                                {/* Slug */}
                                {blog.slug && (
                                  <div className="flex items-center text-sm text-gray-500 mb-2">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" />
                                    </svg>
                                    <span className="font-mono">{blog.slug}</span>
                                  </div>
                                )}
                                
                                {/* Excerpt */}
                                <p className="text-gray-600 text-sm line-clamp-2 mb-3">
                                  {blog.excerpt || 'No description available...'}
                                </p>
                              </div>
                            </div>
                            
                            {/* Stats Row */}
                            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                              <div className="flex items-center space-x-4">
                                <div className="flex items-center">
                                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                                  </svg>
                                  <span>{(blog.content || '').length} chars</span>
                                </div>
                                <div className="flex items-center">
                                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                  </svg>
                                  <span>{formatDate(blog.createdAt)}</span>
                                </div>
                                {blog.updatedAt && blog.createdAt !== blog.updatedAt && (
                                  <div className="flex items-center text-blue-600">
                                    <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                                    </svg>
                                    <span>Updated {formatDate(blog.updatedAt)}</span>
                                  </div>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Actions */}
                          <div className="flex items-center justify-between">
                            <div className="flex space-x-2">
                              <button 
                                onClick={() => handleEdit(blog)}
                                className="inline-flex items-center px-3 py-1.5 border border-purple-300 text-purple-700 text-sm font-medium rounded-lg hover:bg-purple-50 hover:border-purple-400 transition-colors"
                              >
                                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                                </svg>
                                Edit
                              </button>
                              <button 
                                onClick={() => handleDelete(blog)}
                                className="inline-flex items-center px-3 py-1.5 border border-red-300 text-red-700 text-sm font-medium rounded-lg hover:bg-red-50 hover:border-red-400 transition-colors"
                              >
                                <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                                Delete
                              </button>
                            </div>
                            
                            {/* Quick Stats */}
                            <div className="flex items-center space-x-1 text-xs text-gray-400">
                              <span>#</span>
                              <span>{index + 1}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Modal for Create/Edit */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-semibold">
                {editingBlog ? 'Edit Blog Post' : 'Create New Blog Post'}
              </h3>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                />
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-sm font-medium text-gray-700">
                    URL Slug *
                  </label>
                  <button
                    type="button"
                    onClick={() => {
                      setManualSlug(!manualSlug);
                      if (!manualSlug && formData.title) {
                        // If switching to manual mode, keep current auto-generated slug
                        const newSlug = generateSlug(formData.title);
                        setFormData(prev => ({ ...prev, slug: newSlug }));
                      }
                    }}
                    className="text-xs px-2 py-1 rounded border border-gray-300 hover:bg-gray-50 transition-colors"
                  >
                    {manualSlug ? 'Auto-generate' : 'Edit manually'}
                  </button>
                </div>
                <input
                  type="text"
                  name="slug"
                  value={formData.slug}
                  onChange={handleInputChange}
                  disabled={!manualSlug}
                  className={`w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500 ${
                    !manualSlug ? 'bg-gray-100 text-gray-500' : ''
                  }`}
                  required
                  placeholder="url-friendly-slug"
                />
                <p className="text-xs text-gray-500 mt-1">
                  {manualSlug 
                    ? 'Only use lowercase letters, numbers, and hyphens' 
                    : 'Auto-generated from title'
                  }
                </p>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Excerpt
                </label>
                <textarea
                  name="excerpt"
                  value={formData.excerpt}
                  onChange={handleInputChange}
                  rows={2}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="Brief description of the blog post..."
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Keywords
                </label>
                <input
                  type="text"
                  name="keywords"
                  value={formData.keywords}
                  onChange={handleInputChange}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  placeholder="keyword1, keyword2, keyword3"
                />
                <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
                {formData.keywords && (
                  <div className="mt-2 flex flex-wrap gap-2">
                    {formData.keywords.split(',').map((keyword, index) => (
                      <span key={index} className="bg-purple-100 text-purple-800 px-2 py-1 rounded text-sm">
                        {keyword.trim()}
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Content *
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  rows={8}
                  className="w-full border border-gray-300 rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-purple-500"
                  required
                  placeholder="Write your blog content here..."
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Images (Maximum 5)
                </label>
                
                {/* Image Upload Slots */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {Array.from({ length: 5 }, (_, slotIndex) => {
                    // Check if this slot has an existing image or new file
                    const existingImage = formData.images[slotIndex];
                    const newFileIndex = slotIndex - formData.images.length;
                    const newFile = newFileIndex >= 0 ? formData.imageFiles[newFileIndex] : null;
                    const hasImage = existingImage || newFile;
                    const imageUrl = existingImage ? existingImage.url : (newFile ? URL.createObjectURL(newFile) : null);
                    const isThumbnail = formData.thumbnailIndex === slotIndex;

                    return (
                      <div key={slotIndex} className="relative">
                        {/* Drop Zone */}
                        <div
                          className={`relative border-2 border-dashed rounded-lg h-40 flex flex-col items-center justify-center transition-colors ${
                            hasImage 
                              ? 'border-transparent' 
                              : 'border-gray-300 hover:border-purple-400 hover:bg-purple-50'
                          }`}
                          onDragOver={(e) => e.preventDefault()}
                          onDrop={(e) => handleDrop(e, slotIndex)}
                        >
                          {hasImage ? (
                            <>
                              <img 
                                src={imageUrl}
                                alt={`Image ${slotIndex + 1}`}
                                className="w-full h-full object-cover rounded-lg"
                              />
                              
                              {/* Thumbnail Checkbox */}
                              <div className="absolute top-2 left-2">
                                <label className="flex items-center space-x-1 bg-white bg-opacity-90 rounded-full px-2 py-1 cursor-pointer hover:bg-opacity-100 transition-all">
                                  <input
                                    type="radio"
                                    name="thumbnail"
                                    checked={isThumbnail}
                                    onChange={() => setThumbnail(slotIndex)}
                                    className="w-4 h-4 text-purple-600 focus:ring-purple-500"
                                  />
                                  <span className="text-xs font-medium text-gray-700">
                                    Thumbnail
                                  </span>
                                </label>
                              </div>

                              {/* Remove Button */}
                              <button
                                type="button"
                                onClick={() => existingImage ? removeExistingImage(slotIndex) : removeNewImage(newFileIndex)}
                                className="absolute top-2 right-2 bg-red-500 text-white rounded-full w-7 h-7 flex items-center justify-center hover:bg-red-600 transition-colors shadow-md"
                              >
                                ×
                              </button>

                              {/* Thumbnail Badge */}
                              {isThumbnail && (
                                <div className="absolute bottom-2 left-2 bg-purple-500 text-white text-xs px-2 py-1 rounded-full font-medium shadow-md">
                                  ★ Thumbnail
                                </div>
                              )}
                            </>
                          ) : (
                            <>
                              <div className="text-center p-4">
                                <svg className="w-8 h-8 text-gray-400 mb-2 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                                </svg>
                                <p className="text-sm text-gray-500 mb-1">Drop image here</p>
                                <p className="text-xs text-gray-400">or click to browse</p>
                              </div>
                              
                              {/* Hidden File Input */}
                              <input
                                type="file"
                                accept="image/*"
                                onChange={(e) => handleSingleFileChange(e, slotIndex)}
                                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                              />
                            </>
                          )}
                        </div>

                        {/* Slot Label */}
                        <p className="text-xs text-gray-500 mt-1 text-center">
                          Slot {slotIndex + 1}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Thumbnail Preview */}
                {getThumbnailUrl() && (
                  <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                    <div className="flex items-center space-x-4">
                      <div className="flex-shrink-0">
                        <img 
                          src={getThumbnailUrl()} 
                          alt="Selected thumbnail"
                          className="w-20 h-20 object-cover rounded-lg border-2 border-purple-500 shadow-md"
                        />
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-gray-800 mb-1">
                          ★ Selected Thumbnail
                        </h4>
                        <p className="text-sm text-gray-600">
                          This will be used as the main image for your blog post
                        </p>
                        <p className="text-xs text-purple-600 mt-1">
                          Image {formData.thumbnailIndex + 1} selected
                        </p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Instructions */}
                <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-1">
                    📌 <strong>Instructions:</strong>
                  </p>
                  <ul className="text-xs text-gray-500 space-y-1">
                    <li>• Drag & drop images into the slots above or click to browse</li>
                    <li>• Select one image as thumbnail using the radio button</li>
                    <li>• Maximum 5 images allowed per blog post</li>
                    <li>• Supported formats: JPG, PNG, GIF, WebP</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  name="published"
                  checked={formData.published}
                  onChange={handleInputChange}
                  className="mr-2"
                />
                <label className="text-sm font-medium text-gray-700">
                  Publish immediately
                </label>
              </div>

              <div className="flex justify-end space-x-3 pt-4">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border border-gray-300 rounded-md text-gray-700 hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploading}
                  className="px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 disabled:opacity-50"
                >
                  {uploading ? 'Saving...' : (editingBlog ? 'Update' : 'Create')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminBlogs;