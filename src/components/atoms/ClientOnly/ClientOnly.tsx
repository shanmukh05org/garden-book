import { ReactNode } from "react";
import { useClientOnly } from "../../../hooks/useClientOnly";

type ClientOnlyProps = {
  children: ReactNode;
  fallback?: ReactNode;
};

/**
 * ClientOnly wrapper component that only renders children on the client side
 * Useful for components that need to avoid SSR hydration issues
 * @param children - Components to render only on client side
 * @param fallback - Optional fallback content to show during SSR (defaults to null)
 */
export const ClientOnly = ({ children, fallback = null }: ClientOnlyProps) => {
  const isClient = useClientOnly();

  if (!isClient) {
    return <>{fallback}</>;
  }

  return <>{children}</>;
};
