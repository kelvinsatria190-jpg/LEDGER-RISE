import type { HTMLAttributes } from 'react'

type GlassPanelProps = HTMLAttributes<HTMLDivElement> & {
  accent?: 'gold' | 'blue' | 'none'
}

function GlassPanel({
  accent = 'none',
  className = '',
  children,
  ...props
}: GlassPanelProps) {
  const classes = [
    'glass-panel',
    `glass-panel--${accent}`,
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  )
}

export default GlassPanel
