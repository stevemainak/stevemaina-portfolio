
'use client';

import { useEffect, useRef, useState } from 'react';

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const skills = [
    {
      icon: 'ri-code-line',
      title: 'Web Development',
      description: 'Creating responsive, modern web applications with cutting-edge technologies and best practices.'
    },
    {
      icon: 'ri-smartphone-line',
      title: 'Mobile Apps',
      description: 'Building cross-platform mobile applications that deliver exceptional user experiences.'
    },
    {
      icon: 'ri-palette-line',
      title: 'Graphic Design',
      description: 'Designing compelling visual identities, interfaces, and marketing materials that captivate audiences.'
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className={`transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              About Me
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto leading-relaxed">
              I'm a passionate developer and designer with a love for creating digital experiences 
              that blend beautiful design with powerful functionality. My journey spans across web 
              development, mobile applications, and graphic design, allowing me to bring a unique 
              perspective to every project.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-16">
            <div>
              <img
                src="https://readdy.ai/api/search-image?query=Creative%20developer%20workspace%20setup%20with%20multiple%20monitors%2C%20design%20tools%2C%20coding%20environment%2C%20modern%20office%20space%20with%20plants%20and%20natural%20lighting%2C%20professional%20creative%20studio%20atmosphere&width=600&height=400&seq=about-workspace-001&orientation=landscape"
                alt="Creative Workspace"
                className="w-full rounded-2xl shadow-xl object-cover object-top"
              />
            </div>
            
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                My Creative Journey
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                With over 5 years of experience in the digital space, I've had the privilege of 
                working with diverse clients and projects. From startups looking to establish their 
                digital presence to established companies seeking to innovate, I bring creativity, 
                technical expertise, and a problem-solving mindset to every challenge.
              </p>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                I believe in the power of good design and clean code. Every project is an opportunity 
                to learn something new and push the boundaries of what's possible in the digital realm.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {skills.map((skill, index) => (
              <div
                key={index}
                className={`bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="w-16 h-16 bg-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto">
                  <div className="w-8 h-8 flex items-center justify-center">
                    <i className={`${skill.icon} text-white text-2xl`}></i>
                  </div>
                </div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white text-center mb-4">
                  {skill.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-center leading-relaxed">
                  {skill.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
