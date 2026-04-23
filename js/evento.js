/**
 * evento.js
 * 
 * Muestra el detalle buscando el `id` en la URL.
 * En React:
 * 1. Obtenemos el `id` mediante el hook `useParams()` de react-router-dom.
 * 2. Usamos un `useEffect` con la dependencia `[id]` para buscar los datos.
 * 3. `evento` y `error` serán variables manejadas con `useState()`.
 */

const URL = 'http://localhost:3000/api/eventos';
const params = new URLSearchParams(window.location.search);
const id = parseInt(params.get('id'));

const container = document.querySelector('.clase-details');

const renderizarDetalle = async () => {
    container.innerHTML = '<p>Cargando detalles del Show...</p>';
    
    try {
        const response = await fetch(`${URL}/${id}`);
        if (!response.ok) {
            container.innerHTML = `<p class="error">Evento no encontrado (404)</p>`;
            return;
        }

        const evento = await response.json();
        
        const invitadosHtml = evento.invitados.length > 0 ? 
            `<ul class="horarios-list">
                ${evento.invitados.map(i => `<li>${i}</li>`).join('')}
             </ul>` : '<p>Sin invitados confirmados</p>';

        container.innerHTML = `
        <div class="clase-header">
          <h2>${evento.nombre}</h2>
          <p class="instructor">🎵 Artista Principal: ${evento.artista}</p>
        </div>
        
        <div class="clase-body">
          <div>
            <img src="${evento.imagen}" alt="${evento.nombre}" class="clase-image" />
            
            <div class="clase-meta">
              <div class="meta-item">
                <strong>📍 Ubicación</strong>
                <span>${evento.ubicacion}</span>
              </div>
              <div class="meta-item">
                <strong>🎟️ Costo</strong>
                <span>$${evento.precio}</span>
              </div>
              <div class="meta-item">
                <strong>👥 Aforo Restante</strong>
                <span>${evento.tickets_disponibles} Tickets</span>
              </div>
            </div>
          </div>
          
          <div class="clase-info">
            <h3>📖 Sinopsis del Tour</h3>
            <p>${evento.descripcion}</p>
            
            <h3>🎸 Bandas Invitadas</h3>
            ${invitadosHtml}
          </div>

        </div>
        <div style="text-align: center; margin-top: 2rem;">
          <a href="index.html" class="btn-gaming">Atrás a la cartelera</a>
        </div>
        `;
    } catch (e) {
        container.innerHTML = `<p class="error">Falló la conexión con la ticketera.</p>`;
    }
}

renderizarDetalle();
