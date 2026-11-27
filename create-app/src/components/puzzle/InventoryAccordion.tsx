import React, { useState } from 'react';
import { PUZZLE_UI_TEXT } from '../../const/puzzle/puzzleUi';
import { type InventoryItem, type SolvedRecord } from './type/puzzle';

interface InventoryAccordionProps {
  items: InventoryItem[];
  solvedRecords: SolvedRecord[];
}

const resolveStepNumberLabel = (step: string, title: string): string => {
  const stepMatch = step.match(/(\d+)/);
  if (stepMatch) return stepMatch[1];

  const titleMatch = title.match(/ステップ\s*(\d+)|シナリオ\s*(\d+)/);
  if (titleMatch) return titleMatch[1] ?? titleMatch[2];

  return step;
};

const resolveStepInsertChar = (
  step: string,
  stepLabel: string,
  byStep: Record<string, string>
): string | undefined => {
  if (byStep[step]) {
    return byStep[step];
  }
  const normalizedKey = `STEP_${stepLabel}`;
  if (byStep[normalizedKey]) {
    return byStep[normalizedKey];
  }
  return undefined;
};

const buildTransformedResponse = (
  submittedKeyword: string,
  insertChar: string | undefined,
  defaultResponse: string
): string => {
  if (!insertChar) {
    return defaultResponse;
  }
  const chars = Array.from(submittedKeyword);
  if (chars.length === 0) {
    return insertChar;
  }
  return [chars[0], insertChar, ...chars.slice(1)].join('');
};

export const InventoryAccordion: React.FC<InventoryAccordionProps> = ({
  items,
  solvedRecords,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(true);
  const { inventory: ui } = PUZZLE_UI_TEXT;

  return (
    <section className="inventory-accordion">
      <button
        type="button"
        className="accordion-header inventory-header"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span>
          {ui.headerTitle}（{ui.itemsCountPrefix}
          {items.length}
          {ui.itemsCountUnit} / {ui.solvedCountPrefix}
          {solvedRecords.length}
          {ui.solvedCountUnit}）
        </span>
        <span>{isOpen ? ui.toggleOpen : ui.toggleClosed}</span>
      </button>

      {isOpen && (
        <div className="inventory-body">
          <div className="inventory-section">
            <h4>{ui.itemsSectionTitle}</h4>
            <div className="item-grid">
              {items.map((item) => (
                <div
                  key={item.id}
                  className={`item-card`}
                >
                  <div className="item-name">
                    {item.name}
                  </div>
                  <p className="item-desc">{item.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="inventory-section">
            <h4>{ui.solvedSectionTitle}</h4>
            {solvedRecords.length === 0 ? (
              <p className="empty-text">{ui.emptySolvedText}</p>
            ) : (
              <ul className="solved-list">
                {solvedRecords.map((rec, index) => {
                  const stepStr = String(rec.step);
                  const stepLabel = resolveStepNumberLabel(stepStr, rec.title);
                  const insertChar = resolveStepInsertChar(
                    stepStr,
                    stepLabel,
                    ui.solvedResponseByStep
                  );
                  const transformed = buildTransformedResponse(
                    rec.submittedKeyword,
                    insertChar,
                    ui.solvedDefaultResponse
                  );
                  const formattedResponse = `${ui.solvedResponsePrefix}${transformed.replace(/^「|」$/g, '')}${ui.solvedResponseSuffix}`;

                  return (
                    <li key={index} className="solved-list-item">
                      <strong>
                        {ui.solvedStepPrefix}
                        {stepLabel}
                      </strong>
                      {ui.solvedInputPrefix}
                      <span className="keyword-highlight">{rec.submittedKeyword}</span>
                      {ui.solvedInputSuffix}
                      <span className="response-highlight">{formattedResponse}</span>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </section>
  );
};