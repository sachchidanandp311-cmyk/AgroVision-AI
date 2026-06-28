function App() {
  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #0f2027, #203a43, #2c5364)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        fontFamily: "Arial",
        textAlign: "center",
      }}
    >
      <h1 style={{ fontSize: "3rem", color: "#7CFC00" }}>
        🌱 AgroVision AI
      </h1>

      <p style={{ fontSize: "1.2rem", maxWidth: "700px" }}>
        AI-Powered Crop Disease Detection, Soil Analysis and Smart Irrigation
        Advisory System.
      </p>

      <div style={{ marginTop: "30px" }}>
        <button
          style={{
            padding: "12px 25px",
            margin: "10px",
            background: "#00C853",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Detect Crop Disease
        </button>

        <button
          style={{
            padding: "12px 25px",
            margin: "10px",
            background: "#2196F3",
            color: "white",
            border: "none",
            borderRadius: "8px",
            cursor: "pointer",
          }}
        >
          Smart Irrigation
        </button>
      </div>
    </div>
  );
}

export default App;
