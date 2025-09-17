import React from 'react';
import { Rocket, Globe, TrendingUp, Zap } from 'lucide-react';

const Vision: React.FC = () => {
  const visionPoints = [
    {
      icon: Globe,
      title: "Global Scale Architecture",
      description: "Built for worldwide distribution with multi-region deployment and localization readiness."
    },
    {
      icon: TrendingUp,
      title: "Scalable Growth Framework",
      description: "Design system and infrastructure prepared to handle exponential user growth and feature expansion."
    },
    {
      icon: Zap,
      title: "Innovation Pipeline",
      description: "Future-ready foundation supporting AI integration, advanced analytics, and emerging technologies."
    }
  ];

  return (
    <section className="relative py-32 px-6 z-10">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Future Vision
            </span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center mb-20">
          <div className="space-y-8">
            <div className="space-y-6">
              <p className="text-2xl font-light text-gray-200 leading-relaxed">
                This wasn't just about building a landing page. It was about creating the foundation 
                for a unicorn SaaS brand.
              </p>
              
              <p className="text-xl text-gray-300 leading-relaxed">
                The design system and product storytelling are ready to evolve into a global-scale platform, 
                supporting everything from Series A presentations to enterprise sales decks, 
                from mobile apps to complex B2B integrations.
              </p>
            </div>

            <div className="bg-gradient-to-r from-cyan-500/10 to-purple-500/10 border border-cyan-400/20 rounded-2xl p-6">
              <h3 className="text-xl font-semibold text-white mb-4 flex items-center gap-3">
                <Rocket className="w-6 h-6 text-cyan-400" />
                Unicorn Readiness
              </h3>
              <ul className="space-y-3 text-gray-300">
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-cyan-400 rounded-full"></div>
                  Investor-grade presentation materials
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-purple-400 rounded-full"></div>
                  Enterprise sales enablement tools
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-pink-400 rounded-full"></div>
                  Global market expansion framework
                </li>
                <li className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                  Scalable design system architecture
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            {visionPoints.map((point, index) => (
              <div key={index} className="group bg-gradient-to-br from-gray-900/80 to-slate-900/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-6 hover:border-gray-600/50 transition-all duration-500">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-cyan-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-cyan-400/30 group-hover:scale-110 transition-transform duration-300">
                    <point.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  
                  <div className="flex-1">
                    <h4 className="text-lg font-semibold text-white mb-2 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                      {point.title}
                    </h4>
                    <p className="text-gray-400 leading-relaxed">
                      {point.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Timeline Roadmap */}
        <div className="bg-gradient-to-br from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-3xl p-12">
          <h3 className="text-3xl font-bold text-center text-white mb-12">Scaling Roadmap</h3>
          
          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-2xl flex items-center justify-center border border-cyan-400/30 mx-auto">
                <span className="text-2xl font-bold text-cyan-400">1</span>
              </div>
              <h4 className="text-xl font-semibold text-white">Foundation Phase</h4>
              <p className="text-gray-400">MVP to Product-Market Fit</p>
              <div className="text-sm text-cyan-300">0-100k users</div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500/20 to-violet-500/20 rounded-2xl flex items-center justify-center border border-purple-400/30 mx-auto">
                <span className="text-2xl font-bold text-purple-400">2</span>
              </div>
              <h4 className="text-xl font-semibold text-white">Growth Phase</h4>
              <p className="text-gray-400">Series A to B Scaling</p>
              <div className="text-sm text-purple-300">100k-1M users</div>
            </div>
            
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-gradient-to-br from-pink-500/20 to-rose-500/20 rounded-2xl flex items-center justify-center border border-pink-400/30 mx-auto">
                <span className="text-2xl font-bold text-pink-400">3</span>
              </div>
              <h4 className="text-xl font-semibold text-white">Unicorn Phase</h4>
              <p className="text-gray-400">Global Market Leadership</p>
              <div className="text-sm text-pink-300">1M+ users</div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-lg text-gray-300 italic">
              "Every pixel, every interaction, every strategic decision was made with unicorn potential in mind."
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;