import {
  type ScenarioDefinition,
  type ScenarioStepId,
} from '../../components/puzzle/type/puzzle';
import { IMAGE_PASS } from '../common/common';

const IWAOUGIGANI_URL = 'https://churaumi.okinawa/sp/fishbook/1560145347/';

export const SCENARIO_ORDER: ScenarioStepId[] = [
  'OP',
  'SCENARIO_1',
  'SCENARIO_2',
  'SCENARIO_3',
  'SCENARIO_4',
  'LAST_PUZZLE',
];

export const SCENARIOS: Record<ScenarioStepId, ScenarioDefinition> = {
  OP: {
    id: 'OP',
    stepNumber: 0,
    title: 'プロローグ：閉じ込められたブラウザ空間',
    storyText: [
      '「脱出を進む」を押した瞬間、画面が激しく明滅し、ブラウザの「戻る」ボタンも「×」ボタンも反応しなくなった！',
      '画面の隅から、ハサミをカチカチ鳴らす小さなカニがひょっこり現れた。',
      [
        '目が赤いカニだ。昔、美ら海水族館でみた「',
        {
          label: 'イワオウギガニ',
          url: IWAOUGIGANI_URL,
          external: true,
        },
        '」みたい。',
      ],
      'イワオウギガニ……当時、受験勉強で単語帳と暗記シートを使って必死に暗記していた頃の記憶がよぎる。受験は今はもう懐かしい思い出だ。',
      '赤や緑のシートを掲げて文字を隠して遊んでいたな……そういえば、赤い目をしているせいか、赤色の文字は背景に溶けて見えなくなってしまいそうな気もする。そんなことを思い出しながら少し懐かしい気持ちに浸っていると、カニが話しかけてきた。',
      'かに：「うわっ、キミもこの変なサイトに閉じ込められちゃったのか！？ボクは『かに』。『かに先輩』ってよんで。心配しないで、ボクはキミの味方！！一緒に脱出できるよう全力で手助けするカニ！」',
      'かに先輩：「キミと一緒なら絶対なんとかなるカニ！一緒に頑張ってこのサイトから脱出しよう！！」',
    ],
    puzzleTitle: '脱出の準備',
    puzzleContent:
      'かに先輩と協力して、すべてのロックを解除しよう！（※画像はタップ/クリックで拡大できます）',
    inputPlaceholder: '',
    hintEstimateMinutes: 1,
    hintText:
      'まずは「調査を開始する」ボタンを押して、ステップ1の謎を受け取ろう！',
  },
  SCENARIO_1: {
    id: 'SCENARIO_1',
    stepNumber: 1,
    title: 'ステップ1：謎を元にキーワード生成',
    storyText: [
      '画面に最初の謎とキーワード生成シートが表示された。',
      'かに先輩：「謎を解いてキーワードを作るカニ！」',
    ],
    puzzleTitle: '【ステップ1】キーワード生成',
    puzzleContent: '謎が複数ある。これを解いてみよう。',
    puzzleImages: [
      {
        id: 's1_riddle_1',
        src: `${IMAGE_PASS}quize/step1/Step1Q1.png`,
        alt: 'ステップ1 謎1',
        caption: '謎1',
        fixedWidthPx: 320,
        fixedHeightPx: 220,
      },
      {
        id: 's1_riddle_2',
        src: `${IMAGE_PASS}quize/step1/Step1Q2.png`,
        alt: 'ステップ1 謎2',
        caption: '謎2',
        fixedWidthPx: 320,
        fixedHeightPx: 220,
      },
      {
        id: 's1_riddle_3',
        src: `${IMAGE_PASS}quize/step1/Step1Q3.png`,
        alt: 'ステップ1 謎3',
        caption: '謎3',
        fixedWidthPx: 320,
        fixedHeightPx: 220,
      },
      {
        id: 's1_riddle_4',
        src: `${IMAGE_PASS}quize/step1/Step1Q4.png`,
        alt: 'ステップ1 謎4',
        caption: '謎4',
        fixedWidthPx: 320,
        fixedHeightPx: 220,
      },
      {
        id: 's1_keyword_sheet',
        src: `${IMAGE_PASS}quize/step1/Step1KeyWorld.png`,
        alt: 'ステップ1 キーワード生成シート',
        caption: 'キーワード生成（1,2文字目入力）',
        fixedWidthPx: 320,
        fixedHeightPx: 180,
      },
    ],
    toolNote: '※1,2文字目のみ入力する指示に従って送信しよう。',
    inputPlaceholder: 'キーワードを入力（例：きろ）',
    hintEstimateMinutes: 5,
    hintText:
      '謎をすべて解いてキーワード生成シートに入れてみよう。緑の箱が答えの場所みたい。',
  },
  SCENARIO_2: {
    id: 'SCENARIO_2',
    stepNumber: 2,
    title: 'ステップ2：新たな謎を手に入れた',
    storyText: [
      'なぜか『みどり』って返ってきた……なんだろう？',
      'また、次の謎を拾ったよ。',
      'かに先輩：「また新たな謎がある……一緒に解いてほしいカニ」',
    ],
    puzzleTitle: '【ステップ2】キーワード生成',
    puzzleContent: '謎を解いたらどんな文字ができる？',
    puzzleImages: [
      {
        id: 's2_riddle_1',
        src: `${IMAGE_PASS}quize/step2/Step2Q1.png`,
        alt: 'ステップ2 謎1',
        caption: '謎1',
        fixedWidthPx: 320,
        fixedHeightPx: 220,
      },
      {
        id: 's2_riddle_2',
        src: `${IMAGE_PASS}quize/step2/Step2Q2.png`,
        alt: 'ステップ2 謎2',
        caption: '謎2',
        fixedWidthPx: 320,
        fixedHeightPx: 220,
      },
      {
        id: 's2_riddle_3',
        src: `${IMAGE_PASS}quize/step2/Step2Q3.png`,
        alt: 'ステップ2 謎3',
        caption: '謎3',
        fixedWidthPx: 320,
        fixedHeightPx: 220,
      },
      {
        id: 's2_keyword_sheet',
        src: `${IMAGE_PASS}quize/step2/Step2KeyWorld.png`,
        alt: 'ステップ2 キーワード生成シート',
        caption: 'キーワード生成（3文字入力）',
        fixedWidthPx: 320,
        fixedHeightPx: 180,
      },
    ],
    toolNote: '※謎を解いてキーワードを導こう。',
    inputPlaceholder: 'キーワードを入力（例：いるか）',
    hintEstimateMinutes: 8,
    hintText: '謎を解いて緑の箱の文字を読んでみよう。',
  },
  SCENARIO_3: {
    id: 'SCENARIO_3',
    stepNumber: 3,
    title: 'ステップ3：キーワードの生成が違ったみたい',
    storyText: [
      'キーワード生成の紙が破れていたみたい。',
      'キーワードだけ再生成しよう。',
    ],
    puzzleTitle: '【ステップ3】ステップ1のキーワードを再作成しよう',
    puzzleContent: 'ステップ1のキーワード作成の順序が変わる。',
    puzzleImages: [
      {
        id: 's3_keyword_sheet',
        src: `${IMAGE_PASS}quize/step3/Step3KeyWorld.png`,
        alt: 'ステップ3 キーワード生成シート',
        caption: 'キーワード生成',
        fixedWidthPx: 320,
        fixedHeightPx: 200,
      },
    ],
    toolNote: '※「みりょく」から1,2文字目のみを入力する法則を確認しよう。',
    inputPlaceholder: 'キーワードを入力（例：みり）',
    hintEstimateMinutes: 10,
    hintText: '数字についてアナグラムかも……？',
  },
  SCENARIO_4: {
    id: 'SCENARIO_4',
    stepNumber: 4,
    title: 'ステップ4：謎2のキーワードも変わるみたい',
    storyText: [
      '緑の暗記シートを拾ったよ。ちなみに赤色の暗記シートは拾えなかった。',
      'かに先輩：「キーワードの作成シート、実は緑シートが張られてたみたい」',
    ],
    puzzleTitle: '【ステップ4】ステップ2のキーワードも変化しているみたい',
    puzzleContent: 'ステップ2のキーワード作成の順序が変わる。',
    puzzleImages: [
      {
        id: 's4_keyword_sheet',
        src: `${IMAGE_PASS}quize/step4/Step4KeyWorld.png`,
        alt: 'ステップ4 キーワード生成シート',
        caption: 'キーワード生成（まぎわ・3文字入力）',
        fixedWidthPx: 320,
        fixedHeightPx: 200,
      },
    ],
    toolNote: '緑シートがあるから何か謎が変わるのかな？',
    inputPlaceholder: 'キーワードを入力（例：まぎわ）',
    hintEstimateMinutes: 12,
    hintText: '緑のシートを重ねると囲われた文字が変わりそう。',
  },
  LAST_PUZZLE: {
    id: 'LAST_PUZZLE',
    stepNumber: 5,
    title: 'ステップ5：脱出しよう',
    storyText: [
      '「てかがみ」を拾ったよ。',
      '最後の謎がこれみたい。最後まで頑張って脱出しよう。',
    ],
    puzzleTitle: '【ステップ5】ラスト謎',
    puzzleContent: ['・赤・青・緑の3色の文字列がある。'].join('\n'),
    puzzleImages: [
      {
        id: 's5_last_puzzle',
        src: `${IMAGE_PASS}quize/step5/Step5KeyWorld.png`,
        alt: 'ステップ5 ラスト謎（赤・青・緑の文字列）',
        caption: 'ラスト謎（3色文字列）',
        fixedWidthPx: 340,
        fixedHeightPx: 220,
      },
    ],
    toolNote:
      'ラスト謎は1度しか提出できません。本当にそれでよいでしょうか？',
    inputPlaceholder: 'ラスト謎の答えを入力',
    hintEstimateMinutes: 18,
    hintText:
      'ラスト謎です。今まで拾ったアイテムと謎を振り返ってみよう。',
  },
};