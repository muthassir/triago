// components/Footer.jsx

import { Link } from "react-router-dom";
import {
  FaLeaf,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaFacebookF,
  FaLinkedinIn,
  FaInstagram,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-base-200 text-base-content relative overflow-hidden px-6 py-12">

      {/* Animated background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute top-10 left-10 animate-bounce text-3xl">🥕</div>
        <div className="absolute bottom-10 right-10 animate-pulse text-3xl">🥬</div>
      </div>

      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10 relative z-10">

        {/* Company */}
        <div className="text-center md:text-left space-y-3">
          <FaLeaf className="text-4xl text-green-600 mx-auto md:mx-0 animate-pulse" />
          <p className="font-bold text-lg">Triago Trading</p>
          <p className="text-sm text-gray-600">
            Premium vegetable import & export
          </p>
        </div>

        {/* Quick Links */}
        <div className="text-center md:text-left">
          <span className="footer-title block mb-3">Quick Links</span>

          <div className="flex flex-col gap-2">
            <Link
              to="/importers"
              className="hover:text-green-600 transition hover:translate-x-1"
            >
              For Importers
            </Link>

            <Link
              to="/exporters"
              className="hover:text-green-600 transition hover:translate-x-1"
            >
              For Exporters
            </Link>

            <Link
              to="/contact"
              className="hover:text-green-600 transition hover:translate-x-1"
            >
              Contact
            </Link>
          </div>
        </div>

        {/* Contact */}
        <div className="text-center md:text-left space-y-3">
          <span className="footer-title block">Contact</span>

          <div className="flex items-center gap-2 justify-center md:justify-start">
            <FaPhoneAlt className="text-green-600" />
            +91 63693 79917
          </div>

          <div className="flex items-center gap-2 justify-center md:justify-start">
            <FaEnvelope className="text-green-600" />
            triago@gmail.com
          </div>

          <div className="flex items-center gap-2 justify-center md:justify-start">
            <FaMapMarkerAlt className="text-green-600" />
            Coimbatore, India
          </div>
        </div>

      </div>

      {/* Bottom section */}
      <div className="border-t border-base-300 mt-10 pt-6 relative z-10">

        {/* Social Icons */}
        <div className="flex flex-wrap justify-center gap-4 mb-4">
          {[ FaFacebookF, FaLinkedinIn, FaInstagram].map(
            (Icon, index) => (
              <a
                key={index}
                className="btn btn-ghost btn-circle hover:scale-110 transition"
              >
                <Icon className="text-lg" />
              </a>
            )
          )}
        </div>

        <p className="text-center text-sm text-gray-500">
          © 2026 Triago Trading BV. All rights reserved.
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;