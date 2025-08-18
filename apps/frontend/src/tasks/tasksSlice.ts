// Importamos las utilidades principales de Redux Toolkit
// createSlice → para definir el estado y reducers
// createAsyncThunk → para manejar acciones asíncronas (peticiones API)
// PayloadAction → para tipar las acciones
import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit'
import api from '../services/api' // Cliente Axios configurado para llamar al backend
import { Task } from './types'    // Definición de la interfaz Task

// Definimos los filtros disponibles para listar tareas
export interface Filters {
  search?: string               // texto de búsqueda
  completed?: boolean | null    // estado de completado (true/false/null)
  tag?: string | null           // etiqueta asociada
  dueFrom?: string | null       // fecha desde
  dueTo?: string | null         // fecha hasta
  sortBy?: 'createdAt' | 'dueDate' | 'title' // campo de ordenamiento
  order?: 'ASC' | 'DESC'        // tipo de orden
}

// Estructura del estado del slice de tareas
interface TasksState {
  items: Task[]                          // lista de tareas
  status: 'idle'|'loading'|'succeeded'|'failed' // estado de carga
  error?: string                         // error en caso de fallo
  filters: Filters                       // filtros aplicados
  tags: string[]                         // lista de etiquetas
}

// Recuperamos filtros guardados en localStorage (persistencia entre recargas)
const savedFilters = localStorage.getItem('filters')
const initialFilters: Filters = savedFilters 
  ? JSON.parse(savedFilters) 
  : { sortBy: 'createdAt', order: 'DESC', completed: null, tag: null }

// Estado inicial del slice
const initialState: TasksState = {
  items: [],
  status: 'idle',
  filters: initialFilters,
  tags: []
}

// Thunk para obtener tareas desde el backend con filtros
export const fetchTasks = createAsyncThunk(
  'tasks/fetch',
  async (_: void, { getState }) => {
    const state = getState() as any
    const params: any = { ...state.tasks.filters }

    // Si completed o tag son null, los quitamos para no enviarlos vacíos
    if (params.completed === null) delete params.completed
    if (params.tag === null) delete params.tag

    // Llamada al endpoint de tareas con filtros
    const { data } = await api.get('/tasks', { params })
    return data as Task[]
  }
)

// Thunk para obtener todas las etiquetas disponibles
export const fetchTags = createAsyncThunk('tasks/tags', async () => {
  const { data } = await api.get('/tags')
  return data as string[]
})

// Thunk para crear una nueva tarea
export const createTask = createAsyncThunk(
  'tasks/create',
  async (payload: Partial<Task>) => {
    const { data } = await api.post('/tasks', payload)
    return data as Task
  }
)

// Thunk para actualizar una tarea existente
export const updateTask = createAsyncThunk(
  'tasks/update',
  async ({id, changes}:{id:number, changes: Partial<Task>}) => {
    const { data } = await api.put(`/tasks/${id}`, changes)
    return data as Task
  }
)

// Thunk para eliminar una tarea
export const deleteTask = createAsyncThunk(
  'tasks/delete',
  async (id: number) => {
    await api.delete(`/tasks/${id}`)
    return id
  }
)

// Definición del slice de Redux
const slice = createSlice({
  name: 'tasks',
  initialState,
  reducers: {
    // Reducer para actualizar filtros manualmente y persistirlos en localStorage
    setFilters(state, action: PayloadAction<Filters>) {
      state.filters = action.payload
      localStorage.setItem('filters', JSON.stringify(action.payload))
    }
  },
  extraReducers: builder => {
    builder
      // Cuando se está cargando fetchTasks
      .addCase(fetchTasks.pending, (s)=>{ 
        s.status='loading' 
      })
      // Cuando fetchTasks termina con éxito
      .addCase(fetchTasks.fulfilled, (s, a)=>{ 
        s.status='succeeded'; 
        s.items=a.payload 
      })
      // Cuando fetchTasks falla
      .addCase(fetchTasks.rejected, (s, a)=>{ 
        s.status='failed'; 
        s.error=String(a.error.message) 
      })
      // Cuando llegan las etiquetas
      .addCase(fetchTags.fulfilled, (s, a)=>{ 
        s.tags=a.payload 
      })
      // Cuando se crea una nueva tarea, se agrega al inicio de la lista
      .addCase(createTask.fulfilled, (s, a)=>{ 
        s.items.unshift(a.payload) 
      })
      // Cuando se actualiza una tarea, reemplazamos la vieja por la nueva
      .addCase(updateTask.fulfilled, (s, a)=>{
        const i = s.items.findIndex(x=>x.id===a.payload.id); 
        if (i>=0) s.items[i]=a.payload
      })
      // Cuando se elimina una tarea, la quitamos del array
      .addCase(deleteTask.fulfilled, (s, a)=>{
        s.items = s.items.filter(x=>x.id!==a.payload)
      })
  }
})

// Exportamos el action setFilters y el reducer principal del slice
export const { setFilters } = slice.actions
export default slice.reducer
