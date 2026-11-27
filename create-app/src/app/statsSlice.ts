import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { fetchGasStats, type GasStatsResponse } from '../utils/gasApi';
import { logger } from '../utils/logger';

export interface StatsState {
  data: GasStatsResponse | null;
  loading: boolean;
  isError404: boolean;
}

const initialState: StatsState = {
  data: null,
  loading: false,
  isError404: false,
};

export const loadStatsThunk = createAsyncThunk('stats/load', async () => {
  return await fetchGasStats();
});

const statsSlice = createSlice({
  name: 'stats',
  initialState,
  reducers: {
    clearError404: (state) => {
      state.isError404 = false;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadStatsThunk.pending, (state) => {
        state.loading = true;
        state.isError404 = false;
      })
      .addCase(loadStatsThunk.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
        state.isError404 = false;
      })
      .addCase(loadStatsThunk.rejected, (state, action) => {
        state.loading = false;
        state.isError404 = true;
        logger.error('statsSlice', 'GAS取得エラーのため404状態へ移行', action.error);
      });
  },
});

export const { clearError404 } = statsSlice.actions;
export default statsSlice.reducer;