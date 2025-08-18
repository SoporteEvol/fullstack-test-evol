import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { configureStore } from '@reduxjs/toolkit'
import { Provider } from 'react-redux'
import { MemoryRouter } from 'react-router-dom'
import { vi, describe, test, expect } from 'vitest'

import tasksReducer from '../tasks/tasksSlice'
import TasksPage from './TasksPage'

function renderWithStore(preloaded?: any) {
  const store = configureStore({
    reducer: { tasks: tasksReducer },
    preloadedState: preloaded ?? {
      tasks: {
        items: [],
        status: 'idle',
        error: undefined,
        filters: { sortBy: 'createdAt', order: 'DESC', completed: null, tag: null },
        tags: [],
      },
    },
  })
  const dispatchSpy = vi.spyOn(store, 'dispatch')

  const ui = render(
    <Provider store={store}>
      <MemoryRouter>
        <TasksPage />
      </MemoryRouter>
    </Provider>
  )
  return { ...ui, store, dispatchSpy }
}

describe('TasksPage', () => {
  test('muestra estado cargando', () => {
    renderWithStore({
      tasks: { items: [], status: 'loading', filters: {}, tags: [] },
    })
    expect(screen.getByText(/cargando/i)).toBeInTheDocument()
  })

  test('renderiza items y permite toggle de completado', async () => {
    const user = userEvent.setup()
    const { dispatchSpy } = renderWithStore({
      tasks: {
        items: [
          {
            id: 1,
            title: 'Tarea X',
            description: '',
            completed: false,
            tags: ['frontend'],
            dueDate: null,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          },
        ],
        status: 'succeeded',
        error: undefined,
        filters: { sortBy: 'createdAt', order: 'DESC', completed: null, tag: null },
        tags: ['frontend'],
      },
    })

    // click al checkbox
    const checkbox = screen.getByRole('checkbox')
    await user.click(checkbox)

    // Se despacha un thunk (función) via updateTask(...)
    const called = dispatchSpy.mock.calls.some(([arg]) => typeof arg === 'function')
    expect(called).toBe(true)
  })
})
