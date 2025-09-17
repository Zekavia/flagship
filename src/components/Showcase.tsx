import React from 'react';
import { ExternalLink, Smartphone, Monitor, Tablet } from 'lucide-react';

const MockupCard: React.FC<{
  title: string;
  description: string;
  type: 'desktop' | 'mobile' | 'tablet';
  link: string;
}> = ({ title, description, type, link }) => {
  const icons = {
    desktop: Monitor,
    mobile: Smartphone,
    tablet: Tablet
  };
  
  const IconComponent = icons[type];
  
  return (
    <div className="group relative bg-gradient-to-br from-gray-900/80 to-slate-900/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl overflow-hidden hover:border-gray-600/50 transition-all duration-500 hover:transform hover:scale-105">
      {/* Mockup Content */}
      <div className="aspect-video bg-gradient-to-br from-slate-800 to-slate-900 p-8 relative overflow-hidden">
        {type === 'desktop' && (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg h-full relative">
            <div className="bg-black rounded-lg p-4 h-full">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded h-full relative overflow-hidden">
                {/* Dashboard mockup content */}
                <div className="absolute inset-0 p-3 space-y-2">
                  <div className="flex justify-between items-center">
                    <div className="w-6 h-6 bg-gradient-to-br from-cyan-400 to-purple-500 rounded"></div>
                    <div className="flex gap-1">
                      <div className="w-1 h-1 bg-green-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-yellow-400 rounded-full"></div>
                      <div className="w-1 h-1 bg-red-400 rounded-full"></div>
                    </div>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <div className="bg-gradient-to-br from-cyan-500/30 to-purple-500/30 h-12 rounded border border-cyan-400/30"></div>
                    <div className="bg-gradient-to-br from-purple-500/30 to-pink-500/30 h-12 rounded border border-purple-400/30"></div>
                    <div className="bg-gradient-to-br from-pink-500/30 to-cyan-500/30 h-12 rounded border border-pink-400/30"></div>
                  </div>
                  <div className="bg-gray-800/50 rounded h-16"></div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {type === 'mobile' && (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl h-full w-24 mx-auto relative">
            <div className="bg-black rounded-xl p-2 h-full m-2">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded h-full relative overflow-hidden">
                <div className="absolute inset-0 p-2 space-y-2 text-center">
                  <div className="w-4 h-4 mx-auto bg-gradient-to-br from-cyan-400 to-purple-500 rounded"></div>
                  <div className="text-xs text-white">Onboarding</div>
                  <div className="space-y-1">
                    <div className="w-full h-0.5 bg-cyan-400 rounded"></div>
                    <div className="w-3/4 h-0.5 bg-purple-400/50 rounded mx-auto"></div>
                    <div className="w-1/2 h-0.5 bg-gray-400/30 rounded mx-auto"></div>
                  </div>
                  <div className="text-xs text-green-400">Step 2/3</div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {type === 'tablet' && (
          <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl h-full w-32 mx-auto relative">
            <div className="bg-black rounded-lg p-3 h-full m-2">
              <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded h-full relative overflow-hidden">
                <div className="absolute inset-0 p-2">
                  <div className="grid grid-cols-2 gap-1 h-full">
                    <div className="bg-gradient-to-br from-cyan-500/40 to-purple-500/40 rounded border border-cyan-400/40"></div>
                    <div className="bg-gradient-to-br from-purple-500/40 to-pink-500/40 rounded border border-purple-400/40"></div>
                    <div className="bg-gradient-to-br from-pink-500/40 to-cyan-500/40 rounded border border-pink-400/40"></div>
                    <div className="bg-gradient-to-br from-cyan-500/40 to-pink-500/40 rounded border border-cyan-400/40"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
        
        {/* Floating glow effect */}
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 opacity-0 group-hover:opacity-50 transition-opacity duration-500 rounded-lg"></div>
      </div>
      
      {/* Content */}
      <div className="p-6">
        <div className="flex items-center gap-3 mb-3">
          <IconComponent className="w-5 h-5 text-cyan-400" />
          <h3 className="text-xl font-bold text-white group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
            {title}
          </h3>
        </div>
        
        <p className="text-gray-400 mb-6 leading-relaxed">
          {description}
        </p>
        
        <a
          href={link}
          className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 rounded-lg text-cyan-300 hover:bg-gradient-to-r hover:from-cyan-500/30 hover:to-purple-500/30 hover:border-cyan-400/50 transition-all duration-300 group/btn"
        >
          Check Website
          <ExternalLink className="w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
        </a>
      </div>
      
      {/* Hover glow effect */}
      <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 opacity-0 group-hover:opacity-20 blur transition-opacity duration-500 rounded-2xl -z-10"></div>
    </div>
  );
};

const Showcase: React.FC = () => {
  const projects = [
    {
      title: "SaaS Dashboard",
      description: "Real-time analytics dashboard with predictive insights, customizable widgets, and enterprise-grade performance monitoring.",
      type: "desktop" as const,
      link: "/dashboard-demo"
    },
    {
      title: "Mobile Onboarding",
      description: "Seamless mobile-first onboarding experience with progressive disclosure and contextual guidance achieving 52% conversion.",
      type: "mobile" as const,
      link: "/mobile-demo"
    },
    {
      title: "Landing Funnel",
      description: "High-converting landing page optimized for multiple user personas with integrated social proof and psychological triggers.",
      type: "tablet" as const,
      link: "/landing-demo"
    }
  ];

  return (
    <section className="relative py-32 px-6 z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Visual Showcase
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Interactive gallery showcasing the complete digital ecosystem designed to scale from startup to unicorn.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mt-8"></div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {projects.map((project, index) => (
            <MockupCard key={index} {...project} />
          ))}
        </div>
        
        {/* Technical Specifications */}
        <div className="bg-gradient-to-br from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-6">Technical Excellence</h3>
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">Responsive</div>
              <div className="text-gray-400 text-sm">Mobile-First Design</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">PWA Ready</div>
              <div className="text-gray-400 text-sm">Progressive Web App</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">A11y</div>
              <div className="text-gray-400 text-sm">WCAG 2.1 Compliant</div>
            </div>
            <div className="space-y-2">
              <div className="text-2xl font-bold bg-gradient-to-r from-green-400 to-cyan-400 bg-clip-text text-transparent">98/100</div>
              <div className="text-gray-400 text-sm">Lighthouse Score</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;