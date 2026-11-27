import { logger } from './logger';

export interface GasStatsResponse {
  firstTrySuccessCount: number;
  trappedCount: number;
  averageEscapeMinutes: number;
}

// デプロイしたGAS WebアプリのURLを設定
const GAS_ENDPOINT_URL = import.meta.env.VITE_GAS_URL || '';

export const fetchGasStats = async (): Promise<GasStatsResponse> => {
  if (!GAS_ENDPOINT_URL) {
    logger.warn('GAS_API', 'VITE_GAS_URLが未設定のためモックデータを返却します');
    // テスト用: URLに ?mockError=1 を付けると404エラー画面を確認可能
    if (window.location.hash.includes('mockError=1')) {
      throw new Error('Simulated GAS connection failure');
    }
    return {
      firstTrySuccessCount: 42,
      trappedCount: 128,
      averageEscapeMinutes: 34,
    };
  }

  const response = await fetch(`${GAS_ENDPOINT_URL}?action=getStats`, {
    method: 'GET',
  });

  if (!response.ok) {
    throw new Error(`GAS Fetch Error: ${response.status}`);
  }

  const data = await response.json();
  return {
    firstTrySuccessCount: Number(data.firstTrySuccessCount ?? 0),
    trappedCount: Number(data.trappedCount ?? 0),
    averageEscapeMinutes: Number(data.averageEscapeMinutes ?? 0),
  };
};

export type GasEventType = 'START_TRAPPED' | 'BAD_END' | 'TRUE_END_FIRST_TRY';

export const postGasEvent = async (
  eventType: GasEventType,
  elapsedSeconds?: number
): Promise<void> => {
  if (!GAS_ENDPOINT_URL) {
    logger.info('GAS_API', `送信イベント(モック): ${eventType}`, { elapsedSeconds });
    return;
  }

  try {
    await fetch(GAS_ENDPOINT_URL, {
      method: 'POST',
      mode: 'no-cors',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        eventType,
        elapsedSeconds: elapsedSeconds ?? 0,
        timestamp: new Date().toISOString(),
      }),
    });
  } catch (error) {
    logger.error('GAS_API', 'イベント送信に失敗しました', error);
  }
};