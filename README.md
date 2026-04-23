## Examen Práctico - React Eventos

**Objetivo general**  
Migrar la app EventShow (hecha en JS vanilla) a una **SPA en React**, reutilizando la API local ya implementada en Express.

---

### 1. Qué hay en el repo

- **Versión referencia**: Cuentas con archivos HTML, CSS y la lógica imperativa en la carpeta `js/`.
- **Servidor Mock API**: carpeta `server/`, configurado para proveer el catálogo de conciertos y login.
- **Proyecto React**: carpeta `react/`, punto de partida creado con Vite y React Router.

Tu tarea es modelar y mejorar esta aplicación bajo componentes de React reutilizables.

---

### 2. Qué debe tener tu app React

- **Routing (React Router)**  
  - `/` -> Catálogo inicial, listado de shows ordenado por fecha de llegada.
  - `/eventos/:id` -> Ruta paramétrica mostrando los detalles puntuales del recital (ubicación, tickets restantes, artistas).

- **Consumo de API (fetch desde React)**  
  - Uso integral de fetch/axios para `GET /api/eventos` y su contraparte asíncrona de búsqueda.

- **Login de Usuarios Administradores**  
  - Formulario logrando un `POST /api/login` validando localmente.

---

### 3. React: piezas mínimas

- **Hooks**: Todos los nativos esenciales: `useState`, `useEffect`.
- **Contexto Global**: Mantén aislada la lógica de un usuario "Host" o VIP con `Context` para cambiar elementos de la App de forma global al iniciar sesión.

---

### 4. Cómo ejecutar todo

1. **Backend Server**
   - Levántalo con `npm install` y posteriormente `node server.js` dentro de la carpeta `server/`. Corre en puerto 3000.
2. **App React**
   - Entra a `react/`, instala y prende la app ejecutando `npm run dev`.

---

### 5. Reglas básicas del examen

- Considerarás todo lo modelado en Vanilla JS como **Guía Intocable**.
- Tienes amplia libertad para fragmentar o abstraer la UI al ecosistema React.
- Consulta el archivo `rubricas.md` para entender el modelo de calificación bajo el que se juzgará tu examen.
