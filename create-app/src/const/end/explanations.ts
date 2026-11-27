import { type ExplanationItem } from '../../components/end/type/end';
import { IMAGE_PASS } from '../common/common';

export const EXPLANATION_PUZZLE_DROPDOWN_TEXT = {
  buttonLabel: '小謎の解説',
  toggleOpen: '▲ 閉じる',
  toggleClosed: '▼ 開く',
} as const;

export const EXPLANATION_TRUTH_DROPDOWN_TEXT = {
  toggleOpen: '▲ 閉じる',
  toggleClosed: '▼ 開く',
} as const;

export const EXPLANATION_LIST: ExplanationItem[] = [
  {
    id: 'exp_1',
    stepTitle: 'ステップ1：与えられた謎を解こう',
    questionSummary: [
      '小謎を解いて導いた文字からキーワードを作ってください。緑色の枠のアナグラムが答えです。',
    ],
    questionSummaryImages: [
      {
        src: `${IMAGE_PASS}ans/step1/Step1KeyWorld.png`,
        alt: 'ステップ1 キーワード作成シート',
        caption: 'ステップ1 キーワード作成',
      },
    ],
    answer: '「みり」（みりょく）',
    answerImages: [
      {
        src: `${IMAGE_PASS}ans/step1/Step1Q1.png`,
        alt: 'ステップ1 小謎1',
        caption: 'Q1',
        explanation: '2時、10時、6時（18時）を順に読む',
      },
      {
        src: `${IMAGE_PASS}ans/step1/Step1Q2.png`,
        alt: 'ステップ1 小謎2',
        caption: 'Q2',
        explanation: '指定された文字をつないだ線の間にある文字を読む',
      },
      {
        src: `${IMAGE_PASS}ans/step1/Step1Q3.png`,
        alt: 'ステップ1 小謎3',
        caption: 'Q3',
        explanation: '同じ形の単語を読む',
      },
      {
        src: `${IMAGE_PASS}ans/step1/Step1Q4.png`,
        alt: 'ステップ1 小謎4',
        caption: 'Q4',
        explanation: '数字に対応する単語を読む',
      },
    ],
  },
  {
    id: 'exp_2',
    stepTitle: 'ステップ2：拾った謎を解こう',
    questionSummary: [
      '小謎を解いて導いた文字からキーワードを作ってください。緑色の枠のアナグラムが答えです。',
    ],
    questionSummaryImages: [
      {
        src: `${IMAGE_PASS}ans/step2/Step2KeyWorld.png`,
        alt: 'ステップ2 キーワード作成シート',
        caption: 'ステップ2 キーワード作成',
      },
    ],
    answer: 'まぎわ',
    answerImages: [
      {
        src: `${IMAGE_PASS}ans/step2/Step2Q1.png`,
        alt: 'ステップ2 小謎1',
        caption: 'Q1',
        explanation: '「あみ」の右の文字と「ぎん」の左の文字を読む',
      },
      {
        src: `${IMAGE_PASS}ans/step2/Step2Q2.png`,
        alt: 'ステップ2 小謎2',
        caption: 'Q2',
        explanation:
          'イラストの「あじふらい」「かがわ」「さめ」「たんぼ」をそのまま入れて右から2番目を読む',
      },
      {
        src: `${IMAGE_PASS}ans/step2/Step2Q3.png`,
        alt: 'ステップ2 小謎3',
        caption: 'Q3',
        explanation: 'うみての対義語',
      },
    ],
  },
  {
    id: 'exp_3',
    stepTitle: 'ステップ3：キーワード作成シートを見直そう',
    questionSummary: ['ちぎれた問題を見直そう。'],
    questionSummaryImages: [
      {
        src: `${IMAGE_PASS}ans/step3/Step3KeyWorld.png`,
        alt: 'ステップ3 キーワード作成シート',
        caption: 'ステップ3 キーワード作成',
      },
    ],
    answer: 'むし',
  },
  {
    id: 'exp_4',
    stepTitle: 'ステップ4：緑の暗記シートを重ねてみよう',
    questionSummary:
      'ステップ2の内容に緑の暗記シートを重ねてキーワード作成シートを見直そう。',
    questionSummaryImages: [
      {
        src: `${IMAGE_PASS}ans/step4/Step4KeyWorld.png`,
        alt: 'ステップ4 キーワード作成シート',
        caption: 'ステップ4 キーワード作成',
      },
    ],
    answer: 'てがみ',
  },
  {
    id: 'exp_5',
    stepTitle: 'ステップ5（ラスト謎）：最後の問題を解いてみよう',
    questionSummary: [
      'ラスト謎-1：緑文字や表面的な言葉の罠を見抜く',
      'ラスト謎-2：手鏡（反転）・復元を適用して答えを導く',
    ],
    questionSummaryImages: [
      {
        src: `${IMAGE_PASS}ans/step5/Step5KeyWorld.png`,
        alt: 'ステップ5 キーワード作成シート',
        caption: 'ステップ5 キーワード作成',
      },
    ],
    answer: '……本当に上記のようなのでしょうか……？',
    truthDropdown: [
      {
        buttonLabel:
          'ほんとうにそうだったのでしょうか？謎を解き直してみましょう',
        description: [
          '手鏡で反転するのは最終謎だけなのでしょうか？',
          '今まで解いてきた謎について反転しているものを考えてみましょう。',
        ],
        images: [
          {
            src: `${IMAGE_PASS}ans/step5/Step5_1Q1.png`,
            alt: 'ステップ1 小謎1（反転検証）',
            caption: 'ステップ1 Q1',
            explanation: '2時、10時、6時（18時）を順に読むと「おとな」になる',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_1Q2.png`,
            alt: 'ステップ1 小謎2（反転検証）',
            caption: 'ステップ1 Q2',
            explanation: '鏡に写しても謎は変化しない',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_1Q3.png`,
            alt: 'ステップ1 小謎3（反転検証）',
            caption: 'ステップ1 Q3',
            explanation: '謎の文字のとり方が回転すると「みさき」になる',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_1Q4.png`,
            alt: 'ステップ1 小謎4（反転検証）',
            caption: 'ステップ1 Q4',
            explanation: '数字を反転して129を読むと「こかぜ」になる',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_2Q1.png`,
            alt: 'ステップ2 小謎1（反転検証）',
            caption: 'ステップ2 Q1',
            explanation: '矢印が反転すると「あん」になる',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_2Q2.png`,
            alt: 'ステップ2 小謎2（反転検証）',
            caption: 'ステップ2 Q2',
            explanation: '矢印が反転するとさ行を読むため「め」になる',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_2Q3.png`,
            alt: 'ステップ2 小謎3（反転検証）',
            caption: 'ステップ2 Q3',
            explanation: '緑の暗記シートを重ねると「て」になる',
          },
        ],
        detail: ['キーワードが下記のように再生成されます。'],
        detailImages: [
          {
            src: `${IMAGE_PASS}ans/step5/Step5_1KeyWorld.png`,
            alt: 'ステップ1 キーワード再作成',
            caption: 'ステップ1のキーワードの再作成',
            explanation: 'キーワードが「なみ」になる',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_2KeyWorld.png`,
            alt: 'ステップ2 キーワード再作成',
            caption: 'ステップ2のキーワードの再作成',
            explanation: 'キーワードが「あめ」になる',
          },
        ],
      },
      {
        buttonLabel:
          'ほんとうにそれだけなのでしょうか？キーワードから何か法則はないでしょうか？',
        description: [
          '今までのキーワード生成とかに先輩から返ってきた答えに法則はないでしょうか？',
        ],
        images: [
          {
            src: `${IMAGE_PASS}ans/step5/Step5_KeyWorld_change1.png`,
            alt: 'キーワード再生成 1段階目',
            caption: 'キーワード再生成',
            explanation: '2文字目に「ど」が入る',
          },
          {
            src: `${IMAGE_PASS}ans/step5/Step5_KeyWorld_change2.png`,
            alt: 'キーワード再生成 2段階目',
            caption: '修正後、キーワード再生成',
            explanation: '2文字目に「か」が入る',
          },
        ],
        detail: [
          '修正後のキーワード再生成は下記のようになり、2つのワードがわかります。',
          '「あかめ」……そう、かに先輩は赤目のため赤色が見えず、受験勉強で使った赤シートがかかったような状態になっていたのです（謎画像に赤が使われていないのはそのため）。',
          '本当に入力すべき答えは下記となるのです。',
        ],
        detailImages: [
          {
            src: `${IMAGE_PASS}ans/step5/Step5KeyWorld_last.png`,
            alt: '最終的なキーワード作成シート',
            caption: '最終的な画像は上記のようなものになります',
          },
        ],
      },
    ],
  },
];

export const TRUE_END_STORY_PARAGRAPHS = [
  '最終ゲートが完全に開かれ、ブラウザのアドレスバーに元の世界へのリンクが戻ってきた！',
  'そのとき、画面の奥から静かなメッセージが浮かび上がる――。',
  '黒幕：「……見事だ。本当に君なら、この子を助け出してくれると信じていたよ」',
  '黒幕の正体は、なんと【かに先輩と一緒に謎解きをしたくて謎解きプログラムを仕掛けた友人】だった！',
  '最初に「管理者」として声をかけてきたのも、この謎解きプログラムを仕込んだ友人自身だったのだ。',
  '黒幕：「いつも忙しいかに先輩と、どうしても一緒に謎解きがしたくてこんな謎解きプログラムを作ってしまった。でも、一人では難しすぎたようでね……謎解きが得意な君に助けを求めたんだ」',
  'かに先輩：「もー！びっくりしたカニ！でも、キミのおかげで最高の謎解きができたカニ！本当にありがとうカニー！！」',
  'こうして2人の仲直りを見届け、あなたは無事に元のブラウザ空間へと帰還した――。',
];