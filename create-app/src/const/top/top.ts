export const TOP_INTRO_LINES = [
  'ようこそ、とあるブラウザからの脱出へ',
  '私はこのページの管理者です。',
  '皆さんはどうしてこのページへたどり着かれたのでしょう……？',
  '謎好き？脱出好き？',
  'さて、皆さん、脱出する準備はできましたか？',
] as const;

export const TOP_UI_TEXT = {
  loadingStats: 'システム統計データを同期中...',
  statsLabels: {
    firstTrySuccessCount: '一発成功者数',
    trappedCount: '閉じ込められた方',
    averageEscapeMinutes: '平均脱出時間',
    unitPeople: '人',
    unitMinutes: '分',
  },
  choices: {
    yesButton: '→ はい',
    noButton: '→ いいえ',
  },
  resumeBanner: {
    notice: '※ 進行中の脱出セッションが保存されています。',
    buttonLabel: '前回の続きから再開する',
  },
  yesDialog: {
    title: '警告：ブラウザ空間への接続確認',
    confirmLabel: '脱出を進む',
    cancelLabel: 'やっぱり戻る',
    paragraphs: [
      '一度足を踏み入れると、謎を解き明かすまでこのブラウザから出られなくなります。',
      'この空間の管理人として、ささやかな謎解きプログラムを用意しておきました。本当に脱出を始めますか？',
      '※（注）出られなくと表現していますが、ブラウザバックなどの操作はできます。閉じ込められる状態だと思ってお楽しみください。',
    ],
  },
  noDialog: {
    title: '管理者からのメッセージ',
    confirmLabel: '気が変わった（脱出を進む）',
    cancelLabel: '閉じる',
    paragraphs: [
      'おや、まだ心の準備ができていないようですね。管理人としては少し残念ですが、いつでも挑戦をお待ちしています。',
      'ですが、あなたがこのページを開いた時点で、すでに小さなカニが助けを待っているかもしれませんよ……？',
    ],
  },
} as const;