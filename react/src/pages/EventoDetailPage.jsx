import { useParams } from "react-router-dom";
import { useState, useEffect } from "react";
import Footer from "../components/Footer";
import Header from "../components/Header";
import { Link } from "react-router-dom";
// Página de detalle de un videojuego.
//
// MUY IMPORTANTE :
// - Aquí solo se deja la estructura de estados y el esqueleto visual.
// - Toda la lógica de:
//    * Llamar a la API para obtener el detalle (`/api/videojuegos/:id`),
//    * Llamar a la API para obtener todas las plataformas y deducir la del juego,
//    * Manejar estados de carga, error y juego no encontrado.
//
// Pista:
// - Inspírate en `juego.html` y `js/juego.js` de la versión vanilla.

export function EventoDetailPage() {
  const { id } = useParams();
  const [evento, setEvento] = useState(null);
  const [plataforma, setPlataforma] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    // TODO:
    // - Usar aquí tu helper de API para:
    //   1) Obtener el juego por id.
    //   2) Obtener todos los juegos y deducir a qué plataforma pertenece.
    // - Actualizar `game`, `platform`, `loading` y `error` según corresponda.
    fetch(`http://localhost:3000/api/eventos/${id}`)
      .then((response) => response.json())
      .then((data) => {
        setEvento(data);
        setPlataforma(data.genero);
        setLoading(false);
      })
      .catch((error) => {
        setError(error);
        setLoading(false);
      });
  }, [id]);

  return (
    <section>
       <Header />
    <main className="main-content detail-page">
        <div className="container">
            <div className="clase-details">
                  {
       <>
          <div className="clase-header">
          <h2>{evento?.nombre}</h2>
          <p className="instructor">🎵 Artista Principal: {evento?.artista}</p>
        </div>
        
        <div className="clase-body">
          <div>
            <img src={evento?.imagen} alt={evento?.nombre} className="clase-image" />
            
            <div className="clase-meta">
              <div className="meta-item">
                <strong>📍 Ubicación</strong>
                <span>{evento?.ubicacion}</span>
              </div>
              <div className="meta-item">
                <strong>🎟️ Costo</strong>
                <span>${evento?.precio}</span>
              </div>
              <div className="meta-item">
                <strong>👥 Aforo Restante</strong>
                <span>{evento?.tickets_disponibles} Tickets</span>
              </div>
            </div>
          </div>
          
          <div className="clase-info">
            <h3>📖 Sinopsis del Tour</h3>
            <p>{evento?.descripcion}</p>
            
            <h3>🎸 Bandas Invitadas</h3>
            {evento?.invitados.map(i => <li>{i}</li>)}
          </div>

        </div>
        <div style={{textAlign: "center", marginTop: "2rem"}}>
          <Link to="/" className="btn-gaming">Atrás a la cartelera</Link>
        </div>
       </>
      }
            </div>
        </div>
    </main>
      <Footer />
    </section>
  );
}
