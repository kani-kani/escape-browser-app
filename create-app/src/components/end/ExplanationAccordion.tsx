import React, { useState } from 'react';
import { END_UI_TEXT } from '../../const/end/endUi';
import {
  EXPLANATION_LIST,
  EXPLANATION_PUZZLE_DROPDOWN_TEXT,
  EXPLANATION_TRUTH_DROPDOWN_TEXT,
} from '../../const/end/explanations';
import { type ExplanationImage, type ExplanationTruthDropdown } from './type/end';

interface ExplanationAccordionProps {
  defaultOpen?: boolean;
}

const renderImageList = (images: ExplanationImage[] | undefined, groupClassName: string) => {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div
      className={`explanation-images ${groupClassName} w-full min-w-0 flex flex-col items-center gap-5 my-3`.trim()}
      style={{ width: '100%', maxWidth: '100%' }}
    >
      {images.map((img, idx) => (
        <figure
          key={`${img.src}-${idx}`}
          className="explanation-image-item w-full min-w-0 mx-auto flex flex-col items-center"
          style={{ width: '100%', maxWidth: '100%', margin: '0 auto' }}
        >
          {img.caption && (
            <figcaption className="explanation-image-caption mb-1.5 text-xs text-center">
              {img.caption}
            </figcaption>
          )}
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="explanation-image block w-full max-w-full min-w-0 h-auto mx-auto rounded-2xl object-contain"
            style={{
              display: 'block',
              width: '100%',
              maxWidth: '100%',
              height: 'auto',
              margin: '0 auto',
            }}
          />
          {img.explanation && (
            <p className="explanation-image-detail mt-2 w-full text-sm">
              {img.explanation}
            </p>
          )}
        </figure>
      ))}
    </div>
  );
};

const renderSummaryImages = (images?: ExplanationImage[]) => {
  if (!images || images.length === 0) {
    return null;
  }

  return (
    <div
      className="explanation-images summary-images w-full min-w-0 flex flex-col items-center gap-4 my-3"
      style={{ width: '100%', maxWidth: '100%' }}
    >
      {images.map((img, idx) => (
        <figure
          key={`${img.src}-${idx}`}
          className="explanation-image-item w-full min-w-0 mx-auto flex flex-col items-center"
          style={{ width: '100%', maxWidth: '100%', margin: '0 auto' }}
        >
          <img
            src={img.src}
            alt={img.alt}
            loading="lazy"
            className="explanation-image block w-full max-w-full min-w-0 h-auto mx-auto rounded-2xl object-contain"
            style={{
              display: 'block',
              width: '100%',
              maxWidth: '100%',
              height: 'auto',
              margin: '0 auto',
            }}
          />
          {img.caption && (
            <figcaption className="explanation-image-caption mt-1.5 text-xs text-center">
              {img.caption}
            </figcaption>
          )}
          {img.explanation && (
            <p className="explanation-image-detail mt-2 w-full text-sm">
              {img.explanation}
            </p>
          )}
        </figure>
      ))}
    </div>
  );
};

const renderAnswerPuzzleDropdown = (
  dropdownKey: string,
  images: ExplanationImage[] | undefined,
  isOpen: boolean,
  onToggle: (key: string) => void
) => {
  if (!images || images.length === 0) {
    return null;
  }

  const dropdownUi = EXPLANATION_PUZZLE_DROPDOWN_TEXT;

  return (
    <div className="answer-puzzle-dropdown my-3 w-full">
      <button
        type="button"
        className="accordion-header sub-accordion-header"
        onClick={() => onToggle(dropdownKey)}
        aria-expanded={isOpen}
      >
        <span>{dropdownUi.buttonLabel}</span>
        <span>{isOpen ? dropdownUi.toggleOpen : dropdownUi.toggleClosed}</span>
      </button>

      {isOpen && (
        <div className="accordion-body mt-2">
          {renderImageList(images, 'answer-images')}
        </div>
      )}
    </div>
  );
};

const renderTruthDescription = (description?: string | string[]) => {
  if (!description) {
    return null;
  }

  if (Array.isArray(description)) {
    return (
      <div className="truth-dropdown-description space-y-2">
        {description.map((line, idx) => (
          <p key={idx}>{line}</p>
        ))}
      </div>
    );
  }

  return <p>{description}</p>;
};

const renderDetailSection = (
  detail?: string | string[],
  detailImages?: ExplanationImage[]
) => {
  if (!detail && (!detailImages || detailImages.length === 0)) {
    return null;
  }

  return (
    <div className="explanation-detail-section min-w-0">
      {Array.isArray(detail) ? (
        <div className="space-y-2">
          {detail.map((line, idx) => (
            <p key={idx}>{line}</p>
          ))}
        </div>
      ) : (
        detail && <p>{detail}</p>
      )}
      {renderImageList(detailImages, 'detail-images')}
    </div>
  );
};

const renderTruthDropdowns = (
  itemId: string,
  truthDropdowns: ExplanationTruthDropdown[] | undefined,
  truthOpenMap: Record<string, boolean>,
  onToggleTruth: (key: string) => void,
  puzzleOpenMap: Record<string, boolean>,
  onTogglePuzzle: (key: string) => void
) => {
  if (!truthDropdowns || truthDropdowns.length === 0) {
    return null;
  }

  const truthUi = EXPLANATION_TRUTH_DROPDOWN_TEXT;

  return (
    <div className="truth-dropdown-list my-3 w-full space-y-3">
      {truthDropdowns.map((dropdown, idx) => {
        const truthKey = `${itemId}-truth-${idx}`;
        const nestedPuzzleKey = `${truthKey}-puzzle`;
        const isTruthOpen = !!truthOpenMap[truthKey];
        const isNestedPuzzleOpen = !!puzzleOpenMap[nestedPuzzleKey];

        return (
          <div key={truthKey} className="truth-dropdown w-full">
            <button
              type="button"
              className="accordion-header sub-accordion-header"
              onClick={() => onToggleTruth(truthKey)}
              aria-expanded={isTruthOpen}
            >
              <span>{dropdown.buttonLabel}</span>
              <span>{isTruthOpen ? truthUi.toggleOpen : truthUi.toggleClosed}</span>
            </button>

            {isTruthOpen && (
              <div className="accordion-body truth-dropdown-body mt-2">
                {renderTruthDescription(dropdown.description)}
                {renderAnswerPuzzleDropdown(
                  nestedPuzzleKey,
                  dropdown.images,
                  isNestedPuzzleOpen,
                  onTogglePuzzle
                )}
                {renderDetailSection(dropdown.detail, dropdown.detailImages)}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export const ExplanationAccordion: React.FC<ExplanationAccordionProps> = ({
  defaultOpen = false,
}) => {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() => {
    const init: Record<string, boolean> = {};
    EXPLANATION_LIST.forEach((item) => {
      init[item.id] = defaultOpen;
    });
    return init;
  });

  const [puzzleDropdownOpenIds, setPuzzleDropdownOpenIds] = useState<
    Record<string, boolean>
  >({});

  const [truthDropdownOpenIds, setTruthDropdownOpenIds] = useState<
    Record<string, boolean>
  >({});

  const { explanationAccordion: ui } = END_UI_TEXT;

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const togglePuzzleDropdown = (key: string) => {
    setPuzzleDropdownOpenIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleTruthDropdown = (key: string) => {
    setTruthDropdownOpenIds((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <section className="explanation-accordion-section">
      <h3>{ui.heading}</h3>
      {EXPLANATION_LIST.map((item) => {
        const isOpen = !!openIds[item.id];
        const isMultiSummary = Array.isArray(item.questionSummary);
        const isPuzzleDropdownOpen = !!puzzleDropdownOpenIds[item.id];

        return (
          <div key={item.id} className="exp-card">
            <button
              type="button"
              className="accordion-header"
              onClick={() => toggleItem(item.id)}
              aria-expanded={isOpen}
            >
              <span>{item.stepTitle}</span>
              <span>{isOpen ? ui.toggleOpen : ui.toggleClosed}</span>
            </button>
            {isOpen && (
              <div className="accordion-body">
                {isMultiSummary ? (
                  <div className="min-w-0">
                    <strong>{ui.summaryLabel}</strong>
                    <ul className="question-summary-list">
                      {(item.questionSummary as string[]).map((summaryLine, idx) => (
                        <li key={idx}>{summaryLine}</li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <div className="min-w-0">
                    <p>
                      <strong>{ui.summaryLabel}</strong> {item.questionSummary}
                    </p>
                  </div>
                )}

                {renderSummaryImages(item.questionSummaryImages)}

                <div className="min-w-0">
                  <p>
                    <strong>{ui.answerLabel}</strong>{' '}
                    <span className="keyword-highlight">{item.answer}</span>
                  </p>
                  {renderAnswerPuzzleDropdown(
                    item.id,
                    item.answerImages,
                    isPuzzleDropdownOpen,
                    togglePuzzleDropdown
                  )}
                </div>

                {renderTruthDropdowns(
                  item.id,
                  item.truthDropdown,
                  truthDropdownOpenIds,
                  toggleTruthDropdown,
                  puzzleDropdownOpenIds,
                  togglePuzzleDropdown
                )}

                {renderDetailSection(item.detail, item.detailImages)}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
};