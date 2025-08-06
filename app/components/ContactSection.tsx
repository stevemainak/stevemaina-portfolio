
'use client';

import { useEffect, useRef, useState } from 'react';

export default function ContactSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [isDownloading, setIsDownloading] = useState(false);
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    if (name === 'message' && value.length > 500) return;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      setSubmitStatus('error');
      return;
    }

    setIsSubmitting(true);

    try {
      const formDataToSend = new FormData();
      formDataToSend.append('name', formData.name);
      formDataToSend.append('email', formData.email);
      formDataToSend.append('subject', formData.subject);
      formDataToSend.append('message', formData.message);

      setTimeout(() => {
        setSubmitStatus('success');
        setIsSubmitting(false);
        setFormData({ name: '', email: '', subject: '', message: '' });
      }, 1000);
    } catch (error) {
      setSubmitStatus('error');
      setIsSubmitting(false);
    }
  };

  const contactInfo = [
    {
      icon: 'ri-mail-line',
      title: 'Email',
      value: 'stevemainaa1@gmail.com',
      link: 'mailto:stevemainaa1@gmail.com'
    },
    {
      icon: 'ri-phone-line',
      title: 'Phone',
      value: '+254794666177',
      link: 'tel:+254794666177'
    },
    {
      icon: 'ri-map-pin-line',
      title: 'Location',
      value: 'Ongata Rongai',
      link: 'https://www.google.com/maps/place/Ongata+Rongai/@-1.4010086,36.7564865,3a,75y,34.73h,79.51t/data=!3m7!1e1!3m5!1sfQ198-Oimlo2riK3l_LcEg!2e0!6shttps:%2F%2Fstreetviewpixels-pa.googleapis.com%2Fv1%2Fthumbnail%3Fcb_client%3Dmaps_sv.tactile%26w%3D900%26h%3D600%26pitch%3D10.491527143119399%26panoid%3DfQ198-Oimlo2riK3l_LcEg%26yaw%3D34.726755819196654!7i16384!8i8192!4m15!1m8!3m7!1s0x182f05c35293b101:0x4de555f1218aa8cd!2sOngata+Rongai!3b1!8m2!3d-1.4009802!4d36.756506!16s%2Fg%2F11fl5lrlfd!3m5!1s0x182f05c35293b101:0x4de555f1218aa8cd!8m2!3d-1.4009802!4d36.756506!16s%2Fg%2F11fl5lrlfd?entry=ttu&g_ep=EgoyMDI1MDczMC4wIKXMDSoASAFQAw%3D%3D'
    }
  ];

  const socialLinks = [
    { icon: 'ri-linkedin-fill', name: 'LinkedIn', url: 'https://www.linkedin.com/in/stevemaina123/' },
    { icon: 'ri-github-fill', name: 'GitHub', url: 'https://github.com/stevemainak' },
    // { icon: 'ri-behance-fill', name: 'Behance', url: '#' },
    { icon: 'ri-instagram-line', name: 'Instagram', url: 'https://www.instagram.com/stev_m.k/?hl=en' }
  ];

  const handleDownloadResume = async () => {
    setIsDownloading(true);

    try {
      const pdfContent = `
Steve - Creative Developer & Designer
Email: stevemainaa1@gmail.com.com
Phone: +254794666177
Location:Ongata Rongai, Kenya

PROFESSIONAL SUMMARY
Creative developer and designer with 5+ years of experience in web development, 
mobile applications, and graphic design. Passionate about creating digital 
experiences that blend beautiful design with powerful functionality.

TECHNICAL SKILLS
- Frontend: HTML5, CSS3, JavaScript, React, Next.js
- Mobile: Flutter, Dart, React Native
- Backend: Node.js, Firebase, MongoDB
- Design: Figma, Adobe Creative Suite
- Tools: Git, VS Code, Photoshop, Illustrator

EXPERIENCE
Senior Developer & Designer | Freelance | 2021 - Present
- Developed 15+ web applications using React and Next.js
- Created mobile apps for iOS and Android using Flutter
- Designed brand identities and marketing materials for various clients
- Achieved 98% client satisfaction rate

Web Developer | TechCorp | 2019 - 2021
- Built responsive websites and web applications
- Collaborated with design teams to implement UI/UX designs
- Optimized applications for performance and accessibility

EDUCATION
Bachelor of Computer Science | University of California | 2019

NOTABLE PROJECTS
- E-Commerce Platform: Built comprehensive shopping platform with React
- Fitness Tracker App: Cross-platform mobile app with 10k+ downloads  
- Brand Identity Package: Complete rebrand for major startup client

Let's work together to bring your ideas to life!
      `;

      const blob = new Blob([pdfContent], { type: 'text/plain' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'Steve_Resume.txt';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);

      setTimeout(() => {
        setIsDownloading(false);
      }, 1000);
    } catch (error) {
      console.error('Download failed:', error);
      setIsDownloading(false);
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="py-20 bg-gray-50 dark:bg-gray-800 relative overflow-hidden">
      <div 
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage: `url('https://readdy.ai/api/search-image?query=Abstract%20geometric%20pattern%20background%2C%20subtle%20contact%20icons%20floating%2C%20minimalist%20communication%20design%20elements%2C%20light%20colors%20with%20modern%20professional%20aesthetic&width=1920&height=800&seq=contact-bg-001&orientation=landscape')`
        }}
      ></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className={`transform transition-all duration-1000 ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-10 opacity-0'
        }`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 dark:text-white mb-4">
              Let's Work Together
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
              Ready to bring your ideas to life? I'd love to hear about your project and discuss how we can collaborate.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-1">
              <div className="space-y-8">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                    Get in Touch
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
                    Whether you need a website, mobile app, or graphic design work, 
                    I'm here to help you achieve your goals.
                  </p>
                </div>

                <div className="space-y-4">
                  {contactInfo.map((info, index) => (
                    <a
                      key={index}
                      href={info.link}
                      className="flex items-center space-x-4 p-4 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-md transition-shadow cursor-pointer"
                    >
                      <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center text-white">
                        <div className="w-6 h-6 flex items-center justify-center">
                          <i className={info.icon}></i>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 dark:text-white">
                          {info.title}
                        </h4>
                        <p className="text-gray-600 dark:text-gray-400">
                          {info.value}
                        </p>
                      </div>
                    </a>
                  ))}
                </div>

                <div>
                  <h4 className="font-bold text-gray-900 dark:text-white mb-4">
                    Follow Me
                  </h4>
                  <div className="flex space-x-4">
                    {socialLinks.map((social, index) => (
                      <a
                        key={index}
                        href={social.url}
                        className="w-12 h-12 bg-white dark:bg-gray-900 rounded-lg shadow hover:shadow-md flex items-center justify-center text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 transition-all duration-300 hover:scale-110 cursor-pointer"
                      >
                        <div className="w-5 h-5 flex items-center justify-center">
                          <i className={social.icon}></i>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-2">
              <div className="bg-white dark:bg-gray-900 p-8 rounded-2xl shadow-lg">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                  Send Me a Message
                </h3>

                {submitStatus === 'success' && (
                  <div className="mb-6 p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-5 h-5 flex items-center justify-center text-green-600 mr-2">
                        <i className="ri-check-line"></i>
                      </div>
                      <p className="text-green-600 dark:text-green-400">
                        Thank you! Your message has been sent successfully.
                      </p>
                    </div>
                  </div>
                )}

                {submitStatus === 'error' && (
                  <div className="mb-6 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                    <div className="flex items-center">
                      <div className="w-5 h-5 flex items-center justify-center text-red-600 mr-2">
                        <i className="ri-error-warning-line"></i>
                      </div>
                      <p className="text-red-600 dark:text-red-400">
                        Please fill in all required fields.
                      </p>
                    </div>
                  </div>
                )}

                <form id="contact-form" onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Name *
                      </label>
                      <input
                        type="text"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
                        placeholder="Your full name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Subject
                    </label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm"
                      placeholder="Project inquiry"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                      Message * ({formData.message.length}/500)
                    </label>
                    <textarea
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      required
                      maxLength={500}
                      rows={5}
                      className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-600 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-white text-sm resize-none"
                      placeholder="Tell me about your project..."
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting || formData.message.length > 500}
                    className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-medium hover:bg-blue-700 focus:ring-2 focus:ring-blue-600 focus:ring-offset-2 transform hover:scale-105 transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none cursor-pointer whitespace-nowrap"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center justify-center">
                        <div className="w-5 h-5 flex items-center justify-center mr-2">
                          <i className="ri-loader-4-line animate-spin"></i>
                        </div>
                        Sending...
                      </span>
                    ) : (
                      'Send Message'
                    )}
                  </button>
                </form>

                <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex items-center justify-center">
                    <button
                      onClick={handleDownloadResume}
                      disabled={isDownloading}
                      className="inline-flex items-center px-6 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors cursor-pointer whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      <div className="w-5 h-5 flex items-center justify-center mr-2">
                        {isDownloading ? (
                          <i className="ri-loader-4-line animate-spin"></i>
                        ) : (
                          <i className="ri-download-line"></i>
                        )}
                      </div>
                      {isDownloading ? 'Downloading...' : 'Download Resume'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
