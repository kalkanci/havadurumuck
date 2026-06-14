import React, { useState, useEffect } from 'react';
import { WifiOff } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online } = useNetworkStatus();
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!online) {
      setShow(true);
    } else {
      // Hide the banner shortly after coming back online
      const timer = setTimeout(() => setShow(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [online]);

  if (!show) return null;

  return (
    <div
      className={`fixed top-0 left-0 right-0 z-[1000] p-3 text-center transition-colors duration-500 font-medium flex items-center justify-center gap-2 ${
        online ? 'bg-green-500 text-white' : 'bg-red-500 text-white'
      }`}
    >
      {!online && <WifiOff size={18} />}
      <span>
        {online ? 'İnternet bağlantısı sağlandı.' : 'İnternet bağlantısı koptu. Çevrimdışı moddasınız.'}
      </span>
    </div>
  );
};

export default NetworkStatusIndicator;
