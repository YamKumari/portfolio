import React, { useState, useEffect } from 'react';
import { FiMenu, FiX } from 'react-icons/fi';
import { cn } from './Section';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Contact', href: '#contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled ? 'py-4' : 'py-6'
      )}
    >
      <div className="max-w-5xl mx-auto px-6 md:px-12 flex justify-center">
        <nav
          className={cn(
            'flex items-center justify-between w-full px-6 py-3 rounded-full transition-all duration-300',
            scrolled ? 'glass-nav bg-black/80' : 'bg-transparent'
          )}
        >
          {/* Logo */}
          <a href="#home" className="text-xl font-bold text-white tracking-tighter">
            YK
          </a>

          {/* Desktop Links */}
          <ul className="hidden md:flex items-center space-x-1 text-sm font-medium text-gray-300">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="px-4 py-2 rounded-full hover:bg-gray-800 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden text-gray-300 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
          >
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </nav>
      </div>

      {/* Mobile Menu Overlay */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 right-0 px-6 pb-6 pt-2 bg-black/95 backdrop-blur-md shadow-lg border-t border-gray-800">
          <ul className="flex flex-col space-y-2">
            {links.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className="block px-4 py-3 text-base font-medium text-gray-300 hover:bg-[#1a1a1a] rounded-lg"
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};

export default Navbar;
