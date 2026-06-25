import React, { useEffect, useState } from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();
  const [showIndicator, setShowIndicator] = useState(false);

  useEffect(() => {
    if (!online) {
      setShowIndicator(true);
    } else {
      // Hide after a delay or immediately, let's say immediately for now
      setShowIndicator(false);
    }
  }, [online]);

  if (!showIndicator) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-[1100] flex justify-center w-full animate-fade-in-up">
      <div className="bg-red-500 text-white px-4 py-2 mt-2 mx-4 rounded-xl shadow-lg flex items-center gap-2 max-w-sm w-full">
        <WifiOff size={20} className="animate-pulse" />
        <span className="font-medium text-sm">İnternet bağlantısı yok. Çevrimdışı modda çalışıyorsunuz.</span>
      </div>
    </div>
  );
};

export default NetworkStatusIndicator;
