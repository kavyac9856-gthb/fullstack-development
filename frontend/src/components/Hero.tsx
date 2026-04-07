import React from 'react';
import { Github, Linkedin, Mail, Download } from 'lucide-react';

const Hero = () => {
  const socialLinks = [
    { icon: Github, href: 'https://github.com', label: 'GitHub' },
    { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
  ];

  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-primary-600 to-purple-700 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Hi, I'm <span className="text-yellow-300">Kavya</span>
          </h1>
          <h2 className="text-2xl md:text-3xl font-light mb-8">
            Full Stack Developer
          </h2>
          <p className="text-lg md:text-xl mb-12 max-w-3xl mx-auto text-gray-100">
            Passionate about creating beautiful, functional web applications that solve real-world problems.
            I specialize in React, Node.js, and modern web technologies.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <a
              href="#contact"
              className="btn-primary bg-white text-primary-600 hover:bg-gray-100"
            >
              Get In Touch
            </a>
            <a
              href="#projects"
              className="btn-secondary border-2 border-white text-white hover:bg-white hover:text-primary-600"
            >
              View My Work
            </a>
          </div>

          <div className="flex justify-center gap-6 mb-12">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 bg-white/10 rounded-full hover:bg-white/20 transition-colors"
                aria-label={social.label}
              >
                <social.icon size={24} />
              </a>
            ))}
          </div>

          <div className="animate-bounce mt-16">
            <a
              href="#projects"
              className="inline-flex items-center text-white hover:text-yellow-300 transition-colors"
            >
              <span className="mr-2">Scroll down to see my work</span>
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 14l-7 7m0 0l-7-7m7 7V3"
                />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
