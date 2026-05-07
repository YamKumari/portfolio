import React from 'react';
import Section from './Section';

const About = () => {
  return (
    <Section id="about" className="bg-transparent border border-gray-800 rounded-3xl my-12 py-16 md:py-24">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">About Me</h2>
        <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
        <p className="text-lg text-gray-300 leading-relaxed max-w-3xl mx-auto text-justify md:text-center">
          "I am an IT student with foundational knowledge in programming, web development, database management, and software concepts. I enjoy learning new technologies and building practical projects to improve my technical and problem-solving skills."
        </p>
      </div>
    </Section>
  );
};

export default About;
