// RUTA: src/components/Header.jsx
export default function Header() {
  return (
    <header className="header">
      <div className="header-left">
        {/* Aquí podrías poner un logo fanmade si quieres */}
        <h1 className="logo">Guild Wars 2 Wiki</h1>
        <span className="subtitle">Edición comunitaria (concept)</span>
      </div>

      <form
        className="search-form"
        action="https://wiki-es.guildwars2.com/index.php"
        method="get"
        target="_blank"
      >
        <input type="hidden" name="search" />
        <input
          type="text"
          name="search"
          placeholder="Buscar en la wiki…"
          className="search-input"
        />
        <button type="submit" className="btn">
          Buscar
        </button>
      </form>
    </header>
  );
}
