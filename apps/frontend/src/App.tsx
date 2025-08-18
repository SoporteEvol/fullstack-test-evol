// Importamos componentes de React Router para manejar las rutas
import { Routes, Route, NavLink } from 'react-router-dom'

// Importamos las páginas de la aplicación
import TasksPage from './pages/TasksPage'
import EditTaskPage from './pages/EditTaskPage'

// Componente principal de la aplicación
export default function App() {
  return (
    <div className="min-h-screen">
      {/* Barra de navegación superior */}
      <nav className="bg-white shadow sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo / título de la app */}
          <h1 className="font-bold text-xl">Evol Todo</h1>
          
          {/* Enlaces de navegación */}
          <div className="space-x-4">
            {/* NavLink nos permite saber qué ruta está activa */}
            <NavLink className="text-sm hover:underline" to="/">
              Tareas
            </NavLink>
          </div>
        </div>
      </nav>

      {/* Contenedor principal donde se cargan las páginas */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        <Routes>
          {/* Página de listado de tareas */}
          <Route path="/" element={<TasksPage />} />

          {/* Página de edición de una tarea específica (usando su id) */}
          <Route path="/tasks/:id" element={<EditTaskPage />} />
        </Routes>
      </main>
    </div>
  )
}
