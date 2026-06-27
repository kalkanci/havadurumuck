import React, { useState, useEffect } from 'react';
import { Wifi, WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';
import { createPortal } from 'react-dom';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();
  const [isShowingBackOnline, setIsShowingBackOnline] = useState(false);
  const [hasInitiallyLoaded, setHasInitiallyLoaded] = useState(false);

  useEffect(() => {
    // Prevent showing "Back online" when component first mounts in online state
    if (!hasInitiallyLoaded) {
      setHasInitiallyLoaded(true);
      return;
    }

    if (online) {
      setIsShowingBackOnline(true);
      const timer = setTimeout(() => {
        setIsShowingBackOnline(false);
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [online, hasInitiallyLoaded]);

  if (online && !isShowingBackOnline) return null;

  return createPortal(
    <div className={`fixed top-4 left-1/2 -translate-x-1/2 z-[9999] transition-all duration-300 ${!online ? 'animate-fade-in-down' : 'animate-fade-out-up'}`}>
      <div className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-lg border backdrop-blur-md ${!online ? 'bg-rose-500/90 border-rose-400 text-white' : 'bg-emerald-500/90 border-emerald-400 text-white'}`}>
        {!online ? <WifiOff size={16} /> : <Wifi size={16} />}
        <span className="text-sm font-semibold">
          {!online ? 'İnternet bağlantısı yok' : 'Bağlantı tekrar sağlandı'}
        </span>
      </div>
    </div>,
    document.body
  );
};

export default NetworkStatusIndicator;
