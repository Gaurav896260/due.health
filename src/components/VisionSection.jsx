// src/components/VisionSection.js
import React, { useState, useEffect } from 'react';
import { DotLottieReact } from '@lottiefiles/dotlottie-react';

const VisionSection = ({ visibleSections }) => {
  const [activeSegment, setActiveSegment] = useState(-1);

  const visionItems = [
    {
      id: 'financial-brain',
      title: 'Financial Brain',
      description: 'Start as your practice\'s complete financial intelligence center',
      icon: 'brain',
      color: 'from-blue-500 to-indigo-600',
      angle: 0
    },
    {
      id: 'workflow-platform',
      title: 'Workflow Platform',
      description: 'Expand to streamline all practice operations',
      icon: 'cog',
      color: 'from-purple-500 to-pink-600',
      angle: 90
    },
    {
      id: 'communications-hub',
      title: 'Communications Hub',
      description: 'Integrate all practice communications in one place',
      icon: 'chat',
      color: 'from-green-500 to-teal-600',
      angle: 180
    },
    {
      id: 'patient-engagement',
      title: 'Patient Engagement',
      description: 'Complete the circle with comprehensive patient interaction tools',
      icon: 'users',
      color: 'from-orange-500 to-red-600',
      angle: 270
    }
  ];

  useEffect(() => {
    if (visibleSections.has('vision')) {
      // Sequential segment animation with faster timing
      visionItems.forEach((_, index) => {
        const timer = setTimeout(() => setActiveSegment(index), 300 + (index * 250));
        return () => clearTimeout(timer);
      });
    }
  }, [visibleSections, visionItems.length]); // Added visionItems.length to dependency array

  const IconComponent = ({ iconType, className }) => {
    const icons = {
      brain: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
        </svg>
      ),
      cog: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      ),
      chat: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
        </svg>
      ),
      users: (
        <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
        </svg>
      )
    };
    
    return icons[iconType] || icons.brain;
  };

  return (
    <section data-section="vision" className="py-20 bg-gradient-to-br from-white via-slate-50/30 to-white relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-10 right-10 w-72 h-72 bg-gradient-to-br from-teal-200/20 to-cyan-200/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-gradient-to-tr from-indigo-200/15 to-purple-200/15 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        {/* Header */}
        <div className={`mb-16 text-center transition-all duration-800 ${
          visibleSections.has('vision') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl md:text-5xl font-black bg-gradient-to-r from-slate-800 via-slate-700 to-slate-800 bg-clip-text text-transparent mb-4 tracking-tight">
            Our Vision
          </h2>
          <p className="text-lg text-slate-600 font-medium max-w-2xl mx-auto">
            Building the future of healthcare revenue management
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Lottie Animation Container - Now on the left */}
          <div className="relative order-2 lg:order-1 -mt-28 lg:-mt-88 flex justify-center items-center"> {/* Added flex and justify-center for centering */}
            <div className={`transition-all duration-1000 ease-out ${
              visibleSections.has('vision') ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
            }`}>
              {/* Lottie Animation */}
              <div className="w-full h-full max-w-lg lg:max-w-xl aspect-square flex items-center justify-center"> {/* Made it bigger */}
                <DotLottieReact
                  src="https://lottie.host/42dd3778-a705-4b4f-9c96-55c9de66b5f5/RQrnsr3812.lottie"
                  loop
                  autoplay
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>

          {/* Vision Items List - Now on the right */}
          <div className="space-y-6 order-1 lg:order-2">
            {visionItems.map((item, index) => (
              <div
                key={index}
                className={`group transition-all duration-700 ease-out transform ${
                  visibleSections.has('vision') ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12'
                }`}
                style={{ transitionDelay: `${(index + 1) * 150}ms` }}
              >
                <div className="flex items-start space-x-4 p-5 rounded-xl hover:bg-gradient-to-r hover:from-slate-50/80 hover:to-white transition-all duration-300 hover:scale-[1.02] hover:shadow-xl group cursor-pointer">
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${item.color} p-0.5 flex-shrink-0 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <div className="w-full h-full bg-white rounded-xl flex items-center justify-center group-hover:bg-transparent transition-all duration-300">
                      <IconComponent iconType={item.icon} className="w-6 h-6 text-slate-600 group-hover:text-white transition-all duration-300" />
                    </div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-xl font-bold text-slate-800 mb-2 group-hover:bg-gradient-to-r group-hover:from-slate-800 group-hover:to-slate-600 group-hover:bg-clip-text group-hover:text-transparent transition-all duration-300 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-slate-600 leading-relaxed group-hover:text-slate-700 transition-colors duration-300 font-medium">
                      {item.description}
                    </p>
                  </div>
                  
                  {/* Progress Indicator */}
                  <div className={`w-2.5 h-2.5 rounded-full transition-all duration-500 ${
                    activeSegment >= index 
                      ? `bg-gradient-to-r ${item.color} opacity-100 scale-100 animate-pulse` 
                      : 'bg-slate-300 opacity-40 scale-75'
                  }`}></div>
                </div>
              </div>
            ))}
            
            {/* CTA Section */}
            <div className={`mt-8 p-6 bg-gradient-to-r from-teal-50 via-cyan-50 to-teal-50 rounded-xl border border-teal-200/50 transition-all duration-1000 delay-1200 hover:shadow-lg hover:scale-[1.01] ${
              visibleSections.has('vision') ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
            }`}>
              <h4 className="text-lg font-bold text-slate-800 mb-3 tracking-tight">Ready to be part of the vision?</h4>
              <p className="text-slate-600 mb-5 font-medium">Join us in revolutionizing healthcare revenue management.</p>
              <button className="bg-gradient-to-r from-teal-600 via-teal-500 to-cyan-600 text-white px-6 py-2.5 rounded-lg font-semibold hover:shadow-xl hover:scale-105 hover:from-teal-500 hover:to-cyan-500 transition-all duration-300 tracking-wide">
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VisionSection;