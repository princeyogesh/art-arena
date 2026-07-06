import React from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaWhatsapp } from "react-icons/fa";

const FootBar = () => {
  return (
    <footer className="bg-gray-900 text-white px-6 py-8 fixed bottom-0 w-full shadow-lg">
      
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between items-center gap-4">
        
        {/* Brand */}
        <div className="text-lg font-semibold tracking-wide">
          Mandke Art Arena
        </div>

        {/* Social Icons */}
        <div className="flex gap-4">
          <a
            href="https://www.facebook.com/mandkeartarena"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-gray-800 rounded-full hover:bg-blue-600 transition"
          >
            <FaFacebookF />
          </a>

          <a
            href="https://www.instagram.com/mandkeartarena"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-gray-800 rounded-full hover:bg-pink-500 transition"
          >
            <FaInstagram />
          </a>

          <a
            href="https://www.twitter.com/mandkeartarena"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-gray-800 rounded-full hover:bg-sky-500 transition"
          >
            <FaTwitter />
          </a>

          <a
            href="https://wa.me/911234567890"
            target="_blank"
            rel="noreferrer"
            className="p-2 bg-gray-800 rounded-full hover:bg-green-500 transition"
          >
            <FaWhatsapp />
          </a>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="mt-6 border-t border-gray-700 pt-4 flex flex-col md:flex-row justify-between text-sm text-gray-300 gap-2">
        <p>© {new Date().getFullYear()} Mandke Art Arena. All rights reserved.</p>
        <p>Contact: mandke802@gmail.com</p>
      </div>
    </footer>
  );
};

export default FootBar;