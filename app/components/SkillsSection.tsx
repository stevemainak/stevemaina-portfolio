
'use client';

import { useEffect, useRef, useState } from 'react';

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [animatedBars, setAnimatedBars] = useState<boolean[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  const skills = [
    { name: 'HTML & CSS', level: 95, icon: 'ri-html5-line', color: 'bg-orange-500' },
    { name: 'JavaScript', level: 90, icon: 'ri-javascript-line', color: 'bg-yellow-500' },
    { name: 'React', level: 88, icon: 'ri-reactjs-line', color: 'bg-blue-500' },
    { name: 'Flutter', level: 85, icon: 'ri-flutter-line', color: 'bg-cyan-500' },
    { name: 'Dart', level: 83, icon: 'ri-code-line', color: 'bg-indigo-500' },
    { name: 'Firebase', level: 80, icon: 'ri-fire-line', color: 'bg-red-500' },
    { name: 'Figma', level: 92, icon: 'ri-layout-line', color: 'bg-purple-500' },
    { name: 'Adobe Suite', level: 88, icon: 'ri-palette-line', color: 'bg-pink-500' }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          setTimeout(() => {
            const intervals = skills.map((_, index) => {
              return setTimeout(() => {
                setAnimatedBars(prev => {
                  const newBars = [...prev];
                  newBars[index] = true;
                  return newBars;
                });
              }, index * 200);
            });
            return () => intervals.forEach(clearTimeout);
          }, 500);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const tools = [
    { name: 'HTML5', icon: 'ri-html5-line', color: 'text-orange-500' },
    { name: 'CSS3', icon: 'ri-css3-line', color: 'text-blue-500' },
    { name: 'JavaScript', icon: 'ri-javascript-line', color: 'text-yellow-500' },
    { name: 'React', icon: 'ri-reactjs-line', color: 'text-cyan-500' },
    { name: 'Flutter', icon: 'ri-flutter-line', color: 'text-blue-600' },
    { name: 'Firebase', icon: 'ri-fire-line', color: 'text-red-500' },
    { name: 'Figma', icon: 'ri-layout-line', color: 'text-purple-500' },
    { name: 'Adobe', icon: 'ri-palette-line', color: 'text-pink-500' }
  ];

  return (
    <section ref={sectionRef} id="skills" className="py-20 bg-gray-50 dark:bg-gray-800">
      <div className="container mx-auto px-6">
        <div className={`transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Skills & Expertise
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              I work with cutting-edge technologies and tools to deliver exceptional results.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Technical Proficiency
              </h3>
              <div className="space-y-6">
                {skills.map((skill, index) => (
                  <div key={index} className="group">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-3">
                        <div className={`w-8 h-8 rounded-lg ${skill.color} flex items-center justify-center text-white`}>
                          <div className="w-4 h-4 flex items-center justify-center">
                            <i className={skill.icon}></i>
                          </div>
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">
                          {skill.name}
                        </span>
                      </div>
                      <span className="text-sm font-medium text-gray-600 dark:text-gray-400">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                      <div
                        className={`h-3 rounded-full ${skill.color} transition-all duration-1000 ease-out`}
                        style={{
                          width: animatedBars[index] ? `${skill.level}%` : '0%'
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                Tools & Technologies
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
                {tools.map((tool, index) => (
                  <div
                    key={index}
                    className={`bg-white dark:bg-gray-900 p-6 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-300 text-center group ${
                      isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                    }`}
                    style={{ transitionDelay: `${index * 100}ms` }}
                  >
                    <div className={`w-12 h-12 mx-auto mb-3 flex items-center justify-center ${tool.color} text-2xl group-hover:scale-110 transition-transform duration-300`}>
                      <i className={tool.icon}></i>
                    </div>
                    <h4 className="font-medium text-gray-900 dark:text-white text-sm">
                      {tool.name}
                    </h4>
                  </div>
                ))}
              </div>

              <div className="mt-12 bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg">
                <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  What I Bring to Your Project
                </h4>
                <ul className="space-y-3">
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600 dark:text-gray-400">Clean, maintainable code</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600 dark:text-gray-400">Responsive design principles</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600 dark:text-gray-400">Performance optimization</span>
                  </li>
                  <li className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                    <span className="text-gray-600 dark:text-gray-400">User-centered approach</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
