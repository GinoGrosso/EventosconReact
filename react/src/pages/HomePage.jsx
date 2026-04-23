import { useGames } from "../hooks/useGames.js";
import { GameCard } from "../components/GameCard.jsx";
import  Header  from "../components/Header.jsx";
import  Footer  from "../components/Footer.jsx";
const PLATFORMS = ["Pop", "Rock Indie", "Electrónica", "Pop Acústico", "Urbano / Reggaeton", "Clásica / Bandas Sonoras"];

// Página principal: catálogo de eventos musicales.
// Inspírate en app.js (versión vanilla).

export function HomePage() {
  const { gamesByPlatform, loading, error } = useGames();

  if (loading) {
    return (
      <section className="status">
        <h2>⏳ Cargando shows...</h2>
        <p>Estamos preparando la cartelera musical 🎵</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="status">
        <h2>❌ Error al cargar eventos</h2>
        <p>{error.message}</p>
      </section>
    );
  }

  if (!gamesByPlatform || typeof gamesByPlatform !== "object") {
    return (
      <section className="status">
        <h2>⭕ Sin datos</h2>
        <p>No se recibieron eventos desde la API.</p>
      </section>
    );
  }

  return (
    <section>
    <Header />
    <main className="main-content">
        <section className="hero">
            <h1>Descubre tu próximo <span className="highlight">Concierto</span></h1>
            <p>La cartelera musical más extensa del año a un solo clic.</p>
                  {/* TODO:
          - Revisa cómo se generan en js/app.js.
          - Aquí debes replicar esa idea usando JSX y un componente especializado.
      */}
      <div className="grid-platforms">
        {PLATFORMS.map((plataforma) => ( //recorre cada genero
          <section key={plataforma}>
            <div className="grid-games">
              {gamesByPlatform?.filter((evento) => evento.genero === plataforma).map((evento) => ( //filtra los eventos por genero y map para crear tarjetas de evento 
                <GameCard key={evento.id} evento={evento} />
              ))}
            </div>
          </section>
        ))}
      </div>
        </section>
    </main>
    <Footer />
    </section>
  );
}
