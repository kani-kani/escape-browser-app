import { type InventoryItem } from '../../components/puzzle/type/puzzle';

export const GAME_INITIAL_TEXT = {
  crabWelcomeMessage:
    'カニ！「変なサイトに迷い込んじゃったみたいだ…一緒に脱出しよう！」',
} as const;

export const GAME_FLOW_TEXT = {
  proceedToScenario1: {
    initialItem: {
      id: 'sheet_v0',
      name: 'キーワード生成シート',
      description:
        '小謎の答えを変換してキーワードを作るシート。少し文字が欠けている？',
      acquiredAtStep: 'SCENARIO_1',
    } satisfies InventoryItem,
    crabMessage:
      'カニ！「ストーリーを解いてキーワードを教えてほしいカニ！」',
  },
  continueFromEndDialog: {
    crabMessage:
      'カニ！「諦めないでくれて嬉しいカニ！今までの謎の生成法則をもう一度疑ってみようカニ！」',
  },
  markHintPrompted: {
    crabMessage:
      'カニ！「ちょっと時間が経ったみたいだカニ？ボクをクリックしてくれればヒントを出せるカニ！」',
  },
} as const;