// Pagina principal de las tareas.
// - CRUD basico: crear, marcar completado y eliminar.
// - filtros: busqueda con debounce, estado, etiqueta, rango de fechas, sort y order.
// - normalizeTags para evitar errores cuando vienen los tags como string o array.
// - UX: confirm al borrar, estados cargando/error, chips de etiquetas.
// ---------------------------------------------------------

import { useEffect, useState } from 'react'
import { useAppDispatch, useAppSelector } from '../utils/redux'
import { fetchTasks, fetchTags, setFilters, createTask, updateTask, deleteTask } from '../tasks/tasksSlice'
import useDebounce from '../hooks/useDebounce'
import TaskForm from '../ui/TaskForm'
import { Link } from 'react-router-dom'

// helper: asegura tags como string[]
const normalizeTags = (v: unknown): string[] => {
  if (Array.isArray(v)) return v.map(String).map(s => s.trim()).filter(Boolean)
  return String(v ?? '')
    .split(',')
    .map(s => s.trim())
    .filter(Boolean)
}

export default function TasksPage() {
  const dispatch = useAppDispatch()
  // del store: items, estado, filtros y catalogo de tags
  const { items, status, filters, tags } = useAppSelector(s => s.tasks)

  // search local + debounce para no spamear
  const [search, setSearch] = useState(filters.search || '')
  const debouncedSearch = useDebounce(search)

  // al montar cargo etiquetas
  useEffect(() => { dispatch(fetchTags()) }, [dispatch])

  // cada cambio de filtros => refetch
  useEffect(() => { dispatch(fetchTasks()) }, [dispatch, filters])

  // cuando cambia el debounced, piso solo search
  useEffect(() => {
    dispatch(setFilters({ ...filters, search: debouncedSearch }))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [debouncedSearch])

  // crear tarea normalizando tags
  const handleCreate = (v: any) =>
    dispatch(createTask({ ...v, tags: normalizeTags(v.tags) }) as any)

  // toggle completado
  const handleToggle = (t: any) =>
    dispatch(updateTask({ id: t.id, changes: { completed: !t.completed } }) as any)

  // eliminar con confirm
  const handleDelete = (id: number) => {
    if (confirm('¿Eliminar esta tarea?')) {
      dispatch(deleteTask(id) as any)
    }
  }

  // fecha segura
  const formatDateTime = (value: string | Date) => {
    const d = typeof value === 'string' ? new Date(value) : value
    if (isNaN(d.getTime())) return ''
    return d.toLocaleString()
  }

  return (
    <div className="space-y-6">
      {/* --- crear nueva tarea --- */}
      <section className="bg-white p-4 rounded-lg shadow">
        <h2 className="font-semibold mb-3">Nueva Tarea</h2>
        <TaskForm onSubmit={handleCreate} />
      </section>

      {/* --- listado + filtros --- */}
      <section className="bg-white p-4 rounded-lg shadow space-y-4">
        {/* filtros: search, estado, etiqueta, rango fechas, sort y order */}
        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
          {/* search con debounce */}
          <input
            className="md:col-span-2 border rounded px-3 py-2"
            placeholder="Buscar..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {/* estado */}
          <select
            className="border rounded px-3 py-2"
            value={String(filters.completed)}
            onChange={(e) =>
              dispatch(
                setFilters({
                  ...filters,
                  completed:
                    e.target.value === 'null'
                      ? null
                      : e.target.value === 'true',
                }),
              )
            }
          >
            <option value="null">Todos</option>
            <option value="true">Completados</option>
            <option value="false">Pendientes</option>
          </select>

          {/* etiqueta */}
          <select
            className="border rounded px-3 py-2"
            value={filters.tag ?? ''}
            onChange={(e) =>
              dispatch(setFilters({ ...filters, tag: e.target.value || null }))
            }
          >
            <option value="">Todas las etiquetas</option>
            {tags.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>

          {/* rango de vencimiento (from / to) */}
          <input
            type="date"
            className="border rounded px-3 py-2"
            value={filters.dueFrom ?? ''}
            onChange={(e) =>
              dispatch(setFilters({ ...filters, dueFrom: e.target.value || null }))
            }
            title="Desde (vencimiento)"
          />
          <input
            type="date"
            className="border rounded px-3 py-2"
            value={filters.dueTo ?? ''}
            onChange={(e) =>
              dispatch(setFilters({ ...filters, dueTo: e.target.value || null }))
            }
            title="Hasta (vencimiento)"
          />

          {/* sort por campo */}
          <select
            className="border rounded px-3 py-2"
            value={filters.sortBy}
            onChange={(e) =>
              dispatch(setFilters({ ...filters, sortBy: e.target.value as any }))
            }
          >
            <option value="createdAt">Creacion</option>
            <option value="dueDate">Vencimiento</option>
            <option value="title">Titulo</option>
          </select>

          {/* orden asc/desc */}
          <select
            className="border rounded px-3 py-2"
            value={filters.order}
            onChange={(e) =>
              dispatch(setFilters({ ...filters, order: e.target.value as any }))
            }
          >
            <option value="DESC">Desc</option>
            <option value="ASC">Asc</option>
          </select>
        </div>

        {/* listado de tareas */}
        <div>
          {status === 'loading' && (
            <p className="text-sm text-gray-500">Cargando...</p>
          )}
          {status === 'failed' && (
            <p className="text-sm text-red-600">Error al cargar.</p>
          )}

          <ul className="divide-y">
            {items.map((t) => (
              <li key={t.id} className="py-3 flex items-start justify-between gap-4">
                <div>
                  {/* titulo + toggle + fecha */}
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={!!t.completed}
                      onChange={() => handleToggle(t)}
                    />
                    <Link to={`/tasks/${t.id}`} className="font-medium hover:underline">
                      {t.title}
                    </Link>
                    <span className="text-xs text-gray-500">
                      {formatDateTime(t.createdAt)}
                    </span>
                  </div>

                  {/* descripcion si existe */}
                  {t.description && (
                    <p className="text-sm text-gray-600 mt-1">{t.description}</p>
                  )}

                  {/* chips de tags */}
                  <div className="mt-1 flex flex-wrap gap-1">
                    {(Array.isArray(t.tags) ? t.tags : []).map((tag) => (
                      <span
                        key={tag}
                        className="text-xs bg-gray-100 border rounded px-2 py-0.5"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* borrar con confirm */}
                <button
                  className="text-red-600 text-sm"
                  onClick={() => handleDelete(t.id)}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  )
}
