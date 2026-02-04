import { useLocation, useNavigate } from "react-router-dom";
import { ROUTES } from "./routes.config";
import { useEffect } from "react";
import { useAuth } from "../features/auth/hooks/useAuth";

interface PrivateRouteProps {
  children: React.ReactNode;
  requiredRoles?: string[];
  redirectTo?: string;
}

const PrivateRoute: React.FC<PrivateRouteProps> = ({
  children,
  requiredRoles = [],
  redirectTo = ROUTES.LOGIN,
}) => {
    const location = useLocation();
    const navigate = useNavigate();

    const { isAuthenticated, user, isLoading } = useAuth();

    console.log("PrivateRoute - isAuthenticated:", isAuthenticated);
    console.log("PrivateRoute - user:", user);

    useEffect(() => {
      if (!isAuthenticated || !user) {
        // Redirect to login if not authenticated
        navigate(redirectTo, { state: { from: location }, replace: true });
        return;
      }

      if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
          // Redirect to home if user does not have required roles
          navigate(ROUTES.HOME, { state: { from: location }, replace: true });
          return;
      }
    }, [isAuthenticated, user, requiredRoles, navigate, location, redirectTo]);
    
    // Show loading state after hooks
    if (isLoading) {
      return <div>Loading...</div>;
    }

    // Show loading while redirecting
    if (!isAuthenticated || !user) {
      return <div>Redirecting...</div>;
    }

    // Check role permissions
    if (requiredRoles.length > 0 && !requiredRoles.includes(user.role)) {
      return <div>Unauthorized...</div>;
    }

    return <>{children}</>;
};

export default PrivateRoute;