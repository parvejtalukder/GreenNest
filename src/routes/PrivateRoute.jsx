import React, { useContext } from 'react';
import { Navigate, useLocation } from 'react-router-dom'; 
import { AuthContext } from '../context/AuthContext.jsx/AuthContext';

const PrivateRoute = ({ children }) => {
  const { user, loading } = useContext(AuthContext);
  const location = useLocation();

  if (loading) {
    return <span className='flex justify-center items-center p-10 h-[400px]'><span className="loading loading-bars loading-xl"></span></span>;
  }

  if (!user) {
    return <Navigate state={location?.pathname} to="/login" replace />; 
  }

  return children; 
};

export default PrivateRoute;
