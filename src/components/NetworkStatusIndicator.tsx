import React from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] bg-red-600/90 backdrop-blur-sm text-white px-4 py-2 flex items-center justify-center gap-2 shadow-md animate-fade-in-up border-b border-red-500">
      <WifiOff size={18} className="animate-pulse" />
      <span className="text-sm font-bold tracking-wide">
        İnternet bağlantısı koptu. Çevrimdışı moddasınız.
      </span>
    </div>
  );
};

export default NetworkStatusIndicator;
