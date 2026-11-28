import { useNetworkStatus } from '../hooks/useNetworkStatus';
import { Wifi, WifiOff } from 'lucide-react';

export default function NetworkIndicator() {
  const { isOnline, showOfflineToast, showOnlineToast } = useNetworkStatus();

  return (
    <>
      {/* Status pill in header */}
      <div className="flex items-center gap-2">
        <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-300 ${
          isOnline
            ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
            : 'bg-amber-500/10 text-amber-400 border border-amber-500/20'
        }`}>
          <span className={`relative flex h-2 w-2`}>
            <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${
              isOnline ? 'bg-emerald-400' : 'bg-amber-400'
            }`} />
            <span className={`relative inline-flex rounded-full h-2 w-2 ${
              isOnline ? 'bg-emerald-500' : 'bg-amber-500'
            }`} />
          </span>
          {isOnline ? (
            <><Wifi className="w-3 h-3" /> Online</>
          ) : (
            <><WifiOff className="w-3 h-3" /> Offline</>
          )}
        </div>
      </div>

      {/* Toast notifications */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-3">
        {showOfflineToast && (
          <div className="animate-slide-up bg-zinc-800/90 backdrop-blur-xl border border-amber-500/20 rounded-xl px-5 py-3 shadow-2xl shadow-black/50 flex items-center gap-3">
            <WifiOff className="w-5 h-5 text-amber-400 shrink-0" />
            <div>
              <p className="text-zinc-100 text-sm font-medium">You're offline</p>
              <p className="text-zinc-400 text-xs">Changes are saved locally and will sync when you reconnect</p>
            </div>
          </div>
        )}
        {showOnlineToast && (
          <div className="animate-slide-up bg-zinc-800/90 backdrop-blur-xl border border-emerald-500/20 rounded-xl px-5 py-3 shadow-2xl shadow-black/50 flex items-center gap-3">
            <Wifi className="w-5 h-5 text-emerald-400 shrink-0" />
            <div>
              <p className="text-zinc-100 text-sm font-medium">Back online</p>
              <p className="text-zinc-400 text-xs">Your data is syncing with the cloud</p>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
