import React, { useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { useSEO } from "../context/SEOContext";

const SEOHead = ({ 
  pageId = null,
  title = null,
  description = null,
  keywords = null,
  ogTitle = null,
  ogDescription = null,
  ogImage = null,
  ogUrl = null,
  twitterTitle = null,
  twitterDescription = null,
  twitterImage = null,
  canonicalUrl = null,
  noindex = false,
  nofollow = false,
  schema = null
}) => {
  const { globalSEO, pageSEO, fetchPageSEO, loading } = useSEO();

  console.log('🔍 SEOHead Debug:', {
    pageId,
    loading,
    globalSEO,
    pageSEO,
    props: { title, description, keywords }
  });

  // Fetch page-specific SEO if pageId is provided and not already loaded
  useEffect(() => {
    if (pageId && !pageSEO[pageId] && !loading) {
      fetchPageSEO(pageId);
    }
  }, [pageId, pageSEO, fetchPageSEO, loading]);

  // Don't render until we have global SEO data
  if (loading || !globalSEO) {
    console.log('❌ SEOHead not rendering because:', { loading, hasGlobalSEO: !!globalSEO });
    return null;
  }

  console.log('✅ SEOHead will render with globalSEO:', globalSEO);

  // Get page-specific SEO data
  const currentPageSEO = pageId ? pageSEO[pageId] : null;

  // Determine final SEO values with proper fallbacks
  const siteUrl = globalSEO.canonicalUrl || '';
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';
  
  const rawKeywords = keywords || currentPageSEO?.keywords || globalSEO.defaultKeywords || globalSEO.siteKeywords;
  const finalKeywords = Array.isArray(rawKeywords) ? rawKeywords.join(', ') : rawKeywords || '';

  const finalSEO = {
    title: title || currentPageSEO?.title || globalSEO.defaultTitle || globalSEO.siteName || 'Webhence',
    description: description || currentPageSEO?.description || globalSEO.defaultDescription || globalSEO.siteDescription || '',
    keywords: finalKeywords,
    ogTitle: ogTitle || currentPageSEO?.ogTitle || title || currentPageSEO?.title || globalSEO.defaultTitle || globalSEO.siteName || 'Webhence',
    ogDescription: ogDescription || currentPageSEO?.ogDescription || description || currentPageSEO?.description || globalSEO.defaultDescription || globalSEO.siteDescription || '',
    ogImage: ogImage || currentPageSEO?.ogImage || globalSEO.ogImage || '',
    ogUrl: ogUrl || currentPageSEO?.ogUrl || (siteUrl + currentPath),
    twitterTitle: twitterTitle || currentPageSEO?.twitterTitle || ogTitle || currentPageSEO?.ogTitle || title || currentPageSEO?.title || globalSEO.defaultTitle || 'Webhence',
    twitterDescription: twitterDescription || currentPageSEO?.twitterDescription || ogDescription || currentPageSEO?.ogDescription || description || currentPageSEO?.description || globalSEO.defaultDescription || '',
    twitterImage: twitterImage || currentPageSEO?.twitterImage || ogImage || currentPageSEO?.ogImage || globalSEO.ogImage || '',
    canonicalUrl: canonicalUrl || currentPageSEO?.canonicalUrl || (siteUrl + currentPath),
    noindex: noindex || currentPageSEO?.noindex || false,
    nofollow: nofollow || currentPageSEO?.nofollow || false,
    schema: schema || currentPageSEO?.schema || null,
    author: globalSEO.author || '',
    language: globalSEO.language || 'en',
    twitterCard: globalSEO.twitterCard || 'summary_large_image'
  };

  console.log('📝 Final SEO values:', finalSEO);

  // Create robots meta content
  const robots = [];
  if (finalSEO.noindex) robots.push('noindex');
  else robots.push('index');
  if (finalSEO.nofollow) robots.push('nofollow');
  else robots.push('follow');

  // Parse schema if it's a string
  let parsedSchema = null;
  if (finalSEO.schema) {
    try {
      parsedSchema = typeof finalSEO.schema === 'string' ? JSON.parse(finalSEO.schema) : finalSEO.schema;
    } catch (e) {
      console.warn('Invalid schema JSON:', e);
    }
  }

  console.log('🚀 SEOHead rendering Helmet with:', { 
    title: finalSEO.title, 
    description: finalSEO.description,
    keywords: finalSEO.keywords,
    author: finalSEO.author,
    canonicalUrl: finalSEO.canonicalUrl,
    metaTags: 'Check DOM for meta tags'
  });

  // Additional debug to verify data
  console.log('🔧 Meta tag verification:', {
    hasTitle: !!finalSEO.title,
    hasDescription: !!finalSEO.description,
    hasKeywords: !!finalSEO.keywords,
    hasAuthor: !!finalSEO.author,
    titleLength: finalSEO.title?.length,
    descriptionLength: finalSEO.description?.length,
    keywordsLength: finalSEO.keywords?.length
  });

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{finalSEO.title}</title>
      <meta name="description" content={finalSEO.description} />
      <meta name="keywords" content={finalSEO.keywords || ''} />
      <meta name="author" content={finalSEO.author || ''} />
      <meta name="robots" content={robots.join(', ')} />
      <html lang={finalSEO.language} />
      
      {/* Debug Meta Tags - Remove in production */}
      <meta name="debug-title" content={finalSEO.title} />
      <meta name="debug-description" content={finalSEO.description} />
      <meta name="debug-keywords" content={finalSEO.keywords} />
      <meta name="debug-author" content={finalSEO.author} />
      
      {/* Canonical URL */}
      {finalSEO.canonicalUrl && <link rel="canonical" href={finalSEO.canonicalUrl} />}
      
      {/* Open Graph Meta Tags */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={finalSEO.ogTitle} />
      <meta property="og:description" content={finalSEO.ogDescription} />
      <meta property="og:image" content={finalSEO.ogImage || ''} />
      <meta property="og:url" content={finalSEO.ogUrl || ''} />
      <meta property="og:site_name" content={globalSEO.siteName || ''} />
      <meta property="og:locale" content={finalSEO.language} />
      
      {/* Twitter Card Meta Tags */}
      <meta name="twitter:card" content={finalSEO.twitterCard} />
      <meta name="twitter:title" content={finalSEO.twitterTitle} />
      <meta name="twitter:description" content={finalSEO.twitterDescription} />
      <meta name="twitter:image" content={finalSEO.twitterImage || ''} />
      
      {/* Viewport and charset */}
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta charSet="utf-8" />
      
      {/* Google Search Console Verification */}
      {globalSEO.googleSearchConsoleId && (
        <meta name="google-site-verification" content={globalSEO.googleSearchConsoleId} />
      )}
      
      {/* Schema.org Structured Data */}
      {parsedSchema && (
        <script type="application/ld+json">
          {JSON.stringify(parsedSchema)}
        </script>
      )}
      
      {/* Organization Schema from Global SEO */}
      {globalSEO.schema?.organization?.name && (
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            "name": globalSEO.schema.organization.name,
            "url": globalSEO.schema.organization.url || globalSEO.canonicalUrl,
            "logo": globalSEO.schema.organization.logo,
            "contactPoint": {
              "@type": "ContactPoint",
              "telephone": globalSEO.schema.organization.phone,
              "contactType": "customer service",
              "email": globalSEO.schema.organization.email
            },
            "address": globalSEO.schema.organization.address ? {
              "@type": "PostalAddress",
              "streetAddress": globalSEO.schema.organization.address
            } : undefined
          })}
        </script>
      )}
      
      {/* Google Analytics */}
      {globalSEO.googleAnalyticsId && (
        <>
          <script async src={`https://www.googletagmanager.com/gtag/js?id=${globalSEO.googleAnalyticsId}`} />
          <script>
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', '${globalSEO.googleAnalyticsId}', {
                page_title: '${finalSEO.title}',
                page_location: '${finalSEO.canonicalUrl}'
              });
            `}
          </script>
        </>
      )}
      
      {/* Facebook Pixel */}
      {globalSEO.facebookPixelId && (
        <>
          <script>
            {`
              !function(f,b,e,v,n,t,s)
              {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
              n.callMethod.apply(n,arguments):n.queue.push(arguments)};
              if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
              n.queue=[];t=b.createElement(e);t.async=!0;
              t.src=v;s=b.getElementsByTagName(e)[0];
              s.parentNode.insertBefore(t,s)}(window, document,'script',
              'https://connect.facebook.net/en_US/fbevents.js');
              fbq('init', '${globalSEO.facebookPixelId}');
              fbq('track', 'PageView');
            `}
          </script>
          <noscript>
            <img 
              height="1" 
              width="1" 
              style={{display: 'none'}}
              src={`https://www.facebook.com/tr?id=${globalSEO.facebookPixelId}&ev=PageView&noscript=1`}
              alt=""
            />
          </noscript>
        </>
      )}
    </Helmet>
  );
};

export default SEOHead;

