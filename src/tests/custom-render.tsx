// biome-ignore assist/source/organizeImports: <explanation>
import type React from 'react'
import { Provider } from '@/components/ui/provider'
import { render as rtlRender, type RenderOptions } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'

export function customRender(
  ui: React.ReactElement,
  options?: Omit<RenderOptions, 'wrapper'>
) {
  return rtlRender(ui, {
    wrapper: ({ children }: { children: React.ReactNode }) => (
      <Provider>
        <MemoryRouter>
          {children}
        </MemoryRouter>
      </Provider>
    ),
    ...options,
  })
}

export * from '@testing-library/react'
export { customRender as render }