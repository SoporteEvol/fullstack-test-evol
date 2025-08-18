// Importamos la función para crear el store de Redux Toolkit
import { configureStore } from '@reduxjs/toolkit'

// Importamos nuestro reducer de tareas (definido en tasksSlice.ts)
import tasksReducer from './tasks/tasksSlice'

// Creamos el store principal de la aplicación
export const store = configureStore({
  // Aquí agregamos todos los reducers de la app
  // En este caso solo tenemos el slice "tasks"
  reducer: {
    tasks: tasksReducer,
  },
})

// RootState -> Representa el estado global de la aplicación
export type RootState = ReturnType<typeof store.getState>

// AppDispatch -> Representa el tipo de la función dispatch del store
export type AppDispatch = typeof store.dispatch
