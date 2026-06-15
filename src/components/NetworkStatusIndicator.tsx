import React from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 w-full z-[9999] bg-red-600/90 text-white p-2 flex items-center justify-center gap-2 backdrop-blur-md shadow-lg transform transition-all duration-300">
      <WifiOff size={16} className="animate-pulse" />
      <span className="text-sm font-medium tracking-wide">İnternet Bağlantısı Yok</span>
    </div>
  );
};

export default NetworkStatusIndicator;
