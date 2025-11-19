// RUTA: src/components/FeaturedSection.jsx
export default function FeaturedSection() {
  return (
    <section className="section featured-section">
      <h3>Secciones destacadas</h3>
      <div className="cards-grid">
        <article className="card">
          <h4>Guía para nuevos jugadores</h4>
          <p>Primeros pasos, profesiones, modos de juego y consejos básicos.</p>
          <a
            href="https://wiki-es.guildwars2.com/wiki/Gu%C3%ADa_para_nuevos_jugadores"
            target="_blank"
            rel="noreferrer"
            className="card-link"
          >
            Ver guía
          </a>
        </article>

        <article className="card">
          <h4>Eventos actuales</h4>
          <p>
            Festivales, metas de mundo viviente, y contenido temporal disponible
            ahora mismo.
          </p>
          <a
            href="https://wiki-es.guildwars2.com/wiki/Eventos"
            target="_blank"
            rel="noreferrer"
            className="card-link"
          >
            Ver eventos
          </a>
        </article>

        <article className="card">
          <h4>Builds y equipamiento</h4>
          <p>Enlaces a builds recomendadas y equipamiento para distintos roles.</p>
          <a
            href="https://wiki-es.guildwars2.com/wiki/Construcci%C3%B3n"
            target="_blank"
            rel="noreferrer"
            className="card-link"
          >
            Ver builds
          </a>
        </article>
      </div>
    </section>
  );
}
