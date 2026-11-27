import React from 'react';
import {
  COMMON_UI_TEXT,
  CREATOR_TWITTER_HANDLE,
  CREATOR_TWITTER_URL,
} from '../../const/common/common';

export const Footer: React.FC = () => {
  return (
    <footer className="app-footer">
      <p>
        {COMMON_UI_TEXT.footer.creatorLabel}{' '}
        <a
          href={CREATOR_TWITTER_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="footer-link"
        >
          {CREATOR_TWITTER_HANDLE}
        </a>
      </p>
      <small>{COMMON_UI_TEXT.footer.copyright}</small>
    </footer>
  );
};