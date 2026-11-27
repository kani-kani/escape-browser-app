import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { continueFromEndDialog, resetGame } from '../../app/gameSlice';
import { type RootState } from '../../app/store';
import { END_UI_TEXT } from '../../const/end/endUi';
import { EndStorySection } from './EndStorySection';
import { ExplanationAccordion } from './ExplanationAccordion';
import { buildTwitterShareUrl } from './twitterShare';

export const ExplanationPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { shareSnapshot } = useSelector((state: RootState) => state.game);

  const [isEndStoryOpen, setIsEndStoryOpen] = useState(false);
  const tweetUrl = buildTwitterShareUrl(shareSnapshot, false);
  const { explanationPage: ui } = END_UI_TEXT;

  const handleResumePuzzle = () => {
    dispatch(continueFromEndDialog());
    navigate('/puzzle');
  };

  const handleBackTop = () => {
    dispatch(resetGame());
    navigate('/');
  };

  return (
    <div className="page-container explanation-page">
      <h2>{ui.heading}</h2>
      <p className="exp-lead">{ui.lead}</p>

      {/* 全謎の解説（デフォルト展開） */}
      <ExplanationAccordion defaultOpen={true} />

      {/* X(Twitter)へポストするボタン */}
      <div className="share-actions">
        <a
          href={tweetUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-twitter"
        >
          {ui.shareButton}
        </a>
      </div>

      {/* 解説の下にエンドシナリオ（アコーディオンで開くと見られる） */}
      <div className="end-story-accordion">
        <button
          type="button"
          className="accordion-header"
          onClick={() => setIsEndStoryOpen((prev) => !prev)}
          aria-expanded={isEndStoryOpen}
        >
          <span>{ui.storyAccordionTitle}</span>
          <span>{isEndStoryOpen ? ui.toggleOpen : ui.toggleClosed}</span>
        </button>
        {isEndStoryOpen && (
          <div className="accordion-body">
            <EndStorySection />
          </div>
        )}
      </div>

      <div className="end-footer-actions">
        <button
          type="button"
          className="btn btn-primary"
          onClick={handleResumePuzzle}
        >
          {ui.resumePuzzleButton}
        </button>
        <button
          type="button"
          className="btn btn-secondary"
          onClick={handleBackTop}
        >
          {ui.backTopButton}
        </button>
      </div>
    </div>
  );
};