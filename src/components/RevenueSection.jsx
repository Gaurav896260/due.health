import React, { useState, useEffect } from 'react';

const RevenueSection = ({ visibleSections }) => {
  const [hoveredRow, setHoveredRow] = useState(null);
  const [animatedNumbers, setAnimatedNumbers] = useState({});
  const [particles, setParticles] = useState([]);

  // Generate floating particles for background
  useEffect(() => {
    const newParticles = Array.from({ length: 25 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speed: Math.random() * 3 + 1,
      opacity: Math.random() * 0.4 + 0.1,
      delay: Math.random() * 5
    }));
    setParticles(newParticles);
  }, []);

  // Animate numbers when section becomes visible
  useEffect(() => {
    if (visibleSections.has('revenue')) {
      const timer = setTimeout(() => {
        setAnimatedNumbers({
          unpaidClaims: 200,
          recoveryRate: 20,
          potential: 50
        });
      }, 500);
      return () => clearTimeout(timer);
    }
  }, [visibleSections]);

  const revenueData = [
    { 
      type: "Hospitals", 
      total: "$400B", 
      days90: "$150-200B", 
      risk: "$120-180B",
      numericRisk: 150000000000,
      description: "Large healthcare systems with complex billing",
      icon: "🏥",
      gradient: "from-red-500 via-pink-500 to-rose-600"
    },
    { 
      type: "Physician Practices", 
      total: "N/A",
      days90: "$50-80B", 
      risk: "$40-70B",
      numericRisk: 55000000000,
      description: "Independent and group practices",
      icon: "👩‍⚕️",
      gradient: "from-orange-500 via-amber-500 to-yellow-600"
    },
    { 
      type: "All Providers", 
      total: "$550B", 
      days90: "$200-280B", 
      risk: "$160-250B",
      numericRisk: 205000000000,
      description: "Combined healthcare provider ecosystem",
      icon: "🌐",
      gradient: "from-emerald-500 via-teal-500 to-cyan-600"
    }
  ];

  const keyStatistics = [
    {
      number: `$${animatedNumbers.unpaidClaims || 0}B+`,
      label: "Unpaid Claims >90 Days",
      description: "Annual amount sitting in healthcare AR",
      gradient: "from-red-500 via-rose-500 to-pink-600",
      icon: "💰",
      hoverGradient: "from-red-600 via-rose-600 to-pink-700"
    },
    {
      number: `${animatedNumbers.recoveryRate || 0}%`,
      label: "Recovery Rate After 120 Days",
      description: "Most providers recover less than this",
      gradient: "from-orange-500 via-amber-500 to-yellow-600",
      icon: "📉",
      hoverGradient: "from-orange-600 via-amber-600 to-yellow-700"
    },
    {
      number: `$${animatedNumbers.potential || 0}K`,
      label: "Annual Recovery Potential",
      description: "For typical 10-provider group",
      gradient: "from-emerald-500 via-teal-500 to-cyan-600",
      icon: "🚀",
      hoverGradient: "from-emerald-600 via-teal-600 to-cyan-700"
    }
  ];

  return (
    <section 
      data-section="revenue" 
      className="py-32 bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 relative overflow-hidden"
      style={{ fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs with Pulse Animation */}
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-gradient-to-r from-red-400/15 to-pink-400/15 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-emerald-400/15 to-cyan-400/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-gradient-to-r from-orange-400/10 to-yellow-400/10 rounded-full blur-2xl animate-pulse" style={{ animationDelay: '4s' }}></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full animate-bounce"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              background: `linear-gradient(45deg, rgb(59, 130, 246, ${particle.opacity}), rgb(147, 51, 234, ${particle.opacity}))`,
              animationDelay: `${particle.delay}s`,
              animationDuration: `${4 + particle.speed}s`
            }}
          />
        ))}
        
        {/* Mesh Gradient Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/20 to-purple-50/20"></div>
        
        {/* Subtle Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.015]">
          <svg className="w-full h-full" viewBox="0 0 100 100">
            <pattern id="revenueGridPremium" x="0" y="0" width="4" height="4" patternUnits="userSpaceOnUse">
              <path d="M 4 0 L 0 0 0 4" fill="none" stroke="#0f172a" strokeWidth="0.5"/>
            </pattern>
            <rect width="100" height="100" fill="url(#revenueGridPremium)" />
          </svg>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Premium Section Header */}
        <div className={`mb-24 transition-all duration-1200 ease-out transform ${
          visibleSections.has('revenue') ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-16 scale-95'
        }`}>
          <div className="text-center">
            {/* Animated Icon */}
            <div className="relative inline-flex items-center justify-center w-20 h-20 mb-12 group">
              <div className="absolute inset-0 bg-gradient-to-r from-red-500 to-orange-500 rounded-3xl animate-pulse opacity-20 blur-sm group-hover:opacity-40 transition-all duration-500"></div>
              <div className="relative w-16 h-16 bg-gradient-to-r from-red-600 to-orange-600 rounded-3xl flex items-center justify-center shadow-2xl shadow-red-500/25 group-hover:scale-110 transition-all duration-500">
                <svg className="w-8 h-8 text-white animate-pulse" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
            </div>
            
            <h2 className="text-6xl md:text-7xl font-black mb-10 leading-tight tracking-tight">
              <span className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-900 bg-clip-text text-transparent">
                Unlock Hidden Revenue:
              </span>
              <br />
              <span className="bg-gradient-to-r from-red-600 via-orange-600 to-amber-600 bg-clip-text text-transparent animate-pulse">
                The $200+ Billion Problem
              </span>
            </h2>
            
            <p className="text-xl md:text-2xl text-slate-600 max-w-5xl mx-auto leading-relaxed font-light tracking-wide">
              Every year, over $200 billion in insurance claims sit unpaid for more than 90 days in U.S. healthcare. 
              Much of this is ultimately written off as lost revenue.
            </p>
            
            {/* Decorative Elements */}
            <div className="flex justify-center mt-12 space-x-2">
              <div className="h-1 w-16 bg-gradient-to-r from-red-500 to-orange-500 rounded-full animate-pulse"></div>
              <div className="h-1 w-8 bg-gradient-to-r from-orange-500 to-amber-500 rounded-full animate-pulse" style={{ animationDelay: '0.5s' }}></div>
              <div className="h-1 w-4 bg-gradient-to-r from-amber-500 to-yellow-500 rounded-full animate-pulse" style={{ animationDelay: '1s' }}></div>
            </div>
          </div>
        </div>

        {/* Premium Key Statistics Cards */}
        <div className="grid md:grid-cols-3 gap-10 mb-24">
          {keyStatistics.map((stat, index) => (
            <div
              key={index}
              className={`group relative p-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-xl shadow-slate-200/50 hover:shadow-2xl hover:shadow-slate-300/50 border border-slate-200/50 hover:border-slate-300/50 transition-all duration-700 hover:scale-105 hover:-translate-y-3 overflow-hidden cursor-pointer ${
                visibleSections.has('revenue') 
                  ? 'opacity-100 translate-y-0' 
                  : 'opacity-0 translate-y-12'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Background Gradient on Hover */}
              <div className={`absolute inset-0 bg-gradient-to-br ${stat.hoverGradient} opacity-0 group-hover:opacity-5 transition-all duration-700 rounded-3xl`}></div>
              
              {/* Floating Icon */}
              <div className="relative mb-8">
                <div className={`w-20 h-20 mb-6 rounded-3xl bg-gradient-to-r ${stat.gradient} p-0.5 shadow-2xl group-hover:scale-110 transition-all duration-500`}>
                  <div className="w-full h-full bg-white rounded-3xl flex items-center justify-center">
                    <span className="text-3xl">{stat.icon}</span>
                  </div>
                </div>
                {/* Pulse Ring */}
                <div className={`absolute top-0 left-0 w-20 h-20 rounded-3xl border-2 bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-30 group-hover:scale-125 transition-all duration-700`}></div>
              </div>
              
              <div className="relative">
                <div className={`text-4xl font-black mb-4 bg-gradient-to-r ${stat.gradient} bg-clip-text text-transparent group-hover:scale-110 transition-all duration-300`}>
                  {stat.number}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-slate-900 transition-colors tracking-wide">
                  {stat.label}
                </h3>
                <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors font-light">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Premium Revenue Data Table */}
        <div className={`mb-20 transition-all duration-1200 ease-out delay-500 ${
          visibleSections.has('revenue') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-10 border border-slate-200/50 shadow-2xl shadow-slate-200/50 overflow-hidden">
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-slate-800 mb-4 tracking-tight">
                National Healthcare AR Breakdown
              </h3>
              <p className="text-slate-600 text-lg font-light tracking-wide">
                Understanding the scale of missed revenue opportunities
              </p>
            </div>
            
            <div className="overflow-hidden rounded-2xl shadow-xl">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800">
                    <th className="text-left py-8 px-8 font-bold text-white text-lg tracking-wide">Provider Type</th>
                    <th className="text-left py-8 px-8 font-bold text-white text-lg tracking-wide">Total AR</th>
                    <th className="text-left py-8 px-8 font-bold text-white text-lg tracking-wide">AR &gt;90 Days</th>
                    <th className="text-left py-8 px-8 font-bold text-white text-lg tracking-wide">$ at Risk Nationally</th>
                  </tr>
                </thead>
                <tbody className="bg-white">
                  {revenueData.map((row, index) => (
                    <tr 
                      key={index}
                      className={`border-b border-slate-100 hover:bg-slate-50/50 transition-all duration-500 group cursor-pointer relative overflow-hidden ${
                        hoveredRow === index ? 'bg-gradient-to-r from-blue-50/50 to-purple-50/30' : ''
                      }`}
                      onMouseEnter={() => setHoveredRow(index)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td className="py-8 px-8 relative">
                        {/* ✅ FIX: Hover Background Effect is now a div inside the first td */}
                        <div className={`absolute inset-0 pointer-events-none w-full h-full bg-gradient-to-r ${row.gradient} opacity-0 group-hover:opacity-5 transition-all duration-500`}></div>
                        
                        <div className="flex items-center space-x-6">
                          <div className="relative">
                            <div className={`w-12 h-12 rounded-2xl bg-gradient-to-r ${row.gradient} p-0.5 flex-shrink-0 shadow-lg group-hover:scale-110 transition-all duration-300`}>
                              <div className="w-full h-full bg-white rounded-2xl flex items-center justify-center">
                                <span className="text-lg">{row.icon}</span>
                              </div>
                            </div>
                            {/* Pulse Ring */}
                            <div className={`absolute inset-0 rounded-2xl border-2 bg-gradient-to-r ${row.gradient} opacity-0 group-hover:opacity-30 group-hover:scale-125 transition-all duration-500`}></div>
                          </div>
                          <div>
                            <div className="font-bold text-slate-800 group-hover:text-slate-900 transition-colors text-lg tracking-wide">
                              {row.type}
                            </div>
                            <div className="text-sm text-slate-500 group-hover:text-slate-600 transition-colors font-light tracking-wide">
                              {row.description}
                            </div>
                          </div>
                        </div>
                      </td>
                      <td className="py-8 px-8 font-semibold text-slate-700 group-hover:text-slate-800 transition-colors text-lg relative">
                        {row.total}
                      </td>
                      <td className="py-8 px-8 font-semibold text-slate-700 group-hover:text-slate-800 transition-colors text-lg relative">
                        {row.days90}
                      </td>
                      <td className="py-8 px-8 relative">
                        <span className={`font-bold bg-gradient-to-r ${row.gradient} bg-clip-text text-transparent group-hover:scale-105 transition-all duration-300 text-xl inline-block`}>
                          {row.risk}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Premium Bottom Insights */}
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Enhanced Key Insight */}
          <div className={`transition-all duration-1200 ease-out delay-700 ${
            visibleSections.has('revenue') ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-12'
          }`}>
            <div className="relative bg-white/80 backdrop-blur-xl p-10 rounded-3xl shadow-2xl shadow-slate-200/50 border border-slate-200/50 overflow-hidden">
              {/* Background Pattern */}
              <div className="absolute inset-0 opacity-[0.02]">
                <svg className="w-full h-full" viewBox="0 0 60 60">
                  <pattern id="insightPattern" x="0" y="0" width="15" height="15" patternUnits="userSpaceOnUse">
                    <circle cx="7.5" cy="7.5" r="1.5" fill="#f59e0b"/>
                  </pattern>
                  <rect width="100%" height="100%" fill="url(#insightPattern)" />
                </svg>
              </div>
              
              <div className="relative">
                <div className="flex items-start space-x-6 mb-8">
                  <div className="relative">
                    <div className="w-16 h-16 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-2xl shadow-amber-500/25">
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                      </svg>
                    </div>
                    {/* Glow Effect */}
                    <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl opacity-20 blur-xl animate-pulse"></div>
                  </div>
                  <div>
                    <h4 className="text-2xl font-bold text-slate-800 mb-4 tracking-tight">Critical Recovery Window</h4>
                    <p className="text-slate-600 leading-relaxed text-lg font-light tracking-wide">
                      Today, most providers recover less than 20% of claims once they pass 120 days. 
                      This leaves millions in revenue on the table every month.
                    </p>
                  </div>
                </div>
                
                <div className="bg-gradient-to-r from-amber-50 via-orange-50 to-yellow-50 p-8 rounded-2xl border-l-4 border-amber-500 shadow-inner">
                  <p className="text-slate-700 font-semibold mb-3 text-lg tracking-wide">
                    Industry Impact: Denial rates have surged 20% in the last 2 years
                  </p>
                  <p className="text-slate-600 font-light tracking-wide">
                    Problems compound when they go undetected until it's too late to recover
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Enhanced Solution Preview */}
          <div className={`transition-all duration-1200 ease-out delay-900 ${
            visibleSections.has('revenue') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
          }`}>
            <div className="relative bg-gradient-to-br from-teal-600 via-cyan-600 to-blue-600 p-10 rounded-3xl text-white shadow-2xl shadow-teal-500/25 overflow-hidden">
              {/* Background Elements */}
              <div className="absolute inset-0">
                <div className="absolute -top-20 -right-20 w-40 h-40 bg-white/10 rounded-full blur-2xl animate-pulse"></div>
                <div className="absolute -bottom-20 -left-20 w-32 h-32 bg-white/5 rounded-full blur-xl animate-pulse" style={{ animationDelay: '2s' }}></div>
              </div>
              
              <div className="relative">
                <h4 className="text-3xl font-bold mb-8 tracking-tight">due Health Solution Impact</h4>
                
                <div className="space-y-6">
                  {[
                    "Find hidden revenue in existing systems",
                    "Prioritize high-value recovery opportunities", 
                    "Automate workflow intelligence"
                  ].map((benefit, i) => (
                    <div key={i} className="flex items-center space-x-4 group">
                      <div className="w-10 h-10 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center group-hover:scale-110 transition-all duration-300 shadow-lg">
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
                        </svg>
                      </div>
                      <span className="text-lg font-medium tracking-wide group-hover:text-white/90 transition-colors duration-300">
                        {benefit}
                      </span>
                    </div>
                  ))}
                </div>
                
                <div className="mt-10 p-8 bg-white/10 backdrop-blur-sm rounded-2xl border border-white/20 shadow-inner">
                  <div className="text-4xl font-black mb-3 bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">
                    $20K-$50K
                  </div>
                  <p className="text-white/90 font-light tracking-wide">
                    Annual recovery potential for typical 10-provider group without system changes
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Final CTA */}
        <div className={`text-center mt-24 transition-all duration-1200 ease-out delay-1100 ${
          visibleSections.has('revenue') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'
        }`}>
          <div className="relative max-w-5xl mx-auto p-12 bg-gradient-to-br from-white via-blue-50/50 to-purple-50/30 backdrop-blur-xl rounded-3xl border-2 border-slate-200/50 shadow-2xl shadow-slate-200/50 overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-[0.02]">
              <svg className="w-full h-full" viewBox="0 0 80 80">
                <pattern id="ctaPattern" x="0" y="0" width="20" height="20" patternUnits="userSpaceOnUse">
                  <circle cx="10" cy="10" r="2" fill="#3b82f6"/>
                </pattern>
                <rect width="100%" height="100%" fill="url(#ctaPattern)" />
              </svg>
            </div>
            
            <div className="relative">
              <h3 className="text-4xl md:text-5xl font-bold text-slate-800 mb-8 tracking-tight">
                How much could your practice recover?
              </h3>
              
              <p className="text-xl md:text-2xl text-slate-600 mb-10 leading-relaxed font-light tracking-wide max-w-4xl mx-auto">
                Due Health helps practices find, prioritize, and recover the dollars that traditional systems miss. 
                Join our early access program to discover your hidden revenue potential.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-8 justify-center items-center">
                <button className="group relative bg-gradient-to-r from-teal-600 via-cyan-600 to-blue-600 text-white px-12 py-5 rounded-2xl font-bold text-xl shadow-2xl shadow-teal-500/25 hover:shadow-3xl hover:shadow-teal-600/30 hover:scale-105 transition-all duration-500 overflow-hidden tracking-wide">
                  <span className="relative z-10 flex items-center space-x-3">
                    <span>Request Early Access</span>
                    <svg className="w-6 h-6 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-cyan-600 via-blue-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl"></div>
                </button>
                
                <div className="flex items-center space-x-4 text-slate-600">
                  <div className="relative">
                    <div className="w-3 h-3 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                    <div className="absolute inset-0 w-3 h-3 bg-emerald-400 rounded-full animate-ping"></div>
                  </div>
                  <span className="font-semibold tracking-wide">Free assessment included</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom Animations */}
      <style jsx>{`
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 1s ease-out forwards;
        }
        
        @keyframes pulse-glow {
          0%, 100% {
            box-shadow: 0 0 30px rgba(59, 130, 246, 0.4);
          }
          50% {
            box-shadow: 0 0 50px rgba(147, 51, 234, 0.5);
          }
        }
        
        .animate-pulse-glow {
          animation: pulse-glow 3s ease-in-out infinite;
        }
        
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </section>
  );
};

export default RevenueSection;