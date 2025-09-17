import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import DeviceMockup from './DeviceMockup';

const Hero: React.FC = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 z-10">
      <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-cyan-900/20" />
      
      <div className="container mx-auto max-w-7xl grid lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8">
          <div className="inline-block">
            <span className="px-6 py-3 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-cyan-400/30 rounded-full text-cyan-300 text-sm font-medium backdrop-blur-sm">
              ✨ Flagship Case Study
            </span>
          </div>
          
          <h1 className="text-6xl lg:text-7xl font-bold leading-tight">
            <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
              From Vision
            </span>
            <br />
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              to Unicorn
            </span>
          </h1>
          
          <p className="text-xl text-gray-300 leading-relaxed max-w-2xl">
            A MicroSaaS digital experience built for scale, trust, and growth. 
            Transforming visionary ideas into market-leading products that attract users, investors, and opportunities.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6">
            <a
              href="/demo"
              className="group px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-xl font-semibold text-white hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center gap-3 transform hover:scale-105"
            >
              <Play className="w-5 h-5 group-hover:animate-pulse" />
              View Live Demo
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
            
            <a
              href="#case-study"
              className="group px-8 py-4 border border-cyan-400/50 rounded-xl font-semibold text-cyan-300 hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300 flex items-center justify-center gap-3 backdrop-blur-sm"
            >
              Explore the Case Study
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
        
        <div className="relative">
          <DeviceMockup />
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-full blur-xl animate-pulse" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-2xl animate-pulse delay-1000" />
    </section>
  );
};

export default Hero;