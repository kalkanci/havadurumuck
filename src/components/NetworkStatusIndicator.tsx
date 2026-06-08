import React from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] bg-red-600 text-white px-4 py-2 flex items-center justify-center gap-2 shadow-lg animate-slide-down">
      <WifiOff size={16} className="animate-pulse" />
      <span className="text-sm font-bold tracking-wide">
        İnternet bağlantısı yok. Çevrimdışı modda çalışıyorsunuz.
      </span>
    </div>
  );
};

export default NetworkStatusIndicator;
