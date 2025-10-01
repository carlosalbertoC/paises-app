export default function Modal({ country, onClose }) {
  if (!country) return null;

  return (
    <div 
      style={{
        position: "fixed", 
        top: 0, 
        left: 0, 
        right: 0, 
        bottom: 0,
        background: "rgba(0,0,0,0.6)", 
        display: "flex",
        justifyContent: "center", 
        alignItems: "center",
        padding: "20px",
        zIndex: 1000,
        animation: "fadeIn 0.2s ease-in"
      }}
      onClick={onClose}
    >
      <style>
        {`
          @keyframes fadeIn {
            from { opacity: 0; }
            to { opacity: 1; }
          }
          @keyframes slideUp {
            from { transform: translateY(20px); opacity: 0; }
            to { transform: translateY(0); opacity: 1; }
          }
        `}
      </style>
      <div 
        style={{ 
          background: "white", 
          padding: "30px", 
          borderRadius: "12px", 
          maxWidth: "500px",
          width: "100%",
          maxHeight: "90vh",
          overflowY: "auto",
          boxShadow: "0 10px 40px rgba(0,0,0,0.3)",
          animation: "slideUp 0.3s ease-out",
          position: "relative"
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          style={{
            position: "absolute",
            top: "15px",
            right: "15px",
            background: "#f5f5f5",
            border: "none",
            borderRadius: "50%",
            width: "35px",
            height: "35px",
            fontSize: "20px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 0.2s"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#e0e0e0";
            e.currentTarget.style.transform = "rotate(90deg)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#f5f5f5";
            e.currentTarget.style.transform = "rotate(0deg)";
          }}
        >
          ✕
        </button>

        <div style={{ textAlign: "center", marginBottom: "20px" }}>
          <img 
            src={country.flags.svg} 
            alt={country.name.common} 
            style={{
              width: "150px",
              height: "auto",
              borderRadius: "8px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
              marginBottom: "15px"
            }}
          />
          <h2 style={{ 
            margin: "10px 0 5px 0",
            fontSize: "24px",
            color: "#333"
          }}>
            {country.name.common}
          </h2>
          <p style={{ 
            margin: 0,
            color: "#666",
            fontSize: "14px",
            fontStyle: "italic"
          }}>
            {country.name.official}
          </p>
        </div>

        <div style={{
          background: "#f9f9f9",
          padding: "20px",
          borderRadius: "8px",
          marginBottom: "20px"
        }}>
          <div style={{ marginBottom: "15px" }}>
            <strong style={{ color: "#555", fontSize: "14px" }}>🏛️ Capital:</strong>
            <p style={{ margin: "5px 0 0 0", fontSize: "16px" }}>
              {country.capital?.[0] || "No disponible"}
            </p>
          </div>

          <div style={{ marginBottom: "15px" }}>
            <strong style={{ color: "#555", fontSize: "14px" }}>🌍 Región:</strong>
            <p style={{ margin: "5px 0 0 0", fontSize: "16px" }}>
              {country.region}
            </p>
          </div>

          <div>
            <strong style={{ color: "#555", fontSize: "14px" }}>👥 Población:</strong>
            <p style={{ margin: "5px 0 0 0", fontSize: "16px", fontWeight: "bold", color: "#007bff" }}>
              {country.population.toLocaleString()} habitantes
            </p>
          </div>
        </div>

        <button
          onClick={onClose}
          style={{
            width: "100%",
            padding: "12px",
            background: "#007bff",
            color: "white",
            border: "none",
            borderRadius: "8px",
            fontSize: "16px",
            fontWeight: "bold",
            cursor: "pointer",
            transition: "all 0.2s"
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.background = "#0056b3";
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 4px 8px rgba(0,123,255,0.3)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.background = "#007bff";
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
}