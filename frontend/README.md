# Frontend - TODO List

Este es el frontend de la prueba técnica que permite gestionar tareas de manera sencilla e intuitiva. La aplicación permite visualizar las tareas agregadas, así como editarlas y eliminarlas fácilmente.

Para mejorar la experiencia del usuario, se implementaron mutaciones optimistas, lo que significa que los cambios se reflejan inmediatamente en la interfaz sin esperar la respuesta del servidor, ofreciendo una interacción más fluida y rápida.

## 📥 Instrucciones de instalación

1. Clonar el repositorio

```bash
git clone https://github.com/SoporteEvol/fullstack-test-evol.git
git switch franco-espinoza
cd frontend
npm install
```

## 🚀 Comandos de ejecución

para ejecutar el proyecto.

```bash
npm run dev
```

para ejecutar los test.

```bash
npm run test
```

## ⚙️ Variables de entorno necesarias

ver la carpeta .env.template donde estan todas las variables necesarias.

#### Notas

- Antes de ejecutar el frontend, es necesario iniciar el backend y poblar la base de datos en Docker para asegurar que el sistema funcione correctamente.
- Actualmente, el frontend no está dockerizado. Para una futura mejora, se recomienda estructurar los contenedores a un nivel superior que incluya ambos proyectos, manteniendo los Dockerfile dentro de cada carpeta para facilitar el build y despliegue.
- Las pruebas automatizadas del frontend están en proceso de optimización, especialmente para manejar variables de entorno, con el fin de garantizar una correcta ejecución de los tests.
