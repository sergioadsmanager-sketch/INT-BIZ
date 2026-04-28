import { useEffect } from 'react';
import { useLocation } from 'wouter';

declare global {
  interface Window {
    fbq?: (...args: any[]) => void;
  }
}

export default function usePageTracking() {
  const [location] = useLocation();

  useEffect(() => {
    if (typeof window !== 'undefined' && window.fbq) {
      window.fbq('track', 'PageView');
    }
  }, [location]);
}
