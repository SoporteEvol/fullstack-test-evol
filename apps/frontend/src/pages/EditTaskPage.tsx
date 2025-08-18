// Página de edición de una tarea específica.
// - Carga la tarea desde Redux por :id (si no está, dispara fetch).
// - Preinicializa el formulario con valores seguros (fecha yyyy-mm-dd).
// - Normalizo 'tags' para que nunca reviente si viene string o string[].
// - Al guardar, hago dispatch del update y regreso al listado.
// ---------------------------------------------------------

import { useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAppDispatch, useAppSelector } from '../utils/redux'
import TaskForm from '../ui/TaskForm'
import { updateTask, fetchTasks } from '../tasks/tasksSlice'

// Helper propio: dejo 'tags' SIEMPRE como string[].
// Me evita el clásico error de hacer .split() sobre un array.
const normalizeTags = (t: unknown): string[] => {
  if (Array.isArray(t)) {
    return t
      .map(x => String(x).trim())
      .filter(Boolean)
  }
  return String(t ?? '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
}

export default function EditTaskPage() {
  // tomo el :id de la URL
  const { id } = useParams()
  const dispatch = useAppDispatch()
  const navigate = useNavigate()

  // busco la tarea en el store; si todavía no existe, la traigo
  const task = useAppSelector(s => s.tasks.items.find(x => String(x.id) === id))

  // si no tengo la tarea en memoria, lanzo fetch (protege refresh directo en /tasks/:id)
  useEffect(() => { if (!task) dispatch(fetchTasks()) }, [task, dispatch])

  if (!id) return null // sin id no hay nada que renderizar

  return (
    <div className="bg-white p-4 rounded shadow">
      <h2 className="font-semibold mb-3">Editar Tarea</h2>

      {/* Si ya tengo la tarea, pinto el form. Si no, muestro un loading básico */}
      {task ? (
        <TaskForm
          // Inicializo el form con valores seguros:
          // - dueDate en formato yyyy-mm-dd para el <input type="date" />
          // - tags como string visible ("a, b, c") aunque por dentro usemos arrays
          initialValues={{
            title: task.title,
            description: task.description || '',
            dueDate: task.dueDate ? task.dueDate.slice(0, 10) : '',
            // Si el <Field name="tags" /> es texto, esto muestra "a, b".
            // Si el form llegara a manejar arrays, igual lo sobreescribe sin problemas.
            tags: Array.isArray(task.tags) ? task.tags.join(', ') : (task.tags ?? ''),
          }}

          // Al guardar:
          // - normalizo tags (string o array -> string[])
          // - mando sólo los campos con valor; dejo undefined los opcionales vacíos
          // - luego navego de vuelta al home
          onSubmit={async (v: any) => {
            await dispatch(updateTask({
              id: Number(id),
              changes: {
                title: v.title,
                description: v.description || undefined,
                dueDate: v.dueDate || undefined,
                tags: normalizeTags(v.tags),
              }
            }) as any)
            navigate('/')
          }}
        />
      ) : (
        <p>Cargando...</p>
      )}
    </div>
  )
}
