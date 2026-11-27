import React from 'react';
import { Navigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { type RootState } from '../../app/store';

interface ProtectedRouteProps {
  requireStarted?: boolean;
  requireTrueEnd?: boolean;
  requireEndOrFailed?: boolean;
  children: React.ReactElement;
}

export const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  requireStarted,
  requireTrueEnd,
  requireEndOrFailed,
  children,
}) => {
  const { isStarted, endStatus, hasFailedOnce } = useSelector(
    (state: RootState) => state.game
  );

  if (requireStarted && !isStarted) {
    return <Navigate to="/" replace />;
  }

  if (requireTrueEnd && endStatus !== 'TRUE_END') {
    return <Navigate to="/" replace />;
  }

  if (
    requireEndOrFailed &&
    endStatus === 'NONE' &&
    !hasFailedOnce
  ) {
    return <Navigate to="/puzzle" replace />;
  }

  return children;
};