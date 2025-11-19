// RUTA: src/App.jsx
import Layout from "./components/Layout.jsx";
import Hero from "./components/Hero.jsx";
import NewsSection from "./components/NewsSection.jsx";
import FeaturedSection from "./components/FeaturedSection.jsx";

export default function App() {
  return (
    <Layout>
      <Hero />
      <main className="main-content">
        <NewsSection />
        <FeaturedSection />
      </main>
    </Layout>
  );
}
