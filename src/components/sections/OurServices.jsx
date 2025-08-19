import { useEffect, useState } from 'react';
import React from 'react';
import { motion } from 'framer-motion';
import StartBusinessModal from '../models/StartBusinessModel';
import websiteUiImg from '../../assets/website&ui.webp';
import seoImg from '../../assets/seo.webp';
import performanceMarketingImg from '../../assets/performence marketing.webp';
import videoImg from '../../assets/video.avif';
import graphicImg from '../../assets/graphic.avif';
import softwareImg from '../../assets/react.svg';
import editingImg from '../../assets/editing.avif';

const serviceCards = [
  {
    image: websiteUiImg,
    title: 'Web Development and UI/UX Design',
    description: 'Custom websites and web applications built with cutting-edge technologies for optimal performance and user experience.',
    features: ['Responsive Design', 'SEO Optimization', 'Custom CMS', 'E-commerce Solutions']
  },

  {
    image: seoImg,
    title: 'Search Engine Optimization',
    description: 'Optimize your website to rank higher in search engine results and attract more organic traffic.',
    features: ['Keyword Research', 'On-Page SEO', 'Link Building', 'Analytics']
  },
  {
    image: performanceMarketingImg,
    title: 'Performance Marketing',
    description: 'Strategic marketing solutions that help you reach your target audience and achieve business goals.',
    features: ['SEO & SEM', 'Social Media', 'Content Strategy', 'Analytics']
  },
  {
    image: videoImg,
    title: 'Video Editing',
    description: 'Professional video editing services that transform raw footage into compelling visual stories.',
    features: ['Motion Graphics', 'Color Grading', 'Visual Effects', 'Sound Design']
  },
  {
    image: graphicImg,
    title: 'Graphic Design',
    description: 'Creative design solutions that bring your brand to life through stunning visuals and artwork.',
    features: ['Brand Identity', 'Print Design', 'Social Media Graphics', 'Illustration']
  },
  {
    image: softwareImg,
    title: 'Software Development',
    description: 'Custom software solutions tailored to your business needs, ensuring scalability and efficiency.',
    features: ['Web Applications', 'Mobile Apps', 'API Development', 'Cloud Solutions']
  },
  {
    image: editingImg,
    title: 'Videography & Photography',
    description: 'Capturing stunning visuals and creating compelling stories through professional videography and photography services.',
    features: ['Event Coverage', 'Promotional Videos', 'Product Photography', 'Editing & Post-Production']
  }

];

const OurServices = () => {
  const [isMobile, setIsMobile] = useState(false);
  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const cardVariants = {
    hidden: { 
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1]
      }
    }
  };

  return (
  <section className="relative py-10 sm:py-32 px-2 sm:px-4 bg-white overflow-hidden" id="services">
  {/* Removed dark background overlays for pure white bg */}
      <div className="relative max-w-7xl mx-auto">
        {/* Section Header */}
  <div className="text-center mb-10 sm:mb-24 px-2">
          {isMobile ? (
            <h2 className="text-2xl sm:text-6xl font-bold mb-4 sm:mb-8 text-black font-outfit">
              Our Services
            </h2>
          ) : (
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="text-6xl font-bold mb-8 text-black font-outfit"
            >
              Our Services
            </motion.h2>
          )}
          {isMobile ? (
            <p className="text-base sm:text-xl text-gray-700 max-w-2xl mx-auto font-jakarta">
              We offer comprehensive digital solutions to help your business thrive in the modern world.
            </p>
          ) : (
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-xl text-gray-700 max-w-2xl mx-auto font-jakarta"
            >
              We offer comprehensive digital solutions to help your business thrive in the modern world.
            </motion.p>
          )}
        </div>

        {/* Services Grid */}
        <div className="flex flex-col gap-12">
          {serviceCards.map((service, idx) => (
            <div
              key={service.title}
              className={`flex flex-col sm:flex-row items-center justify-between rounded-3xl shadow-xl p-8 sm:p-12 border-2 ${idx % 2 === 0 ? 'bg-gradient-to-br from-blue-50 to-white border-blue-200' : 'bg-gradient-to-br from-pink-50 to-white border-pink-200'} transition-all duration-500`}
              style={{ minHeight: '320px' }}
            >
              <div className="flex-1 flex flex-col items-start justify-center text-left mr-0 sm:mr-8 mb-6 sm:mb-0">
                <h3 className={`text-2xl sm:text-4xl font-extrabold mb-6 font-cabinet bg-clip-text text-transparent ${idx % 2 === 0 ? 'bg-gradient-to-r from-blue-600 to-black' : 'bg-gradient-to-r from-pink-500 to-black'}`}
                  style={{lineHeight: '1.1'}}>
                  {service.title}
                </h3>
              </div>
              <div className="flex-1 flex items-center justify-center">
                <img src={service.image} alt={service.title + ' icon'} className="w-64 h-40 sm:w-80 sm:h-56 object-contain rounded-2xl border-4 border-white shadow-lg" />
              </div>
              <div className="flex-1 flex flex-col items-start justify-center text-left ml-0 sm:ml-8 mt-6 sm:mt-0">
                <p className="text-base sm:text-lg text-gray-700 mb-4 font-jakarta">
                  {service.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurServices;
