import { useAuth } from '@/context/AuthContext';
import { Navigate, Outlet } from 'react-router-dom';
import Header from './Header';
import Loader from './ui/loader';

const ProtectedRoute = () => {
  const { isAuthenticated, loading } = useAuth();

  if (loading) return <Loader />;

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <>
      <Header />
      <div className="max-w-[1200px] mx-auto lg:my-4 flex flex-col lg:flex-row justify-between items-start lg:items-center lg:mt-8 gap-4 px-4">
        <Outlet />
      </div>
    </>
  );
};

export default ProtectedRoute;
