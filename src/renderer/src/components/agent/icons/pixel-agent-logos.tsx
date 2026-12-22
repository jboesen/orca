import type React from 'react'

const CLAUDE_PIXELS =
  'M5 0h1v1H5zM10 0h1v1H10zM5 1h1v1H5zM9 1h1v1H9zM6 2h1v1H6zM9 2h1v1H9zM14 2h1v1H14zM1 3h1v1H1zM6 3h1v1H6zM9 3h1v1H9zM13 3h1v1H13zM2 4h1v1H2zM6 4h1v1H6zM9 4h1v1H9zM12 4h1v1H12zM3 5h1v1H3zM7 5h2v1H7zM10 5h2v1H10zM4 6h7v1H4zM6 7h4v1H6zM11 7h6v1H11zM0 8h12v1H0zM6 9h5v1H6zM12 9h2v1H12zM5 10h7v1H5zM14 10h3v1H14zM4 11h1v1H4zM6 11h1v1H6zM8 11h1v1H8zM12 11h1v1H12zM1 12h3v1H1zM5 12h1v1H5zM8 12h1v1H8zM10 12h1v1H10zM13 12h1v1H13zM4 13h1v1H4zM8 13h1v1H8zM11 13h1v1H11zM13 13h1v1H13zM4 14h1v1H4zM8 14h1v1H8zM12 14h1v1H12zM14 14h1v1H14zM3 15h1v1H3zM8 15h1v1H8zM13 15h1v1H13zM7 16h1v1H7z'

const OPENAI_PIXELS =
  'M3 0h4v1H3zM2 1h2v1H2zM6 1h4v1H6zM2 2h1v1H2zM4 2h2v1H4zM10 2h1v1H10zM0 3h3v1H0zM4 3h1v1H4zM6 3h5v1H6zM0 4h1v1H0zM2 4h1v1H2zM4 4h4v1H4zM10 4h1v1H10zM0 5h1v1H0zM2 5h1v1H2zM4 5h1v1H4zM7 5h3v1H7zM11 5h1v1H11zM0 6h1v1H0zM2 6h3v1H2zM7 6h1v1H7zM9 6h1v1H9zM11 6h1v1H11zM1 7h1v1H1zM4 7h4v1H4zM9 7h1v1H9zM11 7h1v1H11zM1 8h5v1H1zM7 8h1v1H7zM9 8h3v1H9zM1 9h1v1H1zM6 9h2v1H6zM9 9h1v1H9zM2 10h4v1H2zM8 10h2v1H8zM5 11h4v1H5z'

const GEMINI_PIXELS =
  'M5 0h2v1H5zM5 1h2v1H5zM4 2h4v1H4zM4 3h4v1H4zM3 4h6v1H3zM0 5h12v1H0zM0 6h12v1H0zM3 7h6v1H3zM4 8h4v1H4zM4 9h4v1H4zM5 10h2v1H5zM5 11h2v1H5z'

function PixelLogo({
  d,
  box = 12,
  size,
  className,
  fill
}: {
  d: string
  box?: number
  size: number
  className?: string
  fill: string
}): React.JSX.Element {
  return (
    <svg
      className={className}
      height={size}
      width={size}
      viewBox={`0 0 ${box} ${box}`}
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <path d={d} fill={fill} />
    </svg>
  )
}

export function PixelClaudeLogo({
  size,
  className,
  monochrome
}: {
  size: number
  className?: string
  monochrome: boolean
}): React.JSX.Element {
  return (
    <PixelLogo
      d={CLAUDE_PIXELS}
      box={17}
      size={size}
      className={className}
      fill={monochrome ? 'currentColor' : '#D97757'}
    />
  )
}

export function PixelOpenAILogo({
  size,
  className
}: {
  size: number
  className?: string
}): React.JSX.Element {
  return <PixelLogo d={OPENAI_PIXELS} size={size} className={className} fill="currentColor" />
}

export function PixelGeminiLogo({
  size,
  className,
  monochrome
}: {
  size: number
  className?: string
  monochrome: boolean
}): React.JSX.Element {
  return (
    <svg
      className={className}
      height={size}
      width={size}
      viewBox="0 0 12 12"
      shapeRendering="crispEdges"
      aria-hidden="true"
    >
      <defs>
        <linearGradient
          id="orca-pixel-gemini"
          x1="0"
          y1="0"
          x2="12"
          y2="12"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor="var(--gemini-start)" />
          <stop offset="0.5" stopColor="var(--gemini-middle)" />
          <stop offset="1" stopColor="var(--gemini-end)" />
        </linearGradient>
      </defs>
      <path d={GEMINI_PIXELS} fill={monochrome ? 'currentColor' : 'url(#orca-pixel-gemini)'} />
    </svg>
  )
}
