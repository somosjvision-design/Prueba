# Contratos de API - GestionDPV

## 1. API Contracts (Endpoints)

### Autenticación
- `POST /api/auth/login` - Iniciar sesión
- `POST /api/auth/logout` - Cerrar sesión
- `GET /api/auth/me` - Obtener usuario actual

### Proyectos
- `GET /api/projects` - Listar proyectos
- `POST /api/projects` - Crear proyecto
- `GET /api/projects/:id` - Obtener proyecto específico
- `PUT /api/projects/:id` - Actualizar proyecto
- `DELETE /api/projects/:id` - Eliminar proyecto

### Usuarios
- `GET /api/users` - Listar usuarios
- `POST /api/users` - Crear usuario
- `GET /api/users/:id` - Obtener usuario específico
- `PUT /api/users/:id` - Actualizar usuario
- `DELETE /api/users/:id` - Eliminar usuario
- `PUT /api/users/:id/status` - Cambiar estado del usuario

### Tareas
- `GET /api/tasks` - Listar tareas
- `POST /api/tasks` - Crear tarea
- `GET /api/tasks/:id` - Obtener tarea específica
- `PUT /api/tasks/:id` - Actualizar tarea
- `PUT /api/tasks/:id/assign` - Asignar tarea
- `PUT /api/tasks/:id/complete` - Completar tarea
- `DELETE /api/tasks/:id` - Eliminar tarea

### Programa de Obra
- `GET /api/program/activities` - Listar actividades
- `POST /api/program/activities` - Crear actividad
- `GET /api/program/activities/:id` - Obtener actividad específica
- `PUT /api/program/activities/:id` - Actualizar actividad
- `DELETE /api/program/activities/:id` - Eliminar actividad
- `POST /api/program/import` - Importar desde Excel
- `GET /api/program/export` - Exportar a Excel

### Reuniones
- `GET /api/meetings` - Listar reuniones
- `POST /api/meetings` - Crear reunión
- `GET /api/meetings/:id` - Obtener reunión específica
- `PUT /api/meetings/:id` - Actualizar reunión
- `PUT /api/meetings/:id/start` - Iniciar reunión
- `PUT /api/meetings/:id/close` - Cerrar reunión
- `POST /api/meetings/:id/pdf` - Exportar reunión a PDF

### Documentos
- `GET /api/documents` - Listar documentos
- `POST /api/documents/upload` - Subir documento
- `GET /api/documents/:id` - Obtener documento específico
- `DELETE /api/documents/:id` - Eliminar documento

### Fotos
- `GET /api/photos` - Listar fotos
- `POST /api/photos/upload` - Subir fotos
- `GET /api/photos/:id` - Obtener foto específica
- `DELETE /api/photos/:id` - Eliminar foto
- `GET /api/photos/report` - Generar reporte PDF

### Reportes
- `GET /api/reports` - Listar reportes
- `POST /api/reports` - Crear reporte
- `GET /api/reports/:id` - Obtener reporte específico
- `GET /api/reports/:id/download` - Descargar reporte

### Inspecciones
- `GET /api/inspections` - Listar inspecciones
- `POST /api/inspections` - Crear inspección
- `GET /api/inspections/:id` - Obtener inspección específica
- `PUT /api/inspections/:id` - Actualizar inspección

### Modelos BIM
- `GET /api/bim/models` - Listar modelos BIM
- `POST /api/bim/models/upload` - Subir modelo BIM
- `GET /api/bim/models/:id` - Obtener modelo BIM específico
- `DELETE /api/bim/models/:id` - Eliminar modelo BIM

## 2. Datos Mock a Reemplazar

### Frontend Mock Data (src/data/mock.js)
- `mockProjects` → API `/api/projects`
- `mockUsers` → API `/api/users` 
- `mockTasks` → API `/api/tasks`
- `mockActivities` → API `/api/program/activities`
- `mockMeetings` → API `/api/meetings`
- `mockReports` → API `/api/reports`
- `mockInspections` → API `/api/inspections`
- `mockDocuments` → API `/api/documents`
- `mockPhotos` → API `/api/photos`
- `userRoles` → API `/api/roles`

## 3. Implementación Backend

### Modelos de Base de Datos
1. **User** - Usuarios del sistema
2. **Project** - Proyectos de construcción
3. **Task** - Tareas del proyecto
4. **Activity** - Actividades del programa de obra
5. **Meeting** - Reuniones
6. **Document** - Documentos y archivos
7. **Photo** - Fotos del proyecto
8. **Report** - Reportes generados
9. **Inspection** - Inspecciones realizadas
10. **BIMModel** - Modelos BIM
11. **Role** - Roles y permisos

### Funcionalidades Clave
- Autenticación JWT
- Upload de archivos (documentos, fotos, modelos BIM)
- Generación de reportes en PDF
- Import/Export de Excel para programa de obra
- Sistema de roles y permisos
- Notificaciones en tiempo real

## 4. Integración Frontend-Backend

### Actualizaciones Necesarias en Frontend

1. **AuthContext.js**
   - Reemplazar mock login con llamadas reales a `/api/auth/login`
   - Implementar refresh token
   - Manejar estados de carga y error

2. **Pages Components**
   - Reemplazar datos mock con llamadas useEffect a APIs correspondientes
   - Implementar estados de carga, error y éxito
   - Agregar formularios funcionales con validación

3. **File Upload Components**
   - Implementar upload real de archivos
   - Progress bars para uploads
   - Manejo de errores de upload

4. **Real-time Features**
   - WebSocket para notificaciones
   - Actualización automática de estados

### Configuración de Axios
```javascript
const API = axios.create({
  baseURL: process.env.REACT_APP_BACKEND_URL + '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});
```

## 5. Prioridades de Desarrollo

### Fase 1 - Core Funcionalidad
1. Autenticación y usuarios
2. Proyectos básicos
3. Tareas CRUD

### Fase 2 - Características Principales  
1. Programa de obra con Excel import/export
2. Documentos y fotos upload
3. Reuniones básicas

### Fase 3 - Características Avanzadas
1. Reportes PDF
2. Inspecciones
3. Modelos BIM
4. Notificaciones en tiempo real

## 6. Variables de Entorno Requeridas

### Backend (.env)
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=gestiondpv
JWT_SECRET=your-secret-key
UPLOAD_PATH=./uploads
MAX_FILE_SIZE=50MB
```

### Frontend (.env)
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

## 7. Testing Strategy

- Unit tests para funciones de utilidad
- Integration tests para APIs
- E2E tests para flujos críticos de usuario
- Tests de upload de archivos
- Tests de generación de reportes