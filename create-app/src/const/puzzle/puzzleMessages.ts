import { type InventoryItem } from '../../components/puzzle/type/puzzle';

export const PUZZLE_EVALUATION_TEXT = {
  emptyInput:
    'カニ！「文字が空っぽだカニ！入力キーを使ってキーワードを入れてほしいカニ！」',
  unknownError: 'カニ？エラーが起きたみたいだカニ。',
  scenario1: {
    successMessage:
      'カニ！「やったカニ！管理者がゲートを開けてくれたカニ！それに通路で新しい謎を拾ったカニ！」',
    wrongMessage:
      'カニ……（しょんぼり）管理者に伝えたけど「違うみたいだ」って断られちゃったカニ……。ひらがなで入力してほしい！',
  },
  scenario2: {
    successMessage:
      'カニ！「大正解だカニ！……あ、ちょっと待ってカニ！緑の暗記シートが落ちている」',
    acquiredItem: {
      id: 'item_1',
      name: 'アイテム：緑の暗記シート',
      description:
        'キーワード生成シートや謎を隠せるサイズ。赤色暗記シートは使われていないようだ。',
      acquiredAtStep: 'SCENARIO_3',
    } satisfies InventoryItem,
    wrongMessage:
      'カニ……（しょんぼり）それは違うみたいだカニ。拾ったアイテムでステップ1の答えが何か使えるかに？ひらがなで入力してほしい！',
  },
  scenario3: {
    successMessage: 'カニ！「謎1の復元成功だカニ！」謎2も同じように復元しよう。',
    wrongMessage: 'カニ……（しょんぼり）暗記シートってうまく使えないかな？',
  },
  scenario4: {
    successMessage:
      'カニ！「すごいカニ！今度は手鏡を手に入れたカニ！目の前が最後の脱出ゲートだカニ！」',
    acquiredItem: {
      id: 'item_b_prime',
      name: '手鏡（てかがみ）',
      description:
        '最終ゲートの回答のために利用しそう……本当にこれだけでいい？',
      acquiredAtStep: 'LAST_PUZZLE',
    } satisfies InventoryItem,
    wrongMessage: 'カニ……（しょんぼり）今までの謎を振り返ってみよう。',
  },
  lastPuzzle: {
    trueEndMessage: 'ゲートが眩い光とともに完全に開いた！脱出成功！',
    badEndMessage:
      '偽りの鍵を差し込んだ瞬間、警報が鳴り響きブラウザのロックが永久固定されてしまった……！『本当にそうだったのでしょうか？』',
    wrongShortMessage: 'カニ……（しょんぼり）文字数が足りないみたいだカニ。',
  },
} as const;