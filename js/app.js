/**
 * app.js
 * 
 * Controlador base que obtiene el catálogo de Eventos.
 * En React:
 * - Toda la lógica del fetch irá dentro de un `useEffect()`.
 * - "eventos" y los estados de carga se guardarán mediante `useState()`.
 * - Renderizar categorías o tarjetas se logrará con métodos `.map()` en JSX.
 */

const URL = 'http://localhost:3000/api/eventos';
const container = document.querySelector('.container');

const retornoCard = (evento) => {
  const { id, nombre, artista, fecha, ubicacion, imagen, genero, precio, tickets_disponibles } = evento;
  
  return `<div class="card">
              <a href="evento.html?id=${id}">
                <div class="card-picture">
                    <img src="${imagen}" alt="${nombre}" title="${nombre}">
                    <div class="card-badge">${genero}</div>
                </div>
                <div class="card-content">
                    <h3 class="card-title">${nombre}</h3>
                    <p class="card-instructor">🎤 ${artista}</p>
                    <div class="card-info">
                        <span class="card-duration">📅 ${fecha}</span>
                        <span class="card-level">🎫 $${precio}</span>
                    </div>
                    ${tickets_disponibles < 500 ? `
                    <div class="card-beer">
                        <p class="card-beer-title">🔥 Tickets Agotándose</p>
                        <p class="card-beer-name">Solo ${tickets_disponibles} restantes</p>
                    </div>
                    ` : ''}
                </div>
              </a>
            </div>`;
}

const retornoError = () => {
  return `<div class="error">
                  <h1 class="red-text">Servidor Inaccesible</h1>
                  <p>Estamos experimentando problemas para desplegar la cartelera.</p>
              </div>`;
}

const renderizarEventos = async () => {
    container.innerHTML = '<p>Cargando cartelera de shows...</p>';
    try {
        const response = await fetch(URL);
        const data = await response.json();
        const htmlEventos = data.map(evento => retornoCard(evento)).join('');
        
        container.innerHTML = `<div class="grid-platforms">${htmlEventos}</div>`;
        container.classList.remove('loading');
    } catch (error) {
        container.innerHTML = retornoError();
    }
}

renderizarEventos();
