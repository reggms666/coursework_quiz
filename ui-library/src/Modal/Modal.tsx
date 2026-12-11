import { type ReactNode } from 'react'

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  title: string
  children: ReactNode
}

export const Modal = ({ isOpen, onClose, title, children }: ModalProps) => {
  if (!isOpen) return null
  
  return (
    <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.7)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 }}>
      <div style={{ backgroundColor: '#1f2937', padding: '24px', borderRadius: '12px', minWidth: '400px', border: '1px solid #374151', animation: 'fadeIn 0.2s ease-in-out' }}>
        <h3 style={{ marginTop: 0, fontSize: '20px', color: '#f3f4f6' }}>{title}</h3>
        
        <div style={{ marginBottom: '24px', color: '#d1d5db' }}>
          {children}
        </div>
        
        <button 
          onClick={onClose} 
          style={{ padding: '8px 16px', cursor: 'pointer', border: 'none', background: '#374151', color: '#f3f4f6', borderRadius: '6px', fontWeight: 600 }}
        >
          Закрыть
        </button>
      </div>
    </div>
  )
}