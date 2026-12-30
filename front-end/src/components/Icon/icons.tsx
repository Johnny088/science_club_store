import type { ReactNode } from 'react';

export type IconPaint = {
  fill: string;
  stroke: string;
};

type IconDefinition = {
  viewBox: string;
  defaultFill: string;
  defaultStroke: string;
  render: (paint: IconPaint) => ReactNode;
};

/**
 * Central SVG icon map.
 * `fill` / `stroke` passed to <Icon /> override the main paint of an icon.
 * Use `fill` for the main body color and `stroke` for outlines.
 */
export const ICON_MAP = {
  heart: {
    viewBox: '0 0 40 40',
    defaultFill: '#FFD23F',
    defaultStroke: '#16130F',
    render: ({ fill, stroke }) => (
      <>
        <path
          d="M12 2.66667L9.46667 2.96667L7.06667 3.83334L6 4.45001L4.4 5.73334L2.85 7.60001L1.73333 9.80001L1.13333 12.1333L1 13.4667L1.05 15.0667L1.5 17.6L2.66667 20.8L4 23.2L6.26667 26.2667L8.33333 28.5333L12.7333 32.8L16.9333 36.1167L20 38.0833L20.9333 38.3L22 38.1667L22.8 37.8L26.5333 35.2333L30.4 32.0167L33.5333 28.8L35.8667 25.7333L36.9833 23.8667L37.7667 22.2667L38.4 20.5333L38.85 18.8L39.1333 15.8667L39 14.2667L38.6833 12.8L37.6 10.25L36.1333 8.26667L32.6667 4.93334L31.7333 4.28334L30 3.41667L27.3333 2.75001L25.6 2.66667L24.5333 2.76667L22 3.43334L20.5667 4.13334L18.9333 5.2L17.4667 4.15L15.8667 3.38334L13.8667 2.83334L12 2.66667Z"
          fill="#FFFDF5"
          fillRule="evenodd"
          clipRule="evenodd"
        />
        <path
          d="M13.2833 5.95001L10.8833 6.45L8.88332 7.40001L7.19998 8.75001L5.89998 10.35L4.88332 12.35L4.34998 14.4833L4.31665 17.15L4.68332 19.2833L5.33332 21.2833L6.48332 23.6833L8.48332 26.6667L10.4833 29.0167L13.4166 31.85L17.4166 35.0167L20.25 36.8833L20.8833 37.0667L21.55 37.0167L23.8167 35.6667L25.8166 34.2333L29.5166 31.15L32.6166 27.9667L34.8666 25.0167L35.9 23.2833L36.6666 21.6833L37.6333 18.6167L37.9166 15.8167L37.8167 14.4833L37.5 13.0167L36.5166 10.75L35.15 8.93334L33.2833 7.40001L31.0167 6.36667L28.4833 5.91667L25.95 6.15001L24.6166 6.56667L23.2833 7.20001L22 8.08334L21.15 8.86667L19.0166 7.28334L17.55 6.56667L15.6833 6.05001L13.2833 5.95001Z"
          fill={stroke}
          fillRule="evenodd"
          clipRule="evenodd"
        />
        <path
          d="M11.2 7.05L9.73337 7.4L8.40004 8.06667L6.93337 9.36667L6.08337 10.6667L5.58337 12L5.33337 13.6L5.51671 15.7333L5.98337 17.4667L6.65004 19.0667L7.70004 20.9333L8.93337 22.6833L10.6167 24.6667L12.4 26.45L14.6667 28.4333L17.2334 30.4L19.0667 31.5333L21.8667 29.5833L25.3334 26.7L28.1 23.8667L30.1334 21.2L31.65 18.4L32.3334 16.4L32.6667 13.8667L32.5834 12.8L32.35 11.7333L31.45 9.86667L30.2667 8.56667L28.9334 7.68333L27.3334 7.13333L26.2667 7L25.2 7.05L24.1334 7.28333L23.2 7.63333L21.4667 8.85L19.8667 10.85L19.4667 11.0833L18.9334 11.1667L18.1334 10.85L16.6667 8.98333L14.9334 7.71667L13.0667 7.08333L11.2 7.05Z"
          fill={fill}
          fillRule="evenodd"
          clipRule="evenodd"
        />
        <path
          d="M11.2 3.86668L9.86663 4.06668L8.79996 4.36668L7.73329 4.80001L6.79996 5.31668L5.86663 6.00001L5.11663 6.66668L3.81663 8.26668L3.26663 9.20001L2.79996 10.2667L2.46663 11.3333L2.26663 12.4L2.16663 13.4667L2.23329 15.0667L2.59996 17.2L3.24996 19.2L4.39996 21.6L5.04996 22.6667L6.39996 24.5833L8.39996 26.9333L11.3333 29.7667L12.8 31L15.3333 32.9333L18.1666 34.8L18.8 34.9833L19.4666 34.9333L20 34.7L21.7333 33.5833L23.7333 32.15L27.4333 29.0667L29.2 27.35L30.5333 25.8833L31.8333 24.2667L32.7833 22.9333L33.8166 21.2L34.5833 19.6L35.1833 18L35.55 16.5333L35.8 14.8L35.8333 13.7333L35.7333 12.4L35.4166 10.9333L35.15 10.1333L34.4333 8.66668L33.7 7.60001L33.0666 6.85001L32.3 6.13334L31.2 5.31668L30.2666 4.80001L28.9333 4.28334L27.8666 4.01668L26.4 3.83334L24.9333 3.90001L23.8666 4.06668L22.5333 4.48334L21.2 5.11666L19.9166 6.00001L19.0666 6.78334L18.9333 6.76668L18.2666 6.16668L16.9333 5.20001L15.4666 4.48334L13.6 3.96668L12.6666 3.86668H11.2ZM10.9166 7.60001L12 7.50001L12.9333 7.58334L14.1333 7.90001L14.6666 8.13334L15.4666 8.61668L16.3 9.33334L17.8666 11.2667L18.4 11.5667L18.9333 11.6667L19.6 11.5667L20.1333 11.2667L21.8333 9.20001L22.6666 8.53334L23.4666 8.06668L24.2666 7.75001L25.2 7.55001L26.2666 7.50001L27.2 7.61668L28.6666 8.11668L29.9333 8.93334L31.0166 10.1333L31.7833 11.6L32.0166 12.4L32.15 13.3333L32.1333 14.5333L31.9666 15.7333L31.6666 16.9333L31.2333 18.1333L30.5833 19.4667L29.7 20.9333L27.7333 23.5167L25.0666 26.2667L21.6 29.1667L19.0666 30.9333L18.9333 30.95L17.5333 30L15.0666 28.1167L12.7833 26.1333L11.0666 24.4L9.34996 22.4L8.11663 20.6667L7.08329 18.8L6.46663 17.3333L6.03329 15.7333L5.83329 13.6L6.04996 12.1333L6.51663 10.9333L7.28329 9.73334L8.23329 8.80001L9.33329 8.11668L10.9166 7.60001Z"
          fill={stroke}
          fillRule="evenodd"
          clipRule="evenodd"
        />
      </>
    ),
  },

  star: {
    viewBox: '0 0 24 24',
    defaultFill: '#fff',
    defaultStroke: '#000',
    render: ({ fill, stroke }) => (
      <path
        d="M12 2.6l2.9 5.88 6.49.94-4.7 4.58 1.11 6.47L12 17.42l-5.8 3.05 1.11-6.47-4.7-4.58 6.49-.94L12 2.6z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    ),
  },

  comment: {
    viewBox: '0 0 24 24',
    defaultFill: 'none',
    defaultStroke: 'currentColor',
    render: ({ fill, stroke }) => (
      <path
        d="M21 12a7 7 0 0 1-7 7H7l-4 3v-5.5A7 7 0 0 1 3 12V9a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v3Z"
        fill={fill}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
    ),
  },

  chevronLeft: {
    viewBox: '0 0 24 24',
    defaultFill: 'none',
    defaultStroke: 'currentColor',
    render: ({ fill, stroke }) => (
      <path
        d="M15 4.5 7.5 12 15 19.5"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },

  chevronRight: {
    viewBox: '0 0 24 24',
    defaultFill: 'none',
    defaultStroke: 'currentColor',
    render: ({ fill, stroke }) => (
      <path
        d="M9 4.5 16.5 12 9 19.5"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },

  pin: {
    viewBox: '0 0 24 24',
    defaultFill: '#ffd23f',
    defaultStroke: '#000',
    render: ({ fill, stroke }) => (
      <>
        <path
          d="M12 2.2c-3.6 0-6.5 2.9-6.5 6.5 0 4.6 5.8 9.8 6.1 10.1.2.2.5.3.8.3s.6-.1.8-.3c.4-.3 6.1-5.5 6.1-10.1 0-3.6-2.9-6.5-6.5-6.5Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
        />
        <circle cx="12" cy="8.8" r="2.3" fill="#fff" stroke={stroke} strokeWidth="1.4" />
      </>
    ),
  },

  store: {
    viewBox: '0 0 24 24',
    defaultFill: '#ffd23f',
    defaultStroke: '#000',
    render: ({ fill, stroke }) => (
      <>
        <path
          d="M4 9.5 5.3 4h13.4L20 9.5"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M4 9.5c0 1.5 1.1 2.5 2.5 2.5S9 11 9 9.5c0 1.5 1.1 2.5 2.5 2.5S14 11 14 9.5c0 1.5 1.1 2.5 2.5 2.5S19 11 20 9.5"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M5.5 12v7.5h13V12"
          fill="#fff"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M10 19.5v-4h4v4"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
        />
      </>
    ),
  },

  novaPoshta: {
    viewBox: '0 0 24 24',
    defaultFill: '#ff2b2b',
    defaultStroke: '#ff2b2b',
    render: ({ fill }) => (
      <g fill={fill}>
        <circle cx="12" cy="5" r="2.7" />
        <circle cx="12" cy="19" r="2.7" />
        <circle cx="5" cy="12" r="2.7" />
        <circle cx="19" cy="12" r="2.7" />
        <circle cx="12" cy="12" r="1.4" />
      </g>
    ),
  },

  ukrposhta: {
    viewBox: '0 0 24 24',
    defaultFill: '#ffd23f',
    defaultStroke: '#000',
    render: ({ fill, stroke }) => (
      <>
        <path
          d="M12 2.5c-3.9 0-7 3.1-7 7 0 5 7 12 7 12s7-7 7-12c0-3.9-3.1-7-7-7Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="9.5" r="2.4" fill="#fff" stroke={stroke} strokeWidth="1.4" />
      </>
    ),
  },

  card: {
    viewBox: '0 0 24 24',
    defaultFill: '#ffd23f',
    defaultStroke: '#000',
    render: ({ fill, stroke }) => (
      <>
        <rect
          x="2.5"
          y="5"
          width="19"
          height="14"
          rx="2"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
        />
        <path d="M2.5 9.5h19" stroke={stroke} strokeWidth="2" />
        <path
          d="M6 15h5"
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinecap="round"
        />
      </>
    ),
  },

  shield: {
    viewBox: '0 0 24 24',
    defaultFill: '#ffd23f',
    defaultStroke: '#000',
    render: ({ fill, stroke }) => (
      <>
        <path
          d="M12 2.5 4.5 5.4v5.9c0 4.7 3.1 8.5 7.5 10.2 4.4-1.7 7.5-5.5 7.5-10.2V5.4L12 2.5Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="m8.7 12 2.3 2.3 4.3-4.4"
          fill="none"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </>
    ),
  },

  minus: {
    viewBox: '0 0 24 24',
    defaultFill: 'none',
    defaultStroke: 'currentColor',
    render: ({ fill, stroke }) => (
      <path
        d="M6 12h12"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    ),
  },

  plus: {
    viewBox: '0 0 24 24',
    defaultFill: 'none',
    defaultStroke: 'currentColor',
    render: ({ fill, stroke }) => (
      <>
        <path
          d="M12 6v12"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <path
          d="M6 12h12"
          fill={fill}
          stroke={stroke}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </>
    ),
  },

  check: {
    viewBox: '0 0 24 24',
    defaultFill: 'none',
    defaultStroke: 'currentColor',
    render: ({ fill, stroke }) => (
      <path
        d="m5 12.5 4.5 4.5L19 7.5"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },

  chevronDown: {
    viewBox: '0 0 24 24',
    defaultFill: 'none',
    defaultStroke: 'currentColor',
    render: ({ fill, stroke }) => (
      <path
        d="m5 9 7 7 7-7"
        fill={fill}
        stroke={stroke}
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    ),
  },

  trash: {
    viewBox: '0 0 24 24',
    defaultFill: '#ffd23f',
    defaultStroke: '#000',
    render: ({ fill, stroke }) => (
      <>
        <path
          d="M4.5 7h15"
          stroke={stroke}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M9.2 7V4.9c0-.5.4-.9.9-.9h3.8c.5 0 .9.4.9.9V7"
          fill="none"
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="m6.4 7.6.8 11.1c.1.9.8 1.5 1.7 1.5h6.2c.9 0 1.6-.6 1.7-1.5l.8-11.1H6.4Z"
          fill={fill}
          stroke={stroke}
          strokeWidth="2"
          strokeLinejoin="round"
        />
        <path
          d="M10 11v5.5M14 11v5.5"
          fill="none"
          stroke={stroke}
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </>
    ),
  },
} satisfies Record<string, IconDefinition>;

export type IconName = keyof typeof ICON_MAP;
