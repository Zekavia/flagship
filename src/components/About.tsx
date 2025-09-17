import React from 'react';
import { Target, Zap, TrendingUp, Globe } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="case-study" className="relative py-32 px-6 z-10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              The Challenge
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mb-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8">
            <p className="text-xl text-gray-300 leading-relaxed">
              This project was created for a fictional SaaS founder preparing to disrupt the productivity software market. 
              The challenge was complex: build instant trust with users and investors, simplify intricate features, 
              and design a growth funnel that converts visitors into paying customers globally.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-red-400/30">
                  <Target className="w-6 h-6 text-red-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Trust & Credibility Gap</h3>
                  <p className="text-gray-400">New SaaS brands struggle to establish credibility with enterprise customers and investors without proven track records.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-xl flex items-center justify-center border border-yellow-400/30">
                  <Zap className="w-6 h-6 text-yellow-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Complex Feature Communication</h3>
                  <p className="text-gray-400">Translating sophisticated technical capabilities into clear, compelling benefits that resonate with diverse user segments.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500/20 to-cyan-500/20 rounded-xl flex items-center justify-center border border-green-400/30">
                  <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-white mb-2">Conversion Optimization</h3>
                  <p className="text-gray-400">Creating a seamless journey from initial interest to paid subscription across multiple touchpoints and user personas.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="bg-gradient-to-br from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
              <h3 className="text-2xl font-bold text-white mb-6">Project Objectives</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  <span className="text-gray-300">Global market readiness in 90 days</span>
                </div>
                <div className="flex items-center gap-3">
                  <Target className="w-5 h-5 text-purple-400" />
                  <span className="text-gray-300">Series A funding preparation</span>
                </div>
                <div className="flex items-center gap-3">
                  <TrendingUp className="w-5 h-5 text-green-400" />
                  <span className="text-gray-300">400%+ user acquisition growth</span>
                </div>
                <div className="flex items-center gap-3">
                  <Zap className="w-5 h-5 text-yellow-400" />
                  <span className="text-gray-300">Enterprise-grade user experience</span>
                </div>
              </div>
              
              <div className="mt-8 p-4 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/20 rounded-xl">
                <p className="text-cyan-300 text-sm italic">
                  "We needed more than a website – we needed a digital foundation that could scale from startup to unicorn."
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;