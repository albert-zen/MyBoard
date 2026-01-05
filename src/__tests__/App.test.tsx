import { render, screen, waitFor } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import { HomePage } from '../pages'

describe('HomePage', () => {
  it('应该渲染首页标题', async () => {
    render(
      <MemoryRouter>
        <HomePage />
      </MemoryRouter>
    )
    await waitFor(() => {
      expect(screen.getByText('我的白板')).toBeInTheDocument()
    })
  })
})
