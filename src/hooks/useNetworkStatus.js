import { useState, useEffect, useCallback } from 'react';

export function useNetworkStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [showOfflineToast, setShowOfflineToast] = useState(false);
  const [showOnlineToast, setShowOnlineToast] = useState(false);

  const handleOnline = useCallback(() => {
    setIsOnline(true);
    setShowOnlineToast(true);
    setTimeout(() => setShowOnlineToast(false), 3000);
  }, []);

  const handleOffline = useCallback(() => {
    setIsOnline(false);
    setShowOfflineToast(true);
    setTimeout(() => setShowOfflineToast(false), 5000);
  }, []);

  useEffect(() => {
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, [handleOnline, handleOffline]);

  return { isOnline, showOfflineToast, showOnlineToast };
}
