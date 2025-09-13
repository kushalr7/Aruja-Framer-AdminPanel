import { useAppSelector } from '../../store/hooks';
import { Navigate } from 'react-router-dom';
import { ReactNode, useEffect, useState } from 'react';

interface ProtectedRouteProps {
  children: ReactNode;
}

const ProtectedRoute = ({ children }: ProtectedRouteProps) => {
  const { isLoggedIn, user } = useAppSelector((state) => state.auth);
  const [isChecking, setIsChecking] = useState(true);

  useEffect(() => {
    // wait for redux hydration from localStorage
    const storedUser = localStorage.getItem('user');
    if (storedUser && !user) {
      setTimeout(() => {
        setIsChecking(false);
      }, 100); // delay to allow redux to rehydrate
    } else {
      setIsChecking(false);
    }
  }, [user]);

  if (isChecking) {
    return <div className="text-center mt-10 text-lg">Loading...</div>;
  }

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
};

export default ProtectedRoute;
