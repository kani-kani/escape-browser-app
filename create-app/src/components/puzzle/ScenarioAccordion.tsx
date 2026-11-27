import React, { useEffect, useRef, useState } from 'react';
import { PUZZLE_UI_TEXT } from '../../const/puzzle/puzzleUi';
import { PuzzleImageViewer } from './PuzzleImageViewer';
import { type ScenarioDefinition, type SolvedRecord } from './type/puzzle';

interface ScenarioAccordionProps {
  scenario: ScenarioDefinition;
  isCurrent: boolean;
  solvedRecord?: SolvedRecord;
  onStartScenario1?: () => void;
}

export interface OpStoryLinkItem {
  label: string;
  url: string;
  external?: boolean;
}

export type OpStoryParagraph = string | Array<string | OpStoryLinkItem>;

const URL_SPLIT_REGEX = /(https?:\/\/[^\s]+)/g;
const IS_URL_REGEX = /^https?:\/\/[^\s]+$/;

const renderTextWithAutoUrls = (text: string, keyPrefix: string): React.ReactNode => {
  const parts = text.split(URL_SPLIT_REGEX);
  return parts.map((part, idx) => {
    if (!part) return null;
    if (IS_URL_REGEX.test(part)) {
      return (
        <a
          key={`${keyPrefix}-url-${idx}`}
          href={part}
          target="_blank"
          rel="noopener noreferrer"
          className="story-inline-link"
        >
          {part}
          <span className="external-link-indicator" aria-hidden="true">
            ↗
          </span>
        </a>
      );
    }
    return <React.Fragment key={`${keyPrefix}-txt-${idx}`}>{part}</React.Fragment>;
  });
};

const renderOpStoryLine = (line: unknown, lineIndex: number): React.ReactNode => {
  if (Array.isArray(line)) {
    return (
      <p key={lineIndex}>
        {line.map((seg, segIdx) => {
          if (typeof seg === 'string') {
            return renderTextWithAutoUrls(seg, `${lineIndex}-${segIdx}`);
          }
          if (seg && typeof seg === 'object' && 'url' in seg && 'label' in seg) {
            const linkItem = seg as OpStoryLinkItem;
            const isExternal = linkItem.external ?? /^https?:\/\//.test(linkItem.url);
            return (
              <a
                key={`${lineIndex}-seg-${segIdx}`}
                href={linkItem.url}
                className="story-inline-link"
                {...(isExternal
                  ? { target: '_blank', rel: 'noopener noreferrer' }
                  : {})}
              >
                {linkItem.label}
                {isExternal && (
                  <span className="external-link-indicator" aria-hidden="true">
                    ↗
                  </span>
                )}
              </a>
            );
          }
          return null;
        })}
      </p>
    );
  }

  if (typeof line === 'string') {
    return <p key={lineIndex}>{renderTextWithAutoUrls(line, `${lineIndex}`)}</p>;
  }

  return <p key={lineIndex}>{String(line)}</p>;
};

export const ScenarioAccordion: React.FC<ScenarioAccordionProps> = ({
  scenario,
  isCurrent,
  solvedRecord,
  onStartScenario1,
}) => {
  const [isOpen, setIsOpen] = useState<boolean>(isCurrent);
  const currentCardRef = useRef<HTMLDivElement | null>(null);
  const { scenarioAccordion: ui } = PUZZLE_UI_TEXT;

  // 現在進行中のシナリオになったら自動で開く（完了済みになったら閉じる）
  useEffect(() => {
    setIsOpen(isCurrent);
  }, [isCurrent]);

  // 「進行中」に切り替わったとき、または進行中カードが開かれたときに上部へスクロール
  useEffect(() => {
    if (!isCurrent || !isOpen) return;

    let raf2 = 0;
    const raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        currentCardRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      });
    });

    return () => {
      cancelAnimationFrame(raf1);
      cancelAnimationFrame(raf2);
    };
  }, [isCurrent, isOpen, scenario.id]);

  const isOp = scenario.id === 'OP';

  return (
    <div
      ref={isCurrent ? currentCardRef : null}
      className={`scenario-card ${isCurrent ? 'scenario-current' : 'scenario-past'}`}
    >
      <button
        type="button"
        className="accordion-header"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
      >
        <span className="accordion-title">
          {isCurrent ? ui.statusCurrent : ui.statusPast} {scenario.title}
        </span>
        <span className="accordion-toggle">
          {isOpen ? ui.toggleOpen : ui.toggleClosed}
        </span>
      </button>

      {isOpen && (
        <div className="accordion-body">
          <div className="story-paragraphs">
            {scenario.storyText.map((line, i) => {
              if (isOp) {
                return renderOpStoryLine(line, i);
              }
              const plainText =
                typeof line === 'string'
                  ? line
                  : line.map((seg) => (typeof seg === 'string' ? seg : seg.label)).join('');
              return <p key={i}>{plainText}</p>;
            })}
          </div>

          <div className="puzzle-box">
            <h4>{scenario.puzzleTitle}</h4>
            <pre className="puzzle-content">{scenario.puzzleContent}</pre>

            {scenario.puzzleImages && (
              <PuzzleImageViewer images={scenario.puzzleImages} />
            )}

            {scenario.toolNote && (
              <div className="tool-note-box">{scenario.toolNote}</div>
            )}
          </div>

          {solvedRecord && (
            <div className="solved-badge-box">
              <strong>{ui.solvedBadgePrefix}</strong>「{solvedRecord.submittedKeyword}」
            </div>
          )}

          {isCurrent && isOp && onStartScenario1 && (
            <div className="op-action">
              <button
                type="button"
                className="btn btn-primary"
                onClick={onStartScenario1}
              >
                {ui.startScenario1Button}
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};
