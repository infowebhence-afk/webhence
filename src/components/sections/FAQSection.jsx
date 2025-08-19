import React, { useEffect, useState } from 'react';
import { FaChevronDown, FaQuestionCircle } from 'react-icons/fa';
import { GiSparkles } from 'react-icons/gi';
import { db } from '../../firebase';
import { collection, getDocs, query, orderBy, limit } from 'firebase/firestore';
import { ChevronDown, HelpCircle, Sparkles } from 'lucide-react';

const FAQSection = () => {
  const [faqs, setFaqs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [openIdx, setOpenIdx] = useState(0);

  // Fetch FAQs from Firestore backend
  useEffect(() => {
    const fetchFaqs = async () => {
      setLoading(true);
      try {
  const q = query(collection(db, 'faqs'), orderBy('createdAt', 'desc'), limit(5));
        const snapshot = await getDocs(q);
        const faqList = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFaqs(faqList);
      } catch (error) {
        setFaqs([]);
      } finally {
        setLoading(false);
      }
    };
    fetchFaqs();
  }, []);

    return (
      <section className="relative w-full py-8 sm:py-24 overflow-hidden bg-white min-h-screen">
        <div className="relative max-w-4xl mx-auto px-3 sm:px-6">
        {/* Header */}
  <div className="text-center mb-10 sm:mb-16 px-2">
          <div className="flex items-center justify-center mb-4">
            <div className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-100 to-purple-100 rounded-full">
              <Sparkles className="w-5 h-5 text-black" />
              <span className="text-sm font-medium text-black">FAQ</span>
            </div>
          </div>
          
          <h2 className="text-3xl sm:text-6xl font-black text-black mb-4 leading-tight">
            Frequently Asked
            <br />
            <span className="text-black">
              Questions
            </span>
          </h2>
          
          <p className="text-base sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Get instant answers to common questions about buying, selling, and investing in real estate
          </p>
          
          {/* Decorative element */}
          <div className="flex justify-center mt-6 sm:mt-8">
            <div className="w-16 sm:w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </div>
        </div>

        {/* FAQ Container: single common card with accordion rows */}
        <div className="flex justify-center">
          <div className="w-full max-w-3xl">
            <div className="bg-white/95 backdrop-blur-md rounded-2xl sm:rounded-3xl p-3 sm:p-4 shadow-2xl border border-white/20">
              {loading ? (
                <div className="p-4 sm:p-6 space-y-4">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="animate-pulse">
                      <div className="h-6 bg-gray-200 rounded-lg mb-3 w-3/4"></div>
                      <div className="h-4 bg-gray-100 rounded-lg w-1/2"></div>
                    </div>
                  ))}
                </div>
              ) : faqs.length === 0 ? (
                <div className="text-center py-8 sm:py-16 px-2 sm:px-6">
                  <HelpCircle className="w-16 h-16 text-blue-300 mx-auto mb-4" />
                  <p className="text-xl text-gray-500">No FAQs available yet.</p>
                </div>
              ) : (
                <div className="divide-y divide-white/10">
                  {faqs.map((faq, idx) => (
                    <div
                      key={faq.id}
                      className={`relative transition-all duration-500 ${openIdx === idx ? 'bg-gradient-to-r from-blue-100 to-purple-100' : 'bg-transparent'} rounded-xl sm:rounded-2xl my-3 sm:my-0 shadow-sm sm:shadow-none`}
                      style={{
                        backdropFilter: 'blur(8px)'
                      }}
                    >
                      <button
                        className="w-full text-left px-4 sm:px-6 py-5 sm:py-5 flex items-center justify-between focus:outline-none rounded-xl sm:rounded-2xl"
                        style={{ minHeight: '56px' }}
                        onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
                        aria-expanded={openIdx === idx}
                      >
                        <span className={`text-base sm:text-lg font-semibold transition-colors duration-300 ${openIdx === idx ? 'text-blue-700' : 'text-gray-800'}`}
                          style={{ letterSpacing: '0.01em' }}>
                          {faq.question}
                        </span>
                        <div className={`ml-3 sm:ml-4 flex-shrink-0 transition-transform duration-300 ${openIdx === idx ? 'rotate-180 text-blue-700' : 'text-gray-400'}`}> 
                          <ChevronDown className="w-5 h-5 sm:w-6 sm:h-6" />
                        </div>
                      </button>

                      <div className={`overflow-hidden transition-all duration-500 ease-in-out ${openIdx === idx ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <div className="px-4 sm:px-6 pb-5 sm:pb-6">
                          <div className={`text-gray-700 text-base sm:text-lg leading-relaxed transition-all duration-500 delay-100 ${openIdx === idx ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0'}`}
                            style={{ lineHeight: '1.7' }}>
                            {faq.answer}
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

        {/* Call to Action */}
      
      </div>
    </section>
  );
};

export default FAQSection;