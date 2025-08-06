
'use client';

import { useEffect, useRef, useState } from 'react';

export default function PortfolioSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  const projects = [
    {
      id: 1,
      category: 'web',
      title: 'E-Commerce Platform',
      description: 'Modern shopping platform with advanced features and seamless user experience.',
      fullDescription: 'A comprehensive e-commerce solution built with React and Node.js. Features include advanced product filtering, secure payment processing, real-time inventory management, and a responsive admin dashboard. The platform supports multiple payment gateways and provides detailed analytics for business insights.',
      image: 'https://readdy.ai/api/search-image?query=Modern%20e-commerce%20website%20interface%20design%2C%20clean%20shopping%20platform%20layout%2C%20product%20showcase%2C%20professional%20web%20design%20with%20shopping%20cart%20and%20user%20interface%20elements&width=400&height=300&seq=portfolio-web-001&orientation=landscape',
      detailImage: 'https://readdy.ai/api/search-image?query=Detailed%20e-commerce%20website%20mockup%20showing%20multiple%20pages%2C%20shopping%20cart%20interface%2C%20product%20details%2C%20checkout%20process%2C%20professional%20web%20design%20showcase&width=800&height=500&seq=portfolio-detail-001&orientation=landscape',
      tags: ['React', 'Node.js', 'MongoDB'],
      features: ['Responsive Design', 'Payment Integration', 'Admin Dashboard', 'Real-time Updates'],
      client: 'TechShop Inc.',
      duration: '3 months',
      year: '2023'
    },
    {
      id: 2,
      category: 'mobile',
      title: 'Fitness Tracker App',
      description: 'Cross-platform mobile app for tracking workouts and health metrics.',
      fullDescription: 'A comprehensive fitness tracking application developed with Flutter. The app includes workout planning, progress tracking, social features, and integration with popular fitness devices. Users can set goals, track their progress, and share achievements with friends.',
      image: 'https://readdy.ai/api/search-image?query=Mobile%20fitness%20app%20interface%20mockup%2C%20health%20tracking%20application%20design%2C%20workout%20tracker%20screens%2C%20modern%20mobile%20app%20UI%20with%20charts%20and%20progress%20indicators&width=400&height=300&seq=portfolio-mobile-001&orientation=landscape',
      detailImage: 'https://readdy.ai/api/search-image?query=Comprehensive%20fitness%20app%20screens%20showcase%2C%20workout%20tracking%20interface%2C%20health%20metrics%20dashboard%2C%20mobile%20app%20design%20with%20charts%20and%20progress%20bars&width=800&height=500&seq=portfolio-detail-002&orientation=landscape',
      tags: ['Flutter', 'Firebase', 'Dart'],
      features: ['Workout Tracking', 'Social Features', 'Device Integration', 'Progress Analytics'],
      client: 'FitLife Solutions',
      duration: '4 months',
      year: '2023'
    },
    {
      id: 3,
      category: 'design',
      title: 'Brand Identity Design',
      description: 'Complete brand identity package including logo, colors, and marketing materials.',
      fullDescription: 'A comprehensive brand identity project that included logo design, color palette development, typography selection, and creation of marketing materials. The project resulted in a cohesive visual identity that perfectly represents the client\'s values and mission.',
      image: 'https://readdy.ai/api/search-image?query=Brand%20identity%20design%20showcase%2C%20logo%20design%20presentation%2C%20corporate%20branding%20materials%2C%20professional%20graphic%20design%20portfolio%20with%20business%20cards%20and%20letterheads&width=400&height=300&seq=portfolio-design-001&orientation=landscape',
      detailImage: 'https://readdy.ai/api/search-image?query=Complete%20brand%20identity%20package%20display%2C%20logo%20variations%2C%20business%20cards%2C%20letterheads%2C%20color%20palette%2C%20typography%20showcase%2C%20professional%20branding%20materials&width=800&height=500&seq=portfolio-detail-003&orientation=landscape',
      tags: ['Adobe Illustrator', 'Figma', 'Branding'],
      features: ['Logo Design', 'Color Palette', 'Typography', 'Marketing Materials'],
      client: 'InnovateCorp',
      duration: '2 months',
      year: '2023'
    },
    {
      id: 4,
      category: 'web',
      title: 'Real Estate Website',
      description: 'Property listing platform with advanced search and virtual tours.',
      fullDescription: 'A sophisticated real estate platform featuring advanced property search, virtual tour integration, agent profiles, and lead management system. The website includes map integration, property comparison tools, and a comprehensive admin panel for managing listings.',
      image: 'https://readdy.ai/api/search-image?query=Real%20estate%20website%20design%2C%20property%20listing%20platform%20interface%2C%20modern%20real%20estate%20web%20application%20with%20property%20cards%20and%20search%20features&width=400&height=300&seq=portfolio-web-002&orientation=landscape',
      detailImage: 'https://readdy.ai/api/search-image?query=Real%20estate%20website%20complete%20interface%2C%20property%20search%20results%2C%20map%20integration%2C%20virtual%20tour%20features%2C%20professional%20real%20estate%20platform%20design&width=800&height=500&seq=portfolio-detail-004&orientation=landscape',
      tags: ['Next.js', 'TypeScript', 'Prisma'],
      features: ['Advanced Search', 'Virtual Tours', 'Map Integration', 'Lead Management'],
      client: 'PropertyHub LLC',
      duration: '5 months',
      year: '2022'
    },
    {
      id: 5,
      category: 'mobile',
      title: 'Food Delivery App',
      description: 'Restaurant ordering app with real-time tracking and payment integration.',
      fullDescription: 'A full-featured food delivery application with restaurant browsing, menu management, order tracking, and integrated payment processing. The app includes features for both customers and restaurant partners, with real-time order updates and GPS tracking.',
      image: 'https://readdy.ai/api/search-image?query=Food%20delivery%20mobile%20app%20interface%2C%20restaurant%20ordering%20application%20design%2C%20food%20app%20screens%20with%20menu%20and%20ordering%20system&width=400&height=300&seq=portfolio-mobile-002&orientation=landscape',
      detailImage: 'https://readdy.ai/api/search-image?query=Food%20delivery%20app%20complete%20interface%2C%20restaurant%20menus%2C%20order%20tracking%2C%20payment%20screens%2C%20delivery%20app%20design%20with%20GPS%20and%20notifications&width=800&height=500&seq=portfolio-detail-005&orientation=landscape',
      tags: ['React Native', 'Redux', 'Stripe'],
      features: ['Real-time Tracking', 'Payment Integration', 'Restaurant Management', 'GPS Navigation'],
      client: 'QuickEats',
      duration: '4 months',
      year: '2022'
    },
    {
      id: 6,
      category: 'design',
      title: 'Digital Marketing Campaign',
      description: 'Social media graphics and promotional materials for tech startup.',
      fullDescription: 'A comprehensive digital marketing campaign including social media graphics, web banners, email templates, and promotional materials. The campaign resulted in a 300% increase in engagement and helped establish a strong visual presence across all digital platforms.',
      image: 'https://readdy.ai/api/search-image?query=Digital%20marketing%20campaign%20design%2C%20social%20media%20graphics%20collection%2C%20promotional%20materials%20for%20technology%20company%2C%20modern%20advertising%20designs&width=400&height=300&seq=portfolio-design-002&orientation=landscape',
      detailImage: 'https://readdy.ai/api/search-image?query=Complete%20digital%20marketing%20campaign%20showcase%2C%20social%20media%20graphics%2C%20web%20banners%2C%20email%20templates%2C%20promotional%20materials%20collection%20for%20tech%20company&width=800&height=500&seq=portfolio-detail-006&orientation=landscape',
      tags: ['Photoshop', 'After Effects', 'Social Media'],
      features: ['Social Media Graphics', 'Web Banners', 'Email Templates', 'Brand Consistency'],
      client: 'TechStart Pro',
      duration: '2 months',
      year: '2022'
    }
  ];

  const filters = [
    { key: 'all', label: 'All Projects' },
    { key: 'web', label: 'Web Development' },
    { key: 'mobile', label: 'Mobile Apps' },
    { key: 'design', label: 'Graphic Design' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  const openModal = (project: any) => {
    setSelectedProject(project);
    setIsModalOpen(true);
    document.body.style.overflow = 'hidden';
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  const scrollToContact = () => {
    closeModal();
    setTimeout(() => {
      const element = document.getElementById('contact');
      element?.scrollIntoView({ behavior: 'smooth' });
    }, 300);
  };

  return (
    <>
      <section ref={sectionRef} id="portfolio" className="py-20 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className={`transform transition-all duration-1000 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
          }`}>
            <div className="text-center mb-16">
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
                My Portfolio
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto mb-12">
                Explore my latest projects across web development, mobile applications, and graphic design.
              </p>

              <div className="flex flex-wrap justify-center gap-4 mb-12">
                {filters.map((filter) => (
                  <button
                    key={filter.key}
                    onClick={() => setActiveFilter(filter.key)}
                    className={`px-6 py-3 rounded-full font-medium transition-all duration-300 cursor-pointer whitespace-nowrap ${
                      activeFilter === filter.key
                        ? 'bg-blue-600 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-blue-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredProjects.map((project, index) => (
                <div
                  key={project.id}
                  className={`bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transform hover:-translate-y-2 transition-all duration-500 group ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  <div className="relative overflow-hidden">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-48 object-cover object-top group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-blue-600/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                      <button 
                        onClick={() => openModal(project)}
                        className="px-6 py-3 bg-white text-blue-600 rounded-lg font-medium transform scale-90 group-hover:scale-100 transition-transform duration-300 cursor-pointer whitespace-nowrap"
                      >
                        View More
                      </button>
                    </div>
                  </div>
                  
                  <div className="p-6">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Project Detail Modal */}
      {isModalOpen && selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeModal}
          ></div>
          <div className="relative bg-white dark:bg-gray-900 rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <button
              onClick={closeModal}
              className="absolute top-4 right-4 w-10 h-10 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors z-10 cursor-pointer"
            >
              <div className="w-5 h-5 flex items-center justify-center">
                <i className="ri-close-line text-xl"></i>
              </div>
            </button>

            <div className="p-8">
              <img
                src={selectedProject.detailImage}
                alt={selectedProject.title}
                className="w-full h-64 object-cover object-top rounded-xl mb-6"
              />

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                    {selectedProject.title}
                  </h2>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    {selectedProject.fullDescription}
                  </p>

                  <div className="space-y-4 mb-6">
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 flex items-center justify-center text-blue-600">
                        <i className="ri-user-line"></i>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">
                        <strong>Client:</strong> {selectedProject.client}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 flex items-center justify-center text-blue-600">
                        <i className="ri-time-line"></i>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">
                        <strong>Duration:</strong> {selectedProject.duration}
                      </span>
                    </div>
                    <div className="flex items-center space-x-3">
                      <div className="w-5 h-5 flex items-center justify-center text-blue-600">
                        <i className="ri-calendar-line"></i>
                      </div>
                      <span className="text-gray-600 dark:text-gray-400">
                        <strong>Year:</strong> {selectedProject.year}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tags.map((tag: string, index: number) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400 text-sm rounded-full"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                    Key Features
                  </h3>
                  <ul className="space-y-3 mb-8">
                    {selectedProject.features.map((feature: string, index: number) => (
                      <li key={index} className="flex items-center space-x-3">
                        <div className="w-5 h-5 flex items-center justify-center text-green-600">
                          <i className="ri-check-line"></i>
                        </div>
                        <span className="text-gray-600 dark:text-gray-400">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="space-y-4">
                    <button
                      onClick={scrollToContact}
                      className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Start Similar Project
                    </button>
                    <button
                      onClick={closeModal}
                      className="w-full px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Close
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
