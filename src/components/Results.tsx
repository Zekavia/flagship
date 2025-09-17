import React, { useEffect, useRef, useState } from 'react';
import { TrendingUp, Users, DollarSign, Award } from 'lucide-react';

const AnimatedCounter: React.FC<{ end: number; suffix?: string; prefix?: string }> = ({ 
  end, 
  suffix = '', 
  prefix = '' 
}) => {
  const [count, setCount] = useState(0);
  const countRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.5 }
    );

    if (countRef.current) {
      observer.observe(countRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000;
    const startTime = Date.now();
    const startValue = 0;

    const animateCount = () => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      const currentCount = Math.floor(easeOutQuart * (end - startValue) + startValue);
      
      setCount(currentCount);

      if (progress < 1) {
        requestAnimationFrame(animateCount);
      }
    };

    animateCount();
  }, [isVisible, end]);

  return (
    <div ref={countRef} className="text-4xl font-bold">
      {prefix}{count.toLocaleString()}{suffix}
    </div>
  );
};

const Results: React.FC = () => {
  const results = [
    {
      icon: TrendingUp,
      value: 420,
      suffix: '%',
      prefix: '+',
      label: 'User Signups in 90 Days',
      description: 'Exponential growth through optimized funnels',
      color: 'from-cyan-400 to-blue-500'
    },
    {
      icon: Users,
      value: 55,
      suffix: '%',
      prefix: '+',
      label: 'Retention Rate',
      description: 'Improved user engagement and satisfaction',
      color: 'from-purple-400 to-violet-500'
    },
    {
      icon: DollarSign,
      value: 1.2,
      suffix: 'M',
      prefix: '€',
      label: 'ARR Potential Year One',
      description: 'Projected annual recurring revenue',
      color: 'from-green-400 to-emerald-500'
    },
    {
      icon: Award,
      value: 1,
      suffix: '',
      prefix: 'Series A ',
      label: 'Funding Ready',
      description: 'Investor-grade presentation and metrics',
      color: 'from-yellow-400 to-orange-500'
    }
  ];

  return (
    <section className="relative py-32 px-6 z-10">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-20">
          <h2 className="text-5xl font-bold mb-8">
            <span className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
              Transformational Results
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Within 90 days, the project delivered measurable outcomes that positioned the startup for rapid scaling and investment readiness.
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-cyan-400 to-purple-400 mx-auto mt-8"></div>
        </div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-4 gap-8 mb-20">
          {results.map((result, index) => (
            <div
              key={index}
              className="group relative bg-gradient-to-br from-gray-900/80 to-slate-900/80 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8 text-center hover:border-gray-600/50 transition-all duration-500 hover:transform hover:scale-105"
            >
              <div className="absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500 rounded-2xl"
                   style={{background: `linear-gradient(135deg, ${result.color.split(' ')[1]}, ${result.color.split(' ')[3]})`}}></div>
              
              <div className={`w-16 h-16 bg-gradient-to-br ${result.color.replace('400', '500/20').replace('500', '500/20')} rounded-2xl flex items-center justify-center border border-gray-600/30 mx-auto mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <result.icon className="w-8 h-8 text-white" />
              </div>
              
              <div className={`bg-gradient-to-r ${result.color} bg-clip-text text-transparent mb-2`}>
                <AnimatedCounter 
                  end={result.value} 
                  suffix={result.suffix} 
                  prefix={result.prefix}
                />
              </div>
              
              <h3 className="text-lg font-semibold text-white mb-3">
                {result.label}
              </h3>
              
              <p className="text-gray-400 text-sm leading-relaxed">
                {result.description}
              </p>
              
              {/* Hover glow effect */}
              <div className="absolute -inset-0.5 bg-gradient-to-r opacity-0 group-hover:opacity-20 blur transition-opacity duration-500 rounded-2xl -z-10"
                   style={{background: `linear-gradient(135deg, ${result.color.split(' ')[1]}, ${result.color.split(' ')[3]})`}}></div>
            </div>
          ))}
        </div>

        {/* Achievement Timeline */}
        <div className="bg-gradient-to-br from-gray-900/50 to-slate-900/50 backdrop-blur-sm border border-gray-700/50 rounded-2xl p-8">
          <h3 className="text-3xl font-bold text-center text-white mb-12">90-Day Success Timeline</h3>
          
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-cyan-400 to-purple-400 rounded-full"></div>
            
            <div className="space-y-16">
              {[
                { day: "Day 30", title: "MVP Launch", desc: "Initial product release with core features" },
                { day: "Day 60", title: "User Traction", desc: "First 10,000 users acquired through optimized funnel" },
                { day: "Day 90", title: "Series A Ready", desc: "Metrics achieved for institutional funding" }
              ].map((milestone, index) => (
                <div key={index} className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                    <div className="bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent text-xl font-bold mb-2">
                      {milestone.day}
                    </div>
                    <h4 className="text-white text-lg font-semibold mb-2">{milestone.title}</h4>
                    <p className="text-gray-400">{milestone.desc}</p>
                  </div>
                  
                  <div className="w-4 h-4 bg-gradient-to-r from-cyan-400 to-purple-400 rounded-full relative z-10"></div>
                  
                  <div className="flex-1"></div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Results;