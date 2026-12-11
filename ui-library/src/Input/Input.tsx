import { type ChangeEvent, type CSSProperties } from 'react'

interface InputProps {
  value: string
  onChange: (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
  placeholder?: string
  isTextArea?: boolean
  label?: string
  type?: string
}

export const Input = ({ value, onChange, placeholder, isTextArea, label, type = 'text' }: InputProps) => {
  const inputStyle: CSSProperties = {
    padding: '12px',
    borderRadius: '8px',
    border: '1px solid #4b5563',
    background: '#374151',
    color: '#f3f4f6',
    fontSize: '16px',
    outline: 'none',
    fontFamily: 'inherit',
    width: '100%'
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '16px', width: '100%' }}>
      {label && <label style={{ fontSize: '14px', fontWeight: 600, color: '#d1d5db' }}>{label}</label>}
      
      {isTextArea ? (
        <textarea 
          value={value} 
          onChange={onChange} 
          placeholder={placeholder} 
          style={{ ...inputStyle, minHeight: '100px', resize: 'vertical' }} 
        />
      ) : (
        <input 
          type={type} 
          value={value} 
          onChange={onChange} 
          placeholder={placeholder} 
          style={inputStyle} 
        />
      )}
    </div>
  )
}