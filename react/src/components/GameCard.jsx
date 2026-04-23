import { Link } from "react-router-dom";

// Tarjeta de videojuego.
// Debe reflejar, en espíritu, la card de la versión JS vanilla (js/app.js),
// mostrando información básica del juego y su DLC principal (si existe).
//
// MUY IMPORTANTE :
// - Este componente está SOLO esbozado.
// - La estructura y el mapeo de datos reales desde `game` y `platform`
//   deben ser IMPLEMENTADOS POR EL ALUMNO.

export function GameCard({ evento }) {
  // TODO:
  //  - Leer de `game` las propiedades necesarias:
  //      id, nombre, desarrollador, año, genero, imagen, dlcs_incluidos...
  //  - Construir a partir de esos datos el contenido de la tarjeta.
  //  - Respetar, en lo posible, la información que ya se muestra en la versión JS vanilla.
  //
  // Pista:
  //  - Puedes inspirarte en `js/app.js` (función `retornoCard`) para decidir
  //    qué campos mostrar y cómo organizarlos.
  const { id, nombre, artista, fecha, ubicacion, imagen, genero, precio, tickets_disponibles } = evento;
  return (
    <article className="card">
      {/* TODO:
          - Reemplazar este bloque por el JSX definitivo de la tarjeta.
          - Debe incluir al menos:
              * Imagen del juego.
              * Nombre, desarrollador, año y género.
              * Enlace a la ruta de detalle usando el id del juego.
              * Información del DLC principal (si existe).
      */
      <div className="card">
              <Link to = {`/eventos/${id}`}>
                <div className="card-picture">
                    <img src={imagen} alt={nombre} title={nombre}/>
                    <div className="card-badge">{genero}</div>
                </div>
                <div className="card-content">
                    <h3 className="card-title">{nombre}</h3>
                    <p className="card-instructor">🎤 {artista}</p>
                    <div className="card-info">
                        <span className="card-duration">📅 {fecha}</span>
                        <span className="card-level">🎫 ${precio}</span>
                    </div>
                    {tickets_disponibles < 500 ? 
                    <div className="card-beer">
                        <p className="card-beer-title">🔥 Tickets Agotándose</p>
                        <p className="card-beer-name">Solo {tickets_disponibles} restantes</p>
                    </div>
                     : ''}
                </div>
              </Link>
            </div>
      }
    </article>
  );
}
