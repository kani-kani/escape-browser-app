import React, { useEffect, useState } from 'react';
import { PUZZLE_UI_TEXT } from '../../const/puzzle/puzzleUi';
import { type PuzzleImageAsset } from './type/puzzle';

interface PuzzleImageViewerProps {
  images: PuzzleImageAsset[];
}

const DEFAULT_FIXED_WIDTH_PX = 320;
const DEFAULT_FIXED_HEIGHT_PX = 200;

export const PuzzleImageViewer: React.FC<PuzzleImageViewerProps> = ({ images }) => {
  const [zoomedImage, setZoomedImage] = useState<PuzzleImageAsset | null>(null);
  const { imageViewer: ui } = PUZZLE_UI_TEXT;

  useEffect(() => {
    if (!zoomedImage) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setZoomedImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [zoomedImage]);

  if (!images || images.length === 0) return null;

  return (
    <>
      <div className="puzzle-images-grid">
        {images.map((img) => {
          const widthPx = img.fixedWidthPx ?? DEFAULT_FIXED_WIDTH_PX;
          const heightPx = img.fixedHeightPx ?? DEFAULT_FIXED_HEIGHT_PX;

          return (
            <figure key={img.id} className="puzzle-image-card">
              <button
                type="button"
                className="puzzle-image-zoom-trigger"
                onClick={() => setZoomedImage(img)}
                aria-label={`${img.alt}${ui.zoomAriaSuffix}`}
                style={{
                  width: `${widthPx}px`,
                  height: `${heightPx}px`,
                  minWidth: `${widthPx}px`,
                  minHeight: `${heightPx}px`,
                  maxWidth: `${widthPx}px`,
                  maxHeight: `${heightPx}px`,
                }}
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  draggable={false}
                  style={{
                    width: `${widthPx}px`,
                    height: `${heightPx}px`,
                    minWidth: `${widthPx}px`,
                    minHeight: `${heightPx}px`,
                    maxWidth: `${widthPx}px`,
                    maxHeight: `${heightPx}px`,
                  }}
                />
                <span className="puzzle-image-zoom-badge">{ui.zoomBadge}</span>
              </button>
              {img.caption && (
                <figcaption className="puzzle-image-caption">{img.caption}</figcaption>
              )}
            </figure>
          );
        })}
      </div>

      {zoomedImage && (
        <div
          className="image-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomedImage.alt}${ui.dialogAriaSuffix}`}
          onClick={() => setZoomedImage(null)}
        >
          <div
            className="image-lightbox-content"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="image-lightbox-header">
              <span className="image-lightbox-title">
                {zoomedImage.caption ?? zoomedImage.alt}
              </span>
              <button
                type="button"
                className="image-lightbox-close"
                onClick={() => setZoomedImage(null)}
                aria-label={ui.closeAriaLabel}
              >
                {ui.closeButton}
              </button>
            </div>
            <div className="image-lightbox-body">
              <img
                src={zoomedImage.src}
                alt={zoomedImage.alt}
                className="image-lightbox-img"
              />
            </div>
          </div>
        </div>
      )}
    </>
  );
};