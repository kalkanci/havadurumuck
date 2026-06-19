import React from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed bottom-24 left-1/2 -translate-x-1/2 z-[100] animate-fade-in-up">
      <div className="bg-red-500/90 backdrop-blur-md text-white px-4 py-2 rounded-full shadow-lg shadow-red-500/20 flex items-center gap-2 border border-red-400/30">
        <WifiOff size={16} className="animate-pulse" />
        <span className="text-sm font-medium">İnternet Bağlantısı Yok</span>
      </div>
    </div>
  );
};

export default NetworkStatusIndicator;
