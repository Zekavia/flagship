import React from 'react';

const DeviceMockup: React.FC = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Main Laptop */}
      <div className="relative transform rotate-12 hover:rotate-6 transition-transform duration-700 group">
        <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg p-4 shadow-2xl border border-gray-700">
          {/* Screen */}
          <div className="bg-black rounded-lg p-6 shadow-inner">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg h-64 w-96 relative overflow-hidden">
              {/* Dashboard Content */}
              <div className="absolute inset-0 p-4 space-y-3">
                <div className="flex justify-between items-center">
                  <div className="w-8 h-8 bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg"></div>
                  <div className="flex gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                    <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
                    <div className="w-2 h-2 bg-red-400 rounded-full"></div>
                  </div>
                </div>
                
                <div className="grid grid-cols-3 gap-3 mt-6">
                  <div className="bg-gradient-to-br from-cyan-500/20 to-purple-500/20 p-3 rounded-lg border border-cyan-400/30">
                    <div className="text-xs text-cyan-300">Revenue</div>
                    <div className="text-lg font-bold text-white">€127k</div>
                    <div className="text-xs text-green-400">+420%</div>
                  </div>
                  <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 p-3 rounded-lg border border-purple-400/30">
                    <div className="text-xs text-purple-300">Users</div>
                    <div className="text-lg font-bold text-white">50k+</div>
                    <div className="text-xs text-green-400">+55%</div>
                  </div>
                  <div className="bg-gradient-to-br from-pink-500/20 to-cyan-500/20 p-3 rounded-lg border border-pink-400/30">
                    <div className="text-xs text-pink-300">Growth</div>
                    <div className="text-lg font-bold text-white">1.2M</div>
                    <div className="text-xs text-green-400">ARR</div>
                  </div>
                </div>
                
                <div className="mt-4 bg-gray-800/50 rounded-lg p-3">
                  <div className="flex justify-between text-xs text-gray-400 mb-2">
                    <span>Performance</span>
                    <span>94%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div className="bg-gradient-to-r from-cyan-400 to-purple-500 h-2 rounded-full" style={{width: '94%'}}></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          {/* Keyboard */}
          <div className="mt-2 bg-gray-700 rounded-lg p-2 h-8"></div>
        </div>
      </div>

      {/* Floating Mobile */}
      <div className="absolute -right-20 -top-10 transform -rotate-12 hover:rotate-0 transition-transform duration-700 group opacity-80 hover:opacity-100">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-2 shadow-2xl border border-gray-600 w-32">
          <div className="bg-black rounded-xl p-3 h-56">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-lg h-full w-full p-2">
              <div className="text-center space-y-2">
                <div className="w-6 h-6 mx-auto bg-gradient-to-br from-cyan-400 to-purple-500 rounded-lg"></div>
                <div className="text-xs text-white font-semibold">SaaSPro</div>
                <div className="space-y-1">
                  <div className="w-full h-1 bg-cyan-400/50 rounded"></div>
                  <div className="w-3/4 h-1 bg-purple-400/50 rounded mx-auto"></div>
                  <div className="w-1/2 h-1 bg-pink-400/50 rounded mx-auto"></div>
                </div>
                <div className="text-xs text-green-400">+52% Conversion</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating Tablet */}
      <div className="absolute -left-16 top-16 transform rotate-6 hover:-rotate-3 transition-transform duration-700 group opacity-60 hover:opacity-100">
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl p-3 shadow-2xl border border-gray-600 w-40">
          <div className="bg-black rounded-lg p-2 h-32">
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded h-full w-full p-2">
              <div className="grid grid-cols-2 gap-1 h-full">
                <div className="bg-gradient-to-br from-cyan-500/30 to-purple-500/30 rounded border border-cyan-400/30"></div>
                <div className="bg-gradient-to-br from-purple-500/30 to-pink-500/30 rounded border border-purple-400/30"></div>
                <div className="bg-gradient-to-br from-pink-500/30 to-cyan-500/30 rounded border border-pink-400/30"></div>
                <div className="bg-gradient-to-br from-cyan-500/30 to-pink-500/30 rounded border border-cyan-400/30"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      </div>
    </div>
  );
};

export default DeviceMockup;