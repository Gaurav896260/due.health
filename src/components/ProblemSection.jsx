import React, { useState, useEffect } from 'react';

const ProblemSection = ({ visibleSections = new Set(['problem']) }) => {
  const [activePoint, setActivePoint] = useState(null);
  const [mounted, setMounted] = useState(false);
  const [particles, setParticles] = useState([]);

  useEffect(() => {
    setMounted(true);
    // Generate floating particles
    const newParticles = Array.from({ length: 30 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 2 + 1,
      opacity: Math.random() * 0.3 + 0.1,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  const problems = [
    {
      id: 1,
      title: "Payment Visibility Gap",
      subtitle: "Missing Revenue Insights",
      description: "Practices lack visibility into whether they're receiving full payment for services rendered, leading to significant revenue leaks.",
      stat: "60% of practices miss payments on 5% or more of visits",
      gradient: "from-rose-400 via-pink-500 to-purple-600",
      shadowColor: "shadow-rose-500/25",
      angle: 30
    },
    {
      id: 2,
      title: "Process Bottlenecks",
      subtitle: "Workflow Inefficiencies",
      description: "Teams struggle to identify where the revenue cycle is breaking down, causing delays and lost opportunities.",
      stat: "Average 45 days to identify process issues",
      gradient: "from-orange-400 via-red-500 to-pink-600",
      shadowColor: "shadow-orange-500/25",
      angle: 60
    },
    {
      id: 3,
      title: "Resource Constraints",
      subtitle: "Limited Analytics Capacity",
      description: "Most practices can't afford dedicated analytics personnel, leaving critical insights unexplored.",
      stat: "Only 15% of practices have dedicated analysts",
      gradient: "from-amber-400 via-orange-500 to-red-600",
      shadowColor: "shadow-amber-500/25",
      angle: 90
    },
    {
      id: 4,
      title: "System Fragmentation",
      subtitle: "Disconnected Tools",
      description: "Fragmented tools create information silos and inefficiency, preventing holistic revenue management.",
      stat: "Average practice uses 8+ separate systems",
      gradient: "from-emerald-400 via-teal-500 to-cyan-600",
      shadowColor: "shadow-emerald-500/25",
      angle: 120
    },
    {
      id: 5,
      title: "Cost Opacity",
      subtitle: "Hidden Collection Expenses",
      description: "Practices don't know what they're spending to get paid, making ROI optimization impossible.",
      stat: "True collection cost unknown in 80% of practices",
      gradient: "from-blue-400 via-indigo-500 to-purple-600",
      shadowColor: "shadow-blue-500/25",
      angle: 150
    }
  ];

  // Calculate position on semi-circle
  const getPointPosition = (angle, radius = 250) => {
    const radian = (angle * Math.PI) / 180;
    return {
      x: Math.cos(radian) * radius,
      y: -Math.sin(radian) * radius // Negative for upward arc
    };
  };

  return (
    <section 
      data-section="problem" 
      className="py-32 relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-50 via-white to-blue-50/30"
      style={{ fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-blue-400/15 to-purple-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-rose-400/15 to-pink-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-r from-emerald-400/10 to-teal-400/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full opacity-30"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `linear-gradient(45deg, rgb(59, 130, 246, ${particle.opacity}), rgb(147, 51, 234, ${particle.opacity}))`,
              animation: `float ${6 + particle.speed}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
        
        {/* Subtle Mesh Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/30 to-purple-50/20"></div>
        
        {/* Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.02]">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <pattern id="problemGrid" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M 4 0 L 0 0 0 4" fill="none" stroke="#1e293b" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#problemGrid)" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Premium Section Header */}
        <div className={`text-center mb-20 transition-all duration-1200 ease-out transform ${
          visibleSections.has('problem') ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'
        }`}>
          {/* Animated Icon */}
          <div className="relative inline-flex items-center justify-center w-20 h-20 mb-12 group">
            <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl animate-pulse opacity-20 blur-sm group-hover:opacity-40 transition-all duration-500"></div>
            <div className="relative w-16 h-16 bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-red-500/25 group-hover:scale-110 transition-all duration-500">
              <svg className="w-8 h-8 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
            </div>
          </div>
          
          <h2 className="text-6xl md:text-7xl font-black mb-8 leading-tight tracking-tight">
            <span className="block text-slate-400 text-lg font-light tracking-[0.2em] uppercase mb-4">
              The Problem
            </span>
            <span className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 bg-clip-text text-transparent">
              Medical practices are
            </span>
            <br />
            <span className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 bg-clip-text text-transparent">
              flying blind
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-slate-600 max-w-4xl mx-auto leading-relaxed font-light tracking-wide">
            when it comes to their revenue cycle management
          </p>
          
          {/* Decorative Line */}
          <div className="flex justify-center mt-12 space-x-2">
            <div className="h-1 w-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse"></div>
            <div className="h-1 w-8 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            <div className="h-1 w-4 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
          </div>
        </div>

        {/* Semi-Circle Interactive Design */}
        <div className="relative flex justify-center items-center min-h-[600px]">
          {/* Container for the semi-circle */}
          <div className="relative w-[600px] h-[350px]">
            {/* Semi-circle arc */}
            <svg width="600" height="350" className="absolute inset-0" viewBox="0 0 600 350">
              <defs>
                <linearGradient id="arcGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                  <stop offset="0%" stopColor="#f43f5e" stopOpacity="0.4" />
                  <stop offset="25%" stopColor="#f97316" stopOpacity="0.4" />
                  <stop offset="50%" stopColor="#eab308" stopOpacity="0.4" />
                  <stop offset="75%" stopColor="#10b981" stopOpacity="0.4" />
                  <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.4" />
                </linearGradient>
              </defs>
              <path
                d="M 50 300 A 250 250 0 0 1 550 300"
                fill="none"
                stroke="url(#arcGradient)"
                strokeWidth="4"
                strokeLinecap="round"
                className="animate-pulse drop-shadow-lg"
              />
            </svg>

            {/* Interactive Points */}
            {problems.map((problem, index) => {
              const position = getPointPosition(problem.angle);
              const isActive = activePoint === problem.id;
              
              return (
                <div key={problem.id} className="absolute">
                  {/* Point */}
                  <button
                    className={`absolute transform -translate-x-1/2 -translate-y-1/2 transition-all duration-500 z-20 ${
                      isActive ? 'scale-150' : 'hover:scale-125'
                    }`}
                    style={{
                      left: `${300 + position.x}px`,
                      top: `${300 + position.y}px`
                    }}
                    onMouseEnter={() => setActivePoint(problem.id)}
                    onMouseLeave={() => setActivePoint(null)}
                  >
                    <div className={`relative w-5 h-5 rounded-full bg-gradient-to-r ${problem.gradient} shadow-xl ${problem.shadowColor} ${
                      isActive ? 'animate-pulse' : ''
                    }`}>
                      {/* Ripple Effect */}
                      <div className={`absolute inset-0 rounded-full bg-gradient-to-r ${problem.gradient} opacity-30 ${
                        isActive ? 'animate-ping scale-150' : ''
                      }`}></div>
                      
                      {/* Inner Glow */}
                      <div className="absolute inset-0 rounded-full bg-white/40 scale-75"></div>
                    </div>
                  </button>

                  {/* Reveal Card */}
                  <div 
                    className={`absolute z-10 transition-all duration-700 ease-out ${
                      isActive 
                        ? 'opacity-100 translate-y-0 rotate-0 scale-100' 
                        : 'opacity-0 translate-y-8 rotate-6 scale-95 pointer-events-none'
                    }`}
                    style={{
                      left: `${300 + position.x}px`,
                      top: `${300 + position.y}px`,
                      transform: `translate(-50%, -120%)`
                    }}
                  >
                    <div className={`relative w-80 bg-white/95 backdrop-blur-xl rounded-3xl p-8 shadow-2xl border border-slate-200/50 ${problem.shadowColor} overflow-hidden`}>
                      {/* Background Gradient */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${problem.gradient} opacity-5 rounded-3xl`}></div>
                      
                      {/* Content */}
                      <div className="relative z-10">
                        {/* Header */}
                        <div className="flex items-start space-x-4 mb-6">
                          <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${problem.gradient} p-0.5 shadow-lg flex-shrink-0`}>
                            <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                              <span className="text-xl font-bold text-slate-700">{problem.id}</span>
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-xl font-bold text-slate-800 mb-1 tracking-tight">
                              {problem.title}
                            </h3>
                            <p className="text-sm text-slate-500 font-medium tracking-wide">
                              {problem.subtitle}
                            </p>
                          </div>
                        </div>
                        
                        {/* Description */}
                        <p className="text-slate-600 leading-relaxed mb-6 font-light">
                          {problem.description}
                        </p>
                        
                        {/* Stat Badge */}
                        <div className="p-4 bg-gradient-to-r from-slate-50 to-blue-50/50 rounded-2xl border-l-4 border-current shadow-sm" 
                             style={{ borderColor: problem.gradient.split(' ')[1].replace('via-', '').replace('-500', '-400') }}>
                          <p className="text-sm text-slate-700 font-semibold">
                            {problem.stat}
                          </p>
                        </div>
                      </div>
                      
                      {/* Decorative Element */}
                      <div className={`absolute -top-2 -right-2 w-20 h-20 bg-gradient-to-r ${problem.gradient} opacity-10 rounded-full blur-xl`}></div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Call to Action */}
        <div className={`text-center mt-20 transition-all duration-1200 ease-out delay-500 ${
          visibleSections.has('problem') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="max-w-4xl mx-auto p-12 bg-white/80 backdrop-blur-xl rounded-3xl border border-slate-200/50 shadow-2xl shadow-slate-200/50">
            <p className="text-3xl md:text-4xl font-light text-slate-700 mb-8 tracking-tight">
              Ready for a 
              <span className="font-semibold bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent"> better way</span>?
            </p>
            
            <button className="group relative bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white px-12 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-teal-500/25 hover:shadow-3xl hover:shadow-teal-600/30 hover:scale-105 transition-all duration-500 overflow-hidden tracking-wide">
              <span className="relative z-10 flex items-center space-x-3">
                <span>Request Early Access</span>
                <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Custom Styles for Animations */}
      <style jsx>{`
        @keyframes float {
          0%, 100% {
            transform: translateY(0px) rotate(0deg);
          }
          33% {
            transform: translateY(-10px) rotate(120deg);
          }
          66% {
            transform: translateY(5px) rotate(240deg);
          }
        }
      `}</style>
    </section>
  );
};

export default ProblemSection;