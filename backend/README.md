# Backend - TODO List

Este es el backend desarrollado para la prueba técnica, implementado con NestJS. Se utilizó Docker para facilitar la configuración y el despliegue, tanto del backend como de la base de datos, mejorando así la consistencia y el rendimiento en entornos colaborativos.

El proyecto incluye pruebas unitarias y documentación automática de los endpoints mediante Swagger, lo que facilita el entendimiento y la validación de la API.

## 📥 Instrucciones de instalación

1. Clonar el repositorio

```bash
git clone https://github.com/SoporteEvol/fullstack-test-evol.git
git switch franco-espinoza
cd backend
npm install
```

## Iniciar Docker

```bash
 docker compose -f 'backend\docker-compose.yml' up -d --build
```

o si estan en VSCODE tener instalado Docker y solo dar click derecho en el archivo docker-compose.yml y dar a la opcion "compose up"

## Poblar la base de datos

1. Entrar al contenedor docker.

```bash
docker exec -it nest-backend sh
```

2. Ejecutar la semilla.

```bash
npx ts-node src/seed.ts
```

## ⚙️ Variables de entorno necesarias

ver la carpeta `.env.template` donde están todas las variables necesarias.

### NOTA

- Estuve trabajando en configurar la actualización automática del contenedor Docker al guardar cambios en el código, pero no logré completarlo a tiempo. Planeo realizar un Pull Request en el futuro para incorporar esta mejora. Este tipo de automatización ya lo he aplicado previamente en proyectos con Express.
- Por una cuestión de tiempo, prioricé las pruebas unitarias. Las pruebas de integración quedaron pendientes, pero están contempladas como parte de futuras mejoras.
- Aún no he trabajado con migraciones de base de datos. Sé que pueden generarse mediante comandos y estoy investigando activamente el tema para incorporarlo correctamente en próximos desarrollos.
- Intenté implementar filtros globales en el backend para el manejo centralizado de errores, pero no encontré suficiente documentación clara al respecto en el tiempo disponible. Es un punto que también planeo profundizar e implementar a futuro.
