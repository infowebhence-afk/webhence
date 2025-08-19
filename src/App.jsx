import { useState, useEffect, useRef } from "react";
import { Route, Routes, useLocation } from "react-router-dom";
import "./App.css";
import Home from "./components/pages/Home";
import ScrollToTop from "./components/ScrollToTop";
import GlassNavbar from "./utils/GlassNavbar";
import SEOHead from "./components/SEOHead";
import { useSEO } from "./context/SEOContext";
import AboutUs from "./components/pages/AboutUs";
import Portfolio from "./components/pages/Portfolio";
import Footer from "./components/sections/Footer";
import CustomWebApplications from "./components/pages/CustomWebApplications";
import EcommerceDevelopment from "./components/pages/EcommerceDevelopment";
import ProgressiveWebApps from "./components/pages/ProgressiveWebApps";
import APIDevelopment from "./components/pages/APIDevelopment";
import UIUXDesign from "./components/pages/UIUXDesign";
import BrandIdentity from "./components/pages/BrandIdentity";
import LogoDesignBranding from "./pages/LogoDesignBranding";
import SocialMediaPostDesigns from "./pages/SocialMediaPostDesigns";
import BusinessCards from "./pages/BusinessCards";
import AdCreatives from "./pages/AdCreatives";
import SocialMediaVideoEdits from "./pages/SocialMediaVideoEdits";
import YouTubeVideoEditing from "./pages/YouTubeVideoEditing";
import PromotionalAdVideos from "./pages/PromotionalAdVideos";
import EditingEnhancements from "./pages/EditingEnhancements";
import EventPhotography from "./pages/EventPhotography";
import ProductPhotography from "./pages/ProductPhotography";
import CorporateHeadshots from "./pages/CorporateHeadshots";
import PromotionalVideography from "./pages/PromotionalVideography";
import DroneShoots from "./pages/DroneShoots";
import RealEstateShoot from "./pages/RealEstateShoot";
import EditingRetouching from "./pages/EditingRetouching";
import StudioOutdoorShoots from "./pages/StudioOutdoorShoots";
import ShortFilmDocumentary from "./pages/ShortFilmDocumentary";
import WebDesign from "./components/pages/WebDesign";
import MobileAppDesign from "./components/pages/MobileAppDesign";
import SEOOptimization from "./components/pages/SEOOptimization";
import SocialMediaMarketing from "./components/pages/SocialMediaMarketing";
import ContentStrategy from "./components/pages/ContentStrategy";
import PPCAdvertising from "./components/pages/PPCAdvertising";
import DigitalStrategy from "./components/pages/DigitalStrategy";
import TechnologyConsulting from "./components/pages/TechnologyConsulting";
import BusinessAnalysis from "./components/pages/BusinessAnalysis";
import GrowthConsulting from "./components/pages/GrowthConsulting";
import Blogs from "./components/pages/Blogs";
import BlogDetail from "./components/pages/BlogDetail";
import Contact from "./components/pages/Contact";
import AdminLogin from "./components/admin/AdminLogin";
import AdminDashboard from "./components/admin/AdminDashboard";
import AdminSEO from "./components/admin/AdminSEO";
import AdminBlogs from "./components/admin/AdminBlogs";
import AdminPortfolio from "./components/admin/AdminPortfolio";
import AdminQuotes from "./components/admin/AdminQuotes";
import AdminContact from "./components/admin/AdminContact";
import AdminSettings from "./components/admin/AdminSettings";
import AdminTeam from "./components/admin/AdminTeam";
import AdminFAQ from "./components/admin/AdminFAQ";
import AdminTestimonial from "./components/admin/AdminTestimonial";
import AdminBrandImages from "./components/admin/AdminBrandImages";

function App() {
  const [count, setCount] = useState(0);
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const { fetchPageSEO, pageSEO, globalSEO } = useSEO();
  const fetchedPages = useRef(new Set()); // Track which pages we've already fetched

  // Function to get pageId based on current route
  const getPageId = () => {
    const path = location.pathname;

    switch (path) {
      case "/":
        return "home";
      case "/about":
        return "about";
      case "/portfolio":
        return "portfolio";
      case "/blog":
        return "blogs"; // Match AdminSEO.jsx naming
      case "/contact":
        return "contact";
      case "/custom-web-applications":
        return "custom-web-applications";
      case "/e-commerce-development":
        return "ecommerce-development";
      case "/progressive-web-apps":
        return "progressive-web-apps";
      case "/api-development":
        return "api-development";
      case "/ui-ux-design":
        return "ui-ux-design";
      case "/brand-identity":
        return "brand-identity";
      case "/web-design":
        return "web-design";
      case "/mobile-app-design":
        return "mobile-app-design";
      case "/seo-optimization":
        return "seo-optimization";
      case "/social-media-marketing":
        return "social-media-marketing";
      case "/content-strategy":
        return "content-strategy";
      case "/ppc-advertising":
        return "ppc-advertising";
      case "/digital-strategy":
        return "digital-strategy";
      case "/technology-consulting":
        return "technology-consulting";
      case "/business-analysis":
        return "business-analysis";
      case "/growth-consulting":
        return "growth-consulting";
      default:
        // For blog detail pages and other dynamic routes
        if (path.startsWith("/blog/")) {
          return "blog-detail";
        }
        // Default fallback
        return null; // Let SEOHead handle fallback
    }
  };

  const currentPageId = getPageId();

  // Manually update meta tags
  useEffect(() => {
    if (isAdminRoute || !globalSEO) {
      return;
    }

    const currentPageSEO = currentPageId ? pageSEO[currentPageId] : null;

    const finalTitle =
      currentPageSEO?.title ||
      globalSEO.defaultTitle ||
      globalSEO.siteName ||
      "Webhence";
    const finalDescription =
      currentPageSEO?.description ||
      globalSEO.defaultDescription ||
      globalSEO.siteDescription ||
      "";
    const rawKeywords =
      currentPageSEO?.keywords ||
      globalSEO.defaultKeywords ||
      globalSEO.siteKeywords;
    const finalKeywords = Array.isArray(rawKeywords)
      ? rawKeywords.join(", ")
      : rawKeywords || "";
    const finalAuthor = globalSEO.author || "";
    const finalCanonicalUrl = globalSEO.canonicalUrl
      ? globalSEO.canonicalUrl + location.pathname
      : "";
    const finalOgImage = currentPageSEO?.ogImage || globalSEO.ogImage || "";
    const finalTwitterImage =
      currentPageSEO?.twitterImage || globalSEO.twitterImage || finalOgImage;
    const finalTwitterCard = globalSEO.twitterCard || "summary_large_image";

    document.title = finalTitle;

    const updateMetaTag = (name, content) => {
      if (content === undefined || content === null) return;
      let element = document.querySelector(`meta[name="${name}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("name", name);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    const updatePropertyMetaTag = (property, content) => {
      if (content === undefined || content === null) return;
      let element = document.querySelector(`meta[property="${property}"]`);
      if (!element) {
        element = document.createElement("meta");
        element.setAttribute("property", property);
        document.head.appendChild(element);
      }
      element.setAttribute("content", content);
    };

    const updateLinkTag = (rel, href) => {
      if (!href) return;
      let element = document.querySelector(`link[rel="${rel}"]`);
      if (!element) {
        element = document.createElement("link");
        element.setAttribute("rel", rel);
        document.head.appendChild(element);
      }
      element.setAttribute("href", href);
    };

    updateMetaTag("description", finalDescription);
    updateMetaTag("keywords", finalKeywords);
    updateMetaTag("author", finalAuthor);

    // Update Open Graph tags
    updatePropertyMetaTag("og:title", finalTitle);
    updatePropertyMetaTag("og:description", finalDescription);
    updatePropertyMetaTag("og:type", "website");
    updatePropertyMetaTag("og:image", finalOgImage);
    updatePropertyMetaTag("og:url", finalCanonicalUrl);
    updatePropertyMetaTag("og:site_name", globalSEO.siteName);

    // Update Twitter Card tags
    updateMetaTag("twitter:card", finalTwitterCard);
    updateMetaTag("twitter:title", finalTitle);
    updateMetaTag("twitter:description", finalDescription);
    updateMetaTag("twitter:image", finalTwitterImage);

    // Update Canonical URL
    updateLinkTag("canonical", finalCanonicalUrl);
  }, [location.pathname, pageSEO, globalSEO, currentPageId, isAdminRoute]);

  // Fetch page-specific SEO only once per page
  useEffect(() => {
    if (
      currentPageId &&
      !isAdminRoute &&
      !fetchedPages.current.has(currentPageId)
    ) {
      console.log("📍 Fetching SEO data for page:", currentPageId);
      fetchPageSEO(currentPageId);
      fetchedPages.current.add(currentPageId); // Mark as fetched
    }
  }, [location.pathname]); // Only depend on pathname

  return (
    <>
      <ScrollToTop />

      {/* Global SEO Head - Only for non-admin routes, gets data from Firebase via SEOContext */}
      {!isAdminRoute && <SEOHead pageId={currentPageId} />}

      {!isAdminRoute && <GlassNavbar />}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<AboutUs />} />
        <Route path="/portfolio" element={<Portfolio />} />
        <Route path="/blog" element={<Blogs />} />
        <Route path="/blog/:id" element={<BlogDetail />} />
        <Route
          path="/custom-web-applications"
          element={<CustomWebApplications />}
        />
        <Route
          path="/e-commerce-development"
          element={<EcommerceDevelopment />}
        />
        <Route path="/progressive-web-apps" element={<ProgressiveWebApps />} />
        <Route path="/api-development" element={<APIDevelopment />} />
        <Route path="/ui-ux-design" element={<UIUXDesign />} />
        <Route path="/brand-identity" element={<BrandIdentity />} />
        <Route path="/logo-design-branding" element={<LogoDesignBranding />} />
        <Route
          path="/social-media-post-designs"
          element={<SocialMediaPostDesigns />}
        />
        <Route path="/business-cards" element={<BusinessCards />} />
        <Route path="/ad-creatives" element={<AdCreatives />} />
        <Route
          path="/social-media-video-edits"
          element={<SocialMediaVideoEdits />}
        />
        <Route
          path="/youtube-video-editing"
          element={<YouTubeVideoEditing />}
        />
        <Route
          path="/promotional--ad-videos"
          element={<PromotionalAdVideos />}
        />
        <Route path="/editing-enhancements" element={<EditingEnhancements />} />
        <Route path="/event-photography" element={<EventPhotography />} />
        <Route path="/product-photography" element={<ProductPhotography />} />
        <Route path="/corporate-headshots" element={<CorporateHeadshots />} />
        <Route
          path="/promotional-videography" 
          element={<PromotionalVideography />}
        />
        <Route path="/drone-shoots" element={<DroneShoots />} />
        <Route path="/real-estate-shoots" element={<RealEstateShoot />} />
        <Route path="/editing--retouching" element={<EditingRetouching />} />
        <Route
          path="/studio--outdoor-shoots"
          element={<StudioOutdoorShoots />}
        />
        <Route
          path="/short-films--documentaries"
          element={<ShortFilmDocumentary />}
        />
        <Route path="/web-design" element={<WebDesign />} />
        <Route path="/mobile-app-design" element={<MobileAppDesign />} />
        <Route path="/seo-optimization" element={<SEOOptimization />} />
        <Route
          path="/social-media-marketing"
          element={<SocialMediaMarketing />}
        />
        <Route path="/content-strategy" element={<ContentStrategy />} />
        <Route path="/ppc-advertising" element={<PPCAdvertising />} />
        <Route path="/digital-strategy" element={<DigitalStrategy />} />
        <Route
          path="/technology-consulting"
          element={<TechnologyConsulting />}
        />
        <Route path="/business-analysis" element={<BusinessAnalysis />} />
        <Route path="/growth-consulting" element={<GrowthConsulting />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/admin" element={<AdminLogin />} />
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/seo" element={<AdminSEO />} />
        <Route path="/admin/blogs" element={<AdminBlogs />} />
        <Route path="/admin/portfolio" element={<AdminPortfolio />} />
        <Route path="/admin/quotes" element={<AdminQuotes />} />
        <Route path="/admin/contact" element={<AdminContact />} />
        <Route path="/admin/settings" element={<AdminSettings />} />
        <Route path="/admin/team" element={<AdminTeam />} />
  <Route path="/admin/faq" element={<AdminFAQ />} />
  <Route path="/admin/testimonial" element={<AdminTestimonial />} />
      <Route path="/admin/brand-images" element={<AdminBrandImages />} />
      </Routes>
      {!isAdminRoute && <Footer />}
    </>
  );
}

export default App;
