import React from 'react';
import { Quote, Star, Linkedin, Twitter } from 'lucide-react';

const Testimonial: React.FC = () => {
  return (
    <section className="relative py-32 px-6 z-10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Founder's Perspective
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto"></div>
        </div>

        <div className="relative bg-gradient-to-br from-gray-900/80 to-slate-900/80 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-12 lg:p-16">
          {/* Quote Icon */}
          <div className="absolute -top-6 left-1/2 transform -translate-x-1/2">
            <div className="w-12 h-12 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-full flex items-center justify-center">
              <Quote className="w-6 h-6 text-white" />
            </div>
          </div>
          
          {/* Stars */}
          <div className="flex justify-center mb-8">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-6 h-6 text-yellow-400 fill-yellow-400" />
            ))}
          </div>
          
          {/* Testimonial Text */}
          <blockquote className="text-center">
            <p className="text-2xl lg:text-3xl font-light text-gray-100 leading-relaxed mb-8 italic">
              "This design gave us credibility with investors, partners, and customers. 
              We closed our first funding round after launch — because we didn't just look like a startup, 
              we looked like a market leader. The attention to detail and strategic thinking behind every element 
              transformed our entire go-to-market approach."
            </p>
          </blockquote>
          
          {/* Author */}
          <div className="flex items-center justify-center gap-6">
            <div className="w-20 h-20 bg-gradient-to-br from-gray-700 to-gray-800 rounded-full flex items-center justify-center border-2 border-gray-600 relative overflow-hidden">
              {/* Avatar placeholder with initials */}
              <div className="w-full h-full bg-gradient-to-br from-cyan-500 to-purple-500 flex items-center justify-center">
                <span className="text-white font-bold text-xl">MC</span>
              </div>
            </div>
            
            <div className="text-left">
              <h4 className="text-xl font-bold text-white mb-1">Michael Chen</h4>
              <p className="text-cyan-400 font-medium mb-2">Founder & CEO, TechFlow SaaS</p>
              <p className="text-gray-400 text-sm mb-3">Series A - €15M Raised</p>
              
              <div className="flex gap-3">
                <a 
                  href="/linkedin" 
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a 
                  href="/twitter" 
                  className="text-gray-400 hover:text-cyan-400 transition-colors"
                  aria-label="Twitter Profile"
                >
                  <Twitter className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
          
          {/* Background Glow */}
          <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/5 to-purple-500/5 rounded-3xl"></div>
          
          {/* Floating Elements */}
          <div className="absolute -top-4 -left-4 w-24 h-24 bg-gradient-to-br from-cyan-400/20 to-purple-400/20 rounded-full blur-xl animate-pulse"></div>
          <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-xl animate-pulse delay-1000"></div>
        </div>
        
        {/* Additional Context */}
        <div className="mt-16 grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-gradient-to-br from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6">
            <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2">
              €15M
            </div>
            <p className="text-gray-400">Series A Funding Raised</p>
          </div>
          
          <div className="bg-gradient-to-br from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6">
            <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
              3 Months
            </div>
            <p className="text-gray-400">From Launch to Funding</p>
          </div>
          
          <div className="bg-gradient-to-br from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-xl p-6">
            <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent mb-2">
              50k+
            </div>
            <p className="text-gray-400">Active Users Today</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonial;