export type ScenarioStepId =
  | 'OP'
  | 'SCENARIO_1'
  | 'SCENARIO_2'
  | 'SCENARIO_3'
  | 'SCENARIO_4'
  | 'LAST_PUZZLE';

export interface InventoryItem {
  id: string;
  name: string;
  description: string;
  acquiredAtStep: ScenarioStepId;
}

export interface SolvedRecord {
  step: ScenarioStepId;
  title: string;
  puzzleSummary: string;
  submittedKeyword: string;
  acquiredItemName?: string;
}

export type GameEndStatus = 'NONE' | 'TIME_UP' | 'BAD_END' | 'RETIRED' | 'TRUE_END';

export interface PuzzleImageAsset {
  id: string;
  src: string; // PNG / SVG のパス
  alt: string;
  caption?: string;
  // デバイス幅によらず固定表示するピクセルサイズ（未指定時はデフォルト固定値を使用）
  fixedWidthPx?: number;
  fixedHeightPx?: number;
}

export interface ScenarioDefinition {
  id: ScenarioStepId;
  stepNumber: number;
  title: string;
  storyText: StoryTextLine[];
  puzzleTitle: string;
  puzzleContent: string;
  puzzleImages?: PuzzleImageAsset[];
  toolNote?: string;
  inputPlaceholder: string;
  hintEstimateMinutes: number;
  hintText: string;
}

export interface OpStoryLinkItem {
  label: string;
  url: string;
  external?: boolean;
}

export type StoryTextLine = string | Array<string | OpStoryLinkItem>;

