// src/components/SolutionSection.js
import React, { useState, useEffect } from 'react';

const SolutionSection = ({ visibleSections }) => {
  const [animateArc, setAnimateArc] = useState(false);
  const [activePoint, setActivePoint] = useState(-1);
  const [allPointsVisible, setAllPointsVisible] = useState(false);

  const solutionPoints = [
    {
      title: "Saves $2,000–$5,000+ per month per provider",
      subtitle: "In missed revenue, wasted labor, and unnecessary tools",
      position: { x: 180, y: 320 },
      delay: 300
    },
    {
      title: "Peer benchmarking",
      subtitle: "Compare to similar groups and fix what others miss",
      position: { x: 350, y: 150 },
      delay: 500
    },
    {
      title: "Cost-to-Collect calculator",
      subtitle: "Finally, practices know what it takes to get paid",
      position: { x: 450, y: 240 },
      delay: 700
    },
    {
      title: "Automated prioritization",
      subtitle: "Clear, daily action lists—no more guesswork",
      position: { x: 550, y: 150 },
      delay: 900
    },
    {
      title: "Real-time dashboards",
      subtitle: "Highlight unpaid visits, denial trends, and high-risk claims",
      position: { x: 720, y: 320 },
      delay: 1100
    }
  ];

  useEffect(() => {
    if (visibleSections.has('solution')) {
      // Reset states when section becomes visible
      setAnimateArc(false);
      setActivePoint(-1);
      setAllPointsVisible(false);
      
      // Start arc animation
      setTimeout(() => setAnimateArc(true), 200);
      
      // Sequential point animation with proper timing
      solutionPoints.forEach((point, index) => {
        setTimeout(() => {
          setActivePoint(index);
          // Mark all points as visible when the last one appears
          if (index === solutionPoints.length - 1) {
            setTimeout(() => setAllPointsVisible(true), 200);
          }
        }, point.delay);
      });
    } else {
      // Reset when section is not visible
      setAnimateArc(false);
      setActivePoint(-1);
      setAllPointsVisible(false);
    }
  }, [visibleSections]);

  return (
    <section data-section="solution" className="py-32 bg-gradient-to-br from-slate-50 via-teal-50/30 to-cyan-50/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-10 w-72 h-72 bg-teal-200/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl animate-float-delayed"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-500 ${
          visibleSections.has('solution') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-r from-teal-600 to-cyan-600 rounded-full mb-8 animate-pulse-glow">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black text-slate-800 mb-8">
            The Solution:
            <br />
            <span className="bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent">
              due Health
            </span>
          </h2>
        </div>

        {/* Main Solution Arc Visualization */}
        <div className="relative mb-20">
          <div className="h-[500px] relative overflow-visible px-4">
            <svg className="w-full h-full" viewBox="0 0 900 450">
              <defs>
                <linearGradient id="solutionArcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0d9488" />
                  <stop offset="30%" stopColor="#06b6d4" />
                  <stop offset="60%" stopColor="#3b82f6" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
                <linearGradient id="pulseGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#0d9488" stopOpacity="0.8" />
                  <stop offset="30%" stopColor="#06b6d4" stopOpacity="0.6" />
                  <stop offset="60%" stopColor="#3b82f6" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#8b5cf6" stopOpacity="0.2" />
                </linearGradient>
                <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge> 
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
                <filter id="softGlow" x="-50%" y="-50%" width="200%" height="200%">
                  <feGaussianBlur stdDeviation="2" result="softBlur"/>
                  <feMerge> 
                    <feMergeNode in="softBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
              
              {/* Main Solution Arc */}
              <path
                d="M 120 400 Q 450 120 780 400"
                fill="none"
                stroke="url(#solutionArcGradient)"
                strokeWidth="6"
                strokeLinecap="round"
                filter="url(#glow)"
                className="transition-all duration-1500 ease-out"
                style={{
                  opacity: animateArc ? 1 : 0,
                  strokeDasharray: animateArc ? 'none' : '1500',
                  strokeDashoffset: animateArc ? '0' : '1500',
                  transform: animateArc ? 'scale(1)' : 'scale(0.9)',
                  transformOrigin: 'center',
                }}
              />
              
              {/* Solution Points */}
              {solutionPoints.map((point, index) => {
                const isVisible = activePoint >= index;
                const isActive = activePoint === index;
                const isPulsing = isActive && !allPointsVisible;
                
                return (
                  <g key={index}>
                    {/* Main Circle */}
                    <circle
                      cx={point.position.x}
                      cy={point.position.y}
                      r="16"
                      fill="url(#solutionArcGradient)"
                      filter="url(#softGlow)"
                      className="transition-all duration-400 ease-out"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'scale(1)' : 'scale(0)',
                        transformOrigin: `${point.position.x}px ${point.position.y}px`,
                        transitionDelay: `${Math.max(0, point.delay - 500)}ms`
                      }}
                    />
                    
                    {/* Inner White Circle */}
                    <circle
                      cx={point.position.x}
                      cy={point.position.y}
                      r="8"
                      fill="white"
                      className="transition-all duration-300 ease-out"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible ? 'scale(1)' : 'scale(0)',
                        transformOrigin: `${point.position.x}px ${point.position.y}px`,
                        transitionDelay: `${point.delay + 100}ms`
                      }}
                    />
                    
                    {/* Pulse Effect - Only for currently active point */}
                    {isPulsing && (
                      <>
                        <circle
                          cx={point.position.x}
                          cy={point.position.y}
                          r="16"
                          fill="none"
                          stroke="url(#pulseGradient)"
                          strokeWidth="3"
                          opacity="0.6"
                          className="animate-ping"
                          style={{
                            animationDuration: '1s',
                            animationIterationCount: '2'
                          }}
                        />
                        <circle
                          cx={point.position.x}
                          cy={point.position.y}
                          r="24"
                          fill="none"
                          stroke="url(#pulseGradient)"
                          strokeWidth="2"
                          opacity="0.4"
                          className="animate-ping"
                          style={{
                            animationDuration: '1s',
                            animationDelay: '0.2s',
                            animationIterationCount: '2'
                          }}
                        />
                      </>
                    )}
                    
                    {/* Subtle continuous glow for all visible points */}
                    {isVisible && allPointsVisible && (
                      <circle
                        cx={point.position.x}
                        cy={point.position.y}
                        r="20"
                        fill="none"
                        stroke="url(#solutionArcGradient)"
                        strokeWidth="1"
                        opacity="0.3"
                        className="animate-pulse"
                        style={{
                          animationDuration: '2s',
                          animationDelay: `${index * 0.2}s`
                        }}
                      />
                    )}
                  </g>
                );
              })}
            </svg>
            
            {/* Floating Solution Cards */}
            {solutionPoints.map((point, index) => (
              <div
                key={index}
                className="absolute transform transition-all duration-400 ease-out z-10"
                style={{
                  left: `${(point.position.x / 900) * 100}%`,
                  top: `${(point.position.y / 450) * 100}%`,
                  opacity: activePoint >= index ? 1 : 0,
                  transform: `translate(-50%, ${activePoint >= index ? '-100%' : '-90%'}) scale(${activePoint >= index ? 1 : 0.9})`,
                  transitionDelay: `${point.delay + 150}ms`
                }}
              >
                <div className="bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-xl border border-slate-200/50 w-64 hover:scale-105 transition-transform duration-300 hover:shadow-2xl">
                  <h4 className="font-bold text-slate-800 text-sm mb-2 leading-tight">{point.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-3">{point.subtitle}</p>
                  
                  {/* Feature Icon */}
                  <div className="flex justify-center">
                    {index === 0 && (
                      <div className="w-6 h-6 bg-gradient-to-r from-green-500 to-emerald-500 rounded-lg flex items-center justify-center shadow-lg">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                      </div>
                    )}
                    {index === 1 && (
                      <div className="w-6 h-6 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-lg">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                    )}
                    {index === 2 && (
                      <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-lg flex items-center justify-center shadow-lg">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                        </svg>
                      </div>
                    )}
                    {index === 3 && (
                      <div className="w-6 h-6 bg-gradient-to-r from-orange-500 to-red-500 rounded-lg flex items-center justify-center shadow-lg">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                        </svg>
                      </div>
                    )}
                    {index === 4 && (
                      <div className="w-6 h-6 bg-gradient-to-r from-cyan-500 to-teal-500 rounded-lg flex items-center justify-center shadow-lg">
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
                        </svg>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Description Card */}
        <div className={`max-w-4xl mx-auto transition-all duration-600 delay-500 ${
          visibleSections.has('solution') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="bg-white/80 backdrop-blur-sm p-10 rounded-3xl shadow-2xl border border-slate-200/50 text-center">
            <h3 className="text-2xl font-bold text-slate-800 mb-6">
              Plug-and-play AR & workflow intelligence
            </h3>
            <p className="text-lg text-slate-600 leading-relaxed mb-8">
              Sits on top of any PM/EHR—no migrations, no risk. Instantly imports and 
              analyzes claims, payments, and AR data to unlock hidden revenue streams.
            </p>
            
            {/* Feature Pills */}
            <div className="flex flex-wrap justify-center gap-3">
              {[
                'Zero System Changes',
                'Instant Setup', 
                'AI-Powered Analytics',
                'Real-time Insights',
                'Automated Workflows'
              ].map((feature, index) => (
                <div
                  key={index}
                  className={`px-6 py-2 bg-gradient-to-r from-teal-100 to-cyan-100 text-teal-700 rounded-full text-sm font-medium border border-teal-200 hover:shadow-lg transition-all duration-300 animate-fade-in-up`}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  {feature}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes animate-float {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(0, -20px, 0) rotate(3deg); }
        }
        
        @keyframes animate-float-delayed {
          0%, 100% { transform: translate3d(0, 0, 0) rotate(0deg); }
          50% { transform: translate3d(0, 20px, 0) rotate(-3deg); }
        }
        
        @keyframes animate-pulse-glow {
          0%, 100% { 
            box-shadow: 0 0 20px rgba(13, 148, 136, 0.4);
            transform: scale(1);
          }
          50% { 
            box-shadow: 0 0 30px rgba(13, 148, 136, 0.6);
            transform: scale(1.05);
          }
        }
        
        @keyframes animate-fade-in-up {
          from {
            opacity: 0;
            transform: translateY(10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float {
          animation: animate-float 6s ease-in-out infinite;
        }
        
        .animate-float-delayed {
          animation: animate-float-delayed 8s ease-in-out infinite;
          animation-delay: 2s;
        }
        
        .animate-pulse-glow {
          animation: animate-pulse-glow 2s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: animate-fade-in-up 0.6s ease-out forwards;
          opacity: 0;
        }
      `}</style>
    </section>
  );
};

export default SolutionSection;