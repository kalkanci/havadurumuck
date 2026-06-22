import React from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] p-3 bg-red-500/90 backdrop-blur-md shadow-lg shadow-red-900/20 border-b border-red-500/50 transition-all duration-300 transform translate-y-0">
      <div className="max-w-md mx-auto flex items-center justify-center gap-2 text-white">
        <WifiOff size={18} className="animate-pulse" />
        <span className="text-sm font-medium">İnternet bağlantısı yok. Çevrimdışı moddasınız.</span>
      </div>
    </div>
  );
};

export default NetworkStatusIndicator;
