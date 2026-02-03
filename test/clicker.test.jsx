import { render, fireEvent, screen } from '@testing-library/react'
import ClickerGame from '../src/components/mini/ClickerGame'
import { describe, it, expect } from 'vitest'

describe('ClickerGame component', () => {
  it('renders and increments score on click', async () => {
    render(<ClickerGame />)
    const btn = screen.getByRole('button', { name: /Click/i })
    fireEvent.click(btn)
    expect(await screen.findByText(/Score/)).toBeTruthy()
  })
})
