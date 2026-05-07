import React from 'react';
import Section from './Section';

const Hero = () => {
  return (
    <Section id="home" className="min-h-screen flex items-center justify-center pt-24 md:pt-32 relative overflow-hidden">
      {/* Animated Background Orbs */}
      <div 
        className="absolute top-1/4 left-1/4 w-[400px] h-[400px] bg-blue-600/30 rounded-full blur-[120px] mix-blend-screen pointer-events-none"
        style={{ animation: 'pulse-slow 8s infinite alternate' }}
      ></div>
      <div 
        className="absolute bottom-1/4 right-1/4 w-[300px] h-[300px] bg-purple-600/20 rounded-full blur-[100px] mix-blend-screen pointer-events-none"
        style={{ animation: 'pulse-slow 10s infinite alternate-reverse' }}
      ></div>
      
      <div className="w-full grid grid-cols-1 md:grid-cols-2 gap-12 items-center z-10 relative">
        {/* Left: Text Content */}
        <div className="space-y-8 text-center md:text-left order-2 md:order-1">
          <div className="space-y-4">
            <h2 className="text-sm md:text-base font-semibold text-blue-500 tracking-widest uppercase">Hello, I'm</h2>
            <h1 className="text-5xl lg:text-7xl font-extrabold text-white tracking-tight leading-tight">
              Yam Kumari <br className="hidden md:block" /> Shrestha
            </h1>
            <p className="text-xl md:text-2xl font-medium text-gray-300">
              BIT Student & Aspiring Developer
            </p>
          </div>
          
          <p className="text-base md:text-lg text-gray-400 max-w-lg leading-relaxed mx-auto md:mx-0">
            "Currently pursuing BIT and learning modern web & software development. Passionate about building real-world applications and improving through projects."
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center md:justify-start gap-4 pt-4">
            <a
              href="#contact"
              className="w-full sm:w-auto px-8 py-3.5 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-500 transition-colors shadow-[0_0_20px_rgba(37,99,235,0.4)] hover:shadow-[0_0_25px_rgba(37,99,235,0.6)]"
            >
              Contact Me
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-3.5 bg-[#1a1a1a] text-white font-medium rounded-full border border-gray-700 hover:border-gray-500 hover:bg-[#222] transition-colors shadow-sm"
            >
              Download Resume
            </a>
          </div>
        </div>

        {/* Right: Profile Image */}
        <div className="flex justify-center md:justify-end order-1 md:order-2">
          <div className="relative w-64 h-64 md:w-80 md:h-80" style={{ animation: 'float 6s ease-in-out infinite' }}>
            {/* Glowing border effect */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-600 to-purple-600 rounded-full blur-xl opacity-50"></div>
            
            {/* The Image */}
            <div className="relative w-full h-full rounded-full border-4 border-[#111] overflow-hidden shadow-2xl bg-[#1a1a1a]">
              <img 
                src="/profile.jpg" 
                alt="Yam Kumari Shrestha" 
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  e.target.src = "https://placehold.co/400x400/1a1a1a/ffffff?text=Add+profile.jpg+in+public+folder";
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Hero;
