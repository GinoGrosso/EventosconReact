## Rúbrica - Examen React Eventos

Puntaje total sugerido: **100 puntos**.  

---

### 1. Routing y Arquitectura (20 pts)
- Setup de `react-router-dom` con jerarquías puras (`/`, `/eventos/:id`).  
- Previsor para rutas caídas tipo 404 (Wildcard).
- Pasaje limpio a vista individual empleando adecuadamente el par `Link Component` - `useParams Hook`.

---

### 2. Extracción y Render Virtual de API (20 pts)
- Uso impecable de la API `GET /api/eventos`.
- Mapeado del estado a través de render loop condicionales.
- Manejo pro-activo de los tiempos muertos (Spinners, Skeletons) garantizando UX fluida.

---

### 3. Anatomía Visual y Atómica (20 pts)
- Abstracción de UI hacia componentes agnósticos de la lógica pesada (`EventoCard`, `Banner`, etc).
- Renderizado condicional funcional (Ej: ocultar banda invitada si el array de invitados llega vacío).

---

### 4. Sistema Base de Autenticación (25 pts)
- Implementación del hook iterativo `useContext` ligado a lógica de Login.
- Acceso de un endpoint protegido (`POST /login` con payload).
- Cambio total de navbar u otras métricas al existir sesión activa local de administrador.

---

### 5. Sintaxis Limpia y Hooks (15 pts)
- Creación de Custom Hooks eficientes (`useEventos`, `useLogin`).
- Cero interacciones en el ciclo de vida antiguo o llamadas pesadas al DOM Tree `[document.get...]`.

---

### 6. Desaprobación automática (orientativa)
- Alteración indebida de la persistencia de datos (cambiar JSON mock sin autorización).
- Dependencia cíclica fatal a lo largo del proceso de montaje de Componentes bloqueando el inicio de App por terminal.
