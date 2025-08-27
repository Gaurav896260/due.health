import React, { useState, useEffect } from 'react';

const ContactSection = ({ visibleSections }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
    interest: 'early-access'
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState('');
  const [particles, setParticles] = useState([]);

  // Generate floating particles
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 1,
      speed: Math.random() * 2 + 0.5,
      opacity: Math.random() * 0.3 + 0.1
    }));
    setParticles(newParticles);
  }, []);

  const contactOptions = [
    {
      icon: 'location',
      title: 'Office Location',
      content: (
        <div className="space-y-2">
          <p className="font-semibold text-slate-800 tracking-wide">2033 Gateway Pl, Suite 500</p>
          <p className="text-slate-600">San Jose, CA 95110</p>
        </div>
      ),
      gradient: 'from-rose-400 via-pink-500 to-purple-600',
      hoverGradient: 'from-rose-500 via-pink-600 to-purple-700',
      iconBg: 'bg-gradient-to-r from-rose-400 to-purple-600'
    },
    {
      icon: 'email',
      title: 'Email',
      content: (
        <div className="space-y-2">
          <a 
            href="mailto:hello@due.health" 
            className="font-semibold text-emerald-600 hover:text-emerald-700 transition-all duration-300 hover:scale-105 inline-block tracking-wide"
          >
            hello@due.health
          </a>
          <p className="text-slate-600 text-sm">We respond within 24 hours</p>
        </div>
      ),
      gradient: 'from-emerald-400 via-teal-500 to-cyan-600',
      hoverGradient: 'from-emerald-500 via-teal-600 to-cyan-700',
      iconBg: 'bg-gradient-to-r from-emerald-400 to-cyan-600'
    },
    {
      icon: 'rocket',
      title: 'Request Access',
      content: (
        <div className="space-y-2">
          <p className="font-semibold text-slate-800 tracking-wide">Get started with due Health today</p>
          <p className="text-slate-600 text-sm">Join our early access program</p>
        </div>
      ),
      gradient: 'from-violet-400 via-purple-500 to-indigo-600',
      hoverGradient: 'from-violet-500 via-purple-600 to-indigo-700',
      iconBg: 'bg-gradient-to-r from-violet-400 to-indigo-600'
    }
  ];

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus('');

    try {
      await new Promise(resolve => setTimeout(resolve, 2000));
      setSubmitStatus('success');
      setFormData({ name: '', email: '', company: '', message: '', interest: 'early-access' });
    } catch {
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const IconComponent = ({ iconType, className }) => {
    const icons = {
      location: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      email: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
      ),
      rocket: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      )
    };
    
    return icons[iconType] || icons.email;
  };

  return (
    <section 
      id="contact" 
      data-section="contact" 
      className="py-32 bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden"
      style={{ fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs with Pulse Animation */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-gradient-to-r from-blue-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -right-40 w-80 h-80 bg-gradient-to-r from-emerald-400/20 to-cyan-400/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-pink-400/15 to-violet-400/15 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full animate-bounce"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              opacity: particle.opacity,
              animationDelay: `${particle.id * 0.3}s`,
              animationDuration: `${3 + particle.speed}s`
            }}
          />
        ))}
        
        {/* Mesh Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/50 to-purple-50/30"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <pattern id="contactGridPremium" x="0" y="0" width="2" height="2" patternUnits="userSpaceOnUse">
              <path d="M 2 0 L 0 0 0 2" fill="none" stroke="#1e293b" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#contactGridPremium)" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Premium Section Header */}
        <div className={`text-center mb-24 transition-all duration-1200 ease-out transform ${
          visibleSections.has('contact') ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'
        }`}>
          {/* Animated Icon */}
          <div className="relative inline-flex items-center justify-center w-20 h-20 mb-10 group">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl animate-pulse opacity-20 blur-sm group-hover:opacity-40 transition-all duration-500"></div>
            <div className="relative w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-blue-500/25 group-hover:scale-110 transition-all duration-500">
              <svg className="w-8 h-8 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-6xl md:text-7xl font-black mb-8 tracking-tight">
            <span className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              Contact
            </span>  
            <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-violet-700 bg-clip-text text-transparent animate-pulse">
              Us
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-light tracking-wide">
            We're ready to help your practice unlock its hidden revenue. Reach out today to schedule 
            a personalized assessment of your revenue cycle.
          </p>
          
          {/* Decorative Line */}
          <div className="flex justify-center mt-12">
            <div className="h-1 w-24 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full"></div>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          {/* Contact Information */}
          <div className="space-y-10">
            <div className={`transition-all duration-1200 ease-out transform ${
              visibleSections.has('contact') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}>
              <h3 className="text-3xl font-bold mb-12 text-slate-800 tracking-tight">Get in Touch</h3>
              
              <div className="grid gap-8">
                {contactOptions.map((option, index) => (
                  <div
                    key={index}
                    className={`group relative p-8 bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/50 hover:border-slate-300/50 shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 transition-all duration-700 hover:scale-105 hover:-translate-y-2 animate-fade-in-up cursor-pointer overflow-hidden`}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    {/* Background Gradient on Hover */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${option.hoverGradient} opacity-0 group-hover:opacity-5 transition-all duration-700 rounded-3xl`}></div>
                    
                    <div className="relative flex items-start space-x-6">
                      <div className="relative">
                        <div className={`w-16 h-16 ${option.iconBg} rounded-2xl p-0.5 flex-shrink-0 shadow-2xl group-hover:shadow-3xl transition-all duration-500 group-hover:scale-110`}>
                          <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                            <IconComponent iconType={option.icon} className="w-7 h-7 text-slate-700 group-hover:scale-110 transition-all duration-300" />
                          </div>
                        </div>
                        {/* Pulse Ring */}
                        <div className="absolute inset-0 rounded-2xl border-2 border-current opacity-0 group-hover:opacity-30 group-hover:scale-125 transition-all duration-700"></div>
                      </div>
                      
                      <div className="flex-1">
                        <h4 className="font-bold text-xl text-slate-800 mb-3 group-hover:text-slate-900 transition-colors duration-300 tracking-wide">
                          {option.title}
                        </h4>
                        <div className="text-slate-600 group-hover:text-slate-700 transition-colors duration-300">
                          {option.content}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Premium Features Card */}
            <div className={`relative p-10 bg-gradient-to-br from-slate-50 via-white to-blue-50/50 rounded-3xl border border-slate-200/50 shadow-2xl shadow-slate-200/50 transition-all duration-1200 delay-500 overflow-hidden ${
              visibleSections.has('contact') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
            }`}>
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-[0.03]">
                <svg className="w-full h-full" viewBox="0 0 60 60">
                  <pattern id="featurePattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="2" fill="#1e293b"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#featurePattern)" />
                </svg>
              </div>
              
              <div className="relative">
                <h4 className="text-2xl font-bold text-slate-800 mb-8 tracking-tight">Why Choose due Health?</h4>
                <ul className="space-y-6 text-slate-600">
                  {[
                    "No system changes required",
                    "Instant revenue insights",
                    "$20K-$50K+ annual recovery potential"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center space-x-4 group">
                      <div className="w-3 h-3 bg-gradient-to-r from-emerald-400 to-cyan-500 rounded-full group-hover:scale-125 transition-all duration-300 shadow-lg shadow-emerald-500/25"></div>
                      <span className="group-hover:text-slate-700 transition-colors duration-300 tracking-wide font-medium">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Premium Contact Form */}
          <div className={`transition-all duration-1200 ease-out transform delay-300 ${
            visibleSections.has('contact') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <div className="relative bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/50 p-10 shadow-2xl shadow-slate-200/50 overflow-hidden">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30 rounded-3xl"></div>
              
              <div className="relative">
                <h3 className="text-3xl font-bold text-slate-800 mb-8 tracking-tight">Request Early Access</h3>
                
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-3 tracking-wide">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full px-6 py-4 bg-white/90 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 hover:shadow-lg shadow-sm font-medium tracking-wide"
                        placeholder="Dr. John Smith"
                      />
                    </div>
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-3 tracking-wide">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                        className="w-full px-6 py-4 bg-white/90 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 hover:shadow-lg shadow-sm font-medium tracking-wide"
                        placeholder="john@practice.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label htmlFor="company" className="block text-sm font-semibold text-slate-700 mb-3 tracking-wide">
                      Practice/Organization
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-white/90 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 hover:shadow-lg shadow-sm font-medium tracking-wide"
                      placeholder="ABC Medical Group"
                    />
                  </div>
                  
                  <div>
                    <label htmlFor="interest" className="block text-sm font-semibold text-slate-700 mb-3 tracking-wide">
                      Interest Type
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={formData.interest}
                      onChange={handleInputChange}
                      className="w-full px-6 py-4 bg-white/90 border border-slate-200 rounded-2xl text-slate-800 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 hover:shadow-lg shadow-sm font-medium tracking-wide"
                    >
                      <option value="early-access">Early Access Program</option>
                      <option value="partnership">Design Partnership</option>
                      <option value="investment">Investment Opportunity</option>
                      <option value="demo">Schedule Demo</option>
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="message" className="block text-sm font-semibold text-slate-700 mb-3 tracking-wide">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows={5}
                      className="w-full px-6 py-4 bg-white/90 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 hover:shadow-lg shadow-sm resize-none font-medium tracking-wide"
                      placeholder="Tell us about your practice and how we can help..."
                    ></textarea>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full relative bg-gradient-to-r from-blue-600 via-purple-600 to-violet-700 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl shadow-blue-500/25 hover:shadow-3xl hover:shadow-blue-600/30 hover:scale-105 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 overflow-hidden group tracking-wide"
                  >
                    <span className="relative z-10 flex items-center justify-center space-x-3">
                      <span>{isSubmitting ? 'Sending...' : 'Request Access'}</span>
                      {!isSubmitting && (
                        <svg className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                      )}
                    </span>
                    {!isSubmitting && (
                      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-violet-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl"></div>
                    )}
                    {isSubmitting && (
                      <div className="absolute inset-0 bg-gradient-to-r from-slate-400 to-slate-500 opacity-70 rounded-2xl"></div>
                    )}
                  </button>
                  
                  {submitStatus === 'success' && (
                    <div className="p-6 bg-gradient-to-r from-emerald-50 to-green-50 border border-emerald-200 rounded-2xl text-emerald-700 text-center animate-fade-in-up shadow-lg">
                      <div className="flex items-center justify-center space-x-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        <span className="font-semibold">Thank you! We'll be in touch within 24 hours.</span>
                      </div>
                    </div>
                  )}
                  
                  {submitStatus === 'error' && (
                    <div className="p-6 bg-gradient-to-r from-red-50 to-rose-50 border border-red-200 rounded-2xl text-red-700 text-center animate-fade-in-up shadow-lg">
                      <div className="flex items-center justify-center space-x-2">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span className="font-semibold">Something went wrong. Please try again or email us directly.</span>
                      </div>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
        
        {/* Premium Trust Indicators */}
        <div className={`text-center mt-24 transition-all duration-1200 ease-out delay-700 ${
          visibleSections.has('contact') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <p className="text-slate-500 mb-12 text-lg font-light tracking-wide">Trusted by healthcare professionals nationwide</p>
          {/* This section has been removed */}
        </div>
      </div>
      
      {/* Custom Styles for Animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out forwards;
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 20px rgba(59, 130, 246, 0.3);
          }
          50% {
            box-shadow: 0 0 40px rgba(147, 51, 234, 0.4);
          }
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default ContactSection;