import React from 'react';
import { Link } from 'react-router-dom';
import { APP_TITLE } from '../../const/common/common';

export const Header: React.FC = () => {
  return (
    <header className="app-header">
      <div className="app-header-inner">
        <Link to="/" className="app-title-link">
          <h1 className="app-title">{APP_TITLE}</h1>
        </Link>
      </div>
    </header>
  );
};