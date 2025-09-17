import React from 'react';
import { Users, BarChart3, Rocket, Shield } from 'lucide-react';

const Features: React.FC = () => {
  const features = [
    {
      icon: Users,
      title: "Frictionless Onboarding Flow",
      description: "A guided signup experience that increased conversion rates by 52% through intelligent progressive disclosure and contextual assistance.",
      color: "from-cyan-500 to-blue-500",
      borderColor: "border-cyan-400/30",
      bgColor: "from-cyan-500/20 to-blue-500/20"
    },
    {
      icon: BarChart3,
      title: "Real-Time Performance Dashboard",
      description: "Elegant analytics panel empowering founders to make data-driven decisions with actionable insights and predictive metrics.",
      color: "from-purple-500 to-violet-500",
      borderColor: "border-purple-400/30",
      bgColor: "from-purple-500/20 to-violet-500/20"
    },
    {
      icon: Rocket,
      title: "High-Converting Landing Funnel",
      description: "Optimized conversion page achieving 38% conversion rate through psychological triggers and compelling social proof integration.",
      color: "from-pink-500 to-rose-500",
      borderColor: "border-pink-400/30",
      bgColor: "from-pink-500/20 to-rose-500/20"
    },
    {
      icon: Shield,
      title: "Scalable & Secure Architecture",
      description: "Built to scale from 100 beta users to 50,000+ global customers with enterprise-grade security and performance optimization.",
      color: "from-green-500 to-emerald-500",
      borderColor: "border-green-400/30",
      bgColor: "from-green-500/20 to-emerald-500/20"
    }
  ];

  return (
    <section className="relative py-32 px-6 z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Solutions & Features
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Every feature was designed with precision to address specific challenges and drive measurable business outcomes.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mt-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900/80 to-slate-900/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 hover:border-gray-600/50 transition-all duration-500 hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl" 
                   style={{background: `linear-gradient(135deg, ${feature.color.split(' ')[1]}, ${feature.color.split(' ')[3]})`}}></div>
              
              <div className={`w-16 h-16 bg-gradient-to-br ${feature.bgColor} rounded-2xl flex items-center justify-center border ${feature.borderColor} mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className="w-8 h-8 text-white" />
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:bg-clip-text transition-all duration-300"
                  style={{backgroundImage: `linear-gradient(135deg, ${feature.color.includes('cyan') ? '#06b6d4, #3b82f6' : feature.color.includes('purple') ? '#8b5cf6, #7c3aed' : feature.color.includes('pink') ? '#ec4899, #f43f5e' : '#10b981, #059669'})`}}>
                {feature.title}
              </h3>
              
              <p className="text-gray-300 leading-relaxed mb-6">
                {feature.description}
              </p>
              
              <div className="flex items-center gap-3 text-sm">
                <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${feature.color} animate-pulse`}></div>
                <span className="text-gray-400">Implementation Complete</span>
              </div>
              
              {/* Hover glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r opacity-0 group-hover:opacity-20 blur transition-opacity duration-500 rounded-2xl -z-10"
                   style={{background: `linear-gradient(135deg, ${feature.color.split(' ')[1]}, ${feature.color.split(' ')[3]})`}}></div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-white mb-4">Technical Excellence</h3>
            <div className="grid md:grid-cols-3 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">99.9%</div>
                <div className="text-gray-400 text-sm">Uptime SLA</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">&lt;100ms</div>
                <div className="text-gray-400 text-sm">Response Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold bg-gradient-to-r from-pink-400 to-cyan-400 bg-clip-text text-transparent">SOC2</div>
                <div className="text-gray-400 text-sm">Compliance</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Features;