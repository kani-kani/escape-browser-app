import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { markHintPrompted } from '../../app/gameSlice';
import { type RootState } from '../../app/store';
import { PUZZLE_UI_TEXT } from '../../const/puzzle/puzzleUi';
import { SCENARIOS } from '../../const/puzzle/scenarios';
import { ModalDialog } from '../common/ModalDialog';

export const formatSeconds = (totalSec: number): string => {
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const CrabCompanion: React.FC = () => {
  const dispatch = useDispatch();
  const {
    currentStep,
    elapsedSeconds,
    scenarioStartElapsed,
    crabMood,
    crabMessage,
    lastHintPromptStep,
    isTimerRunning,
  } = useSelector((state: RootState) => state.game);

  const [isHintAskOpen, setIsHintAskOpen] = useState(false);
  const [isHintRevealed, setIsHintRevealed] = useState(false);

  const currentScenario = SCENARIOS[currentStep];
  const stepStart = scenarioStartElapsed[currentStep] ?? 0;
  const stepElapsedMinutes = Math.floor((elapsedSeconds - stepStart) / 60);

  // 一定経過時間（目安時間）を超えたらヒント確認を促す
  useEffect(() => {
    if (!isTimerRunning || currentStep === 'OP') return;
    if (
      stepElapsedMinutes >= currentScenario.hintEstimateMinutes &&
      lastHintPromptStep !== currentStep
    ) {
      dispatch(markHintPrompted(currentStep));
    }
  }, [
    stepElapsedMinutes,
    currentScenario.hintEstimateMinutes,
    currentStep,
    lastHintPromptStep,
    isTimerRunning,
    dispatch,
  ]);

  const { crabCompanion: ui } = PUZZLE_UI_TEXT;

  return (
    <>
      <div className={`crab-companion-bar mood-${crabMood}`}>
        <div className="timer-panel">
          <div className="timer-row">
            <span>{ui.elapsedLabel}</span>
            <strong>{formatSeconds(elapsedSeconds)}</strong>
          </div>
          <div className="hint-eta">
            {ui.hintEtaPrefix} {currentScenario.hintEstimateMinutes}
            {ui.hintEtaSuffix}
          </div>
        </div>

        <button
          type="button"
          className="crab-avatar-btn"
          onClick={() => {
            setIsHintRevealed(false);
            setIsHintAskOpen(true);
          }}
          title={ui.avatarTitle}
        >
          <span className="crab-emoji" aria-hidden="true">
            {ui.avatarEmoji}
          </span>
          <span className="crab-label">{ui.avatarLabel}</span>
        </button>

        <div className="crab-speech-bubble">
          <p>{crabMessage}</p>
        </div>
      </div>

      <ModalDialog
        isOpen={isHintAskOpen}
        title={ui.dialogTitle}
        onClose={() => setIsHintAskOpen(false)}
        actions={
          isHintRevealed
            ? [
                {
                  label: ui.closeRevealedButton,
                  onClick: () => setIsHintAskOpen(false),
                  variant: 'primary',
                },
              ]
            : [
                {
                  label: ui.revealHintButton,
                  onClick: () => setIsHintRevealed(true),
                  variant: 'primary',
                },
                {
                  label: ui.keepThinkingButton,
                  onClick: () => setIsHintAskOpen(false),
                  variant: 'secondary',
                },
              ]
        }
      >
        {!isHintRevealed ? (
          <div>
            <p>
              {ui.askPrefix}
              <strong>{currentScenario.title}</strong>
              {ui.askSuffix}
            </p>
            <p>
              {ui.estimatePrefix}
              <strong>
                {ui.estimateUnit}
                {currentScenario.hintEstimateMinutes}
                {ui.hintEtaSuffix}
              </strong>
              {ui.estimateMiddle}
              {stepElapsedMinutes}
              {ui.estimateSuffix}
            </p>
          </div>
        ) : (
          <div className="hint-revealed-box">
            <p>
              <strong>{ui.revealedHeader}</strong>
            </p>
            <p>{currentScenario.hintText}</p>
          </div>
        )}
      </ModalDialog>
    </>
  );
};