import React from 'react';
import { useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { clearError404 } from '../../app/statsSlice';
import { NOT_FOUND_UI_TEXT } from '../../const/error/notFound';

export const NotFoundPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleRetry = () => {
    dispatch(clearError404());
    navigate('/', { replace: true });
  };

  return (
    <div className="page-container error-404-page">
      <div className="error-box">
        <h2>{NOT_FOUND_UI_TEXT.heading}</h2>
        <p>
          {NOT_FOUND_UI_TEXT.messageLine1}
          <br />
          {NOT_FOUND_UI_TEXT.messageLine2}
        </p>
        <button type="button" className="btn btn-primary" onClick={handleRetry}>
          {NOT_FOUND_UI_TEXT.retryButton}
        </button>
      </div>
    </div>
  );
};