import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { authService } from 'services/authService';

const PrivateRoute: React.FC = () => {
  if (!authService.isAuthenticated()) {
    return <Navigate to="/login" replace />;
  }
  return <Outlet />;
};

export default PrivateRoute;
