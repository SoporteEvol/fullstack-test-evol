// Punto de entrada principal de la aplicación React.
// - Configuro Redux con <Provider>.
// - Uso BrowserRouter (v6) para la navegación.
// - Mantengo StrictMode para detectar problemas en desarrollo.
// ---------------------------------------------------------

import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { store } from './store'
import './index.css'

// Nota importante:
// React Router v6 lanza warnings avisando de cambios futuros en v7
// (startTransition y relativeSplatPath). Son solo "Future Flag Warnings".
// Por ahora mantengo BrowserRouter (v6) porque es estable,
// y dejo listo el proyecto para migrar a createBrowserRouter en v7 si lo requieren.

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Envolvemos toda la app con Redux */}
    <Provider store={store}>
      {/* Router principal para la navegación */}
      <BrowserRouter>
        {/* Componente principal con las rutas internas */}
        <App />
      </BrowserRouter>
    </Provider>
  </React.StrictMode>,
)
