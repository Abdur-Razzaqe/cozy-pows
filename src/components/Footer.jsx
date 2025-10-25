import Aos from "aos";
import React, { useEffect } from "react";
import {
  FaEnvelope,
  FaFacebookF,
  FaInstagram,
  FaPhone,
  FaTwitter,
} from "react-icons/fa";

const Footer = () => {
  useEffect(() => {
    Aos.init({ duration: 800 });
  }, []);

  return (
    <footer className=" bg-gradient-to-b from-blue-50 to-white text-gray-700 border-t">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-10 px-2 py-3 md:px-4 md:py-6 ">
        <div data-aos="fade-right">
          <h3 className="text-2xl text-center md:text-left font-bold text-blue-800 mb-4">
            Contact Us
          </h3>
          <p className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <FaEnvelope className="text-blue-600" />
            Email: info@cozypaws.com
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mt-2">
            <FaPhone className="text-blue-600" /> Phone: +8800 123 4567 890
          </p>
          <p className="flex items-center justify-center md:justify-start gap-2 mt-2">
            Address: 123 Cozy Street, Pet City, Bangladesh.
          </p>
        </div>

        <div className="text-center" data-aos="fade-up">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">Follow Us</h3>
          <div className="flex justify-center gap-5 text-xl">
            <a
              href="https://facebook.com"
              target="blank"
              className="hover:scale-110 transition-transform text-blue-600 "
            >
              <FaFacebookF />
            </a>
            <a
              href="https://instagram.com"
              target="blank"
              className=" text-pink-500 hover:scale-110 transition-transform"
            >
              <FaInstagram />
            </a>
            <a
              href="https://twitter.com"
              target="blank"
              className="text-blue-400 hover:scale-110 transition-transform"
            >
              <FaTwitter />
            </a>
          </div>
          <p className="mt-3 text-sm text-gray-600">
            Stay connected with our cozy community !
          </p>
        </div>
        <div className="text-center md:text-right" data-aos="fade-left">
          <h3 className="text-2xl font-bold text-blue-800 mb-4">Legal</h3>
          <ul>
            <li>
              <a
                href="/privacy-policy"
                className="hover:text-blue-700 transition-colors"
              >
                Privacy Policy
              </a>
            </li>
            <li>
              <a
                href="/terms-of-service"
                className="hover:text-blue-700 transition-colors"
              >
                Terms of Service
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div
        className="border-t border-gray-200 py-2 text-center text-sm text-gray-500 bg-white/40 backdrop-blur-sm"
        data-aos="fade-up"
      >
        {" "}
        © {new Date().getFullYear()}{" "}
        <span className="font-semibold text-blue-700">CozyPaws</span> All rights
        reserved.
      </div>
    </footer>
  );
};

export default Footer;
