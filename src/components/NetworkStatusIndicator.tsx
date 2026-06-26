import React from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[2000] bg-red-600/90 text-white p-2 flex items-center justify-center gap-2 backdrop-blur-md shadow-lg transition-transform duration-300 transform translate-y-0">
      <WifiOff size={16} className="animate-pulse" />
      <span className="text-sm font-semibold">İnternet bağlantınız yok</span>
    </div>
  );
};

export default NetworkStatusIndicator;
