import { useId } from "react";
import { useDraggable } from "./stickers";
import "./HighlightBox.css";

// Hand-drawn presentation-board sticker shown on the box's top-right corner.
export function PosterSticker() {
  return (
    <>
      <g fill="#fff" stroke="#fff" strokeWidth="13" strokeLinejoin="round" strokeLinecap="round">
        <path d="M12 14 Q32 10 52 13 L50 46 Q31 50 13 47 Z" />
        <path d="M24 47 L21 58 M40 47 L43 58" fill="none" />
      </g>
      <g stroke="#2b1600" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
        <path d="M24 47 L21 58 M40 47 L43 58" fill="none" />
        <path d="M12 14 Q32 10 52 13 L50 46 Q31 50 13 47 Z" fill="#f26b3a" />
        <path d="M19 21 Q32 19 45 20 L44 35 Q32 36 19 35 Z" fill="#ffe3a3" strokeWidth="2.5" />
        <path d="M32 22 L34 26 L38 28 L34 30 L32 34 L30 30 L26 28 L30 26 Z" fill="#2b1600" strokeWidth="1.5" />
        <path d="M19 41 H38" fill="none" strokeWidth="2.5" />
      </g>
    </>
  );
}

/**
 * Scalloped announcement box with an optional draggable sticker.
 *
 * Usage:
 *   <HighlightBox title="UIST 2026" sticker={<PosterSticker />}>
 *     Not there in person, but my poster <a className="custom-link" href="...">Tasteply</a> is!
 *   </HighlightBox>
 *
 * `sticker` is SVG content drawn in a "-8 -8 80 80" viewBox; omit it for no sticker.
 */
function HighlightBox({ title, sticker, children }) {
  const drag = useDraggable();
  const filterId = `highlight-outline-${useId().replace(/:/g, "")}`;

  return (
    <div className="highlight-box">
      <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
        <filter id={filterId} x="-5%" y="-10%" width="110%" height="120%">
          <feMorphology in="SourceAlpha" operator="dilate" radius="0.8" result="d" />
          <feComposite in="d" in2="SourceAlpha" operator="out" result="ring" />
          <feFlood floodColor="#2b1600" result="c" />
          <feComposite in="c" in2="ring" operator="in" result="line" />
          <feMerge>
            <feMergeNode in="SourceGraphic" />
            <feMergeNode in="line" />
          </feMerge>
        </filter>
      </svg>
      <span className="highlight-bg" style={{ filter: `url(#${filterId})` }} aria-hidden="true" />
      {sticker && (
        <svg
          className={`highlight-sticker${drag.dragging ? " dragging" : ""}${drag.moved ? " moved" : ""}`}
          style={drag.style}
          {...drag.dragProps}
          viewBox="-8 -8 80 80"
          aria-hidden="true"
        >
          {sticker}
        </svg>
      )}
      {title && <div className="highlight-title">{title}</div>}
      <span>{children}</span>
    </div>
  );
}

export default HighlightBox;
