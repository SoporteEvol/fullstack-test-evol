import { combineReducers, configureStore } from '@reduxjs/toolkit'
import { tasksApi } from '../service/tasks/TaskApi'
import tasksReducer from '../service/tasks/tasksSlice'
import { tagsApi } from '../service/TagsApi'
import storage from 'redux-persist/lib/storage'
import persistReducer from 'redux-persist/es/persistReducer'
import { persistStore } from 'redux-persist'

const rootReducer = combineReducers({
  [tasksApi.reducerPath]: tasksApi.reducer,
  [tagsApi.reducerPath]: tagsApi.reducer,
  tasksMetrics: tasksReducer,
})

const persistConfig = {
  key: 'root',
  storage,
  whitelist: ['tasksMetrics'],
}
const persistedReducer = persistReducer(persistConfig, rootReducer)

export const store = configureStore({
  reducer: persistedReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: {
        ignoredActions: ['persist/PERSIST', 'persist/REHYDRATE'],
      },
    }).concat(tasksApi.middleware, tagsApi.middleware),
})

export const persistor = persistStore(store)
export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
