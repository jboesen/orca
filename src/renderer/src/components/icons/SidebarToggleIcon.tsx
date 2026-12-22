import type React from 'react'

export function SidebarToggleIcon({
  side,
  size = 16,
  className
}: {
  side: 'left' | 'right'
  size?: number
  className?: string
}): React.JSX.Element {
  return (
    <svg
      data-pixel-icon=""
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      aria-hidden
      className={className}
    >
      <rect x="1.5" y="3.5" width="13" height="9" stroke="currentColor" />
      <rect x={side === 'left' ? 2 : 10} y="4" width="4" height="8" fill="currentColor" />
    </svg>
  )
}
