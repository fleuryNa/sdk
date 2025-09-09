// frontend-react-electron/src/App.jsx
import React, { useState } from "react";
import axios from "axios";
import "./App.css";
import SigWebPad from "./SigWebPad";

function App() {
  const [code, setCode] = useState("");
  const [fingerprints, setFingerprints] = useState([]);
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [lastCapture, setLastCapture] = useState(null);
  const [captureHistory, setCaptureHistory] = useState([]);

  const apiBase = "http://localhost:5257"; // Change this to your API base URL

  const fetchFingerprints = async () => {
    setLoading(true);
    setError(null);
    try {
      const response = await axios.get(`${apiBase}/requerant_code/${code}`);
      setFingerprints(response.data.data);
    } catch (err) {
      setError(err.response?.data?.message || "Erreur lors de la récupération");
    } finally {
      setLoading(false);
    }
  };

  const checkStatus = async () => {
    try {
      const response = await axios.get(`${apiBase}/status`);
      setStatus(
        response.data.connected ? "Scanner connecté" : "Scanner non connecté"
      );
    } catch (err) {
      setStatus("Erreur de statut");
    }
  };

  const capture = async () => {
    try {
      const response = await axios.get(`${apiBase}/capture`);
      setLastCapture(response.data);
      setCaptureHistory((prev) => [response.data, ...prev]);
      alert("Capture réussie: " + JSON.stringify(response.data));
    } catch (err) {
      alert("Erreur de capture");
    }
  };

  const cancelCapture = async () => {
    try {
      const response = await axios.post(`${apiBase}/cancel`);
      alert("Capture annulée");
    } catch (err) {
      alert("Erreur annulation");
    }
  };

  const restartDevice = async () => {
    try {
      const response = await axios.post(`${apiBase}/restart`);
      alert("Appareil redémarré");
    } catch (err) {
      alert("Erreur redémarrage");
    }
  };

  const deleteCapture = (idx) => {
    const updated = [...captureHistory];
    updated.splice(idx, 1);
    setCaptureHistory(updated);
  };

  const exportCapture = (imageBase64, index) => {
    const link = document.createElement("a");
    link.href = `data:image/png;base64,${imageBase64}`;
    link.download = `capture_${index + 1}.png`;
    link.click();
  };

  return (
    <div style={{ padding: "2rem", fontFamily: "Arial" }}>
      <table>
        <tr>
          <td>
            <h3>Signe ici</h3>
            <SigWebPad />
          </td>
          <td>
            <h3>Empreintes Digitales</h3>

            <div>
              <button onClick={checkStatus}>Vérifier le scanner</button>
              <button onClick={capture} style={{ marginLeft: "1rem" }}>
                Capturer
              </button>
              <button onClick={cancelCapture} style={{ marginLeft: "1rem" }}>
                Annuler Capture
              </button>
              <button onClick={restartDevice} style={{ marginLeft: "1rem" }}>
                Redémarrer Scanner
              </button>
            </div>

            {status && <p>Status: {status}</p>}

            {lastCapture && (
              <div
                style={{
                  marginTop: "1rem",
                  padding: "1rem",
                  backgroundColor: "#f4f4f4",
                }}
              >
                <h3>Dernière capture</h3>
                {lastCapture.imageBase64 && (
                  <img
                    src={`data:image/png;base64,${lastCapture.imageBase64}`}
                    alt="Empreinte"
                    style={{ maxWidth: "200px", marginBottom: "1rem" }}
                  />
                )}
                <pre>{JSON.stringify(lastCapture, null, 2)}</pre>
              </div>
            )}

            {captureHistory.length > 0 && (
              <div style={{ marginTop: "2rem" }}>
                <h3>Galerie des Captures</h3>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "1rem" }}>
                  {captureHistory.map((cap, idx) => (
                    <div
                      key={idx}
                      style={{
                        border: "1px solid #ccc",
                        padding: "0.5rem",
                        position: "relative",
                      }}
                    >
                      {cap.imageBase64 && (
                        <img
                          src={`data:image/png;base64,${cap.imageBase64}`}
                          alt={`Capture ${idx}`}
                          style={{ width: "120px", height: "auto" }}
                        />
                      )}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          marginTop: "0.5rem",
                        }}
                      >
                        <button
                          onClick={() => exportCapture(cap.imageBase64, idx)}
                        >
                          Exporter
                        </button>
                        <button
                          onClick={() => deleteCapture(idx)}
                          style={{ color: "red" }}
                        >
                          Supprimer
                        </button>
                      </div>
                      <small>{cap.createdAt || "Date inconnue"}</small>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <hr />

            <h2>Rechercher Empreintes par Code</h2>
            <input
              type="text"
              value={code}
              placeholder="Entrer code Requerant"
              onChange={(e) => setCode(e.target.value)}
              style={{ marginRight: "1rem" }}
            />
            <button onClick={fetchFingerprints}>Rechercher</button>

            {loading && <p>Chargement...</p>}
            {error && <p style={{ color: "red" }}>{error}</p>}

            {fingerprints.length > 0 && (
              <table border="1" cellPadding="8" style={{ marginTop: "2rem" }}>
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Nom</th>
                    <th>Prenom</th>
                    <th>code</th>
                    <th>Date</th>
                  </tr>
                </thead>
                <tbody>
                  {fingerprints.map((fp) => (
                    <tr key={fp.id}>
                      <td>{fp.id}</td>
                      <td>{fp.nom}</td>
                      <td>{fp.prenom}</td>
                      <td>{fp.code}</td>
                      <td>{fp.dateNaissance}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </td>
        </tr>
      </table>
    </div>
  );
}

export default App;
