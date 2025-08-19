import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { 
  collection, 
  doc, 
  getDoc, 
  setDoc, 
  updateDoc, 
  getDocs,
  query,
  orderBy 
} from "firebase/firestore";
import Sidebar from "../../utils/Sidebar";

function AdminSEO() {
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('global');
  const [pages, setPages] = useState([]);
  const [selectedPage, setSelectedPage] = useState('');
  
  // Global SEO Settings
  const [globalSEO, setGlobalSEO] = useState({
    siteName: '',
    siteDescription: '',
    siteKeywords: '',
    defaultTitle: '',
    defaultDescription: '',
    defaultKeywords: '',
    ogImage: '',
    twitterCard: 'summary_large_image',
    robotsTxt: '',
    sitemapUrl: '',
    googleAnalyticsId: '',
    googleSearchConsoleId: '',
    facebookPixelId: '',
    canonicalUrl: '',
    language: 'en',
    author: '',
    schema: {
      organization: {
        name: '',
        url: '',
        logo: '',
        address: '',
        phone: '',
        email: ''
      }
    }
  });

  // Page-specific SEO Settings
  const [pageSEO, setPageSEO] = useState({
    page: '',
    title: '',
    description: '',
    keywords: '',
    ogTitle: '',
    ogDescription: '',
    ogImage: '',
    ogUrl: '',
    twitterTitle: '',
    twitterDescription: '',
    twitterImage: '',
    canonicalUrl: '',
    noindex: false,
    nofollow: false,
    schema: ''
  });

  // Predefined pages for SEO management
  const predefinedPages = [
    { id: 'home', name: 'Home Page', path: '/' },
    { id: 'about', name: 'About Us', path: '/about' },
    { id: 'contact', name: 'Contact', path: '/contact' },
    { id: 'blogs', name: 'Blog Listing', path: '/blogs' },
    { id: 'portfolio', name: 'Portfolio', path: '/portfolio' },
    { id: 'web-design', name: 'Web Design', path: '/web-design' },
    { id: 'ui-ux-design', name: 'UI/UX Design', path: '/ui-ux-design' },
    { id: 'ecommerce-development', name: 'E-commerce Development', path: '/e-commerce-development' },
    { id: 'mobile-app-design', name: 'Mobile App Design', path: '/mobile-app-design' },
    { id: 'api-development', name: 'API Development', path: '/api-development' },
    { id: 'progressive-web-apps', name: 'Progressive Web Apps', path: '/progressive-web-apps' },
    { id: 'custom-web-applications', name: 'Custom Web Applications', path: '/custom-web-applications' },
    { id: 'digital-strategy', name: 'Digital Strategy', path: '/digital-strategy' },
    { id: 'seo-optimization', name: 'SEO Optimization', path: '/seo-optimization' },
    { id: 'ppc-advertising', name: 'PPC Advertising', path: '/ppc-advertising' },
    { id: 'social-media-marketing', name: 'Social Media Marketing', path: '/social-media-marketing' },
    { id: 'content-strategy', name: 'Content Strategy', path: '/content-strategy' },
    { id: 'brand-identity', name: 'Brand Identity', path: '/brand-identity' },
    { id: 'business-analysis', name: 'Business Analysis', path: '/business-analysis' },
    { id: 'growth-consulting', name: 'Growth Consulting', path: '/growth-consulting' },
    { id: 'technology-consulting', name: 'Technology Consulting', path: '/technology-consulting' },
    { id: 'logo-design-branding', name: 'Logo Design & Branding', path: '/logo-design-branding' },
    { id: 'social-media-post-designs', name: 'Social Media Post Designs', path: '/social-media-post-designs' },
    { id: 'business-cards', name: 'Business Cards', path: '/business-cards' },
    { id: 'ad-creatives', name: 'Ad Creatives', path: '/ad-creatives' },
    { id: 'social-media-video-edits', name: 'Social Media Video Edits', path: '/social-media-video-edits' },
    { id: 'youtube-video-editing', name: 'YouTube Video Editing', path: '/youtube-video-editing' },
    { id: 'promotional-ad-videos', name: 'Promotional Ad Videos', path: '/promotional-ad-videos' },
    { id: 'editing-enhancements', name: 'Editing Enhancements', path: '/editing-enhancements' },
    { id: 'event-photography', name: 'Event Photography', path: '/event-photography' },
    { id: 'product-photography', name: 'Product Photography', path: '/product-photography' },
    { id: 'corporate-headshots', name: 'Corporate Headshots', path: '/corporate-headshots' },
    { id: 'promotional-videography', name: 'Promotional Videography', path: '/promotional-videography' },
    { id: 'drone-shoots', name: 'Drone Shoots', path: '/drone-shoots' },
    { id: 'real-estate-shoot', name: 'Real Estate Shoot', path: '/real-estate-shoot' },
    { id: 'editing-retouching', name: 'Editing & Retouching', path: '/editing-retouching' },
    { id: 'studio-outdoor-shoots', name: 'Studio & Outdoor Shoots', path: '/studio-outdoor-shoots' },
    { id: 'short-film-documentary', name: 'Short Film & Documentary', path: '/short-film-documentary' }
  ];

  useEffect(() => {
    fetchSEOData();
    setPages(predefinedPages);
  }, []);

  const fetchSEOData = async () => {
    try {
      setLoading(true);
      
      // Fetch global SEO settings
      const globalDoc = await getDoc(doc(db, "seo", "global"));
      if (globalDoc.exists()) {
        setGlobalSEO({ ...globalSEO, ...globalDoc.data() });
      }
      
    } catch (error) {
      console.error("Error fetching SEO data:", error);
      alert("Error fetching SEO data: " + error.message);
    } finally {
      setLoading(false);
    }
  };

  const fetchPageSEO = async (pageId) => {
    try {
      const pageDoc = await getDoc(doc(db, "seo", `page_${pageId}`));
      if (pageDoc.exists()) {
        setPageSEO({ ...pageSEO, ...pageDoc.data() });
      } else {
        // Reset to defaults if no data exists
        const selectedPageData = pages.find(p => p.id === pageId);
        setPageSEO({
          page: pageId,
          title: '',
          description: '',
          keywords: '',
          ogTitle: '',
          ogDescription: '',
          ogImage: '',
          ogUrl: selectedPageData ? selectedPageData.path : '',
          twitterTitle: '',
          twitterDescription: '',
          twitterImage: '',
          canonicalUrl: selectedPageData ? selectedPageData.path : '',
          noindex: false,
          nofollow: false,
          schema: ''
        });
      }
    } catch (error) {
      console.error("Error fetching page SEO:", error);
    }
  };

  const handleGlobalChange = (e) => {
    const { name, value, type, checked } = e.target;
    
    if (name.includes('.')) {
      // Handle nested object properties
      const keys = name.split('.');
      setGlobalSEO(prev => {
        const updated = { ...prev };
        let current = updated;
        
        for (let i = 0; i < keys.length - 1; i++) {
          if (!current[keys[i]]) current[keys[i]] = {};
          current = current[keys[i]];
        }
        
        current[keys[keys.length - 1]] = type === 'checkbox' ? checked : value;
        return updated;
      });
    } else {
      setGlobalSEO(prev => ({
        ...prev,
        [name]: type === 'checkbox' ? checked : value
      }));
    }
  };

  const handlePageChange = (e) => {
    const { name, value, type, checked } = e.target;
    setPageSEO(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const saveGlobalSEO = async () => {
    try {
      setSaving(true);
      await setDoc(doc(db, "seo", "global"), {
        ...globalSEO,
        updatedAt: new Date()
      });
      alert("Global SEO settings saved successfully!");
    } catch (error) {
      console.error("Error saving global SEO:", error);
      alert("Error saving global SEO: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const savePageSEO = async () => {
    if (!selectedPage) {
      alert("Please select a page first");
      return;
    }
    
    try {
      setSaving(true);
      await setDoc(doc(db, "seo", `page_${selectedPage}`), {
        ...pageSEO,
        page: selectedPage,
        updatedAt: new Date()
      });
      alert("Page SEO settings saved successfully!");
    } catch (error) {
      console.error("Error saving page SEO:", error);
      alert("Error saving page SEO: " + error.message);
    } finally {
      setSaving(false);
    }
  };

  const handlePageSelect = (pageId) => {
    setSelectedPage(pageId);
    fetchPageSEO(pageId);
  };

  if (loading) {
    return (
      <div className="flex min-h-screen bg-gray-100">
        <Sidebar />
        <div className="flex-1 p-8 flex items-center justify-center">
          <div className="text-xl text-gray-600">Loading SEO settings...</div>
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
            <h1 className="text-3xl font-bold text-gray-800">SEO Management</h1>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-500">Last updated: {new Date().toLocaleDateString()}</span>
            </div>
          </div>
          
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-blue-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Global SEO</h3>
                  <p className="text-sm text-gray-600">Site-wide settings</p>
                </div>
                <div className="bg-blue-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9v-9m0-9v9" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-green-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Pages</h3>
                  <p className="text-sm text-gray-600">{pages.length} pages configured</p>
                </div>
                <div className="bg-green-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-purple-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Analytics</h3>
                  <p className="text-sm text-gray-600">Performance tracking</p>
                </div>
                <div className="bg-purple-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
              </div>
            </div>
            
            <div className="bg-white rounded-xl shadow-lg p-6 border-l-4 border-orange-500">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">Schema</h3>
                  <p className="text-sm text-gray-600">Structured data</p>
                </div>
                <div className="bg-orange-100 p-3 rounded-full">
                  <svg className="w-6 h-6 text-orange-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                  </svg>
                </div>
              </div>
            </div>
          </div>

          {/* Tab Navigation */}
          <div className="bg-white rounded-xl shadow-lg overflow-hidden mb-8">
            <div className="border-b border-gray-200">
              <nav className="-mb-px flex">
                <button
                  onClick={() => setActiveTab('global')}
                  className={`py-4 px-8 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'global'
                      ? 'border-blue-500 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Global SEO Settings
                </button>
                <button
                  onClick={() => setActiveTab('pages')}
                  className={`py-4 px-8 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'pages'
                      ? 'border-blue-500 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Page-Specific SEO
                </button>
                <button
                  onClick={() => setActiveTab('analytics')}
                  className={`py-4 px-8 text-sm font-medium border-b-2 transition-colors ${
                    activeTab === 'analytics'
                      ? 'border-blue-500 text-blue-600 bg-blue-50'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  Analytics & Tracking
                </button>
              </nav>
            </div>

            <div className="p-8">
              {activeTab === 'global' && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-6">Global SEO Settings</h3>
                    
                    {/* Basic Site Information */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <h4 className="text-lg font-medium text-gray-800 mb-4">Basic Site Information</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Site Name</label>
                          <input
                            type="text"
                            name="siteName"
                            value={globalSEO.siteName}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Your Site Name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Default Language</label>
                          <select
                            name="language"
                            value={globalSEO.language}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="en">English</option>
                            <option value="es">Spanish</option>
                            <option value="fr">French</option>
                            <option value="de">German</option>
                          </select>
                        </div>
                        <div className="md:col-span-2">
                          <label className="block text-sm font-medium text-gray-700 mb-2">Site Description</label>
                          <textarea
                            name="siteDescription"
                            value={globalSEO.siteDescription}
                            onChange={handleGlobalChange}
                            rows={3}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Brief description of your website"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Author</label>
                          <input
                            type="text"
                            name="author"
                            value={globalSEO.author}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Author name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Canonical URL</label>
                          <input
                            type="url"
                            name="canonicalUrl"
                            value={globalSEO.canonicalUrl}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://yoursite.com"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Default Meta Tags */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <h4 className="text-lg font-medium text-gray-800 mb-4">Default Meta Tags</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Default Title</label>
                          <input
                            type="text"
                            name="defaultTitle"
                            value={globalSEO.defaultTitle}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Default page title"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Default Description</label>
                          <textarea
                            name="defaultDescription"
                            value={globalSEO.defaultDescription}
                            onChange={handleGlobalChange}
                            rows={3}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Default meta description"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Default Keywords</label>
                          <input
                            type="text"
                            name="defaultKeywords"
                            value={globalSEO.defaultKeywords}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="keyword1, keyword2, keyword3"
                          />
                          <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
                          {globalSEO.defaultKeywords && (
                            <div className="mt-2 flex flex-wrap gap-2">
                              {globalSEO.defaultKeywords.split(',').map((keyword, index) => (
                                <span key={index} className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                                  {keyword.trim()}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Open Graph Settings */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <h4 className="text-lg font-medium text-gray-800 mb-4">Open Graph & Social Media</h4>
                      <div className="space-y-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Default OG Image URL</label>
                          <input
                            type="url"
                            name="ogImage"
                            value={globalSEO.ogImage}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://yoursite.com/og-image.jpg"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Twitter Card Type</label>
                          <select
                            name="twitterCard"
                            value={globalSEO.twitterCard}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          >
                            <option value="summary">Summary</option>
                            <option value="summary_large_image">Summary Large Image</option>
                            <option value="app">App</option>
                            <option value="player">Player</option>
                          </select>
                        </div>
                      </div>
                    </div>

                    {/* Organization Schema */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <h4 className="text-lg font-medium text-gray-800 mb-4">Organization Schema</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Organization Name</label>
                          <input
                            type="text"
                            name="schema.organization.name"
                            value={globalSEO.schema?.organization?.name || ''}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="Your Company Name"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Organization URL</label>
                          <input
                            type="url"
                            name="schema.organization.url"
                            value={globalSEO.schema?.organization?.url || ''}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://yoursite.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Logo URL</label>
                          <input
                            type="url"
                            name="schema.organization.logo"
                            value={globalSEO.schema?.organization?.logo || ''}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="https://yoursite.com/logo.png"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                          <input
                            type="tel"
                            name="schema.organization.phone"
                            value={globalSEO.schema?.organization?.phone || ''}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="+1-555-123-4567"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                          <input
                            type="email"
                            name="schema.organization.email"
                            value={globalSEO.schema?.organization?.email || ''}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="contact@yoursite.com"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-2">Address</label>
                          <input
                            type="text"
                            name="schema.organization.address"
                            value={globalSEO.schema?.organization?.address || ''}
                            onChange={handleGlobalChange}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder="123 Main St, City, State, ZIP"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={saveGlobalSEO}
                        disabled={saving}
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                      >
                        {saving ? 'Saving...' : 'Save Global Settings'}
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'pages' && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-6">Page-Specific SEO Settings</h3>
                    
                    {/* Page Selection */}
                    <div className="bg-gray-50 rounded-lg p-6 mb-6">
                      <h4 className="text-lg font-medium text-gray-800 mb-4">Select Page</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {pages.map((page) => (
                          <button
                            key={page.id}
                            onClick={() => handlePageSelect(page.id)}
                            className={`p-4 text-left border-2 rounded-lg transition-all ${
                              selectedPage === page.id
                                ? 'border-blue-500 bg-blue-50 shadow-md'
                                : 'border-gray-200 hover:border-gray-300 hover:shadow-sm'
                            }`}
                          >
                            <div className="font-medium text-gray-800">{page.name}</div>
                            <div className="text-sm text-gray-500">{page.path}</div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {selectedPage && (
                      <div className="space-y-6">
                        {/* Basic Meta Tags */}
                        <div className="bg-gray-50 rounded-lg p-6">
                          <h4 className="text-lg font-medium text-gray-800 mb-4">Basic Meta Tags</h4>
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Page Title</label>
                              <input
                                type="text"
                                name="title"
                                value={pageSEO.title}
                                onChange={handlePageChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Page specific title"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Meta Description</label>
                              <textarea
                                name="description"
                                value={pageSEO.description}
                                onChange={handlePageChange}
                                rows={3}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Page specific description"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Keywords</label>
                              <input
                                type="text"
                                name="keywords"
                                value={pageSEO.keywords}
                                onChange={handlePageChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="keyword1, keyword2, keyword3"
                              />
                              <p className="text-xs text-gray-500 mt-1">Separate keywords with commas</p>
                              {pageSEO.keywords && (
                                <div className="mt-2 flex flex-wrap gap-2">
                                  {pageSEO.keywords.split(',').map((keyword, index) => (
                                    <span key={index} className="bg-green-100 text-green-800 px-2 py-1 rounded text-sm">
                                      {keyword.trim()}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Canonical URL</label>
                              <input
                                type="url"
                                name="canonicalUrl"
                                value={pageSEO.canonicalUrl}
                                onChange={handlePageChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="https://yoursite.com/page-path"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Open Graph Settings */}
                        <div className="bg-gray-50 rounded-lg p-6">
                          <h4 className="text-lg font-medium text-gray-800 mb-4">Open Graph Settings</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">OG Title</label>
                              <input
                                type="text"
                                name="ogTitle"
                                value={pageSEO.ogTitle}
                                onChange={handlePageChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Open Graph title"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">OG Image URL</label>
                              <input
                                type="url"
                                name="ogImage"
                                value={pageSEO.ogImage}
                                onChange={handlePageChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="https://yoursite.com/og-image.jpg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-2">OG Description</label>
                              <textarea
                                name="ogDescription"
                                value={pageSEO.ogDescription}
                                onChange={handlePageChange}
                                rows={2}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Open Graph description"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Twitter Card Settings */}
                        <div className="bg-gray-50 rounded-lg p-6">
                          <h4 className="text-lg font-medium text-gray-800 mb-4">Twitter Card Settings</h4>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Twitter Title</label>
                              <input
                                type="text"
                                name="twitterTitle"
                                value={pageSEO.twitterTitle}
                                onChange={handlePageChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Twitter card title"
                              />
                            </div>
                            <div>
                              <label className="block text-sm font-medium text-gray-700 mb-2">Twitter Image URL</label>
                              <input
                                type="url"
                                name="twitterImage"
                                value={pageSEO.twitterImage}
                                onChange={handlePageChange}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="https://yoursite.com/twitter-image.jpg"
                              />
                            </div>
                            <div className="md:col-span-2">
                              <label className="block text-sm font-medium text-gray-700 mb-2">Twitter Description</label>
                              <textarea
                                name="twitterDescription"
                                value={pageSEO.twitterDescription}
                                onChange={handlePageChange}
                                rows={2}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                                placeholder="Twitter card description"
                              />
                            </div>
                          </div>
                        </div>

                        {/* Robot Settings */}
                        <div className="bg-gray-50 rounded-lg p-6">
                          <h4 className="text-lg font-medium text-gray-800 mb-4">Robot Settings</h4>
                          <div className="flex space-x-6">
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                name="noindex"
                                checked={pageSEO.noindex}
                                onChange={handlePageChange}
                                className="mr-2 w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                              <span className="text-sm font-medium text-gray-700">No Index</span>
                            </label>
                            <label className="flex items-center">
                              <input
                                type="checkbox"
                                name="nofollow"
                                checked={pageSEO.nofollow}
                                onChange={handlePageChange}
                                className="mr-2 w-4 h-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                              />
                              <span className="text-sm font-medium text-gray-700">No Follow</span>
                            </label>
                          </div>
                        </div>

                        {/* Schema Markup */}
                        <div className="bg-gray-50 rounded-lg p-6">
                          <h4 className="text-lg font-medium text-gray-800 mb-4">Custom Schema Markup</h4>
                          <textarea
                            name="schema"
                            value={pageSEO.schema}
                            onChange={handlePageChange}
                            rows={6}
                            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                            placeholder='{"@type": "WebPage", "name": "Page Name", ...}'
                          />
                          <p className="text-xs text-gray-500 mt-2">Enter valid JSON-LD schema markup</p>
                        </div>

                        <div className="flex justify-end">
                          <button
                            onClick={savePageSEO}
                            disabled={saving}
                            className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                          >
                            {saving ? 'Saving...' : 'Save Page Settings'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {activeTab === 'analytics' && (
                <div className="space-y-8">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-800 mb-6">Analytics & Tracking</h3>
                    
                    <div className="bg-gray-50 rounded-lg p-6 space-y-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Google Analytics ID</label>
                        <input
                          type="text"
                          name="googleAnalyticsId"
                          value={globalSEO.googleAnalyticsId}
                          onChange={handleGlobalChange}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="G-XXXXXXXXXX or UA-XXXXXXXXX-X"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Google Search Console ID</label>
                        <input
                          type="text"
                          name="googleSearchConsoleId"
                          value={globalSEO.googleSearchConsoleId}
                          onChange={handleGlobalChange}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Verification meta tag content"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Facebook Pixel ID</label>
                        <input
                          type="text"
                          name="facebookPixelId"
                          value={globalSEO.facebookPixelId}
                          onChange={handleGlobalChange}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Facebook Pixel ID"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Sitemap URL</label>
                        <input
                          type="url"
                          name="sitemapUrl"
                          value={globalSEO.sitemapUrl}
                          onChange={handleGlobalChange}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="https://yoursite.com/sitemap.xml"
                        />
                      </div>
                      
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Robots.txt Content</label>
                        <textarea
                          name="robotsTxt"
                          value={globalSEO.robotsTxt}
                          onChange={handleGlobalChange}
                          rows={8}
                          className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 font-mono text-sm"
                          placeholder={`User-agent: *\nDisallow: /admin/\nAllow: /\n\nSitemap: https://yoursite.com/sitemap.xml`}
                        />
                      </div>
                    </div>

                    <div className="flex justify-end">
                      <button
                        onClick={saveGlobalSEO}
                        disabled={saving}
                        className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-medium transition-colors"
                      >
                        {saving ? 'Saving...' : 'Save Analytics Settings'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminSEO;
