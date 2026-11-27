import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { resetGame } from '../../app/gameSlice';
import { type RootState } from '../../app/store';
import { END_UI_TEXT } from '../../const/end/endUi';
import { formatSeconds } from '../puzzle/CrabCompanion';
import { EndStorySection } from './EndStorySection';
import { ExplanationAccordion } from './ExplanationAccordion';
import { buildTwitterShareUrl } from './twitterShare';

export const EndPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { hasFailedOnce, shareSnapshot, elapsedSeconds } = useSelector(
    (state: RootState) => state.game
  );

  const { endPage: ui } = END_UI_TEXT;

  // Storeに失敗フラグがない場合のみ一発成功
  const isFirstTrySuccess = !hasFailedOnce;
  const tweetUrl = buildTwitterShareUrl(shareSnapshot, isFirstTrySuccess);

  const handleBackTop = () => {
    dispatch(resetGame());
    navigate('/');
  };

  return (
    <div className="page-container end-page">
      {/* 一発成功のときのみ画面最上部に祝福メッセージを表示 */}
      {isFirstTrySuccess && (
        <div className="first-try-banner">{ui.firstTryBanner}</div>
      )}

      <div className="end-result-summary">
        <h2>{ui.heading}</h2>
        <p>
          {ui.totalTimePrefix}
          {formatSeconds(elapsedSeconds)}
        </p>
        {!isFirstTrySuccess && <p className="retry-note">{ui.retryNote}</p>}
      </div>

      {/* 脱出成功後のシナリオ */}
      <EndStorySection />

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

      {/* 解説アコーディオン */}
      <ExplanationAccordion defaultOpen={false} />

      <div className="end-footer-actions">
        <button type="button" className="btn btn-secondary" onClick={handleBackTop}>
          {ui.backTopButton}
        </button>
      </div>
    </div>
  );
};