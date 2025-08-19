import React, { useState, useEffect } from "react";
import { db } from "../../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";
import Sidebar from "../../utils/Sidebar";

const servicePages = [
  { file: "AdCreatives.jsx", label: "Ad Creatives" },
  { file: "BusinessCards.jsx", label: "Business Cards" },
  { file: "CorporateHeadshots.jsx", label: "Corporate Headshots" },
  { file: "DroneShoots.jsx", label: "Drone Shoots" },
  { file: "DroneShootsRealEstate.jsx", label: "Drone Shoots Real Estate" },
  { file: "EditingEnhancements.jsx", label: "Editing Enhancements" },
  { file: "EditingRetouching.jsx", label: "Editing Retouching" },
  { file: "EventPhotography.jsx", label: "Event Photography" },
  { file: "LogoDesignBranding.jsx", label: "Logo Design & Branding" },
  { file: "ProductPhotography.jsx", label: "Product Photography" },
  { file: "PromotionalAdVideos.jsx", label: "Promotional Ad Videos" },
  { file: "PromotionalVideography.jsx", label: "Promotional Videography" },
  { file: "RealEstateShoot.jsx", label: "Real Estate Shoot" },
  { file: "ShortFilmDocumentary.jsx", label: "Short Film Documentary" },
  { file: "SocialMediaPostDesigns.jsx", label: "Social Media Post Designs" },
  { file: "SocialMediaVideoEdits.jsx", label: "Social Media Video Edits" },
  { file: "StudioOutdoorShoots.jsx", label: "Studio Outdoor Shoots" },
  { file: "YouTubeVideoEditing.jsx", label: "YouTube Video Editing" }
];

// Service links from ServiceMegaMenu.jsx
const serviceLinks = [
  // Web Development
  { to: "/custom-web-applications", label: "Custom Web Applications" },
  { to: "/e-commerce-development", label: "E-commerce Development" },
  { to: "/progressive-web-apps", label: "Progressive Web Apps" },
  { to: "/api-development", label: "API Development" },
  // Design & UX
  { to: "/ui-ux-design", label: "UI/UX Design" },
  { to: "/brand-identity", label: "Brand Identity" },
  { to: "/web-design", label: "Web Design" },
  { to: "/mobile-app-design", label: "Mobile App Design" },
  // Digital Marketing
  { to: "/seo-optimization", label: "SEO Optimization" },
  { to: "/social-media-marketing", label: "Social Media Marketing" },
  { to: "/content-strategy", label: "Content Strategy" },
  { to: "/ppc-advertising", label: "PPC Advertising" },
  // Graphic Design
  { to: "/logo-design-branding", label: "Logo Design & Branding" },
  { to: "/social-media-post-designs", label: "Social Media Post Designs" },
  { to: "/business-cards", label: "Business Cards" },
  { to: "/ad-creatives", label: "Ad Creatives" },
  // Video Editing
  { to: "/social-media-video-edits", label: "Social Media Video Edits" },
  { to: "/youtube-video-editing", label: "YouTube Video Editing" },
  { to: "/promotional-ad-videos", label: "Promotional & Ad Videos" },
  { to: "/editing-enhancements", label: "Editing Enhancements" },
  // Videography & Photography
  { to: "/event-photography", label: "Event Photography" },
  { to: "/product-photography", label: "Product Photography" },
  { to: "/corporate-headshots", label: "Corporate Headshots" },
  { to: "/promotional-videography", label: "Promotional Videography" },
  { to: "/drone-shoots", label: "Drone Shoots" },
  { to: "/real-estate-shoot", label: "Real Estate Shoots" },
  { to: "/editing-retouching", label: "Editing & Retouching" },
  { to: "/studio-outdoor-shoots", label: "Studio & Outdoor Shoots" },
  { to: "/short-film-documentary", label: "Short Films & Documentaries" }
];

function AdminDashboard() {
  const [activeTab, setActiveTab] = useState(serviceLinks[0].to);
  // Each service page content is now an array of paragraphs
  const [serviceContents, setServiceContents] = useState(() => {
    const obj = {};
    serviceLinks.forEach(s => { obj[s.to] = [""]; });
    return obj;
  });
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  // Context menu state
  const [contextMenu, setContextMenu] = useState({ visible: false, x: 0, y: 0, idx: null });

  // Load content from Firestore when activeTab changes
  useEffect(() => {
    setLoading(true);
    setError("");
    const fetchContent = async () => {
      try {
        const docRef = doc(db, "servicePagesContent", activeTab);
        const docSnap = await getDoc(docRef);
        let contentArr = [""];
        if (docSnap.exists()) {
          const data = docSnap.data().content;
          if (Array.isArray(data)) {
            contentArr = data;
          } else if (typeof data === "string") {
            contentArr = [data];
          }
        }
        setServiceContents(prev => ({
          ...prev,
          [activeTab]: contentArr
        }));
      } catch (err) {
        setError("Failed to load content.");
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, [activeTab]);

  const handleContentChange = (e) => {
    const idx = Number(e.target.dataset.idx);
    const value = e.target.value;
    setServiceContents(prev => {
      const arr = [...prev[activeTab]];
      arr[idx] = value;
      return {
        ...prev,
        [activeTab]: arr
      };
    });
  };

  // Insert <a> tag at cursor position in textarea
  const insertRouteAtCursor = (idx, route) => {
    const textarea = document.querySelector(`textarea[data-idx='${idx}']`);
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const before = textarea.value.substring(0, start);
    const after = textarea.value.substring(end);
    const insertText = `<a href='${route}'>${route}</a>`;
    const newValue = before + insertText + after;
    setServiceContents(prev => {
      const arr = [...prev[activeTab]];
      arr[idx] = newValue;
      return {
        ...prev,
        [activeTab]: arr
      };
    });
    setContextMenu({ visible: false, x: 0, y: 0, idx: null });
    setTimeout(() => {
      textarea.focus();
      textarea.selectionStart = textarea.selectionEnd = start + insertText.length;
    }, 0);
  };

  // Handle right click on textarea
  const handleTextareaContextMenu = (e, idx) => {
    e.preventDefault();
    setContextMenu({ visible: true, x: e.clientX, y: e.clientY, idx });
  };

  // Hide context menu on click elsewhere
  useEffect(() => {
    const hideMenu = () => setContextMenu({ visible: false, x: 0, y: 0, idx: null });
    if (contextMenu.visible) {
      window.addEventListener('click', hideMenu);
      return () => window.removeEventListener('click', hideMenu);
    }
  }, [contextMenu.visible]);

  const handleSave = async () => {
    setSaving(true);
    setError("");
    try {
      await setDoc(doc(db, "servicePagesContent", activeTab), {
        content: serviceContents[activeTab]
      });
      alert("Content saved!");
    } catch (err) {
      setError("Failed to save content.");
    } finally {
      setSaving(false);
    }
  };

  // Function to highlight <a> tags in the content as chips
  const highlightATags = (content) => {
    // Split by <a> tags and rejoin with chip versions
    const parts = content.split(/(<a[^>]*>.*?<\/a>)/gi);
    return parts.map((part, index) => {
      if (part.match(/<a[^>]*>.*?<\/a>/gi)) {
        // Extract href and text from the <a> tag
        const hrefMatch = part.match(/href=['"]([^'"]*)['"]/i);
        const textMatch = part.match(/>([^<]*)</);
        const href = hrefMatch ? hrefMatch[1] : '';
        const linkText = textMatch ? textMatch[1] : href;
        
        return (
          <span 
            key={index} 
            className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-3 py-1.5 rounded-full text-xs font-bold shadow-md border border-yellow-600 mx-1 my-0.5"
            style={{ 
              background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
              boxShadow: '0 2px 8px rgba(251, 191, 36, 0.3)'
            }}
          >
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
            </svg>
            <span className="truncate max-w-32" title={linkText}>
              {linkText.length > 20 ? linkText.substring(0, 20) + '...' : linkText}
            </span>
            <span className="text-yellow-700 text-xs opacity-75" title={href}>
              → {href.length > 15 ? href.substring(0, 15) + '...' : href}
            </span>
          </span>
        );
      }
      return part;
    });
  };

  // Helper to get page label from route
  const getPageLabel = (route) => {
    const found = serviceLinks.find(s => s.to === route);
    return found ? found.label : route;
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 via-white to-purple-100 rounded-2xl shadow-xl mb-8 border border-gray-200">
            <div className="px-8 py-6 border-b border-gray-100 flex items-center gap-3">
              <svg className="w-8 h-8 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 20h9" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m0 0H3" />
              </svg>
              <h2 className="text-2xl font-bold text-gray-900 tracking-tight bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 bg-clip-text text-transparent">Edit Service Page Content</h2>
            </div>
            <div className="p-8">
              <div className="flex flex-wrap gap-3 mb-8 justify-center">
                {serviceLinks.map(service => (
                  <button
                    key={service.to}
                    className={`px-5 py-2 rounded-full border text-base font-semibold shadow transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-400 ${activeTab === service.to ? 'bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white border-blue-600 scale-105 shadow-lg' : 'bg-white text-gray-700 border-gray-300 hover:bg-blue-50 hover:scale-105'}`}
                    onClick={() => setActiveTab(service.to)}
                    disabled={loading || saving}
                  >
                    {service.label}
                  </button>
                ))}
              </div>
              <div className="mb-6">
                <label className="block mb-3 text-lg font-semibold text-gray-800">Content for <span className="font-bold text-blue-600">{serviceLinks.find(s => s.to === activeTab)?.label}</span>:</label>
                <div className="mb-2 text-sm text-gray-600">
                  <span className="font-semibold text-blue-700">Tip:</span> You can use HTML tags for formatting, such as:
                  <span className="block mt-1">
                    <code className="bg-gray-100 px-1 rounded">&lt;b&gt;</code> (bold),
                    <code className="bg-gray-100 px-1 rounded">&lt;i&gt;</code> (italic),
                    <code className="bg-gray-100 px-1 rounded">&lt;u&gt;</code> (underline),
                    <code className="bg-gray-100 px-1 rounded">&lt;h1&gt;-&lt;h6&gt;</code> (headings),
                    <span className="inline-flex items-center gap-1 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-2 py-1 rounded-full text-xs font-bold">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                      </svg>
                      &lt;a href="..."&gt;
                    </span> (link - shown as chips),
                    <code className="bg-gray-100 px-1 rounded">&lt;img src="..." /&gt;</code> (image),
                    <code className="bg-gray-100 px-1 rounded">&lt;ul&gt;</code> (unordered list),
                    <code className="bg-gray-100 px-1 rounded">&lt;ol&gt;</code> (ordered list),
                    <code className="bg-gray-100 px-1 rounded">&lt;li&gt;</code> (list item),
                    <code className="bg-gray-100 px-1 rounded">&lt;blockquote&gt;</code> (quote),
                    <code className="bg-gray-100 px-1 rounded">&lt;code&gt;</code> (inline code),
                    <code className="bg-gray-100 px-1 rounded">&lt;hr&gt;</code> (horizontal line),
                    <code className="bg-gray-100 px-1 rounded">&lt;br&gt;</code> (line break)
                  </span>
                  Use these to style your content for better presentation. <span className="inline-block mt-1 text-yellow-600 font-semibold">🏷️ Links appear as beautiful chips for easy identification!</span>
                </div>
                {serviceContents[activeTab].map((para, idx) => (
                  <div key={idx} className="mb-6 relative">
                    <div className="relative">
                      {/* Functional textarea */}
                      <textarea
                        value={para}
                        data-idx={idx}
                        onChange={handleContentChange}
                        rows={10}
                        maxLength={2500}
                        className="border-2 border-blue-200 rounded-xl px-4 py-3 w-full text-gray-900 font-medium bg-white shadow focus:outline-none focus:ring-2 focus:ring-blue-400 transition-all duration-200 resize-vertical relative z-20 selection:bg-yellow-200"
                        placeholder={`Paragraph ${idx + 1} (max 400 words)`}
                        disabled={loading || saving}
                        onContextMenu={(e) => handleTextareaContextMenu(e, idx)}
                        style={{ 
                          fontFamily: 'Monaco, Menlo, "Ubuntu Mono", monospace',
                          fontSize: '14px',
                          lineHeight: '1.7',
                          background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)'
                        }}
                      />
                      
                      {/* Chip preview below textarea for <a> tags */}
                      {para && para.match(/<a[^>]*>.*?<\/a>/gi) && (
                        <div className="mt-2 p-3 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
                          <div className="text-xs font-semibold text-yellow-700 mb-2 flex items-center gap-1">
                            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                            </svg>
                            Link Preview:
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {para.match(/<a[^>]*>.*?<\/a>/gi).map((linkTag, linkIndex) => {
                              const hrefMatch = linkTag.match(/href=['"]([^'"]*)['"]/i);
                              const textMatch = linkTag.match(/>([^<]*)</);
                              const href = hrefMatch ? hrefMatch[1] : '';
                              // Use page label instead of route
                              const pageLabel = getPageLabel(href);
                              return (
                                <span 
                                  key={linkIndex}
                                  className="inline-flex items-center gap-2 bg-gradient-to-r from-yellow-400 to-yellow-500 text-yellow-900 px-3 py-1.5 rounded-full text-xs font-bold shadow-md border border-yellow-600"
                                  style={{ 
                                    background: 'linear-gradient(135deg, #fbbf24 0%, #f59e0b 100%)',
                                    boxShadow: '0 2px 8px rgba(251, 191, 36, 0.3)'
                                  }}
                                  title={`Link: ${pageLabel} → ${href}`}
                                >
                                  <svg className="w-3 h-3 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                                    <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                                  </svg>
                                  <span className="truncate max-w-32" title={pageLabel}>
                                    {pageLabel.length > 20 ? pageLabel.substring(0, 20) + '...' : pageLabel}
                                  </span>
                                </span>
                              );
                            })}
                          </div>
                        </div>
                      )}
                    </div>
                    
                    {/* Custom context menu for routes */}
                    {contextMenu.visible && contextMenu.idx === idx && (
                      <div style={{ position: 'fixed', top: contextMenu.y, left: contextMenu.x, zIndex: 9999 }} className="bg-white border border-blue-300 rounded-lg shadow-lg p-2 w-72">
                        <div className="font-bold text-blue-700 mb-2 flex items-center gap-2">
                          <span className="inline-block w-3 h-3 bg-yellow-300 rounded-full"></span>
                          Insert Route Link:
                        </div>
                        <div className="max-h-60 overflow-y-auto">
                          {serviceLinks.map(route => (
                            <button
                              key={route.to}
                              className="block w-full text-left px-2 py-1 rounded hover:bg-yellow-50 text-sm font-semibold text-blue-700 transition-colors duration-150"
                              type="button"
                              onClick={() => insertRouteAtCursor(idx, route.to)}
                            >
                              {route.to}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                    <div className="mt-2 text-sm text-gray-500 text-right flex justify-between items-center">
                      <div className="flex items-center gap-2 text-yellow-600 font-medium">
                        <span className="inline-flex items-center gap-1 bg-yellow-100 px-2 py-1 rounded-full text-xs">
                          <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M12.586 4.586a2 2 0 112.828 2.828l-3 3a2 2 0 01-2.828 0 1 1 0 00-1.414 1.414 4 4 0 005.656 0l3-3a4 4 0 00-5.656-5.656l-1.5 1.5a1 1 0 101.414 1.414l1.5-1.5zm-5 5a2 2 0 012.828 0 1 1 0 101.414-1.414 4 4 0 00-5.656 0l-3 3a4 4 0 105.656 5.656l1.5-1.5a1 1 0 10-1.414-1.414l-1.5 1.5a2 2 0 11-2.828-2.828l3-3z" clipRule="evenodd" />
                          </svg>
                          {(para.match(/<a[^>]*>.*?<\/a>/gi) || []).length} chip{(para.match(/<a[^>]*>.*?<\/a>/gi) || []).length !== 1 ? 's' : ''}
                        </span>
                      </div>
                      <div>
                        Word count: {para.trim().length === 0 ? 0 : para.trim().split(/\s+/).length} / 400
                      </div>
                    </div>
                    {para.trim().split(/\s+/).length > 400 && (
                      <div className="text-red-500 text-xs text-right">Word limit exceeded!</div>
                    )}
                    {serviceContents[activeTab].length > 1 && (
                      <button type="button" className="mt-2 text-xs text-red-600 underline hover:text-red-800 transition-colors" onClick={() => {
                        setServiceContents(prev => {
                          const arr = [...prev[activeTab]];
                          arr.splice(idx, 1);
                          return {
                            ...prev,
                            [activeTab]: arr.length ? arr : [""]
                          };
                        });
                      }}>Remove Paragraph</button>
                    )}
                  </div>
                ))}
                {serviceContents[activeTab].length < 2 && (
                  <button type="button" className="mb-4 px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-semibold shadow hover:bg-blue-200 transition-all" onClick={() => {
                    setServiceContents(prev => ({
                      ...prev,
                      [activeTab]: [...prev[activeTab], ""]
                    }));
                  }}>Add Another Paragraph</button>
                )}
                {loading && <div className="mt-2 text-blue-500">Loading...</div>}
                {error && <div className="mt-2 text-red-500">{error}</div>}
              </div>
              <button
                className={`bg-gradient-to-r from-blue-600 via-purple-500 to-pink-500 text-white px-6 py-3 rounded-full font-bold shadow-lg hover:scale-105 transition-transform duration-200 ${saving ? 'opacity-60 cursor-not-allowed' : ''}`}
                onClick={handleSave}
                disabled={loading || saving}
              >
                <span className="inline-flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  {saving ? "Saving..." : "Save Content"}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminDashboard;