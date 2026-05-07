import React from 'react';
import Section from './Section';
import { FaBriefcase, FaGraduationCap, FaCertificate } from 'react-icons/fa';

const Experience = () => {
  return (
    <Section id="experience">
      <div className="space-y-16">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Experience & Education</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Experience Column */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white flex items-center gap-3">
              <FaBriefcase className="text-blue-500" />
              Work Experience
            </h3>
            
            <div className="relative pl-8 border-l-2 border-blue-100 space-y-8">
              <div className="relative">
                <div className="absolute -left-[41px] top-1 w-5 h-5 bg-blue-500 rounded-full border-4 border-[#111] shadow-sm"></div>
                <h4 className="text-xl font-bold text-white">Computer Assistant</h4>
                <p className="text-blue-600 font-medium mb-3">Sea Gate Computer Suppliers</p>
                <ul className="list-disc list-inside text-gray-300 space-y-1 text-sm md:text-base">
                  <li>Assisted students with basic/diploma-level computer operations</li>
                  <li>Guided learners in practical applications and office tools</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Education & Certifications Column */}
          <div className="space-y-12">
            <div className="space-y-8">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <FaGraduationCap className="text-blue-500" />
                Education
              </h3>
              
              <div className="relative pl-8 border-l-2 border-blue-100">
                <div className="absolute -left-[41px] top-1 w-5 h-5 bg-blue-500 rounded-full border-4 border-[#111] shadow-sm"></div>
                <h4 className="text-xl font-bold text-white">Bachelor in Information Technology (BIT)</h4>
                <p className="text-blue-600 font-medium mb-1">Informatics College Pokhara</p>
                <span className="text-sm font-semibold text-gray-500 bg-gray-800 px-3 py-1 rounded-full inline-block mt-2">
                  Currently pursuing
                </span>
              </div>
            </div>

            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-white flex items-center gap-3">
                <FaCertificate className="text-blue-500" />
                Certifications
              </h3>
              
              <div className="bg-[#111] p-5 rounded-xl border border-gray-800 shadow-sm flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                  <FaCertificate className="text-blue-500 text-lg" />
                </div>
                <div>
                  <h4 className="text-lg font-bold text-white">Professional Diploma in Computer Application</h4>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Experience;
