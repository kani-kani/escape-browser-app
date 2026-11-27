import { APP_TITLE } from '../common/common';

export const TWITTER_SHARE_TEXT = {
  hashtags: '#とあるブラウザからの脱出 #ブラウザ謎解き',
  firstTrySuccess: {
    header: `【一発脱出成功！】${APP_TITLE}`,
    clearTimePrefix: 'クリアタイム：',
    challengersPrefix: '（挑戦者 ',
    challengersMiddle: '人中 / 一発成功 ',
    challengersSuffix: '人目）',
    footer: 'ブラウザ空間から生還しました！🦀✨',
  },
  retrySuccess: {
    header: `【脱出成功！】${APP_TITLE}`,
    body: '再挑戦の末、ついにブラウザ空間から生還しました！🦀',
  },
  inProgress: {
    header: `${APP_TITLE} に挑戦中！`,
    body: 'ブラウザ空間に閉じ込められてしまった……！🦀💻',
  },
} as const;