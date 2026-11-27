# ソースコード・型定義 改修TODO（保留分）

- [ ] `src/components/puzzle/PuzzlePage.tsx` 内のハードコード文言（`SUBMIT_RESULT_LABELS`、`'▲ 閉じる'` / `'▼ 開く'`、`'入手アイテム：'` など）を `src/const/puzzle/puzzleUi.ts` に切り出す
- [ ] `src/components/puzzle/InventoryAccordion.tsx` の `solvedResponseByStep` のキー仕様（`STEP_1`〜`STEP_4` と `LAST_PUZZLE` の扱い、およびキーワード変換ロジックの意図）を確認・整理する
- [ ] `src/components/end/ExplanationAccordion.tsx` の `renderTruthDropdowns` 内で `truthUi.toggleOpen` / `truthUi.toggleClosed` が参照されているか確認し、`EXPLANATION_TRUTH_DROPDOWN_TEXT` の利用箇所と整合させる
- [ ] `src/components/ProtectedRoute.tsx`（空ファイル）の扱いを確認し、不要であれば削除する（実体は `src/components/common/ProtectedRoute.tsx` を使用）
- [ ] ファイル名のスペル揺れ（`NotFouundPage.tsx`、`TpoPage.tsx` など）やインポートパスの整合性を必要に応じて整理する