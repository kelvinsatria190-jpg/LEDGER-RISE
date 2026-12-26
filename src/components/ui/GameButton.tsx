import type { ButtonHTMLAttributes } from 'react'

type GameButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost'
  fullWidth?: boolean
}

function GameButton({
  variant = 'primary',
  fullWidth = false,
  className = '',
  type = 'button',
  children,
  ...props
}: GameButtonProps) {
  const classes = [
    'game-button',
    `game-button--${variant}`,
    fullWidth ? 'game-button--full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <button
      type={type}
      className={classes}
      {...props}
    >
      {children}
    </button>
  )
}

export default GameButton
