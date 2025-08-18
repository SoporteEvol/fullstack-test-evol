import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { vi, describe, test, expect } from 'vitest'
import TaskForm from './TaskForm'

describe('TaskForm', () => {
  test('muestra error si titulo esta vacio', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(<TaskForm onSubmit={onSubmit} />)

    await user.click(screen.getByRole('button', { name: /guardar/i }))
    // debería aparecer el error de validación
    expect(await screen.findByText(/requerido/i)).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  test('normaliza tags a string[] y ejecuta onSubmit', async () => {
    const user = userEvent.setup()
    const onSubmit = vi.fn()

    render(<TaskForm onSubmit={onSubmit} />)

    // Título (usa regex tolerante con acento)
    await user.type(screen.getByLabelText(/t[ií]tulo/i), 'Mi tarea')
    // Tags por placeholder definido en el form
    await user.type(screen.getByPlaceholderText(/frontend, backend/i), 'a,  b ,  c  ')

    await user.click(screen.getByRole('button', { name: /guardar/i }))

    // Espera a que formik dispare el submit
    await screen.findByText(/nueva tarea/i, {}, { timeout: 1 }).catch(() => {}) // no es necesario, pero evita warnings
    expect(onSubmit).toHaveBeenCalled()

    const payload = onSubmit.mock.calls[0][0]
    expect(payload.title).toBe('Mi tarea')
    expect(payload.tags).toEqual(['a', 'b', 'c']) // <— normalizados
  })
})
