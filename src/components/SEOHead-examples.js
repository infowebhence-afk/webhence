// Example usage of SEOHead component in different pages:

// 1. Home page with default SEO from context
<SEOHead pageId="home" />

// 2. Portfolio page with custom meta data (as we just added)
<SEOHead 
  pageId="portfolio"
  title="Our Portfolio - Creative Web Design & Development Projects | Webhence"
  description="Explore our portfolio of stunning web design and development projects."
  keywords="portfolio, web design, web development, projects"
/>

// 3. Blog detail page with dynamic content
<SEOHead 
  pageId="blog-detail"
  title={`${blog.title} | Webhence Blog`}
  description={blog.excerpt || blog.description}
  keywords={blog.keywords || "blog, article, insights"}
  ogImage={blog.thumbnailUrl}
  canonicalUrl={`https://yoursite.com/blog/${blog.slug}`}
/>

// 4. Service page with specific SEO
<SEOHead 
  pageId="web-design"
  title="Professional Web Design Services | Webhence"
  description="Custom web design services that convert visitors into customers."
  keywords="web design, custom design, professional websites"
  noindex={false}
  nofollow={false}
/>

// 5. Admin page that should not be indexed
<SEOHead 
  title="Admin Dashboard"
  description="Internal admin dashboard"
  noindex={true}
  nofollow={true}
/>
