// RUTA: src/components/Hero.jsx
export default function Hero() {
  return (
    <section className="hero">
      <div>
        <h2>Bienvenido a la Wiki de Guild Wars 2</h2>
        <p>
          Concepto de portada en React creado por la comunidad. El contenido
          viene de la wiki oficial, pero el diseño y la distribución son
          distintos.
        </p>
      </div>
      <div className="hero-actions">
        <a
          href="https://wiki-es.guildwars2.com/wiki/P%C3%A1gina_principal"
          target="_blank"
          rel="noreferrer"
          className="btn btn-secondary"
        >
          Ver wiki original
        </a>
        <a
          href="https://wiki-es.guildwars2.com/wiki/Guild_Wars_2_Wiki:Portada"
          target="_blank"
          rel="noreferrer"
          className="btn"
        >
          Cómo colaborar
        </a>
      </div>
    </section>
  );
}
