import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { db } from "../firebase";
import { doc, getDoc, setDoc } from "firebase/firestore";

const SEOContext = createContext();

export const useSEO = () => useContext(SEOContext);

export const SEOProvider = ({ children }) => {
  const [globalSEO, setGlobalSEO] = useState(null);
  const [pageSEO, setPageSEO] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [fetchedPages, setFetchedPages] = useState(new Set()); // Track fetched pages

  // Fetch global SEO settings
  const fetchGlobalSEO = useCallback(async () => {
    try {
      setLoading(true);
      const globalDoc = await getDoc(doc(db, "seo", "global"));
      if (globalDoc.exists()) {
        setGlobalSEO(globalDoc.data());
      } else {
        setGlobalSEO(null);
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Fetch page-specific SEO settings
  const fetchPageSEO = useCallback(async (pageId) => {
    // Don't fetch if already fetched
    if (fetchedPages.has(pageId)) {
      console.log('🚫 Already fetched SEO for:', pageId);
      return;
    }

    try {
      console.log('🌐 SEOContext fetchPageSEO called for:', pageId);
      setLoading(true);
      const pageDoc = await getDoc(doc(db, "seo", `page_${pageId}`));
      if (pageDoc.exists()) {
        console.log('✅ Found SEO data for:', pageId, pageDoc.data());
        setPageSEO((prev) => ({ ...prev, [pageId]: pageDoc.data() }));
      } else {
        console.log('❌ No SEO data found for:', pageId);
        setPageSEO((prev) => ({ ...prev, [pageId]: null }));
      }
      
      // Mark as fetched
      setFetchedPages(prev => new Set([...prev, pageId]));
      
    } catch (err) {
      console.error('💥 Error fetching page SEO:', err);
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [fetchedPages]);

  // Save global SEO settings
  const saveGlobalSEO = useCallback(async (data) => {
    try {
      setLoading(true);
      await setDoc(doc(db, "seo", "global"), { ...data, updatedAt: new Date() });
      setGlobalSEO(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Save page-specific SEO settings
  const savePageSEO = useCallback(async (pageId, data) => {
    try {
      setLoading(true);
      await setDoc(doc(db, "seo", `page_${pageId}`), { ...data, page: pageId, updatedAt: new Date() });
      setPageSEO((prev) => ({ ...prev, [pageId]: data }));
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchGlobalSEO();
  }, []);

  return (
    <SEOContext.Provider
      value={{
        globalSEO,
        pageSEO,
        loading,
        error,
        fetchGlobalSEO,
        fetchPageSEO,
        saveGlobalSEO,
        savePageSEO,
      }}
    >
      {children}
    </SEOContext.Provider>
  );
};
