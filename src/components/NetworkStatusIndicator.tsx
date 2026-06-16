import React from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] bg-red-500/90 backdrop-blur-sm text-white px-4 py-2 flex items-center justify-center gap-2 text-sm font-medium shadow-lg transition-transform animate-slideDown">
      <WifiOff size={16} />
      <span>İnternet bağlantısı yok. Çevrimdışı moddasınız.</span>
    </div>
  );
};

export default NetworkStatusIndicator;
