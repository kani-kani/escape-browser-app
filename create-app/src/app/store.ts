import { configureStore, combineReducers } from '@reduxjs/toolkit';
import gameReducer, { type GameState, initialGameState } from './gameSlice';
import statsReducer from './statsSlice';
import { sliceLogger } from '../utils/sliceLogger';
import { logger } from '../utils/logger';

const STORAGE_KEY = 'browser_escape_puzzle_state_v1';

const rootReducer = combineReducers({
  game: gameReducer,
  stats: statsReducer,
});

export type RootState = ReturnType<typeof rootReducer>;

function loadStateFromStorage(): { game: GameState } | undefined {
  try {
    const serialized = localStorage.getItem(STORAGE_KEY);
    if (!serialized) return undefined;
    const parsed = JSON.parse(serialized) as GameState;
    return {
      game: {
        ...initialGameState,
        ...parsed,
      },
    };
  } catch (err) {
    logger.warn('Store', 'localStorageからの状態復元に失敗しました', err);
    return undefined;
  }
}

export const store = configureStore({
  reducer: rootReducer,
  preloadedState: loadStateFromStorage(),
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(sliceLogger),
});

store.subscribe(() => {
  try {
    const state = store.getState();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state.game));
  } catch (err) {
    logger.warn('Store', 'localStorageへの状態保存に失敗しました', err);
  }
});

export type AppDispatch = typeof store.dispatch;