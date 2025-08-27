import React, { useState, useEffect } from 'react';

const Logo = () => (
  <div className="flex items-center space-x-3 group">
    <div className="relative">
      <div className="w-10 h-10 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-500/25 group-hover:scale-110 transition-all duration-500">
        <span className="text-white font-black text-lg">D</span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-violet-600 rounded-xl opacity-0 group-hover:opacity-100 transition-all duration-500 blur-sm"></div>
    </div>
    <span className="text-2xl font-black text-slate-800 tracking-tight group-hover:text-slate-900 transition-colors duration-300">
      due Health
    </span>
  </div>
);

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [floatingElements, setFloatingElements] = useState([]);

  // Generate floating background elements
  useEffect(() => {
    const elements = Array.from({ length: 15 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      delay: Math.random() * 5
    }));
    setFloatingElements(elements);
  }, []);

  const footerLinks = {
    product: [
      { name: 'Features', href: '#solution' },
      { name: 'Pricing', href: '#contact' },
      { name: 'Security', href: '#privacy' },
      { name: 'Integrations', href: '#solution' }
    ],
    company: [
      { name: 'About', href: '#vision' },
      { name: 'Careers', href: '#contact' },
      { name: 'Blog', href: '#' },
      { name: 'Press', href: '#' }
    ],
    resources: [
      { name: 'Documentation', href: '#' },
      { name: 'Help Center', href: '#contact' },
      { name: 'Case Studies', href: '#revenue' },
      { name: 'API', href: '#' }
    ],
    legal: [
      { name: 'Privacy Policy', href: '#privacy' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Cookie Policy', href: '#' },
      { name: 'HIPAA Compliance', href: '#' }
    ]
  };

  const socialLinks = [
    {
      name: 'Twitter',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
        </svg>
      ),
      gradient: 'from-blue-400 to-cyan-500'
    },
    {
      name: 'LinkedIn',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
        </svg>
      ),
      gradient: 'from-blue-600 to-indigo-600'
    },
    {
      name: 'GitHub',
      href: '#',
      icon: (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
        </svg>
      ),
      gradient: 'from-slate-600 to-slate-800'
    }
  ];

  return (
    <footer 
      className="bg-gradient-to-br from-slate-50 via-white to-blue-50/30 relative overflow-hidden"
      style={{ fontFamily: "'Inter', 'SF Pro Display', -apple-system, BlinkMacSystemFont, sans-serif" }}
    >
      {/* Animated Background Elements */}
      <div className="absolute inset-0">
        {/* Gradient Orbs */}
        <div className="absolute -top-32 -left-32 w-64 h-64 bg-gradient-to-r from-blue-400/10 to-purple-400/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute -bottom-32 -right-32 w-80 h-80 bg-gradient-to-r from-emerald-400/10 to-cyan-400/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating Elements */}
        {floatingElements.map((el) => (
          <div
            key={el.id}
            className="absolute w-1 h-1 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full opacity-20"
            style={{
              left: `${el.x}%`,
              top: `${el.y}%`,
              animation: `float ${6 + el.delay}s ease-in-out infinite`,
              animationDelay: `${el.delay}s`
            }}
          />
        ))}
        
        {/* Subtle Mesh Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-transparent via-blue-50/30 to-purple-50/20"></div>
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Main Footer Content */}
        <div className="py-20 border-b border-slate-200/50">
          <div className="grid lg:grid-cols-6 gap-12">
            {/* Premium Brand Column */}
            <div className="lg:col-span-2">
              <div className="mb-8">
                <Logo />
              </div>
              <p className="text-slate-600 leading-relaxed mb-10 max-w-md font-light text-lg tracking-wide">
                Revolutionary revenue cycle intelligence helping medical practices recover 
                millions in missed payments without changing systems or adding staff.
              </p>
              
              {/* Enhanced Social Links */}
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className="group relative w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500 hover:scale-110"
                    aria-label={social.name}
                  >
                    <div className={`absolute inset-0 bg-gradient-to-r ${social.gradient} rounded-2xl opacity-10 group-hover:opacity-100 transition-all duration-500`}></div>
                    <div className="absolute inset-0 bg-white/80 rounded-2xl shadow-lg shadow-slate-200/50 group-hover:shadow-xl transition-all duration-500"></div>
                    <div className="relative z-10 text-slate-600 group-hover:text-white transition-all duration-300">
                      {social.icon}
                    </div>
                    {/* Hover Glow Effect */}
                    <div className={`absolute inset-0 bg-gradient-to-r ${social.gradient} rounded-2xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-500`}></div>
                  </a>
                ))}
              </div>
            </div>

            {/* Enhanced Links Columns */}
            {Object.entries(footerLinks).map(([category, links], categoryIndex) => (
              <div key={category} className="space-y-6">
                <h3 className="font-bold text-slate-800 mb-8 text-lg tracking-wide capitalize">
                  {category}
                </h3>
                <ul className="space-y-4">
                  {links.map((link, index) => (
                    <li key={index}>
                      <a
                        href={link.href}
                        className="group relative text-slate-600 hover:text-slate-800 transition-all duration-300 font-medium tracking-wide inline-block"
                      >
                        <span className="relative z-10">{link.name}</span>
                        <span className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-blue-500 to-purple-500 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left"></span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Premium Newsletter Signup */}
        <div className="py-16 border-b border-slate-200/50">
          <div className="max-w-3xl mx-auto text-center">
            <div className="relative inline-flex items-center justify-center w-16 h-16 mb-8 group">
              <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl opacity-20 group-hover:opacity-30 transition-all duration-500 blur-sm"></div>
              <div className="relative w-12 h-12 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/25">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
            </div>
            
            <h3 className="text-3xl font-bold text-slate-800 mb-6 tracking-tight">Stay Updated</h3>
            <p className="text-slate-600 mb-10 text-lg font-light leading-relaxed tracking-wide">
              Get the latest updates on healthcare revenue management and be the first to know when due Health launches.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-6 py-4 bg-white/80 border border-slate-200 rounded-2xl text-slate-800 placeholder-slate-400 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition-all duration-300 shadow-sm hover:shadow-lg font-medium tracking-wide"
              />
              <button className="group relative bg-gradient-to-r from-blue-600 to-purple-600 text-white px-8 py-4 rounded-2xl font-bold shadow-xl shadow-blue-500/25 hover:shadow-2xl hover:shadow-blue-600/30 hover:scale-105 transition-all duration-500 whitespace-nowrap tracking-wide overflow-hidden">
                <span className="relative z-10 flex items-center space-x-2">
                  <span>Subscribe</span>
                  <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                  </svg>
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-violet-600 opacity-0 group-hover:opacity-100 transition-all duration-500 rounded-2xl"></div>
              </button>
            </div>
          </div>
        </div>

        {/* Premium Bottom Bar */}
        <div className="py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-6 lg:space-y-0">
            <div className="text-slate-500 font-medium tracking-wide">
              © {currentYear} due Health. All rights reserved.
            </div>
            
            <div className="flex items-center space-x-8 text-sm text-slate-500">
              <div className="flex items-center space-x-3 group">
                <span className="text-red-500 text-lg group-hover:scale-110 transition-transform duration-300">❤️</span>
                <span className="font-medium tracking-wide group-hover:text-slate-600 transition-colors duration-300">
                  Made with love for Healthcare
                </span>
              </div>
              
              <div className="flex items-center space-x-3 group">
                <div className="relative">
                  <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-lg shadow-emerald-500/50"></div>
                  <div className="absolute inset-0 w-2.5 h-2.5 bg-emerald-400 rounded-full animate-ping"></div>
                </div>
                <span className="font-medium tracking-wide group-hover:text-slate-600 transition-colors duration-300">
                  All systems operational
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Custom Animations */}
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
        
        @keyframes gradient-shift {
          0%, 100% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;