import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { startNewGame } from '../../app/gameSlice';
import { loadStatsThunk } from '../../app/statsSlice';
import { type AppDispatch, type RootState } from '../../app/store';
import { TOP_INTRO_LINES, TOP_UI_TEXT } from '../../const/top/top';
import { postGasEvent } from '../../utils/gasApi';
import { ModalDialog } from '../common/ModalDialog';
import { type TopChoice } from './type/top';

export const TopPage: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const navigate = useNavigate();
  const { data: stats, loading, isError404 } = useSelector(
    (state: RootState) => state.stats
  );
  const { isStarted, endStatus } = useSelector((state: RootState) => state.game);

  const [selectedChoice, setSelectedChoice] = useState<TopChoice>(null);

  useEffect(() => {
    dispatch(loadStatsThunk());
  }, [dispatch]);

  useEffect(() => {
    if (isError404) {
      navigate('/404', { replace: true });
    }
  }, [isError404, navigate]);

  const handleProceedEscape = () => {
    const trapped = stats?.trappedCount ?? 0;
    const success = stats?.firstTrySuccessCount ?? 0;
    dispatch(startNewGame({ trappedCount: trapped, successCount: success }));
    postGasEvent('START_TRAPPED');
    setSelectedChoice(null);
    navigate('/puzzle');
  };

  return (
    <div className="page-container top-page">
      <section className="hero-box">
        <h2 className="welcome-heading">{TOP_INTRO_LINES[0]}</h2>

        <div className="stats-board">
          {loading || !stats ? (
            <p className="loading-text">{TOP_UI_TEXT.loadingStats}</p>
          ) : (
            <div className="stats-grid">
              <div className="stat-card">
                <span className="stat-label">
                  {TOP_UI_TEXT.statsLabels.firstTrySuccessCount}
                </span>
                <span className="stat-value">
                  {stats.firstTrySuccessCount}
                  {TOP_UI_TEXT.statsLabels.unitPeople}
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-label">
                  {TOP_UI_TEXT.statsLabels.trappedCount}
                </span>
                <span className="stat-value">
                  {stats.trappedCount}
                  {TOP_UI_TEXT.statsLabels.unitPeople}
                </span>
              </div>
              <div className="stat-card">
                <span className="stat-label">
                  {TOP_UI_TEXT.statsLabels.averageEscapeMinutes}
                </span>
                <span className="stat-value">
                  {stats.averageEscapeMinutes}
                  {TOP_UI_TEXT.statsLabels.unitMinutes}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="admin-message">
          <p>{TOP_INTRO_LINES[1]}</p>
          <p>{TOP_INTRO_LINES[2]}</p>
          <p className="emphasis-text">{TOP_INTRO_LINES[3]}</p>
          <p className="question-text">{TOP_INTRO_LINES[4]}</p>
        </div>

        <div className="choice-buttons">
          <button
            type="button"
            className="btn btn-primary btn-large"
            onClick={() => setSelectedChoice('YES')}
          >
            {TOP_UI_TEXT.choices.yesButton}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-large"
            onClick={() => setSelectedChoice('NO')}
          >
            {TOP_UI_TEXT.choices.noButton}
          </button>
        </div>

        {isStarted && endStatus === 'NONE' && (
          <div className="resume-banner">
            <p>{TOP_UI_TEXT.resumeBanner.notice}</p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => navigate('/puzzle')}
            >
              {TOP_UI_TEXT.resumeBanner.buttonLabel}
            </button>
          </div>
        )}
      </section>

      {/* 「はい」選択時のダイアログ */}
      <ModalDialog
        isOpen={selectedChoice === 'YES'}
        title={TOP_UI_TEXT.yesDialog.title}
        onClose={() => setSelectedChoice(null)}
        actions={[
          {
            label: TOP_UI_TEXT.yesDialog.confirmLabel,
            onClick: handleProceedEscape,
            variant: 'primary',
          },
          {
            label: TOP_UI_TEXT.yesDialog.cancelLabel,
            onClick: () => setSelectedChoice(null),
            variant: 'secondary',
          },
        ]}
      >
        {TOP_UI_TEXT.yesDialog.paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </ModalDialog>

      {/* 「いいえ」選択時のダイアログ */}
      <ModalDialog
        isOpen={selectedChoice === 'NO'}
        title={TOP_UI_TEXT.noDialog.title}
        onClose={() => setSelectedChoice(null)}
        actions={[
          {
            label: TOP_UI_TEXT.noDialog.confirmLabel,
            onClick: handleProceedEscape,
            variant: 'primary',
          },
          {
            label: TOP_UI_TEXT.noDialog.cancelLabel,
            onClick: () => setSelectedChoice(null),
            variant: 'secondary',
          },
        ]}
      >
        {TOP_UI_TEXT.noDialog.paragraphs.map((text, idx) => (
          <p key={idx}>{text}</p>
        ))}
      </ModalDialog>
    </div>
  );
};