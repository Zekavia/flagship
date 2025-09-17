import React from 'react';
import { ArrowRight, MessageCircle, Rocket } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="relative py-32 px-6 z-10">
      <div className="container mx-auto max-w-6xl">
        <div className="relative bg-gradient-to-br from-gray-900/90 to-slate-900/90 backdrop-blur-sm border border-gray-700/50 rounded-3xl overflow-hidden">
          {/* Background Effects */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/10 via-purple-500/10 to-pink-500/10"></div>
          <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-full blur-3xl"></div>
          <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl"></div>
          
          <div className="relative z-10 p-12 lg:p-20 text-center">
            {/* Rocket Icon */}
            <div className="w-20 h-20 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl flex items-center justify-center mx-auto mb-8 animate-pulse">
              <Rocket className="w-10 h-10 text-white" />
            </div>
            
            {/* Headline */}
            <h2 className="text-4xl lg:text-6xl font-bold mb-8">
              <span className="bg-gradient-to-r from-white via-cyan-200 to-purple-300 bg-clip-text text-transparent">
                Ready to Launch
              </span>
              <br />
              <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                Your Unicorn?
              </span>
            </h2>
            
            <p className="text-xl lg:text-2xl text-gray-300 leading-relaxed mb-12 max-w-3xl mx-auto">
              Are you ready to launch your SaaS with a digital presence that attracts users, 
              investors, and opportunities? Transform your vision into a market-leading reality.
            </p>
            
            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-12">
              <a
                href="/build-saas"
                className="group px-10 py-5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl font-bold text-white text-lg hover:shadow-2xl hover:shadow-cyan-500/25 transition-all duration-300 flex items-center gap-4 transform hover:scale-105 min-w-[280px] justify-center"
              >
                <Rocket className="w-6 h-6 group-hover:animate-bounce" />
                Let's Build Your SaaS Today
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </a>
              
              <a
                href="/whatsapp"
                className="group px-10 py-5 border-2 border-cyan-400/50 rounded-2xl font-bold text-cyan-300 text-lg hover:bg-cyan-400/10 hover:border-cyan-400 transition-all duration-300 flex items-center gap-4 backdrop-blur-sm min-w-[280px] justify-center hover:shadow-lg hover:shadow-cyan-500/20"
              >
                <MessageCircle className="w-6 h-6 group-hover:animate-pulse" />
                Talk on WhatsApp
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </a>
            </div>
            
            {/* Trust Indicators */}
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div className="space-y-2">
                <div className="text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
                  €20k+
                </div>
                <p className="text-gray-400">Premium Project Value</p>
              </div>
              
              <div className="space-y-2">
                <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                  90 Days
                </div>
                <p className="text-gray-400">Launch to Series A Ready</p>
              </div>
              
              <div className="space-y-2">
                <div className="text-2xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">
                  Silicon Valley
                </div>
                <p className="text-gray-400">Quality Standards</p>
              </div>
            </div>
          </div>
          
          {/* Floating Particles */}
          <div className="absolute top-10 left-10 w-2 h-2 bg-cyan-400 rounded-full animate-ping"></div>
          <div className="absolute top-20 right-16 w-1 h-1 bg-purple-400 rounded-full animate-ping delay-1000"></div>
          <div className="absolute bottom-16 left-20 w-1 h-1 bg-pink-400 rounded-full animate-ping delay-2000"></div>
          <div className="absolute bottom-20 right-10 w-2 h-2 bg-cyan-400 rounded-full animate-ping delay-3000"></div>
        </div>
      </div>
    </section>
  );
};

export default CTA;