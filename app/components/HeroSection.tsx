
'use client';

import { useEffect, useState } from 'react';

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    element?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen relative flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Modern%20minimalist%20workspace%20with%20soft%20gradients%2C%20clean%20desk%20setup%2C%20subtle%20geometric%20patterns%2C%20professional%20atmosphere%2C%20light%20colors%2C%20creative%20studio%20environment%20with%20natural%20lighting%20and%20contemporary%20design%20elements&width=1920&height=1080&seq=hero-bg-001&orientation=landscape')`
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/90 via-white/70 to-transparent dark:from-gray-900/90 dark:via-gray-900/70 dark:to-transparent"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-screen">
          <div className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="space-y-6">
              <div className="space-y-2">
                <p className="text-lg text-blue-600 dark:text-blue-400 font-medium">Hello, I'm</p>
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white leading-tight">
                  Steve
                </h1>
                <h2 className="text-2xl lg:text-3xl text-gray-700 dark:text-gray-300 font-light">
                  A Creative Developer & Designer
                </h2>
              </div>
              
              <p className="text-lg text-gray-600 dark:text-gray-400 max-w-lg leading-relaxed">
                I create beautiful web experiences, mobile applications, and stunning graphic designs 
                that bring ideas to life with creativity and technical excellence.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button 
                  onClick={() => scrollToSection('portfolio')}
                  className="px-8 py-4 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transform hover:scale-105 transition-all duration-300 shadow-lg hover:shadow-xl whitespace-nowrap cursor-pointer"
                >
                  View My Work
                </button>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="px-8 py-4 border-2 border-blue-600 text-blue-600 dark:text-blue-400 dark:border-blue-400 rounded-lg font-medium hover:bg-blue-600 hover:text-white dark:hover:bg-blue-400 dark:hover:text-gray-900 transform hover:scale-105 transition-all duration-300 whitespace-nowrap cursor-pointer"
                >
                  Let's Talk
                </button>
              </div>
            </div>
          </div>
          
          <div className={`transform transition-all duration-1000 delay-300 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="relative">
              <img
                src="https://readdy.ai/api/search-image?query=Professional%20young%20developer%20portrait%2C%20clean%20modern%20style%2C%20confident%20expression%2C%20creative%20workspace%20background%2C%20contemporary%20professional%20headshot%20with%20soft%20lighting%20and%20minimalist%20aesthetic%2C%20friendly%20approachable%20demeanor&width=600&height=600&seq=hero-avatar-001&orientation=squarish"
                alt="Steve - Developer Portrait"
                className="w-full max-w-lg mx-auto rounded-2xl shadow-2xl object-cover object-top"
              />
              <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-blue-600 rounded-full flex items-center justify-center text-white text-2xl animate-bounce">
                <div className="w-6 h-6 flex items-center justify-center">
                  <i className="ri-code-s-slash-line"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <button 
          onClick={() => scrollToSection('about')}
          className="text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-colors cursor-pointer"
        >
          <div className="w-6 h-6 flex items-center justify-center">
            <i className="ri-arrow-down-line text-2xl"></i>
          </div>
        </button>
      </div>
    </section>
  );
}
