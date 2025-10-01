"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Modal from "./components/Modal";
import { useFavorites } from "./store/favorites";

// API function
async function getCountries() {
  const res = await fetch("https://restcountries.com/v3.1/all?fields=name,cca3,flags,region,population,capital");
  if (!res.ok) throw new Error("Error al cargar países");
  return res.json();
}

export default function Home() {
  const [countries, setCountries] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [selected, setSelected] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Zustand store
  const { favorites, addFavorite } = useFavorites();

  // Estados para los filtros
  const [filters, setFilters] = useState({
    search: "",
    region: "all",
    minPopulation: "",
    maxPopulation: ""
  });

  const [sortBy, setSortBy] = useState("none");

  useEffect(() => {
    setLoading(true);
    getCountries()
      .then(data => {
        setCountries(data);
        setFiltered(data);
      })
      .catch(err => setError("Error al cargar países. Intenta de nuevo."))
      .finally(() => setLoading(false));
  }, []);

  // Aplicar todos los filtros combinados
  useEffect(() => {
    let result = [...countries];

    // Filtro de búsqueda
    if (filters.search) {
      result = result.filter(c => 
        c.name.common.toLowerCase().includes(filters.search.toLowerCase())
      );
    }

    // Filtro de región
    if (filters.region !== "all") {
      result = result.filter(c => c.region === filters.region);
    }

    // Filtro de población mínima
    if (filters.minPopulation) {
      result = result.filter(c => c.population >= Number(filters.minPopulation));
    }

    // Filtro de población máxima
    if (filters.maxPopulation) {
      result = result.filter(c => c.population <= Number(filters.maxPopulation));
    }

    // Ordenamiento
    if (sortBy === "name-asc") {
      result.sort((a, b) => a.name.common.localeCompare(b.name.common));
    } else if (sortBy === "name-desc") {
      result.sort((a, b) => b.name.common.localeCompare(a.name.common));
    } else if (sortBy === "population-asc") {
      result.sort((a, b) => a.population - b.population);
    } else if (sortBy === "population-desc") {
      result.sort((a, b) => b.population - a.population);
    }

    setFiltered(result);
  }, [filters, countries, sortBy]);

  const handleSearch = (e) => {
    setFilters(prev => ({ ...prev, search: e.target.value }));
  };

  const handleRegion = (e) => {
    setFilters(prev => ({ ...prev, region: e.target.value }));
  };

  const handleMinPopulation = (e) => {
    setFilters(prev => ({ ...prev, minPopulation: e.target.value }));
  };

  const handleMaxPopulation = (e) => {
    setFilters(prev => ({ ...prev, maxPopulation: e.target.value }));
  };

  const isFavorite = (cca3) => {
    return favorites.some(f => f.cca3 === cca3);
  };

  // Estados de carga y error
  if (loading) {
    return (
      <div style={{ 
        display: "flex", 
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "100vh",
        fontSize: "20px",
        color: "#666"
      }}>
        ⏳ Cargando países...
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        display: "flex", 
        flexDirection: "column",
        justifyContent: "center", 
        alignItems: "center", 
        minHeight: "100vh",
        padding: "20px"
      }}>
        <div style={{ fontSize: "48px", marginBottom: "20px" }}>❌</div>
        <div style={{ fontSize: "20px", color: "#e74c3c", marginBottom: "10px" }}>
          {error}
        </div>
        <button 
          onClick={() => window.location.reload()}
          style={{
            padding: "10px 20px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            cursor: "pointer",
            fontSize: "16px"
          }}
        >
          Reintentar
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "1200px", margin: "0 auto" }}>
      <div style={{ 
        display: "flex", 
        justifyContent: "space-between", 
        alignItems: "center",
        flexWrap: "wrap",
        gap: "10px",
        marginBottom: "20px"
      }}>
        <h1 style={{ margin: 0 }}>Lista de Países</h1>
        <Link href="/favorites">
          <button style={{ 
            padding: "10px 20px", 
            fontSize: "16px", 
            cursor: "pointer",
            background: "#ffd700",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold"
          }}>
            ⭐ Ver Favoritos ({favorites.length})
          </button>
        </Link>
      </div>

      {/* filtros */}
      <div style={{ 
        marginBottom: "20px", 
        padding: "15px", 
        background: "#f5f5f5", 
        borderRadius: "8px",
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "10px"
      }}>
        <input 
          type="text" 
          placeholder="🔍 Buscar país..." 
          value={filters.search}
          onChange={handleSearch}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px"
          }}
        />
        <select 
          value={filters.region} 
          onChange={handleRegion}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px",
            cursor: "pointer"
          }}
        >
          <option value="all">🌍 Todas las regiones</option>
          <option value="Africa">🌍 África</option>
          <option value="Americas">🌎 Américas</option>
          <option value="Asia">🌏 Asia</option>
          <option value="Europe">🇪🇺 Europa</option>
          <option value="Oceania">🏝️ Oceanía</option>
        </select>
        <input 
          type="number" 
          placeholder="👥 Mín población" 
          value={filters.minPopulation}
          onChange={handleMinPopulation}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px"
          }}
        />
        <input 
          type="number" 
          placeholder="👥 Máx población" 
          value={filters.maxPopulation}
          onChange={handleMaxPopulation}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px"
          }}
        />
        <select 
          value={sortBy} 
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            borderRadius: "5px",
            fontSize: "14px",
            cursor: "pointer",
            gridColumn: "span 2"
          }}
        >
          <option value="none">📋 Sin ordenar</option>
          <option value="name-asc">🔤 Nombre A-Z</option>
          <option value="name-desc">🔤 Nombre Z-A</option>
          <option value="population-asc">📈 Población ↑</option>
          <option value="population-desc">📈 Población ↓</option>
        </select>
      </div>

      <p style={{ 
        color: "#666", 
        fontSize: "14px",
        marginBottom: "15px"
      }}>
        Mostrando <strong>{filtered.length}</strong> de {countries.length} países
      </p>

      {/* listado */}
      <ul style={{ listStyle: "none", padding: 0 }}>
        {filtered.map(country => (
          <li key={country.cca3} style={{ 
            margin: "0 0 15px 0", 
            padding: "15px", 
            background: "#fff", 
            border: "1px solid #ddd",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
            boxShadow: "0 2px 4px rgba(0,0,0,0.05)",
            transition: "box-shadow 0.2s",
            cursor: "pointer"
          }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,0,0,0.1)"}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = "0 2px 4px rgba(0,0,0,0.05)"}
          >
            <img 
              src={country.flags.svg} 
              alt={country.name.common} 
              style={{
                width: "50px",
                height: "auto",
                borderRadius: "3px",
                boxShadow: "0 1px 3px rgba(0,0,0,0.2)"
              }}
            />
            <div style={{ flex: 1, minWidth: "200px" }}>
              <strong style={{ fontSize: "16px" }}>{country.name.common}</strong>
              <br />
              <small style={{ color: "#666" }}>
                {country.region} • {country.population.toLocaleString()} hab.
              </small>
            </div>
            <div style={{ 
              display: "flex", 
              gap: "8px",
              flexWrap: "wrap"
            }}>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  addFavorite(country);
                }}
                style={{ 
                  background: isFavorite(country.cca3) ? "#ffd700" : "#fff",
                  border: "1px solid #ccc",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                  fontWeight: isFavorite(country.cca3) ? "bold" : "normal",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => e.currentTarget.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.currentTarget.style.transform = "scale(1)"}
              >
                {isFavorite(country.cca3) ? "⭐ Favorito" : "☆ Favorito"}
              </button>
              <button 
                onClick={(e) => {
                  e.stopPropagation();
                  setSelected(country);
                }}
                style={{
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  padding: "8px 12px",
                  borderRadius: "5px",
                  cursor: "pointer",
                  fontSize: "14px",
                  transition: "all 0.2s"
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = "#0056b3";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "#007bff";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                ℹ️ Ver más
              </button>
            </div>
          </li>
        ))}
      </ul>

      {filtered.length === 0 && (
        <div style={{
          textAlign: "center",
          padding: "40px",
          color: "#999",
          fontSize: "18px"
        }}>
          No se encontraron países con esos filtros 😢
        </div>
      )}

      {/* modal detalle */}
      <Modal country={selected} onClose={() => setSelected(null)} />
    </div>
  );
}