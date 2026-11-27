import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import {
  type GameEndStatus,
  type InventoryItem,
  type ScenarioStepId,
  type SolvedRecord,
} from '../components/puzzle/type/puzzle';
import { GAME_FLOW_TEXT, GAME_INITIAL_TEXT } from '../const/game/gameMessages';

export interface TwitterShareSnapshot {
  scenarioElapsedSeconds: Record<string, number>;
  finalStatus: GameEndStatus;
  initialChallengersCount: number;
  initialSuccessCount: number;
  totalElapsedSeconds: number;
}

export interface GameState {
  isStarted: boolean;
  currentStep: ScenarioStepId;
  // シナリオ1表示開始後にタイマー稼働（経過時間のみ記録）
  isTimerRunning: boolean;
  elapsedSeconds: number;
  scenarioStartElapsed: Record<string, number>;
  // プレイヤー状態・失敗フラグ（Badエンドやリタイアを経験するとtrueになり一発成功対象外）
  hasFailedOnce: boolean;
  endStatus: GameEndStatus;
  // 手元アイテム・入力履歴・過去解決記録
  items: InventoryItem[];
  inputHistory: Record<string, string[]>;
  solvedRecords: SolvedRecord[];
  // かに先輩のUI状態
  crabMood: 'normal' | 'sad' | 'happy' | 'hint_alert';
  crabMessage: string;
  lastHintPromptStep: ScenarioStepId | null;
  // Twitter共有用スナップショット
  shareSnapshot: TwitterShareSnapshot | null;
}

const INITIAL_ITEMS: InventoryItem[] = [];

export const initialGameState: GameState = {
  isStarted: false,
  currentStep: 'OP',
  isTimerRunning: false,
  elapsedSeconds: 0,
  scenarioStartElapsed: {},
  hasFailedOnce: false,
  endStatus: 'NONE',
  items: INITIAL_ITEMS,
  inputHistory: {},
  solvedRecords: [],
  crabMood: 'normal',
  crabMessage: GAME_INITIAL_TEXT.crabWelcomeMessage,
  lastHintPromptStep: null,
  shareSnapshot: null,
};

const gameSlice = createSlice({
  name: 'game',
  initialState: initialGameState,
  reducers: {
    startNewGame: (
      state,
      action: PayloadAction<{ trappedCount: number; successCount: number }>
    ) => {
      Object.assign(state, {
        ...initialGameState,
        isStarted: true,
        currentStep: 'OP',
        shareSnapshot: {
          scenarioElapsedSeconds: {},
          finalStatus: 'NONE',
          initialChallengersCount: action.payload.trappedCount + 1,
          initialSuccessCount: action.payload.successCount,
          totalElapsedSeconds: 0,
        },
      });
    },
    proceedToScenario1: (state) => {
      state.currentStep = 'SCENARIO_1';
      state.isTimerRunning = true;
      state.scenarioStartElapsed['SCENARIO_1'] = state.elapsedSeconds;
      state.items.push({ ...GAME_FLOW_TEXT.proceedToScenario1.initialItem });
      state.crabMood = 'normal';
      state.crabMessage = GAME_FLOW_TEXT.proceedToScenario1.crabMessage;
    },
    tickTimer: (state) => {
      if (!state.isTimerRunning) return;
      state.elapsedSeconds += 1;
    },
    recordWrongAnswer: (
      state,
      action: PayloadAction<{ step: ScenarioStepId; keyword: string; feedback: string }>
    ) => {
      const { step, keyword, feedback } = action.payload;
      if (!state.inputHistory[step]) state.inputHistory[step] = [];
      state.inputHistory[step].push(keyword);
      state.crabMood = 'sad';
      state.crabMessage = feedback;
    },
    advanceScenario: (
      state,
      action: PayloadAction<{
        nextStep: ScenarioStepId;
        solvedRecord: SolvedRecord;
        newItems?: InventoryItem[];
        replaceItemIds?: string[];
        crabMessage: string;
      }>
    ) => {
      const { nextStep, solvedRecord, newItems, replaceItemIds, crabMessage } = action.payload;
      const currentElapsed = state.elapsedSeconds;
      const startOfPrev = state.scenarioStartElapsed[state.currentStep] ?? 0;

      if (state.shareSnapshot) {
        state.shareSnapshot.scenarioElapsedSeconds[state.currentStep] =
          currentElapsed - startOfPrev;
      }

      if (!state.inputHistory[state.currentStep]) {
        state.inputHistory[state.currentStep] = [];
      }
      state.inputHistory[state.currentStep].push(solvedRecord.submittedKeyword);
      state.solvedRecords.push(solvedRecord);

      if (replaceItemIds && replaceItemIds.length > 0) {
        state.items = state.items.filter((item) => !replaceItemIds.includes(item.id));
      }
      if (newItems && newItems.length > 0) {
        state.items.push(...newItems);
      }

      state.currentStep = nextStep;
      state.scenarioStartElapsed[nextStep] = currentElapsed;
      state.crabMood = 'happy';
      state.crabMessage = crabMessage;
    },
    triggerBadEnd: (
      state,
      action: PayloadAction<{ reason: string; submittedKeyword: string }>
    ) => {
      state.isTimerRunning = false;
      state.hasFailedOnce = true;
      state.endStatus = 'BAD_END';
      if (!state.inputHistory[state.currentStep]) {
        state.inputHistory[state.currentStep] = [];
      }
      state.inputHistory[state.currentStep].push(action.payload.submittedKeyword);
      state.crabMood = 'sad';
      state.crabMessage = action.payload.reason;

      if (state.shareSnapshot) {
        state.shareSnapshot.finalStatus = 'BAD_END';
        state.shareSnapshot.totalElapsedSeconds = state.elapsedSeconds;
      }
    },
    triggerRetire: (state) => {
      state.isTimerRunning = false;
      state.hasFailedOnce = true;
      state.endStatus = 'RETIRED';
      if (state.shareSnapshot) {
        state.shareSnapshot.finalStatus = 'RETIRED';
        state.shareSnapshot.totalElapsedSeconds = state.elapsedSeconds;
      }
    },
    continueFromEndDialog: (state) => {
      state.endStatus = 'NONE';
      state.isTimerRunning = true;
      state.crabMood = 'normal';
      state.crabMessage = GAME_FLOW_TEXT.continueFromEndDialog.crabMessage;
    },
    triggerTrueEnd: (
      state,
      action: PayloadAction<{ solvedRecord: SolvedRecord }>
    ) => {
      const startOfLast = state.scenarioStartElapsed[state.currentStep] ?? 0;
      state.isTimerRunning = false;
      state.solvedRecords.push(action.payload.solvedRecord);
      state.endStatus = 'TRUE_END';

      if (state.shareSnapshot) {
        state.shareSnapshot.scenarioElapsedSeconds[state.currentStep] =
          state.elapsedSeconds - startOfLast;
        state.shareSnapshot.finalStatus = 'TRUE_END';
        state.shareSnapshot.totalElapsedSeconds = state.elapsedSeconds;

        // 一発成功（失敗フラグなし）の場合のみ成功者数を+1してスナップショット確定
        if (!state.hasFailedOnce) {
          state.shareSnapshot.initialSuccessCount += 1;
        }
      }
    },
    markHintPrompted: (state, action: PayloadAction<ScenarioStepId>) => {
      state.lastHintPromptStep = action.payload;
      state.crabMood = 'hint_alert';
      state.crabMessage = GAME_FLOW_TEXT.markHintPrompted.crabMessage;
    },
    resetGame: () => initialGameState,
  },
});

export const {
  startNewGame,
  proceedToScenario1,
  tickTimer,
  recordWrongAnswer,
  advanceScenario,
  triggerBadEnd,
  triggerRetire,
  continueFromEndDialog,
  triggerTrueEnd,
  markHintPrompted,
  resetGame,
} = gameSlice.actions;

export default gameSlice.reducer;