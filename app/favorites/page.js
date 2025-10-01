"use client";
import Link from "next/link";
import { useFavorites } from "../store/favorites";

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();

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
        <h1 style={{ margin: 0 }}>⭐ Países Favoritos</h1>
        <Link href="/">
          <button style={{ 
            padding: "10px 20px", 
            fontSize: "16px", 
            cursor: "pointer",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "5px",
            fontWeight: "bold",
            transition: "all 0.2s"
          }}>
            ← Volver a la lista
          </button>
        </Link>
      </div>

      {favorites.length === 0 && (
        <div style={{
          textAlign: "center",
          padding: "60px 20px",
          background: "#f9f9f9",
          borderRadius: "12px",
          marginTop: "40px"
        }}>
          <div style={{ fontSize: "64px", marginBottom: "20px" }}>⭐</div>
          <p style={{ fontSize: "20px", color: "#666", margin: "0 0 10px 0" }}>
            No tienes favoritos aún
          </p>
          <p style={{ fontSize: "16px", color: "#999" }}>
            Agrega países desde la lista principal para verlos aquí
          </p>
        </div>
      )}

      <ul style={{ listStyle: "none", padding: 0 }}>
        {favorites.map(c => (
          <li key={c.cca3} style={{ 
            margin: "0 0 15px 0", 
            padding: "15px", 
            background: "#fff", 
            border: "2px solid #ffd700",
            borderRadius: "8px",
            display: "flex",
            alignItems: "center",
            gap: "15px",
            flexWrap: "wrap",
            boxShadow: "0 2px 8px rgba(255,215,0,0.2)",
            transition: "all 0.2s"
          }}
          onMouseEnter={(e) => e.currentTarget.style.boxShadow = "0 4px 12px rgba(255,215,0,0.3)"}
          onMouseLeave={(e) => e.currentTarget.style.boxShadow = "0 2px 8px rgba(255,215,0,0.2)"}
          >
            <img 
              src={c.flags.svg} 
              alt={c.name.common} 
              style={{
                width: "60px",
                height: "auto",
                borderRadius: "5px",
                boxShadow: "0 2px 6px rgba(0,0,0,0.15)"
              }}
            />
            <div style={{ flex: 1, minWidth: "200px" }}>
              <strong style={{ fontSize: "18px", color: "#333" }}>
                {c.name.common}
              </strong>
              <br />
              <small style={{ color: "#666", fontSize: "14px" }}>
                🌍 {c.region} • 👥 {c.population.toLocaleString()} habitantes
              </small>
            </div>
            <button 
              onClick={() => removeFavorite(c.cca3)}
              style={{ 
                background: "#ff4444", 
                color: "white", 
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: "bold",
                transition: "all 0.2s"
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "#cc0000";
                e.currentTarget.style.transform = "scale(1.05)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "#ff4444";
                e.currentTarget.style.transform = "scale(1)";
              }}
            >
              ❌ Quitar
            </button>
          </li>
        ))}
      </ul>

      {favorites.length > 0 && (
        <div style={{
          marginTop: "30px",
          padding: "15px",
          background: "#f0f8ff",
          borderRadius: "8px",
          textAlign: "center",
          color: "#666"
        }}>
          <strong>Total de favoritos: {favorites.length}</strong>
        </div>
      )}
    </div>
  );
}