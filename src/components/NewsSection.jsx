// RUTA: src/components/NewsSection.jsx
import { useEffect, useState } from "react";

/**
 * Esto es un ejemplo simple: pedimos la intro de la página principal
 * y la mostramos como "texto destacado". Luego puedes mejorarlo
 * para sacar noticias, eventos, etc.
 */
export default function NewsSection() {
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Título de la página principal (puede variar, ajusta si hace falta)
    const title = encodeURIComponent("Página principal");
    const url =
      `https://wiki-es.guildwars2.com/api.php?` +
      `action=query&format=json&origin=*&prop=extracts&` +
      `exintro=1&explaintext=1&titles=${title}`;

    fetch(url)
      .then((res) => res.json())
      .then((data) => {
        const pages = data?.query?.pages || {};
        const firstPage = pages[Object.keys(pages)[0]];
        setContent(firstPage?.extract || "No se pudo cargar el contenido.");
      })
      .catch((err) => {
        console.error(err);
        setContent("Error al cargar datos de la wiki.");
      })
      .finally(() => setLoading(false));
  }, []);

  return (
    <section className="section news-section">
      <h3>Noticias / Introducción</h3>
      {loading ? <p>Cargando contenido…</p> : <p className="news-text">{content}</p>}
    </section>
  );
}
