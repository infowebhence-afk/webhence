import React, { useState, useEffect } from "react";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import ShinyText from "../components/animated_components/ShinyText";

// Enhanced ParagraphSection component for styled HTML content
const ParagraphSection = ({ html }) => (
  <section className="w-full my-10">
    <style>{`
      .firebase-content a {
        color: #7c3aed;
        text-decoration: underline;
        font-weight: 500;
        transition: color 0.2s;
      }
      .firebase-content a:hover {
        color: #2563eb;
      }
    `}</style>
    <div className="text-xl md:text-2xl text-gray-800 leading-relaxed bg-white/90 backdrop-blur-lg rounded-3xl border border-gray-200/50 p-10 min-h-[128px] w-full overflow-x-auto text-left">
      <div 
        className="firebase-content max-w-none"
        dangerouslySetInnerHTML={{ __html: html || "No content available." }} 
      />
    </div>
  </section>
);

const features = [
  {
    title: "Short Films",
    desc: "Creative storytelling for brands, events, and individuals.",
    icon: "🎬"
  },
  {
    title: "Documentaries",
    desc: "In-depth, engaging documentaries for causes and stories.",
    icon: "📽️"
  },
  {
    title: "Script & Direction",
    desc: "Professional scripting, direction, and production.",
    icon: "📝"
  },
  {
    title: "Editing & Enhancement",
    desc: "Polished, cinematic results for every project.",
    icon: "✨"
  }
];

const processSteps = [
  {
    step: "Consultation",
    desc: "Discuss your story, goals, and vision."
  },
  {
    step: "Pre-Production",
    desc: "Script, plan, and organize the shoot."
  },
  {
    step: "Production",
    desc: "We film your short film or documentary."
  },
  {
    step: "Post-Production",
    desc: "Editing, sound, and final delivery."
  }
];

const testimonials = [
  {
    name: "Vikram D.",
    text: "Our short film was creative and beautifully produced!",
    company: "BrandStory"
  },
  {
    name: "Anjali P.",
    text: "The documentary captured our cause perfectly.",
    company: "NGO Vision"
  }
];

const ShortFilmDocumentary = () => {
  const navigate = useNavigate();
  const [paragraphs, setParagraphs] = useState([""]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchContent = async () => {
      try {
        const docRef = doc(db, "servicePagesContent", "/short-film-documentary");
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
      } catch (error) {
        setError("Error fetching content.");
      } finally {
        setLoading(false);
      }
    };
    fetchContent();
  }, []);
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex flex-col items-center py-0 px-0">
      {/* Hero Section */}
      <section className="w-full relative flex flex-col items-center justify-center text-center py-32 px-4 overflow-hidden">
        {/* Animated Gradient Background Shapes */}
        <div className="absolute inset-0 pointer-events-none z-0">
          <div className="absolute top-0 left-1/2 transform -translate-x-1/2 blur-2xl opacity-40 w-[600px] h-[300px] bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 rounded-full animate-pulse" />
          <div className="absolute bottom-0 right-0 blur-3xl opacity-30 w-[300px] h-[200px] bg-gradient-to-br from-purple-400 to-blue-400 rounded-full animate-pulse" />
          <div className="absolute top-10 left-10 blur-2xl opacity-20 w-[200px] h-[200px] bg-gradient-to-br from-blue-300 to-purple-300 rounded-full animate-pulse" />
        </div>
  <div className="relative z-10 max-w-6xl w-full mx-auto bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl shadow-2xl p-4 sm:p-8 md:p-12 lg:p-16">
          <ShinyText
            text={<><span className="block">Short Film &</span><span className="block">Documentary</span></>}
            className="text-3xl md:text-6xl font-extrabold mb-6 font-['Plus_Jakarta_Sans'] drop-shadow-xl"
            colorScheme="purple"
            speed={4}
          />
          <p className="text-xl md:text-2xl text-gray-700 mb-8 max-w-2xl mx-auto">
            Creative short films and documentaries for brands, causes, and individuals.
          </p>
          {/* Paragraph sections from Firebase styled like CustomWebApplications.jsx */}
          {!loading && !error && paragraphs[0] && (
            <ParagraphSection html={paragraphs[0]} />
          )}
          {loading && (
            <section className="w-full my-10">
              <div className="text-xl md:text-2xl text-gray-800 leading-relaxed bg-white/90 backdrop-blur-lg rounded-3xl border border-gray-200/50 p-10 min-h-[128px] w-full overflow-x-auto text-left flex items-center justify-center">
                <div className="flex items-center space-x-3">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
                  <span className="text-blue-600 font-medium">Loading content...</span>
                </div>
              </div>
            </section>
          )}
          {error && (
            <section className="w-full my-10">
              <div className="text-xl md:text-2xl text-gray-800 leading-relaxed bg-red-50 rounded-3xl border border-red-200 p-10 min-h-[128px] w-full overflow-x-auto text-left flex items-center justify-center">
                <span className="text-red-600 font-medium">{error}</span>
              </div>
            </section>
          )}
          <button
            onClick={() => navigate("/contact")}
            className="inline-block bg-gradient-to-r from-blue-500 to-purple-500 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:scale-105 transition-transform duration-200"
          >
            Get a Free Quote
          </button>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-6xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 py-16 px-4">
        {features.map((feature) => (
          <div key={feature.title} className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-2xl p-10 flex flex-col items-center gap-4 border border-gray-200/40 hover:shadow-blue-200 transition-shadow duration-200">
            <span className="text-5xl mb-2">{feature.icon}</span>
            <h3 className="text-2xl font-bold text-gray-900 mb-2 font-['Plus_Jakarta_Sans'] text-center">{feature.title}</h3>
            <p className="text-gray-600 text-base text-center">{feature.desc}</p>
          </div>
        ))}
      </section>

      

      {/* Process Section */}
      <section className="w-full py-16 px-4">
        <div className="max-w-5xl mx-auto text-center mb-12">
          <h2 className="text-4xl font-extrabold text-blue-700 mb-4 font-['Plus_Jakarta_Sans']">Our Process</h2>
          <p className="text-lg text-gray-700">From concept to delivery, we make your story stand out.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {processSteps.map((step, idx) => (
            <div key={step.step} className="bg-white/80 backdrop-blur-lg rounded-2xl shadow-lg p-8 flex flex-col items-center border border-gray-200/40">
              <div className="w-12 h-12 flex items-center justify-center rounded-full bg-gradient-to-r from-blue-500 to-purple-500 text-white text-2xl font-bold mb-4">{idx+1}</div>
              <h4 className="text-xl font-bold text-blue-700 mb-2 font-['Plus_Jakarta_Sans']">{step.step}</h4>
              <p className="text-gray-700 text-base text-center">{step.desc}</p>
              <section className="my-8">
                <p className="text-lg text-gray-700 leading-relaxed bg-white rounded-xl shadow p-6">
                  {/* Service page paragraph content goes here. You can edit this from the admin dashboard! */}
                </p>
              </section>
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
      {/* Testimonials Section */}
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
                <p className="text-lg text-gray-700 italic mb-2 mt-8">“{t.text}”</p>
              </div>
              <div className="flex flex-col items-center mt-2 w-full">
                <span className="font-bold text-purple-700 text-lg">{t.name}</span>
                <span className="text-sm text-gray-500">{t.company}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="w-full py-20 px-4 flex flex-col items-center justify-center">
        <div className="max-w-2xl w-full mx-auto bg-white/80 backdrop-blur-xl border border-gray-200/50 rounded-3xl shadow-2xl p-12 text-center">
          <h2 className="text-4xl font-extrabold text-blue-700 mb-4 font-['Plus_Jakarta_Sans']">Ready to tell your story?</h2>
          <p className="text-gray-700 mb-8 text-lg">Let our filmmakers create stunning short films and documentaries for you. Fast, creative, and always professional.</p>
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

export default ShortFilmDocumentary;
