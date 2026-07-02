import React from 'react';
import { useNetworkStatus } from '../utils/performance';
import { WifiOff } from 'lucide-react';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();

  if (online) return null;

  return (
    <div className="fixed top-0 left-0 right-0 bg-red-500 text-white p-2 flex items-center justify-center z-[1000] text-sm shadow-md animate-in fade-in slide-in-from-top-2">
      <WifiOff size={16} className="mr-2" />
      <span>İnternet bağlantısı yok. Bazı veriler güncel olmayabilir.</span>
    </div>
  );
};

export default NetworkStatusIndicator;
