import { type ReactNode, type CSSProperties } from 'react'

interface ButtonProps {
  children: ReactNode
  onClick?: () => void
  variant?: 'primary' | 'danger' | 'secondary'
  disabled?: boolean
  style?: CSSProperties
}

export const Button = ({ children, onClick, variant = 'primary', disabled = false, style }: ButtonProps) => {
  const getStyle = (): CSSProperties => {
    const base: CSSProperties = { 
      padding: '10px 20px', 
      border: 'none', 
      borderRadius: '6px', 
      cursor: disabled ? 'not-allowed' : 'pointer', 
      fontWeight: 600, 
      transition: '0.2s', 
      opacity: disabled ? 0.5 : 1, 
      fontSize: '16px',
      width: 'fit-content',
      display: 'inline-block',
      whiteSpace: 'nowrap',
      textDecoration: 'none'
    }
    
    if (variant === 'danger') return { ...base, background: '#ef4444', color: 'white', ...style }
    if (variant === 'secondary') return { ...base, background: '#e5e7eb', color: '#374151', ...style }
    
    return { ...base, background: '#4f46e5', color: 'white', ...style }
  }

  return (
    <button onClick={onClick} style={getStyle()} disabled={disabled}>
      {children}
    </button>
  )
}