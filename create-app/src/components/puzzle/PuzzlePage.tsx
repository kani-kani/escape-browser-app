import React, { useEffect, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import {
  advanceScenario,
  continueFromEndDialog,
  proceedToScenario1,
  recordWrongAnswer,
  tickTimer,
  triggerBadEnd,
  triggerRetire,
  triggerTrueEnd,
} from '../../app/gameSlice';
import { type RootState } from '../../app/store';
import { PUZZLE_UI_TEXT } from '../../const/puzzle/puzzleUi';
import { SCENARIOS, SCENARIO_ORDER } from '../../const/puzzle/scenarios';
import { postGasEvent } from '../../utils/gasApi';
import { ModalDialog } from '../common/ModalDialog';
import { CrabCompanion } from './CrabCompanion';
import { InventoryAccordion } from './InventoryAccordion';
import { evaluateKeyword } from './puzzleLogic';
import { ScenarioAccordion } from './ScenarioAccordion';
import { type ScenarioStepId } from './type/puzzle';

type SubmitResultKind = 'WRONG' | 'ADVANCE' | 'BAD_END' | 'TRUE_END';

interface SubmitResultState {
  id: number;
  kind: SubmitResultKind;
  step: ScenarioStepId;
  submittedKeyword: string;
  message: string;
  acquiredItemNames?: string[];
}

const SUBMIT_RESULT_LABELS: Record<SubmitResultKind, string> = {
  WRONG: '判定：再確認',
  ADVANCE: '判定：進行',
  BAD_END: '判定：BAD END',
  TRUE_END: '判定：TRUE END',
};

export const PuzzlePage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const {
    currentStep,
    isTimerRunning,
    elapsedSeconds,
    hasFailedOnce,
    endStatus,
    items,
    solvedRecords,
    crabMessage,
  } = useSelector((state: RootState) => state.game);

  const [keywordInput, setKeywordInput] = useState('');
  const [isRetireConfirmOpen, setIsRetireConfirmOpen] = useState(false);
  const [isLastPuzzleConfirmOpen, setIsLastPuzzleConfirmOpen] = useState(false);
  const [pendingLastPuzzleInput, setPendingLastPuzzleInput] = useState<string | null>(null);
  const [submitResult, setSubmitResult] = useState<SubmitResultState | null>(null);
  const [isSubmitAccordionOpen, setIsSubmitAccordionOpen] = useState<boolean>(true);
  const resultSeqRef = useRef<number>(0);
  const scenariosEndRef = useRef<HTMLDivElement | null>(null);
  const prevVisibleCountRef = useRef<number>(0);

  // 1秒ごとのJavaScriptタイマー監視（経過時間のみ記録）
  useEffect(() => {
    if (!isTimerRunning) return;
    const timerId = window.setInterval(() => {
      dispatch(tickTimer());
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [isTimerRunning, dispatch]);

  const currentIndex = SCENARIO_ORDER.indexOf(currentStep);
  const visibleScenarios = SCENARIO_ORDER.slice(0, currentIndex + 1).map(
    (id) => SCENARIOS[id]
  );
  const currentScenario = SCENARIOS[currentStep];

    useEffect(() => {
  const prevCount = prevVisibleCountRef.current;
  prevVisibleCountRef.current = visibleScenarios.length;

  // 新しいシナリオが追加されて map の末尾が増えたときのみスクロール
  if (visibleScenarios.length > prevCount) {
    requestAnimationFrame(() => {
        scenariosEndRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'end',
        });
      });
    }
  }, [visibleScenarios.length]);

  const pushSubmitResult = (
    nextData: Omit<SubmitResultState, 'id' | 'step' | 'submittedKeyword'>,
    submittedRaw: string
  ) => {
    resultSeqRef.current += 1;
    setSubmitResult({
      id: resultSeqRef.current,
      step: currentStep,
      submittedKeyword: submittedRaw.trim(),
      ...nextData,
    });
    setIsSubmitAccordionOpen(true);
  };

  const executeKeywordEvaluation = async (submittedRaw: string) => {
    const result = await evaluateKeyword(currentStep, submittedRaw);

    if (result.type === 'WRONG') {
      dispatch(
        recordWrongAnswer({
          step: currentStep,
          keyword: submittedRaw,
          feedback: result.message,
        })
      );
      pushSubmitResult(
        {
          kind: 'WRONG',
          message: result.message,
        },
        submittedRaw
      );
      return;
    }

    if (result.type === 'ADVANCE' && result.nextStep) {
      dispatch(
        advanceScenario({
          nextStep: result.nextStep,
          solvedRecord: {
            step: currentStep,
            title: currentScenario.title,
            puzzleSummary: currentScenario.puzzleTitle,
            submittedKeyword: submittedRaw.trim(),
            acquiredItemName: result.acquiredItem?.name,
          },
          newItems: result.acquiredItem ? [result.acquiredItem] : undefined,
          replaceItemIds: result.replaceItemIds,
          crabMessage: result.message,
        })
      );
      pushSubmitResult(
        {
          kind: 'ADVANCE',
          message: result.message,
          acquiredItemNames: result.acquiredItem ? [result.acquiredItem.name] : undefined,
        },
        submittedRaw
      );
      setKeywordInput('');
      return;
    }

    if (result.type === 'BAD_END') {
      dispatch(
        triggerBadEnd({
          reason: result.message,
          submittedKeyword: submittedRaw.trim(),
        })
      );
      pushSubmitResult(
        {
          kind: 'BAD_END',
          message: result.message,
        },
        submittedRaw
      );
      postGasEvent('BAD_END', elapsedSeconds);
      setKeywordInput('');
      return;
    }

    if (result.type === 'TRUE_END') {
      dispatch(
        triggerTrueEnd({
          solvedRecord: {
            step: currentStep,
            title: currentScenario.title,
            puzzleSummary: currentScenario.puzzleTitle,
            submittedKeyword: submittedRaw.trim(),
          },
        })
      );
      pushSubmitResult(
        {
          kind: 'TRUE_END',
          message: result.message ?? PUZZLE_UI_TEXT.keywordConsole.submitButton,
        },
        submittedRaw
      );
      // 一発成功（失敗フラグなし）の場合のみGASへ成功カウントを送信
      if (!hasFailedOnce) {
        postGasEvent('TRUE_END_FIRST_TRY', elapsedSeconds);
      }
      navigate('/end');
    }
  };

  const handleSubmitKeyword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentStep === 'OP') return;

    // 最終謎（LAST_PUZZLE）の場合は提出前に1度しか提出できない旨を確認する
    if (currentStep === 'LAST_PUZZLE' && pendingLastPuzzleInput === null) {
      setPendingLastPuzzleInput(keywordInput);
      setIsLastPuzzleConfirmOpen(true);
      return;
    }

    await executeKeywordEvaluation(keywordInput);
  };

  const handleConfirmLastPuzzleOk = async () => {
    const targetInput = pendingLastPuzzleInput ?? keywordInput;
    setIsLastPuzzleConfirmOpen(false);
    setPendingLastPuzzleInput(null);
    await executeKeywordEvaluation(targetInput);
  };

  const handleCancelLastPuzzleNg = () => {
    setIsLastPuzzleConfirmOpen(false);
    setPendingLastPuzzleInput(null);
  };

  const handleConfirmRetire = () => {
    setIsRetireConfirmOpen(false);
    dispatch(triggerRetire());
  };

  const isEndDialogOpen = endStatus === 'BAD_END' || endStatus === 'RETIRED';

  const getEndDialogTitle = () => {
    if (endStatus === 'BAD_END') return PUZZLE_UI_TEXT.endDialog.titles.BAD_END;
    return PUZZLE_UI_TEXT.endDialog.titles.RETIRED;
  };

  const { lastPuzzleConfirm } = PUZZLE_UI_TEXT;

  return (
    <div className="page-container puzzle-page">
      {/* 常時表示：かに先輩＆経過時間バー */}
      <CrabCompanion />

      {/* 送信ボタン押下時に表示される結果アコーディオン（最上位配置） */}
      {submitResult && (
        <section
          className={`submit-result-accordion submit-result-${submitResult.kind.toLowerCase()}`}
          aria-live="polite"
        >
          <button
            type="button"
            className="accordion-header submit-result-header"
            onClick={() => setIsSubmitAccordionOpen((prev) => !prev)}
            aria-expanded={isSubmitAccordionOpen}
          >
            <span className="accordion-title">
              {SUBMIT_RESULT_LABELS[submitResult.kind]}（入力「{submitResult.submittedKeyword}」）
            </span>
            <span className="accordion-toggle">
              {isSubmitAccordionOpen ? '▲ 閉じる' : '▼ 開く'}
            </span>
          </button>

          {isSubmitAccordionOpen && (
            <div className="accordion-body submit-result-body">
              <p className="submit-result-message">{submitResult.message}</p>
              {submitResult.acquiredItemNames &&
                submitResult.acquiredItemNames.length > 0 && (
                  <p className="submit-result-items">
                    入手アイテム：{submitResult.acquiredItemNames.join('、')}
                  </p>
                )}
            </div>
          )}
        </section>
      )}

      {/* 進行シナリオ一覧（過去のシナリオはアコーディオン化） */}
      <section className="scenarios-stack">
        {visibleScenarios.map((sc) => {
          const solved = solvedRecords.find((r) => r.step === sc.id);
          return (
            <ScenarioAccordion
              key={sc.id}
              scenario={sc}
              isCurrent={sc.id === currentStep}
              solvedRecord={solved}
              onStartScenario1={() => dispatch(proceedToScenario1())}
            />
          );
        })}
        <div ref={scenariosEndRef} className="scenarios-stack-end" />
      </section>

      {/* キーワード入力フォーム（OP以外で表示） */}
      {currentStep !== 'OP' && (
        <section className="keyword-console">
          <form onSubmit={handleSubmitKeyword} className="keyword-form">
            <label htmlFor="keyword-input" className="keyword-label">
              {PUZZLE_UI_TEXT.keywordConsole.label}
            </label>
            <div className="keyword-input-row">
              <input
                id="keyword-input"
                type="text"
                className="keyword-input"
                value={keywordInput}
                onChange={(e) => {
                  setKeywordInput(e.target.value);
                  if (pendingLastPuzzleInput !== null) {
                    setPendingLastPuzzleInput(null);
                  }
                }}
                placeholder={currentScenario.inputPlaceholder}
                autoComplete="off"
              />
              <button type="submit" className="btn btn-primary">
                {PUZZLE_UI_TEXT.keywordConsole.submitButton}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* 整理ボックス（過去の謎・キーワード・アイテム確認） */}
      <InventoryAccordion items={items} solvedRecords={solvedRecords} />

      {/* リタイアボタン */}
      <div className="retire-area">
        <button
          type="button"
          className="btn btn-danger-outline"
          onClick={() => setIsRetireConfirmOpen(true)}
        >
          {PUZZLE_UI_TEXT.retire.buttonLabel}
        </button>
      </div>

      {/* 最終謎（LAST_PUZZLE）提出前確認ダイアログ */}
      <ModalDialog
        isOpen={isLastPuzzleConfirmOpen}
        title={lastPuzzleConfirm.title}
        onClose={handleCancelLastPuzzleNg}
        actions={[
          {
            label: lastPuzzleConfirm.okLabel,
            onClick: handleConfirmLastPuzzleOk,
            variant: 'primary',
          },
          {
            label: lastPuzzleConfirm.ngLabel,
            onClick: handleCancelLastPuzzleNg,
            variant: 'secondary',
          },
        ]}
      >
        <p>{lastPuzzleConfirm.messageLine1}</p>
        <p>{lastPuzzleConfirm.messageLine2}</p>
        <p>{lastPuzzleConfirm.messageLine3}</p>
      </ModalDialog>

      {/* リタイア確認ダイアログ */}
      <ModalDialog
        isOpen={isRetireConfirmOpen}
        title={PUZZLE_UI_TEXT.retire.dialogTitle}
        onClose={() => setIsRetireConfirmOpen(false)}
        actions={[
          {
            label: PUZZLE_UI_TEXT.retire.confirmLabel,
            onClick: handleConfirmRetire,
            variant: 'danger',
          },
          {
            label: PUZZLE_UI_TEXT.retire.cancelLabel,
            onClick: () => setIsRetireConfirmOpen(false),
            variant: 'secondary',
          },
        ]}
      >
        <p>{PUZZLE_UI_TEXT.retire.confirmMessage}</p>
      </ModalDialog>

      {/* Endダイアログ（Badエンド / リタイア時） */}
      <ModalDialog
        isOpen={isEndDialogOpen}
        title={getEndDialogTitle()}
        actions={[
          {
            label: PUZZLE_UI_TEXT.endDialog.actions.continueLabel,
            onClick: () => dispatch(continueFromEndDialog()),
            variant: 'primary',
          },
          {
            label: PUZZLE_UI_TEXT.endDialog.actions.explanationLabel,
            onClick: () => navigate('/explanation'),
            variant: 'secondary',
          },
        ]}
      >
        {endStatus === 'BAD_END' && (
          <div>
            <p>{crabMessage}</p>
            <p>
              {PUZZLE_UI_TEXT.endDialog.bodies.badEndLine1}
              <br />
              {PUZZLE_UI_TEXT.endDialog.bodies.badEndLine2}
            </p>
          </div>
        )}
        {endStatus === 'RETIRED' && (
          <p>{PUZZLE_UI_TEXT.endDialog.bodies.retired}</p>
        )}
      </ModalDialog>
    </div>
  );
};