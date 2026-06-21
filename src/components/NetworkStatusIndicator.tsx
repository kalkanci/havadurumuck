import React from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) {
    return null;
  }

  return (
    <div className="fixed bottom-20 left-1/2 transform -translate-x-1/2 z-50 bg-red-500 text-white px-4 py-2 rounded-full shadow-lg flex items-center space-x-2 animate-bounce">
      <WifiOff className="w-5 h-5" />
      <span className="text-sm font-medium">İnternet Bağlantısı Yok</span>
    </div>
  );
};

export default NetworkStatusIndicator;
