import React from 'react';
import { WifiOff, AlertTriangle } from 'lucide-react';
import { useNetworkStatus } from '../utils/performance';

const NetworkStatusIndicator: React.FC = () => {
  const { online, effectiveType } = useNetworkStatus();

  if (online && effectiveType !== '2g' && effectiveType !== 'slow-2g') {
    return null;
  }

  return (
    <div className="fixed top-0 left-0 right-0 z-[1000] flex justify-center w-full px-4 safe-top mt-2 pointer-events-none transition-all duration-300 animate-fade-in-up">
      <div className="pointer-events-auto w-full max-w-sm">
        {!online ? (
          <div className="bg-red-500/90 backdrop-blur-md border border-red-400/50 text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3">
            <WifiOff size={20} className="shrink-0 animate-pulse" />
            <div className="text-sm font-medium">
              <span className="block font-bold">İnternet Bağlantısı Yok</span>
              <span className="text-red-100 text-xs">Uygulama çevrimdışı modda çalışıyor.</span>
            </div>
          </div>
        ) : (
          <div className="bg-orange-500/90 backdrop-blur-md border border-orange-400/50 text-white px-4 py-3 rounded-2xl shadow-lg flex items-center gap-3">
            <AlertTriangle size={20} className="shrink-0" />
            <div className="text-sm font-medium">
              <span className="block font-bold">Yavaş Bağlantı</span>
              <span className="text-orange-100 text-xs">Veriler yüklenirken gecikme yaşanabilir.</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default NetworkStatusIndicator;
