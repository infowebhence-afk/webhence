import React, { useEffect, useState } from "react";
import { db } from "../../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";

// Enhanced ParagraphSection component with beautiful styling for lists and HTML content
const ParagraphSection = ({ html }) => {
  return (
    <section className="w-full my-10">
  <style jsx>{`
      /* Firebase Content Styling */
      .firebase-content p {
        margin-bottom: 1.5rem;
        line-height: 1.7;
        color: #374151;
      }

      .firebase-content p:last-child {
        margin-bottom: 0;
      }

      /* Unordered Lists */
      .firebase-content ul {
        margin: 1.5rem 0;
        padding-left: 0;
        list-style: none;
      }

      .firebase-content ul li {
        position: relative;
        margin-bottom: 1rem;
        padding-left: 2.5rem;
        line-height: 1.6;
        color: #374151;
        transition: all 0.2s ease;
      }

      /* Beautiful bullet points */
      .firebase-content ul li::before {
        content: "";
        position: absolute;
        left: 0;
        top: 0.6rem;
        width: 0.8rem;
        height: 0.8rem;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        border-radius: 50%;
        box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
      }

      /* Hover effect for list items */
      .firebase-content ul li:hover {
        color: #1f2937;
        transform: translateX(4px);
      }

      .firebase-content ul li:hover::before {
        background: linear-gradient(135deg, #1d4ed8, #7c3aed);
        box-shadow: 0 4px 8px rgba(59, 130, 246, 0.4);
      }

      /* Ordered Lists */
      .firebase-content ol {
        margin: 1.5rem 0;
        padding-left: 0;
        counter-reset: list-counter;
      }

      .firebase-content ol li {
        position: relative;
        margin-bottom: 1rem;
        padding-left: 3rem;
        line-height: 1.6;
        color: #374151;
        counter-increment: list-counter;
        transition: all 0.2s ease;
      }

      /* Beautiful numbered bullets */
      .firebase-content ol li::before {
        content: counter(list-counter);
        position: absolute;
        left: 0;
        top: 0.2rem;
        width: 2rem;
        height: 2rem;
        display: flex;
        align-items: center;
        justify-content: center;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        color: white;
        border-radius: 50%;
        font-weight: 600;
        font-size: 0.9rem;
        box-shadow: 0 2px 4px rgba(59, 130, 246, 0.3);
      }

      .firebase-content ol li:hover {
        color: #1f2937;
        transform: translateX(4px);
      }

      .firebase-content ol li:hover::before {
        background: linear-gradient(135deg, #1d4ed8, #7c3aed);
        box-shadow: 0 4px 8px rgba(59, 130, 246, 0.4);
      }

      /* Nested Lists */
      .firebase-content ul ul,
      .firebase-content ol ol,
      .firebase-content ul ol,
      .firebase-content ol ul {
        margin: 0.5rem 0;
        padding-left: 1.5rem;
      }

      .firebase-content ul ul li::before {
        width: 0.6rem;
        height: 0.6rem;
        background: linear-gradient(135deg, #6366f1, #a855f7);
      }

      .firebase-content ol ol li::before {
        width: 1.5rem;
        height: 1.5rem;
        font-size: 0.8rem;
        background: linear-gradient(135deg, #6366f1, #a855f7);
      }

      /* Headings */
      .firebase-content h1,
      .firebase-content h2,
      .firebase-content h3,
      .firebase-content h4,
      .firebase-content h5,
      .firebase-content h6 {
        margin-top: 2rem;
        margin-bottom: 1rem;
        font-weight: 700;
        color: #1f2937;
        line-height: 1.4;
      }

      .firebase-content h1 {
        font-size: 2.5rem;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .firebase-content h2 {
        font-size: 2rem;
        color: #1e40af;
      }

      .firebase-content h3 {
        font-size: 1.5rem;
        color: #1e40af;
      }

      .firebase-content h4 {
        font-size: 1.25rem;
        color: #3730a3;
      }

      /* Strong/Bold text */
      .firebase-content strong,
      .firebase-content b {
        font-weight: 600;
        color: #1f2937;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      /* Emphasis/Italic text */
      .firebase-content em,
      .firebase-content i {
        font-style: italic;
        color: #4b5563;
      }

      /* Links */
      .firebase-content a {
        color: #3b82f6;
        text-decoration: none;
        border-bottom: 2px solid transparent;
        transition: all 0.2s ease;
      }

      .firebase-content a:hover {
        color: #1d4ed8;
        border-bottom-color: #3b82f6;
      }

      /* Blockquotes */
      .firebase-content blockquote {
        margin: 1.5rem 0;
        padding: 1.5rem 2rem;
        background: linear-gradient(135deg, #eff6ff, #f3e8ff);
        border-left: 4px solid #3b82f6;
        border-radius: 0 1rem 1rem 0;
        font-style: italic;
        color: #374151;
        position: relative;
      }

      .firebase-content blockquote::before {
        content: """;
        position: absolute;
        top: 0.5rem;
        left: 1rem;
        font-size: 3rem;
        color: #3b82f6;
        opacity: 0.3;
      }

      /* Code blocks */
      .firebase-content code {
        background: #f1f5f9;
        padding: 0.25rem 0.5rem;
        border-radius: 0.375rem;
        font-family: 'Monaco', 'Consolas', monospace;
        font-size: 0.9em;
        color: #dc2626;
      }

      .firebase-content pre {
        background: #1e293b;
        color: #e2e8f0;
        padding: 1.5rem;
        border-radius: 1rem;
        overflow-x: auto;
        margin: 1.5rem 0;
      }

      .firebase-content pre code {
        background: transparent;
        padding: 0;
        color: inherit;
      }

      /* Tables */
      .firebase-content table {
        width: 100%;
        border-collapse: collapse;
        margin: 1.5rem 0;
        background: white;
        border-radius: 1rem;
        overflow: hidden;
        box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
      }

      .firebase-content th,
      .firebase-content td {
        padding: 1rem;
        text-align: left;
        border-bottom: 1px solid #e5e7eb;
      }

      .firebase-content th {
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        color: white;
        font-weight: 600;
      }

      .firebase-content tr:hover {
        background: #f9fafb;
      }

      /* Horizontal rules */
      .firebase-content hr {
        margin: 2rem 0;
        border: none;
        height: 2px;
        background: linear-gradient(135deg, #3b82f6, #8b5cf6);
        border-radius: 1px;
      }

      /* Images */
      .firebase-content img {
        max-width: 100%;
        height: auto;
        border-radius: 1rem;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.1);
        margin: 1.5rem 0;
      }

      /* Responsive adjustments */
      @media (max-width: 768px) {
        .firebase-content {
          font-size: 1rem;
        }
        .paragraph-section-mobile {
          padding: 0.75rem !important;
          border-radius: 1.25rem !important;
          font-size: 1rem !important;
          min-height: 64px !important;
        }
        .firebase-content ul li,
        .firebase-content ol li {
          padding-left: 1.25rem;
        }
        .firebase-content ol li::before {
          width: 1.2rem;
          height: 1.2rem;
          font-size: 0.8rem;
        }
        .firebase-content table {
          font-size: 0.95rem;
        }
      }
    `}</style>
  <div className="paragraph-section-mobile text-xl md:text-2xl text-gray-800 leading-relaxed bg-white/90 backdrop-blur-lg rounded-3xl border border-gray-200/50 p-10 min-h-[128px] w-full max-w-7xl mx-auto overflow-x-auto text-left">
        <div 
          className="firebase-content max-w-none"
          dangerouslySetInnerHTML={{ __html: html || "No content available." }}
        />
      </div>
    </section>
  );
};

const features = [
  {
    title: "Tailored Solutions",
    desc: "We build web applications that fit your unique business needs, not one-size-fits-all templates.",
    icon: "🎯"
  },
  {
    title: "Scalable & Secure",
    desc: "Our apps are designed to grow with you and keep your data safe.",
    icon: "🔒"
  },
  {
    title: "Modern UI/UX",
    desc: "Beautiful, intuitive interfaces that delight your users.",
    icon: "✨"
  },
  {
    title: "Fast Delivery",
    desc: "Agile development for rapid launch and iteration.",
    icon: "⚡"
  }
];

const processSteps = [
  {
    step: "Discovery",
    desc: "We understand your goals, users, and requirements to lay a strong foundation."
  },
  {
    step: "Design",
    desc: "Wireframes and prototypes bring your vision to life with stunning UI/UX."
  },
  {
    step: "Development",
    desc: "Our engineers build robust, scalable, and secure web applications."
  },
  {
    step: "Launch & Support",
    desc: "We deploy, monitor, and support your app for ongoing success."
  }
];

const testimonials = [
  {
    name: "Aman S.",
    text: "WebHence delivered a custom app that transformed our business. The process was smooth and the results exceeded expectations!",
    company: "Tech Innovators"
  },
  {
    name: "Priya K.",
    text: "Beautiful design, fast delivery, and great support. Highly recommended!",
    company: "Startup Hub"
  }
];

const CustomWebApplications = () => {
  const navigate = useNavigate();
  const [paragraphs, setParagraphs] = useState([""]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchContent = async () => {
      setLoading(true);
      setError("");
      try {
        const docRef = doc(db, "servicePagesContent", "custom-web-applications");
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
        setParagraphs(contentArr);
      } catch (err) {
        setError("Failed to load content.");
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center py-0 px-0">
      {/* Hero Section - Enhanced Visuals */}
      <section className="w-full relative flex flex-col items-center justify-center text-center py-32 px-4 overflow-hidden">
        {/* Animated Gradient Background Shapes */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 blur-2xl opacity-40 w-[700px] h-[350px] bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-0 blur-3xl opacity-30 w-[400px] h-[250px] bg-gradient-to-br from-purple-400 to-blue-400 rounded-full animate-pulse" />
          <div className="absolute top-10 left-10 blur-2xl opacity-20 w-[250px] h-[250px] bg-gradient-to-br from-blue-300 to-purple-300 rounded-full animate-pulse" />
        </div>
  <div className="relative z-10 max-w-6xl w-full mx-auto bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl shadow-2xl p-4 sm:p-8 md:p-16 lg:p-24 flex flex-col items-center">
          <div className="w-full flex flex-col items-center justify-center">
            <h1 className="text-5xl md:text-7xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-purple-600 to-pink-500 mb-8 font-['Plus_Jakarta_Sans'] drop-shadow-xl w-full">
              <span className="block">Custom Web</span>
              <span className="block">Applications</span>
            </h1>
            <p className="text-2xl md:text-3xl text-gray-700 mb-10 w-full">
              Unlock the full potential of your business with <span className="font-semibold text-blue-600">bespoke web solutions</span> crafted for <span className="font-semibold text-purple-600">performance</span>, <span className="font-semibold text-pink-500">security</span>, and <span className="font-semibold text-blue-600">stunning design</span>.
            </p>
            {/* Enhanced Paragraph section from Firebase */}
            {!loading && !error && paragraphs[0] && (
              <ParagraphSection html={paragraphs[0]} />
            )}
            {loading && (
              <section className="w-full my-10">
                <div className="text-xl md:text-2xl text-gray-800 leading-relaxed bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl border border-gray-200/50 p-10 min-h-[128px] w-full overflow-x-auto text-left flex items-center justify-center">
                  <div className="flex items-center space-x-3">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                    <span className="text-blue-600 font-medium">Loading content...</span>
                  </div>
                </div>
              </section>
            )}
            {error && (
              <section className="w-full my-10">
                <div className="text-xl md:text-2xl text-gray-800 leading-relaxed bg-red-50 rounded-3xl shadow-2xl border border-red-200 p-10 min-h-[128px] w-full overflow-x-auto text-left flex items-center justify-center">
                  <span className="text-red-600 font-medium">{error}</span>
                </div>
              </section>
            )}
            <button
              onClick={() => navigate("/contact")}
              className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-10 py-4 rounded-full shadow-lg hover:scale-105 transition-transform duration-200 text-lg md:text-xl mt-6"
            >
              Get a Free Consultation
            </button>
          </div>
        </div>
      </section>

      {/* Features Section - Glass Cards */}
      <section className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 px-4">
        {features.map((feature) => (
          <div key={feature.title} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10 flex flex-col items-center gap-4 border border-gray-200/40 hover:shadow-blue-200 transition-shadow duration-200">
            <span className="text-5xl mb-2">{feature.icon}</span>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-['Plus_Jakarta_Sans'] text-center">{feature.title}</h3>
            <p className="text-gray-600 text-base text-center">{feature.desc}</p>
          </div>
        ))}
      </section>

      {/* Process Section - Glass Steps */}
      <section className="w-full py-16 px-4">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-extrabold text-blue-700 mb-4 font-['Plus_Jakarta_Sans']">Our Process</h2>
          <p className="text-lg text-gray-700">From idea to launch, we guide you every step of the way.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {processSteps.map((step, idx) => (
            <div key={step.step} className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 flex flex-col items-center border border-gray-200/40">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl font-bold mb-4">{idx+1}</div>
              <h4 className="text-xl font-bold text-blue-700 mb-2 font-['Plus_Jakarta_Sans']">{step.step}</h4>
              <p className="text-gray-700 text-base text-center">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Show second paragraph below Our Process section */}
      {!loading && !error && paragraphs[1] && (
        <div className="max-w-6xl w-full mx-auto px-4">
          <ParagraphSection html={paragraphs[1]} />
        </div>
      )}

      {/* Testimonials Section - Beautiful Cards */}
      <section className="w-full py-16 px-4">
        <div className="max-w-4xl mx-auto text-center mb-10">
          <h2 className="text-3xl font-extrabold text-purple-700 mb-4 font-['Plus_Jakarta_Sans']">What Our Clients Say</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {testimonials.map((t, idx) => (
            <div key={t.name} className="relative bg-white/90 backdrop-blur-lg rounded-3xl shadow-2xl p-10 flex flex-col items-center gap-4 border border-purple-100/40 hover:shadow-purple-200 transition-shadow duration-200 min-h-[320px] justify-between">
              {/* Gradient Circle Avatar */}
              <div className="absolute -top-8 left-1/2 -translate-x-1/2">
                <div className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg border-4 border-white ${idx % 2 === 0 ? 'bg-gradient-to-br from-purple-400 via-blue-400 to-pink-400' : 'bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400'}`}>
                  <span className="text-2xl font-bold text-white">{t.name[0]}</span>
                </div>
              </div>
              <div className="flex-1 flex flex-col justify-center w-full">
                <p className="text-lg text-gray-700 italic mb-2 mt-8">"{t.text}"</p>
              </div>
              <div className="flex flex-col items-center mt-2 w-full">
                <span className="font-bold text-purple-700 text-lg">{t.name}</span>
                <span className="text-sm text-gray-500">{t.company}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Additional paragraphs section (if more than 2 paragraphs exist) */}
      {!loading && !error && paragraphs.length > 2 && (
        <div className="max-w-6xl w-full mx-auto px-4">
          {paragraphs.slice(2).map((paragraph, index) => (
            <ParagraphSection key={index + 2} html={paragraph} />
          ))}
        </div>
      )}

      {/* Call to Action Section - Glass CTA */}
      <section className="w-full py-20 px-4 flex flex-col items-center justify-center">
        <div className="max-w-2xl w-full mx-auto bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl shadow-2xl p-12 text-center">
          <h2 className="text-4xl font-extrabold text-blue-700 mb-4 font-['Plus_Jakarta_Sans']">Ready to build your next big idea?</h2>
          <p className="text-gray-700 mb-8 text-lg">Let our expert team turn your vision into reality. We handle everything from concept to launch and beyond.</p>
          <button
            onClick={() => navigate("/contact")}
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
          >
            Contact Us
          </button>
        </div>
      </section>
    </div>
  );
};

export default CustomWebApplications;