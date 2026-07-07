import React, { useState, useEffect } from 'react';
import { WifiOff, Wifi } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';
import { createPortal } from 'react-dom';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();
  const [showRestored, setShowRestored] = useState(false);
  const [wasOffline, setWasOffline] = useState(false);

  useEffect(() => {
    if (!online) {
      setWasOffline(true);
      setShowRestored(false);
    } else if (wasOffline && online) {
      setShowRestored(true);
      const timer = setTimeout(() => {
        setShowRestored(false);
        setWasOffline(false);
      }, 3000); // Hide restored message after 3 seconds
      return () => clearTimeout(timer);
    }
  }, [online, wasOffline]);

  if (online && !showRestored) return null;

  return createPortal(
    <div className="fixed top-0 left-0 right-0 z-[9999] flex justify-center pointer-events-none p-2 pt-safe-top">
      <div
        className={`flex items-center gap-2 px-4 py-2 rounded-full shadow-lg backdrop-blur-md border transition-all duration-500 animate-fade-in-up ${
          !online
            ? 'bg-red-500/90 text-white border-red-400 shadow-red-500/20'
            : 'bg-green-500/90 text-white border-green-400 shadow-green-500/20'
        }`}
      >
        {!online ? (
          <>
            <WifiOff size={16} className="animate-pulse" />
            <span className="text-sm font-bold">İnternet bağlantısı yok</span>
          </>
        ) : (
          <>
            <Wifi size={16} />
            <span className="text-sm font-bold">Bağlantı tekrar sağlandı</span>
          </>
        )}
      </div>
    </div>,
    document.body
  );
};

export default NetworkStatusIndicator;
