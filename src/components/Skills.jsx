import React from 'react';
import Section from './Section';
import { 
  FaJava, FaPython, FaJs, FaHtml5, FaCss3Alt, FaDatabase, FaGitAlt, FaGithub,
  FaFileWord, FaFileExcel, FaFilePowerpoint, FaPaintBrush, FaPen
} from 'react-icons/fa';
import { SiIntellijidea } from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Java', icon: <FaJava className="text-[#5382a1]" /> },
        { name: 'Python', icon: <FaPython className="text-[#3776AB]" /> },
        { name: 'JavaScript', icon: <FaJs className="text-[#F7DF1E]" /> },
      ],
    },
    {
      title: 'Frontend',
      skills: [
        { name: 'HTML', icon: <FaHtml5 className="text-[#E34F26]" /> },
        { name: 'CSS', icon: <FaCss3Alt className="text-[#1572B6]" /> },
      ],
    },
    {
      title: 'Database',
      skills: [
        { name: 'MySQL', icon: <FaDatabase className="text-[#4479A1]" /> },
      ],
    },
    {
      title: 'Tools',
      skills: [
        { name: 'Git', icon: <FaGitAlt className="text-[#F05032]" /> },
        { name: 'GitHub', icon: <FaGithub className="text-white" /> },
        { name: 'IntelliJ IDEA', icon: <SiIntellijidea className="text-[#000000]" /> },
        { name: 'Photoshop', icon: <FaPaintBrush className="text-[#31A8FF]" /> },
        { name: 'Balsamiq', icon: <FaPen className="text-[#CC0000]" /> },
        { name: 'Word', icon: <FaFileWord className="text-[#2B579A]" /> },
        { name: 'Excel', icon: <FaFileExcel className="text-[#217346]" /> },
        { name: 'PowerPoint', icon: <FaFilePowerpoint className="text-[#B7472A]" /> },
        { name: 'CorelDRAW', icon: null },
        { name: 'Tally', icon: null },
      ],
    },
  ];

  return (
    <Section id="skills">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Skills & Tools</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {skillCategories.map((category) => (
            <div key={category.title} className="bg-[#111] p-6 rounded-2xl border border-gray-800 shadow-sm">
              <h3 className="text-xl font-semibold text-white mb-6">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="flex items-center gap-2 px-4 py-2 bg-[#1a1a1a] border border-gray-800 rounded-full text-sm font-medium text-gray-300 hover:bg-[#111] hover:shadow-md transition-all cursor-default"
                  >
                    {skill.icon && <span className="text-lg">{skill.icon}</span>}
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Skills;
