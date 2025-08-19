import React from "react";
import FooterImage from "../../assets/ChatGPT Image Aug 15, 2025, 06_06_13 AM.png";
import logo from "../../assets/footerlogo.webp"

const Footer = () => {
  return (
    <footer className="w-full bg-black text-white pt-8 sm:pt-16 pb-4 sm:pb-8 px-2 sm:px-4 flex flex-col items-center justify-center">
      <div className="w-full max-w-7xl mx-auto flex flex-col md:flex-row items-stretch justify-between gap-8">
        {/* Left: Brand & tagline */}
        <div className="flex flex-col items-center md:items-start w-full md:w-1/3 mb-6 md:mb-0">
          <img
            src={logo}
            alt="WebHence Logo"
            className="h-12 sm:h-18 w-auto object-contain mb-2 sm:mb-4 "
          />
          <span className="text-gray-400 text-xs sm:text-base text-center md:text-left">“Your All In One Digital Marketing Partner”</span>
          <div className="flex flex-wrap justify-center md:justify-start gap-3 sm:gap-5 mt-4 sm:mt-6 mb-2 sm:mb-4">
            {/* Social icons with real links */}
            <a href="https://instagram.com/webhence" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400"><i className="fab fa-instagram text-2xl sm:text-3xl"></i></a>
            <a href="https://facebook.com/webhence" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400"><i className="fab fa-facebook text-2xl sm:text-3xl"></i></a>
            <a href="https://twitter.com/webhence" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400"><i className="fab fa-x-twitter text-2xl sm:text-3xl"></i></a>
            <a href="https://youtube.com/@webhence" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400"><i className="fab fa-youtube text-2xl sm:text-3xl"></i></a>
            <a href="https://linkedin.com/company/webhence" target="_blank" rel="noopener noreferrer" className="text-white hover:text-blue-400"><i className="fab fa-linkedin text-2xl sm:text-3xl"></i></a>
          </div>
          <div className="flex flex-wrap gap-2 sm:gap-4 text-xs sm:text-sm mt-2 justify-center md:justify-start">
            <a href="#" className="text-gray-400 hover:text-white">Terms & Conditions</a>
            <a href="#" className="text-gray-400 hover:text-white">Privacy Policy</a>
          </div>
        </div>

        {/* Center: Large logo */}
        <div className="flex flex-col items-center w-full md:w-1/3 mb-6 md:mb-0">
          <img
            src={FooterImage}
            alt="Footer Logo"
            className="h-40 sm:h-48 w-auto object-contain mb-2 sm:mb-4"
          />
        </div>

        {/* Right: Contact info */}
        <div className="flex flex-col items-center md:items-end w-full md:w-1/3 text-center md:text-right">
          <span className="text-base sm:text-xl font-semibold mb-2 sm:mb-4">Contact Us</span>
          <span className="flex items-center justify-center md:justify-end text-gray-400 mb-1 sm:mb-2 text-xs sm:text-base"><i className="fas fa-envelope mr-2" /> info@webhence.com</span>
          <span className="flex items-center justify-center md:justify-end text-gray-400 mb-1 sm:mb-2 text-xs sm:text-base"><i className="fas fa-phone mr-2" /> +91 90574 08915</span>
          <span className="flex items-center justify-center md:justify-end text-gray-400 text-xs sm:text-base"><i className="fas fa-map-marker-alt mr-2" /> Jaipur, Rajasthan 302003</span>
        </div>
      </div>
      {/* Bottom: Copyright */}
      <div className="w-full text-center text-gray-400 text-xs sm:text-sm mt-6 sm:mt-8">
        Built by Humans (and Coffee) @ WebHence
      </div>
    </footer>
  );
};

export default Footer;

