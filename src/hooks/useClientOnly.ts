import { useEffect, useState } from "react";

/**
 * Custom hook that returns true only on the client side
 * Useful for components that need to avoid SSR hydration issues
 */
export const useClientOnly = (): boolean => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  return isClient;
};
