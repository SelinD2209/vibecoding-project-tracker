/**
 * Replaced-score avatar, 4 stages. Paths exported 1:1 from the Figma component "Replace avatar"
 * (Stage=Human / Antenna / Half-bot / Robot). Only the colors are parameterized:
 * the figure uses currentColor (#111111 in Figma), the eyes/mouth use `cutout` (white in Figma),
 * so the Delegate button can render the robot white on black.
 *
 * Score → stage (Figma component description, CLAUDE.md):
 *   0–24 % Human "Endangered" · 25–59 % Antenna "Botched" · 60–89 % Half-bot "Human API" · 90–100 % Robot "Replaced"
 */

export const STAGES_BY_SCORE = [
  { min: 90, stage: 'robot', name: 'Replaced' },
  { min: 60, stage: 'half-bot', name: 'Human API' },
  { min: 25, stage: 'antenna', name: 'Botched' },
  { min: 0, stage: 'human', name: 'Endangered' },
];

export function stageForScore(percent) {
  return STAGES_BY_SCORE.find((s) => percent >= s.min);
}

const ANTENNA = (
  <>
    <path d="M11 1.17857V3.14286" strokeWidth="1.8" strokeLinecap="round" stroke="currentColor" />
    <path
      d="M11 2.35714C11.6075 2.35714 12.1 1.86466 12.1 1.25714C12.1 0.64963 11.6075 0.157143 11 0.157143C10.3925 0.157143 9.9 0.64963 9.9 1.25714C9.9 1.86466 10.3925 2.35714 11 2.35714Z"
      fill="currentColor"
    />
  </>
);

function Paths({ stage, cutout }) {
  switch (stage) {
    case 'antenna':
      return (
        <>
          {ANTENNA}
          <path
            d="M11 13.3571C13.8206 13.3571 16.1071 11.0706 16.1071 8.25C16.1071 5.4294 13.8206 3.14286 11 3.14286C8.1794 3.14286 5.89286 5.4294 5.89286 8.25C5.89286 11.0706 8.1794 13.3571 11 13.3571Z"
            fill="currentColor"
          />
          <path
            d="M13.3571 7.07143H12.5714C12.2243 7.07143 11.9429 7.35285 11.9429 7.7V8.64286C11.9429 8.99001 12.2243 9.27143 12.5714 9.27143H13.3571C13.7043 9.27143 13.9857 8.99001 13.9857 8.64286V7.7C13.9857 7.35285 13.7043 7.07143 13.3571 7.07143Z"
            fill={cutout}
          />
          <path d="M2.75 21.2143C2.75 16.1071 6.28571 13.75 11 13.75C15.7143 13.75 19.25 16.1071 19.25 21.2143H2.75Z" fill="currentColor" />
        </>
      );
    case 'half-bot':
      return (
        <>
          {ANTENNA}
          <path
            d="M13.3571 3.14286H8.64286C6.9071 3.14286 5.5 4.54996 5.5 6.28571V9.82143C5.5 11.5572 6.9071 12.9643 8.64286 12.9643H13.3571C15.0929 12.9643 16.5 11.5572 16.5 9.82143V6.28571C16.5 4.54996 15.0929 3.14286 13.3571 3.14286Z"
            fill="currentColor"
          />
          <path
            d="M9.11429 6.67857H8.32857C7.98142 6.67857 7.7 6.95999 7.7 7.30714V8.25C7.7 8.59715 7.98142 8.87857 8.32857 8.87857H9.11429C9.46144 8.87857 9.74286 8.59715 9.74286 8.25V7.30714C9.74286 6.95999 9.46144 6.67857 9.11429 6.67857Z"
            fill={cutout}
          />
          <path
            d="M13.6714 6.67857H12.8857C12.5386 6.67857 12.2571 6.95999 12.2571 7.30714V8.25C12.2571 8.59715 12.5386 8.87857 12.8857 8.87857H13.6714C14.0186 8.87857 14.3 8.59715 14.3 8.25V7.30714C14.3 6.95999 14.0186 6.67857 13.6714 6.67857Z"
            fill={cutout}
          />
          <path d="M2.75 21.2143C2.75 16.5 6.28571 14.1429 11 14.1429C15.7143 14.1429 19.25 16.5 19.25 21.2143H2.75Z" fill="currentColor" />
        </>
      );
    case 'robot':
      return (
        <>
          {ANTENNA}
          <path
            d="M15.7143 3.14286H6.28571C5.63481 3.14286 5.10714 3.67052 5.10714 4.32143V11.7857C5.10714 12.4366 5.63481 12.9643 6.28571 12.9643H15.7143C16.3652 12.9643 16.8929 12.4366 16.8929 11.7857V4.32143C16.8929 3.67052 16.3652 3.14286 15.7143 3.14286Z"
            fill="currentColor"
          />
          <path
            d="M9.50714 6.52143H7.77857C7.605 6.52143 7.46429 6.66214 7.46429 6.83571V8.56429C7.46429 8.73786 7.605 8.87857 7.77857 8.87857H9.50714C9.68072 8.87857 9.82143 8.73786 9.82143 8.56429V6.83571C9.82143 6.66214 9.68072 6.52143 9.50714 6.52143Z"
            fill={cutout}
          />
          <path
            d="M14.2214 6.52143H12.4929C12.3193 6.52143 12.1786 6.66214 12.1786 6.83571V8.56429C12.1786 8.73786 12.3193 8.87857 12.4929 8.87857H14.2214C14.395 8.87857 14.5357 8.73786 14.5357 8.56429V6.83571C14.5357 6.66214 14.395 6.52143 14.2214 6.52143Z"
            fill={cutout}
          />
          <path d="M8.64286 10.6857H13.3571" strokeWidth="1.2" strokeLinecap="round" stroke={cutout} />
          <path
            d="M3.14286 21.2143V16.5C3.14286 15.1643 4.16429 14.1429 5.5 14.1429H16.5C17.8357 14.1429 18.8571 15.1643 18.8571 16.5V21.2143H3.14286Z"
            fill="currentColor"
          />
          <path d="M3.53571 7.85714V10.2143M18.4643 7.85714V10.2143" strokeWidth="1.8" strokeLinecap="round" stroke="currentColor" />
        </>
      );
    default: // human
      return (
        <>
          <path
            d="M11 12.9643C13.8206 12.9643 16.1071 10.6777 16.1071 7.85714C16.1071 5.03655 13.8206 2.75 11 2.75C8.1794 2.75 5.89286 5.03655 5.89286 7.85714C5.89286 10.6777 8.1794 12.9643 11 12.9643Z"
            fill="currentColor"
          />
          <path d="M2.75 21.2143C2.75 16.1071 6.28571 13.75 11 13.75C15.7143 13.75 19.25 16.1071 19.25 21.2143H2.75Z" fill="currentColor" />
        </>
      );
  }
}

/** Decorative: the score text next to it carries the meaning. */
export default function ReplaceAvatar({ stage = 'human', cutout = 'white', className = '' }) {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <Paths stage={stage} cutout={cutout} />
    </svg>
  );
}
