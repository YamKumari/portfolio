import React, { useState, useRef } from 'react';
import emailjs from '@emailjs/browser';
import Section from './Section';
import { FaEnvelope, FaMapMarkerAlt, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');
  const form = useRef();

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('Sending...');

    emailjs
      .sendForm(
        'service_w3qd1op', // I got this from your screenshot!
        'YOUR_TEMPLATE_ID', // Replace with your EmailJS template ID
        form.current,
        'YOUR_PUBLIC_KEY' // Replace with your EmailJS public key
      )
      .then(
        (result) => {
          setStatus('Message sent successfully!');
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setStatus(''), 3000);
        },
        (error) => {
          setStatus('Failed to send message. Please try again.');
          console.error(error.text);
          setTimeout(() => setStatus(''), 3000);
        }
      );
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <Section id="contact" className="bg-transparent border border-gray-800 rounded-3xl my-12 py-16 md:py-24">
      <div className="space-y-12">
        <div className="text-center space-y-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white tracking-tight">Get In Touch</h2>
          <div className="w-16 h-1 bg-blue-500 mx-auto rounded-full"></div>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Have a project in mind or just want to say hi? Feel free to reach out!
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-4xl mx-auto">
          {/* Contact Info */}
          <div className="space-y-8">
            <h3 className="text-2xl font-bold text-white">Contact Information</h3>
            
            <div className="space-y-6">
              <a 
                href="mailto:shresthayamkumari48@gmail.com"
                className="flex items-center gap-4 p-4 bg-[#111] rounded-2xl border border-gray-800 shadow-sm hover:shadow-md transition-shadow group"
              >
                <div className="w-12 h-12 bg-gray-800 text-blue-500 rounded-full flex items-center justify-center group-hover:bg-blue-500 group-hover:text-white transition-colors">
                  <FaEnvelope size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Email</p>
                  <p className="text-white font-medium">shresthayamkumari48@gmail.com</p>
                </div>
              </a>

              <div className="flex items-center gap-4 p-4 bg-[#111] rounded-2xl border border-gray-800 shadow-sm">
                <div className="w-12 h-12 bg-gray-800 text-blue-500 rounded-full flex items-center justify-center">
                  <FaMapMarkerAlt size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-400 uppercase tracking-wider">Location</p>
                  <p className="text-white font-medium">Pokhara, Nepal</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-[#111] p-8 rounded-3xl border border-gray-800 shadow-sm">
            <form ref={form} onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="John Doe"
                />
              </div>
              
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl bg-transparent border border-gray-800 text-white focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-4 bg-blue-600 text-white font-medium rounded-xl hover:bg-blue-700 transition-colors flex items-center justify-center gap-2"
              >
                <FaPaperPlane />
                Send Message
              </button>

              {status && (
                <p className="text-green-500 text-sm font-medium text-center mt-4">
                  {status}
                </p>
              )}
            </form>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Contact;
