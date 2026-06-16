import React from 'react';
import { CloudSun, Navigation } from 'lucide-react';

const SplashScreen: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[999] bg-black flex flex-col items-center justify-center text-white p-6">
      <div className="relative mb-8">
        <div className="w-24 h-24 bg-blue-500/20 rounded-full animate-ping absolute inset-0"></div>
        <div className="w-24 h-24 bg-zinc-900 rounded-full flex items-center justify-center relative z-10 shadow-2xl border border-white/10">
          <CloudSun size={48} className="text-blue-500" />
        </div>
      </div>

      <h1 className="text-3xl font-bold tracking-tight mb-2">Atmosfer AI</h1>

      <div className="flex items-center gap-2 text-zinc-400 text-sm font-medium animate-pulse">
        <Navigation size={16} className="animate-bounce" />
        <span>Konum Bekleniyor...</span>
      </div>
    </div>
  );
};

export default SplashScreen;
