import React from 'react';
import { FaGithub } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="py-8 border-t border-gray-800 bg-[#111]">
      <div className="max-w-5xl mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-gray-500 text-sm font-medium">
          © {new Date().getFullYear()} Yam Kumari Shrestha. All rights reserved.
        </p>
        
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/YamKumari"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-white transition-colors flex items-center gap-2 text-sm font-medium"
          >
            <FaGithub size={20} />
            GitHub - YamKumari
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
