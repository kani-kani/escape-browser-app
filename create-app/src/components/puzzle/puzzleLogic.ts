import { PUZZLE_EVALUATION_TEXT } from '../../const/puzzle/puzzleMessages';
import { type InventoryItem, type ScenarioStepId } from './type/puzzle';

export interface EvaluationResult {
  type: 'ADVANCE' | 'WRONG' | 'BAD_END' | 'TRUE_END';
  nextStep?: ScenarioStepId;
  message: string;
  acquiredItem?: InventoryItem;
  replaceItemIds?: string[];
}

// 総当たり耐性を少し上げるためのソルト（任意の文字列に変更してください）
const PUZZLE_SALT = 'crab-escape-salt-2026:';

const normalizeInput = (raw: string): string => {
  return raw.trim().replace(/\s+/g, '').normalize('NFKC').toLowerCase();
};

const sha256Hex = async (text: string): Promise<string> => {
  const encoder = new TextEncoder();
  const data = encoder.encode(`${PUZZLE_SALT}${text}`);
  const hashBuffer = await crypto.subtle.digest('SHA-256', data);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
};

const HASHES = {
  SCENARIO_1: ['f76efc01540830c4fb394e2bccb6284112f55662fe0d5d876025095555c8f813'],
  SCENARIO_2: ['552c215c40b395faa64e1b9d9c8bd7f50200edb3d52c0aad27928a272ac83848'],
  SCENARIO_3: ['0aec1eabf616881a61a8d04d8bc2dbf7eec38a73c459e66c998cc1287e9eeba8'],
  SCENARIO_4: ['41b698b5ab4f0bf6fda65a3d81a99b197a3dd3007212453c1777fdf4a3c1f41e'],
  LAST_TRUE_END: ['45efb26fe1223fa65931ef0a3db976da3874ad0b8504232dbd3f0b09fcde0382'],
};

const matchesAnyHash = async (input: string, targetHashes: string[]): Promise<boolean> => {
  const digest = await sha256Hex(input);
  return targetHashes.includes(digest);
};

export const evaluateKeyword = async (
  step: ScenarioStepId,
  rawInput: string
): Promise<EvaluationResult> => {
  const input = normalizeInput(rawInput);

  if (!input) {
    return {
      type: 'WRONG',
      message: PUZZLE_EVALUATION_TEXT.emptyInput,
    };
  }

  switch (step) {
    case 'SCENARIO_1': {
      if (await matchesAnyHash(input, HASHES.SCENARIO_1)) {
        return {
          type: 'ADVANCE',
          nextStep: 'SCENARIO_2',
          message: PUZZLE_EVALUATION_TEXT.scenario1.successMessage,
        };
      }
      return {
        type: 'WRONG',
        message: PUZZLE_EVALUATION_TEXT.scenario1.wrongMessage,
      };
    }

    case 'SCENARIO_2': {
      if (await matchesAnyHash(input, HASHES.SCENARIO_2)) {
        return {
          type: 'ADVANCE',
          nextStep: 'SCENARIO_3',
          message: PUZZLE_EVALUATION_TEXT.scenario2.successMessage,
          acquiredItem: { ...PUZZLE_EVALUATION_TEXT.scenario2.acquiredItem },
        };
      }
      return {
        type: 'WRONG',
        message: PUZZLE_EVALUATION_TEXT.scenario2.wrongMessage,
      };
    }

    case 'SCENARIO_3': {
      if (await matchesAnyHash(input, HASHES.SCENARIO_3)) {
        return {
          type: 'ADVANCE',
          nextStep: 'SCENARIO_4',
          message: PUZZLE_EVALUATION_TEXT.scenario3.successMessage,
          replaceItemIds: ['item_a', 'sheet_v0'],
        };
      }
      return {
        type: 'WRONG',
        message: PUZZLE_EVALUATION_TEXT.scenario3.wrongMessage,
      };
    }

    case 'SCENARIO_4': {
      if (await matchesAnyHash(input, HASHES.SCENARIO_4)) {
        return {
          type: 'ADVANCE',
          nextStep: 'LAST_PUZZLE',
          message: PUZZLE_EVALUATION_TEXT.scenario4.successMessage,
          replaceItemIds: ['item_b'],
          acquiredItem: { ...PUZZLE_EVALUATION_TEXT.scenario4.acquiredItem },
        };
      }
      return {
        type: 'WRONG',
        message: PUZZLE_EVALUATION_TEXT.scenario4.wrongMessage,
      };
    }

    case 'LAST_PUZZLE': {
      if (await matchesAnyHash(input, HASHES.LAST_TRUE_END)) {
        return {
          type: 'TRUE_END',
          message: PUZZLE_EVALUATION_TEXT.lastPuzzle.trueEndMessage,
        };
      }

      if (input.length >= 1) {
        return {
          type: 'BAD_END',
          message: PUZZLE_EVALUATION_TEXT.lastPuzzle.badEndMessage,
        };
      }

      return {
        type: 'WRONG',
        message: PUZZLE_EVALUATION_TEXT.lastPuzzle.wrongShortMessage,
      };
    }

    default:
      return {
        type: 'WRONG',
        message: PUZZLE_EVALUATION_TEXT.unknownError,
      };
  }
};