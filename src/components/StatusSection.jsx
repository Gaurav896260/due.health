// src/components/StatusSection.js
import React, { useState, useEffect, useRef } from 'react';

const StatusSection = ({ visibleSections }) => {
  const [activeStep, setActiveStep] = useState(-1);
  const [lineProgress, setLineProgress] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const sectionRef = useRef(null);

  const timelineItems = [
    {
      title: "Currently in MVP/ideation phase",
      description: "Building the foundation for revolutionary RCM intelligence",
      icon: 'lightbulb',
      isActive: true,
      status: 'current',
      color: 'from-amber-400 to-orange-500'
    },
    {
      title: "Seeking design partners",
      description: "Collaborate with us to shape the future of Healthcare Finance",
      icon: 'handshake',
      status: 'upcoming',
      color: 'from-blue-400 to-indigo-500'
    },
    {
      title: "Early adopter opportunities",
      description: "Be among the first to transform your revenue cycle",
      icon: 'rocket',
      status: 'upcoming',
      color: 'from-purple-400 to-pink-500'
    },
    {
      title: "Investor interest welcome",
      description: "Be part of the next generation of RCM transformation",
      icon: 'chart',
      status: 'upcoming',
      color: 'from-green-400 to-teal-500'
    }
  ];

  // Intersection Observer for scroll-based animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsInView(true);
          
          // Start timeline animation sequence
          setTimeout(() => setLineProgress(100), 300);
          
          // Sequential step animation with stagger effect
          timelineItems.forEach((_, index) => {
            setTimeout(() => setActiveStep(index), 600 + (index * 200));
          });
        }
      },
      { 
        threshold: 0.2,
        rootMargin: '-50px 0px'
      }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const IconComponent = ({ iconType, className }) => {
    const icons = {
      lightbulb: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      handshake: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
        </svg>
      ),
      rocket: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12.432 11.432l3.536-3.536m-2.036-2.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
        </svg>
      ),
      chart: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      )
    };
    
    return icons[iconType] || icons.lightbulb;
  };

  return (
    <>
      {/* Custom CSS for premium fonts and animations */}
      <style jsx>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&family=JetBrains+Mono:wght@400;500;600&display=swap');
        
        .font-display {
          font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
          font-feature-settings: 'cv02', 'cv03', 'cv04', 'cv11';
        }
        
        .font-mono {
          font-family: 'JetBrains Mono', 'Fira Code', 'Cascadia Code', monospace;
        }
        
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: float 6s ease-in-out infinite;
          animation-delay: 2s;
        }
        
        .animate-pulse-glow {
          animation: pulseGlow 2s ease-in-out infinite;
        }
        
        .animate-shimmer {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.4), transparent);
          background-size: 200% 100%;
          animation: shimmer 2s infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          33% { transform: translateY(-20px) rotate(1deg); }
          66% { transform: translateY(10px) rotate(-1deg); }
        }
        
        @keyframes pulseGlow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(99, 102, 241, 0.3), 0 0 40px rgba(147, 51, 234, 0.2);
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 30px rgba(99, 102, 241, 0.5), 0 0 60px rgba(147, 51, 234, 0.3);
            transform: scale(1.05);
          }
        }
        
        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }
        
        .timeline-card {
          backdrop-filter: blur(10px);
          background: rgba(255, 255, 255, 0.8);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
        
        .glass-effect {
          backdrop-filter: blur(20px);
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
        }
      `}</style>

      <section 
        ref={sectionRef}
        data-section="status" 
        className="py-20 bg-gradient-to-br from-slate-50 via-blue-50/30 to-teal-50/40 relative overflow-hidden font-display"
      >
        {/* Enhanced Background Elements */}
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-64 h-64 bg-gradient-to-r from-teal-200/30 to-cyan-200/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-10 right-10 w-80 h-80 bg-gradient-to-r from-purple-200/30 to-pink-200/30 rounded-full blur-3xl animate-float-delayed"></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-blue-200/20 to-indigo-200/20 rounded-full blur-3xl animate-pulse opacity-50"></div>
        </div>

        <div className="max-w-4xl mx-auto px-6 relative z-10">
          {/* Section Header */}
          <div className={`text-center mb-16 transition-all duration-1000 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="inline-flex items-center justify-center w-14 h-14 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl mb-6 animate-pulse-glow">
              <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            
            <h2 className="text-4xl md:text-5xl font-black text-slate-800 mb-6 tracking-tight">
              Status & <span className="bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">Next Steps</span>
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto leading-relaxed font-medium">
              Track our journey as we build the future of healthcare revenue management
            </p>
          </div>

          {/* Timeline */}
          <div className="relative">
            {/* Animated Timeline Line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-0.5 bg-slate-200 h-full rounded-full overflow-hidden">
              <div 
                className="w-full bg-gradient-to-b from-teal-600 via-cyan-600 to-purple-600 transition-all duration-2000 ease-out relative overflow-hidden"
                style={{ height: `${lineProgress}%` }}
              >
                <div className="absolute inset-0 animate-shimmer"></div>
              </div>
            </div>

            {/* Timeline Items */}
            <div className="space-y-12">
              {timelineItems.map((item, index) => (
                <div
                  key={index}
                  className={`relative flex items-center transition-all duration-700 ease-out ${
                    isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
                  }`}
                  style={{ transitionDelay: `${index * 150}ms` }}
                >
                  {/* Left Content (Odd items) */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right pr-10' : 'order-2 text-left pl-10'}`}>
                    <div className={`inline-block max-w-sm transition-all duration-500 hover:scale-105 ${
                      activeStep >= index ? 'opacity-100 translate-y-0' : 'opacity-50 translate-y-4'
                    }`}>
                      <div className="timeline-card p-6 rounded-xl shadow-lg hover:shadow-xl border transition-all duration-300 group">
                        {/* Status Badge */}
                        <div className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-semibold mb-3 font-mono ${
                          item.status === 'current' 
                            ? 'bg-green-100 text-green-800 border border-green-200' 
                            : 'bg-slate-100 text-slate-600 border border-slate-200'
                        }`}>
                          {item.status === 'current' ? '🟢 CURRENT' : '🔜 UPCOMING'}
                        </div>
                        
                        <h3 className="text-lg font-bold text-slate-800 mb-2 group-hover:text-slate-900 transition-colors leading-tight">
                          {item.title}
                        </h3>
                        <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors text-sm">
                          {item.description}
                        </p>
                        
                        {/* Progress Indicator for Current Item */}
                        {item.status === 'current' && (
                          <div className="mt-4">
                            <div className="flex justify-between text-xs text-slate-500 mb-2 font-medium">
                              <span>Progress</span>
                              <span className="font-mono">75%</span>
                            </div>
                            <div className="w-full bg-slate-200 rounded-full h-2 overflow-hidden">
                              <div className="bg-gradient-to-r from-teal-600 to-cyan-600 h-2 rounded-full w-3/4 transition-all duration-1000 relative overflow-hidden">
                                <div className="absolute inset-0 animate-shimmer"></div>
                              </div>
                            </div>
                          </div>
                        )}
                        
                        {/* Action Button for Design Partners */}
                        {item.status === 'upcoming' && index === 1 && (
                          <button className="mt-4 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg text-sm font-semibold hover:shadow-lg hover:scale-105 transition-all duration-300">
                            Express Interest
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                  
                  {/* Timeline Node */}
                  <div className="relative z-10 flex-shrink-0">
                    <div className={`w-16 h-16 rounded-xl bg-gradient-to-r ${item.color} p-0.5 transition-all duration-500 ${
                      activeStep >= index 
                        ? 'scale-100 opacity-100 shadow-xl' 
                        : 'scale-75 opacity-60'
                    }`}>
                      <div className="w-full h-full bg-white rounded-xl flex items-center justify-center group-hover:bg-slate-50 transition-colors duration-300">
                        <IconComponent 
                          iconType={item.icon} 
                          className={`w-7 h-7 transition-all duration-300 ${
                            activeStep >= index ? 'text-slate-700' : 'text-slate-400'
                          }`} 
                        />
                      </div>
                    </div>
                    
                    {/* Enhanced Pulse Effect for Active Item */}
                    {item.status === 'current' && activeStep >= index && (
                      <>
                        <div className={`absolute inset-0 w-16 h-16 rounded-xl bg-gradient-to-r ${item.color} animate-ping opacity-20`}></div>
                        <div className={`absolute inset-0 w-16 h-16 rounded-xl bg-gradient-to-r ${item.color} animate-pulse opacity-30`}></div>
                      </>
                    )}
                  </div>
                  
                  {/* Right Content (Even items) */}
                  <div className={`flex-1 ${index % 2 === 0 ? 'order-2' : ''}`}></div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Bottom CTA */}
          <div className={`text-center mt-16 transition-all duration-1000 delay-1000 ease-out ${
            isInView ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="max-w-xl mx-auto p-6 glass-effect rounded-2xl border backdrop-blur-sm">
              <h3 className="text-xl font-bold text-slate-800 mb-3">Ready to Join Our Journey?</h3>
              <p className="text-slate-600 mb-6 leading-relaxed text-sm">
                Be part of revolutionizing healthcare revenue management. Whether you're looking for partnerships, early access, or investment opportunities.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 justify-center">
                <button className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-xl hover:scale-105 transition-all duration-300 text-sm">
                  Partner With Us
                </button>
                <button className="border-2 border-slate-300 text-slate-700 px-6 py-2.5 rounded-lg font-semibold hover:border-teal-600 hover:text-teal-600 hover:bg-teal-50/50 transition-all duration-300 text-sm">
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default StatusSection;