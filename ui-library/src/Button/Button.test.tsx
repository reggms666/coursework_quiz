import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'

import { Button } from './Button'

describe('Button', () => {
  it('renders children text', () => {
    render(<Button>Click me</Button>)
    expect(screen.getByText('Click me')).toBeInTheDocument()
  })

  it('calls onClick when clicked', async () => {
    const handleClick = jest.fn()

    render(<Button onClick={handleClick}>Click me</Button>)
    
    await userEvent.click(screen.getByText('Click me'))
    
    expect(handleClick).toHaveBeenCalledTimes(1)
  })

  it('does not call onClick when disabled', async () => {
    const handleClick = jest.fn()

    render(<Button onClick={handleClick} disabled>Click me</Button>)
    
    await userEvent.click(screen.getByText('Click me'))
    
    expect(handleClick).not.toHaveBeenCalled()
  })

  it('renders with danger variant', () => {
    render(<Button variant="danger">Delete</Button>)
    expect(screen.getByText('Delete')).toBeInTheDocument()
  })

  it('renders with secondary variant', () => {
    render(<Button variant="secondary">Cancel</Button>)
    expect(screen.getByText('Cancel')).toBeInTheDocument()
  })
})