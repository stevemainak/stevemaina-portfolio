
'use client';

import { useEffect, useRef, useState } from 'react';

export default function TestimonialsSection() {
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

  const testimonials = [
    {
      id: 1,
      name: 'Sarah Johnson',
      position: 'CEO, TechStart Inc.',
      content: 'Steve delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and technical expertise made our launch a huge success.',
      avatar: 'https://readdy.ai/api/search-image?query=Professional%20businesswoman%20portrait%2C%20confident%20CEO%20headshot%2C%20modern%20office%20setting%2C%20professional%20corporate%20photography%20style%20with%20clean%20background&width=100&height=100&seq=testimonial-001&orientation=squarish',
      rating: 5
    },
    {
      id: 2,
      name: 'Michael Chen',
      position: 'Founder, FitLife App',
      content: 'The mobile app Steve developed for us has received incredible user feedback. His Flutter expertise and design sense created exactly what we envisioned.',
      avatar: 'https://readdy.ai/api/search-image?query=Young%20entrepreneur%20portrait%2C%20startup%20founder%20headshot%2C%20casual%20professional%20style%2C%20confident%20expression%20with%20modern%20background&width=100&height=100&seq=testimonial-002&orientation=squarish',
      rating: 5
    },
    {
      id: 3,
      name: 'Emily Rodriguez',
      position: 'Marketing Director, BrandCo',
      content: 'Steve transformed our brand identity completely. His graphic design work helped us stand out in a competitive market. Highly recommended!',
      avatar: 'https://readdy.ai/api/search-image?query=Creative%20marketing%20director%20portrait%2C%20professional%20woman%20in%20marketing%2C%20contemporary%20business%20headshot%20with%20artistic%20background%20elements&width=100&height=100&seq=testimonial-003&orientation=squarish',
      rating: 5
    }
  ];

  return (
    <section ref={sectionRef} className="py-20 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-6">
        <div className={`transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              What Clients Say
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Don't just take my word for it. Here's what my clients have to say about working with me.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={testimonial.id}
                className={`bg-gray-50 dark:bg-gray-800 p-8 rounded-2xl shadow-lg hover:shadow-xl transform hover:-translate-y-2 transition-all duration-500 ${
                  isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
                }`}
                style={{ transitionDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <div key={i} className="w-5 h-5 flex items-center justify-center text-yellow-500">
                      <i className="ri-star-fill"></i>
                    </div>
                  ))}
                </div>
                
                <blockquote className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.content}"
                </blockquote>
                
                <div className="flex items-center">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover object-top mr-4"
                  />
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">
                      {testimonial.position}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <div className="inline-flex items-center space-x-2 bg-blue-50 dark:bg-blue-900/20 px-6 py-3 rounded-full">
              <div className="w-5 h-5 flex items-center justify-center text-blue-600">
                <i className="ri-star-fill"></i>
              </div>
              <span className="text-blue-600 dark:text-blue-400 font-medium">
                4.9/5 Average Client Rating
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
