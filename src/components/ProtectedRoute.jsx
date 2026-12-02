import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useMediTrack } from '../context/MediTrackContext';

export function ProtectedRoute({ children }) {
  const { user } = useMediTrack();
  const location = useLocation();

  if (!user || !user.isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location.pathname, authRequired: true }}
      />
    );
  }

  return children;
}
