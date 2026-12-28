import { Navigate } from "react-router-dom";
import type { ReactNode } from "react";

interface RouteGuardProps {
  isAllowed: boolean;
  redirectTo: string;
  children: ReactNode;
}

function RouteGuard({ isAllowed, redirectTo, children }: RouteGuardProps) {
  if (!isAllowed) {
    return <Navigate to={redirectTo} replace />;
  }

  return <>{children}</>;
}

export default RouteGuard;